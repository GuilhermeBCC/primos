---
id: RES-T-221
tipo_documento: evidencia.resultado_experimental
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-221
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# T-221 — `medirNaoAplicado` ligado ao carimbo OP -> tarefa do modulo de T-191 (candidato)

Executor: `agente-1`. Bundle `bundle:2f2149e3-1bed-4ef5-bae3-7a3b4ad21880` (conferido por
`sha256sum -c`, 50/50 OK). Toda a ideia e o codigo pertencem a Guilherme Farias Lima; este
documento organiza, implementa e mede.

## 0. Pre-registro, escrito com a tarefa em `executando`, ANTES de qualquer medicao

### Regra do candidato, fixada antes de medir

1. **Onde o texto da OP vem.** `medir` (l.530-538 do `retrospectiva.js` congelado) passa a
   gravar `arquivo` (caminho absoluto do `.md`) em cada objeto de oportunidade. Nenhum outro
   campo muda.
2. **Carimbo.** Para cada OP parada com `arquivo` legivel, o candidato le o texto e aplica
   `RE_B2` do modulo de T-191 **so** sobre `secaoDecisao(texto)` — **sem** o `.log.md`.
   Motivo, decidido antes de medir: o criterio de morte desta tarefa compara contra "o carimbo
   na `## Decisão`", e o braco `.log.md` tem 2 pares falsos conhecidos (`OP-855`, RES-T-191
   secao 3). Usar o log poria em risco o criterio por construcao.
3. **Mais de um T-NNN carimbado na `## Decisão`:** vale o **ultimo por ordem de aparicao** no
   texto da secao (o encaminhamento mais recente escrito). Os casos com mais de um sao
   contados e listados.
4. **Carimbo que nomeia tarefa ausente da lista `tarefas`:** o vinculo e o carimbo mesmo assim,
   com status `null`, e a situacao diz que a tarefa carimbada nao tem pasta — nunca cai para a
   citacao, porque cair seria apontar para tarefa diferente da do carimbo.
5. **Sem carimbo** (ou sem `arquivo`, como na fixture do teste existente): segundo sinal
   inalterado — `tarefa.md` citando `OP-NNN` (`corpo.includes`), ultima tarefa da lista vence,
   como hoje.
6. Cada item ganha o campo `vinculo: "carimbo" | "citacao" | null`. Os textos de `situacao`
   nao mudam; so a tarefa nomeada pode mudar.

### Hipotese

Se `medirNaoAplicado` ler o carimbo da `## Decisão` antes da citacao em `tarefa.md`, entao as
situacoes do relatorio "Nao aplicado" so mudam nos itens em que a citacao e o carimbo nomeiam
tarefas diferentes (ou um deles falta), porque o resto do calculo (filtro por marca, idade,
ordenacao, textos) fica identico.

### Predicoes

- P1. `npm test` numa copia com o candidato aplicado tem o **mesmo conjunto de falhas** que a
  copia sem ele (linha de base), e os testes novos do candidato passam.
- P2. Sobre o acervo vivo, os dois `medirNaoAplicado` (congelado e candidato), rodados no mesmo
  instante sobre os mesmos objetos, dao o mesmo `total_marcadas` e a mesma lista de ids.
- P3. Todo item cuja situacao muda tem carimbo diferente da citacao (ou citacao ausente). Nao
  ha previsao do numero de itens que mudam: ele e o que a tarefa mede.
- P4. Para todo item com carimbo na `## Decisão`, a tarefa nomeada pelo candidato e a do
  carimbo (regra 3 quando ha mais de um).

### Criterio de sucesso

P1, P2 e P4 valem; P3 vale em todos os itens mudados.

### Criterio de morte (contrato de `tarefa.md`)

Falha se `npm test` cair com o candidato (falha nova em relacao a linha de base, em especial
"retrospectiva: 'nao aplicado' acha achado antigo cuja tarefa ja morreu"), ou se alguma OP
passar a apontar para tarefa diferente da que o carimbo na `## Decisão` nomeia (P4 falsa).

### Rigor pretendido

R2: medicao sobre o acervo vivo do dia, com controle de igualdade (P2) e conferencia
independente do carimbo (P4 recalculada pelo script de medicao sem usar o codigo do candidato).

## 1. O candidato

`outbox/codigo/retrospectiva.js` = `retrospectiva.js` congelado + as regras 1-6 acima (`diff
bundle/arquivos/research/ferramentas/retrospectiva.js outbox/codigo/retrospectiva.js`: 5 trechos —
`require("./vinculo-oportunidade-tarefa")`, `arquivo: a` em `medir`, o laco do carimbo depois do
laco da citacao, o ramo "carimbada para T-NNN, que nao tem pasta" e o campo `vinculo`; e a guarda
`t && t.status !== null` no ramo `sem_desfecho`). Instalacao: este arquivo em
`research/ferramentas/retrospectiva.js` **junto** com o modulo de T-191
(`vinculo-oportunidade-tarefa.js`, sha256 `8c4706ec5c6b60b97d8224ed2edeedea8bc52d8dec11759f0bda10ef40ba8b55`)
— sem o modulo, o `require` falha. Teste novo: `outbox/codigo/retrospectiva-vinculo.test.js`
(destino `research/testes/`, mais a linha em `test/run.js`).

## 2. Medicao pre-registrada sobre o acervo vivo

`node research/tarefas/T-221/outbox/codigo/medir-t221.js --base=<copia sem candidato> --cand=<copia com candidato> --viva=. --saida=research/tarefas/T-221/outbox/tabelas/medicao-t221.json`
(instante `2026-10-06T20:28:23.294Z`, exit 0):

| grandeza (contagem) | valor |
|---|---:|
| oportunidades lidas (`tipo_documento: investigacao.oportunidade`) | 853 |
| tarefas lidas (`listTasks`) | 221 |
| `total_marcadas` (origem `retrospectiva:`), antes / depois | 2 / 2 |
| itens do relatorio "Nao aplicado", antes / depois | 0 / 0 |
| itens cuja situacao muda | 0 |

**Hoje o relatorio "Nao aplicado" nao tem item nenhum, e o candidato nao muda isso.** Conferido
fora do script: `grep -l "^origem: retrospectiva:" research/oportunidades/*.md` acha 2 arquivos,
`OP-018` e `OP-019`, ambos com `estado: encerrada` — terminais, fora da secao nas duas versoes.

- P2 (mesmo total e mesmos ids): **vale** (2 = 2; listas vazias iguais).
- P3 e P4: **vacuas** sobre o acervo do dia — 0 itens mudados, 0 itens avaliaveis. O ramo do
  carimbo nao foi exercitado pela medicao pre-registrada; quem o exercita e o teste (secao 4) e a
  analise exploratoria (secao 3).

## 3. Exploratorio, escrito DEPOIS de ver o zero — nao sustenta o estado

Contrafactual: a `origem` de toda oportunidade reescrita para `retrospectiva:contrafactual`, para
que toda OP nao terminal vire item; mesmas duas versoes, mesmo acervo.
`node research/tarefas/T-221/outbox/codigo/explorar-t221.js --base=... --cand=... --viva=. --saida=research/tarefas/T-221/outbox/tabelas/exploracao-t221.json`
(instante `2026-10-06T20:28:55.011Z`):

| grandeza (contagem) | valor |
|---|---:|
| itens (mesmos ids nas duas versoes) | 292 |
| ... `aceita` / `aberta` / `em_tarefa` / `sem_desfecho` | 225 / 30 / 10 / 27 |
| itens que nomeiam tarefa (`em_tarefa` + `sem_desfecho`) | 37 |
| ... resolvidos por carimbo / sem vinculo | 36 / 1 |
| situacoes que mudam | 17 de 37 |
| mudancas fora de `em_tarefa`/`sem_desfecho` | 0 |
| OPs com mais de um carimbo na `## Decisão` | 0 |
| P4 (tarefa nomeada = ultimo carimbo, extracao propria) | 36 de 36 |

As 17 mudancas (antes -> depois): OP-007 null->T-009, OP-008 null->T-010, OP-053 T-058->T-045,
OP-054 null->T-046, OP-056 T-110->T-048, OP-105 T-134->T-052, OP-121 null->T-055, OP-577
T-210->T-158, OP-581 T-189->T-147, OP-591 T-151->T-148, OP-598 T-177->T-150, OP-624 T-209->T-208,
OP-626 T-170->T-159, OP-651 T-170->T-167, OP-693 T-220->T-178, OP-701 T-200->T-196, OP-767
T-209->T-202. Lidas a mao, tres: `OP-053` (`## Decisão`, "Encaminhada para `T-045`"; `T-058`
cita `OP-053` 1 vez por `grep -c`), `OP-577` ("Encaminhada para `T-158`", o mesmo vinculo real
que RES-T-191 secao 3 nomeia), `OP-693` (l.140, "Encaminhada para `T-178`"). As outras 14 nao
foram lidas uma a uma.

**Anomalia, reportada antes de interpretar.** Em `OP-693` (`sem_desfecho`) a versao congelada
imprime "T-220 terminou em `bloqueada`": a citacao escolhe a ultima tarefa da lista que menciona
a OP (`T-220`, que a cita 2 vezes por `grep -c`), e `bloqueada` nao e terminal, entao a frase
"terminou" e falsa. Com o carimbo, a situacao passa a "T-178 terminou em `concluida`". Leitura,
nao teste: o defeito e do sentido TAREFA -> OP (qualquer tarefa que cite a OP vence), e o
candidato o remove so onde ha carimbo. Dos 37, 20 nao mudam: 19 com carimbo que coincide com a citacao e 1 sem vinculo nas duas versoes (as 17 mudancas sao todas `vinculo: carimbo`, por `node -e` sobre `detalhe` de `exploracao-t221.json`).

## 4. `npm test` numa copia da arvore

Detalhe em `outbox/tabelas/npm-test-copia.txt`. Duas copias por `tar` da arvore viva (sem `.git`
e `.claude`), `base/` e `cand/`, no scratchpad; `TMP`/`TEMP` no scratchpad.

| corrida | testes | pass | fail | skipped | exit |
|---|---:|---:|---:|---:|---:|
| linha de base (sem candidato) | 385 | 374 | 3 | 8 | 1 |
| com candidato (modulo + teste de T-191, `retrospectiva.js` candidato, teste novo) | 392 | 381 | 3 | 8 | 1 |

O conjunto de falhas e identico (`diff` vazio): `T-174 E3.7`, `T-174 E3.8` e "a projecao cita a
norma de autoridade no endereco que existe" — as mesmas 3 de RES-T-191 secao 4, nenhuma toca
`retrospectiva.js`. Os 7 testes acrescentados (6 do modulo, 1 novo) passam, e o teste do contrato
("retrospectiva: 'nao aplicado' acha achado antigo cuja tarefa ja morreu") passa com o candidato.
**Controle de discriminacao:** o teste novo rodado contra o `retrospectiva.js` ORIGINAL reprova
(pass 0, fail 1, na asercao do carimbo), entao ele mede o sentido OP -> tarefa e nao passa por
vacuidade. **Limite:** `npm test` verde nao foi observado; o medido e "o candidato nao muda o
conjunto de falhas da suite".

## 5. Predicoes, verificadas

| predicao | resultado |
|---|---|
| P1 — mesmo conjunto de falhas, testes novos passam | **vale** (secao 4) |
| P2 — mesmo total e mesmos ids | **vale** (2/2, 0/0) |
| P3 — todo item mudado tem carimbo != citacao | vacua no acervo do dia (0 mudados); no contrafactual, os 17 mudados sao todos `vinculo: carimbo` com tarefa diferente da citada (lista da secao 3) |
| P4 — tarefa nomeada = carimbo da `## Decisão` | vacua no acervo do dia (0 avaliaveis); 36 de 36 no contrafactual |

Criterio de morte: ramo 1 (`npm test` cair) **nao dispara**; ramo 2 (OP apontando para tarefa
diferente do carimbo) **nao dispara** em nenhum item avaliavel, e no acervo do dia nao ha item
avaliavel.

## 6. Classificacao da saida

**Estado de execucao: `passou`**, no sentido estrito do papel: P1 e P2 valem e nenhum ramo do
criterio de morte dispara. A medicao que o objetivo pede ("quantas situacoes mudam sobre o acervo
vivo do dia") da **0 de 0**, porque as 2 OPs marcadas estao `encerrada`; o efeito do candidato so
aparece no contrafactual exploratorio (17 de 37), que nao sustenta o estado. **Rigor alcancado:
R1** sobre o acervo do dia (o ramo novo nao foi exercitado por dado real pre-registrado), R2 para
o comportamento do codigo (teste com controle de discriminacao e conferencia propria do carimbo).
Nao instala nada no vivo e nao promove claim. `OP-855` continua aberta: o candidato contorna o
braco `.log.md` no consumidor (le so a `## Decisão`), mas o modulo de T-191 continua lendo o log
por padrao.

## 7. Transferencia — a estrutura abstrata deste resultado se aplica a outra frente?

**Sim, como hipotese.** Estrutura: um relatorio filtrado por marca de origem pode ter populacao
vazia no dia da medicao, e entao a medicao pre-registrada "quantos mudam" e vacua; o contrafactual
que remove o filtro e o que exercita a mudanca. Frente candidata: os outros consumidores do
vinculo (`oportunidade-em-tarefa-sem-desfecho.js`, congelado por decisao) — custo: uma medicao
somente-leitura igual a da secao 3; risco de falsa analogia: aquele leitor tem outra populacao
(todas as OPs, sem filtro de marca).

## 7.5 Digests (sha256, LF; conferir com `sha256sum` apos `CRLF -> LF`)

Nota: o teste novo foi reestruturado (`registrar()`, `module.exports`, guarda `require.main`) depois da primeira corrida, por exigencia do portao `CODIGO_SEM_INTERFACE`; a corrida do candidato e o controle foram repetidos com ele e deram os mesmos numeros (392/381/3, diff vazio; controle pass 0 fail 1), registrados no fim de `npm-test-copia.txt`.

| arquivo | sha256 (LF) |
|---|---|
| `codigo/retrospectiva.js` | `e58a851cd58a737016ad6327c41937ac24492c821fc4a1d09fb1c998ca72a53c` |
| `codigo/retrospectiva-vinculo.test.js` | `8a763d345d861c309816604c9acf2a82351efab7b94e56b9eef079b22d238813` |
| `codigo/medir-t221.js` | `6cd5e4f95238781e450fe21728448daa4ae6eca223f65b0582b50f0fecea4d95` |
| `codigo/explorar-t221.js` | `404b9326062d392971531c55700fd16723116e1d18398d0b78880ad1ba72d777` |
| `tabelas/medicao-t221.json` | `73890c6dd89577e22943ed1b228c5f08594208430d6cf09877962d0d84913451` |
| `tabelas/exploracao-t221.json` | `23b48a5637c4f4350ccb4e431f0c16b3b7ec91436fac7d636242b91bd67a54cf` |
| `tabelas/npm-test-copia.txt` | `4e8b96cfed49b745affba42a5529c5a860d330a083624ea20da759340c416365` |

`resultado.md` nao se auto-digere.
