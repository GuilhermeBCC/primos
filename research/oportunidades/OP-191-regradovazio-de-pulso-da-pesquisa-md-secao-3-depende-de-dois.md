---
id: OP-191
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-046, proposta 4 do executor, confirmada por agente-1 em RC-T-046
papel_alvo: diretor
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-046/bundle/arquivos/research/governanca/protocolos/pulso-da-pesquisa.md@032aace14e8c
atualizado_em: 2026-08-31
---

# OP-191 — regraDoVazio de pulso-da-pesquisa.md secao 3 depende de dois pulsos emitidos a mao, e sem gatilho ela pode nunca ser avaliada

## Oportunidade

`regraDoVazio`, a unica consequencia automatica declarada em `pulso-da-pesquisa.md` secao 3,
exige dois pulsos medidos e consecutivos com zero — e como nada emite pulso por gatilho,
ela so entra em vigor se alguem rodar a ferramenta a mao nas datas certas.

## Por que vale

Medido em RES-T-046 secao 4 e reconferido em RC-T-046: `sed -n '185,192p'
research/ferramentas/retrospectiva.js` mostra `regraDoVazio()` lendo `ultimosPulsos(2)` e
exigindo dois pulsos com `hipoteses === 0`; `planejar.js` importa a funcao (require tardio,
por ciclo com `despertar.js`) e usa `vazio.emVigor` para inverter a ordem de escolha do
planejador. Nos dados congelados a regra chegou a valer (08-15 e 08-16, ambos zero), mas
por emissao manual, nao por gatilho. Ao nao fazer: a regra que existe para nao depender de
lembrar depende de lembrar, e a inversao da ordem do planejador passa a ser funcao da
agenda de quem roda a ferramenta.

## Custo estimado

Depende de OP-188 e OP-054: se a emissao passar a ser por gatilho, esta se resolve junto.
Isolada, exige decidir o que a regra faz quando o pulso nao foi emitido — e a propria
fonte ja declara, em comentario, que inverter por falta de dado seria a falha que ela
existe para acusar.

## Critério de morte

Deixar o sistema rodar sem ninguem invocar a retrospectiva a mao e cruzar um item do
gatilho: se `regraDoVazio` nao puder ser avaliada por falta de pulso emitido, o conserto
falhou.

## Busca de duplicata

Buscado por `pulso`, `regraDoVazio` e `vazio` na fila. Distinta de OP-188 (a ferramenta
nao checa o gatilho) e de OP-189 (a projecao nao registra o item): esta e sobre o
CONSUMIDOR do pulso ficar condicionado a emissao manual.

## Decisão

Conferido em 2026-08-31: o defeito ainda existe e a dependência declarada não foi resolvida.
`research/ferramentas/retrospectiva.js` ganhou (via `Z-005`, migrada de `OP-188`) uma checagem
de gatilho **dentro do próprio script** — `gatilho()`/`main()` recusam emitir sem `--gatilho`
ou `--forcar` — mas isso só normatiza a emissão manual, não a torna automática. `OP-054`
("gatilho da melhoria contínua não pertence à escada do despertar") é quem resolveria a causa
raiz: `grep -n "retrospectiva" research/ferramentas/despertar.js` mostra só um comentário
(linha 42), nenhuma condição real de disparo. `OP-054` foi "aceita" e encaminhada a `T-046`,
mas `T-046` foi reescopada em 2026-08-19 para duas edições de texto em `outbox/resultado.md`
e concluída sem tocar `despertar.js` — a implementação do gatilho na escada nunca aconteceu.
Logo `regraDoVazio()` (`retrospectiva.js` linhas 227-230, ainda lendo `ultimosPulsos(2)`)
continua dependendo de alguém invocar a ferramenta a mão nas datas certas. Consertar isto de
verdade é implementar a condição de disparo em `despertar.js` — decisão de desenho da escada
que é o próprio escopo ainda não terminado de `OP-054`, não um conserto textual isolado desta
oportunidade. Estado: aceita — bloqueado por trabalho real ainda não concluído (`OP-054`).
