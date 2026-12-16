import { motion } from "motion/react";
import { MessagesSquare, FileText, MonitorSmartphone, Rocket } from "lucide-react";
import { STEPS } from "../data";

const ICONS = { MessagesSquare, FileText, MonitorSmartphone, Rocket } as const;

export default function Differentials() {
  return (
    <section id="como-funciona" className="relative py-24 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="max-w-3xl mb-12" id="steps-header">
          <h2 className="text-3xl font-extrabold font-display text-white sm:text-4xl">Como funciona</h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Você fala direto com quem desenvolve, do primeiro contato até o projeto no ar.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="steps-grid">
          {STEPS.map((step, index) => {
            const Icon = ICONS[step.iconName as keyof typeof ICONS];
            return (
              <motion.li
                key={step.id}
                initial={{ y: 14 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="rounded-2xl glass p-6"
              >
                <Icon className="h-6 w-6 text-blue-400" aria-hidden="true" />
                <h3 className="mt-4 text-base font-bold font-display text-white">
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{step.description}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
