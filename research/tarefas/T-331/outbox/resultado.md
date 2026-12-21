---
id: research.tarefas.T-331.outbox.resultado
tipo_documento: evidencia.resultado_processado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-20
atualizado_em: 2026-12-20
---

# T-331 — freio na faixa de bloqueada de causa viva de despertar.js (OP-1096)

Executor: `sub-wf1220op-2` (papel `agente-cientifico`). Tarefa de **plataforma** e **instrumento**: nenhum claim, nenhum delta sobre o estado
da arte. Estado de execução: **passou** o critério pré-registrado (o critério de morte não disparou, §1). `passou` é estado de execução, não
mérito, e não declaro o conserto promovido: parecer é do `revisor-critico`, conformidade e promoção são do `revisor-integrador`.

Por ser classe `plataforma`, editei os arquivos vivos (`research/ferramentas/despertar.js`, `research/testes/operacao.test.js`,
`research/governanca/FLUXO.md`); o diff está em `outbox/tabelas/diff-despertar.txt` (`git diff -- <os três arquivos>`, 234 linhas).
Não toquei T-325, T-328, `AGENTS.md`, `catraca-normativa.js`, OP-849 nem T-220.

## 1. Reprodução e critério de morte

`node research/tarefas/T-331/outbox/codigo/reproduzir-corrida.js` (raiz sintética: T-801 bloqueada por OP-8001 `aberta`, cinco diretores
ineditos com `--reservar`, um por vez). Saída antes do conserto em `outbox/tabelas/corrida-antes.txt`:

| ator | tarefa recebida (antes) |
|---|---|
| diretor-r1 … diretor-r4 | T-801 (os quatro) |
| diretor-r5, depois de OP-8001 `aberta` → `aceita` | T-801 |

Critério de morte ("a segunda faixa em diante já deixa de servir a mesma tarefa"): **não disparou**. Com três atores ineditos o freio não existia, o
que a leitura de OP-1096 afirmava. O outro braço (OP-632/T-189 entregarem freio que cubra a faixa) não foi conferido por comando; leitura: OP-632
está `aceita` sem tarefa (campo `estado` do front matter) e T-189 está fora do meu bundle.

## 2. O que mudou

`research/ferramentas/despertar.js`:

- `registrarTentativa(dir, ator, estado, extra)`: linha ganha, **só para visita a `bloqueada`**, o campo `bloqueio`, a assinatura do que prende a
  tarefa naquele momento. Aditivo: `atoresQueBateram` e `atoresBarrados` leem a linha como antes.
- `assinaturaDoBloqueio`: `op=<OP do último bloqueio>;estado=<estado dela>;vivas=<causas anteriores vivas com estado, ordenadas>;pareceres=<bloqueantes abertos, ordenados>`.
- `freioDaBloqueadaViva`: conta atores distintos da visita corrente de `bloqueada` cujas linhas trazem **a mesma assinatura da vigente**. Armado quando a
  contagem chega a `ATORES_ANTES_DE_ESCALAR`.
- A faixa 13 (a que servia `bloqueadas[0]`) agora `find`a a primeira bloqueada sem freio; a que freou entra em `recusadas` com motivo que nomeia os atores.

Escolhas pedidas pelo contrato (passo 3), registradas também no histórico de OP-1096 (entrada 5):

- **N = `ATORES_ANTES_DE_ESCALAR` = 2**, o mesmo das faixas 7 e 8 (o segundo ator confirma, o terceiro só repete, comentário de `despertar.js` na constante).
- **Condição de retorno**: a assinatura muda (OP do bloqueio mudou de estado ou foi trocada, causa anterior fechou, parecer abriu ou fechou) ou a tarefa
  anda (`tentativasDaVisitaCorrente` já zera a visita quando o estado da tarefa muda). Rearma sobre a assinatura nova, com mais dois atores.
- **Destino da tarefa retirada**: continua `bloqueada`, fora da faixa, nomeada em `recusadas`. Sem estado novo, sem tarefa nova.
- **Fusão com OP-632**: não fundi. Cobri só a faixa 13 de causa viva; o desenho de várias faixas de OP-632 segue em aberto.
- **Linha antiga sem `bloqueio` não conta.** Sem a assinatura não há como saber o que prendia a tarefa, e contá-la como "mesma assinatura" tiraria a
  condição de retorno. Custo medido na leitura de `tentativas.jsonl` de T-220 (12 linhas, nenhuma com o campo): o freio dela arma só depois de dois atores
  novos. Não destravei T-220 à mão.

`research/governanca/FLUXO.md` §3: parágrafo "O degrau 13 também cede" (entradas 34 e 35 em `FLUXO.log.md`; a 34 foi registrada antes do texto
entrar por falha de âncora minha, e a 35 a corrige). Nível 2: exige o rito de três rótulos (`FLUXO.md` §14); não o cumpri sozinho.

`research/testes/operacao.test.js`:

- Dois testes novos, `T-331/OP-1096: …`: (a) 2 atores recebem, o 3º e o 4º não, `recusadas` nomeia a pasta e quem visitou, a tarefa de baixo (T-997) volta a ser
  servida, a linha traz `bloqueio`, fato novo (OP `aberta` → `aceita`) devolve a tarefa e o freio rearma; (b) linha legada sem `bloqueio` e linha de outra
  assinatura não contam.
- Teste existente **ajustado**: o controle de Z-056 (`limpa`) afirmava "a faixa 13 não tem freio: a tarefa continua servida" ao 3º ator, o comportamento que
  esta tarefa remove. O controle existia para provar que o aviso `ATENCAO` vem do parecer e não da contagem; mantive a contagem (dois atores) e troquei o
  terceiro "servido sem fato novo" por "servido com fato novo" (OP-9702 `aberta` → `aceita`). Revisor: confira que a força do controle não caiu.

## 3. Medição depois

`node research/tarefas/T-331/outbox/codigo/reproduzir-corrida.js` (saída em `outbox/tabelas/corrida-depois.txt`):

| ator | tarefa recebida (depois) |
|---|---|
| diretor-r1, diretor-r2 | T-801 |
| diretor-r3, diretor-r4 | nenhuma ordem de tarefa; `recusadas` traz T-801 com motivo "…receberam a faixa de bloqueio de causa viva (OP-8001, aberta) e nada mudou…" |
| diretor-r5, depois de OP-8001 `aberta` → `aceita` | T-801 |

Testes: `npm test` → `tests 654, pass 646, fail 0, skipped 8` (os 8 pulados são anteriores: `grep` dos `﹣` no TAP mostra os de legado). Mutação: com
`freioDaBloqueadaViva` trocado por `return null`, `node --test research/testes/operacao.test.js --test-name-pattern="T-331"` dá `pass 204, fail 2`
(os dois testes novos); restaurado, `pass 206, fail 0`.

`npm run research:preflight` → saída 0 (`[GATE-QUORUM] PASSOU: 29 testes de quorum executados, 0 skip, 0 todo, 0 fail, 0 cancelled`). Os avisos
"mudou fora do protocolo" de `validar.js` sobre outros 24 arquivos (`research/labs/clique-maximo-espacos/*`, `RC-T-325-*`, `RC-T-329-*`…) são anteriores a
esta tarefa e não são meus (`validar.js` imprime "25 arquivo(s) mudaram fora do protocolo" antes da entrada 35 de FLUXO; depois dela o aviso de FLUXO.md saiu).

## 4. Achado lateral (não resolvido, em `outbox/propostas.md`)

A faixa 7 (causa **caída**) tira a tarefa depois de 2 atores, e o comentário de Z-042 diz que ela "continua servível no degrau 13"; mas o degrau 13 filtra
`!b.causa.caiu`, então não é servida em faixa nenhuma. `node research/tarefas/T-331/outbox/codigo/reproduzir-faixa7-caida.js`
(`outbox/tabelas/faixa7-caida.txt`): d1 e d2 recebem "reabrir, cancelar ou decompor T-811", d3 e d4 recebem uma ordem de lab. Consequência para T-220: quando
OP-849 cair, as 12 linhas planas já contam na faixa 7 e a tarefa nasce freada. Não mudei: o contrato proíbe mexer em outras faixas.

## 5. Limitações

- Ordem servida **sem** `--reservar` não grava tentativa (comportamento anterior); o freio só vê visitas reservadas.
- A assinatura não inclui o texto do `--reason` do bloqueio nem o `atualizado_em` da OP: OP que muda de conteúdo sem mudar de estado não é fato novo.
- `servirEtapaDaFrente` (frente do piloto, `DEC-008`) serve `bloqueada` por rota própria e não passa pelo freio, de propósito.

## 6. Transferência

A estrutura abstrata (visita sem efeito gravada com o estado do mundo que a justificaria, retorno por mudança desse estado) se aplica a outra frente? **Sim**:
as faixas 7 (causa caída, acima) e 8 contam visitas planas e sofrem do mesmo problema de retorno; custo de testar: um campo a mais na mesma linha e um teste por
faixa; risco de falsa analogia: a faixa 7 tem o ato de fechar parecer, que muda o mundo, então a assinatura dela é a do parecer.
