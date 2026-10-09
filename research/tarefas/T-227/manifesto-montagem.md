---
id: montagem:T-227:1c452f53-df9c-4e84-a68e-8823eb93694e
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-09
atualizado_em: 2026-10-09
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-227
papel: agente-cientifico
tarefa_sha256: 89ba4eb4e6cf92db45a7f011e2021fdd76e632387d75132790f662ed44f43b74
tarefa_contrato_sha256: e6f067e68c67047d6fa1fb64a3ecb0e7f5ded235e6e801dd399e6fed100812b8
outbox: [resultado.md, como-regenerar.md, nota-datada.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-227

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-09 ('pode seguir' sobre a lista de pendencias da T-225); urgente. Origem: OP-877 (ler inteira). Entradas: research/tarefas/T-225/outbox/resultado.md, RC-T-225, fontes-t225/openai-math (021a), research/evidencias/brain/C-020/, fontes-legadas/brain/REGISTRY.md e os RESUMO.md citados. Registro historico nao se reescreve (AGENTS.md 2.4): nota datada. Nao promover nem retratar claim; se a mudanca exigir edicao de entidade canonica, propor (outbox/propostas.md) e deixar a barra 2.5 decidir. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T227-s1`, 2026-10-09, etapa 0)

Tarefa de registro, nao experimento: ler os textos que carregam `K_crit ≈ 0.43·π(B)²`, decidir pelo
criterio de morte se a escala ja estava declarada como ajuste em faixa finita, e produzir o TEXTO
PRONTO de uma nota datada que a reclassifica, com o lugar exato onde cada copia deve ser aplicada.
O executor NAO aplica a nota: escreve so em `research/tarefas/T-227/outbox/`. Quem aplica na
superficie de escrita e o `revisor-integrador`, depois da barra §2.5.

Obrigatorias: `resultado.md` (veredito do criterio de morte, com trechos verbatim e linha),
`nota-datada.md` (texto pronto da nota, uma secao por superficie-alvo, com o ponto de insercao e a
entrada de historico `.log.md` correspondente) e `como-regenerar.md`. Opcionais: `codigo/*.js`
(conferencia verbatim dos trechos, contas), `tabelas/*.txt`, `propostas.md` (via
`node research/ferramentas/propor.js`).

### 2. SUPERFICIE DE ESCRITA (resolvida na montagem; nao se re-resolve na etapa 1)

`FONTES-E-ESCRITA.md` §2 (congelado): a superficie `legado` e "registro historico | sem reescrita;
apenas overlay/relacao". `MANIFESTO.md` §2 item 2 (congelado): documento historico "pode receber
anotacao ou relacao posterior". Por isso nenhuma copia da nota vai para `fontes-legadas/`.
Propriedade (lida em `research/migracao/propriedade.md` na montagem, congelado tambem):

| texto da OP-877 | entidade | fase | origem autoritativa | lado `research/` (overlay onde a nota se aplica) |
|---|---|---|---|---|
| `complexidade_np_bacias_crt/RESUMO.md:22,37` | PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | validada | `fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md` | `research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md` |
| `primos_gaps/RESUMO.md:22` | PSQ-PRIMOS-GAPS-RESUMO | validada | `fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md` | `research/linhagens/psq/PSQ-primos-gaps-resumo.md` |
| celula de C-020 (`REGISTRY.md:116`) | C-020 | preparada | `fontes-legadas/brain/REGISTRY.md` | `research/evidencias/brain/C-020/evidencia.md` (congelado) |

Os dois documentos PSQ do lado `research/` NAO entram no bundle (guarda de dual-write: a entidade
esta em `validada`, a origem legada e a autoritativa e ja esta congelada). Estrutura deles, lida na
montagem e transcrita aqui para o executor localizar o ponto de insercao: front matter; um bloco de
citacao (`>`) com "Documento migrado — fase `preparada`", origem legada e digest, seguido de um
segundo paragrafo de citacao "Classificação proposta — pendente de confirmação do revisor" (inserido
em 2026-08-31 pelo arquiteto) com cinco campos; uma linha `---`; e o corpo legado VERBATIM. O corpo
verbatim nao se toca. A nota entra como novo bloco de citacao datado entre o bloco "Classificação
proposta" e a linha `---`. Cada documento tem `.log.md` companheiro (tabela append-only `# | data |
papel | origem | tipo_mudanca | motivo | digest_depois`, formato igual ao de
`research/evidencias/brain/C-020/evidencia.log.md`, congelado), com 2 entradas cada hoje.

### 3. FONTES DE `0.43` NO ACERVO (censo da montagem, para citacao)

`node research/ferramentas/busca-literal.js buscar --termo "0.43" --termo "0,43" --em fontes-legadas
--em artigos --controle "0.43 × π(B)²::fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md"`
(motor `rg-harness`, ripgrep 14.1.1 embutido; 778 arquivos varridos, 82 ilegiveis — PDF e PNG de
`labs/sato_tate_vertical_cliques/referencias/` e similares; 92 ocorrencias). Das 92, seis estao em
contexto de `K_crit`/Jacobsthal (filtro por regex `K_?{?crit|π(B)|pi(B)|π²|Jacobsthal|Iwaniec` sobre
o trecho devolvido): `complexidade_np_bacias_crt/RESUMO.md:22`, `primos_gaps/RESUMO.md:22`,
`REGISTRY.md:116`, `brain/ROADMAP.md:152`,
`brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md:72` e a
copia `labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md:70`. As
cinco primeiras estao congeladas; a sexta e excluida como duplicata (ver Exclusoes). A linha `:37`
do RESUMO de complexidade (`Iwaniec (1978)`) nao contem `0.43` e entra pelo mesmo arquivo.

O denominador declarado e "estas consultas, nestas raizes": o censo nao cobre o historico git nem
`research/`. O executor pode refazer a varredura sobre `bundle/arquivos/` e deve tentar refutar a
lista de seis (ex.: grafia `0,43`, `.43`, `0.43π`, em prosa e em LaTeX) antes de usa-la.

### 4. TEXTOS DO MESMO DOSSIE FORA DE `fontes-legadas/` (dados transcritos)

A pasta legada `complexidade_np_bacias_crt/` tinha `LOG_PESQUISA.md`, `ROADMAP_PROXIMOS_PASSOS.md`
e `draft_artigo_fase1.tex`, nomeados como arquivos-chave no proprio RESUMO (linhas 56-59). Nenhum
deles e origem declarada em `fontes-legadas/`. O draft vive em
`artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex` e esta
congelado. Os outros dois so existem no historico git e vao transcritos aqui, verbatim, da ultima
revisao antes da exclusao de `legacy/` (`329f324e^` = `4dcad5c430476578a5aa6779f8776a7ff8592e62`):

- `git show 329f324e^:legacy/brain/pesquisas/complexidade_np_bacias_crt/LOG_PESQUISA.md` (blob
  `5e3d1573b1b432d61f4e480641c3b675eded890b`, 12 linhas). Linhas 5 e 6, verbatim:

  > | 2026-05-13 | **Início da Pesquisa e Fase 1:** Estruturação da pasta `complexidade_np_bacias_crt`. Coleta dos dados do pico de dificuldade. Transição de Fase termodinâmica mapeada com sucesso (explosão de nós no CP-SAT) para os limites até B=97. | Concluído |
  > | 2026-05-13 | **Fase 2 (A Constante de Colapso):** Consolidação dos dados dos CSVs. Descoberta espetacular de que o limite de Jacobsthal (Transição SAT->UNSAT) se comporta como $K_{crit} \approx 0.43 \cdot \pi(B)^2$, confirmando empiricamente que a transição de fase NP Primorial é quadrática e validando os limites teóricos de Iwaniec. Preprint LaTeX atualizado com a Tabela 1. | Concluído |

  Linha 8, verbatim:

  > | 2026-05-14 | **Correção Crítica:** Identificados 3 valores errados de K_crit (B=23,29,31) causados por bug no start_K do orquestrador original (iniciava acima da fronteira UNSAT). Re-coletados todos os dados com validação cruzada contra OEIS A048670. 11/11 valores agora corretos. | Concluído |

- `git show 329f324e^:legacy/brain/pesquisas/complexidade_np_bacias_crt/ROADMAP_PROXIMOS_PASSOS.md`
  (blob `47bed78fa7ccb1d4c6255f242c7cc11e259158f6`, 4541 bytes). Linha 11 e linha 24, verbatim:

  > * [x] **Ação 2:** Varrer limites $B$ variados sistematicamente (ex: calcular para os primos até $B = 30, 40, 50, 70, 97, 130...$).

  >   * *Conclusão:* A muralha NP nas bacias primoriais obedece a um comportamento **quadrático**: $K_{crit} \approx 0.43 \cdot \pi(B)^2$. Isto foi consolidado na tabela empírica e validado analiticamente em alinhamento com a cota do limite de Jacobsthal por Iwaniec (1978).

O criterio de morte fala de "o proprio texto". O executor decide e declara quais textos conta como
"o proprio texto" (no minimo os quatro da OP-877) e trata os demais como textos vizinhos do mesmo
dossie; nao pode trocar um pelo outro em silencio.

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese (de OP-877, aceita em RC-T-225 como proposta 2 de T-225):** os textos da OP-877
  apresentam `K_crit ≈ 0.43·π(B)²` como escala validada analiticamente (Iwaniec 1978), sem declarar a
  faixa finita em que foi ajustada; por isso precisam de nota que os rebaixe a ajuste em faixa
  finita.
- **Predicao:** escrita pelo executor no inicio de `resultado.md`, antes do veredito.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** a tarefa falha se a leitura das fontes
  mostrar que a escala 0.43 pi(B)^2 ja estava declarada como ajuste em faixa finita (B <= 97) no
  proprio texto, sem pretensao assintotica (fonte: trechos verbatim citados na outbox).
- **Estado de execucao:** `passou` se o criterio nao disparar e a nota for produzida; `falhou` se
  disparar (nesse caso a nota nao se escreve e o resultado diz por que).
- **Rigor pretendido:** R1 (leitura com trechos verificaveis; contas de conferencia, nenhuma medicao
  nova).

### 6. CONTROLES E OBRIGACOES DA NOTA

- Todo trecho citado na outbox e conferido verbatim contra o arquivo congelado por script publicado
  (`node`, nunca `grep -i -F`); a saida da conferencia vai para `tabelas/`.
- A nota cita 021a com a profundidade de leitura declarada em T-225 (`[LIDO — excerto: §1–§2 +
  referências + janelas]`, nunca texto completo) e registra o estado de verificacao que as fontes
  declaram (Lean comparator cobre o enunciado; `review: status: unchecked`). Toda afirmacao sobre
  021 e condicional a correcao do manuscrito.
- A nota diz as DUAS leituras (RC-T-225 A4): como lei assintotica com a constante 0.43, 021a
  contradiz; como cota superior de ordem `π(B)²`, 021a confirma. E diz que, segundo 021a (excerto
  l.79), Iwaniec deu ordem `k² log² k` para os k primeiros primos, nao `0.43·k²`.
- A nota nao muda `estado_epistemico`, `rigor`, `legado_status` nem a classificacao proposta: e
  anotacao datada. Se o executor concluir que algum campo precisaria mudar, isso vai para
  `propostas.md`.
- Qualquer razao numerica que a nota publique (ex.: `K_crit/π(B)²` em B = 97) cita o script da
  outbox que a gera e a quantidade exata (razao, nao percentual).
- A relacao `K_crit = j(P_k) − 1` e o valor de `j(P_25)` sao objeto de `T-226` (em paralelo); esta
  tarefa nao os mede nem os afirma alem do que as fontes congeladas dizem.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| SRC-BRAIN-ROADMAP | fontes-legadas/brain/ROADMAP.md | bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52 | fonte cientifica autoritativa |  |
| PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md | fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789 | fonte cientifica autoritativa |  |
| PSQ-PRIMOS-GAPS-RESUMO | fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md | 587bb66fe93ba780fc6ebce3ac48f44487867f49763a99bd43c983136a1bf53e | fonte cientifica autoritativa |  |
| PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md | 39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390 | fonte cientifica autoritativa |  |
| PSQ-BACIAS-COMPOSTAS-INDUZIDAS-POR-CRT | fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md | 23e2fc7e02fe2197d5d0a0109b5dbdb03339aa484dee23129947206b666b2336 | fonte cientifica autoritativa |  |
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
| EVD-A-BRAIN-C-020 | research/evidencias/brain/C-020/evidencia.md | b62b1b4ca1ac1d03e0a2b846047bb64819a9a32e9ae1b36b084f2b2d80ed99eb | superficie-alvo: dossie de C-020 (overlay da celula REGISTRY:116) |  |
| research.historico.evidencias-brain-c-020-evidencia | research/evidencias/brain/C-020/evidencia.log.md | 658b3e1689a37f83fd9b9e076889522e37489ca82c3e5faaf601bd43f714fa25 | historico do dossie C-020: formato da entrada de log da nota |  |
| OP-877 | research/oportunidades/OP-877-rebaixar-k-crit-0-43-pi-b-2-validado-analiticamente-iwaniec-.md | 16d914666b0d2532afd901d1ebb415794947758e801a78cbe537c86e58601640 | origem da tarefa |  |
| RC-T-225 | research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md | 714e18c75ebb200ca0159ae150e5529e12f2be8ab3a83635fcc2dacd2d91e0b1 | parecer que aceitou a proposta 2 e exige a leitura de cota superior (A4) |  |
| RES-T-225 | research/tarefas/T-225/outbox/resultado.md | cbf74fbb5daead5cf08846328df63ed71df48f6dcf9c8171204053e15b63d724 | celulas O1-b, O1-e, O1-f (021 x K_crit); T-225 concluida |  |
| PROP-T-225 | research/tarefas/T-225/outbox/propostas.md | 51f60f660249a4abcef49dbd4728755e5f280b410516b22cdfd9e52f8d7bb542 | texto da proposta 2 de T-225; T-225 concluida |  |
| EXT-OAM-021a | fontes-t225/openai-math/excertos/021a.excerto.txt | 291e9a1193047b5a11bd2db7298a2e4939e7eed8cda1fb9e03f99a3ac3c4e586 | familia 021, Jacobsthal h(k) << k^2/(loglog 3k)^2: excerto mecanico (leitura declarada como excerto) |  |
| EXT-OAM-LEAN-021 | fontes-t225/openai-math/lean-docs/021.md | 506a0d11753aa56926eb456406fcf975c17c0e604c3248c2500485825860f7a6 | escopo declarado da formalizacao Lean da familia 021 |  |
| EXT-OAM-CMP-Jacobsthal | fontes-t225/openai-math/comparator/Jacobsthal.lean | a2fe296ccf4e70242e6ce3db976d236525f7ca823e4a9a5c6fede1335ca0031e | enunciado Lean (comparator) Jacobsthal quadratico |  |
| EXT-OAM-CMP-JacobsthalImproved | fontes-t225/openai-math/comparator/JacobsthalImproved.lean | b1ca82177690ae1d9db59652ca64f126678f5fbe7c08b7a82243c07143f1e80a | enunciado Lean (comparator) Jacobsthal com economia iterada |  |
| EXT-OAM-FORMALIZACAO | fontes-t225/openai-math/formalization-extrato.yaml | 43aa0fe2b366ff1242c96a5bf193100540da7dce4ec7dcb08ce9269c7b24ca0c | estado de verificacao: scope e review status do catalogo Lean |  |
| EXT-OAM-README | fontes-t225/openai-math/README-openai-math.md | 5e8878ee04866f52ec942852552b9c28db278f65691c7ab49a87c9e93a9199fd | procedimento de producao e ressalva de verificacao do release |  |
| EXT-T225-README | fontes-t225/README.md | a36aef0c249761a9cf790f696f06aaeb84293bbd64cfafcf5eca80040dd7d3d8 | proveniencia das fontes externas e regra mecanica dos excertos |  |
| ART-DRAFT-FASE1-COMPLEXIDADE-NP | artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex | 3f2acbd1f1677a3f487c75f4ab1714875a027cd25b51659ebcd130d8447f06a8 | texto vizinho do dossie: razao K_crit/n^2 em n = 6..25 e citacao de Iwaniec |  |
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | 0611ced4f3c51f9dc3aabff7c8eb7eb83a39183f6b6cd0a5dd54329dd2687473 | superficie de escrita do legado (overlay) |  |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 36dcc763686baa872107b1cd8459a8852d116a0184882adb76a64c0756a65c9c | fases preparada/validada e o que cada uma autoriza |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md e PSQ-primos-gaps-resumo.md (e .log.md) | lado research/ de entidade em fase validada: a origem legada e a autoritativa e ja esta congelada (guarda de dual-write). Estrutura do ponto de insercao transcrita nas instrucoes §2 |
| fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md | segunda copia do resultado np_cm; a linha 70 tem o mesmo texto da linha 72 da copia congelada (censo §3). Duplicata |
| LOG_PESQUISA.md e ROADMAP_PROXIMOS_PASSOS.md de complexidade_np_bacias_crt (so no historico git) | nao sao origem declarada em fontes-legadas/ nem existem fora do git; as linhas relevantes vao transcritas verbatim nas instrucoes §4, com blob |
| artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex | versao LaTeX do artigo de bacias; a busca na montagem (`grep -n -E "Iwaniec|K_..crit|pi\(B\)\^"`) so achou o bibitem Iwaniec1978 (l.403-404), sem 0.43 nem escala |
| research/tarefas/T-226/ e research/oportunidades/OP-882-* | tarefa paralela que mede K_crit(97) contra j(P_k); fora do objeto desta (instrucoes §6, ultimo item) |
| fontes-t225/openai-math/excertos/ (demais familias), comparator/ e lean-docs/ de outras familias | so a familia 021 toca K_crit; demais familias nao sao objeto |
| research/tarefas/T-225/bundle/ e demais arquivos de T-225/outbox (tabelas, codigo) | resultado.md e propostas.md bastam; as tabelas de T-225 conferem trechos de outras familias |
| fontes-legadas/brain/pesquisas/ (demais arquivos de complexidade_np_bacias_crt e primos_gaps) | classe em bloco (OP-367): censo §3 sem ocorrencia de 0.43 em contexto K_crit neles; C-021_isomorfismo_crivo_clique.md trata de outro claim |
| research/evidencias/brain/ (demais dossies) | so C-020 carrega a escala 0.43 (celula REGISTRY:116) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-845-indicespropriedade-de-t-155-outbox-indexar-corpus-js-e-medir.md | SRC-BRAIN-REGISTRY | titulo | OP-845 — indicesPropriedade de T-155 (outbox indexar-corpus.js e medir-dedup-t155.js) guar |
| research/oportunidades/OP-877-rebaixar-k-crit-0-43-pi-b-2-validado-analiticamente-iwaniec-.md | OP-877, RC-T-225 | titulo | OP-877 — Rebaixar K_crit ~ 0.43 pi(B)^2 'validado analiticamente (Iwaniec 1978)' a ajuste  |
| research/oportunidades/OP-882-criterio-de-morte-de-t-226-tem-ramo-errado-k-crit-97-257-do-.md | RC-T-225 | titulo | OP-882 — Criterio de morte de T-226 tem ramo errado: K_crit(97) >= 257 do CP-SAT so confli |
| research/revisoes/RC-T-155-r2-indicespropriedade-guarda-um-registro-por-origem-legada-e-89.md | SRC-BRAIN-REGISTRY | titulo | RC-T-155-r2 — indicesPropriedade guarda um registro por origem_legada e 89 entidades divid |
| research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md | RC-T-225 | titulo | RC-T-225 — T-225 passou se sustenta so pela celula O6-a superada na faixa sigma maior que  |
