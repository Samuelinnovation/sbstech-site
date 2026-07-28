import { motion } from "motion/react";
import { ArrowRight, ChevronRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenQuote: () => void;
  onScrollToPortfolio: () => void;
}

export default function Hero({ onOpenQuote, onScrollToPortfolio }: HeroProps) {
  const stats = [
    { label: "Especialidades", value: "5" },
    { label: "Projetos em destaque", value: "3" },
    { label: "Atendimento", value: "Direto" },
  ];

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-slate-950 pt-28 pb-16 md:pt-36 bg-grid-pattern"
    >
      {/* Background glow and effects */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" />
      <div className="absolute top-1/4 left-1/10 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          {/* Left: Text & actions */}
          <div className="lg:col-span-7 flex flex-col items-start" id="hero-left-content">
            {/* Slogan pill */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-6"
              id="hero-slogan-pill"
            >
              <Sparkles className="h-3.5 w-3.5 text-blue-400 animate-pulse" />
              <span>Soluções • Tecnologia • Inovação</span>
            </motion.div>

            {/* Main title */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl leading-none"
              id="hero-title"
            >
              Transformamos ideias em{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-gradient-primary">soluções</span>
                <span className="absolute -bottom-1 left-0 h-1.5 w-full bg-blue-600/30 rounded" />
              </span>{" "}
              de tecnologia.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-base text-slate-400 sm:text-lg max-w-2xl leading-relaxed font-sans font-light"
              id="hero-subtitle"
            >
              Desenvolvemos sistemas robustos, sites premium de alta conversão, automações inteligentes e dashboards de dados para impulsionar a sua empresa no mundo digital.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-wrap gap-4 w-full sm:w-auto"
              id="hero-actions"
            >
              <button
                onClick={onOpenQuote}
                className="group flex-1 sm:flex-initial flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-all cursor-pointer active:scale-98"
                id="hero-cta-quote"
              >
                Solicitar Orçamento
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onScrollToPortfolio}
                className="group flex-1 sm:flex-initial flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-900 px-7 py-4 text-sm font-bold uppercase tracking-wider text-slate-200 hover:text-white hover:border-slate-700 transition-all cursor-pointer active:scale-98"
                id="hero-cta-portfolio"
              >
                Ver Portfólio
                <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-white" />
              </button>
            </motion.div>

            {/* Trust points */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-900 pt-8"
              id="hero-trust"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                <CheckCircle2 className="h-4.5 w-4.5 text-blue-500" />
                <span>Atendimento Personalizado</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                <ShieldCheck className="h-4.5 w-4.5 text-blue-500" />
                <span>Garantia de Entrega e Suporte</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Modern interactive visual bento */}
          <div className="lg:col-span-5" id="hero-right-content">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto max-w-md lg:max-w-none rounded-2xl glass p-1 shadow-2xl"
              id="hero-visual-card"
            >
              {/* Header card effect */}
              <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3 bg-slate-900/40 rounded-t-2xl">
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                </div>
                <div className="rounded-lg bg-slate-950/80 px-3 py-1 text-[10px] font-mono text-slate-500">
                  sbs_tech_core.tsx
                </div>
                <div className="h-4 w-4 rounded bg-slate-800" />
              </div>

              {/* Code visual simulation */}
              <div className="bg-slate-950/90 p-6 rounded-b-2xl font-mono text-xs text-slate-300 space-y-4">
                <div className="text-slate-500">{"// Inicializando infraestrutura premium"}</div>
                <div>
                  <span className="text-blue-400">const</span> <span className="text-indigo-300">empresa</span> ={" "}
                  <span className="text-yellow-400">"SBS Tech"</span>;
                </div>
                <div>
                  <span className="text-blue-400">const</span> <span className="text-emerald-400">foco</span> = [
                    <span className="text-yellow-400">"Soluções"</span>,{" "}
                    <span className="text-yellow-400">"Tecnologia"</span>,{" "}
                    <span className="text-yellow-400">"Inovação"</span>
                  ];
                </div>
                <div className="space-y-1 pl-4 border-l border-slate-800">
                  <div>
                    <span className="text-purple-400">function</span> <span className="text-blue-400">criarSolucao</span>
                    (requisitos) {"{"}
                  </div>
                  <div className="pl-4">
                    <span className="text-purple-400">return</span> {"{"}
                  </div>
                  <div className="pl-8">
                    design: <span className="text-yellow-400">"Premium"</span>,
                  </div>
                  <div className="pl-8">
                    velocidade: <span className="text-yellow-400">"Ultra Rápida"</span>,
                  </div>
                  <div className="pl-8">
                    suporte: <span className="text-yellow-400">"Contínuo"</span>
                  </div>
                  <div className="pl-4">{"};"}</div>
                  <div>{"}"}</div>
                </div>

                {/* Dashboard style widget */}
                <div className="mt-6 pt-6 border-t border-slate-900 grid grid-cols-3 gap-3">
                  {stats.map((stat, i) => (
                    <div key={i} className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center">
                      <span className="block text-lg font-bold font-display text-white">{stat.value}</span>
                      <span className="block text-[9px] uppercase tracking-wide text-slate-500 font-sans mt-0.5">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
