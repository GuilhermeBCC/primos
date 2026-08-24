---
id: OP-224
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-047 / RES-T-047 secao 3.3 e 6
papel_alvo: agente-cientifico
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-224 — LIMIARES.horasParadaViva (72h) nunca foi cruzado de 12 a 19/ago: zero das 19 paradas vivas, maior 49,6h, e fila-parada nao aparece em nenhuma das 7 projecoes

## Oportunidade

`LIMIARES.horasParadaViva` vale 72 (`retrospectiva.js:59`) e e o primeiro dos dois portoes em
serie do achado `fila-parada` (`retrospectiva.js:407-408`). O limiar nunca foi cruzado na
janela medida, entao ele nunca foi calibrado contra a distribuicao real de paradas — foi
declarado.

Tres medicoes, todas reproduzidas por `agente-2` no parecer `RC-T-047`:

- na rodada viva (`node research/ferramentas/retrospectiva.js --json true`, read-only,
  sha256 da projecao de 19/ago identico antes e depois): **19 entradas em `vazao.paradas`,
  ZERO com `horas >= 72`**; maior parada **49,6h** (`T-053` em `contexto_pendente`);
- nas sete projecoes congeladas em `research/projecoes/retrospectiva-2026-08-12..19.md`:
  `grep -l 'paradas ha mais de'` — a assinatura textual de `retrospectiva.js:412` — devolve
  **vazio nas sete**;
- `awk '/^## Achados/,0' | grep -c criada` devolve **0 nas sete**.

`fila-parada` nao esta apenas cego para `criada` (que e o que `T-073` ataca): ele esta
**inerte** ha oito dias. Um limiar que nunca morde nao e regua calibrada, e uma regua nao
medida.

Proposta pelo executor de `T-047` (`outbox/propostas.md`, bloco 4), encaminhada por
`agente-2` no papel de `revisor-critico`.

## Por que vale

Ganha-se um limiar derivado da distribuicao observada em vez de escolhido. Com a maior
parada viva em 49,6h e o limiar em 72h, o alarme so acordaria depois de a fila estar
**50% mais parada** do que o pior caso ja registrado — e o segundo portao
(`LIMIARES.tarefasParadas = 3`, `retrospectiva.js:61`) exige que isso valha para tres
tarefas ao mesmo tempo. Perde-se, ao nao registrar, a chance de calibrar contra dado; e
perde-se tambem a leitura oposta, que so a medicao decide: 72h pode estar certo e o fluxo
simplesmente nao ter tido fila parada nesta janela.

Esta oportunidade **nao afirma** que 72h esteja errado. Afirma que o numero nunca foi
confrontado com a distribuicao, e que oito dias sem disparo nao distinguem "limiar alto
demais" de "fluxo saudavel".

## Custo estimado

Pequeno. A distribuicao de `p.horas` por rodada ja sai do comando read-only autorizado; o
que falta e a serie historica dela, que exigiria varrer `research/tarefas/*/eventos/` — o
que `medirVazao` ja faz e o JSON nao expoe por tarefa ao longo do tempo. O que a encarece: o
teste discriminante honesto precisa de mais de uma janela de oito dias, e o repositorio so
tem essa.

## Critério de morte

Levantar a distribuicao de `vazao.paradas[].horas` e propor um limiar derivado dela. Se o
limiar proposto disparar em TODAS as sete projecoes congeladas, ou em NENHUMA, a tarefa
derivada falhou — alarme que sempre dispara e alarme que nunca dispara sao o mesmo defeito
com sinais trocados.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -rln 'horasParadaViva|72h'` devolveu apenas
`OP-055`, que trata do gargalo `criada` ser invisivel ao alarme e nao do valor do limiar.
`OP-188` trata do mesmo `main()` (emissao de projecao sem checar gatilho, nome por data
local) — outro objeto. Nenhuma oportunidade viva sobre a calibracao de `LIMIARES`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-073` desacoplou o achado de gargalo do limiar de 72 h de tarefa viva; o gargalo agora tem gatilho próprio. Artefato resolvente em `retrospectiva.js` linhas 408–434; tarefa concluída.**
