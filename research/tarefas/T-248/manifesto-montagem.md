---
id: montagem:T-248:8044be5e-2517-48bc-ab43-240fca49d755
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-13
atualizado_em: 2026-10-13
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-248
papel: agente-cientifico
tarefa_sha256: d9c590cde5139fb64cc55ea6655ea3ecd5afa27779c06ee65e997ec580a2ae21
tarefa_contrato_sha256: ff09ccc60f70a0240485f32fb69c3f2dfc163f6edc6153b12074fc49a69b75df
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-248

## Instrucoes

### 1. ESCOPO (montagem por `cientifico-T248-s1`, 2026-10-13, etapa 0)

Entrega: (A) re-execucao de `m2_ec_psiE.cpp` (original e com `compute_ap_fast_v2`) a 10^6, 10^7 e 10^8 e comparacao de S1, psi_E e S3 com o publicado em `resultados_m2_ec_2026-05-16.md` (1%); (B) texto PROPOSTO, em `outbox/propostas.md` ou `outbox/resultado.md`, das notas datadas de errata para os tres documentos, a aplicar pelo revisor-integrador via `sobrepor-nota.js` nas copias `research/linhagens/psq/PSQ-resultados-m2-ec-*` (o cientifico nao escreve fora da outbox; fontes-legadas nao se edita). Linguagem: "consome a_p com erro", "efeito de v2"; proibido "retratado", "provado". Nao promove nem retrata claim.

### 2. FATOS (cada um com comando; o resto e leitura)

- O que o documento de 2026-05-16 publica sao os EXPOENTES theta (S1 1.423, psi_E 1.500, S3 0.918; tabela das 3 somas), nao as somas; a comparacao de 1% e feita sobre esses theta (regressao log-log de `m2_ec_psiE.cpp`) e tambem sobre os valores finais das somas que o programa imprime. Fonte: leitura do documento.
- `m2_ec_psiE.cpp` main: `MAX_P` por argv (padrao 10^8); imprime TABELA, REGRESSAO (theta psiE/S1/S_sqrt) e SENTINELA. Fonte: leitura (313 linhas).
- `compute_ap_fast_v2` exige `i64, mulmod, powmod, Pt, INF_P, padd, smul, D, eisenstein_bf` e `cornacchia_v2`; todos existem em psiE. Insercao antes de `int main(`.
- Controle positivo: o psiE ORIGINAL (mesmo gerador, sem v2) a 10^8 deve reproduzir os theta publicados (1.423/1.500/0.918 a ~1%); se nao reproduzir, a atribuicao do documento ao programa fica em duvida e a comparacao nao vale.
- Para os documentos de mu, vale T-245 (nao re-medir): mu(v2) = -0,00074189 (10^7) e 0,00013127 (10^8), dentro do nulo; mu(orig) 0,12569862 e 0,12655748; v2 NAO medido a 10^9 (OP-927); T-213 e precedente a 10^7 (diff_10e7.txt l.17-18, por relato de RC-T-245).
- T-239/T-247: 290 erros em 1609 primos p=1 mod 3, 13<=p<30000 (1319 acertos); v2 acerta 1607, devolve 0 em p=13 e p=181.

### 3. PROCEDIMENTO

Gerar copias em tmpdir do sistema por script em `outbox/codigo/` (nada editado a mao); compilar com g++ -O3 -march=native -ffp-contract=off -std=c++17; pre-registro em `outbox/tabelas/preregistro.txt` ANTES da primeira corrida longa; ground truth no output (pi(10^6)=78498, pi(10^7)=664579, pi(10^8)=5761455 pelo campo de primos de cada corrida); declarar carga da maquina (OP-440). Tentativa unica por escala.

### 4. CRITERIO DE MORTE (front matter da tarefa)

A tarefa falha se a re-execucao a 10^8 mantiver S1, psi_E e S3 dentro de 1% dos publicados; 10^6 e 10^7 antes de pivotar. Se disparar, entregue em resultado_entregue e declare; a transicao terminal e do revisor-critico.

### 5. AFIRMACAO SOBRE O REPOSITORIO

Nomeie o comando (AGENTS.md 2.10). Ausencia: motor com versao, denominador e controle positivo; grep -i -F proibido (use busca-literal.js).

Na entrega, responda: a estrutura abstrata deste resultado se aplica a outra frente? sim ou nao, com a razao.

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

| artefato:psiE | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | 56570a3d12a93bceb86aed18fa55b28c4e571b5872bdc17ca21465e583706d9f | OBJETO: produtor de S1/psi_E/S3; compute_ap_fast com a guarda; main a re-executar |  |
| artefato:res-05-16 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | documento 1 da errata (S1/psi_E/S3: theta 1.423/1.500/0.918) |  |
| artefato:res-ld-05-17 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3 | documento 2 da errata (mu_linear 0,12652340, l.53) |  |
| artefato:res-ldv2-05-17 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md | a05e0051a470d48a2ed6c5e44b0b6802a0500fad8fe10caa23a03d6fe16eda1a | documento 3 da errata (logdetrend_v2) |  |
| PSQ-resultados-m2-ec-2026-05-16 | research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-16.md | 6e0373a045294a75134f4b5099c94be7e7f5788c4c5ba135e7ef07f1cb91b157 | copia de linhagem onde o overlay sera aplicado (formato do cabecalho) |  |
| PSQ-resultados-m2-ec-logdetrend-2026-05-17 | research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.md | 8ccba5f9623016607e3301af1bc0be083660365d830da22cb8eb64d1df2d4a59 | copia de linhagem do documento 2 |  |
| PSQ-resultados-m2-ec-logdetrend-v2-2026-05-17 | research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-v2-2026-05-17.md | 2fc7f70ec5c74ebce4ff6e1d691f36dea879332733fe0fc574548b091af42919 | copia de linhagem do documento 3 |  |
| artefato:T-239/suc | research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | 5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327 | compute_ap_fast_v2 (T-239) a inserir em psiE | falhou |
| artefato:T-235/corn | research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0 | cornacchia_v2 (T-235) exigido por compute_ap_fast_v2 | concluida |
| artefato:T-239/resultado | research/tarefas/T-239/outbox/resultado.md | 080bfd114aac26bc6ae49f86ee8a64af050b920c400a45d640ad4031ae87f65b | resultado de T-239 (290 erros em 1609; criterio de morte do sucessor disparou) | falhou |
| artefato:T-245/resultado | research/tarefas/T-245/outbox/resultado.md | 505801433e4786674d83b007b2ff47b4adcac43e1e5178d2d4b1313f98b8ab9e | resultado de T-245 (mu com v2 dentro do nulo a 10^7 e 10^8) | concluida |
| artefato:T-247/resultado | research/tarefas/T-247/outbox/resultado.md | 97b1a7000bc27bc589b95a6a83d587d315db66268e1613aaa632b412cf811fea | resultado de T-247 (psiE e logdetrend_v2 acertam 1319 de 1609) | concluida |
| artefato:T-245/gera | research/tarefas/T-245/outbox/codigo/gera-copias.js | 05b9e806425ccef954e0b01de08fa640569ae822db239c24369461c72283929f | modelo de gerador de copias v2 (T-245) | concluida |
| artefato:T-245/roda | research/tarefas/T-245/outbox/codigo/roda.sh | 01643fdf7f072f00013a577abb548e67ab8dddfdc2ca6cfd98d905ab49b8e9ea | modelo de execucao paralela (T-245) | concluida |
| RC-T-239 | research/revisoes/RC-T-239-t-239-criterio-de-morte-do-sucessor-dispara-auditoria-sobre-.md | 1d27a6acaba922c60dbdeceed869b224d25cb7e1f8a9da503f76474657d4252a | parecer |  |
| RC-T-245 | research/revisoes/RC-T-245-mu-v2-dentro-do-nulo-sustenta-precedente-t-213-e-ablacao-da-.md | 86e9cede72bf071f8eca81dedd391cfc2dfe2d09f8bc1e37627aaec6eef80fc2 | parecer (A1 precedente T-213; A5 mu 10^9 nao medido) |  |
| RC-T-247 | research/revisoes/RC-T-247-t-247-sobrevive-medicao-reproduz-rotulo-afetado-e-provenienc.md | 2453ae497767cff74997f828686a2d79c7b415fd8050eeae5b6f1c72b81be542 | parecer (rotulo afetado e proveniencia) |  |
| OP-926 | research/oportunidades/OP-926-consumidores-do-mu-0-12652340-a-10-9-para-a-errata-t-248-lis.md | 6894da26b8fc8dba0b93cf679f8d5423ffb6c4199728b7b7baac17f6f818fc14 | origem do reescopo |  |
| OP-927 | research/oportunidades/OP-927-re-medir-mu-com-a-guarda-corrigida-a-10-9-a-escala-em-que-o-.md | 09bc13f040b3e68e6b686d02261c8c3bee4165da87bbc98c3799ab6f7bf61cd7 | mu a 10^9 nao medido |  |
| OP-921 | research/oportunidades/OP-921-montar-contexto-build-publica-o-bundle-com-fonte-declarada-e.md | 355018648b1e60abae9118657c3064abaa9d1ebad2644640b85f0368bf480531 | licao: declarar .cpp com origem_estado antes do build |  |
| OP-925 | research/oportunidades/OP-925-ablacao-formal-da-guarda-c-0-isolada-de-cornacchia-v2-e-mult.md | e53becbd7b0a7ee699d4d63d5a2bd16af2b9ee1354b4c13567db25b46e122c22 | ablacao so-da-guarda em escala (nao feita) |  |
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | d0dd0b50d6e30fc3b1161aa8cc8792cc710be04ef0096c035be3c12d117f975c | norma de escrita (overlay) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-240 a T-247 (exceto T-235, T-239, T-245, T-247 incluidos), outras T-24x em paralelo | fora do objeto |
| fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md e PSQ-resultados-m2-ec-2026-05-14.md | documento de theta 1.10 (m2_ec_fast), fora dos tres documentos desta tarefa; cobertura por OP-926 |
| fontes-legadas/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md | auditoria posterior, nao e um dos tres documentos |
| m2_ec_fast.cpp, m2_ec_detrended.cpp, m2_ec_logdetrend.cpp (fontes-legadas e T-211) e T-247/outbox/codigo-recuperado/m2_ec_logdetrend_v2.cpp | produtores de outros documentos; o criterio de morte mede so psiE |
| research/tarefas/T-213/outbox/tabelas/diff_10e7.txt | precedente citado por relato de RC-T-245 e T-245; T-213 e mu, nao psiE; a nota o cita como relato |
| research/linhagens/psq/*.log.md e demais PSQ | historicos e copias de outros documentos |
| research/projecoes/, tarefas/*/bundle, tarefas/*/eventos, *.log.md | vistas geradas e copias congeladas |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
