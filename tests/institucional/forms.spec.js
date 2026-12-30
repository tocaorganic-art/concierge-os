import { test, expect } from '@playwright/test';
import { openRoute } from './helpers.js';

// A página "Reservar" tem um único formulário de pedido (grava em leads_concierge
// pela página React, via window.__salvarLead) e, abaixo, os links de contato.

test.describe('Formulários', () => {
  test('o pedido preenchido em Reservar chega à gravação', async ({ page }) => {
    const frame = await openRoute(page, '/Reservar');
    await page.evaluate(() => {
      window.__salvarLead = (dados) => {
        window.__pedido = { ...dados };
        return Promise.resolve();
      };
    });
    await frame.fill('#lead-form input[name="nome"]', 'Pessoa Teste');
    await frame.fill('#lead-form input[name="whatsapp"]', '73999990000');
    await frame.check('#lead-form input[name="aceite"]');
    await frame.click('#lead-form button[type="submit"]');
    await expect(frame.locator('#lead-ok')).toBeVisible();
    const pedido = await page.evaluate(() => window.__pedido);
    expect(pedido).toMatchObject({ nome: 'Pessoa Teste', whatsapp: '73999990000', consentimento: true });
  });

  test('a página Reservar, além do formulário, tem CTAs reais e funcionais (não placeholders)', async ({ page }) => {
    const frame = await openRoute(page, '/Reservar');
    const ctas = await frame.evaluate(() =>
      Array.from(document.querySelectorAll('.reserva-actions a')).map((a) => ({
        href: a.getAttribute('href'),
        text: a.textContent.trim(),
      }))
    );
    expect(ctas.length).toBeGreaterThanOrEqual(3);
    for (const cta of ctas) {
      // Nenhum CTA deve ser um placeholder "#" sem destino real.
      expect(cta.href, `CTA "${cta.text}"`).not.toBe('#');
      expect(cta.href?.length ?? 0, `CTA "${cta.text}" sem href`).toBeGreaterThan(0);
    }
    const hrefs = ctas.map((c) => c.href);
    expect(hrefs).toContain('https://wa.me/5573998283579');
    expect(hrefs).toContain('mailto:contato@tocaexperience.com.br');
    expect(hrefs).toContain('https://instagram.com/tocaexperience');
    expect(hrefs).not.toContain('/dashboard');
  });

  test('o CTA do WhatsApp usa um número com formato válido (código do país + DDD + número)', async ({ page }) => {
    const frame = await openRoute(page, '/Reservar');
    const href = await frame.evaluate(
      () => document.querySelector('.reserva-actions a[href^="https://wa.me/"]')?.getAttribute('href')
    );
    expect(href).toMatch(/^https:\/\/wa\.me\/\d{12,13}$/);
  });
});
