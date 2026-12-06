// Atualiza o ano do rodapé automaticamente
const anoEl = document.getElementById("ano-atual");
if (anoEl) {
  anoEl.textContent = new Date().getFullYear();
}

// Abre e fecha respostas do FAQ
const faqButtons = document.querySelectorAll(".faq-question");
faqButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    if (item) {
      item.classList.toggle("open");
    }
  });
});

// Envia os dados preenchidos direto para o WhatsApp comercial
const form = document.getElementById("lead-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const dados = new FormData(form);
    const nome = String(dados.get("nome") || "").trim();
    const empresa = String(dados.get("empresa") || "").trim();
    const whatsappCliente = String(dados.get("whatsapp") || "").trim();
    const numeroDestino = form.dataset.whatsapp || "5555999999999";

    const mensagem = [
      "Olá! Vi o site e quero testar o sistema de Orçamentos, OS e Estoque por 7 dias.",
      `Nome: ${nome}`,
      `Empresa: ${empresa}`,
      `WhatsApp: ${whatsappCliente}`
    ].join("\n");

    const url = `https://wa.me/${numeroDestino}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}