import React from "react";
import { Mail, Instagram, MapPin, MessageCircle } from "lucide-react";
import PublicShell from "@/components/public/PublicShell";

const CONTATOS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+55 73 99828-3579",
    href: "https://wa.me/5573998283579",
    external: true,
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "contato@tocaexperience.com.br",
    href: "mailto:contato@tocaexperience.com.br",
    external: false,
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@tocaexperience",
    href: "https://instagram.com/tocaexperience",
    external: true,
  },
];

export default function Contact() {
  React.useEffect(() => {
    document.title = "Contato | Toca Concierge em Trancoso";
  }, []);

  return (
    <PublicShell>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">Fale com a Toca</p>
      <h1 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
        Contato
      </h1>

      <p className="text-[15px] leading-relaxed text-muted-foreground max-w-2xl mb-10">
        Conte as datas, quantas pessoas vêm e o que você imagina para a estadia em Trancoso. A gente
        responde com a casa, o roteiro e o orçamento.
      </p>

      <div className="grid gap-3 sm:grid-cols-3 mb-10">
        {CONTATOS.map(({ icon: Icon, label, value, href, external }) => (
          <a
            key={label}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="rounded-xl border border-border/70 bg-card p-5 hover:border-primary/40 transition-colors"
          >
            <Icon className="w-4 h-4 text-primary mb-3" />
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground mb-1">{label}</p>
            <p className="text-sm text-foreground break-words">{value}</p>
          </a>
        ))}
      </div>

      <div className="rounded-xl border border-border/70 bg-card p-5 flex items-start gap-3 max-w-2xl">
        <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground mb-1">Onde estamos</p>
          <p className="text-sm text-foreground">Trancoso, Porto Seguro, Bahia</p>
          <p className="text-xs text-muted-foreground mt-1">
            Atendimento presencial na vila e no litoral de Porto Seguro.
          </p>
        </div>
      </div>

      <a
        href="https://wa.me/5573998283579"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
      >
        <MessageCircle className="w-4 h-4" /> Chamar no WhatsApp
      </a>
    </PublicShell>
  );
}