---
id: OP-521
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-123
papel_alvo: revisor-integrador
criado_em: 2026-08-31
atualizado_em: 2026-12-10
---

# OP-521 — a prosa de RES-T-120 secao 4.1 diz que o empate de G3 se desfaz a 3 casas e a tabela da mesma secao publica A(2d)=A(3d)=608,8795

## Oportunidade

`RES-T-120` secao 4.1 afirma em prosa *"A 3 casas o empate se desfaz e o argmax
vai para `W = 2d`"*, e a tabela imediatamente acima dessa frase, na mesma secao,
publica na linha `P2 (3 casas)` os valores `A(2d) = 608,8795` e `A(3d) = 608,8795` —
iguais. O empate nao se desfez: encolheu de tres janelas para duas e continua exato.
## Por que vale

**Medido em T-123** (`outbox/tabelas/medicao.txt` secao 5, sha256 `8ac0738a...`):
o grupo empatado no topo de `G3` sob `A` a 3 casas e `{2, 3}`, tamanho 2, valor
`608,8795`. O que a resolucao fina fez nao foi remover o empate — foi trocar um grupo
empatado MISTO (contem um `W` que `C1` reprova) por um grupo empatado
HOMOGENEO-ADMITIDO. `C3` continua escolhendo entre `W = 2` e `W = 3`; a diferenca e
que agora a escolha nao muda o veredito.

**Ganho concreto:** a leitura publicada hoje e *"resolucao fina resolve o defeito que
`RC-T-106` nomeou"*; a medida e *"resolucao fina troca um empate MISTO por um empate
ADMITIDO"*. As duas levam a decisoes diferentes sobre se aumentar a resolucao e remedio
suficiente.

**O que se perde ao nao fazer:** a proxima tarefa que herdar *"a 3 casas o empate se
desfaz"* vai supor que basta mais casa decimal para tirar `C3` do caminho, e vai supor
errado.

Verificavel sem nada de T-123: os dois `608,8795` estao impressos na propria
`RES-T-120` 4.1 (`sha256` `2fef31ec...`, congelada em `research/tarefas/T-123/bundle/`).
## Custo estimado

Baixo: uma frase de `RES-T-120` secao 4.1. `RES-T-120` esta `em_revisao` e `RC-T-120`
esta ABERTO, entao ha um degrau natural para o conserto sem reabrir tarefa concluida.
## Critério de morte

Se o grupo empatado no topo de `G3` sob `A` a 3 casas tiver tamanho 1 — isto e, se
`A(2d) != A(3d)` em precisao cheia —, entao a prosa esta certa, a tabela e que arredonda
para exibicao, e nao ha divergencia a consertar.
## Busca de duplicata

Buscado em `research/oportunidades/` por `RES-T-120`, `608`, `G3` e `desempate`, e nas
revisoes congeladas no bundle de T-123 (`RC-T-120`, `RC-T-116`, `RC-T-106`). `RC-T-120`
mede a margem 1o-2o de `G3` sob `A` como `0,000%` a 1 casa, mas nao examina a passagem de
3 casas nem a frase da secao 4.1. Nenhuma duplicata encontrada.
## Decisão

**Aceita em 2026-09-01, bloqueada.** Achado correto e confirmado: reconferi `RES-T-120` secao
4.1 diretamente — a tabela publica `A(2d) = 608,8795` e `A(3d) = 608,8795`, identicos, logo o
grupo empatado tem tamanho 2 (`{2, 3}`) e nao 1, contradizendo a prosa "o empate se desfaz".
`T-120` esta `devolvida` (nao terminal, mas com papel e lease proprios); a correcao de uma frase
e escrita na outbox de uma tarefa viva, fora do processo de quem executa fila de oportunidades
sem reivindicar a tarefa. Fica para o `revisor-integrador` (papel_alvo ja declarado) aplicar a
correcao ao retomar `T-120`, conforme o criterio de morte proprio da oportunidade.
