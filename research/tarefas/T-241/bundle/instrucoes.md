---
id: bundle:2bb8b04e-107f-47ae-91bc-758986393acb:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:2bb8b04e-107f-47ae-91bc-758986393acb
---

# Instrucoes

Ordem direta do dono (Guilherme): seguir com as OPs abertas ('pode seguir', 'CONTINUE', 2026-10-11/12). Origens: OP-904, OP-905. Entradas: T-226, T-232, T-236 (outboxes e pareceres). Notas pela norma nova research/governanca/FONTES-E-ESCRITA.md (aplicada por T-237); a ferramenta research/ferramentas/sobrepor-nota.js existe para overlays permitidos. Scratchpad so na pasta temporaria do sistema.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T241-s1`, 2026-10-12, etapa 0)

Tarefa de registro com uma medicao de proveniencia, nao experimento. O executor NAO aplica nada: escreve so em `research/tarefas/T-241/outbox/`. Quem aplica e o `revisor-integrador`, depois da barra §2.5. Modelos de forma: `T-232/outbox/nota-datada.md` (no bundle) e `T-227`.

| OP | o que a saida diz | alvo(s) |
|---|---|---|
| OP-904 | qual corrida de CP-SAT para B=97 deu o `TIMEOUT` de K=258 citado como 1200 s no draft da Frente C, e qual deu o de 4 h citado no lab, com a fonte de cada atribuicao e o grau dela (registro de execucao, constante de codigo ou relato em texto) | comentario LaTeX em `draft_artigo_fase1.tex` (superficie `artigos/`, FONTES-E-ESCRITA §7); relacao em `OP-904` (encerramento); overlay nos tres PSQ de `research/linhagens/psq/` por `sobrepor-nota.js` |
| OP-905 | Hagedorn 2009, Tabela 1, publica h(25) = 258 e fecha o vao de prioridade que T-226 declarou; corrige a ressalva "Hagedorn nao lido" das notas de T-232 | relacao em `OP-905` (encerramento); overlay nos tres PSQ; nada em `T-226/outbox/` (concluida, imutavel) |

Obrigatorias na outbox: `resultado.md` (veredito do criterio de morte por OP, trechos verbatim e linha), `nota-datada.md` (uma secao por nota/alvo: texto pronto, ponto de insercao, comando de aplicacao e entrada de `.log.md`) e `como-regenerar.md`. Opcionais: `codigo/verifica-t241.js` (le SO o bundle; confere cada trecho citado verbatim por linha e refaz as contagens), `tabelas/verifica-t241.txt`, `propostas.md` (via `node research/ferramentas/propor.js`).

### 2. SUPERFICIE DE ESCRITA (resolvida na montagem; nao se re-resolve na etapa 1)

`FONTES-E-ESCRITA.md` §2 e §7 (congelado). Nenhuma copia da nota vai para `fontes-legadas/`. O draft `draft_artigo_fase1.tex` nao tem entrada em `propriedade.md` (T-232 mediu isso com `busca-literal.js`, ripgrep 14.1.1; a etapa 1 pode repetir sobre o `propriedade.md` do bundle com controle positivo) e vive em `artigos/`; o bloco de T-232 ja esta nele (linhas 210-211 do arquivo congelado), sem `.log.md` vizinho (`ls` na montagem). Os tres PSQ do lado `research/` NAO entram no bundle (entidades em fase `validada`, guarda de dual-write, mesma escolha de T-232). Estrutura deles medida na montagem em 2026-10-12 (`grep -n` sobre `^---$|^> \*\*Nota datada|^>$`), e a etapa 1 NAO a reabre:

| PSQ (research/linhagens/psq/) | linhas (`wc -l`) | ultima nota existente | a nota nova entra |
|---|--:|---|---|
| PSQ-bacias-compostas-induzidas-por-crt.md | 856 | nota de T-232 em l.31-56 (ultima linha: `extrato; corpo de Hagedorn 2009 e artigos publicados não lidos.`), l.57 em branco, l.58 `---` | `sobrepor-nota.js --local cabecalho`: depois da l.56 |
| PSQ-primos-gaps-resumo.md | 154 | nota de T-227 em l.31-51; nota de T-232 em l.53-77, l.78 em branco, l.79 `---` | depois da l.77 |
| PSQ-complexidade-np-bacias-crt-resumo.md | 162 | nota de T-227 em l.31-74; nota de T-232 em l.76-100, l.101 em branco, l.102 `---` | depois da l.100 |

A ferramenta calcula a posicao sozinha (depois da ultima linha nao vazia do cabecalho, antes do `---`) e exige o `.log.md` companheiro (quatro entradas hoje em cada um). O executor escreve o TEXTO da nota e o comando; o integrador roda. Os PSQ de Bacias, primos_gaps e complexidade ja contem a frase "Hagedorn 2009 ... nao lida aqui": a nota de OP-905 nao a apaga, acrescenta.

### 3. ALVOS E TRECHOS (para citacao verbatim; no bundle)

- Draft (`artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex`): tabela `tab:validation` com a linha `25 & 97 & 257 & 258 & TIMEOUT$^*$` (l.68), legenda com `timed out at 1200s for $K=258$` (l.71), texto do metodo "We utilized Google's CP-SAT solver" com status SAT/UNSAT/TIMEOUT, tempo e ramos (l.48).
- Lab, texto de Bacias §14 `fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md` l.594-617: "Experimento 10 — Solver CP-SAT e Fronteira Formal para B=97"; tabela K=255..258 com `258 | TIMEOUT | 4 h` (l.605).
- Artigo LaTeX da Frente G `artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex` l.268-296 ("Experiment 9", 8 threads, 1060 variaveis booleanas, `phi_2 = 0`, tabela K=200..260, `>4 h`) e l.319, 376; o mesmo artigo cita `Hagedorn2009` para h(25) = 258 nas l.317, 358, 376 e no `bibitem` (l.383-386).
- `RESUMO.md` da Frente C (complexidade_np_bacias_crt) l.24: `K=257 SAT (713s) → K=258 TIMEOUT (4h)`; `RESUMO.md` de primos_gaps l.17: `K=258 TIMEOUT 4h`.
- Codigo e log que so existem no git (legacy/ excluida em 329f324e), congelados em `research/tarefas/T-241/fontes-externas/codigo-git-extrato.md` (texto integral numerado de `orquestrador_transicao_fase.py`, `solver_bs_multi.py` e `LOG_PESQUISA.md` da Frente C, e a varredura S1-S5 da arvore do commit 4dcad5c4 por registro de execucao, com denominador e controle positivo). Fatos medidos na montagem (`git grep -n -E` sobre o commit 4dcad5c4, Git 2.47.1, extrato secao 3): `timeout_sec=1200` na l.97 do orquestrador (comentario `# Timeout 20 min`), `start_K` de B=97 igual a 240 (l.133), `NewIntVar` + `OnlyEnforceIf` e `solver.NumBranches()`; `solver_bs_multi.py` com `NewBoolVar` one-hot, `x[2][0] == 1`, `num_search_workers = 8`, e alvos B=101..109 com `timeout_sec=300` (l.88-98); nenhuma ocorrencia de `14400`, `4 h` ou `hours` nos dois diretorios de codigo (S3: 0 linhas); nenhum CSV/log/saida sob as pastas dos dois labs (S1: 0 caminhos, com controle positivo).
- Hagedorn: `research/tarefas/T-236/outbox/resultado.md` (veredito, trechos e limites), `T-236/fontes-externas/HAG-2009-mcom-78-266-extrato.md` (blocos verbatim do pdftotext, linha 86 da Tabela 1: `15 100   25 258           35 432`), `T-236/outbox/propostas.md` (reapresentacao que originou OP-905) e `T-226/outbox/resultado.md` l.86-90 e l.193-197 (o vao declarado).

### 4. CRITERIO DE MORTE, PRE-REGISTRADO ANTES DE MEDIR NA ETAPA 1

Ressalva honesta: a etapa 0 (esta montagem) ja leu os dois scripts, o `LOG_PESQUISA.md` e as tabelas dos textos, de modo que as hipoteses abaixo nao sao testes cegos; o que a etapa 1 faz e refazer cada contagem e cada citacao a partir do bundle e tentar refuta-las.

- **Hipotese H1 (corrida do draft, 1200 s).** O limite de 1200 s do draft e o `timeout_sec=1200` de `orquestrador_transicao_fase.py` (l.97) para a execucao `B=97` com `start_K=240`; esse script e o da Frente C, grava status, tempo e `NumBranches`, que e o que o metodo do draft (l.48) descreve. Atribuicao por CONSTANTE DE CODIGO e por descricao de metodo, nao por log de execucao.
- **Hipotese H2 (corrida do lab, 4 h).** O limite de 4 h pertence a corrida do Experimento 10 da Frente G (`primos_gaps`), cuja formulacao (1060 booleanas one-hot, `phi_2 = 0`, 8 threads) e a de `solver_bs_multi.py` e NAO a do orquestrador (`NewIntVar` + `OnlyEnforceIf`, sem fixar `phi_2`, sem `num_search_workers`). Nenhum script sobrevivente carrega 4 h: o limite esta so no texto (tabela K=255..258 e tabela K=200..260). Atribuicao por RELATO EM TEXTO.
- **Hipotese H3 (nenhum log).** Nenhum CSV, log ou saida de qualquer das duas corridas existe na arvore do commit 4dcad5c4 nem no bundle (extrato S1 = 0 caminhos, S5 = 1 linha, a que cria o CSV dentro do orquestrador).
- **Critério de morte da tarefa** (de `tarefa.md`): a tarefa falha se NENHUM registro de execucao do projeto permitir associar algum dos dois limites a uma corrida concreta. O executor declara o que conta como "registro de execucao" e por que: log ou CSV de saida conta; relato com K e tempo no texto do proprio lab conta como registro de segunda mao; constante de codigo NAO e registro de execucao, e a associacao por ela e inferencia. Se so houver constante e relato, o veredito e `passou` com a associacao marcada como INFERIDA, e a nota nao a apresenta como medida.
- **Critério de morte de OP-904** (de `OP-904`): morre se um registro de execucao mostrar K=258 rodado com limite de 1200 s numa corrida e de 4 h noutra. O executor diz se isto foi atingido; esperado, pelas hipoteses, e que NAO (nao ha registro), e a nota fica com a frase de desambiguacao rotulada como inferencia.
- **Critério de morte de OP-905** (de `OP-905`): morre se a varredura de `Hagedorn` e `h(25)` em `research/oportunidades` e `T-226/outbox` mostrar registro de fechamento do vao. O integrador-T236-s2 rodou isso em 2026-10-12 e achou nenhum alem do proprio OP-905; a etapa 1 NAO repete a varredura (o repositorio esta fora do bundle) e cita o resultado como relato; a verificacao nova que a etapa 1 faz e que as linhas citadas de T-236 e de T-226 existem verbatim no bundle.

### 5. OBRIGACOES (herdadas dos defeitos de T-232, T-236 e T-226)

1. Todo numero nomeia o comando ou o script; trecho entre aspas e conferido verbatim por linha pelo `verifica-t241.js`, e o script le o bundle e nao o repositorio. Linhas do original e linhas do overlay nao se misturam (deslocamento em §2 da instrucao de T-232, no bundle).
2. Afirmacao de ausencia (nenhum log, nenhum `14400`) publica motor, denominador e controle positivo, e tenta ser refutada por outro instrumento: por exemplo, ler as linhas do extrato S1 e S5 a olho, e procurar no texto dos tres arquivos do lab por `hora`, `hours`, `min`, `1200`, `Timeout` em prosa.
3. Profundidade de fonte externa (AGENTS.md §2.11): Hagedorn `[LIDO — texto completo de copia do Internet Archive, sem conferencia byte a byte com o ams.org]` (RES-T-236 §4); nao afirmar "primeiro a publicar h(25)" (RES-T-236 §4, ultimo item); T-226 e uma tarefa concluida e a nota nao a edita.
4. Nao afirmar que a corrida do orquestrador de fato rodou ate K=258. O que o bundle mostra e que o script para no primeiro `TIMEOUT` e que o draft relata um `TIMEOUT` em K=258 para B=97. Dizer qual e o limite do script e dizer qual e o limite do relato sao afirmacoes distintas.
5. O draft e texto autoral (AGENTS.md §2.1; FONTES-E-ESCRITA §7.3): a nota e comentario `%` invisivel no PDF; reescrever a legenda (l.71) e proposta ao autor, nao edicao.
6. Pergunta de transferencia (agente-cientifico §8) ao fim de `resultado.md`.

### 6. FORA DO OBJETO

Reescrever a legenda do draft; rodar o solver; decidir qual das duas corridas e a "correta"; ler Iwaniec; promover ou retratar qualquer claim; K_crit(97) = 257 (T-232 trata); o terceiro item de OP-883. Tarefas paralelas T-239 a T-243.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
