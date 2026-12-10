---
id: RES-T-277
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-277
ator: sub-orq1210-e
bundle_id: bundle:e39ef328-bea5-4ec9-ae9d-e21acc1d7fdf
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# RES-T-277 — Readquirir a claim vencida pelo mesmo ator (`reivindicada -> reivindicada`), sem tocar o TTL de 5 min

**Estado de execução: `passou`** — o critério de morte pré-registrado não disparou: nenhuma recusa da bateria falhou, o par `devolvida -> reivindicada -> (6 min) -> reivindicada -> executando` chegou a `executando`, e a suíte existente perdeu zero testes. Rigor pretendido: **R2** (medição reprodutível em harness com relógio falseado, mais teste automatizado no repositório). `passou` é estado de execução, não promove claim.

Rótulos: **[medição]** saiu de script versionado nesta outbox ou de comando citado; **[leitura]** veio de ler código do bundle sem rodar; **[juízo]** é meu.

## 1. Pré-registro (antes de construir ou medir B)

- `outbox/tabelas/pre-registro-b.txt`, sha256 (LF) `89f2010e0a65bac9d5f6c37275ae993ecc443c8cf15e5e83e8967701e6355be7`, calculado por `sha256sum` logo depois de escrito e **antes** de qualquer variante B existir. Define a opção B, as medidas M1–M5, a bateria 3.1–3.10 e a regra de decisão (implementar B se M3 = 100%, M4 sem linha removida em `exigirSeparacao`/`acquireLease`, M1 do retomador 10/10; B morre se 3.1–3.4 aceitarem, se P2/gap 6 falhar ou se a suíte perder teste).
- Rótulo declarado: B **não** torna o agente passivo bem-sucedido (só R1b faria, e R1b reprova o teste da linha 230); B torna a falha **recuperável pelo dono**. O M1 do passivo de B é igual ao de BASE por construção e não entra na decisão.

## 2. O que mudou — [leitura] + [medição]

`research/ferramentas/tarefas.js`, **19 linhas adicionadas, 0 removidas** (`git diff --stat research/ferramentas/tarefas.js`, base = arquivo vivo antes de B, sha256 `fdf950f91418b9cdf7d951cf5f73a1638e61eb6910e8ae7204550a7fc0e78d4a`; depois: `f11121308dda7b5e405172685612d45c4bf792482a4cce34dfc06318452c3f01`; sha256 de `sha256sum`, bytes do disco, que já são LF sob `.gitattributes`):

1. `NEXT.reivindicada.add("reivindicada")`.
2. Em `transitionTask`, antes do bloco `if (status === "reivindicada")`, um bloco só para `previous === "reivindicada"`: exige `--ator` (`ATOR_OBRIGATORIO`); recusa lease viva (`LEASE_BUSY`, o dono incluído); recusa lease ausente (`CLAIM_SEM_DONO`); recusa quem não é o ator do último evento `reivindicada` **e** o `owner` da lease (`SEPARACAO_VIOLADA`). Passando, o bloco seguinte, **inalterado**, faz `acquireLease(..., CLAIM_TTL_MS)` e `exigirSeparacao` roda adiante com o mesmo ator.

`CLAIM_TTL_MS` segue `5 * 60 * 1000`. Corpo de `exigirSeparacao` e a chamada `acquireLease(path.join(directory, "lease")` inalterados: `M4_contra_viva_pre_B` em `tabelas/comparacao_opcoes.json` dá `removidas_ou_alteradas_em_exigirSeparacao: 0` e `chamada_acquireLease_inalterada: true`. Código gerador da transformação: `outbox/codigo/variante_b_t277.js`, aplicada ao arquivo vivo por `aplicarB` (a mesma função que construiu a variante do harness).

`research/testes/operacao.test.js`: +3 testes (77 linhas) no fim do arquivo. `research/governanca/FLUXO.md` §4: um parágrafo descrevendo a aresta, com a entrada 33 em `FLUXO.log.md`, feita por `historico.js registrar`.

## 3. Comparação — [medição]

Comando: `node research/tarefas/T-277/outbox/codigo/comparar_opcoes_t277.js --saida <dir>`; saída em `tabelas/comparacao_opcoes.json` (sha256 `060bafc7074871f79846bec96e773d581fa32f5db44bc982b1f8a266f6f4ea8a`), Node v26.7.0. Mesmos 10 pares do harness de T-273 (caminho P1 `contexto_pronto -> …`, P2 `devolvida -> …` × intervalo {4, 6, 31, 61, 200} min); relógio falseado por `Date.now`. O harness é cópia byte a byte de `comparar_opcoes_t273.js` **depois editada** (parte que muda: `construir` aceita B, M1 com retomador, M2b, M3b, M4 de B contra o arquivo vivo).

| opção | M1 passivo (de 10) | M1 retomador (de 10) | M3 recusas | M4 linhas (contra a base de cada uma) | dono readquire / outro ator após vencer |
|---|---|---|---|---|---|
| BASE (605408ea) | 2 (P1 1, P2 1) | — | 8/8 | 0 | `INVALID_TRANSITION` / `INVALID_TRANSITION` |
| R2 (renovação) | 2 | 10 com renovação a cada 4 min | 11/11 | 9 | `CLAIM_LEASE_REQUIRED` / idem |
| A (T-273, já instalada) | 6 (P1 5, P2 1) | — | 14/14 | 19 | `INVALID_TRANSITION` / idem |
| **B** | 2 (P1 1, P2 1) | **10 (P1 5, P2 5)** | 8/8 + **M3b 23/23** | **19** (contra o arquivo vivo pré-B; contra 605408ea o total é 184, mas inclui o que outras tarefas e A mudaram desde então) | **`ACEITA` / `SEPARACAO_VIOLADA`** |

R1a e R1b não foram remedidos (declarado no pré-registro): valem as linhas de RES-T-273 §3.

**M3b (bateria 3.1–3.10 do pré-registro, em P1 e P2 quando aplicável): 23 de 23 recusas/aceites esperados.** Inclui: outro ator com lease vencida → `SEPARACAO_VIOLADA`; integrador que devolveu e crítico → `SEPARACAO_VIOLADA`; lease viva, do dono ou de outro, e renovação com token vivo → `LEASE_BUSY`; duas chamadas simultâneas do dono → exatamente uma aceita; sem `--ator` → `ATOR_OBRIGATORIO`; lease liberada → recusa; token antigo em `executando` depois da readquirida → `CLAIM_LEASE_REQUIRED`, token novo → aceita; janela readquirida = 5 min; `executando -> reivindicada` → `INVALID_TRANSITION`.

**Anomalia de instrumento, corrigida antes da conclusão.** A primeira execução do harness deu M3b 21/23: o caso 3.8c (janela da readquirida) leu 240 min. Causa: a leitura da lease estava **depois** de `executando`, que renova para 4 h (`EXECUCAO_CLAIM_TTL_MS`). Era erro de ordem no instrumento, não do código; movi a leitura para antes e reexecutei (23/23). A diferença não toca nenhum critério de morte.

**Prevalência descritiva (fora da decisão):** `descritivo_prevalencia` no JSON: 330 tarefas lidas, 412 entradas em `reivindicada`, 402 seguidas de `executando` (108 delas depois de 300 s), 10 seguidas de outro estado.

## 4. Aplicação da regra pré-registrada — [juízo]

E0 de B: M3 = 8/8 e M3b = 23/23 (100%); M4 sem linha removida/alterada em `exigirSeparacao` nem em `acquireLease`; M1 retomador = 10/10 (P2 com gap 6: `chega`). Implementada.

## 5. Suíte — [medição]

`node --test research/testes/operacao.test.js`: **204 pass, 0 fail** (os 3 testes novos de T-277 entre eles). Contagem de testes antes: `git show HEAD:research/testes/operacao.test.js | grep -c "^test("` = **201** (o "198" do critério de morte está desatualizado; o critério vale como "perder qualquer teste", e 201 → 204 não perdeu nenhum). `node research/ferramentas/catraca-normativa.js conferir`: **PASSOU, 35 âncoras de nível 3 intactas em 4 arquivos**.

## 6. Critério de morte da tarefa — [medição]

- ator diferente do dono readquirir a claim vencida: não (`3.1`, `3.2`, M2b `outro_ator_apos_vencimento = SEPARACAO_VIOLADA`; testes automatizados novos);
- lease viva readquirida: não (`3.3`, `3.4`, `3.9`; teste novo);
- `devolvida -> reivindicada -> executando` com 6 min deixar de chegar a `executando`: chega, via readquirida (P2/6 do harness; primeiro teste novo, que antes confirma `CLAIM_LEASE_REQUIRED` como controle);
- suíte perder teste: não (201 → 204, 0 falhas).

Critério **não** disparou.

## 7. Limites declarados — o que B não faz

1. **Não ajuda o agente passivo.** Quem chama `executando` uma só vez, depois de 5 min, continua levando `CLAIM_LEASE_REQUIRED`; só o agente que, ao ver esse erro, readquire e tenta de novo chega (M1 passivo de B = 2/10 = o de BASE). A aresta A (T-273) segue sendo a que ajuda o passivo em P1 (5/5).
2. **Sem teto para o dono.** M2b: o dono readquire 60 vezes seguidas de 6 min sem entrar em `executando` (`readquisicoes_encadeadas_do_dono_em_60_tentativas = 60`). Cada retomada exige ato dele; não é exclusão contínua, e depois de vencer nenhum outro ator entra (`SEPARACAO_VIOLADA`; em BASE a claim vencida também não é retomável por ninguém: `INVALID_TRANSITION`). Isso é o custo de B e não foi tratado aqui; a detecção de claim sem progresso do degrau 6 do despertar (`FLUXO.md` §3) segue sendo a rede. Um teto de readquisições seria tarefa própria.
3. **Identidade do dono é o `--ator` declarado**, como em toda a máquina de estados; não é autenticação.
4. O `M4` de B contra `605408ea` (184) não mede B; vale o de 19 contra o arquivo vivo pré-B.
5. Não promovi claim e não escrevi em `legacy/`, `T-325` nem `T-328`.

## 8. Fora do escopo do bundle que toquei

O papel manda ler só o bundle na etapa 1. Para instalar a mudança editei o arquivo vivo (`tarefas.js`, `operacao.test.js`, `FLUXO.md`) como a tarefa autoriza; o harness lê `research/ferramentas` e `lib` do disco e `git show 605408ea:research/ferramentas/tarefas.js`, como o de T-273 (que o bundle congela, `comparar_opcoes_t273.js`).

## 9. Pergunta de transferência

**Sim.** Estrutura abstrata: "porta cuja chave expira por tempo, com chave que só o dono pode recriar, em vez de alongar o tempo". Frentes candidatas: `montando_contexto -> montando_contexto` (já existe, OP-523/OP-524, com TTL de 4 h e dono não conferido) e a lease de veredito de 1 h; o custo de testar é uma bateria de recusa por porta (algumas horas de teste); o risco de falsa analogia é que a lease de veredito protege separação de atores, não progresso, e ali exigir o dono pode reintroduzir o gargalo de OP-381.
