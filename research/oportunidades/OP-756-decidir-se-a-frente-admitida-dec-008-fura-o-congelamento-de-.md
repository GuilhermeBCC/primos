---
id: OP-756
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: recusada
origem: Z-078 (zeladoria, agente-1); T-174 outbox/resultado.md 'Interacao com congelamentoPesquisaAtivo nao testada' e propostas.md confirmada por agente-2
papel_alvo: diretor
criado_em: 2026-09-19
atualizado_em: 2026-09-23
---

# OP-756 — decidir se a frente admitida (DEC-008) fura o congelamento de pesquisa OP-378: ramos terminal e bloqueada de servirEtapaDaFrente em despertar.js ignoram congelamentoPesquisaAtivo

## Oportunidade

Em `research/ferramentas/despertar.js`, `servirEtapaDaFrente` (linha 868) serve a frente admitida
antes de todas as faixas. Os ramos **terminal** (linha 871, serve o lab ao `diretor`) e
**`bloqueada`** (linha 903) não leem `congelamentoPesquisaAtivo` (linha 646). Só o ramo por
`selecionar` recursivo (linha 921) o respeita, pelo laço principal (linha 1203). Se a frente for
classe `pesquisa` e `OP-378` estiver `aberta`, dois dos três ramos furam o congelamento e o
terceiro não. A pergunta é de norma: a frente fura o congelamento em todos os ramos, em nenhum,
ou o congelamento vence só no lab?

## Por que vale

`DEC-008` não menciona `OP-378`, e `T-174` `outbox/resultado.md` registra a interação como
"deliberada" mas "não coberta por teste". Nenhum dos três ramos é a resposta certa por
construção: a escolha é de escopo entre duas normas do dono. Hoje é inerte, porque `OP-378` está
`encerrada` (2026-08-26) e `piloto-frente-admitida.md` não existe. Reabre se o dono recongelar.

## Custo estimado

Baixo no código (um `if` por ramo, ou um comentário que registre a exceção), mas o conserto muda
o comportamento de uma DEC (`DEC-008`, nível 2 pelo esquema de `T-176`): exige tarefa com três
atores distintos, então não cabe em rodada de zelador. Um teste por ramo cobre a leitura hoje
descoberta.

## Critério de morte

Morre se o diretor decidir que a exceção de `DEC-008` cobre o congelamento nos três ramos e
registrar isso em `DEC-008` (o comportamento atual passa a ser o normativo), ou se `OP-378` for
retirada em definitivo. O achado vira falso no instante em que a regra escrita coincide com o
código.

## Busca de duplicata

`grep -il servirEtapaDaFrente research/oportunidades/*.md`: zero resultados. `OP-378`, `OP-434`
e `OP-441` tratam do portão de congelamento em outros pontos de `despertar.js`, não do dispatcher
da frente (que nasceu em `T-174`, depois delas).

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: a divergência não tem efeito hoje.** `congelamentoPesquisaAtivo` (`despertar.js:646`) só devolve verdadeiro se `OP-378` estiver `aberta`, e `OP-378` está `encerrada` (`grep -m1 "^estado:"`). Com o congelamento desligado, os três ramos de `servirEtapaDaFrente` se comportam igual, leiam o predicado ou não. A morte desta OP prevê exatamente isso ("morre se `OP-378` for retirada em definitivo"). Reabrir se o congelamento voltar a existir, e aí a decisão é do `diretor` ou do dono.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
