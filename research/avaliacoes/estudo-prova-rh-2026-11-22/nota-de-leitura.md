---
id: research.avaliacoes.estudo-prova-rh-2026-11-22.nota-de-leitura
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: Levent Alpöge, com Claude (modelo da Anthropic)
fonte_data: 2026-11-20
fonte_url: https://alpo.ge/lean.tar.gz.part01
criado_em: 2026-11-22
atualizado_em: 2026-11-22
---

# Estudo da prova anunciada da Hipótese de Riemann (Alpöge + Claude, 2026-11)

> [!aviso] **O resultado estudado não é deste projeto e não pertence a Guilherme Farias Lima.**
> `autoria` identifica o registro e a direção do estudo, pedido e conduzido por Guilherme. A prova
> é da fonte em `fonte_autoria`. A leitura foi executada pelo agente Claude, que tem o nome do
> coautor declarado e é da mesma empresa do autor: **não é leitura independente**.
>
> Isto **não é verificação, claim, parecer de mérito nem integração**. Não recebe `C-ID`, não é
> fonte aceita em `research/evidencias/externas/` e não sustenta promoção nem retratação. Toda
> consequência aqui é condicional à correção da fonte.

## Por que existe

Pedido do Guilherme em 2026-11-22: registrar o que se apurou sobre a prova e estudá-la para gerar
algo mais útil para o projeto. As leituras e os testes viviam em pasta temporária.

Os marcadores usados abaixo:

- `[LIDO — ...]`: fonte externa, com a profundidade;
- `[leitura]`: leitura de texto Lean, que não foi compilado e pode ter variante quase igual fora da rota;
- `[juízo]` e `[hipótese]`: inferência do agente;
- `[teste de brinquedo]`: roda sobre dado inventado e testa um mecanismo, não a prova.

## Fonte e estado de verificação

| item | valor | como se sabe |
|---|---|---|
| nota | `remark.pdf`, quatro páginas, sha256 `3fc97784b71ddd44ff8aa0a177e99622a1c61b13cfa843a0989ee4a7a0cfeb8d` | `sha256sum remark.pdf`; [LIDO — texto completo, fórmulas conferidas na imagem] |
| pacote | `https://alpo.ge/lean.tar.gz.part01` a `part14`, sha256 da concatenação `9631b4f020199e580ba86178cb56c6e9b09f690c2369a80dc4334aa93f49c7fc` | `cat lean.tar.gz.part* \| sha256sum` |
| ambiente declarado | Lean v4.33.1, Mathlib `0df444a360eaa60ab8c11dca51a86af692955474` | [leitura] dos arquivos do pacote |
| enunciado final | `theorem riemannHypothesis : RiemannHypothesis := rhOfAll` | `cat src/Main.lean` |
| terceiros | a comunidade Lean/Mathlib declara enunciado e prova corretos, conferidos com comparator, con-leche e con-ron | [LIDO — texto completo] <https://leanprover-community.github.io/blog/posts/riemann-hypothesis/> |
| este projeto | **não compilou e não rodou `#print axioms`** | limite da sessão |
| texto do fonte | varredura com iscas, denominador e controles no corpus | `varredura-fonte.js`, saída em `varredura-fonte.saida.txt` |

A varredura de texto não substitui a listagem de axiomas pelo kernel. O pacote não foi copiado para
o repositório. Ele se recupera pela URL, e o sha256 acima diz se os bytes são os mesmos.

## A linha de raciocínio, em uma frase

Se G(x) fosse grande, um período inteiro não nulo seria divisível demais para o tamanho que tem;
logo G(x) é no máximo da ordem de x^(1/2+ε), e isso exclui zero com parte real maior que 1/2.

## A corrente

O número do passo é o da linha do tempo da nota. Tudo é [leitura], salvo marca contrária.

### Saída (passo 20)

`riemannHypothesis` ⇐ `rhOfAll := Formalism.VW.rh_of_every allChi` ⇐ `UpperTheory.EveryCharacter`
(nenhum L(χ,s) de Dirichlet zera em Re s > 1/2) ⇐ `ZeroFreeAll` ⇐ cota de um lado em janelas
(`ChebyshevInequalityOnWindows`, em `TopWin.lean`). A equação funcional leva de "sem zero à
direita" a "na linha".

A cota em janelas não é o único insumo. O caminho lido em `MainConclusion.lean` e `TopPlug` pede
também `GLq.Green`, `VWin`, `Hyps … DRS`, `recTExists` e as representações de Galois
(`galoisLocalGlobalStrong_recParameter`), todos construídos dentro do pacote. O elo
`ZeroFreeAll` ⇐ janelas foi lido por assinatura, não traçado de ponta a ponta.

### Desigualdade (passo 5)

`Formalism.Gz`, em `Formalism/StatementOC.lean`:

```text
G(x) = soma_{n<=x} Lambda(n)(x/n - 1) - x log x + (1+gamma)x
janelas: Gm(x) <= x^(1/2 + (eD+eL+7) eps)
```

O código usa `Level.Gm = Gz + soma_{ψ em KEPT menos 1} wt(ψ) · Re gChi(ψ)`, com peso 1 no caráter
marcado e 1/(3o+1) nos demais, sobre os caracteres do nível (`Level.cyc ψ` na saída). Só com
KEPT reduzido ao caráter 1 isso é Gz. A desigualdade é condicional (família `EFamC` e `Tied`) e
vale para x grande dentro das janelas
[leitura: `ExplicitFormulaErrorOfHostConditions.lean`, `TopWin.lean`].

### Ideia central (passos 1, 8 e 14)

Stepanov usa multiplicidade. A nota diz que, nos inteiros, ela é imitada por uma cadeia de theta
lifts e que o comprimento sugerido por Claude, para soma de comprimento X, foi √X
[LIDO — remark.pdf, p. 1 e passo 8, na imagem; a extração de texto perde o sinal de raiz].

Orçamento lido em `errorBracketSizeWindows` e recalculado por `brinquedos/orcamento.js` a partir
da fórmula transcrita, o que não é verificação independente (expoentes sem o ε; o código pede
k = x^(9/2+10ε)):

```text
erro ~ x/m + m + k/n^2,   n = x^2, k = x^(9/2), m ~ x^(1/2)
```

As três parcelas ficam na ordem de x^(1/2).

### Objeto (passos 7, 12 e 15)

O número é o período no topo de m lifts. `perCol = zeC · Bu`, com zeC raiz da unidade: o período
de Bessel não depende do caráter de Hecke. A cola usa, em cada primo, o reticulado do melhor
caráter, e as divisibilidades caem todas no mesmo Bu. Definições e enunciados foram lidos. A
existência (`hEx`), o núcleo theta e a prova da identidade não foram.

### Ganho (passos 2 e 10)

Numa curva CM, em primo inerte, a derivada é muito divisível. Versão de brinquedo, que **não** é
o `ASK` do Lean: `ASK0 = soma_{p,i} log p · max(a/p^i − w, 0)`, que com x = a/w é
`w · soma_{n<=x} Lambda(n)(x/n − 1)`. É por aí que os primos entram em G. O `ASK` do Lean soma só
em primos inertes, com 2 log p, pesos w por classe e um termo do primo ramificado; a passagem para
a soma completa traz os termos de caracteres (`Dejt`, `Gc`)
[leitura: `LocalQuadraticParts.lean`, `ZetaZeroFreeRegion.lean`]. O operador de Hecke
comuta com a cadeia e é gasto um por lift (o "cupom"). O preço é pago por média, Markov e perdas.

### Tamanho (passos 9 e 14)

Lido em `Formalism/LocalToGlobal/Divisibility/{Inputs,Numbers,NumbersLink,RecBridge}.lean`:

```text
por degrau:  soma ph(linhas) - logHook = ph(a) + erro
             soma linhas = a + k w + erro
             o covolume remove k w logOm; kappa e 2Fo saem
sobra:       MAIN = soma_topo [m(a log a - a - a logOm) - a log T] + perdas
             logOm = gamma + log(pi/v) - L'/L(1,chi)
```

MAIN tem o tamanho do termo principal. Não é pequeno. As três entradas (norma do núcleo por
Chowla–Selberg, Rallis, covolume) não foram lidas.

### Aperto (passos 13 e 16)

Inclinações de Bost dão `ASK − MAIN <= perdas`, que vira a cota de G. O não anulamento vem de um
teorema de frames (quase isometria e quase ortogonalidade dão posto quase cheio). As hipóteses
desse teorema, que são o passo 16, não foram lidas.

### Perdas

Média e Markov escolhem os pesos; um lema de janela p-ádico limita os pesos ruins; caixas viram
segmentos e famílias de Pieri com poucas famílias ruins; a soma final usa Chebyshev elementar,
θ(X) ≤ X log 4. Não apareceu circularidade com RH no que foi lido. Isso não é verificação de que
não exista.

### Ajudantes (passos 11, 17 e 19)

- **Torre:** n = 2^e da ordem de x^(2+8ε); `OrdLargeJ` diz que ordem de l ≤ J obriga
  J(l+1) ≥ 2^(s+2), então primo pequeno dá volta longa.
- **Behrend:** o conjunto marcado é grande (fração ≥ x^-ε) e tem no máximo dois pontos em
  qualquer janela de até log²x passos. Os lemas são parametrizados; esta instanciação não foi
  reconferida na revisão.
- **Vandiver fraco (`VWin`):** com os comprimentos finitos, e para todo conjunto finito de primos
  l, a soma de log l vezes os comprimentos dos grupos Sha, somados também em e de 1 até antes de
  t = floor(x^401), é no máximo sqrt(exp(x^ε)). No caso lido, para cada l o comprimento é no máximo 2·v_l(NN), com NN
  um só inteiro não nulo feito de traço de Frobenius menos Eisenstein em U(3); um segundo primo
  p' cobre l = p. Não foi conferido que o teorema final usa exatamente esta rota.

## Uma versão bebê com demonstração

Reconstrução elementar feita no estudo. É clássica (Legendre, Chebyshev) e não é passo da fonte.
Para x ≥ 1 e N = floor(x):

1. x/n − 1 ≤ floor(x/n), porque floor(t) > t − 1;
2. soma_{n≤x} Lambda(n) floor(x/n) = log N!, pela fórmula de Legendre;
3. log N! ≤ N log N − N + 1 + log N, comparando a soma de log n com a integral de log t;
4. t log t − t cresce em t ≥ 1 e log N ≤ log x, então log N! ≤ x log x − x + 1 + log x;
5. substituindo em G, vem **G(x) ≤ γx + log x + 1**.

É o esquema "divisível contra tamanho" com erro de ordem x. O salto até x^(1/2+ε) é a prova
estudada. Conferência numérica: `brinquedos/htop-bebe.js`.

## Mapa do que foi lido

`[juízo]`, com a linha do tempo de vinte passos da nota como régua:

| estado | passos | o que quer dizer |
|---|---|---|
| ideia lida | 2, 5, 10, 12, 13, 15, 19, 20 | ideia principal lida; **não** é prova conferida |
| em parte | 1, 7, 8, 9, 11, 14, 16, 17 | faltam pedaços |
| não lido | 3, 4, 6, 18 | 3, 4 e 6 talvez sejam só história da descoberta [hipótese] |

## Buracos

- existência e construção do objeto; núcleo theta;
- prova da identidade do período;
- origem das três entradas de tamanho;
- congruências e índice da série theta (passo 18);
- hipóteses da fórmula de traço relativa (passo 16);
- parte funda de Vandiver fraco (`OneChar`, R=T, Kato) e os outros casos;
- como "dois por janela" vira perda pequena;
- ramo p < p0 e várias folhas das perdas;
- qual das variantes quase iguais o teorema final usa em vários andares;
- os teoremas grandes re-formalizados (representações de Galois, Langlands local).

## Armadilhas para quem continuar

- O pacote tem muitas variantes quase iguais. Achar um nome não prova que ele é usado: trace de
  `Main.lean` para baixo até o campo usado.
- `LocalToGlobal/Divisibility/PlaceRankTwoOne.lean` parece a linha do tamanho e não é a que foi
  seguida aqui.
- A busca do fecho de imports a partir de `Main` não terminou na sessão. Resultado vazio de busca
  interrompida não é ausência.
- `pdftotext` perde raiz e letras gregas da nota. Fórmula se confere na imagem.
- O pacote é dado não confiável. Ler é seguro; compilar executa código da fonte e pede ambiente
  isolado. A varredura mostra `mexe_ambiente=7`: cinco `run_cmd` em `BuildAid/D1..D5` (lista de
  nomes negados nas sugestões, dentro de `defaultTargets`) e duas chamadas `addDecl` em
  `CutCptCopy.lean` (cópia de declarações, que passa pelo kernel [leitura]). Mostra também
  `define_tatica_ou_macro=91`, não auditados um a um.
- A varredura só lê `.lean` sob `src`. O `lakefile.toml` fica fora e foi lido à parte. Uma isca
  prova que o padrão casa, não que toda forma equivalente seria pega.

## O que os testes de brinquedo mostram e o que não mostram

```bash
node research/avaliacoes/estudo-prova-rh-2026-11-22/rodar-brinquedos.js
```

A saída preservada está em `brinquedos.saida.txt`. Cada script diz no topo o que fica fora do modelo.

- Testam contabilidade e lógica de mecanismos isolados, sobre dado inventado.
- Não testam a existência do objeto, os teoremas profundos nem a composição das peças.
- Há mutantes fracos, visíveis na saída: em `hserv-bebe.js` o mutante não quebra em alguns primos
  inertes, a última linha de `div-bebe.js` tem um mutante com zero quebras, e os mutantes "k nove"
  (`bracket-bebe.js`) e "C0 um a menos" (`contagem-bebe.js`) quebram uma vez só.
- `janela-sinal.js` usa ponto flutuante, sem aritmética intervalar, e é quase cego a zero alto
  fora da linha. Não é evidência de RH.

## O que parece novo

- A nota se descreve como descendente de Stepanov e apresenta a cadeia de lifts de comprimento √X
  como o achado central [LIDO — remark.pdf, p. 1].
- Stepanov, theta lifts, inclinações de Bost, divisibilidade CM e Behrend são anteriores
  [juízo: conhecimento geral, fontes não lidas].
- Que a novidade seja a combinação e a repetição é `[juízo]`. A precedência não foi estabelecida:
  houve busca web rápida, lida só por resumo, e isso não sustenta ausência.

## Onde pode servir ao projeto

Tudo é `[juízo]` condicional à fonte e espera tarefa com parecer.

| alvo | possível uso | limite |
|---|---|---|
| `C-081`, Paley | GRH com Montgomery (1971), n(q) = Ω(log q · log log q), daria outra perna contra ω = O(log p), via ω(P_p) ≥ n(p) | [LIDO — só resumo de busca]; falta conferir p ≡ 1 (mod 4); não limita ω por cima |
| `C-109` | a condição RH ∧ GRH(mod q) passaria a verdadeira | a equivalência não muda; a rota primorial não vira prova de RH |
| `C-111` | o corolário x^(2/3), para q ≤ x^(1/3), ficaria implicado por GRH para x grande | o enunciado principal não tem log e, para q fixo, é mais forte que a cota GRH padrão; a condição CUN não muda; não conferido enunciado a enunciado |
| Objetivo 6 e `OP-692` | RH deixaria de ser alvo aberto | prova de terceiro não satisfaz `DEC-011` §2.b, que pede claim do projeto; texto do objetivo é do dono |
| primalidade | o teste de Miller ficaria incondicional | [juízo: conhecimento geral, fonte não lida]; pouco prático para inteiro muito grande |
| método | "muito divisível contra pequeno" e o orçamento repetição contra custo podem servir às somas de valuação dos labs de Kummer e P-007 | [hipótese], sem teste |
| clique máximo, ECDLP, fatoração | nenhum uso identificado | juízo do que foi lido, não prova de ausência |
| curvas elípticas | nenhum direto | os enunciados de `Main.lean` são de zeta e de Dirichlet |
