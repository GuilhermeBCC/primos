---
id: montagem:T-256:3daa9a87-6eff-4242-96e7-d178bf8b7e07
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-256
papel: agente-cientifico
tarefa_sha256: 21de58d1e0cce95d6da9e81820c2b7c5a7917bf63cda2dc13d2e7fc39a88f565
tarefa_contrato_sha256: cc85a29b33329661a87f51bf6e3b7b7eff991009204eea102b6673d739e6ffd5
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-256

## Instrucoes

Ordem direta do dono (Guilherme): 'continue' com OP-932, OP-928, OP-899 (2026-10-14). Origem: OP-928. Base: T-248 (psiE original e v2; θ v2 com R² baixo), T-252 (nulo FIX), RC-T-248. Pré-registro com sha256 antes de rodar; manifesto com origem_estado de todos os .cpp antes do primeiro build (OP-921). Linguagem: 'compatível/incompatível com o nulo', sem afirmar nada sobre GRH. Scratch em tmpdir; g++; sem python.

Montagem por cientifico-T256-s1 (etapa 0): re-medicao computacional (nulo de sinais), nao afirma novidade matematica; portao de precedencia nao se aplica. Entrega: theta_S1, theta_psiE, theta_S3 de compute_ap_fast_v2 dentro de m2_ec_psiE (main reproduzido bit a bit no driver de snapshots) contra nulo FIX (M>=1000) a 10^7 e 10^8; controle positivo: seed 0 (sinais reais de v2) reproduz resumo.tsv de T-248 (v2). Linguagem: compativel/incompativel com o nulo; nada sobre GRH. Todos os .cpp acima estao declarados antes do primeiro build (OP-921). Declarar carga e tempo (OP-440). Afirmacao sobre repositorio nomeia o comando (AGENTS.md 2.10); grep -i -F proibido.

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
| objeto:psiE | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | 56570a3d12a93bceb86aed18fa55b28c4e571b5872bdc17ca21465e583706d9f | OBJETO: m2_ec_psiE.cpp (main, snapshots, regressao log-log de theta S1/psi_E/S_sqrt); .cpp declarado antes do primeiro build (OP-921) |  |
| artefato:T-239/suc | research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | 5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327 | compute_ap_fast_v2; .cpp declarado antes do primeiro build (OP-921) | falhou |
| artefato:T-235/corn | research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0 | cornacchia_v2, dependencia de v2; .cpp declarado antes do primeiro build (OP-921) | concluida |
| artefato:T-252/nulo-inc | research/tarefas/T-252/outbox/codigo/nulo-t252.inc | ffcd6491a5a2a899df2af486109b6939429decda75fb46f6af5db769d7274589 | familias de replica LEG/FIX/MT (FIX = splitmix64 mixado, sem sobreposicao); modelo do nulo | concluida |
| artefato:T-252/gera | research/tarefas/T-252/outbox/codigo/gera-copias-t252.js | 4cbb91b5dc2f86f2e247006f61c898a98619aa7d852e514c4d435939b329c0ef | gerador de copias do nulo (modelo) | concluida |
| artefato:T-252/stats | research/tarefas/T-252/outbox/codigo/stats-t252.js | 2f67d1505a7ae6ff404de146fe7f1bb93f25fb8b473dc930968adb15ffd35e46 | estatistica do nulo: quantil tipo 7, bootstrap (modelo) | concluida |
| artefato:T-252/roda | research/tarefas/T-252/outbox/codigo/roda-t252.ps1 | f0cc64996ecdc2a93bc909c0db7cd93130fba02167483d2dd1daa3b4d55b7277 | lancador com medicao de carga e cpu durante (OP-440) | concluida |
| artefato:T-252/resultado | research/tarefas/T-252/outbox/resultado.md | b53e02abd8e31d88b45120cccf9588a258e652b1215fac92577ccf6bba7db79d | resultado de T-252: nulo FIX M=1000 de mu a 10^9 | concluida |
| artefato:T-248/gera | research/tarefas/T-248/outbox/codigo/gera-copias-psie.js | 1ffffea78e51a7be887d322bf2efe4d4cc03b43adea66b10fbbbff35d89e041d | gerador de psie_orig/psie_v2 (psi + corn + v2 antes de main) | concluida |
| artefato:T-248/roda | research/tarefas/T-248/outbox/codigo/roda-psie.sh | 645f267106109b0ce22590ab81fd924072e894d5744d0308b8f8e81b03e9a256 | execucao paralela de psiE | concluida |
| artefato:T-248/extrai | research/tarefas/T-248/outbox/codigo/extrai-resumo.js | f028ef574ff8f404c86b20ba61ce1a03b001dfcf8cb1847c93ab1dd50e005f20 | extrator de resumo.tsv | concluida |
| artefato:T-248/resultado | research/tarefas/T-248/outbox/resultado.md | e3ead0d39a13cd427eb4fb049c7cee1303a2ddebdc102a3be3161d7eebf2d396 | resultado de T-248: theta v2 (1.0032 psi_E a 10^8) e R2 | concluida |
| artefato:T-248/resumo | research/tarefas/T-248/outbox/tabelas/resumo.tsv | 6a2fce31cb372498a523101ba36d11bcb180347b5ee12b8266af85e0699eb7de | theta v2 e orig por escala (controle positivo do driver) | concluida |
| artefato:T-248/out_v2_7 | research/tarefas/T-248/outbox/tabelas/out_v2_7.txt | 2ab35d010f14bf6e8a3d73ef4d7e4a894b5399a452f000258697023400633708 | saida bruta v2 a 10^7 | concluida |
| artefato:T-248/out_v2_8 | research/tarefas/T-248/outbox/tabelas/out_v2_8.txt | 0369d29addb26756d6f6c263a6f531eb91918dd28bdb5531838df8bb0a7f6b95 | saida bruta v2 a 10^8 | concluida |
| artefato:T-248/out_orig_8 | research/tarefas/T-248/outbox/tabelas/out_orig_8.txt | 93965416eda4775d87697c070b05397487c651434e246123cecad77090515384 | saida bruta orig a 10^8 (referencia) | concluida |
| artefato:T-248/prereg | research/tarefas/T-248/outbox/tabelas/preregistro.txt | 6efd44032679cdcc16355697b765a4f681da93b81e4e71784b2dc75aec2a2382 | pre-registro de T-248 (modelo) | concluida |
| RC-T-248 | research/revisoes/RC-T-248-t-248-sobrevive-psie-original-reproduz-10-7-e-10-8-v2-nao-cr.md | 135da835d8c36d18b6795c1cee73d7d545a1823e6409fe1f6142d532cbc37433 | parecer: origem da OP-928 |  |
| RC-T-248-r2 | research/revisoes/RC-T-248-r2-t-248-reentrega-achados-2-e-3-resolvidos-resultado-md-l-52-a.md | 9616955ef5213af9d427c874ae442bd1391688573e1ef9a8810cdf32a35b09d1 | parecer r2 |  |
| OP-928 | research/oportunidades/OP-928-nulo-de-theta-para-psie-v2-theta-1-0-em-soma-de-media-zero-c.md | 4fa253edc6440a6e9a5794a6e5c185b4f8d279aaa328a74a4b597ecc768e9792 | oportunidade de origem |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-255/**, research/tarefas/T-257/** | rodam em paralelo (T-255 theta_lin/mu nulo FIX; T-257); nao sao insumo |
| research/tarefas/T-253/**, research/tarefas/T-254/**, research/tarefas/T-250/**, research/tarefas/T-245/** | mu e theta_lin de logdetrend, outro programa; fora do objeto (psiE) |
| research/tarefas/T-248/outbox/tabelas (demais: out_orig_6/7, out_v2_6, tempo_*.txt, carga_antes.txt, nota-m2-ec-*.txt, gera-copias-psie.log) e T-248/outbox/propostas, se houver | notas de errata e pilotos nao sao insumo do nulo; theta de v2 a 10^7 e 10^8 ja esta em resumo.tsv e out_v2_7/8 |
| research/tarefas/T-252/outbox/tabelas/**, research/tarefas/T-252/outbox/propostas.md | saidas de mu a 10^9; o modelo vem do codigo e do resultado |
| fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/*.md | documentos publicados; esta tarefa nao mexe em documento (errata e de T-248) |
| research/tarefas/*/bundle, eventos, projecoes, *.log.md | vistas geradas e copias congeladas |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
