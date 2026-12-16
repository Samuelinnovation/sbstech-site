import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "../data";

interface PortfolioProps {
  onOpenQuote: (serviceId?: string) => void;
}

export default function Portfolio({ onOpenQuote }: PortfolioProps) {
  return (
    <section id="portfolio" className="relative py-24 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="max-w-3xl mb-12" id="portfolio-header">
          <h2 className="text-3xl font-extrabold font-display text-white sm:text-4xl">
            Projetos que você pode ver e testar
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            As telas são dos sistemas de verdade, com dados de teste. O cardápio é uma demonstração aberta: pode clicar à vontade.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="portfolio-grid">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="flex flex-col overflow-hidden rounded-2xl glass"
              id={`project-${project.id}`}
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                width={1280}
                height={720}
                loading="lazy"
                className="aspect-video w-full border-b border-slate-800 object-cover object-top"
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-medium text-blue-400">{project.kind}</p>
                <h3 className="mt-1 text-xl font-bold font-display text-white">{project.title}</h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">{project.description}</p>
                <p className="mt-4 text-sm text-slate-400">{project.tags.join(", ")}</p>

                <div className="mt-auto pt-6">
                  {project.link ? (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
                    >
                      {project.link.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenQuote("sistemas")}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-100 hover:border-blue-500 hover:text-white transition-colors cursor-pointer"
                    >
                      Pedir uma apresentação
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
