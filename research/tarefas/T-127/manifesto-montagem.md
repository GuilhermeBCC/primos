---
id: montagem:T-127:aa4e0bef-778d-44d7-89bb-f4e54d0741ca
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-05
atualizado_em: 2026-10-05
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-127
papel: agente-cientifico
tarefa_sha256: 4e59951b5926a697cbb63ea5fb119026d2f83e694abbb2060323900e3c07fef1
tarefa_contrato_sha256: 661ca5a0feb4314100255a10c353276fb7839129ccf4f6eef022f9abd1dc35bc
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-127

## Instrucoes

ORIGEM: ordem do dono em 2026-08-31 ("completar os dossies"). Medido nesta data: o `REGISTRY`
tem 80 claims e `research/evidencias/brain/` tem 70 dossies de claim (mais 13 de retratacao).
A diferenca sao 10, e esta tarefa cobre 8 deles.

OS DOIS QUE FICAM DE FORA, e por que: `C-012` e `C-013` estao sob CONTRADICAO VIVA do proprio
`REGISTRY` — a prosa da fronteira F-02 diz "Claims retratados: C-012, C-013" e a tabela diz
`retracted` e `partial`. Esta registrado em `OP-020` desde 2026-08-12 e o criterio de morte de
la e explicito: escolher entre as duas afirmacoes e revisao cientifica do dono, nao conserto de
registro. Preparar dossie para eles agora transcreveria uma das duas versoes e daria a
aparencia de que a escolha foi feita. NAO os prepare.

FERRAMENTA, um ato so por claim:
`node research/ferramentas/migrar.js prepare-claim --claim C-0XX --tipo-enunciado <t> --rigor <R> --originalidade <o> --modos <m1,m2>`.
Ela le o `REGISTRY`, escreve o dossie em `research/evidencias/brain/C-0XX/evidencia.md`, grava
os tres digests legados e ACRESCENTA a linha em `research/migracao/propriedade.md`. Conferido
em 2026-08-31: a ferramenta funciona (`compare-claim --claim C-097` devolve `ok: true`).

COMO DERIVAR A CLASSIFICACAO, e o limite dela: o vocabulario esta em
`research/taxonomia/enunciados.md` e `research/taxonomia/estados.md`. Derive do que a celula do
`REGISTRY` declara e do artefato que ela cita — nao do que voce acha que o claim deveria ser.
Dois avisos medidos: (1) `C-112` nasceu em 2026-08-21 da divisao de `C-097` e e `no_go`
(barreira espectral para SRGs cospectrais de mesmos parametros), com `depende_de C-097` — o
escopo correto esta na celula, ja corrigido, e e mais estreito que o enunciado antigo;
(2) `C-020` teve a celula `Evidencia` reescrita em 2026-08-21 e o achado 3 de `RC-C-020`
continua de pe: o verbo "governa" afirma causalidade que evidencia de correlacao nao autoriza —
isso limita `estado_epistemico`, e esta escrito na propria celula.

HARNESS, e o limite dele NESTA tarefa: `research/ferramentas/harness/motor.py` confere claim
dando o estado da arte como `corpus` e o claim como `destino`, e `no_verified_path` e candidato
a retratacao. Isso vale, e NAO e desta tarefa: preparar e TRANSCREVER o legado verbatim, e um
veredito do harness nao pode mudar o que se transcreve — mudaria, e ai a fase `preparada`
deixaria de ser verbatim. Se voce rodar por conta propria e der `no_verified_path` em algum dos
8, registre como oportunidade e seja explicito que e relativo ao corpus declarado; a decisao de
retratar e de outro papel, na fase `migrada`.

ENTRADAS POR CAMINHO: `fontes-legadas/brain/REGISTRY.md` (as 8 linhas);
`research/schemas/evidencia.schema.md`; `research/taxonomia/enunciados.md`;
`research/taxonomia/estados.md`; os pareceres `research/revisoes/RC-C-020-*.md` e
`RC-C-043-*.md`, que estao `resolvida` e cujas notas de encerramento dizem o que ficou de pe.

O QUE NAO FAZER: nao preparar `C-012` nem `C-013`; nao mudar fase para `migrada`; nao completar
as 7 secoes (isto e preparacao, e a fase `preparada` e transcricao — completar e o objeto da
tarefa piloto de `C-074`); nao escrever em `fontes-legadas/`; nao promover nem retratar nada.

CRITERIO DE ACEITACAO: a entrega lista, claim a claim, a classificacao escolhida e de ONDE ela
foi derivada; traz a saida de `compare-claim` para cada um dos preparados; nomeia as pendencias
que sobraram; e fecha com `validar.js` passando.

REENTREGA (remontagem de 2026-10-05, etapa 0 por agente-4). O escopo foi fixado pelo diretor (agente-3) no evento 000010 desta tarefa, congelado em arquivos/: (1) os 5 dossies ja preparados (C-043, C-092, C-093, C-094, C-112) ficam como estao, com compare-claim reexecutado; (2) C-083 e C-044 continuam pendencias nomeadas, mas com o motivo correto: artefatos recuperaveis em 329f324e^, derivacao delegada a T-193 - remover 'ausente do disco'/'nenhum artefato existe em disco' de resultado.md e classificacao-derivada.tsv; (3) responder aos achados 2, 3 e 4 de RC-T-127; (4) C-020 segue fora desta tarefa, e o diretorio research/evidencias/brain/C-020/ precisa ter destino declarado na entrega. NAO derivar rigor nem modo_sustentacao de C-083 ou C-044 nesta tarefa, e NAO executar prepare-claim para nenhum claim: os 5 dossies ja existem e a reentrega e de texto e de conferencia.

NOTAS MEDIDAS NA MONTAGEM (2026-10-05, no repositorio, antes do congelamento; o executor as usa como dado e pode tentar refuta-las pelo que o bundle traz):

N1. Digest LF dos 5 dossies, por `tr -d '\r' < research/evidencias/brain/<C>/evidencia.md | sha256sum`: C-043 3762ff17ee2579c7995baac9da3a2e5d2085ed5e0e0023861eb6f6333d979fdc; C-092 61998ba773e8defab4478d1e41344e433b0f0f1d3636870fdb22da9d02dccee2; C-093 8207e83d4327db3e15adacc680861151f777ab49c6a27b95043de5c4aa889ffc; C-094 66108f50d2b8abd9108bf24747f90acd6b9de532906faaa8d24c7f4b9cfa1cb5; C-112 68cf2a175f5f6fd1f543a6ea9bc0b0a014d3278134601707e44f19415e321690. Sao os mesmos cinco valores da secao 1 da entrega anterior (RES-T-127, congelada).

N2. `grep -n "^| C-[0-9]" research/migracao/propriedade.md` devolve 75 linhas; C-043, C-092, C-093, C-094 e C-112 estao nas linhas 701 a 705. `grep -c "C-020" research/migracao/propriedade.md` devolve 0.

N3. `ls research/evidencias/brain/C-020/` devolve evidencia.md (10578 bytes) e evidencia.log.md. O log tem 4 entradas: 1 = criacao por prepare-claim em 2026-09-06 (origem T-127); 2, 3 e 4 = T-175, 2026-09-10 (estado_epistemico rebaixado a apoiado_parcialmente, tipo hipotese_experimental e rigor R2 mantidos, e duas correcoes de texto). `grep -m1 estado_operacional research/tarefas/T-175/tarefa.md` devolve concluida. `grep -m1 '^estado:'` devolve encerrada para OP-627 e aceita para OP-629 (sem tarefa). T-175/tarefa.md, T-175/outbox/resultado.md, OP-627 e OP-629 estao congelados em arquivos/.

N4. `git ls-tree -r --name-only 329f324e^` (329f324e^ = 4dcad5c430476578a5aa6779f8776a7ff8592e62; 13512 caminhos) lista, por nome de arquivo, os 8 artefatos que o manifesto anterior declarou nao resolvidos: np_cm_transition.cpp (legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/ e legacy/labs/curvas_elipticas_schoof/codigo/); resultados_np_cm_transition_2026-05-15.md; auditoria_r_crivo.cpp (legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/); CONJECTURA_REPULSAO_FORMAL.md (legacy/labs_archive/ramsey_paley_clique/docs/); 08_super_chebyshev_bounds.py, 16_kummer_cumulative_valuation.py e 19_squarefree_binomial_density.py (cada um em legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/ e em legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/); TEOREMA_COMPLETUDE.md (legacy/labs_archive/ramsey_isomorfismo_5v/). Nenhum foi lido nesta montagem: so a existencia do caminho na arvore foi medida. C-044 nao cita caminho.

N5. Erro do manifesto anterior achado nesta montagem: resultados_np_cm_transition_2026-05-15.md esta HOJE em disco em fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/ (`ls` devolve 4557 bytes; `git log` mostra a entrada no commit e11181c3, 2026-08-26) e e entidade declarada PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15, fase validada (propriedade.md linha 244). A linha do manifesto anterior que dizia 'zero ocorrencias sob fontes-legadas/ em 2026-09-01' para esse arquivo estava errada. Ele so interessa a C-020, que nao e desta tarefa; nao foi incorporado.

N6. `grep -m1 estado_operacional`: T-160 falhou; T-193 bloqueada. `grep -m1 '^estado:'`: OP-742 em_tarefa, OP-768 aceita, OP-576 aceita.

N7. `grep -n` no resultado anterior devolve 'ausente do disco' na linha 194 e 'nenhum artefato existe em disco' na linha 321; em classificacao-derivada.tsv a linha 5 e a de C-083. O executor confere de novo com busca-literal.js e procura variantes (por exemplo 'nao existe em lugar nenhum', '8 de 8') antes de declarar a limpeza feita.

N8. O bundle anterior (bundle:357c320a-5efc-4640-af0a-55ff7b0b1d29, 2026-09-02) e o manifesto de montagem dele foram movidos para o scratchpad de agente-4; estao rastreados em git (ultimo commit 2f96a22c).

CRITERIO DE ACEITACAO DA REENTREGA (medir, nao concordar): (a) saida integral de `node research/ferramentas/migrar.js compare-claim --claim <C>` reexecutada para os 5, gravada em outbox/tabelas/compare-claim.json, e digests LF reconferidos contra N1; (b) resultado.md e classificacao-derivada.tsv sem afirmacao de ausencia generalizada: toda afirmacao de ausencia diz o que foi medido e onde (zero ocorrencias sob fontes-legadas/ em 2026-09-01; caminho presente em 329f324e^ por N4; o erro de N5), com a busca-literal que confere que nao sobrou variante; (c) para cada achado 2, 3 e 4 de RC-T-127, o que mudou e em que secao; (d) destino declarado do diretorio research/evidencias/brain/C-020/, dizendo o que esta medido em N3 e o que falta (linha em propriedade.md, porta de retirada de OP-629); (e) `npm run research:preflight` rodado no fecho, com a saida exata. A pendencia de C-083 e C-044 sai com motivo 'derivacao delegada a T-193 (bloqueada por OP-768)'; se o executor achar no bundle razao para outro motivo, escreve a razao e nao deriva os campos.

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
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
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
| RC-C-020 | research/revisoes/RC-C-020-evidencia-declarada-e-uma-frase-nao-um-artefato.md | 2290545f40180e4617a5dc7b362fca54ba60d96435b64f6f0e37caba2a7dc1ce | parecer nomeado em ENTRADAS POR CAMINHO; achado 2 prescreve o tipo de C-020 |  |
| RC-C-043 | research/revisoes/RC-C-043-o-numero-nao-se-sustenta-mas-a-auditoria-que-o-contesta-tamb.md | 29ad90ca389134abaad2faef4c94bca73f3b8af14e05918ebf6f01a7e7febc4e | parecer nomeado em ENTRADAS POR CAMINHO; fixa R2 de C-043 e o achado 3 aberto |  |
| PRP-PROPOSTAS-ARQUIVADAS-P-012-KUMMER-CARRIES-FATORACAO-BIPARTIDA-PROPOSTA | fontes-legadas/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md | 3c27edfa8cd1d5ed4cb628a2b12d5ce7a27aee0e461b3e533927dbe93434e13b | auditoria P-012 citada pelas celulas de C-092, C-093 e C-094 |  |
| ENT-T-009 | research/entregas/T-009-c-020.md | 9f6f82441e6fbdb18fce6d903e2a9f6515fc40cd97e6d3bfeb5819d20315b017 | entrega citada pela celula de C-020 |  |
| ENT-T-011 | research/entregas/T-011-c-097.md | ed09421a28a532c5081fc8f336537c337fe78efc86b2ea2ec775ee50d3cfa2f3 | entrega citada pela celula de C-112 (escopo e rigor sugerido R2) |  |
| RC-T-127 | research/revisoes/RC-T-127-os-artefatos-que-a-entrega-declara-ausentes-do-disco-estao-n.md | 23b8050350195d94c738b95f65355c8e3a9217a4adc5ee0cbb63db5d746f8133 | parecer de merito da entrega anterior (resolvida); achados 2, 3 e 4 a responder na reentrega |  |
| research.tarefas.T-160.outbox.resultado | research/tarefas/T-160/outbox/resultado.md | 8ec515102454453b855d1e792cc0b022abd7117d415bd3e84332ad990eb47118 | pedida pelo evento 000010: tentativa anterior de derivar C-044/C-083 (T-160 falhou, imutavel) | falhou |
| RC-T-160 | research/revisoes/RC-T-160-docs-conjectura-repulsao-formal-md-e-os-tres-artefatos-de-c-.md | 29ada8f6a09e0499298db94627f9ec06791468b489fb27ead702b7efcee4e6a2 | pedida pelo evento 000010: parecer que mediu os artefatos de C-083/C-044 no git |  |
| T-193 | research/tarefas/T-193/tarefa.md | 9dbe8e76ca115d4c238ec5021bc35abd8c8aae16c017cbed062d87cdf2940c07 | pedida pelo evento 000010: tarefa a que a derivacao de C-083/C-044 foi delegada |  |
| OP-742 | research/oportunidades/OP-742-busca-de-existencia-de-artefato-em-t-160-varre-so-o-working-.md | adc8cbc86b9b01291c936afaa2075b2bf8afbea1c223df6d773543b9d70bb4bd | origem de T-193 |  |
| OP-768 | research/oportunidades/OP-768-t-193-exige-git-show-apos-congelamento-mas-proibe-copia-no-w.md | 44fa457564b4f739ccb4430c1c491b33b54b598305afe03c7939688c0f903422 | bloqueio vigente de T-193 |  |
| OP-576 | research/oportunidades/OP-576-a-exclusao-de-legacy-levou-1504-dos-1509-arquivos-de-codigo-.md | 60c12859771b45d3e1666174418504fe4834a498568b3b73df077ef2c796ac8a | causa raiz anexada por RC-T-127 e pelo evento 000009 |  |
| RES-T-127 | research/tarefas/T-127/outbox/resultado.md | 792cbc8ea950336a3e293f243eeb34a763e6cbc06610745e977020a6390f7750 | entrega anterior desta tarefa, objeto da reentrega | montando_contexto |
| PROP-T-127 | research/tarefas/T-127/outbox/propostas.md | 792e11de56d0335a21848ac45f9022f3acfb797f37807edc55842504dde971d4 | propostas da entrega anterior, ja decididas (OP-627, OP-628, OP-629, T-160) | montando_contexto |
| artefato:research/tarefas/T-127/outbox/tabelas/classificacao-derivada.tsv | research/tarefas/T-127/outbox/tabelas/classificacao-derivada.tsv | 42b2018ee09c7c6f27fe2bb9bde0189d23c1501725ad715f43a2e3d201da1271 | pre-registro de classificacao da entrega anterior; linha de C-083 a corrigir | montando_contexto |
| artefato:research/tarefas/T-127/outbox/tabelas/compare-claim.json | research/tarefas/T-127/outbox/tabelas/compare-claim.json | 5f9fbfd0a50af6c10baeeab6cc4f7e29fe0ffe69376718b8198383e53a263179 | saida de compare-claim da entrega anterior, a comparar com a reexecucao | montando_contexto |
| 26676d6c-8387-4284-84a7-5e988252c06f | research/tarefas/T-127/eventos/000010-tarefa-transicao.md | 8e5267957212a0f146120ab0424316fbe2fc95165adbbd2db788618ea117d7ef | motivo do diretor que fixa o escopo da reentrega |  |
| AUD-REGISTRY-79 | research/evidencias/externas/AUD-REGISTRY-79-artefatos.md | 50ffa8bf35dfab72758022ca1eb7b72ee28e322877a02da5f24d166b9890a9c3 | RC-T-127 achado 3: auditoria de 2026-08-12 que as secoes 5 e 7 anteriores chamaram de teste que falta |  |
| MED-C093-omega-central-2ln2 | research/evidencias/externas/MED-C093-omega-central-2ln2.md | 410aa05a5bf83503032eaa080e4abf0ae4b959fcbabad54df0ea2704f81e5013 | RC-T-127 achado 3: medicao sobre C-093, cujo rigor foi derivado por eliminacao |  |
| PREC-C093-item7-xylouris-2007 | research/evidencias/externas/PREC-C093-item7-xylouris-2007.md | dfa0abb753ddf595cd025e25b122c2ba4b1446e0700f9044b5f3992fbd25077d | RC-T-127 achado 3: precedencia do item 7 de C-093 |  |
| T-175 | research/tarefas/T-175/tarefa.md | 4703b715240a2ed738f9a4349b581056976007e8b36db43bf87a926f08727708 | tarefa que reclassificou o dossie de C-020 (item 4 do escopo) |  |
| artefato:research/tarefas/T-175/outbox/resultado.md | research/tarefas/T-175/outbox/resultado.md | da394709a6edea153a555e7174b3c93ff14a5d7c9b4595eee945946ba26df781 | entrega de T-175 (concluida): estado do dossie de C-020 e nota de que ele segue sem linha em propriedade.md |  |
| OP-627 | research/oportunidades/OP-627-preparar-c-020-colide-com-rc-c-020-achado-2-estado-epistemic.md | b34782c751c07fd91b22dd7112c4cf29c2f1c3f02be78e9c031fa2b95c9350d5 | pendencia de C-020 (encerrada por absorcao em T-175) |  |
| OP-629 | research/oportunidades/OP-629-migrar-js-nao-tem-porta-de-retirada-dossie-escrito-por-prepa.md | b10cdf2aae25161d87817478455122780b9dfbebf0fd8a9dfca9e912d1c0635b | porta de retirada ausente em migrar.js (aceita, sem tarefa) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/evidencias/brain/C-020/ | entidade C-020 sem linha em propriedade.md (N2): incluir caminho research/ de entidade nao registrada reivindicaria autoridade do lado research/ sem registro (OP-025). O estado dele entra pelas notas N3, por T-175 (tarefa e resultado) e por OP-627, congelados |
| research/evidencias/brain/C-043/ C-092/ C-093/ C-094/ C-112/ | projecao research/ de entidades em fase preparada, cuja autoridade e fontes-legadas/; incluir os dois lados seria dual-write. O executor confere os dossies por compare-claim (comando) e pelos digests de N1 |
| research/evidencias/brain/ (demais diretorios) | dossies de outros claims e retratacoes; nenhum e objeto desta tarefa |
| research/evidencias/externas/ (AUD-ZETA23-impacto-nos-claims.md, MED-C081-omega-exato-ate-1493.md, MED-C108-razao-ate-1e6.md, ZETA23-anthropic-dois-tercos-linha-critica.md e os 7 .log.md) | RC-T-127 achado 3 pediu que a pasta aparecesse aqui: 3 dos 7 documentos (AUD-REGISTRY-79, MED-C093, PREC-C093) entram; os outros 4 tratam de C-081, C-108 e da hipotese zeta 2/3, nenhum dos 8 claims desta tarefa; os .log.md sao historico de arquivo sem medicao propria |
| fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md | existe (N5) e so interessa a C-020, que esta fora desta tarefa |
| artefatos de 329f324e^ listados em N4 | so a existencia do caminho foi medida; ler o corpo e derivar campos e de T-193 (escopo do evento 000010), e o papel proibe ler fora do bundle depois do congelamento |
| research/revisoes/ (demais RC-*) | entram RC-C-020, RC-C-043, RC-T-127 e RC-T-160, os unicos nomeados pela tarefa ou pelo evento 000010; os .log.md sao historico sem medicao propria |
| research/tarefas/T-160/ T-193/ T-175/ (exceto os documentos incorporados) | eventos, bundles e codigo dessas tarefas; o evento 000010 pediu so os documentos incorporados |
| research/tarefas/T-127/eventos/ (exceto 000010) | eventos 000001 a 000009 e 000011 sao transicoes cujos motivos estao resumidos em RC-T-127 e no 000010 |
| research/ferramentas/migrar.js | ferramenta executada como comando (compare-claim), nao fonte; mesma razao do manifesto anterior |
| research/ferramentas/harness/ | o veredito do harness nao e desta tarefa (tarefa.md); motor.py sem research-meta |
| fontes-legadas/brain/propostas_arquivadas/ (exceto P-012) | nao citados pelas 8 celulas |
| research/linhagens/ | projecoes research/ de entidades em fase preparada ou validada; os originais de fontes-legadas/ ja estao no bundle (dual-write) |
| research/entregas/ (exceto T-009 e T-011) | nao citadas pelas 8 celulas |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
