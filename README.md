# Litoral Everywhere

Loja de roupas para quem vive a praia: site em HTML e tema Shopify (Online Store 2.0), inspirados no layout da Mith.

**Paleta:** mar `#1E4D5C`, areia `#E6D5B8`, verde restinga `#3E5A3A`, céu `#8EC3DB`, off-white `#F7F3EC`.
**Fontes:** Montserrat (títulos), Inter (texto) e Allura (detalhes manuscritos).

## Estrutura

| Pasta / arquivo | O que é |
|---|---|
| `site-html/` | Protótipo estático: home, coleção, lista de coleções, produto e sacola |
| `litoral-theme/` | Tema Shopify (código-fonte) |
| `litoral-theme.zip` | Tema pronto para upload na Shopify |
| `assets-marca/` | Logos, banners e fotos dos 30 produtos fictícios (SVG + JPG/PNG) |
| `produtos-exemplo.csv` | Importação de produtos da Shopify (Cor + Tamanho, com estoque) |
| `ferramentas/` | Scripts que geram imagens, dados e o CSS do tema |
| `COMO-INSTALAR.md` | Passo a passo para instalar o tema na Shopify |
| `prompts-ia.md` | Prompts para gerar fotos realistas dos banners e produtos |

## Rodar o site localmente

```bash
python3 -m http.server 8787 --directory site-html
```

Depois abra http://localhost:8787.

## Ferramentas

```bash
cd ferramentas
npm install
npm run gerar           # recria imagens, site-html/js/products.js e produtos-exemplo.csv
node montar-tema.mjs    # recria litoral-theme/assets/theme.css a partir do CSS do site
```

Para gerar o zip do tema (os arquivos ficam na raiz do zip):

```bash
cd litoral-theme && zip -qr -FS ../litoral-theme.zip . -x '.*'
```

## Recursos

- Seções em largura total, que acompanham monitores grandes.
- Carrosséis horizontais com trilho:
  - Shift + roda do mouse, arrastar, teclado e trackpad;
  - encaixe suave em cada card.
- Card de produto com frente e costas, cores, selos e compra rápida por tamanho.
- Visualização rápida em modal.
- Busca ao vivo em tela cheia.
- Coleção com filtros, ordenação e "Meu tamanho".
- Sacola lateral que fecha ao clicar fora, com barra de frete grátis e desconto do kit.
- Menu mobile em tela cheia com efeito de vidro fosco.
- Logos das formas de pagamento no rodapé.
