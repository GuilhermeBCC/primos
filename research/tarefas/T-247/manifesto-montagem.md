---
id: montagem:T-247:75d15678-5e01-4c81-bb3c-1546fc752580
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-13
atualizado_em: 2026-10-13
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-247
papel: agente-cientifico
tarefa_sha256: 288f27453414c11d8345cbd5e35342b883f055bf5bb6dbca1d5be8465372ac4c
tarefa_contrato_sha256: 52d6368040478eca2f638a7dbfaa92651c175b923b049c75f369322fe3d35ba6
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-247

## Instrucoes

Ordem direta do agente que despachou o cientifico (tarefa T-247, criada por proposta de T-239/RC-T-239 A2). Origem: OP-915 (no bundle) e RC-T-239 A2. fontes-legadas nao se edita: copias de trabalho so na pasta temporaria do sistema (os.tmpdir()/t247), nunca no repositorio. g++ existe; python nao. Edicao autorizada: somente research/tarefas/T-247/outbox/. Obrigatoria: resultado.md. Opcionais: codigo/*.cpp|js|sh, tabelas/*.txt|csv|json, propostas.md. NAO retratar claim, NAO promover, NAO escrever em fontes-legadas/.

### 1. NATUREZA E ESCOPO (montagem por `cientifico-T247-s1`, 2026-10-13, etapa 0)

Medicao de corretude de a_p de duas funcoes, mais classificacao de dois documentos. Nao afirma novidade matematica (portao de precedencia nao se aplica: contagem de pontos por forca bruta e tecnica publicada). O mesmo ator monta e executa; nao julga a entrega.

### 2. OBJETO (fatos do repositorio na montagem; cada um com o comando)

- `m2_ec_psiE.cpp` esta em `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/` (sha256 56570a3d12a9...; `sha256sum`), 313 linhas (`wc -l`); sua `compute_ap_fast` (grep -n: l.109-140) tem a guarda `if (i > 0 && (c[i] == c[0] || c[i] == -c[0])) continue;` na l.133 (leitura do montador; OP-915 diz o mesmo por grep). Procura o ponto P para x<200 e testa `[p+1-c]P=O` com UM ponto; `cornacchia` original. E a versao com o contador `g_ap_fail_count` de OP-152 (2026-08-31): `diff` contra o blob pre-exclusao de `legacy/` (commit 4dcad5c4 = git rev-parse 329f324e^) mostra so contador e printf; o fluxo de decisao de a_p e identico (leitura do diff). A copia pre-OP-152 (sha256 b8b6ea9a7fea...) esta em `outbox/codigo-recuperado/m2_ec_psiE.pre-OP-152.cpp` (blob git 44da368c...).
- `m2_ec_logdetrend_v2.cpp` NAO esta em `fontes-legadas/` (`find fontes-legadas -name 'm2_ec*'` lista so fast, psiE e detrended). Esta em git: `git log --all --name-only` lista `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v2.cpp`, `legacy/labs/curvas_elipticas_schoof/codigo/...` e as grafias `obsidian/...`; `git show 329f324e^:<caminho legacy/brain>` devolve 260 linhas, sha256 3308a384818070cc..., e as tres copias testadas (legacy/brain, legacy/labs, e a primeira versao em 91101954 sob obsidian/brain) tem o mesmo sha256 (sha256sum). Recuperada em `outbox/codigo-recuperado/m2_ec_logdetrend_v2.cpp` (blob git 37862e8c...), precedente T-211. Sua `compute_ap` (grep -n: l.59-77, guarda na l.74) tem a mesma guarda `if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;`, `cornacchia` original, P com x<200. O `main` roda ate 10^9 (nao reexecutavel aqui); mede-se so `compute_ap`.
- Linha de base: `m2_ec_fast.cpp` (no bundle) com a MESMA guarda; T-239 mediu `compute_ap_fast` original em 1319 de 1609 e a guarda corrigida em 1605 de 1609 (`research/tarefas/T-239/outbox/tabelas/medicao-ap-30000.txt`, no bundle). O harness de T-239 (`outbox/codigo/gera-medicao-ap.js`, `main-medicao-ap.inc`) e modelo.
- Documentos em questao (no bundle): `resultados_m2_ec_2026-05-16.md` (tabela S1/psi_E/S3, 5.76M primos ate 10^8; produtor NAO nomeado na tabela; secao final liga m2_ec_psiE.cpp ao theta=1.5) e `resultados_m2_ec_logdetrend_v2_2026-05-17.md` (lista `m2_ec_logdetrend_v2.cpp` em Arquivos). T-239 os classificou: o primeiro com a ressalva dessas linhas indeterminadas, o segundo indeterminado (`outbox/tabelas/classificacao-consumidores.csv`, no bundle).

### 3. O QUE O EXECUTOR FAZ

Parte A. Antes de contar, hipotese, predicao, criterio de sucesso e de morte em `outbox/tabelas/preregistro.txt` (papel §2), congelado ANTES da primeira corrida de contagem.
1. Gerador em `outbox/codigo/` (script, nao copia a mao) que, de cada fonte, extrai VERBATIM por texto: cabecalho/helpers ate a funcao (mulmod, powmod, modinv, cornacchia, eisenstein_bf, Pt/padd/smul, D) e a funcao `compute_ap_fast` (psiE) ou `compute_ap` (logdetrend_v2), sem editar; cada programa em seu proprio executavel; main de contagem comum.
2. Ground truth no OUTPUT, antes de qualquer contagem (papel §3): `pi(10^6)=78498` por crivo proprio; contagem de p=1 mod 3 em 13<=p<30000 (T-239 mediu 1609: reproduzir ou reportar o medido); forca bruta por tabela de quadrados conferida contra Euler em TODO primo da faixa; Hasse; a_p=0 em p=2 mod 3; a_p dentro de {c(s,t)}. CONTROLE POSITIVO do instrumento: `compute_ap_fast` de `m2_ec_fast.cpp` extraida pelo mesmo caminho tem de reproduzir 1319 de 1609 (T-239); se nao reproduzir, nada vale.
3. Contagem de acertos de a_p contra a forca bruta nos 1609 primos (p=1 mod 3, 13<=p<30000) para cada programa; erros, quantos devolvem 0, lista dos primeiros erros e classificacao do erro. Informativo: p=2 mod 3 (deve dar 0) e a faixa 13<=p<100000. Para psiE medir as DUAS copias (com e sem contador OP-152) e declarar se coincidem primo a primo.
4. Rodar cada programa uma vez (tentativa unica); nao iterar.

Parte B. Dizer, para cada documento, afetado / nao-afetado / indeterminado pela regra de T-239 (afetado = publica numero cujo produtor declarado ou comprovado tem a funcao defeituosa; nao-afetado; indeterminado = o texto nao permite decidir, com o que faltaria), pelo trecho e nao pelo nome. Para psiE: verificar por comando (busca-literal.js com controle positivo) quais trechos do documento nomeiam m2_ec_psiE e quais nao, e se o main de psiE computa S1, psi_E e S_sqrt numa so passagem (leitura do main, marcada como leitura). TENTAR REFUTAR a classificacao que sair: procure prosa que atribua o numero a outro programa. O efeito numerico nos numeros publicados (S1, psi_E, S3 ate 10^8; theta; mu) NAO e medido nesta tarefa (10^8 e 10^9 estao fora do alcance do bundle); diga isso e declare o que ficaria a medir. Claims nao se retratam; para afetado, proposta em `outbox/propostas.md` via `node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-247` com criterio de morte.

### 4. CRITERIO DE MORTE (pre-registrado no front matter da tarefa, transcrito)

A tarefa falha se AMBAS as funcoes acertarem 1609 de 1609 (os dois indeterminados viram nao-afetados e a proposta de nota de errata a eles cai); uma tentativa. Leitura operacional: acerto = a_p da funcao igual ao a_p da forca bruta; o criterio dispara so se as duas tiverem zero erros nos 1609. O criterio de OP-915 ("psiE acerta 1609 de 1609") e a metade psiE deste. Resultado negativo tambem passa por revisao.

### 5. LIMITES

Nao ha modelo nulo (nao e estatistica candidata) nem dado aleatorio. A forca bruta cobre 13<=p<30000 (100000 informativo): os numeros publicados chegam a 10^8 e 10^9 e a medicao nao os reproduz. a_p errado na faixa pequena e evidencia de defeito da funcao, nao do valor dos numeros publicados.

## Equivalencias de caminhos legados

- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v2.cpp` -> `research/tarefas/T-247/outbox/codigo-recuperado/m2_ec_logdetrend_v2.cpp` (sha256 `3308a384818070cc0426036201e9a33c701e5c3248b5d3579c799f85b4d6daf3`; recuperado do git)
- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp` (pre-OP-152) -> `research/tarefas/T-247/outbox/codigo-recuperado/m2_ec_psiE.pre-OP-152.cpp` (sha256 `b8b6ea9a7fea1113e893452096dfabfbfa4953be4da0093b7c819e30b45383ab`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Afirmacao de ausencia: motor com versao, denominador e controle positivo; grep com -i e -F juntos e proibido (use busca-literal.js). Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.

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
| artefato:fontes-legadas/psiE | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | 56570a3d12a93bceb86aed18fa55b28c4e571b5872bdc17ca21465e583706d9f | OBJETO: compute_ap_fast (l.109-140), guarda na l.133 (com contador OP-152) |  |
| artefato:fontes-legadas/fast | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | CONTROLE POSITIVO: compute_ap_fast original (l.96-127), 1319 de 1609 em T-239 |  |
| artefato:T-247/ldv2 | research/tarefas/T-247/outbox/codigo-recuperado/m2_ec_logdetrend_v2.cpp | 3308a384818070cc0426036201e9a33c701e5c3248b5d3579c799f85b4d6daf3 | OBJETO: compute_ap recuperado do git (329f324e^) | montando_contexto |
| artefato:T-247/psiE-pre | research/tarefas/T-247/outbox/codigo-recuperado/m2_ec_psiE.pre-OP-152.cpp | b8b6ea9a7fea1113e893452096dfabfbfa4953be4da0093b7c819e30b45383ab | psiE antes do contador OP-152 (blob git de 329f324e^) | montando_contexto |
| artefato:fontes-legadas/res-05-16 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | documento em questao: tabela S1/psi_E/S3 |  |
| artefato:fontes-legadas/res-ldv2 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md | a05e0051a470d48a2ed6c5e44b0b6802a0500fad8fe10caa23a03d6fe16eda1a | documento em questao: resultados do logdetrend_v2 |  |
| artefato:T-239/gera | research/tarefas/T-239/outbox/codigo/gera-medicao-ap.js | 1a51803dd7ef4d2b9f586d479e6d6b20821ebfb50473b2ef16fa94506a4f60ba | harness de T-239 (modelo de extracao verbatim) |  |
| artefato:T-239/main | research/tarefas/T-239/outbox/codigo/main-medicao-ap.inc | 827afb0dfc0cac99d4ed080da516b4a7f02a2c33142a87e5fe215abee997a975 | main de contagem de T-239 (modelo) |  |
| artefato:T-239/suc | research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | 5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327 | sucessor compute_ap_fast_v2 de T-239 (referencia) |  |
| artefato:T-239/medicao | research/tarefas/T-239/outbox/tabelas/medicao-ap-30000.txt | 702412f76552b6a564b9b44718505771d43f7d2d0a7c7ca771e0931b79b500bf | saida de T-239 (1319/1609 e 1605/1609) |  |
| artefato:T-239/prereg | research/tarefas/T-239/outbox/tabelas/preregistro.txt | c495e08d19cadf7c5b7ad23d02246c04fd5139866828c3b4201f130ce8efdd55 | pre-registro de T-239 (modelo) |  |
| artefato:T-239/class | research/tarefas/T-239/outbox/tabelas/classificacao-consumidores.csv | 704d50b311a53c3ec360e50c8f981aab7774e798b086eb3cc8d8c6abd21b31b7 | classificacao de T-239 (linhas psiE e logdetrend_v2) |  |
| artefato:T-239/resultado | research/tarefas/T-239/outbox/resultado.md | 080bfd114aac26bc6ae49f86ee8a64af050b920c400a45d640ad4031ae87f65b | resultado de T-239 |  |
| RC-T-239 | research/revisoes/RC-T-239-t-239-criterio-de-morte-do-sucessor-dispara-auditoria-sobre-.md | 1d27a6acaba922c60dbdeceed869b224d25cb7e1f8a9da503f76474657d4252a | parecer com o achado A2 |  |
| OP-915 | research/oportunidades/OP-915-m2-ec-psie-cpp-133-tem-a-mesma-guarda-c-0-de-m2-ec-fast-cpp-.md | 4d6b76de3018eeb9edce0c52476d9455f4e72bfe4d0c5faf7bb279a29447b85e | origem da tarefa |  |

## Exclusoes

| caminho | motivo |
|---|---|
| C-012 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| C-013 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/tarefas/T-045, T-049, T-056, T-061, T-084, T-085, T-087 a T-097, T-104, T-211, T-235 e demais outboxes consumidoras de m2_ec_fast | fora do objeto (a_p de psiE e logdetrend_v2, nao de fast); varredura-consumidores.txt e classificacao-consumidores.csv de T-239 as cobrem |
| fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp | sem a guarda (OP-915: grep -E nos 3 arquivos .cpp); nao e objeto |
| research/tarefas/T-240 a T-246, T-239/lease | outras tarefas em paralelo; nao tocadas |
| research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-v2-2026-05-17.md e demais espelhos de research/linhagens | espelhos migrados dos documentos legados incluidos; herdam a classificacao do original |
| research/oportunidades/OP-* e research/revisoes/RC-* (exceto OP-915, RC-T-239) | pareceres e registros, nao produzem a_p |
| research/projecoes/, research/avaliacoes/, research/rodadas/, tarefas/*/bundle, tarefas/*/eventos, *.log.md | vistas geradas, ordens, copias congeladas de outras tarefas e historicos |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend_v2.cpp (git, 329f324e^) | copia com o mesmo sha256 3308a384... da recuperada; so uma entra |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-033-registry-linha-101-c-013-e-incoerente-com-seu-proprio-docume.md | C-013 | titulo | OP-033 — REGISTRY linha 101 (C-013) e incoerente com seu proprio documento-base: datada 14 |
| research/oportunidades/OP-053-resumo-do-registry-declara-c-013-retratado-por-r-10-mas-a-r-.md | C-013 | titulo | OP-053 — resumo do REGISTRY declara C-013 retratado por R-10, mas a R-10 retrata outra fra |
| research/oportunidades/OP-120-validar-js-resolve-wikilink-dentro-de-citacao-verbatim-no-ma.md | C-013 | titulo | OP-120 — validar.js resolve wikilink dentro de citacao verbatim no manifesto-montagem e re |
| research/oportunidades/OP-136-a-retratacao-de-c-013-e-afirmada-em-4-lugares-e-registrada-e.md | C-013 | titulo | OP-136 — a retratacao de C-013 e afirmada em 4 lugares e registrada em 0: F-02 traz enunci |
| research/oportunidades/OP-153-bundle-congela-o-fonte-de-um-produtor-sem-congelar-provenien.md | C-012 | titulo | OP-153 — bundle congela o fonte de um produtor sem congelar proveniencia: o baseline de ve |
| research/oportunidades/OP-156-o-objetivo-de-t-058-e-o-enunciado-verbatim-de-c-013-claim-re.md | C-013 | titulo | OP-156 — o objetivo de T-058 e o enunciado verbatim de C-013, claim RETRATADO: REGISTRY li |
| research/oportunidades/OP-198-theta-raw-1-200-da-base-de-c-013-e-o-teto-exato-da-grade-de-.md | C-013 | titulo | OP-198 — theta_RAW=1.200 da base de C-013 e o teto exato da grade de find_theta em m2_ec_l |
| research/oportunidades/OP-200-m2-ec-logdetrend-cpp-produziu-os-quatro-theta-de-c-013-sem-c.md | C-013 | titulo | OP-200 — m2_ec_logdetrend.cpp produziu os quatro theta de C-013 sem conferir nenhum valor  |
| research/oportunidades/OP-201-criterio-de-morte-de-t-049-preve-so-claim-vivo-substitui-ou-.md | C-013 | titulo | OP-201 — criterio de morte de T-049 preve so claim vivo (substitui ou convive) e o acervo  |
| research/oportunidades/OP-202-a-convencao-da-coluna-evidencia-do-registry-nunca-foi-escrit.md | C-012 | titulo | OP-202 — a convencao da coluna Evidencia do REGISTRY nunca foi escrita: nas quatro linhas  |
| research/oportunidades/OP-203-o-id-r-14-tem-tres-reivindicantes-distintos-e-nenhum-enactad.md | C-013 | titulo | OP-203 — o ID R-14 tem tres reivindicantes distintos e nenhum enactado: P-017 (preprint co |
| research/oportunidades/OP-294-registry-md-linhas-21-22-listam-c-013-entre-os-claims-retrat.md | C-012, C-013 | titulo | OP-294 — REGISTRY.md linhas 21-22 listam C-013 entre os claims retratados e a linha 101 ma |
| research/oportunidades/OP-297-as-linhas-30-e-61-do-documento-base-de-c-012-pareiam-theta-r.md | C-012 | titulo | OP-297 — as linhas :30 e :61 do documento base de C-012 pareiam theta_raw 0.918 com theta_ |
| research/oportunidades/OP-304-o-documento-que-se-declara-base-de-c-013-registra-linear-0-8.md | C-013 | titulo | OP-304 — o documento que se declara base de C-013 registra LINEAR 0.893 e LOG 0.547 e nao  |
| research/oportunidades/OP-315-c-013-esta-retratado-em-f-02-frontmatter-retracted-c-012-c-0.md | C-013, C-012 | titulo | OP-315 — ENCERRADA COMO DUPLICATA DE OP-136 — C-013 esta retratado em F-02 e o REGISTRY:10 |
| research/oportunidades/OP-834-fronteira-igualdade-x-limiar-de-t-139-e-tipografica-vs-aprox.md | C-013 | titulo | OP-834 — fronteira igualdade x limiar de T-139 e tipografica (= vs aproximadamente; C-013  |
| research/revisoes/RC-T-045-a-entrega-conta-tres-lugares-afirmando-a-retratacao-de-c-013.md | C-013 | titulo | RC-T-045 — a entrega conta tres lugares afirmando a retratacao de C-013 e sao quatro: REGI |
