import { motion } from "motion/react";
import { Cpu, Layout, Shuffle, BarChart3, ShieldCheck, ArrowRight, Check } from "lucide-react";
import { SERVICES } from "../data";

interface ServicesProps {
  onOpenQuote: (serviceId?: string) => void;
}

export default function Services({ onOpenQuote }: ServicesProps) {
  // Helper to map icon names to Lucide icons
  const renderIcon = (name: string) => {
    const props = { className: "h-6 w-6 text-blue-500" };
    switch (name) {
      case "Cpu":
        return <Cpu {...props} />;
      case "Layout":
        return <Layout {...props} />;
      case "Shuffle":
        return <Shuffle {...props} />;
      case "BarChart3":
        return <BarChart3 {...props} />;
      case "ShieldCheck":
        return <ShieldCheck {...props} />;
      default:
        return <Cpu {...props} />;
    }
  };

  return (
    <section id="servicos" className="relative py-24 bg-slate-900/40 border-y border-slate-900">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="services-header">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">O que fazemos</span>
          <h2 className="mt-3 text-3xl font-extrabold font-display text-white sm:text-4xl md:text-5xl">
            Soluções completas de tecnologia para a sua empresa
          </h2>
          <p className="mt-4 text-slate-400 font-sans font-light">
            Deixe as partes técnicas conosco. Criamos, integramos e mantemos sistemas para que você concentre energia no crescimento do seu negócio.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="services-grid">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col justify-between rounded-2xl glass p-6 md:p-8 card-hover shadow-xl"
              id={`service-card-${service.id}`}
            >
              {/* Top border glow on hover */}
              <div className="absolute top-0 left-0 h-1 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full rounded-t-2xl" />

              <div>
                {/* Icon wrapper with glow */}
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/5 border border-slate-800/60 transition-colors group-hover:bg-blue-600/10 group-hover:border-blue-500/20 mb-6">
                  {renderIcon(service.iconName)}
                  <div className="absolute inset-0 rounded-xl bg-blue-500/5 opacity-0 blur-md group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Service Title */}
                <h3 className="text-lg font-bold font-display text-white group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-xs text-slate-400 leading-relaxed font-sans font-light">
                  {service.description}
                </p>

                {/* Bullet list of features */}
                <ul className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-6">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2 text-xs text-slate-300 font-sans font-light">
                      <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-blue-500/10 text-blue-400">
                        <Check className="h-3 w-3" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-4">
                <button
                  onClick={() => onOpenQuote(service.id)}
                  className="group/btn flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-500 hover:text-blue-400 transition-colors cursor-pointer"
                  id={`service-cta-${service.id}`}
                >
                  Solicitar Orçamento{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}

          {/* Special CTA Card to bridge to portfolio/form */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: SERVICES.length * 0.1 }}
            className="flex w-full flex-col justify-between rounded-2xl glass p-6 md:p-8 text-center items-center group cursor-pointer hover:border-blue-500/30 hover:bg-slate-900/10 transition-all duration-300"
            onClick={() => onOpenQuote()}
            id="service-custom-card"
          >
            <div className="my-auto py-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 border border-slate-800 text-slate-400 mx-auto group-hover:text-blue-400 group-hover:border-blue-500/20 transition-all mb-4">
                <span className="text-lg font-bold font-display">+</span>
              </div>
              <h3 className="text-base font-bold font-display text-white group-hover:text-blue-400 transition-colors">
                Precisa de algo diferente?
              </h3>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed font-sans font-light max-w-xs mx-auto">
                Tem um projeto com requisitos únicos ou integrações de múltiplos módulos? Nós adoramos desafios técnicos.
              </p>
              <span className="inline-flex mt-6 items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-blue-500 transition-all">
                Falar com Engenheiro
              </span>
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
