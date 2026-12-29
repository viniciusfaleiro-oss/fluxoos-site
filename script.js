"use strict";
const config = window.WORKFLOW_CONFIG || {};
const painel = config.painel || "https://app.useworkflow.com.br/painel.html";
const numero = String(config.whatsapp || document.getElementById("lead-form")?.dataset.whatsapp || "").replace(/\D/g, "");
document.querySelectorAll('a[href="https://app.useworkflow.com.br/painel.html"]').forEach(a => a.href = painel);

const ano = document.getElementById("ano-atual");
if (ano) ano.textContent = new Date().getFullYear();

const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu-navegacao");
function fecharMenu() {
  menu.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Abrir menu");
}
toggle.addEventListener("click", () => {
  const aberto = menu.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(aberto));
  toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", fecharMenu));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.classList.contains("is-open")) { fecharMenu(); toggle.focus(); }
});
window.addEventListener("resize", () => { if (window.innerWidth > 1050) fecharMenu(); });

const tabs = [...document.querySelectorAll('[role="tab"]')];
function ativarTab(tab, focar = false) {
  tabs.forEach(item => {
    const ativa = item === tab;
    item.setAttribute("aria-selected", String(ativa));
    item.tabIndex = ativa ? 0 : -1;
    document.getElementById(item.getAttribute("aria-controls")).hidden = !ativa;
  });
  if (focar) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => ativarTab(tab));
  tab.addEventListener("keydown", e => {
    let proximo;
    if (e.key === "ArrowRight") proximo = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") proximo = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") proximo = 0;
    if (e.key === "End") proximo = tabs.length - 1;
    if (proximo !== undefined) { e.preventDefault(); ativarTab(tabs[proximo], true); }
  });
});

function urlWhatsApp(mensagem) {
  return "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem);
}
document.querySelectorAll("[data-whatsapp-link]").forEach(a => {
  if (/^\d{10,15}$/.test(numero)) a.href = urlWhatsApp("Olá! Gostaria de conhecer o WorkFlow e as condições de acesso.");
});

const form = document.getElementById("lead-form");
const telefone = document.getElementById("lead-whatsapp");
const plano = document.getElementById("lead-plano");
// Os preços repetem os de planos.js, no sistema. Mudou lá, mude aqui e no index.html.
const opcoesPlano = Object.freeze({
  TESTE: "Teste de 7 dias",
  ESSENCIAL_MENSAL: "Plano Essencial mensal, R$ 59,90 por mês",
  ESSENCIAL_ANUAL: "Plano Essencial anual, R$ 599 por ano",
  PROFISSIONAL_MENSAL: "Plano Profissional mensal, R$ 109,90 por mês",
  PROFISSIONAL_ANUAL: "Plano Profissional anual, R$ 999 por ano",
  EQUIPE_MENSAL: "Plano Equipe mensal, R$ 149,99 por mês",
  EQUIPE_ANUAL: "Plano Equipe anual, R$ 1.499,99 por ano"
});

// Hoje os botões encaminham a solicitação para o formulário comercial.
// O checkout só deve ser ativado após o backend implementar a cobrança,
// confirmar pagamentos e validar a assinatura em todas as rotas protegidas.
let checkoutPage = null;
if (config.checkoutPage) {
  try {
    const destino = new URL(config.checkoutPage);
    if (destino.protocol === "https:" && destino.origin === new URL(painel).origin) {
      checkoutPage = destino;
    }
  } catch {}
}
document.querySelectorAll("[data-plan]").forEach(link => {
  const chave = link.dataset.plan;
  if (!Object.hasOwn(opcoesPlano, chave)) return;
  if (checkoutPage && chave !== "TESTE") {
    const destino = new URL(checkoutPage.href);
    destino.searchParams.set("plano", chave);
    link.href = destino.href;
  } else {
    link.addEventListener("click", () => {
      plano.value = chave;
    });
  }
});
const feedback = document.getElementById("form-feedback");
telefone.addEventListener("input", () => telefone.setCustomValidity(""));
form.addEventListener("submit", e => {
  e.preventDefault();
  const dados = new FormData(form);
  const nome = String(dados.get("nome") || "").trim();
  const empresa = String(dados.get("empresa") || "").trim();
  const whatsapp = String(dados.get("whatsapp") || "").trim();
  const chavePlano = String(dados.get("plano") || "");
  const interesse = Object.hasOwn(opcoesPlano, chavePlano) ? opcoesPlano[chavePlano] : "Demonstração";
  const digitos = whatsapp.replace(/\D/g, "");
  if (!nome || !empresa) {
    feedback.textContent = "Preencha seu nome e o nome da empresa.";
    feedback.hidden = false;
    return;
  }
  if (!/^(?:55)?\d{10,11}$/.test(digitos)) {
    telefone.setCustomValidity("Informe um telefone com DDD, incluindo 10 ou 11 dígitos (ou o DDI 55).");
    telefone.reportValidity();
    return;
  }
  if (!/^\d{10,15}$/.test(numero)) {
    feedback.textContent = "O contato comercial ainda não está configurado.";
    feedback.hidden = false;
    return;
  }
  const mensagem = [
    "Olá! Vi o site do WorkFlow e gostaria de " + (chavePlano === "TESTE" ? "pedir um teste de 7 dias." : interesse === "Demonstração" ? "solicitar uma demonstração." : "solicitar a contratação."),
    "Interesse: " + interesse,
    "Nome: " + nome,
    "Empresa: " + empresa,
    "WhatsApp: " + whatsapp
  ].join("\n");
  feedback.hidden = false;
  feedback.textContent = "Abrindo o WhatsApp… envie a mensagem para concluir sua solicitação.";
  document.dispatchEvent(new Event("wf-contato"));
  window.location.assign(urlWhatsApp(mensagem));
});

// Vídeo: só é baixado quando a pessoa pede para assistir.
const video = document.getElementById("video-demonstracao"), botaoVideo = document.getElementById("tocar-video");
video.controls = false; // Antes de tocar, só o botão grande; sem JavaScript, os controles do navegador continuam.
document.querySelectorAll("[data-tocar-video]").forEach(b => b.addEventListener("click", () => {
  video.play().catch(() => { video.controls = botaoVideo.hidden = true; }); // Se o navegador recusar, os controles continuam disponíveis.
}));
video.addEventListener("play", () => { video.controls = botaoVideo.hidden = true; });
video.addEventListener("ended", () => { video.load(); video.controls = botaoVideo.hidden = false; });
// Capturas reais dos módulos, quando configuradas.
document.querySelectorAll("[data-module-media]").forEach(figura => {
  const modulo = figura.dataset.moduleMedia;
  const src = config.capturas?.[modulo];
  if (!src) return;
  const img = new Image();
  img.alt = "Tela de demonstração do módulo " + (document.getElementById("tab-" + modulo)?.textContent || modulo);
  img.className = "real-screenshot";
  img.addEventListener("load", () => {
    const legenda = document.createElement("figcaption");
    legenda.textContent = "Tela de demonstração do WorkFlow";
    figura.replaceChildren(img, legenda);
  }, {once:true});
  img.src = src;
});
const galeria = document.getElementById("photo-gallery");
if (Array.isArray(config.fotos)) config.fotos.forEach(foto => {
  if (!foto?.src || !foto?.alt) return;
  const img = new Image();
  img.alt = foto.alt;
  img.addEventListener("load", () => {
    const figura = document.createElement("figure");
    figura.append(img);
    if (foto.legenda) {
      const legenda = document.createElement("figcaption");
      legenda.textContent = foto.legenda;
      figura.append(legenda);
    }
    galeria.append(figura);
    galeria.hidden = false;
  }, {once:true});
  img.src = foto.src;
});
