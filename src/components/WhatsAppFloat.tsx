import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { COMPANY_CONTACT } from "../data";

export default function WhatsAppFloat() {
  const message = encodeURIComponent("Olá, SBS Tech! Gostaria de conversar sobre um projeto.");

  return (
    <motion.a
      href={`https://wa.me/${COMPANY_CONTACT.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a SBS Tech pelo WhatsApp"
      title="Fale conosco pelo WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-5 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-950/40 ring-1 ring-white/20 transition-colors hover:bg-emerald-400 sm:bottom-7 sm:right-7"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-emerald-500/20" aria-hidden="true" />
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </motion.a>
  );
}
