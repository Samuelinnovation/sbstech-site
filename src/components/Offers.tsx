import { Check } from "lucide-react";
import { OFFERS } from "../data";

interface OffersProps {
  onOpenQuote: (serviceId?: string) => void;
}

export default function Offers({ onOpenQuote }: OffersProps) {
  return (
    <section id="precos" className="relative py-24 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl font-extrabold font-display text-white sm:text-4xl">Quanto custa começar</h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            O valor final depende do que você precisa e vai por escrito na proposta. O pagamento é 50% para começar e 50% antes de publicar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="offers-grid">
          {OFFERS.map((offer) => (
            <div key={offer.id} className="flex flex-col rounded-2xl glass p-6 md:p-8" id={`offer-${offer.id}`}>
              <h3 className="text-xl font-bold font-display text-white">{offer.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{offer.audience}</p>
              <p className="mt-6 text-sm text-slate-400">a partir de</p>
              <p className="text-4xl font-extrabold font-display text-white">{offer.startingAt}</p>

              <ul className="mt-6 space-y-3 border-t border-slate-800 pt-6">
                {offer.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-3 pt-8">
                <button
                  type="button"
                  onClick={() => onOpenQuote(offer.id)}
                  className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  Pedir orçamento
                </button>
                {offer.demoUrl && (
                  <a
                    href={offer.demoUrl}
                    target="_blank"
                    rel="noopener"
                    className="rounded-xl border border-slate-700 px-5 py-3 text-center text-sm font-semibold text-slate-100 hover:border-blue-500 transition-colors"
                  >
                    Ver demonstração
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-slate-400">
          Domínio, hospedagem e ferramentas de terceiros são cobrados à parte e informados na proposta. Sistemas e automações têm orçamento sob medida.
        </p>
      </div>
    </section>
  );
}
