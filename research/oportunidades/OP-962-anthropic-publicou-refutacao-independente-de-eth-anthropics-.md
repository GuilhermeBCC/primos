---
id: OP-962
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: dono (chat 2026-10-29) + busca do arquiteto
papel_alvo: planejador
criado_em: 2026-10-29
atualizado_em: 2026-10-29
---

# OP-962 — Anthropic publicou refutacao independente de ETH (anthropics/formal-math@16a5ce41 eth/): #k-CNF em 2^O(n loglog n/sqrt(log n)), Lean com 2 kernels; complementa a 378 da OpenAI e a Nota 2 do Objetivo 7

## Oportunidade

Uma tarefa le a fonte primaria da Anthropic (README e `MainResults.lean` em https://github.com/anthropics/formal-math/tree/16a5ce41304fcdaea4e0be7c132e1c361dc26da5/eth, Apache-2.0; paper.pdf na mesma pasta) e diz, por afirmacao, se ela confirma, amplia ou contradiz o que T-276 registrou a partir da 378 da OpenAI. [LIDO - README completo, por curl em 2026-10-29]: o README declara 3-SAT em 2^o(n), contagem #3-SAT em 2^O(n log log n / sqrt(log n)), `MainTheorem` como algoritmo de contagem para k-CNF, prova Lean que depende so de propext, Classical.choice e Quot.sound, e checagem por Comparator com um segundo kernel (`nanoda`); diz tambem que nenhuma maquina confere se `MainResults.lean` diz o que o paper diz (Apendice E lista as diferencas). [LIDO - fonte secundaria, cellcog.ai, nao o paper]: o paper diria que o resultado implica O(2^(dn)) para todo d>0 para Clique, Independent Set, Vertex Cover e Dominating Set, e refuta SETH; isso NAO foi lido no paper.

## Por que vale

Para o Objetivo 7 (clique maximo polinomial), a Nota 2 de `research/objetivos/OBJETIVOS.md` deriva clique em 2^{o(v)} condicional a 378 e a um circuito de limiar nao lido. Se o paper da Anthropic declara a implicacao para Clique direto, a derivacao deixa de depender do circuito nao lido e ganha segunda fonte independente. Continua subexponencial e nao polinomial: nao muda o status do Objetivo 7. Dois grupos chegando ao mesmo resultado independentemente nao e verificacao: Williams, Impagliazzo e Paturi organizam revisao externa, ainda sem resultado (fonte secundaria).

## Custo estimado

Uma tarefa de leitura: copiar verbatim para `fontes-tNNN/` (README, MainResults.lean, LICENSE, NOTICE, paper.pdf), ler o paper na secao da implicacao para Clique e o Apendice E. Compilar o Lean e opcional e caro (README: cerca de 8 min em 24 vCPUs e 7 GB).

## Critério de morte

Morre se o paper (corpo lido, nao abstract) nao enunciar implicacao para Clique e se `MainTheorem` nao cobrir k-CNF com k>3 no Lean; nesse caso nada muda na Nota 2.

## Busca de duplicata

`grep -rl "formal-math" research` e `grep -rl "anthropics/" research/oportunidades`: rodar na triagem; o arquiteto nao conferiu com controle positivo.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
