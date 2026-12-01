# Prompts para gerar fotos realistas (ChatGPT, Midjourney ou Gemini)

Os banners do tema são ilustrações em vetor. Eles funcionam bem, mas fotos de verdade vendem mais. Use os prompts abaixo para gerar as fotos e depois troque as imagens no editor da Shopify, em **Personalizar → Banner principal → Slide → Imagem desktop / Imagem mobile**.

**Dica principal:** anexe ao gerador a imagem da camiseta (`assets-marca/camisetas/*.png`) e peça para a pessoa da foto vestir "exactly this t-shirt design". Assim a estampa sai fiel à marca. Escreva os prompts em inglês: o resultado costuma ser melhor.

| Uso | Proporção | Tamanho final |
|---|---|---|
| Banner desktop | 12:5 (Midjourney: `--ar 12:5`) | 1920 × 800 px |
| Banner mobile | 3:4 (`--ar 3:4`) | 750 × 1000 px |
| Foto de produto (lifestyle) | 4:5 (`--ar 4:5`) | 1000 × 1250 px |
| Destaque de linha | 4:5 ou 1:1 | 1200 × 1500 px |

**Estilo comum a todos os prompts** (cole no final de cada um):

> shot on 35mm film, Kodak Portra 400, natural golden light, soft film grain, editorial fashion photography for a Brazilian beachwear brand, muted palette of ocean blue, warm sand beige, forest green and sky blue, minimal, authentic, no text, no watermark

---

## Banner 1: Pôr do sol (slide "Sal na pele")
> Two friends in their late 20s standing on an empty Brazilian beach at sunset, seen from behind, looking at the ocean. One wears an oversized sand-beige t-shirt with a circular black badge print on the back reading "LITORAL EVERYWHERE" with a palm tree and wave. The other wears a deep ocean-blue t-shirt with a small white wave logo. Board shorts, barefoot, wet sand reflecting the sun, gentle waves. Subjects placed on the right third, empty sky on the left for text. Wide shot. [estilo comum] --ar 12:5

## Banner 2: Surf (slide "Drop Prancha")
> A tanned surfer seen from behind, holding a white shortboard under the arm, walking toward turquoise waves on a Brazilian beach in late-afternoon light. He wears a black t-shirt with a vertical white surfboard outline printed on the back and the word "EVERYWHERE" below it, plus green board shorts. Spray from a breaking wave, sand texture in the foreground. Subject on the right third, negative space on the left. [estilo comum] --ar 12:5

## Banner 3: Restinga (slide "Restinga")
> A group of three friends laughing on a wild beach framed by coconut palms and green restinga vegetation, Ilhabela, Brazil. One wears a forest-green t-shirt with a white palm tree print, another a sky-blue t-shirt with a small navy "L" monogram, the third an off-white tank top with a green rising-sun print. Candid moment, midday soft light, blue sky. [estilo comum] --ar 12:5

## Fotos de produto vestido (lifestyle)
Troque `[DESCRIÇÃO DA CAMISETA]` pela peça escolhida:
> Fashion e-commerce photo of a model wearing [DESCRIÇÃO DA CAMISETA], standing on a sandy beach with the ocean softly out of focus behind, relaxed pose, hands in pockets, framed from mid-thigh up, centered. [estilo comum] --ar 4:5

Descrições prontas para cada peça:
- **Camiseta Onda:** an off-white cotton t-shirt with a small deep-blue curling wave logo on the left chest
- **Camiseta Badge Areia:** a sand-beige t-shirt, back view, with a large black circular badge "LITORAL EVERYWHERE EST. 2026" with a palm tree and wave
- **Camiseta Restinga:** a forest-green t-shirt with a large off-white palm tree print and the word "LITORAL" below
- **Camiseta Coordenadas:** a deep ocean-blue t-shirt with white text "23°33'S 46°38'W" printed on the chest
- **Camiseta Wordmark:** a black t-shirt with "LITORAL" in wide spaced white capitals, three small wavy lines and "EVERYWHERE" below
- **Camiseta Monograma:** a sky-blue t-shirt with a small navy italic "L" monogram with a wave underline on the left chest
- **Regata Sol Nascente:** an off-white tank top with a green line-art rising sun over the sea and "LITORAL" below
- **Oversized Sunset:** an oversized driftwood-beige t-shirt, back view, with a large black line-art sunrise and the "LITORAL EVERYWHERE" wordmark

## Destaque de linha "Coordenadas"
> Close-up detail of a deep ocean-blue cotton t-shirt with white "23°33'S 46°38'W" print, worn by a model leaning on a weathered wooden beach kiosk, warm side light, shallow depth of field. [estilo comum] --ar 4:5

## Galeria #LitoralEverywhere (formato de Instagram)
> Candid smartphone-style photo of [cena], wearing a Litoral t-shirt, Brazilian coast, warm light. [estilo comum] --ar 1:1

Ideias para `[cena]`: amigos dividindo um açaí no quiosque; pés na areia ao lado de uma prancha; garota de bicicleta na orla; caixa kraft aberta com camiseta dobrada em papel seda sobre uma toalha de praia.

---

### Cuidados
- Sempre confira se a estampa saiu legível e sem letras erradas. Às vezes os geradores trocam letras. Se acontecer, gere de novo.
- Não use rostos de pessoas reais nem logos de outras marcas.
