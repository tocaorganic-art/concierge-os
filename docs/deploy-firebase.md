# Deploy no Firebase Hosting (tocaconcierge.com.br)

Estado (07/12/2026): vitrine pública estática. Sem Base44, painel, login, IA, SMS ou upload. Plano Spark apenas (sem cartão). Nenhum deploy e nenhum DNS foram feitos por este PR.

## O que o site é
1. Site institucional (`public/institucional/index.html`, aberto em iframe por rota real), páginas `/About` e `/Contact`, e 404 em pt-BR.
2. `src/api/dataClient.js`: único ponto de dados. Só cria documentos em `leads_concierge` e `newsletter_concierge` (Firestore REST). Leitura, edição e exclusão não existem.
3. `firestore.rules`: somente criação em `leads_concierge`, `newsletter_concierge`, `leads_experience` e `experience_newsletter` (o Firestore é compartilhado com o site Experience; o arquivo é idêntico nos dois repositórios); todo o resto negado.

## `firebase.json`
1. Publica `dist` (saída de `npm run build`, que roda o prerender de head por rota).
2. Rewrite de SPA `** -> /index.html`; arquivos existentes têm prioridade.
3. Cache longo só em `/assets/**`; HTML e `/sw.js` com `no-cache`; `nosniff`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`.

## Variáveis do build (nunca no código)
1. `VITE_FIREBASE_PROJECT_ID`
2. `VITE_FIREBASE_API_KEY` (chave web do Firebase; é pública por desenho, a proteção está nas regras)

Sem elas o site funciona, mas qualquer gravação de formulário falha com "Firestore não configurado".

## Passo a passo (PowerShell, na pasta do repositório)
```powershell
npm ci
npx firebase-tools login --reauth
npx firebase-tools hosting:sites:list --project toca-eventos
npx firebase-tools target:apply hosting concierge toca-concierge-site --project toca-eventos
npm run build
npx firebase-tools hosting:channel:deploy preview --only concierge --project toca-eventos
npx firebase-tools deploy --only hosting:concierge --project toca-eventos
```
Se algum comando mostrar "upgrade", "Blaze" ou pedir cartão, pare.

## Testes
`npm run lint`, `npm run test:unit` e `npm test` (Playwright; use `PW_PORT=4181 npm test` se a porta 4173 estiver ocupada).

## Domínio (só com OK do Tony)
Console Firebase > Hosting > `toca-concierge-site` > Adicionar domínio personalizado. Trocar o DNS tira o site do Base44; só depois do preview aprovado.
