---
id: T-208-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-208
ator: agente-4
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# T-208 — resultado: a lease de veredito de `em_revisao` passa a nascer com quem abre a visita por `despertar --reservar` (OP-624, OP-685, OP-777)

**Estado de execucao: `passou`**, no sentido estrito do papel: o teste de fixture pre-registrado
pelo criterio de morte falha contra `despertar.js` vivo e passa contra a copia, e `npm test`
inteiro passa com a copia carregada. Isto nao e claim cientifico e nao promove nada; o conserto
**nao** foi instalado no arquivo vivo (a instrucao manda entregar copia na outbox).

## 1. Reproducao antes do conserto (medido)

Comando: `node research/tarefas/T-208/outbox/codigo/sonda-par-xy.js` (fixture temporaria: tarefa
`T-880` levada a `resultado_entregue` por `executor-880`; `critico-x` desperta com `--reservar`;
depois `critico-y` desperta com `--reservar`). Saida em `outbox/tabelas/par-xy.txt`:

| | vivo | copia |
|---|---|---|
| estado depois de X | `em_revisao` | `em_revisao` |
| ordem de X traz `lease_veredito_token` | nao | sim |
| ordem de Y | `T-880`, papel `revisor-critico`, com token | nenhuma de `T-880` (papel `diretor`, outra faixa) |
| `owner` da pasta `lease/veredito/em_revisao-<visita>` | `critico-y` | `critico-x` |

A leitura do planejador (despertar.js:1752 so cunha quando a ordem **ja chega** em estado de
veredito; a transicao de 1792 nao cunha nada) fica confirmada por medicao: no vivo quem abre a
visita sai sem marca, e o **segundo** ator recebe a ordem de merito e a marca.

## 2. Conserto (copia)

`outbox/codigo/despertar.js` (sha256 `c91262ea9f00f658b18610538d899eb79f9ca2e55567b9978e93d595fef026c2`,
bytes brutos) sobre a base viva sha256 `62cbd246e9f7020e277a2f58431700654043123f08b73424dc66eb8d65142b39`
(`sha256sum`, 2026-09-25; ultimo commit que toca o arquivo `512d785c` por `git log -1`). Diff em
`outbox/tabelas/despertar.diff.txt` (`git diff --no-index`, 31 linhas por `wc -l`).

Mudanca unica: logo depois de `transitionTask` devolver o estado novo no bloco `--reservar`, se
`r.state.status` esta em `ESTADOS_DE_VEREDITO` e a ordem nao e `escalada_esgotamento`, adquire
`acquireLease(diretorioLeaseVeredito(dir, r.state.status, r.state.updatedAt), { owner: ator,
waitMs: 0, ttlMs: options.ttlMs || VEREDITO_TTL_MS })` e grava `lease_veredito_token` e
`lease_veredito_expira_em` na ordem. O endereco usa `r.state.updatedAt`, o mesmo campo que
`exigirLeaseVereditoAtiva` le (tarefas.js:451) e que `listTasks` expoe como `atualizado_em`
(tarefas.js:635) — ambos por `grep -n` na etapa 0. Se a aquisicao falhar (outro ator ja segura a
marca), a transicao nao se desfaz: a ordem sai sem token e o motivo entra em `recusadas`.

`tarefas.js` **nao** foi tocado; portanto o quorum de nivel 3 nao e cobrado por este conserto.
`VEREDITO_TTL_MS`, claim lease, lease de rodada, Z-063 e a excecao de OP-552 ficaram intactos.

## 3. Teste do par assimetrico (item 3)

`outbox/codigo/lease-abertura.test.js`. Asserta: pasta de lease da visita com `owner` X e token
na ordem de X; Y com `--reservar` nao recebe ordem de `T-880`; a lease continua de X; Y e
recusado ao fechar com `VERDICT_LEASE_REQUIRED` nomeando X; X fecha com o token da propria ordem.

- vivo: `node --test research/tarefas/T-208/outbox/codigo/lease-abertura.test.js` → **fail 1**,
  `AssertionError: a visita aberta por X tem de ter pasta de lease de veredito (...)`, `actual: null`;
- copia: `T208_USE_COPY=1 node --require ./research/tarefas/T-208/outbox/codigo/usar-copia.js --test research/tarefas/T-208/outbox/codigo/lease-abertura.test.js`
  → **pass 1, fail 0**.

`usar-copia.js` troca, em tempo de carga, o fonte de `research/ferramentas/despertar.js` pelo da
copia, mantendo `__filename` do vivo (mesmo desenho de T-202).

O teste nao foi acrescentado a `research/testes/`: a instalacao e do integrador. Para
instalar, o bloco `test(...)` de `registrar()` pode ir a `research/testes/frente-cientifica.test.js`
ou a `operacao.test.js`, que ja tem os helpers `entregar` e `escreverParecer` (o helper aqui
reproduz operacao.test.js:620-645, lido na etapa 0).

## 4. `npm test` e preflight

`outbox/tabelas/npm-test.txt`:

- vivo: `npm test` → tests 378, pass 370, fail 0, skipped 8, exit 0;
- copia: `T208_USE_COPY=1 NODE_OPTIONS="--require C:/.../outbox/codigo/usar-copia.js" node test/run.js`
  → tests 378, pass 370, fail 0, skipped 8, exit 0. (`npm test` com `NODE_OPTIONS` quebrou o
  proprio npm — "Could not determine Node.js install directory" —, por isso `node test/run.js`,
  que e o script de `npm test` por `package.json`.) Que o preload estava ativo nessa forma foi
  conferido rodando o teste do item 3 com o mesmo `NODE_OPTIONS`: pass 1.

Os testes de lease de veredito que ja existiam (OP-552, OP-358, OP-381) abrem `em_revisao` por
`transitionTask` direto, por isso nao exercitam a aresta consertada — e seguem passando.

`npm run research:preflight`: ver o motivo do evento de entrega (rodado depois de gravar esta
outbox).

## 5. Medicao das visitas de `em_revisao` (item 4)

Comando: `node research/tarefas/T-208/outbox/codigo/medir-visitas.js` (le todo
`research/tarefas/T-*/eventos/*.md`; visita = evento com `estado_destino: em_revisao` vindo de
outro estado ate o primeiro evento com `estado_anterior: em_revisao` e destino diferente). Saida
integral em `outbox/tabelas/visitas-em-revisao.txt`, 2026-09-25:

- 257 visitas, todas fechadas (0 abertas no instante da medicao); 212 abertas por `despertar`
  (motivo comecando por `despertar de `);
- duracao abre→fecha: mediana 572889 ms (~9,5 min), p90 12320018 ms (~3,4 h), p95 47565981 ms
  (~13,2 h), maximo 406162780 ms (~112,8 h, T-120);
- **42 visitas excedem `VEREDITO_TTL_MS` = 3600000 ms**, 36 delas abertas por `despertar`;
- entre as visitas abertas por `despertar`, 60 foram fechadas por ator diferente de quem abriu.

**Limite do que isto mede.** E a duracao da visita no ledger, nao o tempo de trabalho de um
ator: como hoje a marca nasce so no segundo despertar, parte desse intervalo e espera na fila
antes de alguem comecar. Nao e medida de quanto dura um julgamento. Com o conserto, uma visita
mais longa que 1 h deixa a marca de X expirar e a tarefa volta a ser oferecida — mesmo
comportamento de hoje para quem reserva num degrau de veredito. Conforme a instrucao, o TTL nao
foi mudado; o numero vai para proposta de oportunidade (`propostas.md`).

"60 fechadas por ator diferente de quem abriu" **nao** e contagem de colisoes: inclui passagem
legitima (X abre e sai; Y julga depois). Nao separei os casos.

## 6. O que nao foi medido / nao fica coberto

- **Abertura manual nao fica coberta.** `tarefas.js transition --status em_revisao` sem
  `despertar` continua abrindo a visita sem lease; o conserto vive so no `--reservar` do
  `despertar`. Cobrir isso exigiria tocar `tarefas.js` (arquivo ancorado, quorum de nivel 3) e
  esta fora do menor conserto. Pelo ledger, 45 das 257 visitas (257 − 212) nao foram abertas por
  motivo `despertar de ` — a heuristica de motivo pode ter falso negativo.
- `em_conformidade` alcancada por `despertar --reservar` tambem passa pelo mesmo ramo (o teste
  cobre so `em_revisao`); na pratica `em_revisao → em_conformidade` e degrau de veredito com
  `proximo_estado: null`, entao o despertar nao chega la por transicao — nao medido.
- Corrida real entre dois processos (X transiciona, Y adquire a marca antes de X): o ramo `catch`
  existe mas nao foi exercitado em fixture.

## 7. Texto proposto para `DESPERTAR.md` §2

Depois do paragrafo que comeca por "Reservar nesses dois degraus cria uma **lease de veredito**",
acrescentar:

> A visita de `em_revisao` que o proprio `--reservar` abre — a aresta `resultado_entregue →
> em_revisao` — nasce com a lease em nome de quem a abriu, e o token vem na mesma ordem: quem
> desperta depois encontra a marca viva e segue para a proxima tarefa. Abrir `em_revisao` por
> `tarefas.js transition`, sem `despertar`, continua sem marca (T-208).

## 8. Transferencia

A estrutura abstrata se aplica a outra frente? **nao** — e um defeito de ordem de efeitos num
unico bloco do despertar (marca adquirida so antes, nunca depois, da transicao); nao ha objeto
cientifico a transferir.
