# Deploy no Firebase Hosting (tocaconcierge.com.br)

Estado (05/12/2026): só a configuração está no repositório. Nenhum site de Hosting foi criado, nenhum deploy e nenhum DNS foram feitos. Plano Spark apenas (sem cartão).

## O que o `firebase.json` faz
1. Publica a pasta `dist` (saída do `npm run build`, que já roda o prerender de head por rota).
2. Fallback de SPA para `/index.html`; arquivos que existem (páginas pré-renderizadas, ex.: `/Sobre/index.html`) têm prioridade.
3. Cache longo só em `/assets/**` (arquivos com hash); HTML e `/sw.js` com `no-cache`.
4. Cabeçalhos: `nosniff`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`. Sem CSP de propósito (poderia quebrar scripts do Base44).
5. Sem proxy `/api`, sem Functions, sem Cloud Run: nada disso existe no Spark. O app fala com o Base44 direto (variável `VITE_BASE44_BACKEND_URL`).

## Variáveis do build
1. `VITE_BASE44_APP_ID`: id do app no Base44 (configurações do app no editor do Base44).
2. `VITE_BASE44_BACKEND_URL=https://base44.app`: faz o SDK chamar o Base44 de outro domínio. [CONFIRMADO: o Base44 responde o preflight CORS com `access-control-allow-origin: *`]
3. `VITE_BASE44_APP_BASE_URL`: URL do app publicado no Base44 (usada pelo SDK em redirecionamentos de login). [HIPÓTESE sobre o efeito exato]
4. Nota deste PR: `src/api/base44Client.js` ganhou `serverUrl: import.meta.env.VITE_BASE44_BACKEND_URL || ""`. Sem a variável o comportamento é idêntico ao de hoje (mesmo domínio).

## Testado em 05/12/2026
1. [CONFIRMADO] `npm ci` e `npm run build` passam com as variáveis acima.
2. [CONFIRMADO] Emulador local de Hosting com este `firebase.json`: `/`, rotas pré-renderizadas e rota inexistente respondem 200 (título correto nas pré-renderizadas).
3. [NÃO TESTADO] Chamadas reais ao Base44 a partir de um domínio Firebase (gravam dados) e login. Login e caminhos `/api/...` escritos à mão no código são relativos e não funcionam em domínio diferente do Base44. [HIPÓTESE]

## Um site por domínio no mesmo projeto
1. O Hosting aceita vários sites por projeto (até 36) e o Spark lista "multiple sites" (firebase.google.com/docs/hosting/multisites). Cada site tem `SITE_ID` (até 30 caracteres, único no mundo) e seus domínios.
2. Sugestão: no projeto `toca-eventos`, criar o site `toca-concierge-site` e ligar tocaconcierge.com.br a ele. Se o id estiver ocupado, o comando avisa; escolha outro.

## Passo a passo (PowerShell, na pasta deste repositório)
1. Instalar dependências. Termina sem erro.
```powershell
npm ci
```
2. Entrar no Firebase. Deve aparecer "Success! Logged in as ...".
```powershell
npx firebase-tools login
```
3. Criar o site de Hosting (uma vez). Deve mostrar o site criado e a URL `https://toca-concierge-site.web.app`.
```powershell
npx firebase-tools hosting:sites:create toca-concierge-site --project toca-eventos
```
4. Ligar o alvo `concierge` ao site (uma vez; grava `.firebaserc` local).
```powershell
npx firebase-tools target:apply hosting concierge toca-concierge-site --project toca-eventos
```
5. Variáveis do build (um comando por bloco; troque pelo id real do app).
```powershell
$env:VITE_BASE44_APP_ID = "COLE_O_ID_DO_APP"
```
```powershell
$env:VITE_BASE44_BACKEND_URL = "https://base44.app"
```
```powershell
$env:VITE_BASE44_APP_BASE_URL = "COLE_A_URL_DO_APP_NO_BASE44"
```
6. Gerar o site. Termina com "prerender-head: ... rotas geradas".
```powershell
npm run build
```
7. Preview (não é o canal live). Deve imprimir uma "Channel URL" válida por 7 dias.
```powershell
npx firebase-tools hosting:channel:deploy preview --only concierge --project toca-eventos
```
8. Abrir a URL do preview e conferir home, páginas internas e formulários (sem enviar de verdade).
9. Só depois de aprovado, publicar no live em `toca-concierge-site.web.app`. Deve terminar com "Deploy complete!".
```powershell
npx firebase-tools deploy --only hosting:concierge --project toca-eventos
```
Se algum comando mostrar "upgrade", "Blaze" ou pedir cartão, pare e não confirme.

## Domínio (só com OK do Tony)
1. Console Firebase > Hosting > site `toca-concierge-site` > Adicionar domínio personalizado > tocaconcierge.com.br.
2. Criar no DNS os registros que o console pedir. Hoje o domínio aponta para o Base44; trocar o DNS tira o site de lá e passa para o Firebase, então só com o preview aprovado.
3. SSL gratuito é emitido pelo Firebase após a verificação. [HIPÓTESE no Spark, confirmar no console]
