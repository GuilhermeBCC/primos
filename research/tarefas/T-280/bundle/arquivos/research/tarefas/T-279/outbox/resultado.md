---
id: RES-T-279
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-279
ator: cientifico-T279-s1
bundle_id: bundle:ca0be732-9e44-4b53-a7a5-6d2d35109371
criado_em: 2026-10-29
atualizado_em: 2026-10-29
---

# RES-T-279 — Horas em `bloqueada` das R05 de T-278 e X/G de T-274 na população de parecer bloqueante

**Estado de execução: `passou`** (nenhum dos quatro gatilhos de morte disparou; `passou` significa só isso: não prova que a aresta `em_revisao -> devolvida` valha, nem que o custo seja evitável). **Rigor: R1** (contagem de eventos sob definição congelada, um instrumento, sem modelo nulo). A tarefa só mede; nada foi consertado e `tarefas.js`, `FLUXO.md`, papéis e as outboxes de T-274/T-278 não foram tocados. Autor intelectual da pergunta: Guilherme Farias Lima.

**Base citada (E1), todas no bundle:** `RES-T-278`, `RC-T-278` (achado 1: `RES-T-278` omitiu a rejeição de T-274), `RES-T-274` §2, `RC-T-274`, `entradas_t278.tsv`, `medir_aresta_t274.js`.

## 1. Pré-registro e snapshot

`outbox/tabelas/pre-registro.txt`, sha256 (LF) `b816739f0cf6c74b83ae1049058d4e6260e952186d4efa270d0e449d0bdf7c74`, hasheado `2026-10-29T16:13:28Z` (`date -u`), **antes** de existir o script e de qualquer hora ou X/G da população bloqueante. Limiares M1–M4 são os do contrato da tarefa (escolha do planejador), não ajustados. A população de X/G é a que o pré-registro fixou: **todo** evento `em_revisao -> bloqueada` (46), sem filtros de `repasse`/`crit_fechou_sem_bloq`, que são colunas de devolução de T-272; a variante restrita às R05 vai como descritiva.

Snapshot: commit `430d39ebf2efe25b53116d08d2652536352f1f04` (`git rev-parse HEAD` no congelamento), extraído por `git archive` para diretório temporário fora do repositório (apagado ao fim); nada lido do disco vivo. O script recusa gravar fora de `research/tarefas/T-279/outbox/` (`gravar()` aborta com exit 2) e **não** executou `classificar_bloqueios_t278.js` (OP-961).

Errata de execução (defeito de implementação, antes de qualquer saída válida): a primeira execução abortou com exit 2 porque `tar -C <caminho C:\...>` leu `C:` como máquina remota (`tar: ... Cannot open`); troquei por `cwd` no `spawnSync`. Sha256 do script antes do conserto: `f4013ac1298b7670cd3da1149d1cf11ea1818a5dc5f5ac2149baa899ed23c833`; o da execução que valeu está em §6. Segunda errata: a transição para `resultado_entregue` foi recusada (`CODIGO_SEM_INTERFACE`) porque o script não exportava interface; acrescentei só `if (require.main === module) main(); module.exports = { main };`, sha `8ae34118fc64cb8e9344b6659978796add73d4ec4943c8efce3352ca9087c4b6` → `3352955c…8525`, e **reexecutei**: `medida_t279.json` e `horas_r05.tsv` têm os mesmos sha256 de antes e a saída do console é idêntica (`diff` sem diferença). A definição e os limiares não mudaram.

## 2. Denominador (`medir_t279.js` → `tabelas/medida_t279.json`, motor `node v26.7.0`)

| quantidade | valor |
|---|--:|
| diretórios `T-*` no snapshot | 279 |
| eventos `.md` lidos (todos os tipos) | 3792 |
| eventos ilegíveis | 0 |
| eventos `tarefa.transicao` | 3499 |
| transições com `estado_destino: bloqueada` | 138 |
| transições `em_revisao -> bloqueada` (população E-B de X/G) | 46 |

## 3. Controles positivos (M4)

| controle | esperado | obtido | confere |
|---|---|---|---|
| R05 de T-278: contagem pela mesma codificação (`codificacao_causas.json`, sha256 `3056319a…188d`, conferido pelo script) | 42 | 42 reclassificadas, 42 da lista de `entradas_t278.tsv` reencontradas, 0 ausentes, 0 excedentes | sim |
| T-274, mesma função de X/G sobre a lista E de T-272 (E, G1, G, X, X/G) | 42, 30, 29, 23, 0.793 | 42, 30, 29, 23, 0.793 | sim |
| T-274: conjuntos (tarefa, seq) de G e de X contra `medir_aresta_t274.json` do snapshot | iguais | iguais | sim |

Nenhuma diferença a explicar por evento posterior ao snapshot: a diferença é nula. (Na corrida de T-274 havia 106 devoluções no disco; aqui a comparação é sobre a lista E fixa, então esse número não entra.)

## 4. Horas em `bloqueada` das R05 (M1, M2) — quantidade: horas de relógio UTC, entrada → primeiro `estado_anterior: bloqueada` seguinte da mesma tarefa

| quantidade | valor |
|---|--:|
| entradas R05 (42 de T-278), tarefas distintas | 42, 37 |
| com saída observada no snapshot | **40** |
| sem saída no snapshot (fora da mediana) | 2 |
| **mediana** | **114,646 h** |
| Q1 / Q3 (interpolação linear) | 9,504 h / 490,845 h |
| mínimo / máximo | 0,010 h / 910,007 h |
| saída para `contexto_pendente` / `cancelada` | 36 / 4 |
| horas negativas | 0 |

Conferência independente da mediana: `awk` sobre a coluna 9 de `horas_r05.tsv` dá 114.646 (40 valores). Por `awk` sobre o mesmo tsv: 9 de 40 saem em <= 4 h, 15 em <= 24 h e 17 em >= 168 h. A distribuição é **muito assimétrica**: a mediana (114,6 h) é uma ordem de grandeza acima de Q1 (9,5 h). Por era (número da tarefa, `awk`): 16 de T<100, 20 de 100-199, 4 de T>=200 entre as 40 com saída. A população R05 do snapshot coincide com a de 42 (0 excedentes), logo `horas_R05_snapshot` = `horas_R05_42`.

**M1:** mediana 114,6 h >= 4 h: não disparou. **M2:** 40 >= 20: não disparou. Referência de `RES-T-272` item 4 (33,9 h, **por tarefa** em `bloqueada`, outra quantidade: mediana por tarefa sobre as entradas de todas as causas): não é comparável termo a termo com 114,6 h por entrada R05; registro ambos sem tratá-los como a mesma medida [relato: valor 33,9 do contrato da tarefa, não regenerado aqui].

## 5. X/G na população de parecer bloqueante, e comparação com T-274 (M3)

Mesma função, mesma definição (`medir_aresta_t274.js`: G1 = parecer citado no motivo, ator = quem abriu o último `em_revisao` antes do evento, corpo escrito, não retirado; G = G1 + corpo contendo "menor conserto"; X = G em que o mesmo ator abre o `em_revisao` seguinte), trocando só severidade (`bloqueante`, em vez de `maior|menor`) e evento (`em_revisao -> bloqueada`, em vez de devoluções da lista E).

| grandeza | T-274 (devoluções, `maior|menor`) | T-279 (`em_revisao -> bloqueada`, `bloqueante`) |
|---|--:|--:|
| população de eventos | E = 42 | E-B = 46 |
| G1 | 30 | 26 |
| G | 29 | 26 |
| X | 23 | 10 |
| **X/G** | **0.793** | **0.385 (extremo inferior; intervalo [0,385; 0,654])** |
| G sem próximo `em_revisao` no histórico | 0 | 7 |

**M3:** G = 26 >= 18 (R0 de T-274): X/G é estimável e se compara; não disparou. Descritivas (fora de qualquer critério): G1 = G = 26, ou seja, a exigência textual "menor conserto" **não excluiu nenhum** parecer bloqueante (em T-274 excluía 1 de 30); restrita às 40 entradas R05 em `em_revisao`, G1 = G = 26 e X = 10, iguais à população inteira, logo as 6 `em_revisao -> bloqueada` fora de R05 não contribuem com G.

**Como se compara (corrigido na reentrega).** O X/G da população bloqueante **não é um número**, é um intervalo, porque 7 dos 26 casos de G não têm retorno a `em_revisao` e o tratamento deles decide o valor (`intervalo_xg_t279.js` → `tabelas/intervalo_xg_t279.json`): **[0,385; 0,654]**. Extremo inferior: os 7 contam como não-X (10/26 = 0,385, o valor da tabela acima). Extremo superior (pior caso): os 7 contam como X (17/26 = 0,654). Excluindo os 7 do denominador, 10/19 = 0,526. O intervalo **atravessa o limiar 0,5** de T-274 (escolha daquela tarefa), e 0,793 de T-274 fica acima de todo ele; mas, como o intervalo cruza 0,5, **a comparação com 0,793 não decide a aresta**, e esta tarefa não conclui que o custo de ator seja menor na população bloqueante. T-274 permanece como foi decidida. Os 7 sem retorno terminaram assim no snapshot (`git show 430d39eb:research/tarefas/T-NNN/tarefa.md`, campo `estado_operacional`, via o script): **5 `cancelada` e 2 `bloqueada`**; cinco bloqueios de crítico que encerraram a tarefa são desfecho pior que "o crítico volta" e não podem ser lidos como simples não-X.

- O denominador de G tem os 7 casos sem próximo `em_revisao` tratados acima; a explicação rival (censura no denominador, que rebaixa X/G sem custo de ator menor) **não foi excluída**.
- Quem bloqueou: em 12 dos 26 casos G o próprio crítico que abriu o `em_revisao` foi o autor do bloqueio (`critico_abriu == devolvedor` no campo `casos_bloqueante` de `medida_t279.json`; contagem por `intervalo_xg_t279.js`, campo `critico_abriu_igual_devolvedor_em_G`: 12; versionado). Em T-274 o devolvedor é o integrador. Nesses 12, "o mesmo crítico voltar" mede o crítico revendo o próprio bloqueio, não o mesmo custo de ator de T-274: a comparação 0,385 × 0,793 é de **mesma fórmula, quantidades de natureza diferente**, não só de população, e não é comparável em magnitude.
- X mede "o mesmo crítico voltou", não atraso nem falta de ator, mesma limitação declarada por T-274 (§6).

## 6. Critério de morte e reprodução

| gatilho | resultado |
|---|---|
| M1 mediana < 4 h | **não** (114,646 h) |
| M2 < 20 com saída | **não** (40) |
| M3 G < 18 | **não** (26) |
| M4 controle falhou | **não** (ambos conferem) |

Nenhum disparou; a tarefa não falha. Braço(s) disparado(s): nenhum.

```
node research/tarefas/T-279/outbox/codigo/medir_t279.js --commit 430d39ebf2efe25b53116d08d2652536352f1f04 --prereg-sha256 b816739f0cf6c74b83ae1049058d4e6260e952186d4efa270d0e449d0bdf7c74
```

Duração observada: cerca de 3 min de parede (`pareceresEm` varre `research/` a cada tarefa; ver `propostas.md`). Windows 11, Node local, sem benchmark de tempo.

| artefato | sha256 (LF) |
|---|---|
| `outbox/codigo/medir_t279.js` | `3352955cd74f7dd315cff1baf1c7d814e1e6d0b0582c16d0728f990f946f8525` |
| `outbox/tabelas/pre-registro.txt` | `b816739f0cf6c74b83ae1049058d4e6260e952186d4efa270d0e449d0bdf7c74` |
| `outbox/tabelas/medida_t279.json` | `23e8f86302598a8c4d42fa22f3c820396de0a90054f42e2c9b49e5e2393587ea` |
| `outbox/codigo/intervalo_xg_t279.js` (reentrega; lê `medida_t279.json` sem regravá-lo) | `f7413d6a44f0f332d6092aaa01d5a4ba824ef7943473698163a4aa69f3fb089d` |
| `outbox/tabelas/intervalo_xg_t279.json` | `640f508264bf4a80c37927bbaa39287437bc6eea02473fae7dac51261fd05dde` |
| `outbox/tabelas/horas_r05.tsv` | `fdd86e23fe6d875d51044c99ec64fd2eee55645f94806b2374dcc020cfabaf8d` |
| `research/ferramentas/tarefas.js` (usada via `readEvents`) | `b684a22780540d1c677dca1f2126fb9ec76d344344e227f795e590633b2bfee2` |
| `research/ferramentas/revisao-critica.js` (usada via `pareceresEm`) | `37e8be1dd6eb89f63edaf84d9c9093d11444979220e8511776d022c6a44f28f5` |

## 7. O que não foi medido, e o limite do que se afirma

- **Custo de ator ou de atraso:** horas de relógio em `bloqueada` incluem espera por decisão do dono, congelamento de pesquisa (R01) e outras esperas não classificadas aqui; não separam "espera que a aresta A atacaria" de espera inevitável. A mediana de 114,6 h é custo de relógio, **não** custo evitável.
- **Saída:** 36 de 40 saem para `contexto_pendente` e 4 para `cancelada`; não medi quanto tempo a tarefa gasta depois, nem se o ciclo é pior que o caminho por devolução.
- **Causa real:** a classificação R05 é por regex sobre o `motivo` (herdada de T-278, incluindo os dois casos de recusa de conformidade que `RES-T-278` §4 já nomeia como não-parecer: T-040#24 e T-077#63); não conferi cada motivo contra o parecer.
- **X/G** vale para a população `em_revisao -> bloqueada` com parecer citado no motivo, ator igual ao que abriu a revisão, e "menor conserto" no corpo; não cobre os 42 − 26 casos R05 sem parecer elegível.
- **Distribuição e limiar de M1:** as horas são bimodais (Q1 9,504 h, Q3 490,845 h; 9 de 40 abaixo de 4 h por `awk`) e são espera de relógio. O limiar de 4 h é fraco para a pergunta de custo evitável: a mediana 114,646 h é 28,66 vezes o limiar (`intervalo_xg_t279.json`, campo `razao_ao_limiar_4h`) e qualquer espera de relógio acima de meio dia o aprova, inclusive a do dono. "Não disparou" lê-se apenas como "relógio medido", não como custo evitável comprovado.
- **Era:** usei o número da tarefa; 36 das 40 saídas são de T<200, então o resultado descreve sobretudo o regime antigo (só 4 das 40 saídas são de T>=200).
- **Pergunta de transferência.** A estrutura abstrata (comparar o custo de uma aresta candidata em duas populações pela mesma razão pré-registrada) se aplica a outra frente? **Sim**: às saídas `em_conformidade -> devolvida` fora da lista E de T-272 e às 2 entradas `em_conformidade -> bloqueada` de R05 (que esta tarefa mediu em horas mas não em X/G); custo de testar: reutilizar `medirXG` com outra lista (< 1 h); risco de falsa analogia: X exige que o mesmo ator volte, e isso depende de quem bloqueia, que difere entre populações (§5).
