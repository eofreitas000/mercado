# Mercado Fácil — demonstração de supermercado

Site demonstrativo responsivo feito com HTML, CSS e JavaScript puro. Não precisa de servidor, banco de dados ou instalação de dependências.

## Como visualizar
1. Baixe ou extraia os arquivos.
2. Abra `index.html` no navegador.

## Como publicar no GitHub Pages
1. Crie um repositório no GitHub.
2. Envie os arquivos `index.html`, `style.css`, `script.js` e `README.md` para a raiz do repositório.
3. No repositório, acesse **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
6. Aguarde a publicação e abra o endereço informado pelo GitHub Pages.

## Personalização
- **WhatsApp:** altere `WHATSAPP_NUMBER` no começo de `script.js`. O número está configurado como `5596993227961` (55 + número informado).
- **Nome do mercado:** procure por `Mercado Fácil` em `index.html` para trocar.
- **Logo:** substitua os blocos `SUA LOGO AQUI` em `index.html` pela sua imagem quando tiver a logo.
- **Produtos:** edite a lista `products` no início de `script.js`. Cada produto tem id, seção, nome, descrição, preço, unidade e emoji.
- **Entrega:** o valor mínimo de R$ 100,00 está na regra `subtotal() >= 100` em `script.js`. Atualize também os textos de orientação em `index.html` e `README.md` se mudar esse valor.

## Funcionalidades
- Produtos separados por seções e busca.
- Cada produto abre uma janela pop-up com detalhes e quantidade.
- Carrinho com alteração e remoção de itens.
- Checkout com nome, método de retirada/entrega, endereço e forma de pagamento.
- Entrega liberada somente a partir de R$ 100,00; retirada na loja sempre disponível.
- Montagem automática da lista e envio para o WhatsApp da loja.

## Observação
Este projeto é apenas uma demonstração. Os preços e produtos são exemplos. O site não recebe pagamentos nem confirma estoque; a loja deve confirmar o pedido pelo WhatsApp. A opção de entrega é liberada pelo subtotal dos produtos, sem incluir taxa de entrega.
