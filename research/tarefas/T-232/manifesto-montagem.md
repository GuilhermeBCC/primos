---
id: montagem:T-232:62dfe6d1-7d08-40a0-b19d-01e3686701f4
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-11
atualizado_em: 2026-10-11
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-232
papel: agente-cientifico
tarefa_sha256: d6cbd01866ea77d53fe0f4d0dd5067d344b5dc257541b59dc01d8fa69dacb333
tarefa_contrato_sha256: 9c6c42525f281b8f383a096f6b663f51712543b46deb95c4be4457bed9643eb7
outbox: [resultado.md, como-regenerar.md, nota-datada.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-232

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| PSQ-BACIAS-COMPOSTAS-INDUZIDAS-POR-CRT | fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md | 23e2fc7e02fe2197d5d0a0109b5dbdb03339aa484dee23129947206b666b2336 | fonte cientifica autoritativa |  |
| PSQ-PRIMOS-GAPS-RESUMO | fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md | 587bb66fe93ba780fc6ebce3ac48f44487867f49763a99bd43c983136a1bf53e | fonte cientifica autoritativa |  |
| PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md | fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789 | fonte cientifica autoritativa |  |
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
| ART-DRAFT-FASE1-COMPLEXIDADE-NP | artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex | 3f2acbd1f1677a3f487c75f4ab1714875a027cd25b51659ebcd130d8447f06a8 | alvo de OP-883 (l.23, 76, 178; tabela l.59-68; bibitem l.203) |  |
| OP-883 | research/oportunidades/OP-883-draft-da-frente-c-atribui-a-iwaniec-1978-a-cota-quadratica-o.md | faea1531514244f3a57c8f5f70d1acff8686dfeb46eea08f4590fcb17fb3919f | origem da nota 1 |  |
| OP-886 | research/oportunidades/OP-886-k-crit-97-257-ja-e-valor-publicado-ziller-2019-tab-2-ziller-.md | 455fe6df657d218c72bd51c31e5f327119df196927a78f5c371dc3af06e71f9a | origem da nota 2 |  |
| OP-888 | research/oportunidades/OP-888-celula-021-x-o1-d-de-t-225-passa-de-complementada-a-perde-pr.md | aef20341171d437cf6426665f45ea06b36b0fd74dc793b602beb5c2bcbc64fa0 | origem da nota 3 |  |
| RES-T-226 | research/tarefas/T-226/outbox/resultado.md | 03d3fe4468bfaa42d2748d7e880994c70310f1e1db191078d6e47ed7c1df8dd2 | veredito de T-226: K_crit(97)=257=j(P_25)-1; T-226 concluida |  |
| PROP-T-226 | research/tarefas/T-226/outbox/propostas.md | 40c23c505a9523296abf71a013f759bf17c1c117fe1d6dd3b155a05ea0b841ea | propostas 1 a 4 de T-226 (origem de OP-886, OP-887, OP-888) |  |
| TAB-T-226-RAZAO | research/tarefas/T-226/outbox/tabelas/razao-k2.txt | 1a06b663d1f5f97f91697a8bd2b00401b3189e38f290fce0a24a651bfa17226c | serie (h(k)-1)/k^2, k=6..54, gerada por razao-k2.js; T-226 concluida |  |
| TAB-T-226-TRECHOS | research/tarefas/T-226/outbox/tabelas/verifica-trechos.txt | 39afe38f4d0881ebafaf7f047ca4668a101b340d43145ee66a58147122b61a6b | conferencia verbatim dos extratos de T-226 |  |
| T-226 | research/tarefas/T-226/tarefa.md | 9df52eb6412ec8ea119d76bbaf165057c5ef273c834948954f9fa90003c3abd6 | criterio de morte de T-226 (reescopo OP-882) |  |
| ZIL-1903-11973v2-extrato | research/tarefas/T-226/fontes-externas/ZIL-1903-11973v2-extrato.md | 5898a5a9cbcb0451caaeabdcad2aad70caa7134d10ce980ff40e52defece9b9d | Ziller 2019 Tab. 2, l.544 do integral: [LIDO — extrato] |  |
| ZIM-1611-03310v2-extrato | research/tarefas/T-226/fontes-externas/ZIM-1611-03310v2-extrato.md | 57042a3468468bdffbd65310858351345773d679e133c293600b03f8f01891be | Ziller-Morack 2017 Tab. 1, l.1323 do integral: [LIDO — extrato] |  |
| HSA-2012-jacobsrev-preprint-extrato | research/tarefas/T-226/fontes-externas/HSA-2012-jacobsrev-preprint-extrato.md | 31977a3f61f9a15a5854e34fe2c595a9004e24c6623c09b35c4d1cb082ab4e16 | Hajdu-Saradha, pre-print: atribuicao a Iwaniec (l.63-66, ref. [5] l.746): [LIDO — extrato do pre-print] |  |
| COW-1208-5342v2-extrato | research/tarefas/T-226/fontes-externas/COW-1208-5342v2-extrato.md | 81274d30c822b48a7526d60f3056478d80e712c0c5a0fb19871954c66ad62853 | Costello-Watts arXiv v2: atribuicao a Iwaniec (l.26-28, ref. [4] l.655): [LIDO — extrato do arXiv 2012] |  |
| RC-T-226 | research/revisoes/RC-T-226-t-226-sobrevive-ponte-k-crit-b-j-p-pi-b-1-exata-e-reconferid.md | 779649f7b40e90691634a01094d024529f269e635cbf4154003ecce097cd5bdf | parecer de merito de T-226 (A1 a A3: ressalvas a herdar) |  |
| RES-T-227 | research/tarefas/T-227/outbox/resultado.md | 7d053aad77fb7e939222da4d96646fe583f577211bb5aded98f45dea96b0f696 | veredito de T-227 (modelo de entrega; nota do 0,43 ja aplicada nos dois RESUMO) |  |
| NOTA-T-227 | research/tarefas/T-227/outbox/nota-datada.md | 6c2ad3580b75000318766644930d86dc004ee930899b319ace8e4fa228e4f3b6 | modelo de forma da nota e do .log.md |  |
| TAB-T-227-VERIFICA | research/tarefas/T-227/outbox/tabelas/verifica-t227.txt | 01c782df63a3b8f0a9b48f9aeb8ccc95eaa32b03d4b32a5aa461aa239c3c7afa | razoes K_crit/n^2 do draft (secao D): 0.5102 -> 0.5156 e 0.4500 -> 0.4711 |  |
| RC-T-227 | research/revisoes/RC-T-227-t-227-veredito-de-criterio-sobrevive-nota-afirma-ausencia-na.md | 05d252ae70c2e2fd029f8b4e753829c4692c2b84b253d9dde3a65cf9c45cbf7c | parecer de merito de T-227 (A1 a A3: defeitos a nao repetir) |  |
| RC-T-227-r2 | research/revisoes/RC-T-227-r2-t-227-reentrega-nenhum-dos-10-pares-da-0-43-e-falso-na-preci.md | 507c71c77d684f674f2f6ce28dc0b1d140c8614dd88770c1db8b37d5842e5aab | parecer B1: precisao ao negar um valor |  |
| RES-T-225 | research/tarefas/T-225/outbox/resultado.md | cbf74fbb5daead5cf08846328df63ed71df48f6dcf9c8171204053e15b63d724 | celula 021 x O1-d (l.110); T-225 concluida |  |
| CSV-T-225 | research/tarefas/T-225/outbox/tabelas/familia-x-afirmacao.csv | c542beb2569b12b052215cf8ee04c463d34cc043dc1ba0d8ffbca5e42a4eadd8 | linha O1-d do CSV; T-225 concluida |  |
| TAB-T-225-CONTAGEM | research/tarefas/T-225/outbox/tabelas/tabela-contagem.txt | 02b885a67d9705404cd1ebe3c4d6b879d665dfd4e0192d62275a55cb4d61fd3b | contagem por classe de T-225 |  |
| bundle:efdcf614-e4a6-4a33-96ba-8ae0425bf73e:instrucoes | research/tarefas/T-225/bundle/instrucoes.md | 295bcbbb0651db297f4c893103b237d042e76e4df6ac26401a0c662a9f28d9dc | definicao pre-registrada das cinco classes (l.94-106) |  |
| T-225 | research/tarefas/T-225/tarefa.md | 75b4635135d9077d3473cc20a9f2a9ef69a9dbc25f121c1dc271077b1bdcefc4 | criterio de morte de T-225 |  |
| RC-T-225 | research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md | 714e18c75ebb200ca0159ae150e5529e12f2be8ab3a83635fcc2dacd2d91e0b1 | parecer de merito de T-225 (A4, A5; O1-d complementada) |  |
| EXT-OAM-021a | fontes-t225/openai-math/excertos/021a.excerto.txt | 291e9a1193047b5a11bd2db7298a2e4939e7eed8cda1fb9e03f99a3ac3c4e586 | 021a: atribuicao a Iwaniec (l.77-85), ref. [29] Ziller (l.109-121): [LIDO — excerto] |  |
| EXT-OAM-LEAN-021 | fontes-t225/openai-math/lean-docs/021.md | 506a0d11753aa56926eb456406fcf975c17c0e604c3248c2500485825860f7a6 | estado de verificacao Lean da familia 021 |  |
| EXT-T225-README | fontes-t225/README.md | a36aef0c249761a9cf790f696f06aaeb84293bbd64cfafcf5eca80040dd7d3d8 | proveniencia das fontes externas e regra mecanica dos excertos |  |
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | 0611ced4f3c51f9dc3aabff7c8eb7eb83a39183f6b6cd0a5dd54329dd2687473 | superficie de escrita do legado (overlay) |  |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 36dcc763686baa872107b1cd8459a8852d116a0184882adb76a64c0756a65c9c | fases preparada/validada e o que cada uma autoriza |  |


## Exclusoes

| caminho | motivo |
|---|---|
| research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md, PSQ-primos-gaps-resumo.md, PSQ-complexidade-np-bacias-crt-resumo.md (e os .log.md) | lado research/ de entidade em fase validada: a origem legada e a autoritativa e ja esta congelada (guarda de dual-write). Estrutura e pontos de insercao transcritos nas instrucoes §2 |
| research/tarefas/T-226/outbox/codigo/ e T-226/bundle/ | resultado.md e tabelas bastam; os integrais (pdftotext) dos quatro artigos nao estao no repositorio por licenca (T-226 prova-contexto); o executor nao reabre fonte externa |
| research/tarefas/T-227/outbox/codigo/, T-227/bundle/, propostas.md e como-regenerar.md | a nota de T-227 e o resultado dela bastam como modelo; as razoes vem de verifica-t227.txt |
| research/tarefas/T-225/bundle/ (exceto instrucoes.md), T-225/outbox/codigo/, propostas.md e demais tabelas | so a classe das celulas e as definicoes das classes sao objeto; as demais celulas nao mudam |
| research/tarefas/T-228/ | nota sobre sigma > 7/8 (003), outro objeto; usada so como precedente de forma (descrito nas instrucoes §2, nao incorporado) |
| research/tarefas/T-231/, T-233/ a T-238/ | tarefas paralelas, fora do objeto (instrucoes §6) |
| research/oportunidades/OP-877, OP-882, OP-884, OP-885, OP-887 | OP-877 ja executada em T-227; as outras tratam de assuntos fora da lista do objeto (instrucoes §6) |
| fontes-t225/openai-math/ (demais familias, comparator/, formalization-extrato.yaml) | so a familia 021 toca Jacobsthal; o estado Lean usado vem de lean-docs/021.md |
| fontes-legadas/brain/ROADMAP.md, LOG_PESQUISA.md e ROADMAP_PROXIMOS_PASSOS.md da Frente C | nao tocam K_crit(97) nem Iwaniec nos trechos-alvo; LOG/ROADMAP so existem no historico git (OP-884) |
| artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex | versao LaTeX do artigo de bacias; nao e alvo de nenhuma das tres OPs |
| fontes-legadas/ (demais arquivos) | classe em bloco (OP-367): o objeto sao os tres textos legados listados e o draft; o resto do acervo nao e consultado |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| corpo de Iwaniec 1978 (Demonstratio Math. 11, 225-231) e de Iwaniec 1971 (Acta Arith. 19, 1-30) | nunca lidos por ninguem neste projeto; ficam como vao. A atribuicao a Iwaniec nas notas e de terceiros (021a, Costello-Watts, Hajdu-Saradha) |
| Hagedorn 2009 (Math. Comp. 78) e os publicados de Math. Comp. (Hajdu-Saradha 2012, Costello-Watts 2015) | HTTP 403 em T-226; vao registrado em OP-887 |
| integrais pdftotext dos quatro artigos de T-226 | nao estao no repositorio (licenca); o bundle recebe so os extratos com sha256 do integral no front matter |
| LOG_PESQUISA.md l.5-6 da Frente C | so no historico git (OP-884); nao e necessario para estas tres notas |
