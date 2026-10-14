---
id: montagem:T-261:dcc6be3d-9422-4188-9a17-951917d029aa
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-261
papel: agente-cientifico
tarefa_sha256: 31647da78795e60261f51edd2bdda8494f7a8cce6ecfe0f6542c3a3e5c30b708
tarefa_contrato_sha256: c22ddd55a088fd074c8b76fdb8d61c2431efbd2daa090b2300e818678d8bf8c9
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-261

## Instrucoes

Proposta pelo executor de T-257, confirmada por critico-T257-s1. Motivo declarado: T-239 §6 classificou m2_ec_logdetrend.cpp como produtor afetado pela mesma guarda; T-257 resolveu so m2_ec_fast.cpp (OP-899), e o resultado de logdetrend publicado (mu_linear=0.12652340) segue sem sucessor. CRITERIO DE MORTE: qualquer a_p divergente em p<=4e5 ou |mu_linear(sucessor) - mu_linear(v2 de T-245)| > 1e-8 a 1e8. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

### Montagem e PRE-REGISTRO por cientifico-T261-s1 (2026-10-14, etapa 0, ANTES de qualquer build ou medicao)

Natureza: engenharia de sucessor + verificacao computacional; sem afirmacao de novidade matematica (portao de precedencia nao se aplica). O mesmo ator monta e executa e nao julga a entrega. g++, sem python; binarios e scratch em tmpdir; scripts em arquivo. Ordem direta: sucessor de m2_ec_logdetrend.cpp (copia recuperada por T-211), com os sucessores de T-257 (cornacchia_v2 de T-235, compute_ap_fast_v2 de T-239, v3 de T-246 SO como desempate restrito aos sobreviventes de v2), copiando a logica de research/evidencias/m2_ec_fast_v2.cpp. Entrega: outbox/codigo/m2_ec_logdetrend_v2.cpp + instrucao ao integrador para coloca-lo em research/evidencias/ com sidecar .meta.md e .log.md.

**Hipotese.** Se m2_ec_logdetrend_v2.cpp = logdetrend com (cornacchia -> cornacchia_v2) e (compute_ap_fast -> compute_ap_fast_sucessor = v2 + desempate v3 restrito), e main inalterado salvo MAX_P=MAXP_VAL e as duas chamadas, entao reproduz a_p da forca bruta em todo p=1 mod 3, 13<=p<=4e5, e seu mu_linear a 1e8 coincide com o de out_logd_v2_8.txt de T-245 a 1e-8, porque so as abstencoes de v2 (p=13, 181) mudam, e a teoria de T-257 preve delta(mu) ~ 1,5e-9. **Predicao.** a_p: 0 erros e 0 abstencoes em 16891 primos (v2 puro: 2 abstencoes, p=13 e p=181); mu_linear(1e8) = 0.00013127 +- 1e-8 (impresso com 8 casas). **Rigor pretendido:** R2.

**Criterio de morte (texto da tarefa, NAO alterado):** qualquer a_p divergente em p<=4e5, ou |mu_linear(sucessor) - mu_linear(v2 de T-245)| > 1e-8 a 1e8. **Leituras fixadas agora:** (i) a_p "divergente" = valor diferente da forca bruta (oraculo: -soma_x chi(x^3+7) por tabela de quadrados, todo p; Euler para p<=30000); abstencao (0) conta como divergencia porque o a_p verdadeiro de p=1 mod 3, p>=13, nunca e 0 (4p=a^2+3b^2 com a=0 daria 4p=3b^2) - leitura ESTRITA, como em T-257; reporto separado valor-nao-nulo-errado e abstencao. Faixa: p primo, p=1 mod 3, 13<=p<=4e5 (p=7 singular, fora da faixa, reportado a parte). (ii) mu: o campo impresso "mu_linear = " (8 casas) do sucessor compilado com -DMAXP_VAL=100000000LL, contra "mu_linear = 0.00013127" de out_logd_v2_8.txt; como so ha 8 casas, diferenca de 1 no ultimo digito (=1e-8) e o limite e nao dispara (criterio e >); 2 no ultimo digito dispara. Controle na mesma maquina: o mesmo codigo com -DT257_SEM_V3 (v2 puro) deve reproduzir out_logd_v2_8.txt inteiro (exceto tempo). Tempo e carga sao informativos (OP-440), nao criterio; publico %CPU e memoria livre antes da corrida e cpu_somada/parede.

**Ground truth no output.** O harness de validacao (reuso de T-257/teste-sucessor.cpp, que inclui o .cpp do sucessor) imprime pi(10^6)=78498 antes de qualquer contagem; o sucessor imprime "Total: ... primos" (5761455 a 10^8) e "Small primes: 1229". OP-447: o oraculo valida contagem de pontos, nao toca em compute_ap; a funcao e o que a matriz mede.

**Declaracao de TODOS os .cpp (OP-921), antes do primeiro build:** (1) m2_ec_logdetrend.cpp de T-211 (concluida); (2) cornacchia-sucessor.cpp de T-235 (concluida); (3) compute-ap-sucessor.cpp de T-239 (falhou, estado terminal declarado); (4) compute-ap-v3.cpp de T-246 (concluida); (5) m2_ec_fast_v2.cpp de T-257 (concluida; bytes iguais a research/evidencias/m2_ec_fast_v2.cpp, sha256sum conferido); (6) teste-sucessor.cpp de T-257 (concluida). Mais gera-sucessor.js de T-257 (modelo do gerador). Cada um tem origem_estado na tabela abaixo.

**Como o sucessor sera montado (gerador novo, outbox/codigo/gera-logd-v2.js):** do logdetrend congelado: cabecalho, includes e mulmod/powmod/modinv; blocos verbatim de cornacchia_v2 (T-235); eisenstein_bf..D do logdetrend; blocos v2 e v3 e a funcao de desempate IDENTICA a de m2_ec_fast_v2.cpp; depois o resto do logdetrend (lsq_fit..main) com substituicoes de contagem exata. Diff contra o logdetrend original sera publicado.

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
| artefato:research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | OBJETO: programa original recuperado por T-211 (cornacchia, eisenstein_bf, compute_ap_fast, main com MAX_P=10^9); nao editado, o sucessor e arquivo novo | concluida |
| artefato:research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0 | cornacchia_v2 (T-235), copiado verbatim | concluida |
| artefato:research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | 5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327 | compute_ap_fast_v2 (T-239), copiado verbatim | falhou |
| artefato:research/tarefas/T-246/outbox/codigo/compute-ap-v3.cpp | research/tarefas/T-246/outbox/codigo/compute-ap-v3.cpp | e9426b30c76c8609fbff8bef3b081e903401b1325e478c748451b2efb3cc1c14 | compute_ap_fast_v3 (T-246), SO desempate restrito aos sobreviventes de v2 | concluida |
| artefato:research/tarefas/T-257/outbox/codigo/m2_ec_fast_v2.cpp | research/tarefas/T-257/outbox/codigo/m2_ec_fast_v2.cpp | 17b272d51367ecc33fdce4457602d5fb23a19e86d1171607a732e2f8a2b99fb9 | MODELO da logica: compute_ap_fast_sucessor e substituicoes em main; bytes iguais a research/evidencias/m2_ec_fast_v2.cpp (sha256sum) | concluida |
| artefato:research/tarefas/T-257/outbox/codigo/gera-sucessor.js | research/tarefas/T-257/outbox/codigo/gera-sucessor.js | 8b2b88d0799724bc673dc854528563f54fccd5739c7004ab1c4b943d8a6944df | modelo do gerador de sucessor (blocos verbatim e substituicoes com contagem exata) | concluida |
| artefato:research/tarefas/T-257/outbox/codigo/teste-sucessor.cpp | research/tarefas/T-257/outbox/codigo/teste-sucessor.cpp | 29bbf1606be9900df7e47d9f072c7aaa6e809e32ac74736efa67f19574b91afe | harness de oraculo (forca bruta por tabela de quadrados e Euler); reuso | concluida |
| artefato:research/tarefas/T-257/outbox/resultado.md | research/tarefas/T-257/outbox/resultado.md | 73924e4690adfd65b2755a0c8e711da8adf85d1c0292391cf613aa55c6eeb18c | resultado de T-257: 16891 primos, 0 erros ate 4e5; mu(1e8) de fast | concluida |
| artefato:research/tarefas/T-245/outbox/resultado.md | research/tarefas/T-245/outbox/resultado.md | 505801433e4786674d83b007b2ff47b4adcac43e1e5178d2d4b1313f98b8ab9e | resultado de T-245: flags de compilacao e mu de logd_v2 a 1e7 e 1e8 | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_logd_v2_8.txt | research/tarefas/T-245/outbox/tabelas/out_logd_v2_8.txt | cba8e418c43b8660c01a25dce6027e1d64861541fc98e4f27617694c74075ee9 | saida de logdetrend v2 (puro) a 1e8: mu_linear = 0.00013127, S2=756.28, 5761455 primos (REFERENCIA do criterio de morte) | concluida |
| artefato:research/tarefas/T-245/outbox/codigo/gera-copias.js | research/tarefas/T-245/outbox/codigo/gera-copias.js | 05b9e806425ccef954e0b01de08fa640569ae822db239c24369461c72283929f | como T-245 derivou logd_v2 (substituicoes e MAXP_VAL) | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/evidencias/m2_ec_fast_v2.cpp (e .meta.md) | bytes identicos ao T-257/outbox/codigo/m2_ec_fast_v2.cpp (sha256sum 17b272d5 conferido); entra pela via da tarefa, com origem_estado |
| T-257/outbox/tabelas/*; T-245/outbox/tabelas/{out_fast_*,out_nulo_*,out_oraculo_*,stats.txt,out_logd_orig_*,out_logd_v2_6,out_logd_v2_7}; T-249; T-254 | outras saidas; a unica referencia do criterio de T-261 e out_logd_v2_8.txt |
| fontes-legadas/.../m2_ec_fast.cpp, m2_ec_psiE, m2_ec_detrended, m2_ec_logdetrend legado | a fonte de logdetrend e a copia recuperada por T-211 (objeto da tarefa); os demais programas estao fora do objeto |
| T-246/T-235/T-239 resultado.md | a logica ja vem de T-257/m2_ec_fast_v2.cpp e dos .cpp declarados; as validacoes de T-235/T-239/T-246 nao sao insumo de um sucessor de codigo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
