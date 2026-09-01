---
id: OP-559
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-131, revisao de merito (agente-2, 2026-09-01)
papel_alvo: revisor-critico
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# OP-559 — vigenciaDoParecer compara data LOCAL sem hora contra instante UTC do evento: a janela de dia inteiro de Z-026 fica curta pelo offset do fuso, e 5 dos 15 pareceres hoje marcados ANTERIOR foram provadamente escritos DEPOIS da entrega — T-131 e um deles, e por isso esta ordem de revisor-critico foi servida sobre uma entrega byte a byte identica a que RC-T-131-r2 ja julgou

## Oportunidade

`vigenciaDoParecer` (`research/ferramentas/despertar.js`:849–856) compara uma **data de
calendario local** — o `criado_em`/`atualizado_em` do parecer, sem hora e sem offset — contra
um **instante UTC** — o `ocorrido_em` do evento de entrada em `resultado_entregue` — usando
aritmetica de meia-noite UTC. Como o repositorio e escrito em `-03:00`, a data local `D` cobre
instantes UTC ate `D+1T02:59:59Z`; a janela `data + 24h - 1` de `Z-026` termina em
`DT23:59:59.999Z` e fica **curta pelo offset**. Todo parecer escrito entre 21:00 e 24:00 local
sobre uma entrega feita na mesma noite e classificado `ANTERIOR a esta entrega`.

## Por que vale

**Medido no acervo em 2026-09-01**, com `git log --format=%aI -1` como verdade independente do
instante em que cada parecer foi escrito:

```
pareceres abertos com evento de entrega: 71
  destes, data SEM hora: 71
  destes, marcados ANTERIOR pela guarda: 15
  destes, com commit real POSTERIOR a entrega (falso ANTERIOR): 5
    T-047 | fm: 2026-08-19 | commit: 2026-08-19T22:40:07-03:00 | entrega: 2026-08-20T01:10:22.820Z
    T-054 | fm: 2026-08-17 | commit: 2026-08-17T23:09:39-03:00 | entrega: 2026-08-18T01:33:20.958Z
    T-073 | fm: 2026-08-19 | commit: 2026-08-19T23:59:05-03:00 | entrega: 2026-08-20T02:38:10.295Z
    T-106 | fm: 2026-08-24 | commit: 2026-08-24T23:18:59-03:00 | entrega: 2026-08-25T01:40:09.105Z
    T-131 | fm: 2026-08-31 | commit: 2026-08-31T23:40:50-03:00 | entrega: 2026-09-01T02:17:18.512Z
```

Os cinco tem a mesma assinatura: commit entre 22:40 e 23:59 **local**, entrega no mesmo serao
mas ja com data UTC do dia seguinte. Nenhum outro padrao os une.

**O custo nao e teorico — e esta rodada.** O despertar de `agente-2` em 2026-09-01T17:27Z
serviu `revisor-critico` para `T-131` com o `porque` *"a entrega em 'resultado_entregue' e
posterior ao parecer, entao o merito dela ainda nao foi julgado"*. Mas `RC-T-131-r2` **julgou
exatamente esta entrega**: cita os digests `0b7a58ec…`/`b6e8dd6d…` do `index.md`, o
`tests 247 / pass 245` e o `numstat 44 0`, todos privativos da reentrega do commit `7622a8fb`
(2026-08-31 23:17:39 -0300), e `git diff 7622a8fb -- research/tarefas/T-131/outbox/resultado.md`
e **vazio**. A ordem mandou revisar de novo, byte a byte, o que ja tinha parecer vigente.

Isto e o defeito que `OP-244` nomeou, sobrevivendo ao proprio conserto com o sinal invertido:
`OP-244` media a guarda deixando passar parecer velho; `Z-026` a apertou; o residuo agora manda
**refazer revisao ja feita**, que e o custo que `despertar.js`:818–822 declara querer evitar.

**Direcao do erro.** `Z-026` escolheu ser conservador *"prefere 'nao refaca a revisao' a mandar
refazer revisao ja feita"*. Nos 5 casos medidos o resultado e o oposto do escolhido.

## Custo estimado

**Baixo, e ha duas correcoes de tamanho diferente.**

*Paliativo (uma linha):* alargar a janela pelo offset local. Medido nos 15 casos, com o commit
real como verdade:

```
janela 24h+0h (hoje): 0/15 vigentes | concorda com o commit real em 10, discorda em 5
janela 24h+3h:        6/15 vigentes | concorda em 14, discorda em  1
janela 24h+6h:        6/15 vigentes | concorda em 14, discorda em  1
janela 24h+12h:       7/15 vigentes | concorda em 13, discorda em  2
```

O residuo de 1 e irredutivel por esta via e diz por que o paliativo nao basta: `T-131` tem
**dois** pareceres com a mesma data `2026-08-31`, um escrito 22:38Z (antes da entrega) e outro
02:40Z do dia seguinte (depois). Um campo com granularidade de dia nao os separa, e alargar a
janela promove os dois.

*Conserto (o que resolve):* fazer `research/ferramentas/revisao-critica.js criar` gravar
carimbo completo com offset (`2026-08-31T23:40:50-03:00`) em vez de data. A comparacao passa a
ser instante contra instante e o ramo `semHora` vira compatibilidade com o acervo antigo, nao
regra.

## Critério de morte

**Falha se**, apos o conserto, qualquer uma:

1. o mesmo levantamento sobre `research/revisoes/` ainda devolver parecer marcado `ANTERIOR`
   cujo `git log --format=%aI -1` seja posterior ao evento de entrada em `resultado_entregue`
   do alvo — a classe medida aqui nao foi fechada;
2. algum dos 10 casos hoje corretamente `ANTERIOR` (`T-045`, `T-046`, `T-064`, `T-066`,
   `T-068`, `T-093`, `T-095`, `T-120`×2, `T-131` o de 22:38Z) passar a ser servido como
   vigente — o conserto comprou o falso negativo que `OP-244` existia para impedir;
3. `npm test` ou `npm run research:preflight` regredirem.

**Nao falha** por o acervo antigo continuar com data sem hora: o ramo de compatibilidade e
esperado, e a medicao 1 usa o commit, nao o campo.

## Busca de duplicata

- `grep -rl 'vigenciaDoParecer\|anterior_a_esta_entrega\|Z-026' research/oportunidades/` →
  `OP-244` e `OP-551`. `OP-244` (`estado: encerrada`) e a **origem** da guarda e mede o sinal
  oposto (parecer pre-reescopo servido como vigente); `OP-551` e digest de historico fora do
  protocolo, sem relacao;
- `grep -ril 'fuso\|timezone\|meia-noite UTC' research/oportunidades/` → so `OP-244`;
- `research/zeladoria/.ledger.jsonl`:49–50 → `Z-026`, `resolvida` por `agente-1` em
  2026-09-01T03:09:52Z, com a medicao *"antes do conserto 73 de 76; depois restam 14"*. Hoje sao
  15 (uma entrega nova desde entao), e **5 delas sao falsas** — numero que `Z-026` nao mediu,
  porque conferiu a contagem e nao a verdade de cada caso.

Nenhuma cobre o offset de fuso. Registro como residuo do conserto `Z-026`, nao como duplicata.

## Decisão

**encerrada em 2026-09-01.** Consertado dos dois lados:

1. `research/ferramentas/revisao-critica.js` `criar`/`encerrar` agora gravam `criado_em`/
   `atualizado_em` com `agoraLocal()` (carimbo completo com offset, ex.
   `2026-08-31T23:40:50-03:00`) em vez de `dataLocal()` (só a data civil). Todo parecer novo
   cai direto no ramo instante-contra-instante de `vigenciaDoParecer`.
2. `research/ferramentas/despertar.js` (`vigenciaDoParecer`): para o acervo anterior a este
   conserto — data sem hora —, em vez de alargar a janela por offset (o paliativo que o
   `Critério de morte` já mostrava insuficiente para o caso de dois pareceres no mesmo dia
   civil), a leitura agora usa `git log -1 --format=%aI -- <arquivo>` do próprio parecer como
   instante real, cacheado por processo. Sem git ou fora de um repositório (fixtures de
   teste em tmpdir), cai na janela conservadora de dia inteiro — o comportamento de hoje —,
   preservando os testes existentes.

**Medido depois do conserto**, reproduzindo os mesmos 5+10 casos do `Por que vale` com
`selecionar`/`pareceresDe`/`readEvents` reais:

```
falsos ANTERIOR (T-047, T-054, T-073, T-106, RC-T-131-r2): todos viram vigente=true
corretamente ANTERIOR (T-045, T-046, T-064, T-066, T-068, T-093, T-095, T-120, T-120-r2,
  RC-T-131 22:38Z): todos continuam vigente=false
```

Os dois ramos do critério de morte (1: nenhum falso ANTERIOR remanescente; 2: nenhum dos 10
corretamente-ANTERIOR virou vigente) passaram. `node test/run.js`: 263 passando, 0 falhando
numa segunda rodada (a primeira rodada teve 2 falhas por `EPERM` no `renameSync` de
`lease.js` — o defeito medido e registrado em `OP-561`, não regressão deste conserto; a
suite não toca em `vigenciaDoParecer`/`revisao-critica.js` de forma que dependa de git, e as
duas falhas desaparecem em rerun isolado do ambiente).

Histórico registrado no cabeçalho de código de ambos os arquivos (`atualizado_em`); o
`historico.js registrar` da ferramenta não se aplica a `.js` (exige alvo `.md`).
