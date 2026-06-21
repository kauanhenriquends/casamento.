/* ── DADOS DO PRESENTE ATUAL ── */
let currentGift = { name: '', amount: 0 };

function openModal(name, amountCents) {
  currentGift = { name, amount: amountCents };
  document.getElementById('modalTitle').textContent = name;
  document.getElementById('modalPrice').textContent =
    'R$ ' + (amountCents / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 });
  document.getElementById('modalStatus').textContent = '';
  document.getElementById('btnPay').disabled = false;
  document.getElementById('btnPay').textContent = 'Pagar com Mercado Pago';
  document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

/* ── MERCADO PAGO ──────────────────────────────────────────────────
   Para ativar o pagamento real:
   1. Crie uma conta no Mercado Pago (mercadopago.com.br)
   2. Acesse: Seu perfil → Configurações → Credenciais
   3. Copie seu PUBLIC KEY e coloque em MP_PUBLIC_KEY abaixo
   4. No seu backend (ou Netlify Functions / Vercel Edge), receba
      a preferência e chame a API do MP com seu ACCESS TOKEN.
   Enquanto isso, ao clicar o botão abre o link de pagamento
   de demonstração do Mercado Pago.
─────────────────────────────────────────────────────────────────── */
const MP_PUBLIC_KEY = 'SEU_PUBLIC_KEY_AQUI'; // ← substitua

async function pagarMercadoPago() {
  const btn = document.getElementById('btnPay');
  const status = document.getElementById('modalStatus');
  btn.disabled = true;
  btn.textContent = 'Gerando link…';
  status.textContent = 'Aguarde, conectando ao Mercado Pago…';

  try {
    /* 
      PRODUÇÃO: Aqui você chama seu backend que cria a preferência
      e retorna o init_point (URL de pagamento).

      Exemplo com backend próprio:
      const res = await fetch('/api/create-preference', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ title: currentGift.name, amount: currentGift.amount / 100 })
      });
      const data = await res.json();
      window.open(data.init_point, '_blank');

      Por enquanto, redireciona para o perfil do MP:
    */
    await new Promise(r => setTimeout(r, 1200)); // simula delay
    const mp_link = `https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=DEMO&title=${encodeURIComponent(currentGift.name)}&price=${currentGift.amount / 100}`;
    // Link de demonstração — troque por data.init_point quando tiver backend
    window.open('https://www.mercadopago.com.br', '_blank');
    status.textContent = '✓ Link de pagamento aberto em nova aba!';
    btn.textContent = 'Pagamento aberto ✓';
  } catch (err) {
    status.textContent = 'Erro ao conectar. Tente novamente.';
    btn.disabled = false;
    btn.textContent = '💳 Pagar com Mercado Pago';
  }
}

/* ── CONFIRMAÇÃO DE PRESENÇA ── */
function confirmarPresenca() {
  const nome = document.getElementById('nome').value.trim();
  const tel = document.getElementById('telefone').value.trim();

  if (!nome) { alert('Por favor, preencha seu nome completo.'); return; }
  if (!tel) { alert('Por favor, preencha seu número de telefone.'); return; }

  const noivosWhatsApp = '5521969185198'; // número do Kauan
  const mensagem = encodeURIComponent(
    `Olá, Kauan e Gabriela! 💍\n\nEstou confirmando minha presença no casamento de vocês!\n\n` +
    `👤 Nome: ${nome}\n📱 Telefone: ${tel}\n\nMal posso esperar por este dia incrível! 🎉`
  );
  const url = `https://wa.me/${noivosWhatsApp}?text=${mensagem}`;
  window.open(url, '_blank');
}

/* ── SCROLL REVEAL SUAVE ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('section:not(#hero), .gift-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});