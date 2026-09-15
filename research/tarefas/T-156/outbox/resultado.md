---
id: T-156:resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-156
papel: zelador
ator: agente-2
estado_execucao: passou
rigor: R1
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# T-156 — nomear `busca-literal.js` no arquivo do papel para que os bundles a entreguem

## 0. Resumo

1. `research/governanca/papeis/agente-cientifico.md` (§0.2, logo após o parágrafo do portão de
   precedência) passou a nomear `research/ferramentas/busca-literal.js` entre crases, como a
   ferramenta canônica para qualquer busca literal de termo exato fora do portão — motivo
   declarado no próprio texto: o `grep` deste ambiente aborta por `SIGABRT` quando `-i` e `-F`
   são pedidos juntos, e sob pipe isso vira "zero ocorrências" com exit 0 (`OP-598`);
2. **critério de morte, primeira parte, medido e passou**: rodei
   `node research/ferramentas/montar-contexto.js plan --task-dir <tarefa de teste com
   papel: agente-cientifico> --project-root .` contra uma cópia isolada de `tarefa.md` (fora de
   qualquer pasta real de tarefa, no scratchpad da sessão) e o `manifesto-montagem.md` produzido
   lista `research.ferramentas.busca-literal | research/ferramentas/busca-literal.js` em
   "Fontes incorporadas". Sem a mudança, a mesma busca por regex
   `` /`(research\/ferramentas\/[a-z0-9-]+\.js)`/g `` sobre o arquivo do papel não achava
   `busca-literal.js` (só achava `extrair-declaracao-js.js`); depois da mudança, acha os dois;
3. **critério de morte, segunda parte, medido e passou**: `busca-literal.js` tem 37.479 B
   (`wc -c research/ferramentas/busca-literal.js`). Levantei `totalBytes comparado ao teto` de
   todo `research/tarefas/*/bundle/prova-contexto.md` de tarefas com `papel: agente-cientifico`
   que **não** estão em estado terminal (`concluida`, `falhou`, `cancelada`) — as únicas que
   podem vir a ser remontadas. A maior é `T-105` (`bloqueada`), com 831.798 B; somando os
   37.479 B chega a 869.277 B, abaixo do teto de 1.000.000 B (`DEFAULT_MAX_BYTES`,
   `montar-contexto.js:22`). As duas tarefas concluídas mais próximas do teto (`T-136`,
   976.129 B; `T-123`, 948.242 B) estão em `estado_operacional: concluida` — bundle congelado,
   não remonta;
4. `npm test`: **360 testes, 357 passam, 0 falham, 3 pulados** (os 3 pulados são pré-existentes,
   por ausência de `legacy/`, sem relação com esta mudança);
5. `npm run research:preflight`: **PASSOU: 6075 documentos, 6075 IDs, 2 aviso(s)** — os dois
   avisos (`RC-T-077-r8...`, `RC-T-154-r2...`) são de arquivos que esta tarefa não tocou e já
   têm oportunidade aberta (`OP-703`, `OP-727`), não registrei outra.

## 1. O que mudou, e por quê o conserto exigiu tarefa em vez de zeladoria

O achado (metade do motivo de `T-152`) já estava medido e citado em `manifesto-montagem.md` e
`tarefa.md` desde a criação: `montar-contexto.js:528` (`ferramentasDoPapel`) só inclui no bundle
os `research/ferramentas/*.js` nomeados **entre crases** no arquivo do papel, e
`agente-cientifico.md` não nomeava `busca-literal.js`. Consequência: `npm test` exercitava a
ferramenta, `package.json` a expunha (`research:buscar`), mas o bundle que um `agente-cientifico`
acorda dentro dele não a entregava.

Arquivo de papel é norma. Por `zelador.md` §5, "item cujo conserto muda norma sempre promove —
mesmo sendo correção de uma vírgula": uma rodada de zeladoria é ator único e não paga o quórum
que `DEC-010`/`T-176` exigem para norma nível 2. Por isso o achado foi promovido a esta tarefa
(`T-156`), que paga esse quórum pelo ciclo normal de execução → parecer de mérito → conformidade,
em vez de ser resolvido direto numa rodada de zeladoria.

## 2. Ator único, nota de honestidade

Antes desta rodada, uma tentativa anterior minha (`agente-2`, mesmo dia) montou manifesto e
bundle ainda com a tarefa em `criada`/`contexto_pendente` — antes da ordem correta
(`create → contexto_pendente → montando_contexto → [montar bundle] → contexto_pronto`,
`ciclo-tarefa.md` §1). Apaguei o manifesto e o bundle prematuros e remontei depois de entrar em
`montando_contexto`, registrando a correção no evento de transição. O bundle que serviu esta
execução é o remontado.

## 3. Transferência

A estrutura abstrata — "ferramenta existe e é exercitada por teste/`package.json`, mas nenhum
papel a nomeia, então nenhum bundle a entrega" — se aplica a outra frente? **Sim, potencialmente**:
qualquer ferramenta nova em `research/ferramentas/` corre o mesmo risco até que o papel que a usa
a cite entre crases. Não medi quantas ferramentas hoje estão nessa situação (custo real: varrer
`research/ferramentas/*.js` contra todos os papéis e cruzar com `package.json`/`test/run.js`);
isso é hipótese, não prova, e não registrei oportunidade nova porque não é o objetivo desta
tarefa e o risco de falsa generalização (nem toda ferramenta precisa aparecer em bundle, só as
que o papel realmente usa em tempo de execução) é real.
