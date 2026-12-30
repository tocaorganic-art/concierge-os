import test from 'node:test';
import assert from 'node:assert/strict';
import { avisarPedido } from '../../src/lib/avisoLead.js';

const config = { VITE_EMAILJS_SERVICE_ID: 's', VITE_EMAILJS_TEMPLATE_ID: 't', VITE_EMAILJS_PUBLIC_KEY: 'k' };
const pedido = { nome: 'Ana', whatsapp: '73 90000-0000', mensagem: 'Passeio', quando: 'janeiro', pessoas: '2' };

test('manda nome, contato e pedido', async () => {
  let corpo;
  const ok = await avisarPedido(pedido, config, async (_url, o) => { corpo = JSON.parse(o.body); return { ok: true }; });
  assert.equal(ok, true);
  assert.equal(corpo.template_params.nome, 'Ana');
  assert.equal(corpo.template_params.whatsapp, '73 90000-0000');
  assert.equal(corpo.template_params.mensagem, 'Passeio');
});

test('falha no envio não lança erro', async () => {
  assert.equal(await avisarPedido(pedido, config, async () => { throw new Error('rede'); }), false);
  assert.equal(await avisarPedido(pedido, {}, async () => ({ ok: true })), false);
});
