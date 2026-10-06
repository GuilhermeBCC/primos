---
id: montagem:T-178:696b2a31-f6ef-4936-91ac-1bc38ac2b668
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-17
atualizado_em: 2026-09-17
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-178
papel: agente-cientifico
tarefa_sha256: d677975be589236f54e3a0f8dc34a2d0754a100c724c8bc1037ddf607a5af85f
tarefa_contrato_sha256: 0a0884b36f5c6db37d34815b57d9357cd86de27243a613af1fec6d78df6336c0
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-178

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-693-o-gate-de-tautologia-confere-p-nao-primo-e-nao-confere-se-o-.md (OP-693). Por que vale: **Alinhamento à diretriz 1 (`DEC-009` §7), e é direto:** `DEC-011` §2.b define "resolvido" como Custo estimado pela oportunidade: **Pequeno em texto, médio em rito.** Um parágrafo em `revisor-critico.md` (e, se o integrador NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: 1. **Morre por refutação:** alguém exibe, com arquivo e linha, passo do rito que **já** obriga a    comparação entre enunciado provado e enunciado externo. A medição acima devolve zero; se    estiver errada, esta oportunidade encerra apontando a linha; 2. **A tarefa derivada falha** se o gate for acrescentado e, aplicado a um claim-teste que nomeia    problema externo — o artigo 10 de `artigos/INDEX.md`, marcado *"NÃO SUBMETER"* porque o    teorema-âncora já é conhecido, é candidato natural —, não produzir a linha (3). Gate que não    acha diferença num claim que o próprio acervo já sabe que não resolve RH é recitação; 3. **A tarefa derivada falha** se o gate aceitar paráfrase do enunciado externo no lugar do    verbatim com fonte. Paráfrase é onde a alternativa atingida desaparece: "resolveu    Navier–Stokes" no lugar de "(C) e (D), com força suave". Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Notas da montagem (volta 2, agente-1, 2026-10-06, depois do bloqueio por OP-753 e do reescopo do evento 000006):

1. O Objetivo de `tarefa.md` termina truncado em "com arq". O enunciado falseavel integral esta na secao "Oportunidade" de OP-693, congelada neste bundle em `arquivos/research/oportunidades/OP-693-...md`. O escopo do rito sob teste sao os dois arquivos que ele nomeia, ambos congelados aqui: `research/governanca/papeis/revisor-critico.md` e `research/governanca/protocolos/revisao-critica.md` (este ultimo faltava na volta 1 e entrou por linha manual).
2. Os bytes de origem dos dois arquivos estao em CRLF (medido na montagem com `grep -c $'\r$'`: 278 de 278 linhas em revisor-critico.md e 59 de 59 em revisao-critica.md). Busca por regex ancorada em fim de linha com `busca-literal.js` no motor `auto` pode devolver zero com controle passando nesse tipo de arquivo (OP-846). Se usar regex, use `--motor node` e um controle positivo por consulta.
3. Zero produzido por lista de termos vale "zero hits para estas consultas", nao "nenhum passo do rito". Criterio de aceitacao adicional: tente refutar o zero fora do instrumento - leia os dois arquivos integralmente e confira se ha passo em prosa, sem os termos buscados, que obrigue o critico a comparar o enunciado provado ou medido com o enunciado externo do problema (por exemplo, item que mande conferir o que o claim afirma, o escopo da afirmacao ou o alvo da evidencia). Publique a lista de passos lidos e, para cada um, por que obriga ou nao obriga a comparacao.
4. Os criterios de morte 2 e 3 sao da tarefa derivada (acrescentar o gate). `artigos/INDEX.md` e `artigos/10_rh_primorial_obstructions/` ficaram fora (ver Exclusoes): `montar-contexto.js` nao resolve propriedade para `artigos/`. A linha 19 de `artigos/INDEX.md` aparece transcrita em OP-693 (criterio 2 e ressalva 1 da Decisao). Se a entrega propuser o gate e quiser aplica-lo ao artigo 10 ou a outro claim-teste, isso vai como proposta em `propostas.md`, sem pesquisa fora do bundle; e a edicao de `revisor-critico.md` nao e da outbox desta tarefa.
5. Portao de precedencia rodado na montagem: `node research/ferramentas/portao-precedencia.js buscar --termo "gate de enunciado" --termo "enunciado oficial" --termo "enunciado externo" --termo "problema mirado" --em research/oportunidades --em research/governanca/papeis --em research/governanca/protocolos --controle "gate de enunciado::<OP-693>" --max-hits 400` -> 1737 arquivos varridos, controle passou, 44 ocorrencias: OP-693 31, OP-692 12 (em_tarefa; programa do alvo do milenio, objeto distinto), OP-697 1 (encerrada; cita OP-693 como complementar). Nenhuma oportunidade ou tarefa viva duplica esta. As quatro consultas nao tiveram hit em `research/governanca/papeis/` nem em `research/governanca/protocolos/`: isso e "zero hits para estas consultas" do portao, nao o resultado do Objetivo.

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
| research.protocolo.revisao-critica.v1 | research/governanca/protocolos/revisao-critica.md | 27c2476e5bad8b85542540766f179b7cbb7a1c7b50571ac17b6aca66c1d9a4f1 | linha manual: segundo arquivo do escopo do Objetivo (rito sob teste); ausente na volta 1 (OP-753, evento 000006) |  |
| OP-693 | research/oportunidades/OP-693-o-gate-de-tautologia-confere-p-nao-primo-e-nao-confere-se-o-.md | 96ae0fb408761886a15cf02f941852a00ddba9837a4ccee7f8bf52c2bcea7f2a | linha manual: oportunidade de origem; enunciado falseavel integral (Objetivo de tarefa.md truncado), medicao original e criterios de morte |  |
| DEC-011 | research/governanca/DEC-011-publicacao-retida-ate-um-problema-do-milenio-e-o-caso-navier-stokes.md | 5ed44ca5f5f883bc0683973978dcb8b4564b7bfde9cb61d1a53f9c4b43dd1b53 | linha manual: define "resolvido" (secao 2.b) e o caso Navier-Stokes que OP-693 cita como motivacao |  |

## Exclusoes

| caminho | motivo |
|---|---|
| artigos/INDEX.md | fora de research/ e de fontes-legadas/, sem linha em research/migracao/propriedade.md (grep sem hit na montagem): montar-contexto.js nao resolve propriedade e a linha seria referencia nao resolvida; serve ao criterio 2, que e da tarefa derivada; a linha 19 esta transcrita em OP-693 |
| artigos/10_rh_primorial_obstructions/ | mesma razao de artigos/INDEX.md (README.md, theorem1_proof.md, literatura_17.md, experiments/); claim-teste da tarefa derivada, nao do Objetivo de T-178 |
| research/oportunidades/OP-692-o-acervo-nao-declara-qual-problema-do-milenio-mira-nem-a-rot.md | complementar (programa e escolha do alvo do milenio); o Objetivo mede o rito de revisao, nao o alvo |
| research/oportunidades/OP-753-montar-contexto-js-plan-so-segue-wikilink-e-t-178-nomeia-rev.md | defeito de ferramenta da volta 1; o motivo e a saida estao nos eventos 000005 e 000006, e a parte (b) nao toca o Objetivo |
| research/governanca/FLUXO.md | descreve a sequencia de papeis, nao os passos do parecer de merito; o Objetivo nomeia so revisor-critico.md e revisao-critica.md como escopo |
| research/governanca/DEC-009-diretrizes-primarias.md | citada por OP-693 (diretriz 1, secao 7) so como motivo de valor; fora dos dois arquivos que o Objetivo nomeia como escopo do rito |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
