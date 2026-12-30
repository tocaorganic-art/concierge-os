// Aviso de pedido por e-mail para a equipe, pelo EmailJS (plano grátis), com o mesmo
// modelo do Trancoso Eventos. O pedido já está gravado: falha aqui não vira erro na tela.
export async function avisarPedido(pedido, config, fetchImpl = fetch) {
  const { VITE_EMAILJS_SERVICE_ID: s, VITE_EMAILJS_TEMPLATE_ID: t, VITE_EMAILJS_PUBLIC_KEY: k } = config;
  if (!s || !t || !k) return false;
  try {
    const r = await fetchImpl('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: s,
        template_id: t,
        user_id: k,
        template_params: {
          evento: 'Pedido pelo site Toca Concierge',
          nome: pedido.nome || '',
          whatsapp: pedido.whatsapp || '',
          chegada: pedido.quando || '',
          pessoas: pedido.pessoas || '',
          mensagem: pedido.mensagem || '',
          servicos: '',
          saida: '',
          detalhes: `Idioma: ${pedido.idioma || ''}`,
        },
      }),
    });
    return r.ok;
  } catch {
    return false;
  }
}
