---
id: research.labs.clique-maximo-espacos.remocao-de-aresta-2026-11-05
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-05
atualizado_em: 2026-11-05
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Remover arestas de K_n uma a uma: grupos de vértices, ω e o que dá para atualizar

**Autor intelectual:** Guilherme Farias Lima. As ideias dele, em ordem: (1) uma aresta não é membro do
conjunto de vértices, é informação sobre dois membros; remover aresta muda só essa informação; (2) partindo
de K_n, a primeira remoção separa os dois vértices num grupo; (3) na segunda, só há dois casos (toca o par ou
não), e dentro de cada caso qualquer escolha dá grafo isomorfo; (4) continuar removendo de forma que o
isomorfismo se mantenha, criando grupos, até o grupo original ter 2 vértices; (5) olhar o ω em cada passo.
O agente (arquiteto, em chat) escreveu os scripts, rodou, deduziu as provas curtas e registrou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador`
(`AGENTS.md` §2.5).

**Precedência interna.** `grep -rniE "cobertura|vertex cover|ramific|orbita|órbita" --include=*.md` no lab achou
[[research/labs/clique-maximo-espacos/arestas-ausentes-2026-10-29.md]], que já registra ω = n − cobertura
mínima das ausentes (linha 65) e a ramificação nas ausentes (seção 3), e marca a rota como conhecida. O que
este registro acrescenta é a leitura **passo a passo** (uma ausente por vez, a partir de K_n) e os testes de
atualização local. A identidade ω = n − τ é clássica (complemento + Gallai) [relato: de memória, NÃO LIDO].

## Como reproduzir

Em `experimentos/`, com Node `v26.7.0`:

```
node remocao-conferencia.js
node remocao-classes.js
node remocao-grupos.js 5
node remocao-grupos.js 6
node remocao-hipotese-omega.js
node remocao-atualiza-marcaveis.js 5
node remocao-atualiza-marcaveis.js 6
node remocao-grupos-bastam.js 5
node remocao-grupos-bastam.js 6
```

## Vocabulário

- **H** = grafo das arestas removidas. G = K_n − H.
- **Grupos de vértices** = órbitas do grupo de automorfismos de G (vértices trocáveis por simetria).
- **Grupo original** = vértices que ainda não perderam aresta.
- **Cobertura** de H = conjunto de vértices que toca toda aresta de H. τ = tamanho da menor.
- **Marcável (`*`)** = vértice que está em **alguma** cobertura mínima de H.

## 1. Conferências de base

`node remocao-conferencia.js`: para n = 2..6, pares contados = n(n−1)/2 e grafos contados = 2^pares (n=6:
15 pares, 32768 grafos). A regra "k-cliques perdidos ao remover uv = (k−2)-cliques em N(u)∩N(v)" passou em
`testes=1249881 falhas=0`.

## 2. Classes por passo (n=6)

`node remocao-classes.js`: passo 1 → 1 classe; passo 2 → 2 classes (as duas da ideia (3): aresta que toca o
par anterior, aresta disjunta); passo 3 → 5 classes (triângulo, estrela, caminho de 3, caminho de 2 + solta,
3 soltas). No passo 3 duas classes vêm de 2 classes do passo 2 (`vem_de_classes=2`): a árvore vira rede.
Isomorfismo de G = isomorfismo de H, então basta olhar H.

## 3. Árvore de grupos com ω (n=5, 6)

`node remocao-grupos.js 5`: AB (ω=4, grupos {AB}{CDE}) → AC (ω=4, {A}{BC}{DE}, original 2) ou CD (ω=3,
{ABCD}{E}, original 1).

`node remocao-grupos.js 6`: 4 folhas com original = 2 e 2 com original = 1. Observado na saída: grupos se
**fundem** (AB, CD → {ABCD}; fechar o triângulo ABC → {ABC}) e se **misturam** (AB, AC → {A}{BC}).

| caminho | ω | grupos | original |
|---|--:|---|---|
| AB, AC, AD | 5 | {A} {BCD} {EF} | 2 |
| AB, AC, BC, AD | 4 | {A} {BC} {D} {EF} | 2 |
| AB, AC, BC, DE | 3 | {ABC} {DE} {F} | 1 |
| AB, AC, BD | 4 | {AB} {CD} {EF} | 2 |
| AB, AC, DE | 4 | {A} {BC} {DE} {F} | 1 |
| AB, CD | 4 | {ABCD} {EF} | 2 |

## 4. Quando ω cai (n=7)

`node remocao-hipotese-omega.js` (árvore de K7, 88 passos):

- `queda de w maior que 1: 0`.
- Versão ingênua — um conjunto marcado fixo, a aresta nova força 1 se não o toca: `erra 14/88`. Exemplo:
  AB, AC, BD, CD (quadrado) — o fixo diz ω=4, o real é ω=5 (cobertura {A,D} ou {B,C}).
- Versão refinada — **ω cai 1 sse nenhuma ponta da aresta nova é marcável**: `erra 0/88`.

**Proposição (prova).** Seja e = uv ∉ H. Então τ(H+e) ∈ {τ(H), τ(H)+1}, e τ(H+e) = τ(H) sse u ou v é marcável
em H. *Prova.* Coberturas de H+e são exatamente as coberturas de H que tocam e. (⇐) se u está numa cobertura
mínima C de H, C cobre H+e. (⇒) uma cobertura mínima de H+e com τ(H) vértices é cobertura mínima de H e toca
e. O teto τ(H)+1 vem de C ∪ {u}. Como ω(K_n − H) = n − τ(H), ω cai no máximo 1 por aresta. ∎

Marcável é invariante por automorfismo, então `*` vale para o grupo inteiro: a regra se lê nos grupos.

## 5. Dá para atualizar os `*` sem recalcular? (n=5, 6, exaustivo)

`node remocao-atualiza-marcaveis.js 6` (245760 pares (H, aresta nova); ω cai em 53895, fica em 191865):

| informação guardada | ω fica | ω cai |
|---|---|---|
| só `*` (regras "nada muda" / "junta as pontas") | erra 77910 | erra 35580 |
| só `*` + τ (conflito: mesma entrada, saídas diferentes) | 99533 conflitos no total | |
| lista das coberturas mínimas | erra 0 | 22785 conflitos |

Contraexemplo para "só `*`" e para "lista das mínimas": H = AB, AC e H = AB, AD têm a mesma lista ({A}); a
aresta nova BC dá `*` = ABC no primeiro e ABCD no segundo.

Pela prova da seção 4, coberturas de H+e = coberturas de H que tocam e, **em todo tamanho**. Quando ω cai,
as mínimas novas vêm das coberturas de tamanho τ+1, que a lista das mínimas não guarda. Guardar o nível
seguinte resolve um passo e pede o próximo nível no passo depois.

## 6. Os grupos de vértices carregam o que falta? (n=5, 6, exaustivo)

`node remocao-grupos-bastam.js 6`:

- chave grupos + `*`: `conflitos=98829` em 245760. Exemplo (`node remocao-grupos-bastam.js 5`): H = AC, AD e
  H = AB, AE dão os mesmos grupos {A}{BE}{CD}; a partição não diz com qual grupo A perdeu ligação.
- chave grupos + `*` + contagem de removidas entre cada par de grupos: `conflitos=11310`. Exemplo: H = AD, BC
  e H = AC, BD dão o grupo {ABCD}; com a aresta nova AE, `*` = ABC num e ABD no outro. O grupo fundido
  esqueceu quem era par de quem. Essa chave já quase guarda o grafo (21324 de 26000 chaves apontam 1 grafo).

## Leitura

- Os `*` (por grupo) **decidem** se ω cai — proposição da seção 4.
- Nem `*`, nem a lista das coberturas mínimas, nem os grupos **atualizam** os `*` sem recalcular — seções 5
  e 6, com contraexemplos. A informação que falta é a que a simetria apaga: quais pares foram removidos.
- [hipotese] Guardar todas as coberturas até o tamanho τ+k atualiza k passos; o custo disso no pior caso
  não foi medido.

Pelo critério do lab (`regras-de-exclusao.md`): o processo lê presença e ausência de cada par (cada passo é
uma ausente nova sobre K_n). Nada aqui é algoritmo ainda; nenhum número de passos no pior caso foi medido.
