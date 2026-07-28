import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Check, ShoppingBag, Plus, Calendar, Clock, ShieldCheck, Lock, TrendingUp } from "lucide-react";
import { PROJECTS } from "../data";

interface PortfolioProps {
  onOpenQuote: (serviceId?: string) => void;
}

export default function Portfolio({ onOpenQuote }: PortfolioProps) {
  const [activeProject, setActiveProject] = useState<string>("sistema-caixa");

  // State for interactive Cashier System simulation
  const [caixaCart, setCaixaCart] = useState<{ name: string; price: number; qty: number }[]>([
    { name: "Licença Pro", price: 150, qty: 1 },
    { name: "Suporte Dedicado", price: 50, qty: 1 },
  ]);
  const [caixaVendasHoje, setCaixaVendasHoje] = useState<number>(3150);
  const [caixaStatus, setCaixaStatus] = useState<string>("Pronto");

  // State for interactive BarberPro simulation
  const [selectedTime, setSelectedTime] = useState<string>("14:30");
  const [selectedProfessional, setSelectedProfessional] = useState<string>("Carlos");
  const [isBooked, setIsBooked] = useState<boolean>(false);

  // State for interactive Psychologist System simulation
  const [activePatient, setActivePatient] = useState<string>("Ana Maria");
  const [isNotesEncrypted, setIsNotesEncrypted] = useState<boolean>(true);

  // Handle simulations
  const handleAddCaixaItem = () => {
    setCaixaCart([...caixaCart, { name: "Nova Venda", price: 45, qty: 1 }]);
    setCaixaStatus("Calculando...");
    setTimeout(() => {
      setCaixaStatus("Pronto");
    }, 400);
  };

  const handleCheckoutCaixa = () => {
    const total = caixaCart.reduce((acc, curr) => acc + curr.price * curr.qty, 0);
    setCaixaVendasHoje(prev => prev + total);
    setCaixaCart([]);
    setCaixaStatus("Venda Concluída! 🎉");
    setTimeout(() => {
      setCaixaStatus("Pronto");
    }, 2000);
  };

  const handleBookTime = () => {
    setIsBooked(true);
    setTimeout(() => {
      setIsBooked(false);
    }, 3000);
  };

  return (
    <section id="portfolio" className="relative py-24 bg-slate-900/40 border-b border-slate-900">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/5 to-transparent pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="portfolio-header">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-500 font-sans">Nossos Projetos</span>
          <h2 className="mt-3 text-3xl font-extrabold font-display text-white sm:text-4xl md:text-5xl">
            Sistemas em produção criados para nossos parceiros
          </h2>
          <p className="mt-4 text-slate-400 font-sans font-light">
            Desenvolvemos softwares reais, velozes e sob medida. Explore e interaja com os protótipos de interfaces dos nossos 3 principais projetos abaixo.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center mb-12" id="portfolio-tabs">
          <div className="flex w-full gap-1 overflow-x-auto rounded-2xl glass p-1 sm:w-auto sm:rounded-full mobile-scroll">
            {PROJECTS.map((proj) => (
              <button
                key={proj.id}
                onClick={() => setActiveProject(proj.id)}
                className={`relative shrink-0 px-4 py-2 text-[10px] sm:text-xs font-semibold uppercase tracking-wider transition-colors rounded-full cursor-pointer ${
                  activeProject === proj.id ? "text-white" : "text-slate-500 hover:text-slate-300"
                }`}
                id={`tab-btn-${proj.id}`}
              >
                {activeProject === proj.id && (
                  <motion.div
                    layoutId="activePortfolioTab"
                    className="absolute inset-0 bg-blue-600 rounded-full -z-10 shadow-lg shadow-blue-500/20"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {proj.title}
              </button>
            ))}
          </div>
        </div>

        {/* Active Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center" id="portfolio-display-area">
          {/* Left Side: Info and specifications */}
          <div className="lg:col-span-5 space-y-6" id="portfolio-project-info">
            {PROJECTS.map((proj) => {
              if (proj.id !== activeProject) return null;
              return (
                <div key={proj.id} className="space-y-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1 text-[11px] font-semibold text-blue-400 font-sans">
                      {proj.category}
                    </span>
                    <h3 className="mt-3 text-2xl font-extrabold font-display text-white">
                      {proj.title}
                    </h3>
                    <p className="mt-4 text-slate-400 font-sans font-light leading-relaxed text-xs">
                      {proj.description}
                    </p>
                  </div>

                  {/* Bullet points */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Funcionalidades Chave</h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      {proj.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 font-sans">
                          <Check className="h-4 w-4 shrink-0 text-blue-500 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack badges */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">Stack Tecnológica</h4>
                    <div className="flex flex-wrap gap-2">
                      {proj.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="rounded-lg border border-slate-800/80 bg-slate-950 px-2.5 py-1 text-[10px] font-mono text-slate-400 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA inline */}
                  <div className="pt-4">
                    <button
                      onClick={() => onOpenQuote(proj.id)}
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600/10 border border-blue-500/20 px-5 py-3 text-xs font-bold uppercase tracking-wider text-blue-400 hover:bg-blue-600 hover:text-white transition-all cursor-pointer"
                      id={`portfolio-quote-cta-${proj.id}`}
                    >
                      Quero um sistema como este <ExternalLink className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Side: Interactive UI Simulation (The UI Mockup) */}
          <div className="lg:col-span-7" id="portfolio-interactive-visual">
            <div className="relative rounded-2xl glass p-2 shadow-2xl min-h-[380px] flex flex-col justify-between">
              {/* Device Frame Header */}
              <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3 bg-slate-900/40 rounded-t-xl">
                <div className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                </div>
                <div className="max-w-[62%] truncate rounded-lg bg-slate-950 px-2 sm:px-3 py-1 text-[9px] sm:text-[10px] font-mono text-slate-500">
                  {activeProject === "sistema-caixa" && "pdv-caixa.sbstech.tech/live"}
                  {activeProject === "barberpro" && "agenda.barberpro.sbstech.tech/agendamento"}
                  {activeProject === "sistema-psicologos" && "clinica.psicosaas.sbstech.tech/prontuarios"}
                </div>
                <div className="flex h-1.5 w-6 rounded-full bg-slate-800" />
              </div>

              {/* Sandbox Container */}
              <div className="flex-1 bg-slate-950 p-4 md:p-6 rounded-b-xl overflow-hidden flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  {activeProject === "sistema-caixa" && (
                    <motion.div
                      key="sistema-caixa-sandbox"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="space-y-4"
                      id="sim-caixa"
                    >
                      {/* Top status */}
                      <div className="flex items-center justify-between bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
                        <div className="flex items-center gap-2">
                          <div className={`h-2.5 w-2.5 rounded-full ${caixaStatus.includes("Concluída") ? "bg-green-500 animate-pulse" : "bg-blue-500"}`} />
                          <span className="text-[11px] font-semibold text-slate-300">Status PDV: {caixaStatus}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400">
                          <TrendingUp className="h-3.5 w-3.5 text-green-500" />
                          <span className="font-mono font-medium text-slate-200">Hoje: R$ {caixaVendasHoje.toLocaleString()}</span>
                        </div>
                      </div>

                      {/* Cashier Items List */}
                      <div className="rounded-xl border border-slate-850 bg-slate-950/60 p-3 max-h-[140px] overflow-y-auto space-y-2">
                        {caixaCart.length === 0 ? (
                          <div className="text-center py-6 text-xs text-slate-600 font-mono">
                            Nenhum item na sacola de vendas. Adicione novos itens.
                          </div>
                        ) : (
                          caixaCart.map((item, i) => (
                            <div key={i} className="flex justify-between items-center text-xs border-b border-slate-900 pb-1.5 last:border-0 last:pb-0 font-mono">
                              <span className="text-slate-300 font-medium">{item.name}</span>
                              <div className="flex gap-4 items-center">
                                <span className="text-slate-500">Qtd: {item.qty}</span>
                                <span className="text-blue-400 font-semibold">R$ {item.price}</span>
                              </div>
                            </div>
                          ))
                        )}
                      </div>

                      {/* Simulator controls */}
                      <div className="flex gap-3 pt-2">
                        <button
                          onClick={handleAddCaixaItem}
                          className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 py-2.5 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
                          id="sim-cashier-add"
                        >
                          <Plus className="h-3.5 w-3.5 text-blue-500" /> Item Aleatório
                        </button>
                        <button
                          onClick={handleCheckoutCaixa}
                          disabled={caixaCart.length === 0}
                          className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-green-600 hover:bg-green-500 disabled:opacity-40 disabled:hover:bg-green-600 py-2.5 text-xs font-bold text-white transition-colors cursor-pointer"
                          id="sim-cashier-checkout"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" /> Finalizar Venda
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {activeProject === "barberpro" && (
                    <motion.div
                      key="barberpro-sandbox"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="space-y-4"
                      id="sim-barberpro"
                    >
                      <div className="text-center mb-1">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Escolha o Profissional</h4>
                        <div className="flex justify-center gap-3 mt-2">
                          {["Carlos", "Eduardo"].map((prof) => (
                            <button
                              key={prof}
                              onClick={() => setSelectedProfessional(prof)}
                              className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                                selectedProfessional === prof
                                  ? "border-blue-500 bg-blue-500/10 text-blue-400"
                                  : "border-slate-800 bg-slate-900 text-slate-500"
                              }`}
                              id={`sim-barber-${prof}`}
                            >
                              ✂️ Barbeiro {prof}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="text-center">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Horários Disponíveis</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {["09:00", "11:15", "14:30", "17:00"].map((time) => (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className={`py-2 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                                selectedTime === time
                                  ? "border-indigo-500 bg-indigo-500/10 text-indigo-400"
                                  : "border-slate-800 bg-slate-900/40 text-slate-500 hover:border-slate-700"
                              }`}
                              id={`sim-time-${time}`}
                            >
                              <Clock className="h-3 w-3 inline mr-1 opacity-65" /> {time}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={handleBookTime}
                        className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 py-3 text-xs font-bold text-white transition-all shadow-md shadow-indigo-500/10 cursor-pointer"
                        id="sim-barber-submit"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        {isBooked ? "Agendamento Efetuado! SMS Enviado ✅" : `Confirmar com ${selectedProfessional} às ${selectedTime}`}
                      </button>
                    </motion.div>
                  )}

                  {activeProject === "sistema-psicologos" && (
                    <motion.div
                      key="sistema-psicologos-sandbox"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="space-y-4"
                      id="sim-psychology"
                    >
                      {/* Patient selector */}
                      <div className="flex gap-2 items-center justify-between border-b border-slate-900 pb-3">
                        <div className="flex items-center gap-2">
                          <div className="h-7 w-7 rounded-full bg-emerald-600 flex items-center justify-center text-xs text-white font-bold font-display">
                            {activePatient[0]}
                          </div>
                          <div>
                            <span className="block text-xs font-bold text-white leading-none">{activePatient}</span>
                            <span className="block text-[9px] text-slate-500 mt-0.5 font-mono">Paciente Conectado</span>
                          </div>
                        </div>

                        <div className="flex gap-1.5">
                          {["Ana Maria", "Roberto S."].map((pt) => (
                            <button
                              key={pt}
                              onClick={() => {
                                setActivePatient(pt);
                                setIsNotesEncrypted(true);
                              }}
                              className={`px-2 py-1 rounded text-[9px] font-mono border cursor-pointer ${
                                activePatient === pt
                                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-400"
                                  : "border-slate-800 bg-slate-900/60 text-slate-500"
                              }`}
                              id={`sim-patient-${pt.split(' ')[0]}`}
                            >
                              {pt.split(" ")[0]}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Secure records box */}
                      <div className="rounded-xl border border-slate-800/80 bg-slate-900/20 p-3 space-y-2">
                        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                          <span className="flex items-center gap-1">
                            <Lock className="h-3 w-3 text-emerald-500" /> Prontuário Criptografado (AES-256)
                          </span>
                          <span className="text-emerald-500 flex items-center gap-0.5">
                            <ShieldCheck className="h-3 w-3" /> HIPAA Compliant
                          </span>
                        </div>

                        <div className="rounded-lg bg-slate-950 p-3 min-h-[70px] text-[11px] font-mono leading-relaxed">
                          {isNotesEncrypted ? (
                            <span className="text-slate-600 select-none tracking-widest break-all font-mono">
                              U2FsdGVkX19P8f9Gg+g2/yXo7V8/pLgX9j5BwV9w/x==
                            </span>
                          ) : (
                            <span className="text-emerald-400">
                              {activePatient === "Ana Maria"
                                ? "Sessão 4: Paciente relata melhora na ansiedade no ambiente corporativo após aplicar técnicas de respiração quadrada."
                                : "Sessão 12: Progresso excelente no controle de pânico. Focar na superação do medo de ambientes fechados na próxima semana."}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => setIsNotesEncrypted(!isNotesEncrypted)}
                        className="w-full flex items-center justify-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 py-2.5 text-xs font-semibold text-slate-300 transition-colors cursor-pointer"
                        id="sim-decrypt-btn"
                      >
                        <Lock className={`h-3.5 w-3.5 text-emerald-500 ${isNotesEncrypted ? "opacity-100" : "opacity-40 animate-pulse"}`} />
                        {isNotesEncrypted ? "Descriptografar com Assinatura" : "Criptografar Prontuário"}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Status bar bottom */}
              <div className="border-t border-slate-900/80 px-4 py-2.5 bg-slate-900/10 text-center text-[10px] text-slate-500 font-mono">
                SBS Tech Simulator Sandbox • Demonstração interativa no navegador
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
