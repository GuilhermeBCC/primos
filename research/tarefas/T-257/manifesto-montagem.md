---
id: montagem:T-257:0e2960fc-776e-4277-83ce-537d0757808d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-257
papel: agente-cientifico
tarefa_sha256: 5464db058c619ffb79fb2a8d23becbf6e7a207594a252aafa05b78bcb1cc42c4
tarefa_contrato_sha256: 27f8e31fefe2fcaf274c8b3d039f100cc5e432a932c6a2091f87eb9718a90b73
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-257

## Instrucoes

Ordem direta do dono (Guilherme): 'continue' com OP-932, OP-928, OP-899 (2026-10-14). Origem: OP-899 (ler inteira). Base: T-239 (compute-ap-sucessor.cpp), T-235 (cornacchia-sucessor.cpp), T-246 (compute-ap-v3: resolve p=13 e 181 — avalie incluir e declare), T-245, T-249, T-254. Entregar o .cpp na outbox com instrução para o integrador colocá-lo em research/evidencias/ com sidecar e .log.md. Manifesto com origem_estado de todos os .cpp antes do primeiro build (OP-921). Scratch em tmpdir; g++; sem python.


### Montagem e PRE-REGISTRO por cientifico-T257-s1 (2026-10-14, etapa 0, ANTES de qualquer build ou medicao)

Natureza: engenharia de sucessor + verificacao computacional; sem afirmacao de novidade matematica (portao de precedencia nao se aplica). O mesmo ator monta e executa e nao julga a entrega. g++, sem python; scratch e binarios em tmpdir do sistema; scripts em arquivo.

**Entrega.** Um arquivo novo `outbox/codigo/m2_ec_fast_v2.cpp`: copia de m2_ec_fast.cpp com (1) `cornacchia` substituida por `cornacchia_v2` (T-235, verbatim), (2) `compute_ap_fast` substituida por `compute_ap_fast_v2` (T-239, verbatim, mais o desempate v3 abaixo), (3) `MAX_P` configuravel por `-DMAXP_VAL` (padrao 10^9 como no original), nada mais em main. Mais `outbox/codigo/teste-sucessor.cpp` (oraculo e harness: `#define main` para incluir o sucessor) e scripts de build/execucao; instrucao de aplicacao ao integrador em resultado.md.

**Decisao sobre v3 (T-246), tomada ANTES de rodar.** Incluir `compute_ap_fast_v3` APENAS como desempate: a funcao do sucessor e `compute_ap_fast_v2`; quando v2 devolve 0 por ambiguidade (2 ou mais candidatos sobreviventes, p>=13, p%3==1), consulta v3 e aceita o valor SOMENTE se estiver entre os sobreviventes de v2; senao devolve 0 (nunca palpite). Razoes: (a) v3 e a unica fonte que resolve p=13 e p=181 (T-246: 0 divergencias ate 10^5, 4783 primos) e v2 nao; (b) a formula de v3 e relatada de memoria e calibrada em p<=1000, sem prova, e so foi testada ate 10^5: por isso NAO substitui v2 como caminho principal e so atua onde v2 se abstem, restrita aos sobreviventes de v2; (c) v2 puro e preservado por `-DT257_SEM_V3` e serve de controle na mesma maquina. Efeito esperado em mu: v3 muda apenas p=13 e p=181 a 10^8 (T-245: os zeros de v2 em p=1 mod 3 ate 10^8 sao 7, 13, 181; p=7 divide 27*D^2 e fica 0 nos dois), logo delta(S2) = 7/sqrt(13) + (-26)/sqrt(181) e delta(mu) = delta(S2)/5761455, ordem 1e-9, abaixo do limiar 1e-8 do criterio. O criterio NAO e alterado. Se a corrida mostrar delta(mu) > 1e-8 o criterio dispara e o resultado se declara assim.

**Hipotese.** Se o sucessor (v2 + desempate v3 restrito) reproduz a_p da forca bruta em todo p=1 mod 3 em [13, 4e5] e o mu(10^8) do v2 de T-245, entao e substituto drop-in de m2_ec_fast.cpp, porque cornacchia_v2 e compute_ap_fast_v2 mantem a assinatura e o desempate so atua nas abstencoes. **Predicao.** Forca bruta: 0 divergencias (v2 puro: ate 2 abstencoes, p=13 e 181). mu(10^8) = 0.00013127 +- 1e-8. **Rigor pretendido:** R2.

**Criterio de morte (texto da tarefa, NAO alterado):** falha se o sucessor errar a_p nao nulo em qualquer primo p=1 mod 3 ate 4e5, ou se mu a 10^8 diferir do v2 de T-245 em mais de 1e-8. **Leituras fixadas agora:** (i) "errar a_p nao nulo" = devolver valor diferente da forca bruta; como o a_p verdadeiro de p=1 mod 3, p>=13, nunca e 0 (4p=a^2+3b^2 com a=0 daria 4p=3b^2), uma abstencao (0) conta como erro na leitura ESTRITA, que e a adotada; reporto separado "valor nao nulo errado" e "abstencao". Faixa: p primo, p=1 mod 3, 13<=p<=4e5 (p=7 divide o discriminante, curva singular, fora da faixa; reportado a parte). (ii) mu: |mu_sucessor(10^8) - 0.00013127| <= 1e-8, com mu = campo "Drift μ" impresso (8 casas) do sucessor compilado com -DMAXP_VAL=100000000LL; referencia: out_fast_v2_8.txt de T-245 (S2=756.28 sobre 5761455 primos). Controle adicional: o mesmo codigo com -DT257_SEM_V3 na mesma maquina. Tempo e carga sao informativos (OP-440), nao criterio.

**Ground truth no output.** O harness imprime pi(10^6)=78498 (crivo proprio) antes de qualquer contagem; o sucessor imprime o total de primos (5761455 a 10^8). Oraculo: a_p = -soma_x chi(x^3+7) por tabela de quadrados (todo p da faixa) e por criterio de Euler (todo p<=30000, como T-239 G2), com Hasse conferido. Estas grandezas nao tocam em compute_ap_fast: o oraculo valida a contagem de pontos; a funcao e o que a matriz mede (OP-447).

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
| artefato:fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | OBJETO: programa original (cornacchia l.16-66, eisenstein_bf, compute_ap_fast l.96-127, main com MAX_P=10^9); nao editado, o sucessor e arquivo novo |  |
| artefato:research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | 5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327 | compute_ap_fast_v2 (T-239), copiado verbatim no sucessor | falhou |
| artefato:research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0 | cornacchia_v2 (T-235), copiado verbatim; bytes identicos a research/evidencias/cornacchia-v2.cpp (sha256sum) | concluida |
| artefato:research/tarefas/T-246/outbox/codigo/compute-ap-v3.cpp | research/tarefas/T-246/outbox/codigo/compute-ap-v3.cpp | e9426b30c76c8609fbff8bef3b081e903401b1325e478c748451b2efb3cc1c14 | compute_ap_fast_v3 (T-246), candidata a desempate; bytes identicos a research/evidencias/compute-ap-v3.cpp (sha256sum) | concluida |
| artefato:research/tarefas/T-246/outbox/codigo/teste-ap-v3.cpp | research/tarefas/T-246/outbox/codigo/teste-ap-v3.cpp | 45725bc4a16838f4f3d743ffb30bda9df2dc484dd3200dbdaeb073ae7eb385f0 | harness de T-246 (forca bruta por tabela de quadrados e Euler) como modelo do oraculo | concluida |
| artefato:research/tarefas/T-246/outbox/resultado.md | research/tarefas/T-246/outbox/resultado.md | 0711371f05071d9fc64b1c91adfc295b822ca4ccd36d39768ba0f838ca6d78b8 | resultado de T-246: v3 0 divergencias ate 10^5; formula de Ireland-Rosen relatada de memoria, calibrada em p<=1000 | concluida |
| artefato:research/tarefas/T-239/outbox/resultado.md | research/tarefas/T-239/outbox/resultado.md | 080bfd114aac26bc6ae49f86ee8a64af050b920c400a45d640ad4031ae87f65b | resultado de T-239: v2 acerta 1607 de 1609, zeros em p=13 e 181 | falhou |
| artefato:research/tarefas/T-245/outbox/resultado.md | research/tarefas/T-245/outbox/resultado.md | 505801433e4786674d83b007b2ff47b4adcac43e1e5178d2d4b1313f98b8ab9e | resultado de T-245: mu(v2) a 10^7 e 10^8, flags de compilacao | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_fast_v2_8.txt | research/tarefas/T-245/outbox/tabelas/out_fast_v2_8.txt | a4b7704d8ddc266938aec1d0d3be7afa2f09248d9f4cae2fe30e7a2482e53c43 | saida de v2 a 10^8: Drift mu = 0.00013127, S2=756.28, 5761455 primos (REFERENCIA do criterio de morte) | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_fast_v2_7.txt | research/tarefas/T-245/outbox/tabelas/out_fast_v2_7.txt | 1bb8c2f61c7ddb1b9cc79abf671cc5658d5f5a3c2a768b8d8ce5314979aa8b5b | saida de v2 a 10^7 (referencia informativa) | concluida |
| artefato:research/tarefas/T-245/outbox/codigo/gera-copias.js | research/tarefas/T-245/outbox/codigo/gera-copias.js | 05b9e806425ccef954e0b01de08fa640569ae822db239c24369461c72283929f | como T-245 derivou a copia v2 de m2_ec_fast (substituicoes e MAXP_VAL) | concluida |
| OP-899 | research/oportunidades/OP-899-compute-ap-fast-em-m2-ec-fast-cpp-nunca-testa-c-0-e-erra-a-p.md | aaab1be5903e9658fdf6b6a73ec29bd08b275d9548d649269e1820d6455a4e66 | oportunidade de origem |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/evidencias/cornacchia-v2.cpp, research/evidencias/compute-ap-v3.cpp | bytes identicos aos de T-235/T-246 (sha256sum conferido: 82eb6a18... e e9426b30...); entram pela via das tarefas, com origem_estado |
| research/tarefas/T-249, T-254 (resultado.md e tabelas) | ablacao e nulo FIX; nao sao insumo de um sucessor de codigo (T-249 so confirma que v2 reproduz T-245); nao lidos alem do cabecalho nesta montagem |
| fontes-legadas/.../m2_ec_logdetrend, m2_ec_psiE, m2_ec_detrended | outros programas com compute_ap propria; fora do objeto (OP-899 e m2_ec_fast.cpp) |
| research/tarefas/T-245/outbox/tabelas/out_nulo_*, out_logd_*, out_oraculo_*, stats.txt | nulo e logdetrend; nao entram no criterio de T-257 |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
