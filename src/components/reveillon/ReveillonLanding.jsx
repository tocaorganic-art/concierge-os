import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// Categoria especial "Réveillon Trancoso 2027" (decisão do Tony, 02/12/2026).
// Mesma regra nos 3 sites do ecossistema: ao abrir a home, a primeira tela é a
// landing do Passaporte Réveillon, sem login. O restante do site continua igual
// e fica a um clique no botão "Entrar na ...". Sai do ar sozinha em 04/01/2027.
// Código idêntico em trancoso-resolve-base, trancoso-experience e concierge-os.
export const REVEILLON_PATH = "/reveillon-trancoso-2027";
export const REVEILLON_LABEL = "Réveillon Trancoso 2027";
const LANDING_URL = "https://travel-planing-app-copy-8f687c9c.base44.app/";
// 04/01/2027 00:00 em Brasília (UTC-3): a última noite é 03/01
const FIM = Date.UTC(2027, 0, 4, 3, 0, 0);
const CHAVE_FECHADO = "reveillon2027_entrou_no_site";
// Buscadores e auditorias veem a home normal, sem tela por cima
const ROBO = /bot|crawl|spider|slurp|lighthouse|headless|pagespeed|facebookexternalhit/i;

export function reveillonAtivo(agora = Date.now()) {
  return agora < FIM;
}

const lerFechado = () => {
  try {
    return sessionStorage.getItem(CHAVE_FECHADO) === "1";
  } catch {
    return false;
  }
};

export default function ReveillonLanding({ siteName, utmSource, theme }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [fechado, setFechado] = useState(lerFechado);
  const ativo = reveillonAtivo();
  const naRota = pathname === REVEILLON_PATH;
  const ehRobo = typeof navigator !== "undefined" && ROBO.test(navigator.userAgent || "");
  const mostrar = ativo && (naRota || (pathname === "/" && !fechado && !ehRobo));

  // Depois do Réveillon, o endereço da categoria volta para a home
  useEffect(() => {
    if (naRota && !ativo) navigate("/", { replace: true });
  }, [naRota, ativo, navigate]);

  useEffect(() => {
    if (!mostrar) return undefined;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = anterior;
    };
  }, [mostrar]);

  if (!mostrar) return null;

  const entrarNoSite = () => {
    try {
      sessionStorage.setItem(CHAVE_FECHADO, "1");
    } catch {
      // modo privado: a landing volta a aparecer na próxima visita à home
    }
    setFechado(true);
    if (naRota) navigate("/");
  };

  const src = `${LANDING_URL}?utm_source=${encodeURIComponent(utmSource)}&utm_medium=site&utm_campaign=reveillon-trancoso-2027`;

  return (
    <div
      role="dialog"
      aria-label={REVEILLON_LABEL}
      style={{ position: "fixed", inset: 0, zIndex: 2147483000, display: "flex", flexDirection: "column", background: "#000" }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          minHeight: 52,
          padding: "6px 12px",
          background: theme.bar,
          color: theme.text,
          fontFamily: "Nunito, system-ui, sans-serif",
        }}
      >
        <strong style={{ fontSize: 14, letterSpacing: "0.02em" }}>{REVEILLON_LABEL}</strong>
        <button
          type="button"
          onClick={entrarNoSite}
          style={{
            minHeight: 44,
            padding: "0 16px",
            border: 0,
            borderRadius: 999,
            background: theme.buttonBg,
            color: theme.buttonText,
            fontFamily: "inherit",
            fontSize: 14,
            fontWeight: 700,
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          Entrar na {siteName}
        </button>
      </div>
      <iframe
        title={`${REVEILLON_LABEL}: Passaporte Réveillon`}
        src={src}
        allow="autoplay; fullscreen; clipboard-write"
        style={{ flex: 1, width: "100%", border: 0, display: "block" }}
      />
    </div>
  );
}
