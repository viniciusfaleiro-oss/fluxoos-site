// Configuração comercial e mídia. Links vazios mantêm os espaços ocultos.
// Use arquivos reais (de demonstração ou autorizados), sem dados de clientes.
window.WORKFLOW_CONFIG = {
  whatsapp: "5555999005068", // Número comercial mantido do site anterior. Confirme antes de publicar.
  painel: "https://painel-fluxoos.onrender.com/painel.html",
  // URL da futura página de contratação no backend (mesma origem do painel).
  // Mantenha vazia até cadastro pendente, checkout Asaas e controle de acesso
  // estarem implementados e testados. Nunca coloque chaves de API neste arquivo.
  checkoutPage: "",
  video: "", // Exemplo: "assets/demonstracao.mp4"
  videoPoster: "", // Exemplo: "assets/capa-video.webp"
  capturas: {
    os: "", // Exemplo: "assets/ordens-de-servico.webp"
    clientes: "",
    estoque: "",
    acompanhamento: ""
  },
  fotos: [] // Exemplo: [{src:"assets/foto-empresa.webp", alt:"Descrição da foto", legenda:"..."}]
};
