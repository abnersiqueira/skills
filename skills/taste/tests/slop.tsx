// Fixture: every line below should trigger the rule named in the comment at its end.
export function Hero() {
  return (
    <section className="bg-gradient-to-r from-purple-600 to-blue-500"> {/* purple-gradient */}
      <div className="absolute -top-20 left-10 h-72 w-72 rounded-full blur-3xl bg-violet-500/30" /> {/* blob */}
      <p className="text-xs uppercase tracking-widest text-gray-500">New feature</p> {/* tracked-caps */}
      <h1 className="bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent font-extrabold">Unlock the power of AI</h1>
      <h2>Bem-vindo de volta, Abner! 👋</h2>
      <p>Potencialize seu atendimento sem esforço</p>
      <button className="transition-all hover:scale-105 shadow-purple-500/50 mt-[13px]">Get started →</button>
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-[#7c3aed]">Card</div>
      <span className="animate-pulse">🚀 Beta</span>
      <p>João da Silva</p>
      <div className="scale-0 ease-in duration-200" /> {/* scale-zero, ease-in-ui */}
      <meta name="viewport" content="width=device-width, user-scalable=no" /> {/* zoom-lock */}
    </section>
  );
}
// Clean lines below: none should fire.
export function Clean() {
  return (
    <section className="grid gap-4 p-6">
      <h1 className="text-balance text-[40px] font-semibold tracking-tight">Atendimento no WhatsApp para equipes de suporte</h1>
      <button className="transition-colors active:scale-[0.97] mt-[12px]">Criar fila</button>
      <div className="origin-top scale-95 opacity-0 ease-in-out duration-200 scale-x-0" />
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      {/* taste-ignore loop-motion: live status */}
      <span className="animate-pulse size-2 rounded-full bg-emerald-500" />
    </section>
  );
}
