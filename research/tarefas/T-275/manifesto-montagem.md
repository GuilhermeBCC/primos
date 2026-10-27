---
id: montagem:T-275:07be1aac-0d18-48d4-9411-df2e20c0e953
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-27
atualizado_em: 2026-10-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-275
papel: agente-cientifico
tarefa_sha256: 77557ecc993ece50637d3f2ac9d85440d3aec9f018adc8cc567fdd50eed8e3ab
tarefa_contrato_sha256: 7c7e6d2605c13b02cb89c816f6e8bce8af8516f02cfa1de724be8517a6198c9f
outbox: [resultado.md, como-regenerar.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-275

## Instrucoes

Origem: pedido do dono em 2026-10-27 ('procure pelos novos papers que a OpenIA divulgou'); precedentes T-225 (`fontes-t225/`), T-270 (`fontes-t270/`, `research/tarefas/T-270/fontes-externas/`), T-226 (Jacobsthal, tabelas de Ziller) e OP-876, OP-897. Fontes externas: `https://github.com/openai/PrimeGaps186` (commit `61340d0b74163003b32756bb16e91d9209a5e330`), `https://github.com/openai/LongGapsBetweenPrimes` (`03a1190d0bc5502d9f54eeb60ad3e45e22b0df0b`), `https://github.com/openai/ten-proofs` (`94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6`), resolvidos por `git ls-remote ... HEAD` em 2026-10-27. Baixado em diretorio vazio do scratchpad; nada baixado foi executado (inclui `prime_gap_186_certificate.py`, que nem foi baixado). Proveniencia, licenca e profundidade de leitura em `fontes-t275/ext/README.md`. A etapa 1 nao usa rede.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS

Tarefa de literatura e de mapeamento, nao experimento numerico. Para cada um dos tres resultados: (a) dizer o enunciado e a profundidade de leitura; (b) compara-lo com o estado da arte publicado que o proprio bundle sustenta; (c) mapear, por objetivo de `research/objetivos/OBJETIVOS.md` (1 a 6), se alguma afirmacao do projeto fica superada, contradita, sem precedencia, complementada ou intocada; (d) dar o criterio de morte e dizer se disparou.

O mesmo ator monta e executa; nao julga a entrega. Edicao autorizada: somente `research/tarefas/T-275/outbox/`. Obrigatorias: `resultado.md` e `como-regenerar.md`. Opcionais: `propostas.md` (via `node research/ferramentas/propor.js`), `codigo/*.js`, `tabelas/*`.

### 2. PROFUNDIDADE DE LEITURA (AGENTS.md 2.11)

Marque toda citacao de fonte externa `[LIDO — excerto <arquivo>, linha n do excerto]`, `[LIDO — README integral]` ou equivalente. O bundle tem **excertos**, nao os PDFs: `excertos/long_gaps.excerto.txt` (resumo, introducao, Teorema 1.1, Proposicao 1.2, intervalo dos primos auxiliares e a prova do Teorema 1.1 a partir da Proposicao 1.2, §3 ate (3.1) e o inicio da escolha de b), `excertos/ten-proofs-cap9.excerto.txt` (resumo do capitulo 9, introducao, Teorema 1.1, esboco da prova §1.1 e inicio de §2), `excertos/fkm-prop2.excerto.txt` (Teorema 1 e Proposicao 2 de FKM), mais README, `formalization.yaml`, `Challenge.lean` e `LICENSE` integrais dos tres repositorios.

O executor da etapa 0 leu **alem do bundle**: `long_gaps.pdf` inteiro (8 paginas, incluindo §4 e a lista de referencias), o capitulo 9 de `ten-proofs-oai.pdf` inteiro (§1-§3), o resumo e o inicio de §1 de `short_gaps_numerics.pdf`. Essa leitura vale como informacao sobre o que os excertos omitem; **toda afirmacao citada tem de estar no bundle**. A prova do §4 de `long_gaps.pdf` e a prova do capitulo 9 de `ten-proofs-oai.pdf` nao foram verificadas por ninguem neste projeto.

Afirmacao de **ausencia** sobre um artigo so como 'o excerto nao menciona X; o corpo nao esta no bundle'. Para `long_gaps.pdf` ha uma varredura do texto completo (`varreduras/long_gaps-ausencia.txt`: zero hits para Jacobsthal, covering system, primorial, Maier, Pomerance, Iwaniec; controles Konyagin e Erdős–Rankin reencontrados) e para `ten-proofs-oai.pdf` outra (`varreduras/ten-proofs-termos.txt`: zero hits para Paley, Jacobsthal, quadratic residue, circulant, clique, R(3, 10); controle Shannon reencontrado); cite-as com o motor (`rg-harness`, ripgrep 14.1.1), o denominador (1 arquivo cada) e o controle, e diga que sao varreduras do texto `pdftotext`, nao do PDF.

**Nao lidos, nenhuma afirmacao:** `PrimeGaps186.lean`, `LongGapsBetweenPrimes.lean`, `MulticolorTriangleRamsey.lean`, `prime_gap_186_certificate.py`, o artigo principal 'Improved short gaps between primes' (ref. [8] do certificado; **nao esta no repositorio nem foi achado**), os capitulos 1-8 e 10 de `ten-proofs-oai.pdf`, `long_gaps_abridged_cot.pdf`, o corpo de Polymath 8b e de FGKMT. As cotas de FGKMT e de Rankin que o resultado cita sao **as que `long_gaps.pdf` atribui a eles** (excerto, l.14-28), nao leitura dos artigos deles. O 246 e o 6 de Polymath 8b estao em `fontes-externas/README.md` com o marcador `[LIDO — abstract, via resumo parafraseado]`; o bundle nao tem o abstract verbatim.

Verificacao de qualquer dos tres resultados: **nenhuma por este projeto.** Os `formalization.yaml` dizem `review: status: self-assessed` (PrimeGaps186, LongGaps) e `agent-reviewed` (ten-proofs); o Lean nao foi compilado aqui. Toda classificacao e condicional a correcao dos resultados.

### 3. AS TRES PERGUNTAS DE MERITO DA TAREFA

(a) **PrimeGaps186.** O resultado e **condicional**. Diga quais sao os tres axiomas (`kloosterman3_bound`, `kloosterman2_correlation_bound`, `physical_integral_bounds`), de onde o README diz que vem cada um e, para cada um, se e teorema publicado (Deligne via Katz; Fouvry–Kowalski–Michel Proposicao 2 — compare o enunciado de `Challenge.lean` com o do excerto FKM, incluindo normalizacao e 'for any prime p') ou **nao** e teorema (a terceira e entrada numerica, com o certificado Python, nao executado, e o PDF de 23 paginas). Compare 186 com Polymath 8b (246 incondicional; 6 sob Elliott–Halberstam generalizada) **sem** chamar 186 de incondicional e sem dizer que 'bate' 246: o 186 depende de um axioma numerico que o Lean nao prova. Diga que o artigo principal nao foi lido.

(b) **LongGapsBetweenPrimes.** Compare a cota de `Teorema 1.1` com Rankin, FGKMT e a do 'GPT 5.6 Sol' **como `long_gaps.pdf` as cita** (excerto, l.14-32 do excerto): a razao entre a nova e a de FGKMT e log_2 X / log_3 X, e a razao contra a de Rankin e log_2 X (o artigo diz isso na linha seguinte ao Teorema 1.1). **Anomalia a reportar antes de interpretar:** a cota atribuida ao 'GPT 5.6 Sol' na introducao e escrita `log X · log_2 X / log_4 X`, com o `log_4 X` no denominador, o que seria **menor** que a de FGKMT e contradiz 'improving the work of Ford, Green, Konyagin and Tao'; o texto nao resolve (erro de digitacao do artigo ou outra leitura); nao a use como cota. Diga se o projeto tem afirmacao sobre gaps grandes que fique superada: o candidato pre-registrado e `draft_artigo_fase1.tex` l.218 ('state-of-the-art lower bounds on maximal prime gaps ... Ford, Green, Konyagin, Maynard, and Tao'). **Jacobsthal:** o artigo nao contem a palavra (varredura). A construcao escolhe uma classe residual `a_p` por primo `p <= x` para cobrir quase todas as posicoes de `[1, H]` (secao 3, excerto) e **termina** com a Proposicao 1.2, que usa primos auxiliares em `(z, y]` com `y = exp((log x)^C)` **acima** de `x` (excerto, l.47): logo o intervalo composto NAO e coberto so por primos `<= x` e o resultado **nao** e uma cota para `j(P_k)`. Relacione com o `K_crit` de C-020 (`~0.43·pi(B)^2`) e o `1.93·p_B` de CCL so no que o corpo lido sustentar; o que o corpo nao sustenta, diga que nao sustenta.

(c) **ten-proofs, item 9.** Enunciado: `R_k(3) >= (c·k^{1/3}/log k)^k` (Teorema 1.1 do capitulo 9) e `R_k(3) = k^{Theta(k)}` com o limite superior fatorial (2). Diga qual e o objeto (k cores, triangulo monocromatico, k grande) e que **nao e** o objeto de Paley/clique do projeto (`artigos/09_paley_clique_ramsey`, que trata de cliques em grafos de Paley e cotas inferiores para `R(k,k)` de duas cores; `C-086`, `R(3,10)`, duas cores). A varredura de `ten-proofs-oai.pdf` nao acha `Paley`, `clique` nem `quadratic residue`. A precedencia da 'escada de Paley' (memoria do projeto: carro-chefe, Tier 1) deve ser conferida contra o que o capitulo 9 de fato usa, e o executor diz o que o capitulo 9 usa (matrizes saturadas, cobertura de coordenadas, paletas; excerto §1.1) e que nao tem relacao com resíduos quadraticos.

### 4. CLASSES (pre-registro; nao se redefinem depois de ler)

- **superada**: a afirmacao do projeto apresenta como estado da arte, ou como valor aberto, o que o resultado externo (se correto) melhora ou fecha.
- **contradita**: o resultado externo (se correto) implica a negacao da afirmacao do projeto.
- **sem precedencia**: o projeto apresenta como descoberta ou novidade algo que o texto lido atribui a literatura anterior ou declara conhecido.
- **complementada**: ha relacao tematica sem dependencia logica; **intocada**: nenhuma; **nao depende**.
Em empate, vale a classe mais conservadora que o trecho citado sustentar. Uma classe diferente de 'intocada' exige o trecho do resultado e o trecho da afirmacao do projeto, ambos verbatim, com arquivo e linha.

**Afirmacoes do projeto a classificar (lista minima, derivada das varreduras de `fontes-externas/varreduras/`, nao escolhida a mao):**
- (G1) `draft_artigo_fase1.tex` l.218 (e l.278): FGKMT como 'state-of-the-art lower bounds on maximal prime gaps'.
- (G2) `conexao_cramer_crt.md`: 'Teorema Descoberto' `R(g,p) = sum_{q <= sqrt(g)} 1/q + delta`; 'gaps maximais naturais SAO bacias CRT naturais'; mapa de equivalencias, incluindo 'gap_real / Jacobsthal ~ 12.5x'.
- (G3) `RESUMO.md` de `primos_gaps` (Frente G): itens 1, 8 e 'proximos passos' 6 ('Comparar com literatura: Jacobsthal exatos, sistemas de cobertura, Ford-Green-Konyagin'); `Bacias Compostas Induzidas por CRT.md`; `bacias_compostas_crt.tex` l.358 e l.374-382.
- (G4) C-020, Frente C: `K_crit ~ 0.43·pi(B)^2` e `RESUMO.md` de `complexidade_np_bacias_crt`; CCL 'K_crit(B) ~ 1.93 * p_B' (`sintese_experimental.md` l.218; `p14_ponte_crt` l.73; `revisao_final.md` l.97). T-226 ja tratou da tabela publicada de Jacobsthal; nao refaca, cite-a.
- (G5) `uniformidade_elliott_halberstam.md` §3 e §5 ('Territorio novo', 'Ingrediente para gaps'), `artigos/06_tensorial_uniformity/en/main.tex` l.318 (problema aberto 3), `paper_primorial_dilation.md` (condicao P4, Zhang 2014).
- (G6) `primos_ramsey_inevitabilidade_estrutural.md` l.110 e `compilado_literatura.md` l.42 ('S(n) <= R_n(3) - 2').
- (G7) `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex` (tabela de cotas de Ramsey; 'R(22,22) > 5273'), `C-021` (isomorfismo crivo-clique), `C-086` (SAT + FWL para R(3,10)), `lab.md` de `inevitabilidade-estrutural-primos-ramsey`.
- (G8) Varra `REGISTRY.md` inteiro (claims C-NNN e R-NN) por outra afirmacao sobre gaps, Jacobsthal ou Ramsey; o que acrescentar declara onde achou (candidatos de partida: C-050, C-051, C-020, C-021, C-086).
- (G9) Objetivos 1 a 6 em `OBJETIVOS.md`: diga, com o controle de `varreduras/objetivos-termos.txt` (zero hits para gap, lacuna, Jacobsthal, Ramsey, Paley, cobertura, bacia, Erdős, Cramér; controle `primorial` reencontrado), que o texto do dono nao nomeia esses temas, e diga que ligacao por dossie ou nota de objetivo existe, se existir (por exemplo, a roda primorial do Objetivo 1 e o Objetivo 6 / `paper_primorial_dilation.md` citam Zhang).

**Leitura pre-registrada do criterio de morte.** `tarefa.md` diz 'nenhuma afirmacao do projeto **sob os objetivos**'. Para esta tarefa, conta para o criterio so afirmacao atribuivel a um dos seis objetivos por ligacao declarada no texto do dono (`OBJETIVOS.md`) ou no dossie do claim; afirmacao sem essa ligacao e **registrada e classificada**, mas nao conta. O executor escreve qual leitura aplicou, diz se o criterio disparou, e entrega o resultado como registro congelado mais os achados fora dos objetivos. Se o executor achar que a leitura estrita esconde um achado que o dono quereria ver, diz isso em frase propria: nao reescreve o criterio.

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese (do dono, T-275):** se os tres resultados estiverem corretos, ao menos uma afirmacao do projeto sob os objetivos fica superada, contradita ou sem precedencia.
- **Predicao (nao e criterio):** escrita pelo executor no inicio de `resultado.md`, antes da tabela.
- **Criterio de morte (o de `tarefa.md`, sem reescrita), com a leitura de §4.**
- **Rigor pretendido:** R1 (leitura de literatura com trechos verificaveis e varreduras de presenca; nada e medido numericamente).
- **Estado de execucao:** `passou` se o criterio nao disparar OU se disparar mas o resultado for entregue como registro; descreva qual caso.

### 6. CONTROLES

- Leitura: para cada trecho citado de excerto ou README, confira com `busca-literal.js` (ou `node`, nunca `grep -i -F`) que o trecho existe verbatim no arquivo do bundle e publique o comando. Cuidado com ligaduras (`ﬁ`, `ﬀ`) no `pdftotext`: a busca por 'sufficient' falha onde o texto tem 'suﬃcient'.
- Classificacao: cada classe diferente de 'intocada' cita os dois trechos.
- Ausencia sobre o PROJETO: so com motor, denominador e controle positivo (as varreduras de `fontes-externas/varreduras/COMANDOS.md` ja trazem os tres: 2156 arquivos legiveis, 82 ilegiveis, sete raizes). Rode um controle positivo proprio sobre `bundle/arquivos/` antes de afirmar que um termo e ausente de um arquivo.
- Tente refutar o 'nada sob os objetivos': procure no bundle passagem em que gaps, Jacobsthal, K_crit, Ramsey ou Paley sejam usados como premissa de afirmacao sobre sieve primorial, primalidade O(1), fatoracao, ECDLP, entropia ou RH (Objetivos 1-6), e diga se achou.
- Opcional (`outbox/codigo/*.js`): o fator `log_2 X / log_3 X` e `log_2 X` numericamente em alguns `X` (por exemplo `X = e^{e^{e^{t}}}`), so para dar ordem de grandeza do ganho; o ganho e assintotico e cresce de forma lentissima, e o executor diz isso. Nao e medicao de nada do projeto.

### 7. PROIBICOES

Sem rede. Nao julgar se os resultados estao corretos. Nao promover nem retratar claim; retratacao, rebaixamento ou nota so como proposta em `outbox/propostas.md` via `propor.js`. Nao editar `PSQ-*`, `artigos/`, `research/objetivos/`, `fontes-legadas/`, `fontes-t275/`; nota sobreposta, se couber, so pelo integrador via `sobrepor-nota.js` (proponha, nao crie). Nao usar `grep -i -F` juntos. Nao dizer 'descobri', 'percebi' nem 'nossa teoria'. Nao chamar de 'resolvido', 'provado' ou 'bate o estado da arte' nenhum dos tres resultados; 'o manuscrito declara', 'o catalogo Lean declara'. O 186 e **condicional**; o 246 e **incondicional**; nao os compare sem dizer isso na mesma frase.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| PSQ-PRIMOS-GAPS-RESUMO | fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md | 587bb66fe93ba780fc6ebce3ac48f44487867f49763a99bd43c983136a1bf53e | fonte cientifica autoritativa |  |
| PSQ-PRIMOS-GAPS-CONEXAO-CRAMER-CRT | fontes-legadas/brain/pesquisas/primos_gaps/conexao_cramer_crt.md | bf77b9593619e4d02683a5f8087c19b088bd7c5ec867b668b008cbc916d48afd | fonte cientifica autoritativa |  |
| PSQ-BACIAS-COMPOSTAS-INDUZIDAS-POR-CRT | fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md | 23e2fc7e02fe2197d5d0a0109b5dbdb03339aa484dee23129947206b666b2336 | fonte cientifica autoritativa |  |
| PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE | fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md | db298e8951ea1927490a696db362ae51ba6a8d3b576e8135952c1ad69f58d7cf | fonte cientifica autoritativa |  |
| IPR-PRIMOS-RAMSEY-INEVITABILIDADE-ESTRUTURAL | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md | 77ec4de11c9e2923945b059825f20d4d7fe4fa3a12bd5a3c4792dc81d2f79923 | fonte cientifica autoritativa |  |
| PSQ-UNIFORMIDADE-ELLIOTT-HALBERSTAM | fontes-legadas/brain/pesquisas/teoria_rh/uniformidade_elliott_halberstam.md | 7a987a0eb5429886a7072563f822a0a2b4f29ba0ccc7213ead75fd0be680276e | fonte cientifica autoritativa |  |
| PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md | fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789 | fonte cientifica autoritativa |  |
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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 59139b2f8c9a1db5b9335dc75f98424845a91cf229f1466a08496e92dc251899 | perfil normativo e papel |  |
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

| research.objetivos.v1 | research/objetivos/OBJETIVOS.md | 9a292ed78fa02c8263842e225f7cb057a756dace43b3cfe1ba5f64681f6576e1 | superficie viva do texto dos 6 objetivos |  |
| EXT-T275-README | fontes-t275/ext/README.md | 02fa7eef9b3b67ba5720598824451ae5a10aa3e342b4381ae78ddf34a012600a | proveniencia, licenca e profundidade de leitura |  |
| EXT-T275-COMANDOS | fontes-t275/ext/varreduras/COMANDOS.md | 22f7321d14eeea85c55e00c6f43ce968007b7966a33f120667931b585b86a391 | comandos, motor, denominador e contagens das varreduras |  |
| EXT-T275-SHA | fontes-t275/ext/SHA256SUMS-downloads.txt | 56549c43ddce40b9e5c8e87e6c256aa626260ee158796cdf23036087d02e3bf5 | sha256 dos downloads, inclusive nao congelados |  |
| EXT-T275-EXC-long_gaps | fontes-t275/ext/excertos/long_gaps.excerto.txt | 6c27f851d25fabc787a55b7c54598e85d57e24f9422ef56598d81ae7d1ed9cda | excerto do texto externo (pdftotext) |  |
| EXT-T275-EXC-ten-proofs-cap9 | fontes-t275/ext/excertos/ten-proofs-cap9.excerto.txt | 90a3e39202d2762fa79842966646b1f88e5cbc8e520897aacfc45385d4d2fac7 | excerto do texto externo (pdftotext) |  |
| EXT-T275-EXC-fkm-prop2 | fontes-t275/ext/excertos/fkm-prop2.excerto.txt | 45a85f51edc00cfa7f6d5ac86048800c91c94ab55c02410e75f084fff40902e9 | excerto do texto externo (pdftotext) |  |
| EXT-T275-V1 | fontes-t275/ext/varreduras/varredura-1-repos-novos.json | ca9fdf4012ab8f6b70c8af42a6dc60d7001df60d0688b1c4c42d00ae2b42439f | saida integral de varredura de presenca |  |
| EXT-T275-V3 | fontes-t275/ext/varreduras/varredura-3-ramsey-multicolor.json | fda95ccbaab6c0cf1d556c6c4a8edf2d373d65435f18da29a84d6c8cdb4c6262 | saida integral de varredura de presenca |  |
| EXT-T275-VOBJ | fontes-t275/ext/varreduras/objetivos-termos.txt | d4068a70bc9ab08fa126efc77b2bd721c977a26ecac9f1fa5282d166025eeef2 | saida integral de varredura de presenca |  |
| EXT-T275-VLG | fontes-t275/ext/varreduras/long_gaps-ausencia.txt | 59e030dede2d702a51c03863d434137cc0204aa6b6bee4bdcd8a29ea43c3c8b8 | saida integral de varredura de presenca |  |
| EXT-T275-VTEN | fontes-t275/ext/varreduras/ten-proofs-termos.txt | 52a06030c53a715e57e137336d0a0922f13fe2e04c9451bd794035a3129ac970 | saida integral de varredura de presenca |  |
| EXT-T275-PrimeGaps186-README-md | fontes-t275/PrimeGaps186/README.md | be1e3ec09817391ee634f23c624b498fc0e5563f1c30ad1fbfadf57ae4bacb3b | copia verbatim do repositorio openai/PrimeGaps186 |  |
| EXT-T275-PrimeGaps186-LICENSE | fontes-t275/PrimeGaps186/LICENSE | c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4 | copia verbatim do repositorio openai/PrimeGaps186 |  |
| EXT-T275-PrimeGaps186-formalization-yaml | fontes-t275/PrimeGaps186/formalization.yaml | 8977ce060c1214afb4b71cb28a4c52d9d3db86d4d61183d0ece6ce57edf50752 | copia verbatim do repositorio openai/PrimeGaps186 |  |
| EXT-T275-PrimeGaps186-Challenge-lean | fontes-t275/PrimeGaps186/Challenge.lean | b99a403b1946547ef1926cd43ebce717640f7f76fa7e1f8f5a4b19ac2e53e1f0 | copia verbatim do repositorio openai/PrimeGaps186 |  |
| EXT-T275-PrimeGaps186-comparator-main-json | fontes-t275/PrimeGaps186/comparator/main.json | b3ca2d39558fdfdf5553c1b0b302817e03973892a2ca9722ff640a5f7854496e | copia verbatim do repositorio openai/PrimeGaps186 |  |
| EXT-T275-LongGapsBetweenPrimes-README-md | fontes-t275/LongGapsBetweenPrimes/README.md | e363845cbab559a90477e72cf0cb119e65100bfc559a0895d83edb8a4b8e6cda | copia verbatim do repositorio openai/LongGapsBetweenPrimes |  |
| EXT-T275-LongGapsBetweenPrimes-LICENSE | fontes-t275/LongGapsBetweenPrimes/LICENSE | cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30 | copia verbatim do repositorio openai/LongGapsBetweenPrimes |  |
| EXT-T275-LongGapsBetweenPrimes-formalization-yaml | fontes-t275/LongGapsBetweenPrimes/formalization.yaml | 78b4f4a680884118927aea9735d80a736e900847e4d95758f7deda1c19594b56 | copia verbatim do repositorio openai/LongGapsBetweenPrimes |  |
| EXT-T275-LongGapsBetweenPrimes-Challenge-lean | fontes-t275/LongGapsBetweenPrimes/Challenge.lean | 858493c4af7b0d384abc3d043d7574033dc3f63da61db853ad33c156d24d8552 | copia verbatim do repositorio openai/LongGapsBetweenPrimes |  |
| EXT-T275-LongGapsBetweenPrimes-comparator-json | fontes-t275/LongGapsBetweenPrimes/comparator.json | e6d8cbd92ff274b8dba64a1f79c74741b3a63372e4550b3ee72a52d18b6d3566 | copia verbatim do repositorio openai/LongGapsBetweenPrimes |  |
| EXT-T275-ten-proofs-README-md | fontes-t275/ten-proofs/README.md | fb1a59b06c3b855f10ef62e70c1dcf873b6f9a7641e752f5b25d917d5263f7e5 | copia verbatim do repositorio openai/ten-proofs |  |
| EXT-T275-ten-proofs-LICENSE | fontes-t275/ten-proofs/LICENSE | c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4 | copia verbatim do repositorio openai/ten-proofs |  |
| EXT-T275-ten-proofs-formalization-yaml | fontes-t275/ten-proofs/formalization.yaml | 464eb3e11eb02d74eab5b5d87d0cbf8d28056ace00a85a5096850523e7e88ff5 | copia verbatim do repositorio openai/ten-proofs |  |
| EXT-T275-ten-proofs-ComparatorChallenges-I-MulticolorTriangleRamsey-lean | fontes-t275/ten-proofs/ComparatorChallenges/I_MulticolorTriangleRamsey.lean | 12f969e50e5b09579849e25692c8cfc1d9351d09278ec9c5e4ea7c36756a6273 | copia verbatim do repositorio openai/ten-proofs |  |
| EXT-T275-ten-proofs-ComparatorChallenges-I-MulticolorTriangleRamsey-json | fontes-t275/ten-proofs/ComparatorChallenges/I_MulticolorTriangleRamsey.json | 03c4a87dfda6588dc685afbd4c6da4338f652166b24df0c4ff2f819ca22f5fd7 | copia verbatim do repositorio openai/ten-proofs |  |
| EXT-T275-ten-proofs-ComparatorChallenges-README-md | fontes-t275/ten-proofs/ComparatorChallenges/README.md | dcf5e36bf69cb5f4dbf1db9c0c9770e437d791b88e426cb46a3177ef5a224584 | copia verbatim do repositorio openai/ten-proofs |  |
| CCL-SINTESE-EXPERIMENTAL | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/sintese_experimental.md | ddb60164137efcf6c8f3071e856756ae1967f9100196e2ffa6125cc1b8d5785d | fonte cientifica autoritativa (CCL, K_crit ~ 1.93 p_B) |  |
| CCL-REVISAO-FINAL | fontes-legadas/brain/concluidas/relacao_quadrado_primo/revisao_final.md | 7680b838cecafe879c7eb45859f21be2ce1a7cdecdb4402732cc23f0c7ca6020 | fonte cientifica autoritativa (CCL) |  |
| CCL-P14 | fontes-legadas/brain/concluidas/relacao_quadrado_primo/resultados/p14_ponte_crt_2026-05-10.md | 3503ae3419c7f496b04e10266af119b7a5eb0984ec04589f3a104421d84d42da | fonte cientifica autoritativa (CCL, K_crit) |  |
| IPR-COMPILADO-LITERATURA | fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md | 646498084c282ef2597ae7e5d7a99c5230649ac7c6ffe3a139adba7c59c94213 | fonte cientifica autoritativa (Schur, Ramsey) |  |
| PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md | 39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390 | saida de C-020 (Frente C) |  |
| ART-PALEY-CLIQUE-RAMSEY | artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex | 179c46876b329fe6caf96b7619dbf251ec3d3c6ffcc5b2399dcf971d0ae8c2ba | preprint Paley/clique/Ramsey (cotas R(k,k)) |  |
| ART-06-TENSORIAL | artigos/06_tensorial_uniformity/en/main.tex | a9034029d096a7434175e8f73bd829f61e0c7d6ddec6b39af6d76abaf3642089 | problema aberto 3 (Maynard-Tao, bounded gaps) |  |
| ART-FRENTE-G-BACIAS | artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex | c4a07370ab67f8ebf2af70ae882eefab7a28af3e326268ea664bb1205b3c1989 | artigo da Frente G (Jacobsthal, FGKMT na bibliografia) |  |
| ART-FRENTE-C-DRAFT | artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex | 623e79ee9034ecc0287541fae65dfd691dbd141e630d00aef710d713a4dd5b85 | draft da Frente C (l.218: estado da arte de gaps maximais) |  |
| ART-PRIMORIAL-DILATION | artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md | 8f8fa560782253a935527b2359acce5580994e82a4fc9dda215f12d240c7fbf0 | Objetivo 6: condicao P4, Zhang 2014 |  |
| EVD-A-BRAIN-C-020 | research/evidencias/brain/C-020/evidencia.md | 9e336de267f392cb6a135720cd20c14de17ac99654c95a766e3d37a82821bd89 | dossie de C-020 (Frente C) |  |
| EVD-A-BRAIN-C-086 | research/evidencias/brain/C-086/evidencia.md | 2ed268e135c92b4b1c4cf7ad22e6bf5ee5731b10b8bef29b6da3632b98a1328f | dossie de C-086 (R(3,10)) |  |
| LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY | research/labs/inevitabilidade-estrutural-primos-ramsey/lab.md | f94206e0b6641616f8ebf4d94cbdf664a5653d5cd317e99ec2056047bb058256 | lab Ramsey/Paley |  |
| RES-T-226 | research/tarefas/T-226/outbox/resultado.md | 03d3fe4468bfaa42d2748d7e880994c70310f1e1db191078d6e47ed7c1df8dd2 | precedente: Jacobsthal, tabelas de Ziller (T-226 concluida) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-t275/PrimeGaps186/short_gaps_numerics.pdf | binario (218865 B); resumo e 1.1 lidos pelo executor na etapa 0; sha256 no sidecar e em SHA256SUMS-downloads.txt |
| PrimeGaps186.lean, prime_gap_186_certificate.py, LongGapsBetweenPrimes.lean, MulticolorTriangleRamsey.lean | nao baixados (10312565, 112171, 231710, 125769 B); o certificado Python nao e executado nem lido; nenhuma afirmacao sobre eles |
| long_gaps.pdf, ten-proofs-oai.pdf, friedlander-iwaniec-sum.pdf (integrais) | licenca nao declarada (cdn.openai.com) ou de terceiro; entram so excertos; sha256 em SHA256SUMS-downloads.txt (ressalva de OP-897) |
| varreduras/varredura-2-gaps-jacobsthal.json | 195133 B; contagens por termo em COMANDOS.md secao B; fora do bundle por orcamento (1003144 B > 1000000 na primeira tentativa) |
| varreduras/varredura-3-completa-com-paley.json | 456 KB, so para regenerar a contagem de Paley (1226 hits em 174 arquivos); fora do orcamento |
| research/linhagens/ (copias das entidades PSQ, CCL, IPR, SRC) | dual-write evitado: origem legada e a autoritativa (fases validada/preparada) |
| research/linhagens/psq/PSQ-primos-gaps-resumo.md e PSQ-bacias-compostas-induzidas-por-crt.md | carregam notas datadas (T-227, T-232) sobre K_crit e Jacobsthal; o conteudo esta resumido em RES-T-226; a origem legada e autoritativa |
| fontes-legadas/brain/pesquisas/primos_gaps/18_cobertura_modular.md | cobertura mod 18; nao toca gaps assintoticos nem Ramsey; corte por orcamento |
| research/tarefas/ (demais), research/oportunidades/, research/revisoes/, research/entregas/ | nao varridos; lidos na etapa 0 so OP-877, OP-886, OP-897; nao instruem a execucao |
| research/governanca/papeis/ (planejador, curador, diretor, zelador, revisores), aposentados/montador-contexto.md, protocolos/pulso-da-pesquisa.md, research/migracao/MAPEAMENTO-LEGADO.md e propriedade.md | normas de outros papeis ou de migracao; propriedade resolvida na montagem |
| research/ferramentas/busca-literal.js | ferramenta, nao fonte: a etapa 1 a roda pelo caminho |
| artigos/ (demais), lib/, public/, test/, codigo C/CUDA | fora do escopo; varreduras cobrem 7 raizes de texto e declaram o resto nao varrido |
| fontes-t270/, fontes-t271/, fontes-t225/ (exceto git/brain-README) | acervos de outras tarefas sobre openai/math; nada neles trata dos tres repositorios (varredura A: zero hits) |
| research/tarefas/T-276/ e T-273/ | tarefas vivas de outros atores; nao lidas |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| Artigo principal 'Improved short gaps between primes' (ref. [8] de short_gaps_numerics.pdf) | nao esta em PrimeGaps186 nem foi achado; a argumentacao de distribuicao e do crivo que leva ao 186 nao foi lida; nenhuma afirmacao sobre ela |
| Corpo de Polymath 8b (arXiv:1407.4897) e de FGKMT (arXiv:1412.5029) | lidos so por abstract (resumo parafraseado de WebFetch); a cota de FGKMT usada e a atribuida por long_gaps.pdf |
| Cota atribuida ao 'GPT 5.6 Sol' em long_gaps.pdf | aparente inconsistencia na introducao do artigo (log_4 no denominador); nao resolvida; nao usar |

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/revisoes/RC-PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE-alega-isomorfismo-e-origem-da-np-dificuldade-generalizando-a.md | PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE | alvo_entidade | RC-PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE — alega isomorfismo e origem da NP-dificuldade gener |
