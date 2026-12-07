import React, { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import ErrorBoundary from "@/components/ErrorBoundary";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClientInstance } from "@/lib/query-client";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import PageNotFound from "./lib/PageNotFound";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import ReveillonLanding, { REVEILLON_PATH } from "@/components/reveillon/ReveillonLanding";

const InstitucionalSection = lazy(() => import("@/pages/InstitucionalSection"));

function RouteFallback() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-background">
      <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin"></div>
    </div>
  );
}

// Vitrine pública estática: só o site institucional (public/institucional/index.html,
// aberto em iframe de tela cheia por rota real), About e Contact.
// Sem painel, login, IA, SMS ou upload.
const PublicApp = () => (
  <>
    <ReveillonLanding
      siteName="Toca Concierge"
      utmSource="tocaconcierge"
      theme={{ bar: "#1A1714", text: "#F2DEC4", buttonBg: "#F2DEC4", buttonText: "#1A1714" }}
    />
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path={REVEILLON_PATH} element={<div />} />
        <Route path="/" element={<InstitucionalSection pageIndex={0} title="Toca Concierge" />} />
        <Route path="/institucional" element={<InstitucionalSection pageIndex={0} title="Toca Concierge" />} />
        <Route path="/Curadoria" element={<InstitucionalSection pageIndex={1} title="Toca Concierge — Curadoria" />} />
        <Route path="/Sobre" element={<InstitucionalSection pageIndex={2} title="Toca Concierge — Sobre" />} />
        <Route path="/Nossas-Experiencias" element={<InstitucionalSection pageIndex={3} title="Toca Concierge — Nossas Experiências" />} />
        <Route path="/Nosso-Publico" element={<InstitucionalSection pageIndex={4} title="Toca Concierge — Nosso Público" />} />
        <Route path="/Proposta" element={<InstitucionalSection pageIndex={5} title="Toca Concierge — Proposta" />} />
        <Route path="/Reservar" element={<InstitucionalSection pageIndex={6} title="Toca Concierge — Reservar" />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/FAQ" element={<InstitucionalSection pageIndex={7} title="Toca Concierge — FAQ" />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Suspense>
  </>
);

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <PublicApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
