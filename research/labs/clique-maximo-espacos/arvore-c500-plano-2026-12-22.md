---
id: research.labs.clique-maximo-espacos.arvore-c500-plano-2026-12-22
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-22
atualizado_em: 2026-12-22
---

# Plano para ω(C500.9) ≤ 72: escala da árvore e custo, medidos antes de rodar

> [!aviso] **Instrumento, não avanço** (`AGENTS.md` §2.13): ainda não há certificado. Decisão do Guilherme em chat
> (2026-12-22): *"Sim, voltar ao teto"*. Feito pelo agente (arquiteto, em chat). Nada passou por `revisor-critico`
> nem `revisor-integrador`.

Fronteira: [[research/labs/clique-maximo-espacos/fronteira.md]] §3, alvo secundário **C500.9 ≤ 72**, contra o teto
publicado 73 de Krpan e Povh, arXiv:2607.11726 §9.2. Eles tentaram 72 e pararam depois de três dias
`[LIDO — texto completo, em literatura-krpan-povh-2026-11-24.md]`. Método do lab:
[[research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md]] (a árvore que certificou C1000.9 ≤ 114, C-114).

## 1. Nós de vértice em C500.9 (alvo 73, a = 71)

`node experimentos/arvore-c500-sonda.js 1500 3` (saída em `experimentos/arvore-c500-sonda.saida.txt`), na ordem de
degenerescência:

- 500 nós de vértice: 75 saem de graça (|N⁺(v)| ≤ 71); o maior tem 432, o percentil 90 tem 398 e a mediana 227;
- faixas de |N⁺(v)|: ≤ 71: 75; 72–200: 145; 201–300: 115; 301–400: 119; > 400: 46.

Theta certificado (Cholesky), 1500 iterações, limiar 72:

| nó | \|S\| | dsatur | λ certificado | sai? | tempo |
|---|---|---|---|---|---|
| v = 412 | 432 | 142 | 79.1043 | não | 12155 ms |
| v = 243 | 398 | 136 | 77.3381 | não | 11362 ms |
| v = 408 | 335 | 122 | 72.4720 | não, por 0.47 | 7788 ms |

O dsatur fica longe (122 a 142 contra a = 71). Os nós de vértice grandes têm de ramificar.

## 2. Theta e dsatur por tamanho

`node experimentos/theta-faixa-c500.js 800 50,100,150,200,250,300` (saída em `experimentos/theta-faixa-c500.saida.txt`),
em subconjuntos aleatórios de C500.9:

| m | 50 | 100 | 150 | 200 | 250 | 300 |
|---|---|---|---|---|---|---|
| dsatur | 24 | 41 | 59 | 75 | 91 | 106 |
| λ | 20.4959 | 32.9664 | 42.2631 | 50.9365 | 57.8678 | 64.5342 |
| tempo | 487 ms | 2408 ms | 3031 ms | 3743 ms | 4865 ms | 5539 ms |

O theta cresce de forma côncava. A primeira estimativa, linear nos três nós da §1, previa theta de pelo menos 49.6 até
para S minúsculo e inflava a árvore; foi trocada pela interpolação destes pontos com os da §1.

## 3. Tamanho da árvore, sem rodar theta

`node experimentos/arvore-c500-contagem.js MARGEM 5e7 MODO` (saída em `experimentos/arvore-c500-contagem.saida.txt`).
Um nó sai de graça se |S| ≤ a, pelo dsatur se a interpolação do dsatur ≤ a, e pelo theta se a interpolação do theta
for menor que a + 1 − MARGEM. A interpolação só estima; nunca entra em certificado.

Dois modos de ramificar:

- **todos** (o da árvore de C1000.9): um filho para cada w de S;
- **prefixo** (ramificação de Tomita com o theta como teto): P é o maior prefixo de S com theta estimado abaixo de
  a + 1. Todo clique de a + 1 vértices em S tem um vértice fora de P, então só esses viram filhos, com
  S_w = N(w) ∩ (P ∪ {fora de P depois de w}).
  *Por que cobre:* seja K um clique de a + 1 em S e w o primeiro vértice de K fora de P; então K − w está em N(w), e
  cada vértice de K − w ou está em P ou vem depois de w. ∎
  O custo extra é um theta de P por nó ramificado, que precisa sair certificado.

| modo | MARGEM | nós | theta nas folhas | ramificados | profundidade máx. |
|---|---|---|---|---|---|
| todos | 0.5 | 1280197 | 529137 | 3737 | 4 |
| todos | 0 | 1071730 | 448957 | 3094 | 4 |
| prefixo | 0.5 | 377861 | 347060 | 30596 | 6 |
| prefixo | 0 | 298630 | 274000 | 24425 | 6 |

## 4. Custo estimado

`node -e` desta sessão, com custo por theta de 6.5 s (prefixo, nós nas faixas 250 e 300 da contagem) e 5 s (todos, nós nas faixas 150 a 250) [juízo].
Esses custos por nó são `[juízo]`, tirados dos tempos da §1 e da §2:

| variante | thetas | dias, 1 processo | dias, 11 workers |
|---|---|---|---|
| prefixo, MARGEM 0 | 298425 | 22.5 | 2.0 |
| prefixo, MARGEM 0.5 | 377656 | 28.4 | 2.6 |
| todos, MARGEM 0 | 448957 | 26.0 | 2.4 |
| todos, MARGEM 0.5 | 529137 | 30.6 | 2.8 |

`[juízo]` É a mesma ordem dos três dias em que Krpan e Povh pararam. A diferença que pode decidir é o nível da
aresta: eles usaram core e truss em C500.9; a árvore do lab usa theta certificado em cada nó.

**Riscos:**

- a estimativa vem de subconjuntos aleatórios; se os nós reais tiverem theta acima dela (os três nós da §1 ficaram
  acima da tendência da §2), mais nós ramificam e a árvore cresce;
- no modo prefixo, os nós ficam por construção perto do limiar, e theta que não converge vira ramificação;
- a margem de arredondamento da Cholesky segue o tratamento de C-114 (Proposição própria do lab, T-324/T-325).

## 5. Próximo passo

Generalizar `experimentos/arvore-c1000.js` (hoje com arquivo e estimativa fixos de C1000.9) para receber instância,
alvo, modo e estimativa. Rodar um **piloto** nos 20 nós de vértice que ramificam primeiro, para medir a taxa real de
falha do theta e o tempo por nó, antes da árvore inteira. Prazo da fronteira: 2027-01-31.
