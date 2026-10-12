---
id: bundle:84a0b8b3-ff75-4234-8dc7-9f56052b5fd5:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:84a0b8b3-ff75-4234-8dc7-9f56052b5fd5
---

# Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'. Origens: OP-883, OP-886, OP-888 (ler inteiras). Entradas: T-225, T-226, T-227 (outboxes e pareceres). Notas datadas: registro historico nao se reescreve (AGENTS.md 2.4); texto pronto na outbox com lugar exato de aplicacao segundo research/governanca/FONTES-E-ESCRITA.md e research/migracao/propriedade.md; quem aplica e o revisor-integrador. Toda referencia externa com marcador de profundidade (2.11). Modelo: T-227 e T-228. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T232-s1`, 2026-10-11, etapa 0)

Tarefa de registro, nao experimento. Produzir o TEXTO PRONTO de tres notas datadas, com o lugar exato
de aplicacao e a entrada de historico de cada uma. O executor NAO aplica nada: escreve so em
`research/tarefas/T-232/outbox/`. Quem aplica e o `revisor-integrador`, depois da barra §2.5.

| OP | o que a nota diz | alvo(s) |
|---|---|---|
| OP-883 | (a) a l.178 do draft (e as l.23 e l.76) atribui a Iwaniec 1978 cota quadratica `O(n^2)`, e as fontes lidas (021a, Costello-Watts, Hajdu-Saradha) atribuem a ele cota com log; (b) a l.76 chama de `decreasing` a razao `K_crit/n^2`, que a tabela `tab:validation` (l.59-68) do mesmo draft mostra nao monotona | `draft_artigo_fase1.tex` |
| OP-886 | `K_crit(97) = 257 = j(P_25) - 1` ja esta tabelado (Ziller 2019 Tab. 2; Ziller-Morack 2017 Tab. 1), e os textos o tratam como hipotese aberta com UNSAT pendente | Bacias §14 (origem l.611-613), `primos_gaps/RESUMO.md`, `complexidade_np_bacias_crt/RESUMO.md` |
| OP-888 | a celula 021 x O1-d de T-225 passa de `complementada` a `perde-precedencia` | errata fora da outbox de T-225 |

Obrigatorias na outbox: `resultado.md` (veredito do criterio de morte por OP, trechos verbatim e
linha), `nota-datada.md` (uma secao por nota/alvo, com ponto de insercao e entrada `.log.md`) e
`como-regenerar.md`. Opcionais: `codigo/*.js` (conferencia verbatim dos trechos e das contas),
`tabelas/*.txt`, `propostas.md` (via `node research/ferramentas/propor.js`).

### 2. SUPERFICIE DE ESCRITA (resolvida na montagem; nao se re-resolve na etapa 1)

`FONTES-E-ESCRITA.md` §2 (congelado): superficie `legado` = "registro historico | sem reescrita;
apenas overlay/relacao". Nenhuma copia da nota vai para `fontes-legadas/`. Propriedade, lida em
`research/migracao/propriedade.md` na montagem (congelado tambem):

| texto | entidade | fase | origem autoritativa | lado `research/` onde a nota se aplica |
|---|---|---|---|---|
| Bacias §14 (origem l.596-613) | PSQ-BACIAS-COMPOSTAS-INDUZIDAS-POR-CRT | validada (propriedade.md l.247) | `fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md` | `research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md` |
| `primos_gaps/RESUMO.md` l.17, 52-53, 59-60 | PSQ-PRIMOS-GAPS-RESUMO | validada | `fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md` | `research/linhagens/psq/PSQ-primos-gaps-resumo.md` |
| `complexidade_np_bacias_crt/RESUMO.md` l.23-24, 45, 48, 53 | PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | validada (l.199) | `fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md` | `research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md` |
| `draft_artigo_fase1.tex` l.23, 76, 178 | nenhuma: a busca `busca-literal.js buscar --termo "artigos/" --termo "draft_artigo_fase1" --termo "_outros-do-legado" --em research/migracao/propriedade.md --controle "SRC-BRAIN-REGISTRY::research/migracao/propriedade.md"` (motor ripgrep 14.1.1 via harness, 1 arquivo varrido, 0 ilegiveis) deu 0 hits, com controle positivo reencontrado | o proprio arquivo, em `artigos/`, como T-228 fez com `artigos/.../paper_primorial_dilation.md` (nascido no repositorio, fora do ledger). Sem `.log.md` nem `.meta.md` vizinhos (`ls` da pasta: so o `.tex`) |
| celula 021 x O1-d de T-225 | T-225 esta `concluida`: `outbox/` imutavel | ver §4 (OP-888) |

Os tres PSQ do lado `research/` NAO entram no bundle (guarda de dual-write: entidade em `validada`,
origem legada autoritativa e ja congelada). Estrutura deles, medida na montagem (`grep -n -E` sobre
`^---$|^> \*\*|^>$|Nota datada` e comparacao linha a linha com a origem por script Node: 799 de 799,
76 de 76 e 61 de 61 linhas iguais, 0 diferentes):

| PSQ | linhas | cabecalho termina em | nota T-227 ja aplicada | `---` que abre o corpo | linha da origem N = linha do overlay N + |
|---|---|---|---|---|---|
| bacias-compostas-induzidas-por-crt | 829 | l.29 (`verificação pendente`), l.30 em branco | NAO | l.31 | 31 |
| primos-gaps-resumo | 128 | l.29, mais a nota T-227 em l.31-51 | sim (l.31-51), l.52 em branco | l.53 | 53 |
| complexidade-np-bacias-crt-resumo | 136 | l.29, mais a nota T-227 em l.31-74 | sim (l.31-74), l.75 em branco | l.76 | 76 |

(`wc -l` dá 829, 128 e 136; o script Node, que conta o resto depois do ultimo `\n`, deu 830, 129 e
137 linhas: a diferenca de 1 e a linha final vazia.)

A nota nova entra como bloco de citacao (`>`) depois do ultimo bloco existente do cabecalho
(a nota T-227, nos dois RESUMO; o bloco `verificação pendente`, no PSQ de Bacias), separada dele por
uma linha `>` vazia, antes da linha em branco que precede o `---`. Cada PSQ tem `.log.md`
companheiro (tabela append-only `# | data | papel | origem | tipo_mudanca | motivo | digest_depois`);
hoje tem 3 entradas cada (`tail -3`). O corpo verbatim nao se toca.

### 3. ALVOS E TRECHOS (para citacao verbatim; linhas medidas na montagem)

- Draft: `Iwaniec` aparece nas linhas 23, 29, 76, 178 e 203 (`busca-literal.js buscar --termo Iwaniec --em <draft>`, ripgrep 14.1.1, 1 arquivo, 5 hits). L.23 (resumo): "confirmation of the quadratic scaling ... consistent with Iwaniec's theorem"; l.76: "bounded and decreasing from 0.583 to 0.411 ... confirming the quadratic upper bound ... consistent with Iwaniec's theorem"; l.178: "The quadratic upper bound ... was proved by Iwaniec"; l.203: bibitem `Iwaniec78` (Demonstratio Math. 11:225--231, 1978). Tabela `tab:validation` l.59-68; legenda l.71.
- Fontes externas ja lidas por T-226 e T-227, que entram como extratos congelados (profundidade declarada em cada um): 021a [LIDO — excerto]; Costello-Watts arXiv:1208.5342v2 [LIDO — extrato do arXiv 2012]; Hajdu-Saradha [LIDO — extrato do pre-print]; Ziller 2019 e Ziller-Morack 2017 [LIDO — extrato]. Nenhuma fonte externa e aberta por esta tarefa: a etapa 1 nao tem rede. O corpo de Iwaniec 1978 e de Hagedorn 2009 NAO foi lido por ninguem no bundle (vao: T-226 proposta 2 / OP-887).
- Pre-registro de leitura: o criterio de morte de OP-883 ("corpo de Iwaniec 1978, lido por quem executar, prova h(k) << k^2") NAO e testavel com este bundle. O que o bundle permite testar e se TRES fontes (021a, Costello-Watts, Hajdu-Saradha) atribuem a Iwaniec cota com log; isso e atribuicao de terceiros, nao leitura do corpo, e a nota tem de dizer isso ao lado de cada afirmacao.

### 4. CRITERIO DE MORTE POR OP, E COMO O EXECUTOR DEVE TESTA-LO

- OP-883: morre se o texto-alvo ja trouxer a correcao. Teste: o draft (copia congelada) ainda contem
  `decreasing` na l.76 e `was proved by Iwaniec` na l.178, sem comentario `%` de errata nem qualificador de log; a tabela das l.59-68 tem >= 1 subida da razao (calcular, nao ler).
- OP-886: morre se Bacias §14 e os dois RESUMO ja citarem Ziller ou Hagedorn junto de K_crit(97).
  Teste: varredura de `Ziller|Hagedorn|Morack|Hajdu|Saradha|Costello` nos tres arquivos
  legados congelados, com controle positivo (a montagem obteve 0 hits em 3 arquivos, motor ripgrep
  14.1.1, controle `Hajdu` reencontrado no draft com 2 hits; a etapa 1 deve REFAZER e tentar refutar o zero
  procurando a afirmacao em prosa sem o nome: "257", "j(P_25)", "tabelado", "literatura"). Os PSQ do lado research/ nao
  estao no bundle; para eles vale a estrutura da §2.
- OP-888: morre se T-225 ja trouxer a errata. Teste: a copia congelada de `T-225/outbox/resultado.md`
  l.110 e a linha O1-d do CSV dizem `complementada`, e as copias congeladas de `RC-T-225` e
  `T-225/tarefa.md` nao mencionam a reclassificacao. A errata NAO pode escrever em `T-225/outbox/`
  (concluida; imutavel). Lugar proposto, a justificar na etapa 1 com base em `FONTES-E-ESCRITA.md` §2:
  nota datada no overlay `PSQ-bacias-compostas-induzidas-por-crt.md` (a entidade cuja celula e O1-d),
  mais o texto como relacao no encerramento de OP-888. Regra de classe a citar verbatim: a
  definicao de `perde-precedencia` em `T-225/bundle/instrucoes.md` (l.100-102), incluindo o
  limite: a celula afirma uma HIPOTESE aberta, nao uma reivindicacao de originalidade; OP-888 e RC-T-226 sustentam a classe pela citacao em 021a [29]; se o texto da definicao nao cobrir isso, a nota diz.
  Efeito nas contagens de T-225 (`tabela-contagem.txt`): calcular, nao afirmar.

### 5. OBRIGACOES (herdadas dos defeitos de T-227 e T-226; ler RC-T-227, RC-T-227-r2, RC-T-226)

1. Toda frase de ausencia (nenhuma fonte diz X; "antes de ... nao havia") vem com motor, denominador e controle positivo, ou sai. Em fonte externa: so sobre o texto lido, com o marcador da profundidade.
2. Atribuicao a Iwaniec: dizer quem atribui, qual referencia ([14] 1971 e [15] 1978 em 021a; [4] 1978 em Costello-Watts; [5] 1971 em Hajdu-Saradha) e que o corpo nao foi lido. Hajdu-Saradha citam um trabalho de 1971 (Acta Arith. 19), nao o de 1978: nao fundir as referencias.
3. O `2` de `r2`, `k2` nos extratos e expoente perdido pelo `pdftotext`: declarar como leitura, nao como citacao exata.
4. Precisao: ao dizer que um valor "nao e" 0,43 / "nao e monotona", dar as casas e os pares (`RC-T-227-r2` B1).
5. K_crit(97) = 257 vem de tabela publicada como PRE-PRINT arXiv (RC-T-226 A2); a ponte `K_crit(B) = j(P_pi(B)) - 1` vale para a definicao escrita de Bacias §2, nao para o codigo do CP-SAT, que ninguem auditou (RC-T-226 A1, A3). O relato do lab (K=257 SAT, K=258 TIMEOUT) e COMPATIVEL com a tabela, nao a reproduz "de forma independente".
6. As notas nao retratam nada nem mudam `estado_epistemico`, `rigor` ou `legado_status`. `K_crit(97) >= 257` continua verdadeiro; o que perde precedencia e a hipotese aberta e os itens de trabalho futuro.
7. Digest em `.log.md`: 12 primeiros hex do SHA-256 do alvo depois de inserir, LF.
8. Data das notas: 2026-10-11.

### 6. FORA DO OBJETO

`T-231`, `T-233` a `T-238` (tarefas paralelas), a decisao de reescrever o texto do draft (e do
dono: a tarefa so anota), o LOG_PESQUISA/ROADMAP da Frente C (OP-884), o conserto de A1/A2 de
RC-T-227 (OP-885, ja aplicado nas notas de T-227), a prioridade historica de h(25) (OP-887).



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
