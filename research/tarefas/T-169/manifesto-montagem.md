---
id: montagem:T-169:44e6b63d-6289-4d1f-b904-6fd9f99a44df
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-16
atualizado_em: 2026-09-16
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-169
papel: agente-cientifico
tarefa_sha256: f627e74745456ae9214cc4b3da5ec75d939c132b98e87cd58f2b2a643a7164f2
tarefa_contrato_sha256: 3f0c38cbc82388f07b59f290499ec2befd87689f5a846bedbf922e0ac8a45f19
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-169

## Instrucoes

Proposta pelo executor de T-124, confirmada por agente-2. Motivo declarado: `RES-T-121` sec. 8 diz por escrito que o registro daquela falha e *"o argumento a favor de atacar a variancia (mais seeds ou mais conjuntos)"*, e `RES-T-124` sec. 6 e a primeira medicao dos **quatro** conjuntos — mas de `fneg2`, nao de `f19`. Para `fneg2` o `sd` entre os quatro ficou entre `0,0018` e `0,0092`, e o `|D1-D2|` entre `0,0005` e `0,0112`: os dois conjuntos que decidem **nao** eram um par especialmente ruim, e a amplitude max-min sobre os quatro (`0,0048` a `0,0250`) e da mesma ordem do `|D1-D2|` que o criterio usa. **O ganho concreto:** o instrumento ja aceita `desloc` e ja esta conferido verbatim; os quatro conjuntos ja estao definidos e a identidade `desloc = 0` ja esta conferida contra `medirBlocos`. A medicao custa o replay — nesta maquina, `0,6 s` de parede para os quatro conjuntos das quatro estatisticas. **O que se perde ao nao fazer:** `RES-T-124` fechou a atribuicao pelo lado de `P25` (o mergulho e do `argmax`), mas **nao** mediu se o mergulho de `f19` e estavel — e a proxima tarefa que quiser localiza-lo continua sem saber se o obstaculo e variancia de seed ou variancia de conjunto. Esta separa as duas. CRITERIO DE MORTE: se o `argmin` de `f19` cair em `k` diferente em dois ou mais dos quatro conjuntos, ou se o desvio-padrao de `f19` entre os quatro conjuntos no degrau de maior desvio for maior que a profundidade `0,0075` que `RES-T-121` sec. 3.1 mede, entao mais conjuntos **nao** localizam o minimo de `f19` e a tarefa **falha** — e o registro dessa falha e o argumento de que o problema nao e o numero de conjuntos e sim o numero de seeds por conjunto. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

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
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| T-114.outbox.cadeia-congelada | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | A UNICA ENTRADA DE DADO. 1.296 linhas, 57.505 B, 114 tarefas. `carregarCadeiaCongelada` (dentro de COD-T-124) confere este sha256 antes de qualquer conta e aborta se divergir. T-114 esta `concluida`: imutavel |  |
| T-114.outbox.medicao | research/tarefas/T-114/outbox/tabelas/medicao.txt | 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964 | saida bruta nao perturbada de T-114. `saidaNaoPerturbada`/`verificarGroundTruth`, dentro de COD-T-124, conferem contra ela linha a linha — o nivel 6 de ground truth que esta tarefa reproduz antes de medir `f19` |  |
| COD-T-124 | research/tarefas/T-124/outbox/codigo/medir-p25.js | b646f2f14a5a80f5a4046e1f5a99107a0868cc341d37046aa209b0a8fe87f347 | **O INSTRUMENTO DESTA TAREFA**, 95.332 B, `module.exports` no fim do arquivo. Ja exporta `carregarCadeiaCongelada`, `medirGrade`, `GRADES` (com os grades `S19`/`S20`), `ESCADA` (cinco degraus, razao raiz de 2), `ordenar`, `medirBlocosDesloc` (aceita `desloc`), `CONJUNTOS` (D1/D2/I3/I4 ja definidos com os deslocamentos 0/4.000/8.000/12.000), `sdPop`, `extremos`, `criterio`, `F19_D1`/`F19_D2` (ground truth de nivel 3, os cinco valores publicados de `f19` em D1 e D2). Esta tarefa **requer o modulo e chama as funcoes que precisa**; nao chama `main()` nem as rotinas de conferencia de verbatimidade herdada (`conferirVerbatim*`), que ja foram executadas e publicadas por RES-T-124 — ver Exclusoes |  bloqueada |
| RES-T-124 | research/tarefas/T-124/outbox/resultado.md | 15fb9a05fb4a0ce4c267e24b8217471d285df3908732b786d7213129c3cc9cab | a entrega que fixou `fneg2` como primaria (sec. 3.1) e mediu a dispersao entre os quatro conjuntos so para `fneg2`/`m25`/`med25`/`fneg` (sec. 10-14). Secao 12.1 publica o veredito do criterio de morte sobre `fneg2`: `D=0,0230`? nao — os valores de `fneg2` sao outros; e o padrao D/P/k_D que esta tarefa reaproveita para `f19` |  bloqueada |
| RES-T-121 | research/tarefas/T-121/outbox/resultado.md | 6723f9e94cd31d4f31c7fabfebc2bcdbb7aa83f4ad3c40ae5fe9dcb650d5a38e | a fonte da PROFUNDIDADE `0,0075` que o criterio de morte desta tarefa importa (sec. 3.1: `0,2025-0,1950=0,0075`, o lado raso do minimo em D1) e do desvio `0,0230` entre D1 e D2 (sec. 7.1) que motivou esta tarefa. `f19` la e so D1/D2; I3/I4 sao NOVOS aqui | falhou |
| RC-T-124 | research/revisoes/RC-T-124-o-piso-de-deteccao-de-q1-e-fixado-pela-tendencia-e-nao-pelo-.md | 8fe35545916fba1e1245e6fb8e153ccc00bb743c664b4deeac3743cdc748b0f2 | parecer `bloqueante`, **estado `resolvida`** (nao trava esta montagem). Achado 2 JA MEDE, contra RES-T-124: *"f19 tambem reprova a regra dos dois conjuntos (argmin k=3 em D1, k=2 em D2)"* — o D1/D2 desta tarefa NAO e achado novo, e reproduzi-lo como novo seria publicar como medicao inedita o que este parecer ja mede |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-121/outbox/codigo/localizar-minimo.js | nao requerido em tempo de execucao: COD-T-124 (o instrumento desta tarefa) ja carrega sua propria copia de `ordenar`, `medirBlocosDesloc`, `ESCADA`, `GRADES`, `CONJUNTOS` etc.; so seria lido se esta tarefa chamasse `conferirVerbatim121`, o que ela nao faz (ver COD-T-124 acima) |
| research/tarefas/T-115/outbox/codigo/perturbar-argmax.js | idem: so lido por `conferirVerbatim115`, nao chamada aqui |
| research/tarefas/T-117/outbox/codigo/medir-travessia.js | idem: so lido por `conferirVerbatim117`, nao chamada aqui |
| research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js | idem: so lido por `conferirVerbatim`, nao chamada aqui |
| research/tarefas/T-115/outbox/tabelas/medicao.txt | so lido por `lerMedicaoT115` (ground truth de nivel 5a de T-121/T-124, sobre a escada de nove amplitudes); esta tarefa nao remede essa escada e reaproveita o veredito ja publicado por RES-T-121/RES-T-124 sobre ela |
| research/tarefas/T-117/outbox/tabelas/medicao.txt | so lido por `lerMedicaoT117` (ground truth de nivel 5b); mesmo motivo acima |
| research/tarefas/T-121/outbox/tabelas/medicao.txt | ground truth de nivel 1/2/4 de T-124 (35 celulas de `fneg` e os cinco totais de `P25<0`); esta tarefa nao mede `fneg`/`P25` — mede `f19`, cujo ground truth de nivel 3 (`F19_D1`/`F19_D2`) ja esta congelado como constante dentro de COD-T-124 e e conferido diretamente contra ele, sem precisar do texto bruto |
| research/tarefas/T-117/outbox/resultado.md | citada por COD-T-124 (`MIN_PUBLICADO`, `INCERTEZA_SEED`) so como comentario/constante, nao lida em tempo de execucao; o numero relevante para esta tarefa (`0,0075`, `0,0230`) vem de RES-T-121, ja incorporada |
| research/tarefas/T-121/outbox/propostas.md | prova que o objetivo de T-124 veio sem deriva da proposta do executor de T-121; nao alcanca `f19` em I3/I4, que e o que esta tarefa mede |
| research/tarefas/T-124/outbox/propostas.md | idem, um nivel abaixo na cadeia de propostas; nenhuma delas discute I3/I4 ou `f19` |
| research/revisoes/RC-T-121-o-guarda-de-aritmetica-de-intervalo-nao-pode-devolver-forcad.md | achados sobre `limiteIntervalo`/`guardiaForcado` e erro binomial `0,0079`; nenhum dos dois entra no calculo de `argmin`/`sdPop` desta tarefa |
| research/revisoes/RC-T-117-o-piso-de-sorteio-de-0-2507-nao-e-piso-nem-saturacao-a-assin.md | achados sobre C-sat e a sentinela do pre-registro de RES-T-117; esta tarefa nao mede C-sat nem republica aquele pre-registro |
| research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | achado sobre a caracterizacao do episodio S19/S20 (parada de agenda x inundacao de fila); esta tarefa mede sobre S19 e NAO alcanca esse achado, e nao o enfraquece — mesma leitura que RES-T-124 sec. 12 ja registrou |
| research/revisoes/RC-T-115-o-resultado-governante-de-0-05-h-e-deterministico-por-aritme.md | achados sobre `limiteIntervalo` (origem) e sobre RES-T-115 sec. 5 ter descartado a coluna `P25<0`; nenhum dos dois e usado por esta medicao de `f19` |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
