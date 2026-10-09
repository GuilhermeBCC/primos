---
id: montagem:T-229:cb72a4f2-a641-407e-9740-e56e5d3f2157
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-09
atualizado_em: 2026-10-09
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-229
papel: agente-cientifico
tarefa_sha256: f2ce72d9f43f2f23f595f66450d41ac7cf8f26dec585b0c37765131057033408
tarefa_contrato_sha256: 71a51b2417a1915e1bd60cb662ac1a8e1dbe53b1dfb2e7c675492e39af82ab21
outbox: [resultado.md, como-regenerar.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-229

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-09 ('pode seguir' sobre a lista de pendencias da T-225); urgente. Origem: OP-879 (ler inteira). Modelo de entrega: T-225 (research/tarefas/T-225/outbox/). Fontes externas ja extraidas em fontes-t225/openai-math (003a); rede so na etapa 0. Nao julgar a correcao do manuscrito. Ausencia exige controle positivo (AGENTS.md 2.10). NAO promover nem retratar claim; propostas em outbox/propostas.md. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T229-s1`, 2026-10-09, etapa 0)

Tarefa de literatura, nao experimento numerico: ler o Corolario 1.2 de `openai/math` 003 (manuscrito
`003a`, "The Quasi-Riemann Hypothesis: A Zero-Free Half-Plane Re(s)>7/8", commit
`fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb`, proveniencia em `fontes-t225/README.md`) e classificar cada
afirmacao do projeto sobre o menor nao-residuo quadratico `n(p)`. O mesmo ator monta e executa; nao
julga a entrega. Edicao autorizada: somente `research/tarefas/T-229/outbox/`. Obrigatorias:
`resultado.md` (com a tabela afirmacao x Corolario 1.2) e `como-regenerar.md`. Opcionais:
`tabelas/*.csv|*.txt|*.json`, `codigo/*.js`, `propostas.md` (via `node research/ferramentas/propor.js`).

### 2. FONTE EXTERNA E PROFUNDIDADE DE LEITURA

O bundle congela `fontes-t225/openai-math/excertos/003a.excerto.txt` (regra mecanica de T-225: §1-§2,
referencias inteiras, janelas por termo). O Corolario 1.2 esta INTEIRO nele: enunciado e prova nas
linhas 285-308 do excerto (= linhas 420-442 do texto integral `integral/003a.layout.txt`, que NAO esta
no bundle por tamanho, 738292 bytes). Marcador obrigatorio (AGENTS.md 2.11): `[LIDO — 003a excerto,
§1 Corolario 1.2, l.x]`; nunca "texto completo". A bibliografia esta inteira no excerto: "a bibliografia
de 003a nao lista X" e afirmacao sobre a secao completa. Para ausencia no CORPO de 003a, o bundle traz a
varredura do texto integral feita na montagem (`research/tarefas/T-229/fontes-externas/portao-t229.md`
§4, `busca-literal.js`, controle `Vinogradov`): o executor pode citar esses zeros COMO saida da montagem,
com o limite de que sao busca por termo (sensivel a caixa; hifenizacao do pdftotext escapa), nao leitura.
As duas fontes citadas pela prova — [2] Bhargava-Ivanyos-Mittal-Saxena (Conjecture 6.3, Theorem 6.7) e
[10] Galbraith — NAO estao no bundle: o que elas provam so pode ser afirmado como "segundo 003a".
Estado de verificacao: `lean-docs/003.md` ("The paper's later applications are not included") e
`formalization-extrato.yaml` (`review: status: unchecked`); `README-openai-math.md` para a ressalva do
release. Registrar o que essas fontes declaram, e mais nada.

O bundle congela tambem `fontes-t225/openai-math/excertos/003b.excerto.txt` (companheiro da familia 003,
prova alternativa de Re s > 11/12): a montagem achou nele (l.80-90 do excerto = l.80-90 do integral
`003b.layout.txt`, `grep -n`) a MESMA consequencia para o menor nao-residuo, atribuida ao metodo de
Rodosskii [42] "in the form recorded in [33, Theorem 13.12]" e a BIMS [3, Theorem 6.7]. Isso e material
de atribuicao (classe perde-precedencia / complementada) e o executor o le com o mesmo marcador.

### 3. AFIRMACOES DO PROJETO A CLASSIFICAR (lista minima pre-registrada)

O executor classifica no minimo as afirmacoes abaixo e varre o `REGISTRY.md` inteiro e
`RETRACTIONS.md` em busca de outras sobre `n(p)` (afirmacao acrescentada declara onde foi achada):

- (A-01) F-03, `REGISTRY.md` l.30: proximo passo `ω(P_p) = O(log p)` riscado como "falso por citacao
  (Graham–Ringrose via ω ≥ n(p))" e "O alvo vivo e ω(P_p) = O(polylog p)".
- (A-02) C-081, `REGISTRY.md` l.130: `ω(P_p) ≥ n(p)`, Graham–Ringrose, "estado da arte publicado",
  "Sobrevive intacta a conjectura ω = O(polylog p)".
- (A-03) `MED-C081-omega-exato-ate-1493.md` §2 (cota `ω ≥ n(p)`, 0 violacoes em 116 primos), §6 (cadeia
  e precedencia), §9 (coluna `n(p)`).
- (A-04) `research/evidencias/n-menor-nao-residuo.js` (cabecalho: `{0,...,n(p)-1}` e clique, logo
  `ω ≥ n(p)`; produtor da coluna `n(p)`).
- (A-05) `research/labs/ramsey-paley-clique/lab.md` (criterio de encerramento resolvido por Graham–Ringrose;
  `O(polylog p)` intocada).
- (A-06) C-076, `REGISTRY.md` l.125 (`O(p^1.88)` condicional) e `OP-178` (a condicao real inclui
  `ω = O(log p)`).
- (A-07) `PREPRINT_DRAFT.md` do lab arquivado (Paley Clique Conjecture aberta; problema 4, Burgess para
  `σ*`; referencia [GR90]).
- (A-08) `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex`: o executor le e lista o que
  ele afirma sobre `n(p)`, `ω(P_p)` e cotas de cliques de Paley.
- (A-09) `m2_ec_fast.cpp` l.1 e l.16-22 (comentarios "Cornacchia ... O(log p)" com busca deterministica
  `g=2,3,...` de nao-residuo) e l.106-112 (Tonelli-Shanks com busca deterministica `z=2,3,...`).
- (A-10) `OP-209` e `OP-333` (Graham–Ringrose nunca lido na fonte): o executor diz se 003a altera algo
  nisso (bibliografia inteira no excerto).
- (A-11) `OP-105`, `OP-106`, `OP-206`: o que afirmam sobre `n(p)`.

"Afirmacao do projeto sobre n(p) alem de citacao de literatura" (operacionalizacao do criterio de
morte, fixada aqui): enunciado do projeto cujo conteudo usa `n(p)` (desigualdade, definicao aplicada,
computacao, custo de algoritmo que depende de `n(p)`) e que nao se reduz a reproduzir o enunciado de
Graham–Ringrose. O executor decide por afirmacao, com trecho verbatim e linha.

### 4. CLASSES (pre-registro; nao se redefinem depois de ler)

Toda classificacao e CONDICIONAL a correcao do manuscrito ("se 003a estiver correto").
- **superada**: 003a declara provar algo que a afirmacao trata como aberto, conjectural ou alvo, ou
  declara cota estritamente melhor que a que a afirmacao apresenta como estado da arte.
- **contradita**: o enunciado de 003a, se correto, implica a negacao da afirmacao.
- **perde-precedencia**: a afirmacao reivindica originalidade de um resultado que 003a enuncia, ou que a
  bibliografia de 003a atribui a trabalho anterior.
- **complementada**: 003a da resultado relacionado que nao muda o status da afirmacao.
- **intocada**: nenhuma relacao logica com o Corolario 1.2.
Empate: vale a mais conservadora para o projeto so se o trecho sustentar as duas; senao, a que o trecho
sustenta. ATENCAO de direcao: `ω ≥ n(p)` e Graham–Ringrose sao cotas INFERIORES; o Corolario 1.2 e cota
SUPERIOR de `n(p)`. O executor demonstra em poucas linhas, para cada classe diferente de `intocada`,
qual implicacao liga os dois enunciados (AGENTS.md 2.3: sem "obvio").

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese (de OP-879):** se o Corolario 1.2 vale, alguma afirmacao do projeto sobre `n(p)` e
  superada, contradita ou perde precedencia, porque o projeto usa `n(p)` como cota inferior de `ω(P_p)`
  e mira `ω = O(polylog p)`.
- **Predicao:** escrita pelo executor no inicio de `resultado.md`, antes da tabela.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** a tarefa falha se nenhuma afirmacao do projeto
  sobre `n(p)` existir alem de citacao de literatura (Graham-Ringrose em C-081), medido com controle
  positivo (fonte: saida do portao de precedencia congelada no bundle = `portao-t229.md` §3). A entrega
  conta as afirmacoes que passam pela operacionalizacao da §3 e declara o numero ao lado do criterio.
- **Rigor pretendido:** R1 (leitura de literatura com trechos verificaveis).
- **Estado de execucao:** `passou` se o criterio de morte nao disparar; `falhou` se disparar. Nenhuma
  classe da tabela entra no criterio: uma tabela toda `complementada`/`intocada` e resultado valido.

### 6. CONTROLES

- Controle de leitura: o enunciado do Corolario 1.2 reproduzido LITERALMENTE do excerto, com linha,
  conferido por `research/ferramentas/busca-literal.js` sobre a copia em `bundle/arquivos/` (rodar a
  ferramenta pelo caminho e permitido; ler fonte fora do bundle nao). Publicar comando e saida.
- Controle de classificacao: para cada classe diferente de `intocada`, trecho de 003a E trecho do
  projeto, ambos verbatim, com arquivo e linha, conferidos por script (modelo:
  `research/tarefas/T-225/outbox/codigo/verifica-trechos.js`, NAO congelado aqui; reescrever).
- Ausencia sobre o PROJETO: so com motor, denominador e controle positivo. A saida da montagem
  (`portao-t229.md`: 4418 arquivos, 82 nao-UTF-8 ignorados, 8 controles reencontrados) pode ser citada
  como tal; a etapa 1 pode rodar `busca-literal.js` sobre `bundle/arquivos/`.
- Anomalia (papel §7): se o executor achar defeito em artefato do projeto (por exemplo, em A-09), reporta
  antes de interpretar e, se precisar de teste numerico, roda codigo proprio em `outbox/codigo/` (sem
  rede, sem ler fora do bundle) e propoe oportunidade em `propostas.md`.

### 7. PORTAO DE PRECEDENCIA (resultado da montagem, para citacao)

`portao-t229.md` (congelado). Consulta 2: 4418 arquivos sob oito raizes (§1 do arquivo); hits:
`não-resíduo` 32 (casa tambem "nao residuo" = sobra, falsos positivos em OP-014/316/641/644, CES-N-001),
`nonresidue` 12, `non-residue` 7, `Graham–Ringrose` 55, `Ringrose` 56, `Burgess` 2, `Linnik` 5 (metodo
de dispersao, nao n(p)), `least quadratic` 3, `Tonelli` 3; zero hits para `Ankeny`, `weak GRH`,
`Bhargava` nestas consultas (sem controle da mesma palavra). `n(p)` e `Vinogradov` so na consulta 1, por
ruido (OP-880: o portao normaliza `n(p)` para `n p` e descarta comparadores). Isto e "zero hits para
estas consultas", nao ausencia de precedente.

### 8. PROIBICOES

Sem rede. Nao julgar se 003a esta correto. Nao promover nem retratar claim; rebaixamento ou retratacao so
como proposta em `outbox/propostas.md` via `propor.js`. Nao escrever em `fontes-legadas/`,
`research/evidencias/`, REGISTRY, `artigos/`, `fontes-t225/`. Nao usar `grep -i -F` juntos. Nao dizer
"descobri"; autoria de toda hipotese do projeto e de Guilherme Farias Lima. Nao tocar nas pastas de
T-226, T-227, T-228, T-230 (rodam em paralelo). Claim token: `lease/lease.md`, unica leitura operacional
fora do bundle.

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
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| EXT-OAM-003a | fontes-t225/openai-math/excertos/003a.excerto.txt | 86acd6533b5d129e0549cd84ecde65e48f54d044966f6e81b9cd6938f255a6fa | 003a excerto mecanico de T-225: Corolario 1.2 inteiro (l.285-308) e bibliografia inteira |  |
| EXT-OAM-003b | fontes-t225/openai-math/excertos/003b.excerto.txt | a6c32ea22ff0323457dd24e95dcab00e55606156b2d1c0ff22e841f045a88e8e | 003b excerto mecanico de T-225: a mesma consequencia para n(p), atribuida a Rodosskii [42] e IK [33, Thm 13.12] (l.80-90) |  |
| EXT-OAM-LEAN-003 | fontes-t225/openai-math/lean-docs/003.md | 41e52ed718260e6feb1db218f8e97287e703cb63c6f16e6c36f5563e6e2395ce | escopo declarado da formalizacao Lean da familia 003 (aplicacoes do paper nao incluidas) |  |
| EXT-OAM-FORMALIZACAO | fontes-t225/openai-math/formalization-extrato.yaml | 43aa0fe2b366ff1242c96a5bf193100540da7dce4ec7dcb08ce9269c7b24ca0c | extrato do catalogo Lean: main_results, scope e review status |  |
| EXT-OAM-README | fontes-t225/openai-math/README-openai-math.md | 5e8878ee04866f52ec942852552b9c28db278f65691c7ab49a87c9e93a9199fd | README integral do release: procedimento de producao e ressalva de verificacao |  |
| EXT-OAM-CONTENTS-FAMILIAS | fontes-t225/openai-math/CONTENTS-familias.txt | 62143b575b1dff88cc165352d52929f614b42cb9cf16b1f57d8ace6733c4d8bd | resumo da familia 003 no CONTENTS.md |  |
| EXT-OAM-SHA-DOWNLOADS | fontes-t225/openai-math/SHA256SUMS-downloads.txt | 19744e09e72054f1905c9c995ab9ab8ded36815df413f3b61cf52e19c19b8b72 | sha256 do PDF de 003a |  |
| EXT-T225-README | fontes-t225/README.md | a36aef0c249761a9cf790f696f06aaeb84293bbd64cfafcf5eca80040dd7d3d8 | proveniencia de fontes-t225 e regra mecanica do excerto |  |
| T229-PORTAO-PRECEDENCIA | research/tarefas/T-229/fontes-externas/portao-t229.md | 27f012859ad639af0b455178cf4d5784e135968b505482ad413240b756be34cc | saida do portao de precedencia (4418 arquivos) e varredura do texto integral de 003a; fonte do criterio de morte |  |
| MED-C081-omega-exato-ate-1493 | research/evidencias/externas/MED-C081-omega-exato-ate-1493.md | b04d06a4d1b8b9ab55f44f296338c428dd4725345c0ba9670ee40c0591936a26 | A-03: omega >= n(p), cadeia Graham-Ringrose, coluna n(p) |  |
| research.evidencias.n-menor-nao-residuo | research/evidencias/n-menor-nao-residuo.js | 1972cfc5c6b6eb2580ba815973f16aece2f19d564f5e98816d0ce0817b57c2ed | A-04: produtor da coluna n(p) |  |
| LAB-RAMSEY-PALEY-CLIQUE | research/labs/ramsey-paley-clique/lab.md | b3fc2f9a5a9aec3fb9d2f09b0fd825e5be81201e31ce76263f8fc43c5828a017 | A-05: lab encerrado por Graham-Ringrose; polylog intocada |  |
| ART-RAMSEY-PALEY-PREPRINT-DRAFT | artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md | fe34d0b436314adca858e1d3f5ba3b8aaa6c3c8ec8acee43a343833814182250 | A-07: Paley Clique Conjecture, Burgess para sigma*, referencia GR90 |  |
| ART-09-PALEY-CLIQUE-RAMSEY | artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex | 6cfc4a11ccebb5f5fcc0f126e6e320198b0769bbf3e00d59dc7976f3eae9e828 | A-08: preprint Paley-Clique-Ramsey |  |
| SRC-M2-EC-FAST | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | A-09: busca deterministica de nao-residuo em Cornacchia e Tonelli-Shanks (fonte legada nao declarada no ledger; raiz legada autoritativa) |  |
| OP-879 | research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md | cc64242866a604ed08bfad1b5ae8eb4a00e94e449cf7b6f29d4ea36e2ec2e3bf | origem da tarefa |  |
| OP-105 | research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md | 025fa27b0dc4bda742b3e44ed4b9337fe0b98fb8d2769988218aa701a2b43dc5 | A-11 |  |
| OP-106 | research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md | 0947af75399e8b18e5a6f91fa31d3490f24fea35700ed613ca956166a42ae29c | A-11 |  |
| OP-178 | research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md | 43223225399b14c3b0752b604a2580c0fb0e3fc46ac11086d6e7b656fafc2099 | A-06 |  |
| OP-206 | research/oportunidades/OP-206-a-secao-8-de-med-c081-nao-regenera-a-coluna-n-p-nem-a-checag.md | 28a62ade0c04aaf6b8cf5ed98c05e432080b35948fb0a8efa694b93a06dd3da9 | A-11 |  |
| OP-209 | research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md | 790733587f81e14ba733a1634960a1683bb13eecdf4a408c5a4c678905bfa622 | A-10 |  |
| OP-333 | research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md | 25be12e47dda80427dbc45ed9b299f227381ad5c38c444101b52e6b0ec98df9d | A-10 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-t225/openai-math/integral/003a.layout.txt | texto integral de 003a, 738292 bytes (wc -c): sozinho estoura o teto de 1.000.000 bytes junto com as fontes do projeto. Entra pelo excerto mecanico de T-225 (Corolario 1.2 e bibliografia inteiros); a varredura por termo do integral esta em portao-t229.md §4. Fica no repositorio para a pergunta 10 do critico |
| fontes-t225/ (demais: excerto de 003c e das familias 007, 011, 012, 021, 026; comparator/*.lean; portao/; git/; scripts/; integral/ de outras familias) | outras familias ou outros enunciados (zero-free, Landau-Siegel); o Corolario 1.2 depende so de 003a. 003c (Landau-Siegel): 0 linhas com nonresidue/non-residue e 0 com Vinogradov no integral (grep -c -E, 643 linhas; controle Siegel: 5 linhas) |
| research/migracao/propriedade.md | lido na montagem para resolver propriedade (C-076 e C-081 em fase preparada -> REGISTRY legado autoritativo; demais fontes nao estao no ledger: research/ por id de front matter, artigos/ por porta nascido-no-repositorio, m2_ec_fast.cpp pela raiz legada). 196 kB; a etapa 1 nao resolve propriedade |
| research/migracao/MAPEAMENTO-LEGADO.md; research/governanca/papeis/{planejador,curador,diretor,zelador,revisor-critico,revisor-integrador}.md; papeis/aposentados/montador-contexto.md; protocolos/pulso-da-pesquisa.md | normas de outros papeis ou de migracao, puxadas por wikilink; nao instruem a execucao. Corte por orcamento |
| research/evidencias/brain/C-081/evidencia.md e research/evidencias/brain/C-076/evidencia.md | dossies de entidades em fase preparada: o enunciado autoritativo e a linha do REGISTRY congelado (dual-write evitado). A nota de C-076 sobre omega = O(log p) dentro da prova esta reproduzida em OP-178 (congelada) |
| research/linhagens/src/SRC-BRAIN-REGISTRY.md e research/linhagens/* (copias research/ de entidades legadas) | dual-write evitado: origem legada e a autoritativa |
| research/revisoes/RC-T-052-* (tres pareceres) e research/tarefas/T-052/ | historico do rito de C-081 (separacao das duas pernas da retratacao); o estado resultante esta na celula de C-081 no REGISTRY, em OP-209 e OP-333 (congelados). Hits do portao so por Graham-Ringrose |
| research/revisoes/RC-T-225-* | parecer que aceitou a proposta 4 de T-225 (origem de OP-879); OP-879 congelada transcreve o que importa |
| research/oportunidades/OP-014, OP-316, OP-641, OP-644; fontes-legadas/labs/curvas_elipticas_schoof/.../N-001-*.md; research/linhagens/ces/CES-N-001.md | falsos positivos do portao: 'nao residuo' = sobra/residual, nao nao-residuo quadratico (trechos na saida integral em portao-t229.md §3) |
| research/oportunidades/OP-107, OP-121, OP-423, OP-279, OP-878, OP-849, OP-024 e demais .log.md com hit | citam Graham-Ringrose/OP-106 de passagem ou casam Vinogradov (BV/VK); sem afirmacao propria sobre n(p) |
| fontes-legadas/labs/sato_tate_vertical_cliques/referencias/*.txt (Conrad 2014, Buchaev-Tsfasman 2026, Kiritchenko et al. 2025) e PRECEDENCIA_C5_T5.md / STV-precedencia-c5-t5.md | texto de literatura de terceiros (padroes de residuos); nao e afirmacao do projeto. PRECEDENCIA_C5_T5 usa residuo/nao-residuo como condicao em diferencas de cliques, sem n(p) |
| fontes-legadas/labs/sato_tate_vertical_cliques/referencias/*.pdf e *.png (82 arquivos nao-UTF-8 ao todo, lista em portao-t229.md §1) | binarios; o portao nao os le. Inclui kunisky_yu_2023_sos_lower_bound_paley_clique.pdf, literatura de terceiros |
| research/revisoes/RC-T-091-*, RC-T-092-r2-* (Tonelli-Shanks) | pareceres de reproducao numerica de M2/Schoof; mencionam Tonelli-Shanks como implementacao, sem afirmacao sobre n(p) ou custo |
| fontes-legadas/brain (demais arquivos com hit Vinogradov: teoria_rh, uniformidade_tensorial_vaughan, concluidas/teoria_unificada) e artigos/06_tensorial_uniformity, paper_primorial_dilation | Vinogradov = Bombieri-Vinogradov ou Vinogradov-Korobov, nao a conjectura do menor nao-residuo. Nota: uniformidade_elliott_halberstam enuncia nivel 1-eps so para modulos primoriais; a implicacao de Tao [26] (EH => Vinogradov) exige EH geral e nao se aplica; T-225 ja classificou essa fonte (O6-h) |
| research/tarefas/T-001 a T-228, T-230, T-231 (serie) | regra de serie (OP-367): copias congeladas e entregas; as fontes primarias que elas citam sobre n(p) estao acima. T-226..T-228, T-230 rodam em paralelo e nao sao tocadas |
| research/projecoes/, research/avaliacoes/ | vistas geradas; nao sao superficie de afirmacao |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-845-indicespropriedade-de-t-155-outbox-indexar-corpus-js-e-medir.md | SRC-BRAIN-REGISTRY | titulo | OP-845 — indicesPropriedade de T-155 (outbox indexar-corpus.js e medir-dedup-t155.js) guar |
| research/revisoes/RC-T-155-r2-indicespropriedade-guarda-um-registro-por-origem-legada-e-89.md | SRC-BRAIN-REGISTRY | titulo | RC-T-155-r2 — indicesPropriedade guarda um registro por origem_legada e 89 entidades divid |
