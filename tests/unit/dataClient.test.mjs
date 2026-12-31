// Testes do cliente de dados da vitrine (src/api/dataClient.js).
// Rodar: npm run test:unit
import { test } from "node:test";
import assert from "node:assert/strict";
import { dataClient, COLECOES, campos } from "../../src/api/dataClient.js";

test("só Lead e Newsletter têm coleção gravável", () => {
  assert.deepEqual(Object.keys(COLECOES).sort(), ["Lead", "Newsletter"]);
});

test("leitura devolve vazio e login não existe", async () => {
  assert.deepEqual(await dataClient.entities.Lead.list(), []);
  assert.equal(await dataClient.entities.Lead.get("x"), null);
  await assert.rejects(dataClient.auth.me(), { status: 401 });
});

test("edição, exclusão e lote são indisponíveis", async () => {
  await assert.rejects(dataClient.entities.Lead.update("x", {}), { status: 501 });
  await assert.rejects(dataClient.entities.Lead.delete("x"), { status: 501 });
  await assert.rejects(dataClient.entities.Lead.bulkCreate([]), { status: 501 });
});

test("create em entidade fora da lista é recusado", async () => {
  await assert.rejects(dataClient.entities.Client.create({ nome: "a" }), { status: 501 });
});

test("create sem configuração do Firestore falha sem chamar a rede", async () => {
  let chamou = false;
  const original = globalThis.fetch;
  globalThis.fetch = () => { chamou = true; return Promise.resolve({ ok: true }); };
  try {
    await assert.rejects(dataClient.entities.Lead.create({ nome: "a" }), /não configurado/);
    assert.equal(chamou, false);
  } finally {
    globalThis.fetch = original;
  }
});

test("campos converte tipos e descarta vazios", () => {
  const f = campos({ a: "x", b: 2, c: 1.5, d: true, e: "", f: null });
  assert.deepEqual(f, {
    a: { stringValue: "x" },
    b: { integerValue: "2" },
    c: { doubleValue: 1.5 },
    d: { booleanValue: true },
  });
});
