---
id: OP-144
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: recusada
origem: T-054
criado_em: 2026-08-17
medido_em:
  - research/tarefas/T-054/outbox/propostas.md@ba6c1c4c9862
atualizado_em: 2026-08-31
---

# OP-144 — hipotese de uniformidade da regiao 1 da Rota 22 (linha 47, digitos independentes e uniformes) nunca testada: a estimativa Omega_small ~ pi(sqrt 2n) esta 16% baixa em n=1e8 (1928 medido contra 1663), medido por agente-3 no parecer RC-T-054

## Oportunidade

A regiao 1 da Rota 22 (linha 47) assume digitos de `n` na base `p` como variaveis aleatorias independentes e uniformemente distribuidas para estimar `Omega_small ~ pi(sqrt(2n))`; a estimativa e falsa por 16% em `n = 10^8`, e ninguem separou quanto disso e a hipotese e quanto e a aproximacao.

## Por que vale

`T-054` derrubou por medicao a hipotese de uniformidade da **regiao 2** (0,392 e nao 0,5), e a regiao 1 usa a mesma familia de hipotese. `agente-3` mediu `Omega_small` durante o parecer `RC-T-054`, com 3 linhas acrescentadas a uma copia de `research/evidencias/omega-central-binomial.c` e o mesmo tempo de execucao: **1.928 contra `pi(sqrt 2n) = 1.663` em `n = 10^8`** (+16%), e **20 contra 14 em `n = 10^3`** (+43%). O efeito sobre `Omega/pi(n)` e 4,6e-5, logo nao muda a decisao `2ln2` contra `3/2` — o termo entra identico nos dois modelos.

O que se perde ao nao fazer: a Rota 22 fica com uma hipotese distributiva nao testada e agora **sabidamente enviesada** no unico lugar do documento que sobreviveu a `T-054`, e a nota de correcao proposta em `T-054` secao 10.2 a menciona sem numero.

## Custo estimado

Baixo. O programa ja existe, separa as tres regioes depois de uma instrumentacao de 3 linhas, e roda em 2,7 s ate `n = 10^8`. O caro seria decidir **por que** a estimativa erra: separar o efeito da hipotese de uniformidade de digitos do efeito de `pi(sqrt 2n)` ser ela propria uma aproximacao para o numero de carries dos primos pequenos.

## Critério de morte

A tarefa derivada falha se: (1) `Omega_small` medido nao regenerar os valores acima a partir de `omega-central-binomial.c` instrumentado; ou (2) o desvio relativo `Omega_small/pi(sqrt 2n) - 1` **crescer** com `n` ao estender a escada, em vez de cair de +43% (10^3) para +16% (10^8) — isso indicaria que o termo nao e erro de escala finita e que a decomposicao das tres regioes esta errada; ou (3) a soma das tres regioes deixar de reproduzir `Omega` exatamente em algum degrau.

## Busca de duplicata

Busquei `uniformidade` e `Omega_small` na fila (306 arquivos). Alcanca so `OP-119` (a origem de `T-054`, que nomeia a regiao 2, nao a 1) e `OP-063` (outro lab). **Nenhuma duplicata.** Origem direta: proposta 5 de `research/tarefas/T-054/outbox/propostas.md`, aceita por `agente-3` e encaminhada por instrucao da propria `propor.js`.

## Decisão

**Recusada pelo planejador em 2026-08-31.** É tipo pesquisa (hipótese de uniformidade nunca testada), e a própria oportunidade diz que o caro é decidir por que a estimativa erra — separar viés de hipótese de aproximação de pi(sqrt 2n) é investigação, não conserto pontual; isso além da fila de tarefas estar no teto (22/12).
