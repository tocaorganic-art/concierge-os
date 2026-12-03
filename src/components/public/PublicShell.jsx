import React from "react";
import { Link } from "react-router-dom";

// Moldura das páginas públicas de conteúdo (Quem Somos / Contato). Existe
// fora do iframe institucional de propósito: o robô de busca não lê o texto
// que está dentro do iframe, e é esse texto que prova quem opera a Toca.
export default function PublicShell({ children }) {
  return (
    <div className="min-h-screen bg-background text-foreground font-body flex flex-col">
      <header className="border-b border-border/70">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between gap-4">
          <Link to="/" className="font-heading text-lg font-semibold tracking-tight">
            Toca <span className="text-primary">Concierge</span>
          </Link>
          <nav className="flex items-center gap-5 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Início</Link>
            <Link to="/About" className="hover:text-foreground transition-colors">Quem Somos</Link>
            <Link to="/Contact" className="hover:text-foreground transition-colors">Contato</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-14">{children}</main>

      <footer className="border-t border-border/70">
        <div className="max-w-4xl mx-auto px-6 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Toca Concierge · Trancoso, Porto Seguro, Bahia</span>
          <div className="flex flex-wrap gap-4">
            <Link to="/About" className="hover:text-foreground transition-colors">Quem Somos</Link>
            <Link to="/Contact" className="hover:text-foreground transition-colors">Contato</Link>
            <a href="https://instagram.com/tocaexperience" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}