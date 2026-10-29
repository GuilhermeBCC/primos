---
id: research.labs.clique-maximo-espacos.binomio-paley-2026-10-29
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-10-29
atualizado_em: 2026-10-29
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Binômio corrigido no grafo de Paley

**Autor intelectual:** Guilherme Farias Lima, que escolheu este cruzamento entre o binômio
corrigido deste lab ([[research/labs/clique-maximo-espacos/binomio-corrigido-2026-10-29.md]]) e
as camadas c_k(P_p) de `LAB-SATO-TATE-VERTICAL-CLIQUES`. O agente (arquiteto, em chat) escreveu
os scripts, rodou e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5). O objeto (c_k do Paley) pertence a `LAB-SATO-TATE-VERTICAL-CLIQUES`; este
documento fica aqui como cruzamento e não é contribuição registrada naquele lab.

## Precedência lida antes de rodar

- `fontes-legadas/labs/sato_tate_vertical_cliques/DOSSIE_C6.md` `[LIDO — §1–§3]`: c₆ está
  bloqueada, e as "fórmulas exatas" de W₃ foram sobreajuste (34 parâmetros para 34 primos).
- Evans–Pulham–Sheehan 1981, cópia em
  `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt`
  `[LIDO — §1 e início do §2]`. Eles **já usam** que o Paley é autocomplementar (Corolário da
  Proposição 1). O §1 diz que a sequência de graus decide k₃(G)+k₃(Ḡ), e que isso deixa de valer
  para m > 3, "the intrinsic reason" pela qual contar K_m é difícil.

## Como reproduzir

Em `experimentos/`, com Node (`v26.7.0` na medição):

```
node cruzamento-paley.js
node binomio-paley.js
```

## 1. O que o binômio vira no Paley (dedução)

No Paley, as arestas ausentes formam outro Paley: multiplicar por um não-resíduo troca o grafo
pelo complemento. O binômio corrigido é uma identidade aplicada a cada conjunto de vértices.
Num grafo autocomplementar, ele equivale a uma simetria das contagens induzidas:

  ind(F) = ind(F̄) para todo tipo F de subgrafo induzido.

`binomio-paley.js` confere isso em Paley reais. Saída:
`PALEY p=13 | ind(F)=ind(Fbarra) em k=2..6: true`, e o mesmo para p=17 e p=29. Na camada 3,
`cruzamento-paley.js` dá c₃ pela fórmula igual ao c₃ direto nos 7 primos de 13 a 61. Isso é
Goodman, conhecido (citado por EPS §1).

## 2. Quantos números novos cada camada pede

Fiz a pergunta assim. Sabendo tudo das camadas de baixo, quantas contagens da camada k ficam
livres, só com as relações de subida (cada k-conjunto tem k subconjuntos de k−1 vértices)? E
quantas ficam livres quando se acrescenta a simetria do autocomplemento? Saída de
`binomio-paley.js` (posto calculado módulo dois primos, iguais):

| camada k | tipos de grafo com k vértices | números novos, grafo qualquer | números novos, autocomplementar |
|--:|--:|--:|--:|
| 3 | 4 | 2 | 1 |
| 4 | 11 | 7 | 4 |
| 5 | 34 | 23 | 12 |
| 6 | 156 | 122 | 60 |

Leitura:

- **O autocomplemento corta mais ou menos pela metade os números novos de cada camada.** É tudo
  o que o binômio corrigido acrescenta no Paley. Na camada 6 ainda sobram 60.
- **O modelo não sabe que o Paley é regular** (fortemente regular, e transitivo nos vértices).
  Por isso ele ainda deixa 1 número livre na camada 3, que a regularidade fecha (Goodman). Os
  números da tabela são **cotas superiores** para o Paley. A regularidade corta mais, e quanto
  ela corta não foi medido aqui.
- O que sobra precisa vir da teoria dos números: somas de caracteres, como em EPS para c₄ e
  nos invariantes u, T₅ e W₃ do lab sato-tate. O binômio não substitui essa parte.

Conferência nos mesmos Paley: `c3..c6 = 406, 203, 0, 0` em p=29, e c₄ = 0 em p=13 e p=17. Isso
é coerente com R(4,4)=18 (por relato).

## Conclusão (juízo)

O "binômio no Paley" é a simetria grafo ↔ complemento, que EPS já usa desde 1981. Ela fecha a
camada 3 e reduz à metade o trabalho das camadas de cima, mas **não destrava c₆**: na contagem
global, ainda sobram 60 números livres na camada 6. Isso confirma, por medida, a frase de EPS
de que a dificuldade para m > 3 é intrínseca.

## 3. Com a regularidade do Paley (feito em 2026-10-29, a pedido do dono)

O Paley é transitivo nos vértices, nas arestas e nas não-arestas. Então toda contagem
**enraizada** (presa a um vértice, a uma aresta ou a uma não-aresta) é igual para todas as
raízes. Isso gera equações de produto: para dois tipos enraizados F₁ e F₂ com a mesma raiz,
Σ_raiz r(F₁)·r(F₂) = (nº de raízes)·r(F₁)·r(F₂). O lado esquerdo é linear nas contagens da
camada k (|F₁|+|F₂|−|raiz| = k), mais termos das camadas de baixo. Saída de
`node binomio-paley-regular.js` (números novos por camada, posto igual módulo os dois primos):

| camada k | tipos | L | L+S | +raiz vértice | +raiz aresta | +raiz não-aresta |
|--:|--:|--:|--:|--:|--:|--:|
| 3 | 4 | 2 | 1 | 0 | 0 | 0 |
| 4 | 11 | 7 | 4 | 2 | 1 | 1 |
| 5 | 34 | 23 | 12 | 5 | 2 | 2 |
| 6 | 156 | 122 | 60 | 28 | 8 | 8 |

**Controles, que passaram:**

- camada 3 → 0: Goodman (c₃ decidido pelos graus);
- camada 4 → 1: EPS 1981 (só k₄, ou seja f(p), é novo). No lab sato-tate, c₄ depende de u, um
  invariante de p = a²+b² (`STATUS_GLOBAL_POS_512.md`).

**Comparação com o lab sato-tate** (leitura de `STATUS_GLOBAL_POS_512.md` l. 24 e
`pesquisa/estado-historico.md` l. 71):

- c₅ = p(p−1)/40 · c₃(Γ), com 3072·c₃(Γ) = p³ − 54p² + 866p − 3579 + 12u(p−19) + 15·T₅. Além do
  u (camada 4), aparece **um** invariante novo, T₅. O modelo permite **até 2** números novos na
  camada 5 inteira (34 contagens). É compatível: c₅ é uma só dessas contagens.
- Na camada 6, o modelo diz que **as 156 contagens induzidas de 6 vértices do Paley são
  decididas pelas camadas de baixo mais no máximo 8 números novos**. O ajuste de W₃ que o
  `DOSSIE_C6.md` derrubou usava 34 parâmetros. Esta cota (juízo) é uma razão quantitativa a
  mais para desconfiar daquele ajuste: se a camada 6 inteira precisa de ≤ 8 números novos, um
  ajuste com 34 parâmetros livres não está medindo estrutura.

**Limites desta seção:**

- 8 é cota superior. Faltam transitividade em triângulos e outras simetrias do Paley.
- "Sabendo as camadas de baixo" inclui produtos dessas contagens, como u², que podem entrar de
  forma não linear. A cota conta números novos, não a forma da fórmula.
- Os coeficientes das equações de produto não foram conferidos contra contagens reais do
  Paley. A evidência de que estão certos são os dois controles (camadas 3 e 4).

## Próximo passo possível (não feito)

Achar **quais** são os ≤ 8 números novos da camada 6, isto é, uma base das contagens livres.
Depois, medir esses números em Paley reais e ver quantos deles W₃ e os invariantes do lab
sato-tate já explicam. Isso pertence a `LAB-SATO-TATE-VERTICAL-CLIQUES` e deve entrar por tarefa
daquele lab.

## Próximo passo anterior (feito na seção 3)

Acrescentar ao modelo a regularidade forte e a transitividade do Paley (contagens enraizadas
num vértice e numa aresta). Medir quantos números livres sobram em cada camada, e comparar com
os invariantes que o lab sato-tate já usa (c₄ ↔ f(p) de EPS; c₅ ↔ T₅; c₆ ↔ W₃). Se a cota
bater com esses invariantes, ela explica **quantos** invariantes cada camada precisa. Isso é
contribuição para `LAB-SATO-TATE-VERTICAL-CLIQUES` e deve entrar por tarefa daquele lab.

## Limites

- Sem regularidade, o modelo dá cota superior e não o número exato do Paley.
- Os postos foram calculados módulo primos. Igualdade nos dois primos é evidência, não prova,
  de que o posto racional é o mesmo.
- EPS foi lido só no §1 e no início do §2. A busca por precedência para a contagem de "números
  novos por camada" não foi feita.
