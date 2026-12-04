#!/usr/bin/env node
// taste-lint: static check for AI-slop tells in UI source (no dependencies, Node 18+).
//
// Usage:
//   node taste-lint.mjs <file-or-dir> [...more] [--json] [--min=warn] [--ignore=dir1,dir2] [--extra=rules.json]
//
// Severity: error (reads as AI-made at a glance), warn (generic default), info (think about it).
// Exit code: 2 when any error, 0 otherwise.
// Per-line opt-out: put `taste-ignore` (or `taste-ignore <rule-id>`) in a comment on that line or the line above.
// --extra: JSON array of { "id", "severity", "pattern", "flags"?, "message" } added by the `learn` mode.

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname, relative } from "node:path";

const EXT = new Set([".tsx", ".jsx", ".ts", ".js", ".html", ".css", ".scss", ".vue", ".svelte", ".astro", ".mdx"]);
const DEFAULT_IGNORE = new Set(["node_modules", ".git", "dist", "build", ".next", ".turbo", "coverage", ".output", ".vercel", "out", "storybook-static", ".astro"]);

const RULES = [
  // ---- color & surface
  { id: "purple-gradient", severity: "error", re: /\b(?:from|via|to)-(?:purple|violet|indigo|fuchsia)-\d{2,3}\b|linear-gradient\([^)]*(?:#(?:7c3aed|8b5cf6|6366f1|a855f7|9333ea|4f46e5|c026d3)|purple|violet|indigo)/i,
    message: "Purple/indigo gradient: the #1 AI tell. Use one tinted neutral ramp and one accent with a job." },
  { id: "gradient-text", severity: "error", re: /bg-clip-text[^"'`]*text-transparent|text-transparent[^"'`]*bg-clip-text|background-clip:\s*text|-webkit-background-clip:\s*text/i,
    message: "Gradient text. Headlines get hierarchy from size and color, not a gradient fill." },
  { id: "glow", severity: "error", re: /\bshadow-(?:purple|violet|indigo|fuchsia|pink|blue|cyan|sky|emerald|green)-\d{3}(?:\/\d+)?\b|shadow-\[0_0_\d+px|box-shadow:\s*0\s+0\s+\d{2,}px\s+(?:rgba?|hsla?|oklch|#)(?![^;]*\b0\s*\)|[^;]*rgba\(0,\s*0,\s*0)/i,
    message: "Colored glow. Depth comes from neutral layered shadows (light) or surface steps (dark)." },
  { id: "blob", severity: "warn", re: /(?=[^"'`]*\babsolute\b)(?=[^"'`]*\brounded-full\b)(?=[^"'`]*\bblur-(?:2xl|3xl|\[\d{2,}px\]))/,
    message: "Decorative blurred blob/orb behind content. Remove it; put richness into one real moment." },
  { id: "glass-content", severity: "warn", re: /(?=[^"'`]*\bbg-white\/(?:5|10|15|20)\b)(?=[^"'`]*\bbackdrop-blur)/,
    message: "Glass on content. Materials belong on floating chrome (header, toolbar, popover), never on cards." },
  { id: "raw-color", severity: "warn", re: /\b(?:bg|text|border|fill|stroke|ring|from|to|via)-\[#[0-9a-f]{3,8}\]/i,
    message: "Raw hex in a class. Use a semantic token so the palette stays one system." },

  // ---- type
  { id: "heavy-weight", severity: "warn", re: /\bfont-(?:extrabold|black)\b|font-weight:\s*(?:800|900)\b/,
    message: "800–900 weight. Use 400/500/600; hierarchy comes from size and color." },
  { id: "tracked-caps", severity: "warn", re: /(?=[^"'`]*\buppercase\b)(?=[^"'`]*\btracking-(?:wide|wider|widest|\[0?\.\d+em\]))/,
    message: "Tracked uppercase eyebrow/label. Sentence case; if an overline is needed: 12px, 500, +0.04em." },
  { id: "default-font", severity: "info", re: /font-family:\s*["']?Inter["']?\s*[,;]|['"]Inter['"]\s*,\s*(?:sans-serif|system-ui)|\bInter\(\{/,
    message: "Inter detected. Fine if chosen on purpose (Display cut, cv11/ss01); otherwise pick for the character." },

  // ---- icons & decoration
  { id: "emoji", severity: "error", re: /[\u{1F300}-\u{1FAFF}\u{1F000}-\u{1F2FF}\u{2600}-\u{2712}\u{2718}-\u{27BF}](?!\u{FE0E})/u,
    message: "Emoji in UI source. Use one line icon set (lucide) at one size and stroke, colored by text role.", skipComments: true, skipConsole: true, channelSoft: true },
  { id: "fake-sequence", severity: "info", re: />\s*0[1-9]\s*</,
    message: "Decorative 01/02/03? Only number content that really is a sequence." },
  { id: "arrow-cta", severity: "info", re: /[A-Za-zÀ-ú]\s*(?:→|->)\s*</,
    message: "Arrow appended to link/button text. A default, not a choice." },

  // ---- copy (en + pt-BR)
  { id: "hype", severity: "error", re: /\b(?:unlock(?:s|ing)?\s+(?:the|your)|supercharge|seamless(?:ly)?|revolutioni[sz]e|game[- ]chang|next[- ]gen(?:eration)?|effortless(?:ly)?|10x\s|AI[- ]powered|desbloqueie|potencialize|turbine|revolucion(?:e|ar|ário)|sem esforço|alavanque|de outro nível|mágic[oa])\b/i,
    message: "Hype copy. Say what the product does for whom, in plain words that fit no other product.", textOnly: true },
  { id: "greeting", severity: "warn", re: /\b(?:Welcome back|Bem-vind[oa] de volta|Olá|Oi),?\s*\{?[^<]{0,30}!|👋/,
    message: "Greeting headline. The title names the context (page, period), e.g. 'Novembro 2026'.", textOnly: true, skipConsole: true, channelSoft: true },
  { id: "exclamation", severity: "warn", re: />[^<>{}]*[A-Za-zÀ-ú0-9)]![^<>{}=]*</,
    message: "Exclamation mark in interface text. Calm, specific copy; no '!'.", channelSoft: true },
  { id: "placeholder-data", severity: "warn", re: /\b(?:John Doe|Jane Doe|João da Silva|Fulano de Tal|Lorem ipsum|Acme Inc)\b|\b123[.,]456\b/i,
    message: "Placeholder data. Use plausible, specific content or TODO(content)." },

  // ---- motion
  { id: "transition-all", severity: "error", re: /\btransition-all\b|transition:\s*all\b/,
    message: "transition-all. Name the properties: transition-colors or transition-[transform,opacity]." },
  { id: "loop-motion", severity: "warn", re: /\banimate-(?:pulse|ping|bounce)\b|animation:[^;]*infinite/,
    message: "Looping motion. Only live status or loading may loop; remove it elsewhere.",
    // skeletons (animate-pulse on bg-muted), spinners and live status are allowed to loop
    check: (m, line) => !/skeleton|spinner|loading|loader|live|online|recording|typing|\bbg-muted\b/i.test(line) },
  { id: "ease-in-ui", severity: "warn", re: /(?:^|[\s"'`:])(?:ease-in|transition-timing-function:\s*ease-in|transition:[^;]*\sease-in|animation:[^;]*\sease-in|ease:\s*["']easeIn["'])(?![-\w])/,
    message: "ease-in on UI. It starts slow, delaying the first frames the eye is watching. Use var(--ease-out) (entering/exiting) or --ease-in-out (moving on screen)." },
  { id: "scale-zero", severity: "warn", re: /(?<![-\w])scale-0(?![-.\w])|\bscale\(0\)|\bscale:\s*0(?![.\d])/,
    message: "Entrance from scale 0. Nothing real appears from nothing: start at scale 0.95 with opacity 0.",
    // a bare scale(0) call is usually a d3/chart scale function; only count it in a CSS transform or a string
    check: (m, line) => !/^scale\(0\)/.test(m[0]) || /transform|["'`][^"'`]*\bscale\(0\)/.test(line) },
  { id: "zoom-lock", severity: "error", re: /user-scalable\s*=\s*(?:no|0)|maximum-scale\s*=\s*1(?:\.0)?(?![\d.])/,
    message: "Zoom disabled. Accessibility failure; stop the iOS input zoom with a 16px minimum font instead." },
  { id: "hover-scale", severity: "warn", re: /\bhover:(?:-)?scale-(?:10[5-9]|1[1-9]\d)\b|:hover[^{]*\{[^}]*scale\(1\.(?:0[5-9]|[1-9])/,
    message: "Scale on hover. Hover is a quick color/surface change; press may scale to 0.97." },

  // ---- spacing & shape
  { id: "off-grid", severity: "warn", re: /\b(?:-?[mp][trblxy]?|gap(?:-[xy])?|space-[xy]|inset(?:-[xy])?|top|left|right|bottom|w|h|size)-\[(\d+)px\]/,
    message: "Arbitrary px off the 4px grid.", check: (m) => Number(m[1]) % 4 !== 0 && Number(m[1]) > 2 },
];

// ---------- args
const args = process.argv.slice(2);
const flags = Object.fromEntries(args.filter((a) => a.startsWith("--")).map((a) => { const [k, v] = a.slice(2).split("="); return [k, v ?? true]; }));
const targets = args.filter((a) => !a.startsWith("--"));
if (!targets.length) {
  console.error("usage: node taste-lint.mjs <file-or-dir> [...] [--json] [--min=warn] [--ignore=a,b] [--extra=rules.json]");
  process.exit(1);
}
const ignore = new Set([...DEFAULT_IGNORE, ...String(flags.ignore || "").split(",").filter(Boolean)]);
const order = { info: 0, warn: 1, error: 2 };
const min = order[flags.min] ?? 0;

if (flags.extra) {
  let extra = [];
  try { extra = JSON.parse(readFileSync(String(flags.extra), "utf8")); }
  catch (e) { console.error(`--extra: could not read ${flags.extra} (${e.code || e.message})`); process.exit(1); }
  for (const r of extra) RULES.push({ id: r.id, severity: r.severity || "warn", re: new RegExp(r.pattern, r.flags || ""), message: r.message || r.id });
}

// ---------- walk
const files = [];
function walk(p) {
  if (!existsSync(p)) { console.error(`not found: ${p}`); return; }
  const st = statSync(p);
  if (st.isDirectory()) {
    for (const name of readdirSync(p)) { if (!ignore.has(name) && !name.startsWith(".")) walk(join(p, name)); }
  } else if (EXT.has(extname(p)) && st.size < 1_500_000 && !/\.min\.|\.d\.ts$|\.test\.|\.spec\.|\.stories\.|session[^\/]*\.html$/.test(p)) {
    files.push(p);
  }
}
targets.forEach(walk);

// ---------- scan
const findings = [];
const isComment = (line) => /^\s*(?:\/\/|\/\*|\*|<!--|\{\/\*)/.test(line);
const looksLikeText = (line) => />[^<]*[A-Za-zÀ-ú]/.test(line) || /["'`][^"'`]*\s[^"'`]*["'`]/.test(line);

// Files that hold messages for other channels (WhatsApp, e-mail, push) or CLI output, not UI:
// emoji, greetings and "!" there are a channel convention, so they drop to info.
const CHANNEL = /(?:^|[\/._-])(?:e-?mails?|whatsapp|wa|sms|push|notifications?|messages?|templates?|seeds?|smoke|scripts?|cli|bin|playbook)(?:[\/._-]|$)/i;

for (const file of files) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  const channelFile = CHANNEL.test(relative(process.cwd(), file));
  lines.forEach((line, i) => {
    if (line.length > 2000) return; // minified or data
    const prev = lines[i - 1] || "";
    for (const rule of RULES) {
      const optOut = new RegExp(`taste-ignore(?!\\s+[\\w-])|taste-ignore\\s+${rule.id}\\b`);
      if (optOut.test(line) || optOut.test(prev)) continue;
      if (rule.skipComments && isComment(line)) continue;
      if (rule.skipConsole && /\bconsole\.\w+\(|process\.std(?:out|err)|\b(?:log|logger)\.\w+\(/.test(line)) continue;
      if (rule.textOnly && (isComment(line) || !looksLikeText(line) || /^\s*import\s/.test(line))) continue;
      const m = line.match(rule.re);
      if (!m) continue;
      if (rule.check && !rule.check(m, line)) continue;
      const severity = rule.channelSoft && channelFile ? "info" : rule.severity;
      if (order[severity] < min) continue;
      findings.push({ file: relative(process.cwd(), file), line: i + 1, rule: rule.id, severity, message: rule.message, snippet: line.trim().slice(0, 160) });
    }
  });
}

// ---------- report
const count = (s) => findings.filter((f) => f.severity === s).length;
const byRule = {};
for (const f of findings) byRule[f.rule] = (byRule[f.rule] || 0) + 1;

if (flags.json) {
  console.log(JSON.stringify({ files: files.length, errors: count("error"), warns: count("warn"), infos: count("info"), byRule, findings }, null, 2));
} else {
  let last = "";
  for (const f of findings.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line)) {
    if (f.file !== last) { console.log(`\n${f.file}`); last = f.file; }
    console.log(`  ${String(f.line).padStart(5)}  ${f.severity.padEnd(5)}  ${f.rule.padEnd(16)} ${f.snippet}`);
  }
  const msgs = Object.fromEntries(RULES.map((r) => [r.id, r.message]));
  console.log(`\n${files.length} files · ${count("error")} errors · ${count("warn")} warns · ${count("info")} infos`);
  for (const [id, n] of Object.entries(byRule).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)} × ${id.padEnd(16)} ${msgs[id]}`);
}
process.exit(count("error") ? 2 : 0);
