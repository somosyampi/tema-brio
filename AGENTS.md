# tema-brio

O Brio é o tema de alta conversão da vitrine nova da Yampi, para marcas de produto herói. A plataforma da Yampi
monta o modelo de cada página com o núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O
[README](README.md) explica o uso; este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/`, a loja de demonstração,
  os segmentos e os recursos.
- `config/`: as configurações globais (`settings_schema.json`) e os presets (Impacto, Elétrico e Papel).
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o card e as grades de produto (`card.tsx`), a
  vitrine que a categoria, a coleção e a busca dividem (`listing.tsx`), o que mais de uma seção usa (`shared.tsx`),
  a barra de compra fixa (`buy-bar.tsx`), a arte de exemplo em SVG (`art.tsx`), os traçados dos ícones
  (`icons.ts`), as ilhas do tema (`before-after.tsx` e `qty.tsx`), o código do navegador (`client.tsx`) e os
  substitutos de `next/*` (`shims/`).
- `styles/`: as fontes (`fonts.css`) e um CSS só (`theme.css`), com os tokens em `:root`.
- `public/`: fontes, ícones, as miniaturas das opções do editor (`editor/`) e as imagens do catálogo, servidos em
  `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, selos, nota, carrinho, compra rápida, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, busca, filtros e ordenação são popover;
   carrosséis são scroll-snap; as faixas em movimento, a barra de compra fixa e a entrada das seções são CSS.
   Uma ilha é um componente `'use client'`, exportado pelo nome, com duas pontas que usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento.
5. **Cor só pelos tokens.** As configurações globais escrevem `--c-*` em `:root`; as seções usam os tokens de
   contexto (`--bg`, `--fg`, `--fg-2`, `--line`, `--tint`, `--hl`, `--pop`, `--btn`, `--save`), que o esquema de
   cores (`data-scheme`) de cada seção troca. Cor fixa no CSS, só no que fica sobre foto. Numa regra que troca um
   token, as propriedades da mesma regra já leem o valor novo: o fundo de um bloco "em destaque" usa `--c-accent`,
   e não `--hl`.
6. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
7. **Os presets trazem todas as configurações globais.** Uma configuração que um preset muda e outro não
   deixaria a loja com a do preset anterior ao trocar. Por isso os estilos (cabeçalho, carrinho, rodapé, card,
   galeria e layout do produto, filtros, banner, categorias e as seções da landing page) moram nas configurações
   globais, e não nas seções: preset só muda o que é global.
8. **Ícone novo** entra com o traçado em `src/icons.ts`, o SVG com o mesmo traçado em `public/icons/` (é o que o
   editor mostra) e a opção nos `schema.json` que escolhem ícone.
9. **Fonte nova** entra em `woff2`, só latin e latin-ext, em `public/fonts/`, com o `@font-face`, a fonte de
   reserva com as métricas ajustadas em `styles/fonts.css` e a opção em `font_heading`, `font_body` ou
   `font_numbers`. O `src/index.tsx` pré-carrega a fonte do texto.
10. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
    confere o formato.
11. **Um CSS só,** sem framework: cada regra pesa em todas as páginas.
12. **Número que o lojista escreve não aparece por padrão.** Pessoas na loja, vendidos, clientes atendidos e
    prazo de oferta levam o aviso `manual` no schema e começam vazios ou desligados; a seção de números e a
    contagem regressiva só aparecem quando o lojista as preenche. Dado real (nota, estoque, Pix, parcelas,
    faixas de desconto) entra sempre que existe.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (headline de oferta, compra, faixa,
  benefícios, antes e depois, comparativo, como usar, números, avaliações, selo de garantia, perguntas e
  chamada final, com a barra de compra fixa), sem seção fixa.
- `sections/kit-*/`: as 8 seções do kit de conversão. Cada uma desenha só com `model.page === 'landing'` e leva
  só o `index.tsx`: o schema vem do núcleo. A compra (`LandingOffer`), a contagem regressiva
  (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`) são ilhas do store-components; garantias,
  perguntas e imagem com texto são HTML do tema.
- A personalização que o schema do kit não tem vem do grupo "Landing page" das configurações globais: o estilo
  das seções (pôster ou painéis, em `data-lp` no `<main>`), o bloco de compra, a contagem, as garantias, as
  avaliações, a cor do botão de compra, o título e os selos da escolha de quantidade e as garantias perto do
  botão.
- As seções do tema que valem na landing page leem o produto dela (`model.product`) quando ele importa:
  `offer-headline`, `hero-product`, `compare` (a foto da nossa coluna), `stats` (a nota do produto), `steps`,
  `guarantee` e `cta` (o botão leva a `#comprar`) e `buy-bar`. As de conteúdo (`bento`, `before-after`,
  `reviews-wall`, `marquee`, `faq`, `image-text`, `rich-text`, `video`, `logos`, `banners`) só leem os próprios
  campos. Ficaram de fora as que listam outros produtos ou levam para outras páginas da loja (`shelf`,
  `categories`, `hero`).

## Página de produto

- O layout é a configuração global "Layout da página de produto" (`product_layout`, em `data-layout`): bloco de
  venda (galeria quadrada e informações com caixa de preço), clássico (miniaturas ao lado e informações enxutas)
  ou galeria em tela cheia (uma faixa com todas as fotos e as informações numa coluna central). A galeria
  (`product_gallery`) tem miniaturas embaixo, ao lado ou em grade.
- A `ProductView` do store-components desenha a compra. O tema reordena as peças dela com `order`, no flex de
  `.product-info`: título, benefícios, preço, variações, escolha de quantidade, botão, garantias e pagamentos.
  Os filhos da `ProductView` (benefícios, garantias, detalhes) chegam dentro do `yampi-slot`, que é
  `display: contents`.
- A escolha de quantidade em cartões são as faixas (`tiers`) da `ProductView` com o CSS do tema, mais o cartão de
  1 unidade, a ilha `QtyOne` (`src/qty.tsx`), que escreve no campo de quantidade da `ProductView`. Os selos das
  faixas vêm dos campos da seção, em `--badge-first` e `--badge-last`. Sem faixas, fica o campo comum.
- Os benefícios com check são os itens da primeira lista da descrição do produto; sem lista, as linhas do campo
  da seção.
- A barra de compra fixa (`buy-bar`) aparece no computador quando o botão de compra sai da tela, por uma
  `view-timeline` (`--buy`); no celular, o próprio botão de compra fica preso embaixo.
- A descrição e os detalhes passam pelo `Specs` do store-components. O tema não inventa campos de produto: o que
  não vem da API é texto do lojista, igual em todos os produtos.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela. Quando um link ou um formulário
  `GET` de dentro dela aponta para o mesmo caminho com outra busca, o script da plataforma troca só essa área.
- O painel de filtros é o `aside#filtros` do store-components; na barra no topo, o computador mostra o
  `FilterBar` e o celular continua com o painel.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading`: os cards viram o esqueleto, só em CSS.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`).

## Estilo do tema

- **Segmento:** marcas DTC de alto giro e de produto herói: eletrônicos e gadgets, suplementos e bem-estar,
  beleza, casa e fitness.
- **Tom:** direto e confiante, de quem vende um produto e não um catálogo. Frases curtas, com "você" e verbos de
  ação ("Garanta o seu agora", "Gostou ou devolvemos seu dinheiro"). Promessa só do que a loja cumpre: os
  padrões falam do que vale para toda loja da Yampi (pagamento seguro, entrega com rastreio, 7 dias para
  devolver).
- **Tipografia:** Schibsted Grotesk nos títulos, pesada (900) e em maiúsculas no Impacto, com as letras juntas;
  Geist no texto; Geist Mono nas tarjas, contagens, passos e rótulos. Preços e notas ficam na Geist com
  `tabular-nums` (`--price`), seja qual for a fonte do texto: na mono e nos algarismos de mesma largura da
  Schibsted, a vírgula ocupa uma casa inteira ("R$ 438 , 69"). Elétrico usa Schibsted
  800 sem maiúsculas; Papel, Geist 800. Todo texto na fonte dos títulos que pode quebrar linha usa a entrelinha
  `--lh-display` (1,22): menos que isso, a cedilha de uma linha encosta no til ou no circunflexo da de baixo.
- **Cores:** contraste forte e uma cor de impacto. Impacto: preto-carvão, branco-gelo e amarelo-limão neon.
  Elétrico: branco azulado, azul-cobalto e laranja. Papel: off-white, preto e vermelho. O destaque
  (`--c-accent`) pinta faixas, blocos e checks; os adesivos (`--c-sticker`) pintam selos de desconto e de
  garantia; a economia (`--c-save`) pinta o Pix e as faixas.
- **Formas e ritmo:** bordas grossas (`--bw`, de 1 a 3px), adesivos inclinados, botões gigantes com sombra de
  pôster opcional (`--button-offset`), cantos de 0 a 32px (`--radius`). Página de até 1360px; o espaço entre
  seções vai de 56 a 120px vezes `--space`.
- **Movimento:** faixas em marquee só com CSS, com botão de pausa e paradas para quem pede menos movimento; a
  configuração "Animações" desliga tudo.
- **Fotos:** produto inteiro em fundo claro e liso (o card e a galeria usam `--media-bg`); banners com espaço para
  o título gigante. Sem foto, o tema desenha um palco com um produto genérico em SVG (`src/art.tsx`).
- **Evite:** gradiente, sombra suave decorativa, mais de uma cor de impacto por tela e texto de efeito que o
  lojista não consiga cumprir.

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste (o
  `yampi theme push` devolve o link), em 390, 768, 1440 e 1920 px de largura e nos três presets.
- Confira que nada passa da largura da tela no celular: um elemento mais largo que ela empurra a barra de compra
  fixa para fora.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
