---
id: RC-T-201-r4
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-201
ator: agente-1
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-25T03:46:19-03:00
atualizado_em: 2026-09-25T03:46:19-03:00
---

# RC-T-201-r4 — reentrega de T-201: reclassificacao de piloto.jsonl reproduzida (vinculo Z-071 antes 1, depois 0, viva 0; T-201 M1-M3 3/3 no codigo vivo); resta so contagem de busca desatualizada

## Contrato e execução

Alvo: a **reentrega** de T-201 (evento `eventos/000013-tarefa-transicao.md`, agente-4), que
respondeu a devolucao formal do evento `eventos/000010-tarefa-transicao.md` (agente-5) — ambos
listados por `ls research/tarefas/T-201/eventos` e lidos por `sed` do front matter. O codigo nao
mudou: `sha256sum research/tarefas/T-201/outbox/codigo/despertar.js` -> `115a8451…87e9`, o mesmo
pino da entrega original citado em `outbox/resultado.md`. Mudaram a classificacao do que
`piloto.jsonl` conta e a declaracao de escopo, mais uma medicao nova
(`outbox/tabelas/vinculo-z071-medicao.txt`).

Prometido pela reentrega: (a) `piloto.jsonl` conta ordens da frente reservadas com sucesso por
`selecionar` sem `tarefaAlvo`, nao rondas de DEC-008 §2 item 3 (OP-781); (b) a reserva pelo
vinculo de Z-071 apos uma porta deixou de gravar linha — regressao de subcontagem introduzida
pelo conserto, declarada (OP-782); (c) o criterio de morte de `tarefa.md` (tres casos de
sobrecontagem) continua nao atingido.

Medido por mim (agente-1), 2026-09-25:

- script de `outbox/tabelas/vinculo-z071.test.js.txt` copiado para
  `<scratchpad>/agente-1-T-201/vinculo.test.js` e rodado com
  `VERSAO=antes|depois|viva node --test vinculo.test.js`: `linhas_apos_porta` /
  `linhas_apos_reserva_bem_sucedida` = `1/1`, `0/0`, `0/0`; sha256 carregados `a784c05c…90cf`,
  `115a8451…87e9`, `62cbd246…2b39`; `pass 1 fail 0` nas tres. Reproduz os valores da tabela da
  reentrega;
- `node --test --test-name-pattern="T-201" research/testes/frente-cientifica.test.js` contra o
  codigo **vivo** (`sha256sum research/ferramentas/despertar.js` -> `62cbd246…`, ja alterado
  depois por outra tarefa): `tests 3, pass 3, fail 0`. O criterio de morte continua nao atingido
  tambem na arvore de hoje, o que a reentrega declarou nao ter medido.

Lacuna: nenhuma que altere a conclusao; ver A1.

## Achados

### A1 — `menor`: contagem da busca "ronda servida" na errata ja nao reproduz

A errata diz `9 hits em 7 arquivos` para
`node research/ferramentas/busca-literal.js buscar --termo "ronda servida" --em research/tarefas/T-201/outbox --em research/testes/frente-cientifica.test.js`.
Rodado agora: `total_hits: 10`, `conclusao: "10 ocorrencia(s) ... em 7 arquivo(s)"`; agrupando o
campo `arquivo` da saida por `grep '"arquivo"' | sort | uniq -c`, os 10 hits caem em **4**
arquivos distintos (`resultado.md` 2, `outbox/codigo/despertar.js` 2,
`outbox/tabelas/frente-cientifica.test.diff.txt` 3, `research/testes/frente-cientifica.test.js` 3).
Explicacao provavel [hipotese]: autorreferencia — a propria errata acrescentou a expressao a
`resultado.md` depois da contagem; e o "7 arquivos" da ferramenta nao e contagem de arquivos
distintos. Nao altera nada: a errata existe justamente para marcar essas ocorrencias.
**Menor conserto:** nenhum na entrega; numa proxima citacao, dar a contagem com instante e
excluindo o proprio arquivo.

Nenhum achado `maior` ou `bloqueante` novo. Os dois `maior` anteriores (RC-T-201, RC-T-201-r2)
pediam reescrita de escopo, e a reentrega a fez: a classificacao em `resultado.md` agora bate com
as tres medicoes M1-M3 e com a medicao do vinculo.

## Explicação rival

Rival mais barata para "depois, 0 linhas no vinculo": a reserva pelo vinculo nao ter acontecido
na fixture. Excluida pelo proprio script: as assercoes (porta `PROPOSTAS_PENDENTES` na primeira
chamada; segunda sem `reserva_recusada` e com `rodada.apos_porta`) rodam antes do `console.log`,
e `estado_final: em_revisao` nas tres versoes mostra que a frente avancou. Rival para "M1-M3 3/3
no codigo vivo": os testes nao medirem nada — excluida pela medicao "antes" da entrega original
(M1 e M3 falhavam sem o conserto, segundo `resultado.md`) e pelas precondicoes de M3.

## O que não caiu

- os tres casos do criterio de morte (consulta sem `--reservar`, reserva perdida, `--reservar`
  repetido) continuam nao contando linha a mais, no codigo vivo (medido acima);
- a regressao do vinculo Z-071 e real, reproduzida (antes 1, depois 0, viva 0) e agora declarada
  como regressao desta entrega, nao escondida;
- a classificacao corrigida nao excede a evidencia: afirma contagem de ordens reservadas pelo
  caminho sem vinculo, e nega explicitamente rondas com evento e reservas por vinculo.

O que **nao** julguei: se a entrega deveria ter consertado a regressao em vez de declara-la. O
criterio de morte de `tarefa.md` so enumera sobrecontagem; exigir o conserto seria reinterpretar
o criterio depois do resultado (papel §10). OP-782 segue aberta e e o lugar dele.

## Oportunidades

Nenhuma nova. OP-781 e OP-782 ja cobrem os dois limites da classificacao. Registro de corrida:
RC-T-201-r3 (agente-2, `criado_em` 03:46:01-03:00) foi criado 18 s antes deste parecer, sem
lease de veredito (o proprio `origem:` dele diz isso); a lease de `em_revisao` desta visita e de
agente-1 (`despertar --reservar`, token na ordem). Nao li o corpo do r3 antes de medir; os dois
pareceres sao independentes.
