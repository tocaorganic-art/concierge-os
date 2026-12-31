// Cliente de dados da vitrine estática. Sem servidor próprio:
// só grava formulários públicos (leads e newsletter) no Firestore via REST.
// Leitura, edição e exclusão não existem nesta versão do site.
// Configuração por variáveis de ambiente (VITE_*), nunca no código.
const env = import.meta.env || {};
const cfg = {
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  apiKey: env.VITE_FIREBASE_API_KEY,
};

const indisponivel = (nome) => () =>
  Promise.reject(Object.assign(new Error(`${nome} indisponível na versão estática do site.`), { status: 501 }));

// Únicas coleções graváveis (as regras do Firestore também só permitem criação nelas).
export const COLECOES = { Lead: 'leads_concierge', Newsletter: 'newsletter_concierge' };

const valor = (v) => {
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (v instanceof Date) return { timestampValue: v.toISOString() };
  if (v !== null && typeof v === 'object') return { stringValue: JSON.stringify(v) };
  return { stringValue: String(v) };
};
export const campos = (o) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v != null).map(([k, v]) => [k, valor(v)]));

const gravar = async (nome, dados) => {
  const colecao = COLECOES[nome];
  if (!colecao) throw Object.assign(new Error(`Entidade ${nome} não aceita gravação.`), { status: 501 });
  if (!cfg.projectId || !cfg.apiKey) throw new Error('Firestore não configurado.');
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents/${colecao}?key=${encodeURIComponent(cfg.apiKey)}`;
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: campos({ ...dados, criadoEm: new Date(), origem: 'site-concierge' }) }),
  });
  if (!r.ok) throw new Error(`Firestore ${r.status}`);
  return { ...dados };
};

const entidade = (nome) => ({
  list: async () => [],
  filter: async () => [],
  get: async () => null,
  create: (dados) => gravar(nome, dados),
  bulkCreate: indisponivel('Gravação em lote'),
  update: indisponivel('Edição'),
  delete: indisponivel('Exclusão'),
});

const entities = new Proxy({}, { get: (alvo, nome) => (typeof nome === 'string' ? (alvo[nome] ||= entidade(nome)) : undefined) });

const auth = {
  me: () => Promise.reject(Object.assign(new Error('Sem login nesta versão do site.'), { status: 401 })),
  logout: () => {},
  redirectToLogin: () => {},
  isAuthenticated: () => Promise.resolve(false),
};

export const dataClient = { entities, auth };
