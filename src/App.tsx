import { lazy, Suspense, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Differentials from "./components/Differentials";
import Offers from "./components/Offers";
import About from "./components/About";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

const Portfolio = lazy(() => import("./components/Portfolio"));
const QuoteModal = lazy(() => import("./components/QuoteModal"));

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");

  const handleOpenQuote = (serviceId: string = "") => {
    setSelectedServiceId(serviceId);
    setIsQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 antialiased font-sans selection:bg-blue-500/20 selection:text-blue-200 overflow-x-hidden">
      {/* Navigation Header */}
      <Header onOpenQuote={handleOpenQuote} />

      {/* Main sections */}
      <main>
        {/* Hero Section */}
        <Hero onOpenQuote={() => handleOpenQuote()} />

        {/* Services / What We Do Section */}
        <Services onOpenQuote={handleOpenQuote} />

        {/* Portfolio Showcases */}
        <Suspense fallback={<div className="min-h-[32rem] bg-slate-900/40" aria-hidden="true" />}>
          <Portfolio onOpenQuote={handleOpenQuote} />
        </Suspense>

        {/* Offers and starting prices */}
        <Offers onOpenQuote={handleOpenQuote} />

        {/* How it works */}
        <Differentials />

        {/* Who builds it */}
        <About />

        {/* CTA to get a customized proposal */}
        <CTA onOpenQuote={() => handleOpenQuote()} />
      </main>

      {/* Footer contacts */}
      <Footer />

      <WhatsAppFloat />

      {/* Dynamic Quotation and Contact Modal */}
      {isQuoteOpen && (
        <Suspense fallback={null}>
          <QuoteModal
            isOpen={isQuoteOpen}
            onClose={() => setIsQuoteOpen(false)}
            initialServiceId={selectedServiceId}
          />
        </Suspense>
      )}
    </div>
  );
}
