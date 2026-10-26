---
id: montagem:T-270:61f645c1-2cf9-4705-b02d-a1f09c077834
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-26
atualizado_em: 2026-10-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-270
papel: agente-cientifico
tarefa_sha256: c73d44bd3e3bf9ada1a87b223bf8911a209388c7f8907b412470ef9e5b855075
tarefa_contrato_sha256: 1322add8e57de3348904155d23eff9c0dda28899c78af630d7a447b8ada646b3
outbox: [resultado.md, como-regenerar.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-270

## Instrucoes

Origem: pedido do dono em 2026-10-26 ('Atualizar as informacoes do repositorio da OpenIA'); precedente T-225 (`fontes-t225/`, `como-regenerar.md`) e OP-876. Fonte externa: https://github.com/openai/math, commit `7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a` (2026-10-26). Baixado e congelado na etapa 0 em `fontes-t270/` (proveniencia, licenca e profundidade de leitura em `fontes-t270/README.md`); etapa 1 sem rede.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T270-s1`, 2026-10-26, etapa 0)

Tarefa de literatura e de mapeamento, nao experimento numerico. (a) Registrar o que mudou no release `openai/math` entre `fd4aeeb2` (T-225) e `7ef5c0cc5ca4`. (b) Dizer, por objetivo de `research/objetivos/OBJETIVOS.md`, se alguma afirmacao do projeto depende de dureza exponencial de SAT/#SAT (ETH, SETH) e fica superada, contradita ou sem precedencia pela familia 378. (c) Para as familias 032 (Hodge, CM) e 079 (local smoothing): dizer so se alguma afirmacao do projeto as toca.

O mesmo ator monta e executa; nao julga a entrega. Edicao autorizada: somente `research/tarefas/T-270/outbox/`. Obrigatorias: `resultado.md` e `como-regenerar.md`. Opcionais: `propostas.md` (via `node research/ferramentas/propor.js`), `codigo/*.js`, `tabelas/*`.

Fatos ja medidos na etapa 0 e congelados (nao reabrir; citar o arquivo):
- `fontes-t270/openai-math/comparacao/seis-familias.txt`: o extrato de `CONTENTS.md` das familias 003/007/011/012/021/026 tem o mesmo `sha256` em `fd4aeeb2` e `7ef5c0cc5ca4`; idem o extrato de `lean/formalization.yaml` das dez configuracoes usadas por T-225. Os hunks de `CONTENTS.md` entre os commits caem so em 032, 079, 378 e na linha de contagem.
- `fontes-t270/openai-math/comparacao/arvore-fd4aeeb2-7ef5c0cc.txt`: zero caminhos do diff de arvore (40615 caminhos) casam os preprints, `lean/docs` e `ComparatorChallenges` das seis familias. Vale por nome de caminho, nao por conteudo.
- O `LICENSE` do repositorio e Apache-2.0 (`fontes-t270/openai-math/LICENSE`); licenca por manuscrito nao conferida; decisao sobre texto integral e de OP-897, do dono.

### 2. PROFUNDIDADE DE LEITURA (AGENTS.md 2.11)

Familia 378, manuscrito `The Exponential Time Hypothesis is False` (data 25/out/2026, 67 paginas, autor declarado `OpenAI`): o bundle tem so o excerto `excertos/378.excerto.txt` (resumo, Teorema 1.1, Corolarios 1.2-1.4, paragrafos sobre as hipoteses refutadas e sobre as consequencias, inicio do Apendice C). Marque toda citacao `[LIDO — excerto 378, linha n do excerto]`. O executor da etapa 0 leu, alem do excerto, o abstract, §1 a §1.1.6 e o Apendice C.1-C.2 do texto completo (nao congelado); essa leitura vale como informacao do executor sobre o que o excerto omite, mas qualquer afirmacao citada tem de estar no bundle. Secoes 2-6 e Apendices A, B, D nunca foram lidos: nenhuma afirmacao sobre elas, e **afirmacao de ausencia sobre o manuscrito so como 'o excerto nao menciona X; o corpo nao esta no bundle'**.

Verificacao do manuscrito: nenhuma por este projeto. `history.md` congelado diz que um grupo independente (Impagliazzo, Paturi, Williams) examinara a prova; `lean-docs/378.md` declara uma formalizacao com limite mais fraco que o do manuscrito; o catalogo declara `review: status: unchecked`. Toda classificacao e condicional a correcao do manuscrito.

### 3. AFIRMACOES DO PROJETO A CLASSIFICAR (lista minima pre-registrada)

Derivada das tres varreduras de `fontes-t270/varreduras/` (7 raizes, 2156 arquivos legiveis; hits em 28 arquivos para `SAT`), nao escolhida a mao. O executor classifica, no minimo:
- (A1) 'muralha NP' e `K_crit ≈ 0.43 × π(B)²`: `RESUMO.md` da Frente C (linha 22 do original).
- (A2) 'K=257 SAT (713 s) → K=258 TIMEOUT (4 h)' e 'Transicao abrupta': `RESUMO.md` (l.23-24), draft da Frente C (tabela `tab:validation` e introducao), Frente G (Experimento 9) e Bacias (Experimento 10).
- (A3) 'critical hardness' / comparacao com Random K-SAT, no draft da Frente C (Introduction) e em `RESUMO.md` ('Inovacoes', item 1).
- (A4) C-020, 'A Lei do Ressonador governa a transicao SAT→UNSAT' (dossie e saida `resultados_np_cm_transition`).
- (A5) C-021, 'Curvatura > 1 → NP-Dificil' (isomorfismo crivo-clique).
- (A6) C-086, SAT + FWL para R(3,10).
- (A7) `fatoracao_sistema_booleano_gf2.md`, item 'Resolucao via SAT Solvers'.
- (A8) `impacto_gaitsgory_completo.md`, linhas sobre 'NP-dificuldade' e 'SAT→UNSAT governada por CM'.
- (A9) Objetivos 1 a 6 em `OBJETIVOS.md`: para cada um, se o texto do dono invoca dureza exponencial de SAT/#SAT, ETH/SETH, ou limite inferior de circuito. Atencao especifica aos Objetivos 2, 3 e 4, que falam de 'espaco exponencial', 'sub-exponencial' e 'hardware exponencial'.
- Varra `REGISTRY.md` inteiro (claims C-NNN, retratacoes R-NN) em busca de outra afirmacao que dependa de dureza de SAT; afirmacao acrescentada declara onde foi achada. Afirmacao que nao se deixa atribuir a nenhum dos seis objetivos e registrada, mas nao conta para o criterio de morte. Esta tarefa nao edita nenhuma delas: o mapeamento vai em `resultado.md`.

### 4. CLASSES (pre-registro; nao se redefinem depois de ler)

Distincao obrigatoria. O manuscrito 378 e sobre o tempo de PIOR CASO de #k-SAT para k fixo, em instancias com n variaveis e m clausulas, por algoritmo deterministico (excerto: 'For every fixed k'; `ETH`: 3-SAT exige 2^{Ω(n)} no pior caso). Logo, **nao** e afirmacao sobre: (i) a localizacao de um limiar SAT→UNSAT numa familia especifica de instancias; (ii) o tempo de um solver (CP-SAT) numa instancia; (iii) o fenomeno empirico de 'critical hardness' em ensembles aleatorios; (iv) NP-dificuldade ou NP-completude (que o proprio excerto diz nao transferir: 'does not imply that general NP problems admit subexponential time algorithms'); (v) clausulas de largura crescente (o excerto/§1.1.3 diz que o Teorema 1.1 vale por largura k fixa). Um 'timeout' nao e dureza.
- **depende**: a afirmacao do projeto, ou a justificativa dela, invoca (explicita ou logicamente) um limite inferior exponencial de pior caso para SAT/#SAT/k-SAT, ou ETH/SETH/#ETH, ou consequencia condicional a eles.
- **superada**: depende (acima) E o enunciado do 378, se correto, implica a falsidade da hipotese usada.
- **contradita**: o enunciado do 378, se correto, implica a negacao da afirmacao do projeto.
- **sem precedencia**: o projeto reivindica originalidade ou novidade de resultado que o 378 enuncia, ou que a bibliografia do excerto atribui a trabalho anterior.
- **nao depende**: nenhuma das anteriores; o executor diz qual relacao existe ('complementada' se ha relacao tematica sem dependencia logica; 'intocada' se nenhuma).
Em empate, vale a classe mais conservadora que o trecho citado sustentar.

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese (do dono, T-270):** se o manuscrito 378 estiver correto, ao menos uma afirmacao do projeto sob os objetivos depende de dureza exponencial de SAT/ETH e fica superada, contradita ou sem precedencia.
- **Predicao (nao e criterio):** escrita pelo executor no inicio de `resultado.md`, antes da tabela.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** a tarefa morre se, lido o corpo da 378 (ao menos enunciado principal e secao de consequencias), nenhuma afirmacao do projeto sob os objetivos depender de dureza exponencial de SAT/ETH, E as seis familias usadas (003, 007, 011, 012, 021, 026) nao tiverem mudado; nesse caso o resultado e so o registro congelado. 'Corpo lido' nesta montagem = o excerto (resumo, Teorema 1.1, Corolarios 1.2-1.4, consequencias, Apendice C) mais a leitura declarada de §1; o executor escreve isto ao lado do criterio e diz que o enunciado principal e as consequencias foram lidos, e que a tecnica (§2-§6) nao.
- **Rigor pretendido:** R1 (leitura de literatura com trechos verificaveis e varreduras de presenca; nada e medido numericamente).
- **Estado de execucao:** `passou` se o criterio de morte nao disparar OU se disparar mas o resultado for entregue como registro; descreva qual caso. `falhou` e `erro` seguem o papel §8.

### 6. CONTROLES

- Controle de leitura: para cada trecho citado do 378, confira com `busca-literal.js` (ou `node`, nunca `grep -i -F`) que o trecho existe verbatim em `excertos/378.excerto.txt` e publique o comando.
- Controle de classificacao: para cada classe diferente de 'nao depende/intocada', cite o trecho do manuscrito e o trecho do claim, ambos verbatim, com arquivo e linha.
- Afirmacao de AUSENCIA sobre o PROJETO ('nenhuma afirmacao depende de ETH'): so com motor, denominador e controle positivo. As varreduras de `fontes-t270/varreduras/COMANDOS.md` ja trazem motor (`rg-harness`, ripgrep 14.1.1), denominador (2156 legiveis; 82 ilegiveis; raizes nao varridas listadas) e a lista de termos; rode um controle positivo proprio sobre `bundle/arquivos/` (por exemplo, o termo `muralha` em `RESUMO.md`) antes de afirmar que um termo e ausente de um arquivo. Zero por termo literal nao exclui dependencia implicita: confira por leitura as afirmacoes A1-A9.
- Tente refutar o 'nada depende': procure no bundle uma passagem em que um timeout, tempo de solver ou limiar SAT/UNSAT seja usado como EVIDENCIA de dureza assintotica, e diga se achou.

### 7. FAMILIAS 032 E 079

Registrar o que `CONTENTS-familias-032-079-378.txt`, `lean-docs/032.md` e `formalization-extrato-032-378.yaml` dizem, e a varredura 2 (zero hits para `Hodge`, `Kakeya`, `Bochner`, `local smoothing` nas 7 raizes). Nao mapear alem disso. 079 so registro. O projeto tem frente de curvas elipticas CM (C-020, CES); relacao por nome nao e dependencia: nao afirme dependencia sem passagem que a sustente.

### 8. PROIBICOES

Sem rede. Nao julgar se o manuscrito esta correto. Nao promover nem retratar claim; retratacao ou rebaixamento so como proposta em `outbox/propostas.md` via `propor.js`. Nao editar `PSQ-*`, `artigos/`, `research/objetivos/`, `fontes-legadas/`, `fontes-t270/`; nota sobreposta, se couber, so pelo integrador via `sobrepor-nota.js` (proponha, nao crie). Nao usar `grep -i -F` juntos. Nao dizer 'descobri'; autoria de toda hipotese do projeto e de Guilherme Farias Lima. Claim token: `lease/lease.md`, unica leitura operacional fora do bundle. Escreva o resultado so do tamanho do que foi lido ou medido.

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
| research.objetivos.v1 | research/objetivos/OBJETIVOS.md | b7ba046f422fe7568ffe81fdd74638ea5300d84ddc08160de467c99576764a2a | superficie viva do texto dos 6 objetivos (texto do dono + notas datadas) |  |
| EXT-T270-README | fontes-t270/README.md | 249ec5cb094b2d3f71cb592ba60ab0a835c43966be9cd5164b0b3c7fa46b6d78 | proveniencia, licenca, profundidade de leitura e comandos das fontes externas de T-270 |  |
| EXT-T270-OAM-README | fontes-t270/openai-math/README-openai-math.md | 6cb7f0e387b67c051227c6ba27aca87ee82d9dd2530b6452b86b8681a2e2743a | README integral do openai/math em 7ef5c0cc5ca4 |  |
| EXT-T270-OAM-HISTORY | fontes-t270/openai-math/history.md | ac688a38eb9afdb1f3c339c1df251cdb1aa7d8f18067b3ce5d668a96d690f5fb | history.md integral do openai/math em 7ef5c0cc5ca4 |  |
| EXT-T270-OAM-LICENSE | fontes-t270/openai-math/LICENSE | c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4 | LICENSE do openai/math em 7ef5c0cc5ca4 (Apache-2.0) |  |
| EXT-T270-OAM-CONTENTS | fontes-t270/openai-math/CONTENTS-familias-032-079-378.txt | 2bc5547fbdb560a9593f213748c08d365139fe8fd5962328e7b8da86097d9f61 | extrato de CONTENTS.md: familias 032, 079, 378 |  |
| EXT-T270-OAM-FORMALIZACAO | fontes-t270/openai-math/formalization-extrato-032-378.yaml | 0fc47b1238c365da92fff5cf5bb2f868a5d67e830ee43760fafe401e3ca3a6da | extrato do catalogo Lean: entradas de 378 e 032, scope e review |  |
| EXT-T270-OAM-LEAN-378 | fontes-t270/openai-math/lean-docs/378.md | a2f7b390d6308997350b903be02c40a1227ebd2b9376982da528574500531f79 | escopo declarado da formalizacao Lean da familia 378 |  |
| EXT-T270-OAM-LEAN-032 | fontes-t270/openai-math/lean-docs/032.md | 14165b08face95c3497cb67370cc01705bd887ef87c53c1a692e0463b2e171e2 | escopo declarado da formalizacao Lean da familia 032 |  |
| EXT-T270-OAM-378-EXCERTO | fontes-t270/openai-math/excertos/378.excerto.txt | a860c6085603ed82a07252deacb5e7be0c8da677f4e10ca8a3510496992f5e00 | excerto do manuscrito da familia 378 (trechos por intervalo de linhas) |  |
| EXT-T270-OAM-SHA | fontes-t270/openai-math/SHA256SUMS-downloads.txt | 0ca3bc5d29e023d421c3e5318f5a67ca93699d3bf6384b0707c2c34ac47dc784 | sha256 dos downloads, inclusive os nao congelados |  |
| EXT-T270-CMP-SEIS | fontes-t270/openai-math/comparacao/seis-familias.txt | 7f728e55e443e3025c3f59e1d63c62c854b66538c99c13097e2cd66b1a705023 | conferencia das familias 003/007/011/012/021/026 entre fd4aeeb2 e 7ef5c0cc5ca4 |  |
| EXT-T270-CMP-ARVORE | fontes-t270/openai-math/comparacao/arvore-fd4aeeb2-7ef5c0cc.txt | a1501fa5db8791044b9d2a3f4cafb71142d55d494a5d87b8570791b68b27b6e9 | conferencia por nome de caminho do diff de arvore entre os dois commits |  |
| EXT-T270-VARREDURAS | fontes-t270/varreduras/COMANDOS.md | 70475c83dece4cbd182bef0fcc7b72bb2743b0a907634720f13002491ba21181 | comandos, denominador, contagens e leitura das tres varreduras de presenca no projeto |  |
| EXT-T270-VARREDURA-1 | fontes-t270/varreduras/varredura-1-eth-sat.json | b580fe058caf02fbbef08f3b218d2474162202da10584d2a9566c1ded9634f8e | saida integral da varredura 1 (ETH, SAT, NP, muralha) |  |
| EXT-T270-VARREDURA-2 | fontes-t270/varreduras/varredura-2-hodge-kakeya.json | 3badb2a1ff294d9bb760645fc5e698ff155868f31431a9cd32b715154efce6ca | saida integral da varredura 2 (Hodge, abelian, Kakeya, Bochner) |  |
| EXT-T270-VARREDURA-3 | fontes-t270/varreduras/varredura-3-pnp-circuit.json | f9810f5fe8263505d66882e6f7369cc062f5257159ebabe3e21b7427a23d516a | saida integral da varredura 3 (P vs NP, lower bound, circuit) |  |
| EXT-OAM-CONTENTS-FAMILIAS-FD4AEEB2 | fontes-t225/openai-math/CONTENTS-familias.txt | 62143b575b1dff88cc165352d52929f614b42cb9cf16b1f57d8ace6733c4d8bd | extrato antigo (fd4aeeb2) das seis familias: base da comparacao |  |
| EXT-OAM-FORMALIZACAO-FD4AEEB2 | fontes-t225/openai-math/formalization-extrato.yaml | 43aa0fe2b366ff1242c96a5bf193100540da7dce4ec7dcb08ce9269c7b24ca0c | extrato antigo (fd4aeeb2) do catalogo Lean das seis familias: base da comparacao |  |
| PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md | fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789 | Frente C: 'muralha NP', K_crit e CP-SAT (fase validada: origem legada) |  |
| PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE | fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md | db298e8951ea1927490a696db362ae51ba6a8d3b576e8135952c1ad69f58d7cf | C-021: NP-dificuldade e curvatura (fase validada: origem legada) |  |
| ART-FRENTE-C-DRAFT | artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex | 623e79ee9034ecc0287541fae65dfd691dbd141e630d00aef710d713a4dd5b85 | draft LaTeX da Frente C: motivacao 'critical hardness', tabela K_crit, CP-SAT |  |
| ART-FRENTE-G-BACIAS | artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex | c4a07370ab67f8ebf2af70ae882eefab7a28af3e326268ea664bb1205b3c1989 | artigo da Frente G: Experimento 9 (CP-SAT, B=97) |  |
| PSQ-BACIAS-COMPOSTAS-INDUZIDAS-POR-CRT | fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md | 23e2fc7e02fe2197d5d0a0109b5dbdb03339aa484dee23129947206b666b2336 | Bacias: Experimento 10 (CP-SAT, B=97) e fronteira formal (fase validada) |  |
| PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md | 39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390 | saida de C-020: 'transicao SAT->UNSAT' (fase validada) |  |
| EVD-A-BRAIN-C-020 | research/evidencias/brain/C-020/evidencia.md | 9e336de267f392cb6a135720cd20c14de17ac99654c95a766e3d37a82821bd89 | dossie de C-020 (Frente C, SAT->UNSAT, K_crit) |  |
| EVD-A-BRAIN-C-086 | research/evidencias/brain/C-086/evidencia.md | 2ed268e135c92b4b1c4cf7ad22e6bf5ee5731b10b8bef29b6da3632b98a1328f | dossie de C-086 (SAT + FWL para R(3,10)) |  |
| SHD-FATORACAO-SISTEMA-BOOLEANO-GF2 | fontes-legadas/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md | 0b6a725f95a1e0e26ca4ee0082db570172c2514760abcda4ccbf2d1c15e62688 | fatoracao como sistema booleano e uso de SAT solvers (fase validada) |  |
| LGB-IMPACTO-GAITSGORY-COMPLETO | fontes-legadas/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md | 4d79d2dc33088cdde3dd0c38b211d6df9e44c7a506cd614d309fbad251d4aae5 | 'NP-dificuldade emerge geometricamente' e 'SAT->UNSAT governada por CM' (fase preparada) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-t270/openai-math/ PDF e texto integral da familia 378 (887884 B / 261116 B) | ressalva de OP-897 (licenca por manuscrito nao conferida); entra o excerto. `sha256` em `SHA256SUMS-downloads.txt`. A etapa 1 nao le o corpo alem do excerto: o texto integral (secoes 2-6, Apendices A, B, D) nao esta no bundle e nao foi lido pelo executor |
| fontes-t270/openai-math/ CONTENTS.md integral (640943 B) e lean/formalization.yaml integral (81913 B) | 373 familias; so 003/007/011/012/021/026/032/079/378 sao objeto. Extratos mecanicos congelados; sha256 dos integrais em `SHA256SUMS-downloads.txt` |
| fontes-t270/openai-math/ manuscrito e Lean da familia 079 (local smoothing); lean/docs/079.md | tarefa manda so registro da 079: resumo no `CONTENTS-familias-032-079-378.txt` |
| fontes-t270/openai-math/ preprints/The-Exponential-Time-Hypothesis-is-False.../README.md | so citacao BibTeX; sha256 em `SHA256SUMS-downloads.txt` |
| fontes-t270/openai-math/ comparator `SubexponentialSAT.lean` e `HodgeConjectureCMAbelianVarieties/` | nao baixados: o escopo declarado esta em `lean-docs/NNN.md` e o catalogo em `formalization-extrato-032-378.yaml`; enunciado Lean nao e necessario para o mapeamento |
| fontes-t270/scripts/ e fontes-t270/SHA256SUMS-repo.txt | auditoria e regeneracao do diretorio; nao sao fonte de afirmacao |
| fontes-t225/ (integral/, excertos/, comparator/, lean-docs/, portao/, scripts/, README.md, git/) | acervo de T-225: as seis familias nao mudaram (comparacao congelada); entram so os dois extratos antigos usados na comparacao |
| lib/, public/, test/, brain.js, server.js, codigo C/CUDA do projeto | nenhuma afirmacao cientifica do projeto sobre SAT esta no codigo de aplicacao; as varreduras cobrem as 7 raizes de texto e declaram o resto como nao varrido |
| fontes-legadas/brain/pesquisas/ (demais arquivos de complexidade_np_bacias_crt, primos_gaps, primos_curva_eliptica, teoria_rh, ponte_mat_cs) | classe em bloco (OP-367): os termos das varreduras so bateram em arquivos listados em Arquivos ou em contexto sem relacao com SAT/ETH (varredura 1: `muralha`, `SAT`, `NP-dif`, `sub-exponencial` nos arquivos nomeados); `LOG_PESQUISA.md` da Frente C fica de fora por corte de orcamento |
| research/linhagens/ (copias research/ das entidades PSQ, CES, LGB, SHD, IPR, SRC, PRP em fase validada ou preparada) | dual-write evitado: origem legada e a autoritativa. Em especial `research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md` carrega notas datadas (T-227, T-232, T-241, T-244) sobre `K_crit`, o valor tabelado h(25)=258 e os limites de timeout; o executor da etapa 0 as leu e elas NAO estao no bundle: o `K_crit(97)=257` como valor da funcao de Jacobsthal entra pelo draft da Frente C e pelo artigo da Frente G |
| fontes-legadas/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5_indexacao_combinadic_cliques.md | varredura 1: 'Enumeracao de cliques e NP-hard em geral' (l.125 da copia IPR); fato classico, sem uso como premissa; corte por orcamento |
| fontes-legadas/brain/shared/teorias/licoes_gnfs_matrioska.md; fontes-legadas/brain/propostas_arquivadas/P-008, P-009; research/evidencias/brain/C-073/ | varredura 1: so 'sub-exponencial' sobre GNFS e sobre decaimento de densidade, sem SAT/NP |
| fontes-legadas/brain/ROADMAP.md | planejamento; menciona 'NP/SAT com B>97' como tarefa, nao afirmacao |
| fontes-t225/git/brain-README.md | mesmo texto que `research/objetivos/OBJETIVOS.md` (copia verbatim das linhas 46-84, sha256 declarado la) |
| research/governanca/papeis/ planejador, curador, diretor, zelador, revisor-integrador, revisor-critico; aposentados/montador-contexto.md; protocolos/pulso-da-pesquisa.md; research/migracao/MAPEAMENTO-LEGADO.md; research/migracao/propriedade.md | normas de outros papeis ou de migracao; nao instruem a execucao. Propriedade resolvida na montagem: PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO, PSQ-C-021, PSQ-RESULTADOS-NP-CM-TRANSITION, PSQ-BACIAS-COMPOSTAS, SHD-FATORACAO em fase `validada` (legado autoritativo); C-020, C-086 e LGB-IMPACTO-GAITSGORY em fase `preparada` (legado autoritativo) |
| research/ferramentas/busca-literal.js | ferramenta, nao fonte: a etapa 1 a roda pelo caminho (rodar ferramenta nao e ler fonte); a copia nao entra |
| research/tarefas/ (T-001 a T-269, outbox, resultado, parecer) | NAO varrido por termo (declarado em COMANDOS.md). As notas de T-227, T-232, T-241 e T-244 que o executor da etapa 0 leu (via PSQ-complexidade-np-bacias-crt-resumo) tratam de K_crit, Jacobsthal e timeout, nao de ETH. Nenhuma tarefa anterior le o commit 7ef5c0cc5ca4 (publicado 2026-10-26); a regra de serie (OP-367) e atendida declarando a classe inteira |
| research/oportunidades/ (incl. OP-876, OP-897) | OP-897 (licenca) e OP-876 (origem de T-225) lidas na etapa 0; citadas em fontes-t270/README.md; nao instruem a execucao |
| research/revisoes/, research/entregas/, research/avaliacoes/, research/contexto/ | pareceres e entregas de outras tarefas; fora do escopo |
| artigos/ (demais) | objetivos 2-6 ou outros temas; as varreduras 1-3 nao os apontam como dependentes de ETH/SAT, exceto os dois artigos da Frente C e G listados em Arquivos |
| artigos/_outros-do-legado/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/paper_source/svmult.cls | unico hit de `SETH` na varredura 1: classe LaTeX de terceiros, nao e a hipotese |
| artigos/_outros-do-legado/labs/survey_3_faces_crt/, artigos/_outros-do-legado/labs_archive/ramsey_isomorfismo_5v/ | varredura 1: 'NP-hard', 'NP-complet' e 'SAT' em texto de survey/preprint de Ramsey; fora dos objetivos 1-6 declarados; corte por orcamento |
| artigos/03_primorial_cryptanalysis/pt/main.tex | varredura 1: 'sub-exponencial' e 'tempo exponencial' sobre criptoanalise (Obj 3); a afirmacao e sobre fatoracao, nao sobre SAT; corte por orcamento, mencionada em A9 por `OBJETIVOS.md` |
| fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md | repete 'CP-SAT confirma SAT; K=258 TIMEOUT 4h' (mesmo relato da Frente C, varredura 1 l.115 da copia PSQ); corte por orcamento |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
