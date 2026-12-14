# Brio

O tema de alta conversão da vitrine nova da Yampi, para marcas de produto herói: gadgets, suplementos,
beleza, casa e fitness. Contraste forte, títulos gigantes, faixas em movimento e uma página inicial que
funciona como landing page. São as seções, os modelos de página e os componentes que desenham a loja.

## Usar numa loja

Instale o Brio pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de
código do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do produto herói"
```

## O que o tema traz

- **Página inicial de venda:** produto herói (foto, nota, preço, Pix, parcelas e botão), faixa em
  movimento, grade de benefícios, nós x eles, antes e depois, mural de avaliações, como funciona, selo
  de garantia, perguntas frequentes e chamada final com contagem regressiva opcional.
- **Página de produto:** benefícios com check perto do título, preço com o Pix em destaque, escolha de
  quantidade em cartões com as faixas de desconto do produto, garantias e formas de pagamento perto do
  botão, barra de compra fixa, avaliações com a distribuição das notas e especificações em tabela.
- **Landing pages:** o kit de conversão com o desenho do Brio e as seções do tema que valem nela:
  headline de oferta, números (escritos pelo lojista), comparativo, antes e depois, benefícios, passos,
  mural de avaliações, selo de garantia, chamada final e barra de compra fixa.
- **Estilos para escolher:** cabeçalho em pílula, com botão de compra ou mínimo; carrinho em gaveta,
  janela ou sob o ícone; rodapé em pôster, colunas ou compacto; card com borda grossa, limpo ou com
  etiqueta de preço; galeria com miniaturas embaixo, ao lado ou em grade; página de produto em bloco de
  venda, clássica ou com a galeria em tela cheia; filtros num painel, na lateral ou numa barra; banner
  com o texto sobre a imagem, ao lado ou em cima; categorias em blocos, pílulas ou lista grande; seções
  da landing page em pôster ou em painéis.
- **Presets:** Impacto (o padrão, escuro com amarelo-limão), Elétrico (azul-cobalto e laranja) e Papel
  (off-white, preto e vermelho).

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o catálogo.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS, as fontes, os ícones e as
  miniaturas do editor.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

As três vêm do Google Fonts e são servidas pelo próprio tema, em `public/fonts/`, só nos subconjuntos
latin e latin-ext. Todas usam a [SIL Open Font License 1.1](https://openfontlicense.org).

- [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk), do projeto Schibsted Grotesk.
- [Geist](https://fonts.google.com/specimen/Geist) e [Geist Mono](https://fonts.google.com/specimen/Geist+Mono),
  do projeto Geist.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do código é a MIT
([`LICENSE`](LICENSE)).
