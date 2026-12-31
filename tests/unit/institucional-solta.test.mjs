import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Em /institucional o hosting entrega a página estática sem o React, e sem ele o pedido não é gravado.
const html = readFileSync(new URL('../../public/institucional/index.html', import.meta.url), 'utf8');
const script = html.match(/<script id="volta-para-o-site">([\s\S]*?)<\/script>/)?.[1];

const abrir = (pathname, { emQuadro = false, search = '', hash = '' } = {}) => {
  const idas = [];
  const window = {};
  window.parent = emQuadro ? {} : window;
  assert.ok(script, 'script de retorno ausente');
  new Function('window', 'location', script)(window, { pathname, search, hash, replace: (u) => idas.push(u) });
  return idas;
};

test('/institucional aberta direto volta para o site, que grava o pedido', () => {
  assert.deepEqual(abrir('/institucional'), ['/']);
  assert.deepEqual(abrir('/institucional', { search: '?utm=x', hash: '#a' }), ['/?utm=x#a']);
});

test('dentro do quadro ou no arquivo direto dos testes, não redireciona', () => {
  assert.deepEqual(abrir('/institucional', { emQuadro: true }), []);
  assert.deepEqual(abrir('/institucional/index.html'), []);
});
