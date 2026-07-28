import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, Code } from "lucide-react";

interface HeaderProps {
  onOpenQuote: (serviceId?: string) => void;
}

export default function Header({ onOpenQuote }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Detect active section
      const sections = ["inicio", "servicos", "diferenciais", "portfolio", "sobre"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navItems = [
    { id: "inicio", label: "Início" },
    { id: "servicos", label: "Serviços" },
    { id: "diferenciais", label: "Diferenciais" },
    { id: "portfolio", label: "Portfólio" },
    { id: "sobre", label: "Sobre Nós" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/80 border-b border-slate-900 backdrop-blur-md py-4 shadow-lg shadow-slate-950/20"
          : "bg-transparent py-6"
      }`}
      id="main-header"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("inicio")}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
            id="logo-button"
            aria-label="Ir para o início"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold text-white shadow-lg shadow-blue-500/20 transition-transform group-hover:scale-105">
              <Code className="h-5 w-5" />
              <div className="absolute inset-0 rounded-xl border border-white/20" />
            </div>
            <div>
              <span className="block font-display text-lg font-extrabold tracking-tight text-white">
                SBS <span className="text-blue-500">Tech</span>
              </span>
              <span className="block text-[9px] font-medium uppercase tracking-widest text-slate-400 group-hover:text-blue-400 transition-colors">
                Tecnologia & Inovação
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 rounded-full border border-slate-900 bg-slate-950/40 p-1.5 backdrop-blur-sm">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-all rounded-full cursor-pointer ${
                    isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                  }`}
                  id={`nav-item-${item.id}`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-blue-600/10 border border-blue-500/20 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => onOpenQuote()}
              className="group relative flex items-center gap-1.5 rounded-full bg-blue-600 hover:bg-blue-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-blue-500/15 transition-all active:scale-98 cursor-pointer"
              id="header-cta-btn"
            >
              Orçamento <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-full border border-slate-800 bg-slate-950/40 p-2 text-slate-400 hover:text-white md:hidden transition-colors cursor-pointer"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-drawer"
            id="mobile-menu-toggle"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b border-slate-900 bg-slate-950/95 backdrop-blur-lg overflow-hidden"
            id="mobile-drawer"
          >
            <div className="px-6 py-6 space-y-4">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`flex items-center justify-between py-3 px-4 rounded-xl text-left font-display font-semibold transition-colors ${
                        isActive
                          ? "bg-blue-600/10 text-blue-400 border border-blue-500/10"
                          : "text-slate-400 hover:bg-slate-900/50 hover:text-white"
                      }`}
                      id={`mobile-nav-${item.id}`}
                    >
                      <span>{item.label}</span>
                      <div className={`h-1.5 w-1.5 rounded-full bg-blue-500 transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`} />
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-slate-900 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenQuote();
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/10 cursor-pointer"
                  id="mobile-cta-btn"
                >
                  Solicitar Orçamento <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
