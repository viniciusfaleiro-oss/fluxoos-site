# WorkFlow — site institucional

Site estático (HTML, CSS e JavaScript). Mantém a hospedagem atual no Vercel e a integração, por link, com o sistema no Render. Não exige npm, compilação ou alterações no banco de dados.

## Atualização do repositório

1. Abra o repositório `fluxoos-site` em um Codespace ou no VS Code local.
2. Faça uma cópia de segurança ou confirme que o código atual está no Git.
3. Extraia o ZIP e copie **o conteúdo** para a raiz do repositório: `index.html`, `style.css`, `script.js`, `config.js`, `assets/` e, se quiser, este README.
4. Abra `index.html` no navegador para visualizar. Também é possível servir com `python3 -m http.server 8000`.
5. Confira o número comercial e a URL do painel em `config.js`. O número foi mantido do site original.
6. Teste a navegação, o WhatsApp e o formulário. Confira se nenhum botão de entrar no sistema aparece. O formulário monta uma mensagem e abre o WhatsApp; ele não cria uma conta nem armazena um lead no site.
7. Faça o commit e o push após confirmar o visual e os dados comerciais. O Vercel poderá atualizar conforme a configuração de deploy já existente.

## Vídeo de apresentação

Fica logo abaixo do início, em `assets/apresentacao.mp4` (computador) e `assets/apresentacao-720.mp4` (celular), com capa em `assets/apresentacao-capa.webp`. Só é baixado quando a pessoa toca para assistir. Para trocar, use três nomes novos em MP4/H.264 com `faststart`: os arquivos de `assets` ficam 7 dias guardados no navegador de quem já visitou, e com o mesmo nome a pessoa continuaria vendo o vídeo antigo. Depois atualize os nomes, a duração no texto e os dados `VideoObject` do `index.html`.

## Visitas e cookies

`medicao.js` mostra o aviso de cookies e envia as visitas ao sistema, que as exibe no Superadmin. Divulgue links com a origem: `https://www.useworkflow.com.br/?de=instagram`. O funcionamento está explicado para o visitante em `cookies.html`; qualquer mudança no script precisa ser refletida lá.

## Segurança

`vercel.json` define os cabeçalhos. A política não aceita script nem estilo embutido no HTML: use arquivos `.js` e classes no `style.css`. `.vercelignore` impede a publicação deste README.

## Adicionar capturas e fotos reais

Salve imagens de demonstração com dados fictícios (ou autorizados) na pasta `assets/`. Configure os caminhos no objeto `capturas`, em `config.js`, para substituir os exemplos ilustrativos de cada módulo. Por exemplo:
```js
capturas: {
  os: "assets/tela-os.webp",
  clientes: "assets/tela-clientes.webp",
  estoque: "assets/tela-estoque.webp",
  acompanhamento: "assets/tela-acompanhamento.webp"
}
```

As fotos adicionais podem ser adicionadas na galeria de demonstração:
```js
fotos: [
  { src: "assets/atendimento.webp", alt: "Descrição da foto", legenda: "Legenda opcional" }
]
```

Sem os arquivos configurados, a galeria fica oculta. Os exemplos visuais são representações ilustrativas, não capturas reais nem contas de acesso.

## Decisões comerciais

O site apresenta três planos, com pagamento mensal ou anual: Essencial (R$ 59,90 ou R$ 599), Profissional (R$ 109,90 ou R$ 999) e Equipe (R$ 149,99 ou R$ 1.499,99). Os preços e limites oficiais ficam em `planos.js`, no repositório fluxoos-sistema; se mudarem lá, mude também `index.html` (cartões, tabela, dúvidas, formulário e dados para o Google) e `script.js`. Até a integração de pagamentos estar pronta, os botões preenchem o plano no formulário e direcionam a solicitação ao WhatsApp. Não há cobrança automática nem fidelidade anunciada. O teste de 7 dias é pedido pelo WhatsApp e liberado à mão no Superadmin. Os recursos descritos correspondem aos módulos desenvolvidos até 29/12/2026; não há promessa de ferramentas futuras específicas.

A logo e o ícone foram recortados da prancha enviada, mantendo a arte original. A logo do aplicativo no Render não foi alterada nesta etapa.


## Preparação para pagamento com Asaas

`config.checkoutPage` deve permanecer vazio até existir uma tela de inscrição e contratação no backend, com acesso restrito às empresas pagantes. Quando habilitado, o link deve apontar à mesma origem HTTPS do painel e recebe apenas a escolha, como `plano=ESSENCIAL_MENSAL` ou `plano=EQUIPE_ANUAL`. O backend deve validar essa escolha e definir o valor pela tabela de `planos.js`, sem confiar no valor que vier do navegador.

O próximo trabalho é no repositório fluxoos-sistema:
- Cadastro de empresas pendentes, metadados da assinatura e vigência, com controle central de autorização nas APIs e no fluxo de eventos. Preservar contas de teste sob regras explicitamente definidas.
- Integração inicial com a conta Sandbox do Asaas, usando chaves apenas no servidor; criação de cliente e checkout/assinatura com periodicidade mensal ou anual.
- Webhook autenticado, persistido e idempotente; verificar os dados do pagamento no Asaas, sua correspondência à empresa/plano/valor e o evento de recebimento/confirmado acordado, antes de conceder acesso.
- Renovação, expiração, cancelamento, inadimplência, estorno, chargeback, recuperação e testes com empresas diferentes.
- A página de retorno de checkout não autoriza acesso por si só.

Referências oficiais: https://docs.asaas.com/docs/sandbox, https://docs.asaas.com/docs/checkout-com-assinatura-recorrente, https://docs.asaas.com/docs/payment-events, https://docs.asaas.com/docs/como-implementar-idempotencia-em-webhooks, https://docs.asaas.com/docs/sobre-os-webhooks.

O site não mostra botão para entrar no sistema: o acesso é informado depois do pagamento. Os links existem no `index.html`, mas ficam ocultos (`data-acesso-painel hidden`); não remova o `hidden`. Ocultar o link não protege nada: quem controla o acesso é o backend.
