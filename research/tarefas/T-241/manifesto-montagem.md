---
id: montagem:T-241:f9176927-a969-4c6b-aafe-9905daa7f69c
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-12
atualizado_em: 2026-10-12
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-241
papel: agente-cientifico
tarefa_sha256: cc1a8cb2b9c18646cd821ebca3ddc2c5fd57dcdb2b4c28db4e0f524913270c66
tarefa_contrato_sha256: 3090b6923550e6ef062a8acc58a8a22656dcdc95fac10ad0c4cadfcd5766a104
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-241

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | db74adb4d2c49d1e33b4368289a86be2b00bdd476ccfaee339d46539a2435c63 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| OP-904 | research/oportunidades/OP-904-draft-da-frente-c-diz-timeout-de-1200-s-em-k-258-e-o-texto-d.md | 2f04bb4f80488a4b458b9246c5a0f95669d3821886dd0dbbad04fdc153416f76 | origem da tarefa (OP-904) |  |
| OP-905 | research/oportunidades/OP-905-hagedorn-2009-lido-no-corpo-fecha-o-vao-de-prioridade-de-h-2.md | 818d32192b40cef7312cfcd044fd512c7ea1ed57d0c4be289169fdc696f29603 | origem da tarefa (OP-905) |  |
| T-241.t232.nota-datada | research/tarefas/T-232/outbox/nota-datada.md | 0a8720d95e858cfc95eb78cc239dcd841bce35efb35fbb6de236f7f180b637ff | modelo de forma e texto das notas ja aplicadas (T-232 concluida) |  |
| T-241.t232.resultado | research/tarefas/T-232/outbox/resultado.md | 7f85140cc52d008770cf23d13d12716ee60e1303b7506e15b35a9f234b10d118 | trechos Q-D71b, Q-B605, Q-G17 e veredito que originaram OP-904 (T-232 concluida) |  |
| T-241.t236.resultado | research/tarefas/T-236/outbox/resultado.md | ee04c3197e6300e335e268e7f7a41d4a68706e16fc95d9f1e331afc59fdcda9f | leitura de Hagedorn 2009 (T-236 concluida) |  |
| T-241.t236.propostas | research/tarefas/T-236/outbox/propostas.md | b5dd3a60eda989ab92e8164dc33af957154bc30c669afa447902d7128c0a645a | reapresentacao que originou OP-905 (T-236 concluida) |  |
| HAG-2009-mcom-78-266-extrato | research/tarefas/T-236/fontes-externas/HAG-2009-mcom-78-266-extrato.md | ef0d8aff1f5091637e181bda08aa6e1e39c4623ad6589d5023d3a87292af6cf9 | blocos verbatim de Hagedorn 2009 (T-236 concluida) |  |
| T-241.t226.resultado | research/tarefas/T-226/outbox/resultado.md | 03d3fe4468bfaa42d2748d7e880994c70310f1e1db191078d6e47ed7c1df8dd2 | vao declarado l.86-90 e l.193-197 (T-226 concluida) |  |
| T-241.draft | artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex | babf8bb551a49ea8500a29b934a45017cbe58a50bb348f52e9faa9dfed0eea1a | alvo: legenda de 1200 s (l.71) |  |
| T-241.tex-frente-g | artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex | c4a07370ab67f8ebf2af70ae882eefab7a28af3e326268ea664bb1205b3c1989 | Experiment 9 (4 h, 8 threads) e citacao de Hagedorn2009 |  |
| T-241.lab-bacias-crt | fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md | 23e2fc7e02fe2197d5d0a0109b5dbdb03339aa484dee23129947206b666b2336 | Experimento 10 (4 h) |  |
| T-241.lab-resumo-gaps | fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md | 587bb66fe93ba780fc6ebce3ac48f44487867f49763a99bd43c983136a1bf53e | K=258 TIMEOUT 4h (l.17) |  |
| T-241.lab-resumo-frente-c | fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md | fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789 | K=258 TIMEOUT (4h) (l.24) |  |
| T-241.fontes-externas.codigo-git-extrato | research/tarefas/T-241/fontes-externas/codigo-git-extrato.md | 6be0a204ad7cff0ccd006183886f8342ed3d8cf921b8ac1120eec8b4d5ba4630 | scripts e log so existentes no git + varredura S1-S5 (extrato241.js) |  |
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | d0dd0b50d6e30fc3b1161aa8cc8792cc710be04ef0096c035be3c12d117f975c | norma de escrita aplicada (secoes 2, 7, 8) |  |
| research.ferramentas.sobrepor-nota | research/ferramentas/sobrepor-nota.js | 0d7fb4755bc5f15a62f9ac61f568f31be1c26c2816029e51b83c0232700ebe24 | ferramenta de overlay (uso e invariantes) |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica de sobrepor-nota.js |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | dependencia estatica de sobrepor-nota.js |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md, PSQ-primos-gaps-resumo.md, PSQ-complexidade-np-bacias-crt-resumo.md (e os .log.md) | lado research/ de entidade em fase validada: a origem legada e a autoritativa e ja esta congelada (guarda de dual-write). Estrutura e pontos de insercao medidos na montagem, instrucoes §2 |
| fontes-legadas/brain/pesquisas/primos_gaps/18_cobertura_modular.md, conexao_cramer_crt.md e complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md | outros arquivos das duas pastas do lab; nao tocam o TIMEOUT de K=258: `busca-literal.js buscar --regex --termo "258|TIMEOUT|CP-SAT"` (ripgrep 14.1.1, 3 arquivos, 0 ilegiveis) = 0 hits; controle positivo `CP-SAT` reencontrado em `complexidade_np_bacias_crt/RESUMO.md` (2 hits) |
| research/tarefas/T-232/outbox/codigo/, tabelas/ e propostas.md; T-232/bundle/ | o resultado e a nota de T-232 bastam; os trechos Q-* estao citados la com linha |
| research/tarefas/T-236/fontes-externas/ (HSA, COW, extrato236.js, tentativas) | so Hagedorn importa para OP-905; os outros dois extratos so mostram que Hajdu-Saradha e Costello-Watts remetem a Hagedorn, e isso esta em RES-T-236 §1.1 |
| research/tarefas/T-226/outbox/ (exceto resultado.md), T-226/bundle/ | o resultado basta; o vao esta nas linhas 86-90 e 193-197 |
| research/tarefas/T-239 a T-243 | tarefas paralelas, fora do objeto (instrucoes §6) |
| research/oportunidades/ (exceto OP-904 e OP-905) | OP-883, OP-886, OP-887 e OP-888 estao tratadas em T-232 e T-236; nao se re-abre |
| fontes-legadas/ (demais arquivos) e legacy/brain/pesquisas/complexidade_np_bacias_crt/{README,ROADMAP_PROXIMOS_PASSOS}.md, legacy/brain/fronteiras/F-03_np_bacias_crt.md | classe em bloco (OP-367): README e ROADMAP so existem no git; na montagem, `git grep -n -I -E "14400|1200|4 ?h|4~hours|hours|horas" 4dcad5c4 -- <os tres arquivos>` devolveu 0 linhas (3 de 3 arquivos existem no commit; sem controle positivo dentro desses tres, o mesmo regex acha a linha 605 em Bacias, extrato §3); o resto do acervo nao e consultado |
| legacy/brain/.research/COMPILADO_RESULTADOS_2026.md, CONSOLIDADO_PESQUISAS.md, descobertas/PESQUISA.md (so no git) | repetem 'K_crit(97) >= 257 confirmado por CP-SAT' (git grep -n -I -E "CP-SAT|K_crit(97)|TIMEOUT|timeout" 4dcad5c4 nos tres: 4 linhas, nenhuma com tempo, limite ou TIMEOUT); nao ajudam a distinguir as corridas |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| execucao real do orquestrador com B=97 ate K=258 | nenhum log, CSV ou saida existe (extrato S1 = 0 caminhos, S5 = 1 linha que e o proprio `open` do script); a associacao a 1200 s e por constante de codigo e por LOG_PESQUISA l.5 ('limites ate B=97') |
| data e maquina da corrida de 4 h | o texto de Bacias §14 e o artigo da Frente G nao datam o Experimento 10 nem dizem a maquina; o artigo diz 8 threads (l.271) |
| que script rodou a corrida de 4 h | nenhum script sobrevivente tem 4 h; solver_bs_multi.py tem a formulacao do Experimento 9 do artigo mas alvos B=101..109. A atribuicao do Experimento 10 a esse script e por semelhanca de formulacao, nao por registro |
| corpo de Iwaniec, Ziller, Hajdu-Saradha e Costello-Watts | fora do objeto desta tarefa |
| Hagedorn 2009: conferencia byte a byte com o ams.org | HTTP 403 (RES-T-236 §4); a leitura veio de copia do Internet Archive |
