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
// /institucional NÃO entra aqui: dist/institucional/index.html é o site estático
// (copiado de public/) que o iframe carrega; sobrescrevê-lo com o shell do SPA
// fazia o iframe mostrar a página 404.
const ROUTES = [
  { path: "/Sobre", h1: "Sobre o Toca Concierge", title: "Sobre o Toca Concierge | Trancoso, Bahia", description: "Quem somos: o Toca Concierge cuida da chegada à partida em Trancoso, com hospedagem de alto padrão, equipe na casa e curadoria de experiências." },
  { path: "/About", h1: "About Toca Concierge", title: "About Toca Concierge | Luxury concierge in Trancoso, Brazil", description: "Luxury concierge in Trancoso, Bahia: high-end villas with dedicated staff, private chef, transfers, beach clubs and curated experiences." },
  { path: "/Contact", h1: "Contato", title: "Contato | Toca Concierge Trancoso", description: "Fale com o Toca Concierge: villas, equipe na casa, chef particular e experiências em Trancoso. Atendimento em português, espanhol e inglês." },
  { path: "/FAQ", h1: "Perguntas frequentes", title: "Perguntas frequentes | Toca Concierge Trancoso", description: "Dúvidas sobre hospedagem, equipe, chef particular, transfers e reservas em Trancoso, respondidas pelo Toca Concierge." },
  { path: "/Curadoria", h1: "Curadoria de experiências em Trancoso", title: "Curadoria de experiências em Trancoso | Toca Concierge", description: "Seleção do Toca Concierge: praias, restaurantes, beach clubs, passeios e festas privadas em Trancoso e no litoral de Porto Seguro." },
  { path: "/Nossas-Experiencias", h1: "Nossas experiências em Trancoso", title: "Nossas experiências em Trancoso | Toca Concierge", description: "Experiências do Toca Concierge em Trancoso: dias de praia, jantares privados, passeios de barco, festas em villa e roteiros sob medida." },
  { path: "/Nosso-Publico", h1: "Nosso público", title: "Nosso público | Toca Concierge Trancoso", description: "Para quem viaja com família, recebe convidados ou realiza eventos privados em Trancoso: o padrão de atendimento do Toca Concierge." },
  { path: "/Proposta", h1: "Proposta de concierge em Trancoso", title: "Proposta de concierge em Trancoso | Toca Concierge", description: "Peça uma proposta de concierge em Trancoso: hospedagem, equipe na casa, chef, transfers e experiências com orçamento sob medida." },
  { path: "/Reservar", h1: "Reservar estadia em Trancoso", title: "Reservar | Toca Concierge Trancoso", description: "Reserve sua estadia com o Toca Concierge em Trancoso: casas de alto padrão, equipe dedicada e experiências exclusivas." }
];
const NOINDEX = [];

const src = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

// H1 no HTML cru; o React substitui o conteúdo do #root ao montar
const comH1 = (html, h1) =>
  h1 ? html.replace('<div id="root"></div>', `<div id="root"><h1 class="sr-only">${h1}</h1></div>`) : html;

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
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: route.title, description: route.description, url, isPartOf: { '@type': 'WebSite', name: 'Toca Concierge', url: BASE + '/' } });
  out = out.replace('</head>', `    <script type="application/ld+json">${ld}</script>\n  </head>`);
  out = comH1(out, route.h1);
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

// Rotas reais do app sem head proprio: recebem o shell (noindex) para que o
// Firebase sirva 200 nelas e 404 de verdade em qualquer outra URL.
const SHELL_ROUTES = ["/reveillon-trancoso-2027"];
const noindexShell = src.replace('</head>', '    <meta name="robots" content="noindex, follow" />\n  </head>');
for (const p of SHELL_ROUTES) {
  const dir = path.join(DIST, p.replace(/^\//, ''));
  if (fs.existsSync(path.join(dir, 'index.html'))) continue;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), noindexShell);
}
// 404.html: o Firebase serve com status 404 quando nenhuma rota casa (o React mostra PageNotFound).
// 404 sem canonical da home e com uma única meta robots
fs.writeFileSync(path.join(DIST, '404.html'), src
  .replace(/<link rel="canonical"[^>]*>\s*/, '')
  .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />'));
fs.writeFileSync(path.join(DIST, 'index.html'), comH1(src, "Toca Concierge em Trancoso"));
console.log(`prerender-head: ${n} rotas geradas + shells + 404.html`);
