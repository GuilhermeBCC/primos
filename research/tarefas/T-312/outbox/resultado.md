---
tipo_documento: operacao.resultado_tarefa
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-312
executor: sub-orq-a
criado_em: 2026-11-28
---

# T-312 — resultado: `linhagensDaTarefa` conta o rótulo completo do subagente (DEC-014, OP-1029)

Estado de execução: **passou**. Rigor: R2 (teste novo que reprova a versão de `HEAD` e passa na nova; suíte inteira sem falha). Não promove claim nem integra: parecer de mérito e conformidade são de outros atores. Nível 3: o quórum desta tarefa depende de três rótulos distintos de subagente (executor `sub-orq-a`; crítico e integrador a cargo de quem o orquestrador lançar).

## 1. O que mudou (lido de `git diff`, comandos na §2)

- `research/ferramentas/catraca-normativa.js`: novo `rotuloDe(ator)` (trim, minúsculas); `linhagensDaTarefa` usa `rotuloDe` em vez de `linhagemDe` nos três pontos (mapa `papeis`, conjunto `linhagens`, lista `nomeDePapel`). `linhagemDe`, `ANCORAS` e `ANCORAS_SHA256` não foram tocados por esta tarefa. Comentários de `LINHAGENS_QUE_SAO_PAPEL` e de `linhagemDe` atualizados com `DEC-014`.
- `research/governanca/FLUXO.md` §1 (parágrafo dos subagentes), tabela e parágrafo de §14: dizem o que `DEC-014` decidiu. Nenhuma âncora aponta FLUXO.md (comando 2.1). Entrada 25 em `FLUXO.log.md`.
- `research/ferramentas/tarefas.js`: só a frase do erro `QUORUM_N3_INSUFICIENTE` ("'sub-agente-1-x' e 'agente-1' sao a MESMA linhagem"), que ficou falsa; a frase não é âncora (comando 2.1), a catraca segue PASSOU. Não reescreve `exigirQuorumNivel3`.
- Teste novo `research/testes/linhagem-rotulo.test.js` (registrado em `test/run.js`): (a) três rótulos distintos dão 3 linhagens e `nomeDePapel` vazio; (b) o mesmo rótulo em três transições dá 1; (c) `critico` e `diretor` não contam e aparecem em `nomeDePapel`.
- Testes ajustados porque dependiam do colapso (asserção NÃO afrouxada):
  - `catraca-normativa.test.js`, `T-196 rota A` e `rota B`: `agente-a|b|c` (valeriam 3) trocados por executor `sub-orq-a` (conta 1), crítico `critico` e integrador `integrador` (nomes de papel puros, não contam, passam pela separação de atores); em rota B a devolução passa de `agente-c` a `diretor`. Asserções `linhagens.length === 1` e `QUORUM_N3_INSUFICIENTE` iguais; só a mensagem do `assert.equal` mudou.
  - `operacao.test.js`, `T-177: entrega que toca arquivo ancorado...` (achado ao rodar `npm test`, não previsto no tarefa.md): Caso B trocou `agente-b|c` por `critico|integrador` (continua 1 linhagem); Caso D (`executor-x`, `critico-x`, `integrador-x`, que passam a contar 3) trocado pelos nomes exatos `executor`, `critico`, `integrador`, que continuam em `nomeDePapel`. Asserções iguais.

## 2. Comandos e saídas

2.1 Âncoras e FLUXO.md: `node -e 'const {ANCORAS}=require("./research/ferramentas/catraca-normativa");console.log([...new Set(ANCORAS.map(a=>a.arquivo))])'` → `AGENTS.md`, `research/ferramentas/validar.js`, `research/testes/catraca-normativa.test.js`, `research/ferramentas/catraca-normativa.js`, `research/ferramentas/tarefas.js` (FLUXO.md fora). Âncoras de `tarefas.js`: `mecanismo-tarefas-require-quorum` e `mecanismo-tarefas-chamada-quorum`, nenhuma na frase do erro.

2.2 Linha de base, ANTES de editar: `npm test` → `ℹ tests 566`, `ℹ pass 558`, `ℹ fail 0`, `ℹ skipped 8`, exit 0. `node research/ferramentas/catraca-normativa.js` → `[CATRACA] PASSOU: 28 ancoras de nivel 3 intactas em 4 arquivos`.

2.3 Teste novo contra a versão ANTIGA (o `catraca-normativa.js` ainda sem edição minha): `node --test research/testes/linhagem-rotulo.test.js` →
```
✖ DEC-014 (a) ... (32.7075ms)  linhagens: ["orq"], nomeDePapel: ["critico-T311-s1"]; actual 1, expected 3
✔ DEC-014 (b) ... (30.4899ms)
✖ DEC-014 (c) ... (23.1278ms)  actual [ 'orq' ], expected [ 'sub-orq-a' ]
ℹ pass 1   ℹ fail 2
```
(b) passa nas duas versões, porque o mesmo rótulo repetido já dava 1; ele guarda a não regressão, não distingue as versões.

2.4 Teste novo contra a versão NOVA: `node --test research/testes/linhagem-rotulo.test.js` → `✔ (a)`, `✔ (b)`, `✔ (c)`, `ℹ pass 3`, `ℹ fail 0`.

2.5 `node --test research/testes/catraca-normativa.test.js` → `✔ T-196 rota A`, `✔ T-196 rota B`, `✔ T-196 nao-regressao`, `ℹ pass 21`, `ℹ fail 0`.

2.6 Primeira rodada de `npm test` depois das edições: `ℹ tests 569`, `ℹ pass 560`, `ℹ fail 1` (`T-177: entrega que toca arquivo ancorado so fecha com 3 linhagens com papel`, "Missing expected rejection"). Corrigido como descrito em §1.

2.7 `npm test` final → `ℹ tests 569`, `ℹ pass 561`, `ℹ fail 0`, `ℹ skipped 8`, exit 0. Diferença para a linha de base (566/558): +3 testes novos, +3 passes, 0 falhas novas.

2.8 `node research/ferramentas/catraca-normativa.js` → `[CATRACA] PASSOU: 29 ancoras de nivel 3 intactas em 4 arquivos`. **Não são 28.** Veja a §3.

2.9 `npm run research:preflight` → exit 0; `[RESEARCH] PASSOU: 9542 documentos, 9730 IDs, 208 em fontes-tNNN/, 3 aviso(s)` (avisos de digest em `razao-chances-squarefree-2026-11-27.md`, `OP-1014`, `OP-1015`, nenhum arquivo desta tarefa); `[SUPERFICIES] PASSOU`.

2.10 `node research/ferramentas/catraca-normativa.js quorum --id T-312` (com só o executor assinado) → `linhagens com papel=1 [sub-orq-a]`, `NAO ATINGIDO`. Só a conformidade final, com crítico e integrador de rótulos distintos, pode vê-lo ATINGIDO.

## 3. Anomalia: 28 viraram 29 âncoras durante a execução, por edição de outra sessão

O critério de morte nomeia "28 ancoras". A catraca passou com 28 antes de eu editar (2.2) e com 29 no fim (2.8). Eu não mexi em `ANCORAS`, `ANCORAS_MINIMAS` nem `ANCORAS_SHA256`: `git diff -- research/ferramentas/catraca-normativa.js` mostra, além dos meus hunks, a âncora nova `agents-2.0-nao-dispensa`, `ANCORAS_MINIMAS` 28 para 29, `ANCORAS_SHA256` novo, `linhagemDe` com `.normalize("NFD")`, e `AGENTS.md`, `FUNCIONAMENTO.md`, `oportunidades.js`, o digest em `catraca-normativa.test.js` com mtime 19:22:51, depois do início da minha sessão e todos no mesmo instante; esses hunks são de outra sessão (leitura do `git diff` e de `ls -la --time-style=full-iso`; autoria por inferência, não por comando). Duas consequências a dizer: (1) o `linhagemDe` do working tree já não é o de `HEAD`, mas a mudança não é minha; (2) a conformidade deve ler "28 âncoras" como "nenhuma âncora alterada por T-312", e o critério de morte literal depende de quem integrar aquela outra mudança.

## 4. O que não medi, e o limite do que afirmo

- Não rodei o fluxo completo de três subagentes: o quórum de T-312 só se prova na conformidade (2.10).
- O teste novo usa raiz sintética com eventos escritos à mão, fiel ao formato que `linhagensDaTarefa` lê; os testes T-196 e T-177 exercem a CLI e a transição reais.
- `linhagemDe` continua colapsando (`sub-agente-1-a` para `agente-1`) e ainda é testado por `T-176`, mas já não decide o quórum; quem ler a função achando o contrário se engana, e por isso o comentário acima dela.
- Risco dito em `DEC-014`: um orquestrador passa a poder fechar sozinho mudança de nível 3. A independência exigida é de contexto, e nenhum código a verifica: a catraca conta rótulos, não contexto.

## 5. A estrutura abstrata deste resultado se aplica a outra frente?

Não: é conserto de uma regra de contagem da plataforma, sem objeto transferível a frente de pesquisa.
