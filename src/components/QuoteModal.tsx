import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, CheckCircle2, MessageSquare, Building2, User, Settings2 } from "lucide-react";
import { COMPANY_CONTACT } from "../data";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

export default function QuoteModal({ isOpen, onClose, initialServiceId = "" }: QuoteModalProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(initialServiceId || "sistemas");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync state if initialServiceId changes
  useEffect(() => {
    if (initialServiceId) {
      setService(initialServiceId);
    }
  }, [initialServiceId]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !company.trim() || !service || !message.trim()) return;

    const whatsappText = encodeURIComponent(
      `Olá, vim pelo site da SBS Tech.\n\n` +
      `Nome: ${name.trim()}\n` +
      `Empresa: ${company.trim()}\n` +
      `Serviço desejado: ${getServiceName(service)}\n` +
      `Mensagem: ${message.trim()}\n\n` +
      `Quero solicitar um orçamento.`
    );
    const whatsappUrl = `https://wa.me/${COMPANY_CONTACT.whatsapp}?text=${whatsappText}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setIsSubmitted(true);
    setName("");
    setCompany("");
    setService("sistemas");
    setMessage("");
  };

  const getServiceName = (id: string) => {
    switch (id) {
      case "sistemas": return "Desenvolvimento de Sistemas";
      case "sites": return "Sites e Landing Pages";
      case "automacoes": return "Automações e Integrações";
      case "dashboards": return "Dashboards e BI";
      case "suporte": return "Suporte e Manutenção";
      case "sistema-caixa": return "Sistema de Caixa (PDV)";
      case "barberpro": return "Projeto como o BarberPro";
      case "sistema-psicologos": return "Sistema para Psicólogos";
      default: return id;
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="quote-title">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          id="modal-backdrop"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl sm:p-6 md:p-8"
          id="modal-content"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
            aria-label="Fechar"
            id="modal-close-btn"
          >
            <X className="h-5 w-5" />
          </button>

          {!isSubmitted ? (
            <>
              <div className="mb-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                  <Settings2 className="h-3 w-3" /> Solicitação de Orçamento
                </span>
                <h3 id="quote-title" className="mt-2 pr-8 text-2xl font-bold font-display text-white">
                  Vamos criar algo incrível juntos
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Preencha os campos abaixo e nosso time técnico retornará com uma proposta personalizada.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" id="quote-form">
                <div>
                  <label htmlFor="input-name" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    Seu Nome *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" aria-hidden="true" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: João Silva"
                      className="w-full rounded-xl border border-slate-800 bg-slate-950 py-3 pl-10 pr-4 text-sm text-white placeholder-slate-600 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
                      id="input-name"
                      autoComplete="name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="input-company" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    Empresa *
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" aria-hidden="true" />
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Ex: Minha Empresa"
                      className="w-full rounded-xl border border-slate-800 bg-slate-950 py-3 pl-10 pr-4 text-sm text-white placeholder-slate-600 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
                      id="input-company"
                      autoComplete="organization"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="select-service" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    Serviço desejado *
                  </label>
                  <select
                    required
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 py-3 px-4 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors cursor-pointer appearance-none"
                    id="select-service"
                  >
                    <option value="sistemas">💻 Desenvolvimento de Sistemas</option>
                    <option value="sites">🌐 Sites e Landing Pages</option>
                    <option value="automacoes">⚡ Automações e Integrações</option>
                    <option value="dashboards">📊 Dashboards e Business Intelligence</option>
                    <option value="suporte">🛡️ Suporte e Manutenção</option>
                    <optgroup label="Projetos em destaque">
                      <option value="sistema-caixa">Sistema de Caixa (PDV)</option>
                      <option value="barberpro">Projeto como o BarberPro</option>
                      <option value="sistema-psicologos">Sistema para Psicólogos</option>
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label htmlFor="input-message" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    Mensagem *
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <textarea
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Descreva brevemente suas ideias, objetivos ou requisitos do projeto..."
                      rows={3}
                      className="w-full rounded-xl border border-slate-800 bg-slate-950 py-3 pl-10 pr-4 text-sm text-white placeholder-slate-600 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                      id="input-message"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all cursor-pointer active:scale-98"
                  id="submit-quote-btn"
                >
                  Enviar Solicitação <Send className="h-4 w-4" />
                </button>

                <p className="text-center text-[11px] text-slate-500">
                  Ao clicar, sua mensagem será preparada e enviada pelo canal oficial da SBS Tech no WhatsApp.
                </p>
              </form>
            </>
          ) : (
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="flex flex-col items-center justify-center text-center py-10"
              id="success-view"
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 animate-ping rounded-full bg-blue-500/20 opacity-75" />
                <div className="relative rounded-full bg-blue-500/10 p-4 text-blue-400 border border-blue-500/30">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
              </div>
              <h3 className="text-2xl font-bold font-display text-white">Solicitação Enviada!</h3>
              <p className="mt-2 text-sm text-slate-400 max-w-sm">
                Abrimos o WhatsApp da SBS Tech em uma nova aba com os dados preenchidos. Agora é só confirmar o envio da mensagem.
              </p>
              <div className="mt-8 flex flex-col gap-2 w-full">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    onClose();
                  }}
                  className="rounded-xl border border-slate-800 bg-slate-950 py-3 text-sm font-semibold text-slate-400 hover:bg-slate-900 hover:text-white transition-colors"
                  id="back-modal-btn"
                >
                  Fechar janela
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
