import { motion } from "motion/react";
import { Settings2, Zap, Users, LifeBuoy } from "lucide-react";
import { DIFFERENTIALS } from "../data";

export default function Differentials() {
  const renderIcon = (name: string) => {
    const props = { className: "h-5 w-5 text-blue-500" };
    switch (name) {
      case "Settings2":
        return <Settings2 {...props} />;
      case "Zap":
        return <Zap {...props} />;
      case "Users":
        return <Users {...props} />;
      case "LifeBuoy":
        return <LifeBuoy {...props} />;
      default:
        return <Settings2 {...props} />;
    }
  };

  return (
    <section id="diferenciais" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left info column */}
          <div className="lg:col-span-5 flex flex-col items-start" id="differentials-left-col">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">Nosso DNA</span>
            <h2 className="mt-3 text-3xl font-extrabold font-display text-white sm:text-4xl">
              Por que escolher a SBS Tech para seu projeto?
            </h2>
            <p className="mt-4 text-slate-400 font-sans font-light leading-relaxed">
              Trabalhamos focados em entregar valor real. Muito além de escrever código, desenvolvemos pontes digitais entre o seu negócio e o sucesso comercial, unindo engenharia de ponta com usabilidade impecável.
            </p>

            {/* Micro details panel */}
            <div className="mt-8 rounded-2xl glass p-5 w-full">
              <span className="text-[10px] uppercase tracking-widest font-mono text-slate-500 block mb-2">Comprometimento Comercial</span>
              <p className="text-xs text-slate-300 leading-relaxed font-mono">
                {"{"}
                <br />
                &nbsp;&nbsp;entrega_no_prazo: <span className="text-blue-400">true</span>,
                <br />
                &nbsp;&nbsp;foco_em_conversao: <span className="text-blue-400">true</span>,
                <br />
                &nbsp;&nbsp;comunicação_aberta: <span className="text-blue-400">"WhatsApp direto"</span>
                <br />
                {"}"}
              </p>
            </div>
          </div>

          {/* Right grid column */}
          <div className="lg:col-span-7" id="differentials-grid-col">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {DIFFERENTIALS.map((diff, index) => (
                <motion.div
                  key={diff.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl glass p-6 card-hover group"
                  id={`diff-card-${diff.id}`}
                >
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 transition-colors group-hover:border-blue-500/20 group-hover:bg-blue-600/5">
                      {renderIcon(diff.iconName)}
                    </div>
                    <h3 className="text-sm font-bold font-display text-white group-hover:text-blue-400 transition-colors">
                      {diff.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans font-light">
                    {diff.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
