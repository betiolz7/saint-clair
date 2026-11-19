// EDITAR: número do WhatsApp da loja (DDI + DDD + número, só dígitos)
const WHATSAPP = '5500000000000';

// Links de WhatsApp (data-whats="Nome da peça" já preenche a mensagem)
document.querySelectorAll('[data-whats]').forEach(a => {
  const peca = a.dataset.whats;
  const msg = peca
    ? `Olá, Saint Clair! Gostaria de saber mais sobre: ${peca}.`
    : 'Olá, Saint Clair!';
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  a.target = '_blank';
  a.rel = 'noopener';
});

// Fade suave nas fotos quando terminam de carregar
document.querySelectorAll('main img').forEach(img => {
  if (img.complete) return;
  img.classList.add('fade');
  const show = () => img.classList.add('is-loaded');
  img.addEventListener('load', show, { once: true });
  img.addEventListener('error', show, { once: true });
});

document.getElementById('year').textContent = new Date().getFullYear();
