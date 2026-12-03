#!/usr/bin/env node
/**
 * prerender-head.js — injeta <title>, description, canonical, og e robots
 * por rota no dist, para o crawler receber o head correto sem executar JS.
 * Rodar depois do `vite build`.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, '..', 'dist');
const BASE = 'https://tocaconcierge.com.br';
const ROUTES = [
  { path: "/institucional", title: "Toca Concierge | Concierge de luxo em Trancoso, Bahia", description: "Concierge de alto padrão em Trancoso: villas e casas com equipe dedicada, chef particular, transfers, beach clubs e experiências exclusivas no Quadrado." },
  { path: "/Sobre", title: "Sobre o Toca Concierge | Trancoso, Bahia", description: "Quem somos: o Toca Concierge cuida da chegada à partida em Trancoso, com hospedagem de alto padrão, equipe na casa e curadoria de experiências." },
  { path: "/About", title: "About Toca Concierge | Luxury concierge in Trancoso, Brazil", description: "Luxury concierge in Trancoso, Bahia: high-end villas with dedicated staff, private chef, transfers, beach clubs and curated experiences." },
  { path: "/Contact", title: "Contato | Toca Concierge Trancoso", description: "Fale com o Toca Concierge: villas, equipe na casa, chef particular e experiências em Trancoso. Atendimento em português, espanhol e inglês." },
  { path: "/FAQ", title: "Perguntas frequentes | Toca Concierge Trancoso", description: "Dúvidas sobre hospedagem, equipe, chef particular, transfers e reservas em Trancoso, respondidas pelo Toca Concierge." },
  { path: "/Curadoria", title: "Curadoria de experiências em Trancoso | Toca Concierge", description: "Seleção do Toca Concierge: praias, restaurantes, beach clubs, passeios e festas privadas em Trancoso e no litoral de Porto Seguro." },
  { path: "/Nossas-Experiencias", title: "Nossas experiências em Trancoso | Toca Concierge", description: "Experiências do Toca Concierge em Trancoso: dias de praia, jantares privados, passeios de barco, festas em villa e roteiros sob medida." },
  { path: "/Nosso-Publico", title: "Nosso público | Toca Concierge Trancoso", description: "Para quem viaja com família, recebe convidados ou realiza eventos privados em Trancoso: o padrão de atendimento do Toca Concierge." },
  { path: "/Proposta", title: "Proposta de concierge em Trancoso | Toca Concierge", description: "Peça uma proposta de concierge em Trancoso: hospedagem, equipe na casa, chef, transfers e experiências com orçamento sob medida." },
  { path: "/Reservar", title: "Reservar | Toca Concierge Trancoso", description: "Reserve sua estadia com o Toca Concierge em Trancoso: casas de alto padrão, equipe dedicada e experiências exclusivas." },
  { path: "/planos", title: "Planos de concierge em Trancoso | Toca Concierge", description: "Planos do Toca Concierge para villas e casas em Trancoso: gestão de equipe, hospedagem, experiências e atendimento dedicado." }
];
const NOINDEX = [];

const src = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

function build(route) {
  const url = BASE + (route.path === '/' ? '/' : route.path);
  let out = src
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${route.description}" />`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${route.title}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${route.description}" />`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${route.title}" />`)
    .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${route.description}" />`);
  if (route.noindex) {
    out = out.replace('</head>', '    <meta name="robots" content="noindex, follow" />\n  </head>');
  }
  return out;
}

const all = ROUTES.concat(NOINDEX.map(p => ({ path: p, title: '', description: '', noindex: true })))
  .filter(r => r.title);
let n = 0;
for (const r of ROUTES) {
  const dir = path.join(DIST, r.path.replace(/^\//, ''));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), build(r));
  n++;
}
console.log(`prerender-head: ${n} rotas geradas`);
