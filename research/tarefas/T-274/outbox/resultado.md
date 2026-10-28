---
id: RES-T-274
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-274
ator: cientifico-T274-s1
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# RES-T-274 — Aresta em_revisao -> devolvida do critico: rejeitada pela regra pre-registrada (custo de ator); nada implementado

**Estado de execucao: `passou`** (a comparacao pre-registrada foi feita e decidiu). A decisao e **nao implementar**: `research/ferramentas/tarefas.js`, FLUXO.md e os papeis do critico e do integrador **nao foram tocados**. `passou` e estado de execucao, nao promocao de claim. Rotulos: **[medicao]** vem de script desta outbox; **[leitura]** veio de ler codigo do bundle; **[juizo]** e meu.

**Declaracao OP-947.** O bundle incluiu `RC-T-272`, `RES-T-272` (resultado.md), `PROP-T-272` (propostas.md, versao corrigida: A = teto, minimo desconhecido), `RC-T-273` e `RES-T-273` (manifesto de montagem, linhas com esses nomes), como a ordem pediu. A entrada em `executando` foi pela rota direta de T-273 (`contexto_pronto -> executando`), token capturado de `CLAIM_TOKEN=` no stderr.

## 1. Pre-registro (antes de medir)

`outbox/tabelas/pre-registro-escolha.txt`, sha256 (LF) `e7a74d6d25ce90cfa207a1f5400501075d29855d4810658f487ae662197aa95c`, hasheado `2026-10-28T02:25:27Z` (`date -u`), antes de existir script de medida ou prototipo. Conferencia: `sha256sum research/tarefas/T-274/outbox/tabelas/pre-registro-escolha.txt` (reconferido ao fim da medicao: mesmo digest). Opcoes BASE, N (so norma), A (aresta). Regra em ordem: R0 ganho `G >= 18`; R1 custo de ator `X/G <= 0.5`; R2 implementabilidade (bateria de guardas 100%, suite verde, catraca); R3 rejeitada => BASE; R4 aceita => A vence. **Escolhas minhas, declaradas e nao ajustadas:** limiar 0.5 de X/G; severidade `maior|menor`; exigencia textual "menor conserto"; 1 transicao poupada por caso.

## 2. Medicao — [medicao]

Gerador: `node research/tarefas/T-274/outbox/codigo/medir_aresta_t274.js --saida research/tarefas/T-274/outbox/tabelas/medir_aresta_t274.json` (motor `node v26.7.0`; saida `tabelas/medir_aresta_t274.json`). Denominador: 277 tarefas lidas, 106 transicoes para `devolvida` no disco (105 na primeira corrida; uma devolucao de outra tarefa entrou entre as corridas; E, G, X identicos), lista E de 42 (de `T-272/outbox/tabelas/devolucoes.tsv`: `de=em_conformidade`, `repasse=true`, `crit_fechou_sem_bloq=true`). Controle positivo: `RC-T-272` reencontrado como parecer de T-272 (`ator critico-T272-s1`, severidade `maior`) — `controle_positivo.RC_T_272_achado: true`.

| grandeza | valor | leitura |
|---|---|---|
| E | 42 | teto de T-272 |
| G1 (parecer citado existe, alvo = a tarefa, ator = quem abriu o ultimo `em_revisao` antes da devolucao, `maior|menor`, corpo escrito) | 30 | contagem de devolucoes |
| G (G1 + corpo contem "menor conserto") | 29 | contagem; poupa 1 transicao e 1 ordem de integrador por caso |
| X (G em que o mesmo ator abriu o `em_revisao` seguinte) | 23 | contagem de devolucoes |
| X/G | 0.793 | razao |
| G sem proximo `em_revisao` no historico | 0 | controle |

## 3. Aplicacao da regra — [juizo]

- **R0:** G = 29 >= 18 (limiar lido de T-272, `A.limiar`): passa. O ganho aplicavel nao e desprezivel; o minimo continua desconhecido porque "citar RC-T-NNN" (regex de T-272) nao e "repassar" (RC-T-272 achado 3).
- **R1:** X/G = 0.793 > 0.5: **A e rejeitada.** Motivo [leitura de `exigirSeparacao`, linhas do bundle]: quem devolve entra em `atoresDe(eventos,"devolvida")`; a guarda `status === "em_revisao" && devolveram.includes(ator)` o barra de abrir o `em_revisao` da volta seguinte, e a ordem manda manter essa protecao. Hoje o integrador e quem devolve e o mesmo critico pode reabrir (23 de 29 vezes reabriu); sob A, quem devolve e o critico, e a volta seguinte exige um **segundo** critico distinto, alem do integrador (distinto dos dois) e do executor: quatro atores em vez de tres. A economia de uma ordem de integrador e paga com uma troca forcada de critico na maioria dos casos; relaxar a guarda para evitar isso seria enfraquecer a separacao que a ordem proibe.
- **R2 nao foi exercida:** nenhum prototipo foi construido (pre-registro: so se R0 e R1 passarem). Logo nao ha testes (a)-(d) para rodar; **os casos (a)-(d) e a preservacao de QUORUM_INSUFICIENTE (linhas 1036 e 1065 [relato: ordem da tarefa]; no arquivo, 1052 e 1082 por grep) e da guarda de `em_revisao` estao preservados porque o arquivo nao mudou.**
- **N:** ganho 0 transicoes e 0 ordens por construcao [juizo declarado no pre-registro]: o integrador continua precisando de uma ordem para devolver; a norma nao remove nenhuma transicao. Pela regra R3, N nao e implementada.
- **Decisao: BASE.** Rejeitar e resultado valido (a propria tarefa e a RC-T-272 o admitem).

## 4. Estado dos arquivos — [medicao]

`sha256sum research/ferramentas/tarefas.js` = `b684a22780540d1c677dca1f2126fb9ec76d344344e227f795e590633b2bfee2` = `git show HEAD:research/ferramentas/tarefas.js | sha256sum` (identicos). `node test/run.js` no inicio da sessao (arquivo intacto): 481 testes, 473 passam, 0 falham, 8 pulados. `node research/ferramentas/catraca-normativa.js`: `PASSOU: 28 ancoras de nivel 3 intactas`. Preflight e rodado antes de entregar (ver motivo da transicao).

## 5. Criterio de morte da tarefa

A tarefa nao implementa, entao as clausulas de teste (casos aceitos) e a de queda de taxa em 30 tarefas **nao se aplicam**: nao ha aresta a testar nem a medir. A tarefa termina por rejeicao pre-registrada, com a medida que a sustenta (X/G).

## 6. Limites

- G e X contam **historia**: X mede "um segundo critico seria exigido", nao atraso medido nem falta real de ator (o `diretor` gera subator quando a guarda nao deixa elegivel). Se o pool de criticos for largo, o custo real pode ser menor que X/G sugere; o limiar 0.5 e escolha minha.
- E herda o classificador por regex de T-272; G e subconjunto de E, ainda teto de "ajuste de achado proprio".
- Nao medi o laco de devolucao (mediana de transicoes) sob A: sem prototipo.
- Nao li `DESPERTAR.md` (fora do bundle); o filtro do despertar sobre `ator_devolucao` em `em_revisao` foi lido em `despertar.js` (linhas ~1324-1366) na etapa 0 — **[leitura]**, nao executei.

## 7. Pergunta de transferencia

A estrutura abstrata aplica-se a outra frente? **Sim:** mover um ato de um papel para outro "para economizar uma ordem" desloca a restricao de separacao do ato para o ator seguinte; vale medir, antes, quantas vezes o ator barrado era o que a historia usava (aqui X/G). Candidatas: qualquer aresta que muda quem devolve ou quem fecha (`em_conformidade -> bloqueada`, `falhou` pelo critico). Custo de testar: um script de leitura como o desta outbox. Risco de falsa analogia: a historia reflete o pool de atores de cada epoca.
