---
id: RES-T-273
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-273
ator: cientifico-T273-s1
bundle_id: bundle:318c74d5-a61e-4ae8-91f1-c703ac544a60
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# RES-T-273 — Comparação pré-registrada entre TTL, renovação e a aresta `contexto_pronto -> executando`; implementação da aresta

**Estado de execução: `passou`** para o que é decidível hoje (comparação pré-registrada feita; aresta implementada e testada; catraca e suites verdes). **Duas cláusulas do critério de morte da tarefa ficam `PENDENTES`, não decididas:** a contagem empírica sobre as 20 primeiras tarefas pela aresta e a ausência de `reivindicada -> executando` > 5 min nelas (hoje há 0 tarefas pela rota direta; §6). `passou` é estado de execução, não promoção de claim.

Rótulos: **[medição]** saiu de script versionado nesta outbox; **[leitura]** veio de ler código do bundle, sem rodar; **[juízo]** é meu.

**Declaração OP-947.** O bundle incluiu `research/revisoes/RC-T-272-t-272-veredito-b-e-ganho-de-a-medidos-em-transicoes-em-rodad.md`, `research/tarefas/T-272/outbox/resultado.md` e `research/tarefas/T-272/outbox/propostas.md` (manifesto de montagem, linhas `RC-T-272`, `RES-T-272`, `PROP-T-272`), como a ordem da tarefa pedia; a pré-condição (comparar com o rival) veio dali.

## 1. Pré-registro (antes de comparar)

- `outbox/tabelas/pre-registro-escolha.txt`, sha256 (arquivo no estado em que foi hasheado, LF) `59337c0920986ca8a5644148d816093a8cec47cc1f8307099a7a6a3ba0ec44b7`, hasheado às `2026-10-27T21:42:58Z` (`date -u`), **antes** de existir qualquer variante ou medição. Comando de conferência: `sha256sum research/tarefas/T-273/outbox/tabelas/pre-registro-escolha.txt`.
- Opções: BASE; R1a (`CLAIM_TTL_MS` = 30 min); R1b (`CLAIM_TTL_MS` = 4 h); R2 (aresta `reivindicada -> reivindicada` de renovação); A (a aresta da tarefa). Medidas M1 (cobertura de dois caminhos × cinco intervalos), M2 (teto de exclusão sem progresso), M3 (bateria de recusas), M4 (diff), M5 (suite). Regra: eliminatórias E0, depois "elimina o defeito" (E1), senão maior cobertura (E2).
- **Escolhas minhas, declaradas no pré-registro e não ajustadas depois**: os intervalos {4, 6, 31, 61, 200} min; agente "passivo" (não age no intervalo; é o regime de OP-937 e T-262#6) como o que decide, o "renovador ideal" só reportado; o teto de 4 h como limite de M2.
- **Desvio que não é do pré-registro, declarado:** o código esperado do caso "lease viva de outro dono" estava escrito `LEASE_BUSY` no harness; a recusa real vem como `LOCK_BUSY` (de `lease.js`); `LEASE_BUSY` só vem em `--conferir`. Corrigi o esperado para aceitar os dois (a recusa era a mesma nas cinco opções), e o caso da aresta sem `--ator` (recusava com `SEPARACAO_VIOLADA` em vez de `ATOR_OBRIGATORIO` porque o protótipo derivava o ator do dono da lease) foi consertado na implementação final, não no esperado.

## 2. Comparação — [medição]

Gerador: `node research/tarefas/T-273/outbox/codigo/comparar_opcoes_t273.js --saida research/tarefas/T-273/outbox/tabelas` (motor `node v26.7.0`, saída `tabelas/comparacao_opcoes.json`, instante `2026-10-27T21:57:54Z`; a base é `git show 605408ea:research/ferramentas/tarefas.js`, sha256 `93219dbbaf8f552d5422fb5156b0b1931ebc1d40b04bebcc11d5e7e06758cec7`; relógio falseado por `Date.now`; cada variante é uma cópia em diretório temporário, nada tocou o repositório).

| opção | M1 P1 (contexto_pronto…executando) | M1 P2 (devolvida…executando) | M2 teto de exclusão sem progresso (min) | M3 recusas corretas/aplicáveis | M4 linhas +/- em `tarefas.js` | custo esperado (min por reivindicação) |
|---|---|---|---|---|---|---|
| BASE | 1/5 | 1/5 | 5 | 8/8 | 0 | 0 |
| R1a | 2/5 | 2/5 | 30 | 8/8 | 2 | 0.627 |
| R1b | 5/5 | 5/5 | 240 | 8/8 | 2 | 5.89 |
| R2 | 1/5 (renovador ideal: 5/5, 5/5) | 1/5 | infinito (60 renovações encadeadas sem limite) | 11/11 | 9 | infinito |
| A (protótipo) | 5/5 | 1/5 | 5 | 14/14 | 19 | 0 |

"Chega" = o agente passivo alcança `executando` no intervalo; o único par que passa em BASE é o de 4 min. Custo esperado = `sem_progresso/entradas_em_reivindicada × (M2 − 5 min)`, com `sem_progresso` = 10 e `entradas_em_reivindicada` = 399 (`descritivo_prevalencia` no mesmo JSON: transições para `reivindicada` cujo evento seguinte não é `executando`; 276 tarefas lidas; o denominador de eventos de transição, 3454, está em `medir_aresta_t273.json`). É descritivo, fora da regra.

Outros números do mesmo JSON, para a dimensão do defeito: das 399 entradas em `reivindicada`, 389 foram seguidas de `executando` (282 em até 300 s, 107 depois de 300 s; mediana 28.368 s, p90 965.722 s). Por mês (script de apoio `gaps` do scratchpad não versionado — **[não-verificado]**: 2026-08 74 de 138 acima de 300 s, 2026-09 30 de 127, 2026-10 3 de 124).

## 3. Aplicação da regra pré-registrada — [juízo]

1. **E0.** R2 cai: teto infinito (a renovação encadeia sem limite e permite reter a tarefa sem entrar em `executando`). BASE/R1a/R1b/A passam M3; nenhuma remove linha de `exigirSeparacao`. **A, como protótipo, falhava a alínea "chamada `acquireLease` inalterada"** (o protótipo alterava a linha para escolher o TTL); a implementação final deixa essa linha intacta (§4), o que cumpre a alínea.
2. **E1 — "elimina o defeito" (M1 10/10): só R1b.** Pela regra, R1b vence por ser a única e a menor mudança (2 linhas).
3. **E4 — a suite precisa passar na vencedora.** Rodei `operacao.test.js` com R1b carregada sem tocar o disco: `T273_VARIANTE=R1b NODE_OPTIONS="--require C:/Users/guilh/projects/javascript/primos/research/tarefas/T-273/outbox/codigo/preload_variante_t273.js" node --test research/testes/operacao.test.js` → **198 testes, 197 passam, 1 falha**: `tarefa cria estrutura completa e percorre apenas o plano operacional exato`, `operacao.test.js:230`, mensagem `OP-426/OP-446: executar ganha janela propria, muito maior que os 5 minutos da reivindicacao`. A falha é um **desenho tombado em teste**: os 5 min da claim existem para detectar reivindicação que não começou (`DESPERTAR.md` §5, "A claim lease nasce com 5 minutos para detectar uma reivindicação que não começou"; OP-426/OP-446). R1b elimina essa propriedade, e consertar o teste para acomodá-la seria enfraquecer guarda por edição de teste. **R1b foi descartada por E4** e nunca foi aplicada ao arquivo vivo. Resolução: isto é o caso que a regra prevê.
4. **E2 — nenhuma sobrevivente elimina o defeito: vence a de maior M1.** A (6/10) > R1a (4/10) > BASE (2/10). **E3:** P1 da vencedora é 5/5, então implementa-se.

**Veredito sobre o rival (pré-condição de RC-T-272, achado 2):** elevar o TTL elimina o defeito nos dois caminhos com 2 linhas, mas falha na propriedade que o teste `operacao.test.js:230` fixa; renovar antes de `executando` não funciona para o agente que não age no intervalo (é o defeito observado) e abre retenção sem teto. A aresta vence **no critério pré-registrado, não por ser a mais barata** (R1b era mais barata), e **cobre só P1**.

## 4. Implementação — [medição]/[leitura]

`research/ferramentas/tarefas.js` (nível 3 de `catraca-normativa.js`), editado numa cópia em diretório temporário (`aplicar.js` com contagem exata de ocorrências por trecho, `node --check`, testes novos e suite carregados por `T273_FONTE` sem tocar o disco), e só então substituído por `mv` atômico. Diff contra `605408ea`: `git diff --no-index --numstat` = 35 linhas adicionadas, 4 removidas (3 linhas de `let claimLease`/`if (status === "executando")` que ganharam condição e a linha de `module.exports`, que ganhou `exigirSeparacao`); **0 linhas removidas dentro de `exigirSeparacao`; a chamada `acquireLease` de `reivindicada` está intacta**; as 2 âncoras de `catraca-normativa.js` em `tarefas.js` seguem presentes.

- `NEXT.contexto_pronto.add("executando")`: aresta acrescentada; `contexto_pronto -> reivindicada` e `devolvida -> reivindicada` ficam como estavam.
- `exigirSeparacao`, ramo `executando`: se `previous === "contexto_pronto"`, exige `atorDe(contexto_pronto) === ator` **e recusa signatário ausente** (mais estrito que o ramo `reivindicada`, que usa `montou && ...`); depois vale o `julgadoresDaEntrega` que já existia.
- `transitionTask`: `arestaDireta` exige `--ator` (`ATOR_OBRIGATORIO`), adquire a lease com `waitMs: 0` e `EXECUCAO_CLAIM_TTL_MS`, em `--conferir` só olha `leaseAtiva`; a renovação de 4 h do ramo antigo não corre para ela; o token vai em `claimLease.token`.
- `executoresDe` passa a incluir `atoresDe(eventos, "executando", "contexto_pronto")`: sem isso, quem entra por aqui não deixa evento em `reivindicada` e só seria lembrado como executor se entregasse (procuração de OP-435/OP-442). Achado meu durante a leitura, coberto por teste.
- CLI: `CLAIM_TOKEN=<token>` em linha própria no **stderr** (o stdout continua JSON; um `| grep` sobre o stdout não o descarta, que foi o modo de falha de OP-935). Só na aresta nova.
- `exigirSeparacao` foi exportado (aditivo) para o teste do caso "julgador".

Testes — `research/testes/aresta-contexto-pronto-executando.test.js` (12 testes; registrado em `test/run.js`): feliz (lease de `EXECUCAO_CLAIM_TTL_MS`, token serve para `resultado_entregue`, nenhum evento em `reivindicada`); rota longa igual; **caso 1** ator ≠ signatário (aresta e ramo `reivindicada` ambos `SEPARACAO_VIOLADA`, sem lease residual, signatário ainda entra depois); **1b** sem `--ator` e signatário ausente; **caso 2** julgador em 5 formas (abriu mérito, fechou mérito, devolveu, bloqueou pelo rito, bloqueou pelo mérito) recusado nas duas portas, com controle positivo; **caso 3** lease viva de outro dono (`LOCK_BUSY`, igual ao ramo `reivindicada`; `LEASE_BUSY` em `--conferir`; lease alheia intacta); **caso 4** três chamadas concorrentes, exatamente uma aceita e um evento; `--conferir` sem escrita; contexto_pronto parado 200 min e a aresta entra; `devolvida -> reivindicada -> executando` (dentro de 4 min entra; **a 6 min falha `CLAIM_LEASE_REQUIRED`**, fixando o limite); executor por procuração barrado de julgar; CLI (stderr com uma linha). Mutantes: removi `executoresDe` (1 teste falha), a checagem de signatário (3 falham), a lease (4 falham), a recusa do signatário ausente (1 falha); a base sem a mudança falha 10 de 12.

Execução: `node --test research/testes/aresta-contexto-pronto-executando.test.js research/testes/operacao.test.js research/testes/catraca-normativa.test.js` com a mudança no arquivo vivo → **231 testes, 231 passam, 0 falham** (12 + 198 + 21). `node research/ferramentas/catraca-normativa.js` → `[CATRACA] PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos`. `node test/run.js` com a candidata carregada por `T273_FONTE` (antes do `mv`): 481 testes, 472 passam, 8 pulados, **1 falha**: `T-242: a arvore real do repositorio passa nas tres guardas`, por `research/objetivos/OBJETIVOS.md: o bloco do dono mudou — sha256 6f93a651552fa09d… difere do pino ae711cce8a0674f0` (arquivo modificado na árvore por outro ator durante a sessão, `git status --short` listava `M research/objetivos/OBJETIVOS.md`; **não é meu, não toquei**). Depois, `node --test research/testes/guardas-superficie.test.js` → 25 passam, 0 falham: a diferença foi registrada por quem a fez (último commit do arquivo: `dda9d1da`), e deixei de propor tarefa sobre isso.

## 5. O que a aresta não faz — limites declarados

- **Não cobre `devolvida -> reivindicada -> executando`**: a lease de 5 min continua e o teste acima fixa a falha a 6 min. OP-935/OP-937 **não estão fechadas** para esse caminho (M1 P2 = 1/5 em A).
- O ganho de passos (RES-T-272 §4.B: 195 pares) é de transições de registro; o próprio RC-T-272 achado 1 mostra que em rodadas de agente o ganho é de 7 a 15 casos. Esta tarefa não reabre essa medida.
- A suite foi rodada inteira só com a candidata carregada (`T273_FONTE`) e depois só os três arquivos relevantes no arquivo vivo; não repeti `node test/run.js` completo depois do `mv` (o `mv` não mudou nenhum byte além do que a candidata continha: `cmp` entre `tarefas.js` base e a base de partida confirmou o ponto de partida).
- `DESPERTAR.md` §5 ainda só descreve a rota longa; não estava no bundle.

## 6. Critério de morte da tarefa — [medição]

1. **Quatro casos aceitos pela aresta quando o ramo `reivindicada` os recusa?** Não: casos 1 a 4 testados acima, com o ramo `reivindicada` como referência no mesmo teste. Esta cláusula **não dispara**.
2. **Contagem `contexto_pronto -> reivindicada` por tarefa nas 20 primeiras pela aresta (1 para 0) e `reivindicada -> executando` > 5 min?** `node research/tarefas/T-273/outbox/codigo/medir_aresta_t273.js` (denominador: 276 tarefas, 3454 eventos de transição; controle positivo: 242 tarefas da rota longa com 1 a 4 `contexto_pronto -> reivindicada` por tarefa) → `rota_direta.tarefas: 0`, `veredito: PENDENTE: 0 de 20`. **Não decidível hoje**; a tarefa fecha com `passou` na parte de implementação e deixa esta cláusula a um vigia reexecutável. Esta própria tarefa (T-273) entrou em `executando` pela rota longa, por não existir a aresta quando foi reivindicada.

## 7. Pergunta de transferência

A estrutura abstrata aplica-se a outra frente? **Sim, a decisões de plataforma com rival "mais barato" cuja barreira é um teste de intenção:** pré-registrar o critério de escolha e a ordem das eliminatórias, depois deixar a suite do projeto — que codifica a intenção de desenho — arbitrar a vencedora aparente. Frentes candidatas: qualquer TTL/limite em `lease.js` e `despertar.js`. Custo de testar: um preload de variante (feito aqui, ~20 linhas). Risco de falsa analogia: a suite só protege as intenções que alguém já escreveu em teste.
