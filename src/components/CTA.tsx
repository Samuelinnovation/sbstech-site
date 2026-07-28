import { motion } from "motion/react";
import { ArrowRight, MessageSquareCode } from "lucide-react";

interface CTAProps {
  onOpenQuote: () => void;
}

export default function CTA({ onOpenQuote }: CTAProps) {
  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden" id="cta-section">
      {/* Visual background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-5xl px-6 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="rounded-3xl glass p-7 sm:p-10 md:p-16 text-center shadow-2xl relative overflow-hidden"
        >
          {/* Grid line layer */}
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

          {/* Icon indicator */}
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-6 mx-auto">
            <MessageSquareCode className="h-5 w-5" />
          </div>

          <h2 className="text-3xl font-extrabold font-display text-white sm:text-4xl md:text-5xl tracking-tight leading-tight max-w-2xl mx-auto">
            Pronto para transformar seu negócio?
          </h2>

          <p className="mt-4 text-xs text-slate-400 font-sans font-light max-w-lg mx-auto leading-relaxed">
            Seja um sistema para organizar suas vendas, uma landing page de altíssima conversão ou dashboards dinâmicos, nós construímos a solução certa para você.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onOpenQuote}
              className="group w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-500/20 transition-all cursor-pointer active:scale-98"
              id="cta-section-submit"
            >
              Solicitar Orçamento
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] font-mono text-slate-500">
            <span>✓ Atendimento direto</span>
            <span className="hidden sm:inline">•</span>
            <span>✓ Proposta sob medida</span>
            <span className="hidden sm:inline">•</span>
            <span>✓ Escopo fechado e sem surpresas</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
