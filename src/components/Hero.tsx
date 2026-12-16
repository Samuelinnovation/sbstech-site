import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onOpenQuote: () => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative flex flex-col justify-center overflow-hidden bg-slate-950 pt-32 pb-20 md:pt-36 bg-grid-pattern"
    >
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" />

      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10 items-center">
          <div className="lg:col-span-7" id="hero-left-content">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl xl:text-6xl leading-[1.08] text-balance"
              id="hero-title"
            >
              Site, cardápio digital e sistema para o seu negócio
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 text-lg text-slate-300 max-w-xl leading-relaxed"
              id="hero-subtitle"
            >
              Para pequenos negócios de Resende, Volta Redonda, Barra Mansa e região. Você fala direto com quem desenvolve e recebe escopo, preço e prazo por escrito.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
              id="hero-actions"
            >
              <button
                type="button"
                onClick={onOpenQuote}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-7 py-4 text-base font-semibold text-white transition-colors cursor-pointer"
                id="hero-cta-quote"
              >
                Pedir orçamento <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="/demo/cardapio/"
                target="_blank"
                rel="noopener"
                className="flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/60 hover:border-slate-500 px-7 py-4 text-base font-semibold text-slate-100 transition-colors"
                id="hero-cta-demo"
              >
                Testar um cardápio digital
              </a>
            </motion.div>
          </div>

          <motion.a
            href="/demo/cardapio/"
            target="_blank"
            rel="noopener"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 mx-auto block w-full max-w-[270px]"
            id="hero-visual"
          >
            <img
              src="/projetos/cardapio-celular.jpg"
              alt="Demonstração de cardápio digital aberta em um celular"
              width={780}
              height={1480}
              className="h-auto w-full rounded-[2rem] border-8 border-slate-800 shadow-2xl"
            />
            <span className="mt-3 block text-center text-sm text-slate-400">Demonstração com negócio fictício</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
