# Como instalar o tema Litoral na sua loja Shopify

## O que tem nesta pasta

| Arquivo / pasta | Para que serve |
|---|---|
| `litoral-theme.zip` | **O tema pronto para subir na Shopify** |
| `litoral-theme/` | O mesmo tema descompactado (para editar o código) |
| `site-html/` | Protótipo do site em HTML puro (abra `index.html` no navegador) |
| `assets-marca/` | Logos, banners e as fotos dos 30 produtos (`assets-marca/produtos/`, uma frente `-1.jpg` e um verso `-2.jpg` por cor) |
| `produtos-exemplo.csv` | 30 produtos fictícios (camisetas, oversized, regatas, bermudas, bonés e acessórios) com Cor + Tamanho |
| `prompts-ia.md` | Prompts para gerar fotos realistas das pessoas usando a marca |
| `ferramentas/` | `npm run gerar` recria as imagens, o CSV e os dados do site; `node montar-tema.mjs` recria o `theme.css` do tema a partir do CSS do site |

---

## 1. Subir o tema (5 minutos)
1. No painel da Shopify, abra **Loja virtual → Temas**.
2. Desça até **Biblioteca de temas**. Clique em **Adicionar tema → Fazer upload de arquivo .zip**.
3. Escolha o arquivo `litoral-theme.zip` e aguarde.
4. O tema aparece na biblioteca como **Litoral Everywhere**. Ainda não clique em Publicar.

## 2. Criar os menus
Abra **Loja virtual → Navegação**.
- **Menu principal** (`main-menu`): crie o item **Shop** e, dentro dele, as coleções *Camisetas*, *Oversized*, *Regatas*, *Bermudas*, *Bonés*, *Acessórios* e *Ver tudo*. Itens com subitens viram mega-menu automaticamente. Depois crie **Bermudas**, **Acessórios** e **A Litoral**.
- **Rodapé** (`footer`): Trocas e devoluções, Prazos de entrega, Tabela de medidas e Política de privacidade.
- **Atalhos da coleção** (crie um menu chamado, por exemplo, `Categorias`): Ver tudo, Camisetas, Oversized, Regatas, Bermudas, Bonés e Acessórios.
  - Depois escolha esse menu em **Personalizar → Coleção → Menu dos atalhos de categoria**.
  - Ele vira os botões "Tudo 30 · Camisetas 12 · …" no topo da coleção.

## 3. Cadastrar os produtos
1. Em **Produtos → Importar**, envie o `produtos-exemplo.csv`.
   - Isso cria 30 produtos, com as opções **Cor** e **Tamanho**.
   - O estoque fictício já vem no CSV: alguns tamanhos com 3 unidades aparecem como "poucas unidades", e os que têm 0 aparecem como esgotados.
2. **Fotos**: em cada produto, envie as imagens de `assets-marca/produtos/` na ordem **frente, costas** de cada cor.
   - Exemplo: `camiseta-onda--off-white-1.jpg`, `camiseta-onda--off-white-2.jpg`, `camiseta-onda--azul-mar-1.jpg`, `camiseta-onda--azul-mar-2.jpg`.
   - Depois, em **Variantes**, associe a foto da frente de cada cor às variantes dessa cor.
   - O tema usa a foto seguinte como "costas": ela aparece no hover, no botão "Costas" e na visualização rápida.
3. **Selos nos cards**: as tags `selo:Novo`, `selo:Mais vendida`, `selo:Últimas peças` e `selo:Kit 3 · R$ 99,90` já vêm no CSV.
4. **Coleções**: crie *Camisetas*, *Oversized*, *Regatas*, *Bermudas*, *Bonés* e *Acessórios*.
   - Use coleções automáticas pela condição "Tipo do produto é igual a…".
   - Para as linhas, use a tag (exemplo: `linha:Coordenadas`).
5. **Filtros**: em **Apps → Search & Discovery → Filtros**, ative **Cor**, **Tamanho**, **Preço** e **Tipo**.
   - Eles aparecem na gaveta "Filtrar e ordenar".
   - O filtro Tamanho também vira os botões "Meu tamanho".

## 4. Personalizar
Em **Temas → Litoral Everywhere → Personalizar**:
- **Banner principal:** já vem com 3 slides ilustrados. Troque as imagens pelas fotos geradas com o `prompts-ia.md` (desktop 1920×800 e mobile 750×1000).
- **Produtos (carrossel):** são dois na home, "Últimos lançamentos" e "Pronto pra areia". Escolha a coleção de cada um. O layout pode ser *Carrossel horizontal* (roda do mouse, arrastar, setas e trilho) ou *Grade*.
- **Cabeçalho → Busca:** defina os termos "mais buscados", o menu de categorias e a coleção "em alta" que aparecem ao abrir a lupa.
- **Rodapé:** a opção "Usar os ícones da Litoral" mostra Visa, Mastercard, Elo, Amex, Hipercard, Pix e Boleto.
- **Destaque de linha:** escolha uma imagem e o link da coleção.
- **Galeria / Instagram:** troque as 6 imagens.
- **Configurações do tema** (ícone de engrenagem):
  - cores da paleta;
  - fontes (Montserrat + Inter);
  - parcelamento (3x) e % do Pix;
  - valor do frete grátis;
  - redes sociais.

## 5. Configurar as regras da loja
O tema só **exibe** estes textos. As regras de verdade são configuradas no painel:

| No tema | Onde configurar de verdade |
|---|---|
| "Frete grátis acima de R$ 299" | **Configurações → Frete e entrega**: crie uma taxa grátis com condição de pedido mínimo de R$ 299 |
| "Kit: 3 peças ou mais por R$ 99,90 cada" | **Descontos → Criar desconto → Valor fixo/porcentagem automático** com quantidade mínima de 3 itens. O desconto aparece sozinho na sacola. |
| "5% off no Pix" | No app ou gateway de pagamento que você usa para Pix (Mercado Pago, Pagar.me, Appmax etc.) |
| "3x sem juros" | Nas configurações de parcelamento do seu gateway de cartão |

## 6. Publicar
Volte em **Loja virtual → Temas**. No tema Litoral, clique em **⋯ → Publicar**.

---

### Dúvidas comuns
- **Quero o idioma em português no checkout:** abra **Configurações → Idiomas** e defina Português (Brasil) como padrão.
- **O logo é texto. Posso usar imagem?** Sim. Vá em **Personalizar → Cabeçalho → Imagem do logo**. Use `assets-marca/logos/wordmark.png`.
- **Quero editar o código:** use **Temas → ⋯ → Editar código**, ou o [Shopify CLI](https://shopify.dev/docs/themes/tools/cli) com `shopify theme dev` dentro de `litoral-theme/`.
