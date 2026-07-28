import { motion } from "motion/react";
import { Code2, Layout, Shuffle, Headphones } from "lucide-react";

export default function About() {
  const metrics = [
    { label: "Sistemas", value: "Sob medida", icon: Code2 },
    { label: "Sites", value: "Responsivos", icon: Layout },
    { label: "Automações", value: "Integradas", icon: Shuffle },
    { label: "Atendimento", value: "Humanizado", icon: Headphones },
  ];

  return (
    <section id="sobre" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-0 h-96 w-96 rounded-full bg-blue-600/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center" id="about-grid">
          {/* Left: Beautiful metrics grid */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 order-2 lg:order-1"
            id="about-metrics-col"
          >
            <div className="grid grid-cols-2 gap-4">
              {metrics.map((metric, i) => {
                const Icon = metric.icon;
                return (
                  <div
                    key={i}
                    className="rounded-2xl glass p-5 card-hover"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/5 border border-slate-800/60 text-blue-500 mb-4">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span className="block text-2xl font-extrabold font-display text-white">{metric.value}</span>
                    <span className="block text-[11px] font-medium text-slate-500 uppercase tracking-wider mt-1">
                      {metric.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Ethos narrative */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7 order-1 lg:order-2 space-y-6"
            id="about-narrative-col"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">Quem Somos</span>
            <h2 className="text-3xl font-extrabold font-display text-white sm:text-4xl">
              Engenharia de software focada no sucesso do seu negócio
            </h2>
            <div className="space-y-4 text-slate-400 font-sans font-light text-sm leading-relaxed">
              <p>
                Na <strong className="text-white font-medium">SBS Tech</strong>, acreditamos que a tecnologia é a engrenagem mais poderosa para a evolução e escala de qualquer negócio. Somos especialistas em transformar ideias complexas em produtos digitais funcionais, elegantes e de altíssimo desempenho.
              </p>
              <p>
                Nossa abordagem une design de interface minimalista e moderno a uma engenharia de software robusta e segura. Trabalhamos lado a lado com nossos clientes, entendendo seus gargalos operacionais e criando softwares sob medida que eliminam o trabalho manual, melhoram o gerenciamento de dados e aumentam significativamente a conversão de vendas.
              </p>
              <p>
                Com um DNA focado em inovação, agilidade e atendimento transparente, nos orgulhamos de construir parcerias duradouras, entregando soluções tecnológicas de nível corporativo acessíveis a empresas de todos os portes.
              </p>
            </div>

            {/* Quick quote block */}
            <div className="border-l-2 border-blue-500 pl-4 py-1 italic text-xs font-sans text-slate-400">
              "Nosso propósito não é apenas entregar linhas de código, mas sim alavancar os resultados financeiros e produtivos de cada empresa que confia em nosso trabalho."
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
