"use strict";
// Aviso de cookies e contagem de visitas do WorkFlow. Sem empresa externa. Detalhes em /cookies.html.
(() => {
  const DESTINO = "https://app.useworkflow.com.br/publico/visita";
  const REAL = /(^|\.)useworkflow\.com\.br$/.test(location.hostname); // Testes e prévias não entram na conta.
  const ler = nome => document.cookie.split("; ").find(c => c.startsWith(nome + "="))?.split("=")[1];
  const gravar = (nome, valor, dias) => { document.cookie = `${nome}=${valor}; Path=/; Max-Age=${dias * 86400}; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`; };
  const escolha = () => ler("wf_cookies");
  const parametros = new URLSearchParams(location.search);
  const de = parametros.get("de") || parametros.get("utm_source") || (parametros.has("gclid") ? "Google" : undefined);
  const campanha = parametros.get("campanha") || parametros.get("utm_campaign") || undefined;
  let contada = false;

  function registrar(evento) {
    if (escolha() === "recusou" || navigator.globalPrivacyControl) return;
    const dados = { evento, pagina: location.pathname.replace(/index\.html$/, ""), de, campanha, referencia: origemExterna(), visitante: escolha() === "aceitou" ? ler("wf_visitante") : undefined };
    document.dispatchEvent(new CustomEvent("wf-medicao", { detail: dados }));
    if (REAL) fetch(DESTINO, { method: "POST", mode: "cors", credentials: "omit", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify(dados) }).catch(() => {});
  }
  // Só o endereço do site de onde a pessoa veio, sem o caminho nem a busca.
  function origemExterna() { try { const o = new URL(document.referrer); return o.host === location.host ? undefined : o.origin; } catch { return undefined; } }
  // Mudar de página dentro do site não é uma visita nova.
  function contarVisita() {
    if (contada) return;
    contada = true;
    if (!document.referrer || origemExterna() || de) registrar("VISITA");
  }

  function escolher(valor) {
    gravar("wf_cookies", valor, 180);
    if (valor === "aceitou") gravar("wf_visitante", ler("wf_visitante") || crypto.randomUUID(), 90);
    else gravar("wf_visitante", "", 0);
    document.querySelector(".aviso-cookies")?.remove();
    mostrarSituacao();
    contarVisita();
  }
  function mostrarSituacao() {
    const s = document.getElementById("cookies-situacao");
    if (s) s.textContent = { aceitou: "Você aceitou os cookies.", recusou: "Você recusou. Nenhuma visita sua é contada." }[escolha()] || "Você ainda não escolheu.";
  }
  document.addEventListener("click", ev => {
    const b = ev.target.closest("[data-cookies]");
    if (b) escolher(b.dataset.cookies);
    if (ev.target.closest("[data-whatsapp-link],[data-contato]")) { contarVisita(); registrar("CONTATO"); }
  });
  document.addEventListener("wf-contato", () => { contarVisita(); registrar("CONTATO"); });
  document.getElementById("video-demonstracao")?.addEventListener("play", () => { contarVisita(); registrar("VIDEO"); }, { once: true });

  if (!escolha() && !document.getElementById("cookies-situacao")) {
    const a = document.createElement("section");
    a.className = "aviso-cookies";
    a.setAttribute("aria-label", "Aviso de cookies");
    a.innerHTML = '<p>Contamos as visitas sem identificar você. Se aceitar, um cookie nosso também reconhece quando você volta. <a href="/cookies.html">Saiba mais</a></p><p class="escolhas"><button type="button" class="btn btn-outline" data-cookies="recusou">Recusar</button><button type="button" class="btn btn-outline" data-cookies="aceitou">Aceitar</button></p>';
    document.body.append(a);
  }
  mostrarSituacao();
  // Dá um tempo para a escolha; quem sai antes também é contado, sem identificação.
  if (escolha()) contarVisita();
  else { setTimeout(contarVisita, 8000); addEventListener("pagehide", contarVisita); }
})();
