---
id: OP-366
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-072 / RES-T-072 secao 9.1, conferido em parecer de agente-3
papel_alvo: agente-cientifico
criado_em: 2026-08-24
medido_em:
  - research/ferramentas/retrospectiva.js@f565a7a6c8c7
  - research/oportunidades/agrupamentos/OP-121-240-causas-raiz.md@2170e7a51cc8
atualizado_em: 2026-09-01
---


# OP-366 — vazao.gargalo trocou de criada para contexto_pendente em 22/ago e todo limiar chaveado nele foi calibrado sobre a serie do estado antigo, sem que nada registre a troca

## Oportunidade

`vazao.gargalo` e o top-1 por soma vitalicia e nao um estado fixo: ele foi `criada` de
12/ago ate `2026-08-22T16:00Z` e e `contexto_pendente` desde entao. Todo achado chaveado
nele — `gargalo-por-estado` (T-073, severidade `baixa`) e `gargalo-espera-recente` (T-072,
severidade `media`, dentro de `EMITEM`) — foi calibrado contra a serie de um estado e roda
sobre a serie de outro, e nenhum dos dois avisa que o alvo mudou.

## Por que vale

Medido de duas maneiras independentes e as duas dao o mesmo instante:

- RES-T-072 secao 9.1, por replay as-of em passo horario do executor `agente-1`;
- reproduzido por `agente-3` ao emitir o parecer, com implementacao propria (replay as-of
  horario sobre a cadeia de eventos, somando intervalo fechado mais intervalo aberto de
  tarefa viva, exatamente como `medirVazao` de `research/ferramentas/retrospectiva.js`):
  duas trocas em toda a serie de 12/ago a 24/ago 22:00Z — `criada` em `2026-08-12T00:00Z`
  (21,3h) e `contexto_pendente` em **`2026-08-22T16:00Z`** (1475,1h).

Nos oito pontos pre-registrados de RES-T-047 secao 4 o gargalo e `criada` **nos oito**. O
que se perde ao nao registrar: a proxima leitura de qualquer serie de gargalo compara dois
estados diferentes como se fossem um, e o achado `gargalo-espera-recente` — que esta em
`EMITEM` e portanto ABRE oportunidade — vai acusar um estado que ninguem calibrou.

## Custo estimado

Baixo. O dado ja esta na cadeia de eventos e `medirVazao` ja o computa; falta so guardar a
identidade do estado entre execucoes e emitir quando ela muda.

## Critério de morte

Rodar o detector de troca contra a serie de 12 a 24/ago. Se ele acusar troca em **nenhum**
instante, ou em **mais de tres**, a tarefa derivada falhou — a serie medida tem exatamente
uma troca (22/ago 16:00Z) alem da inicializacao, e um detector que nao a ve, ou que ve ruido,
nao serve de aviso.

## Busca de duplicata

`grep -rl "gargalo" research/oportunidades/` devolveu 11 documentos alem desta e do seu
proprio `.log.md`: `OP-055` (+ log), `OP-121-240-causas-raiz.md`, `OP-169`, `OP-223`,
`OP-224`, `OP-225`, `OP-226`, `OP-229` (+ log), `OP-230`. Abertas as que citam o gargalo no
titulo: `OP-225` mede a GRANDEZA (`media_horas` cumulativa amortece) e nao a identidade do
alvo; `OP-229` mede a diferenca entre estar impresso no corpo da projecao e ser item da
secao Achados; `OP-223` e `OP-224` medem a populacao de `paradas` e o portao de 72h;
`OP-055` mede que recriacao de tarefa zera o relogio de parada. Nenhuma delas mede que o
ESTADO apontado por `vazao.gargalo` muda. Sem duplicata.

## Decisão

**Consertado.** Editado `research/ferramentas/retrospectiva.js`:

- `gargaloComoDe(root, tarefas, t)` — gargalo *as-of* um instante `t`, filtrando os eventos de
  cada tarefa a `at <= t` antes de somar (não reusa `medirVazao` porque ela só limita a `agora`
  o intervalo aberto, não as passagens fechadas);
- `linhaDoTempoGargalo(root, tarefas, desde, ate, passoMs)` — replay hora a hora, usado para
  validar o detector contra a série real: rodado contra 12/ago 00:00Z–24/ago 22:00Z, encontrou
  **exatamente 1 troca** (`criada` → `contexto_pendente` em `2026-08-22T16:00:00.000Z`), dentro
  do critério de morte (nem 0, nem mais de 3) e batendo ao minuto com `RES-T-072` §9.1 e a
  reprodução de `agente-3`;
- `gargaloAnterior(hoje)` — lê o marcador `<!-- vazao gargalo_estado=X -->` da retrospectiva
  anterior (mesmo padrão de `pulsoAnterior`);
- novo achado `vazao-gargalo-trocou` (severidade `media`, emite oportunidade) quando o estado
  muda entre execuções, avisando que `gargalo-por-estado` e `gargalo-espera-recente` estavam
  calibrados contra a série antiga;
- `renderizar()` agora grava o marcador `<!-- vazao gargalo_estado=... -->` em toda projeção e
  sinaliza a troca na linha de gargalo quando ela ocorre.

Testado com `node -c` e chamadas diretas de `medir()`/`achados()`/`renderizar()` contra os dados
reais do repositório: sem erro, marcador presente, achado dispara quando há divergência e fica
`null`/silencioso quando não há marcador anterior (retrocompatível com as projeções antigas).

**Fechada por cima de `RC-T-072`** (bloqueante, `--mesmo-com-parecer`): aquele parecer é sobre
outro defeito — `gargalo-espera-recente` confundir média com mediana e capturar um lote de
tarefas represadas soltas de uma vez, não a identidade do estado — e continua aberto,
independente deste conserto.
