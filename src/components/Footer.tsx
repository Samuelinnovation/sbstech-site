import { Instagram, Mail, Phone, Globe, Code, ArrowUp } from "lucide-react";
import { COMPANY_CONTACT } from "../data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-950 border-t border-slate-900 pt-16 pb-8 overflow-hidden" id="main-footer">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-64 w-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-900">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 font-bold text-white shadow-lg shadow-blue-500/10">
                <Code className="h-4.5 w-4.5" />
              </div>
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                SBS <span className="text-blue-500">Tech</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 font-sans font-light leading-relaxed max-w-sm">
              Soluções • Tecnologia • Inovação. Desenvolvimento de sistemas de alta performance, sites institucionais de alta conversão, automações inteligentes e painéis de dados.
            </p>
          </div>

          {/* Quick Contact Info */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Contato Direto</h4>
            <ul className="space-y-2.5 text-xs text-slate-300 font-sans">
              <li>
                <a
                  href={`https://wa.me/${COMPANY_CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 hover:text-blue-400 transition-colors"
                  id="footer-link-wa"
                >
                  <Phone className="h-3.5 w-3.5 text-slate-500" />
                  <span>{COMPANY_CONTACT.whatsappFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_CONTACT.email}`}
                  className="flex items-center gap-2.5 hover:text-blue-400 transition-colors"
                  id="footer-link-email"
                >
                  <Mail className="h-3.5 w-3.5 text-slate-500" />
                  <span>{COMPANY_CONTACT.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://instagram.com/${COMPANY_CONTACT.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 hover:text-blue-400 transition-colors"
                  id="footer-link-insta"
                >
                  <Instagram className="h-3.5 w-3.5 text-slate-500" />
                  <span>{COMPANY_CONTACT.instagram}</span>
                </a>
              </li>
              <li>
                <div className="flex items-center gap-2.5 text-slate-300" id="footer-link-web">
                  <Globe className="h-3.5 w-3.5 text-slate-500" />
                  <span>{COMPANY_CONTACT.website}</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Slogan details and button to top */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end">
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
              Base • Brasil
            </span>
            <button
              onClick={scrollToTop}
              className="mt-6 md:mt-0 flex items-center gap-2 rounded-xl border border-slate-900 bg-slate-950 p-3 text-xs font-semibold text-slate-400 hover:text-white hover:border-slate-800 transition-all cursor-pointer"
              aria-label="Voltar ao topo"
              id="back-to-top-btn"
            >
              <span>Voltar ao topo</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Legal bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500 font-mono">
          <span>
            &copy; {currentYear} SBS Tech. Todos os direitos reservados.
          </span>
          <span className="flex items-center gap-1">
            Projetado & Desenvolvido com <span className="text-red-500">♥</span> por SBS Tech
          </span>
        </div>
      </div>
    </footer>
  );
}
