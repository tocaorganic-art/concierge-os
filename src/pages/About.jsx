import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PublicShell from "@/components/public/PublicShell";

export default function About() {
  React.useEffect(() => {
    document.title = "Quem Somos | Toca Concierge em Trancoso";
  }, []);

  return (
    <PublicShell>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-4">Trancoso · Bahia</p>
      <h1 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight mb-8">
        Quem Somos
      </h1>

      <div className="space-y-5 text-[15px] leading-relaxed text-muted-foreground max-w-2xl">
        <p>
          A Toca Concierge é um serviço de concierge de luxo sediado em Trancoso, no litoral de Porto
          Seguro, Bahia. Cuidamos de toda a estadia de quem chega ao Quadrado e arredores: a escolha e a
          operação da casa, a equipe que trabalha nela, o chef particular, os transfers, as reservas em
          praias e beach clubs, os passeios de barco e as festas privadas. A ideia é simples: o hóspede
          não precisa resolver nada. Chega, e a casa e o roteiro já estão prontos.
        </p>
        <p>
          O serviço é feito para famílias, casais e grupos que alugam casas de alto padrão em Trancoso e
          querem a mesma tranquilidade de um hotel cinco estrelas, com a privacidade de uma casa só deles.
          Também trabalhamos ao lado de proprietários e administradores de imóveis da região, que nos
          confiam a operação da casa, a recepção dos hóspedes e a manutenção do padrão entre uma
          temporada e outra.
        </p>
        <p>
          Quem constrói e opera a Toca é a Toca Experience, empresa de Trancoso que assina cada estadia.
          A equipe é local: conhece o Quadrado, as praias, os restaurantes, os fornecedores e o tempo certo
          de cada coisa na vila. É esse conhecimento de quem mora aqui que permite montar um roteiro que
          funciona de verdade, sem improviso e sem depender de intermediários distantes.
        </p>
        <p>
          Trabalhamos com um número limitado de casas por temporada, justamente para acompanhar cada
          detalhe de perto. Do primeiro contato à despedida, o mesmo time responde pelo que foi combinado.
        </p>
      </div>

      <div className="mt-10 pt-8 border-t border-border/70 flex flex-wrap gap-4">
        <Link
          to="/Contact"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Falar com a Toca <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Ver o site
        </Link>
      </div>
    </PublicShell>
  );
}