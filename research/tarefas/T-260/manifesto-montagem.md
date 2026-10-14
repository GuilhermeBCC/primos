---
id: montagem:T-260:c6c5136f-3f0f-47e7-a460-321af90431cc
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-260
papel: agente-cientifico
tarefa_sha256: 15345c932134469de0763d66000f070ac8de08b1f866b93087c328bfe329284c
tarefa_contrato_sha256: 27e30a9a3bbce87c0c5b8623134c102c8857acfaf8cb63b9d9c8d2ab93aeb6e8
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-260

## Instrucoes

Proposta pelo executor de T-257, confirmada por critico-T257-s1. Motivo declarado: T-257 validou o sucessor por forca bruta so ate 4e5 (16891 primos; fonte: tabelas/teste_4e5_sucessor.txt l.5) e por mu a 1e8; o desempate por v3 so atua nas abstencoes de v2 (p=13 e p=181 ate 1e8), logo a faixa onde v3 e exercido e minuscula, e a confianca em v3 em escala vem de uma formula nao relida. CRITERIO DE MORTE: qualquer divergencia entre v3 e a forca bruta nos 2000 primos amostrados (tabelas da outbox); com isso o desempate de T-257 deixa de ter sustentacao fora de p<=4e5 e a clausula de aceitacao "valor de v3 deve estar entre os sobreviventes de v2" passa a ser a unica guarda. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

### Montagem e PRE-REGISTRO por cientifico-T260-s1 (2026-10-14, etapa 0, ANTES de qualquer build ou comparacao com v3)

Natureza: verificacao computacional de codigo existente; sem afirmacao de novidade matematica (portao de precedencia nao se aplica). O mesmo ator monta e executa e nao julga a entrega. g++, sem python; binarios e scratch em tmpdir; scripts em arquivo. Unico dado visto antes deste registro: o custo da forca bruta (programa descartavel de scratch, so tempo e alguns a_p de ancoragem; nenhuma chamada a compute_ap_fast_v3): ~25 s para p ~ 1e9 por thread com tabela de quadrados em bitset (125 MB/thread), 12 nucleos logicos, carga inicial 38 %.

**Hipotese.** Se compute_ap_fast_v3 (research/evidencias/compute-ap-v3.cpp, sha256 e9426b30...) calcula a_p de y^2 = x^3 + 7, p = 1 mod 3, entao devolve exatamente o a_p da contagem de pontos O(p) em primos de [4e5, 1e9], porque a formula N_p = p+1+conj(u)pi+u conj(pi) (Ireland-Rosen cap. 18, relatada de memoria) vale para todo p e a unica parte dependente de escala e a aritmetica i64/i128. **Predicao.** 0 divergencias em 2000 primos principais (+100 de borda). **Rigor pretendido:** R2.

**Custo e plano.** Medido: ~25 s/primo em p ~ 1e9, linear em p. A amostra principal inteira cabe (estimativa ~1,4e4 s-CPU somados), portanto NAO se reduz a amostra: 2000 primos, estratificados por faixa, mais 100 de borda. Execucao: um unico processo com 8 threads (de 12 nucleos, para nao esgotar a maquina compartilhada, OP-440), fila decrescente em p, run_in_background, resultado por primo gravado em arquivo ao terminar. Publicar: cpu_somada/parede e carga da maquina no inicio.

**Amostra (fixada agora).** Primos p com p % 3 == 1; gerador std::mt19937_64 com seed 20261014; para cada estrato, sorteio r (64 bits) e p = lo + r % (hi-lo+1), aceita-se se p primo (crivo ate 1e9, ancorado em pi(1e9) = 50847534) e p % 3 == 1 e ainda nao sorteado; ate completar n. Estratos em ordem: A [400000, 10^7) n=500; B [10^7, 10^8) n=500; C [10^8, 5*10^8) n=500; D [5*10^8, 10^9] n=500 (total principal 2000). Estrato E (borda, adicional, determinista): os 100 maiores primos p = 1 mod 3 com p <= 10^9. Primo sorteado que ja esteja em E e redesenhado, de modo que principal e borda sao disjuntos.

**Oraculo (forca bruta).** a_p = -soma_{x=0}^{p-1} chi(x^3+7), chi = simbolo de Legendre por tabela de quadrados (bitset de y^2, y <= (p-1)/2; x^3 por diferencas finitas, sem multiplicacao). Nao toca em compute_ap_fast. **Ground truth no output (antes de qualquer contagem):** pi(10^6) = 78498, pi(10^7) = 664579, pi(10^8) = 5761455, pi(10^9) = 50847534 pelo crivo; a_13 = 7 e a_181 = -26 (valores da forca bruta de T-257/T-246). **Controles de validade do oraculo (qualquer falha => estado `erro`, nenhum resultado vale):** (G1) o oraculo reproduz o criterio de Euler em todo p = 1 mod 3, 13 <= p <= 30000, e nos 20 menores primos do estrato A; (G2) Hasse |a_p| <= 2 sqrt(p) em todos os primos testados; (G3) (4p - a_p^2)/3 e quadrado perfeito em todos os primos testados (4p = a^2 + 3b^2, condicao de CM independente de v3, checavel em p ~ 1e9 sem outra contagem); (G4) a_p do oraculo nunca e 0. O que o ancoramento exercita (OP-447): G3 confronta o a_p do oraculo com a teoria, nao com v3; a tabela de pi valida o crivo (que amostra), nao a contagem de pontos.

**Criterio de morte (texto da tarefa, NAO alterado):** qualquer divergencia entre v3 e a forca bruta nos 2000 primos amostrados. **Leitura fixada agora:** divergencia = v3(p) != a_p do oraculo; v3(p) = 0 (abstencao) conta como divergencia na leitura ESTRITA, e reporto separado "valor nao nulo errado" e "zero". Vale para os 2000 principais e tambem para os 100 de borda (um erro na borda tambem fecha a conclusao; so e reportado como tal). Estado: `passou` se 0 divergencias nos 2100 e G1-G4 ok; `falhou` se >= 1 divergencia com G1-G4 ok; `erro` se qualquer gate falha; `inconclusivo` se a corrida nao completa os 2000 principais (processo morto, tempo): nesse caso reporto so os completos e nao extrapolo; nao troco amostra nem criterio depois de ver resultado. Nao ha modelo nulo (nao e estatistica candidata; e igualdade exata por primo). Tempo/carga sao informativos (OP-440).

**Limite do que a corrida pode dizer.** 2100 primos de uma amostra com seed fixa nao demonstram a formula; p <= 1e9 < 3e9 (limiar de overflow de ez_norm em i64, RC-T-246 achado 3) so cobre abaixo desse limiar, e p^2 = 1e18 deixa margem de 9x ate 9,22e18; nada se diz acima de 1e9 nem para D != 7. Zero divergencias seria apoio computacional (R2), nao prova.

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
| artefato:research/tarefas/T-246/outbox/codigo/compute-ap-v3.cpp | research/tarefas/T-246/outbox/codigo/compute-ap-v3.cpp | e9426b30c76c8609fbff8bef3b081e903401b1325e478c748451b2efb3cc1c14 | mesma fonte pela via da tarefa produtora | concluida |
| artefato:research/tarefas/T-246/outbox/codigo/teste-ap-v3.cpp | research/tarefas/T-246/outbox/codigo/teste-ap-v3.cpp | 45725bc4a16838f4f3d743ffb30bda9df2dc484dd3200dbdaeb073ae7eb385f0 | harness de T-246 (oraculo por tabela de quadrados e Euler) como modelo | concluida |
| artefato:research/tarefas/T-246/outbox/resultado.md | research/tarefas/T-246/outbox/resultado.md | 0711371f05071d9fc64b1c91adfc295b822ca4ccd36d39768ba0f838ca6d78b8 | resultado de T-246: v3 0 divergencias ate 1e5; overflow | concluida |
| artefato:research/tarefas/T-257/outbox/resultado.md | research/tarefas/T-257/outbox/resultado.md | 73924e4690adfd65b2755a0c8e711da8adf85d1c0292391cf613aa55c6eeb18c | resultado de T-257 (origem da proposta) | concluida |
| artefato:research/tarefas/T-257/outbox/tabelas/teste_4e5_sucessor.txt | research/tarefas/T-257/outbox/tabelas/teste_4e5_sucessor.txt | 8c68b11dc361d9e9a769a0d902a610028c5e8adb8e83112fb01392b78ca9220f | tabela de T-257: forca bruta ate 4e5, v3 isolada 16891 certos | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/evidencias/compute-ap-v3.cpp | copia canonica de v3, bytes identicos (sha256sum e9426b30c76c8609fbff8bef3b081e903401b1325e478c748451b2efb3cc1c14 nas duas) a T-246/outbox/codigo/compute-ap-v3.cpp, que entra com origem_estado; o build recusa o caminho evidencias por ser ausente do manifesto de propriedade |
| research/tarefas/T-257/outbox/propostas.md | texto da proposta ja reproduzido no campo Instrucoes da tarefa; nao lido alem disso |
| research/tarefas/T-246/outbox/tabelas/*, T-257/outbox/codigo/*, T-257/outbox/tabelas (exceto teste_4e5_sucessor.txt) | v2/sucessor e tabelas de T-246/T-257 nao sao insumo de v3 contra forca bruta em escala; o harness e novo |
| research/evidencias/compute-ap-v3.cpp.meta.md | sidecar repete T-246/RC-T-246 (dominio de validade e overflow ja citados nas instrucoes e em resultado.md de T-246) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
