---
id: montagem:T-225:2d218cae-807a-4a34-9685-3c4d6a444189
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-09
atualizado_em: 2026-10-09
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-225
papel: agente-cientifico
tarefa_sha256: 2e831c161a25c064f839ab9091a28d771edb2fdd5bdbc16bf789578d236157cd
tarefa_contrato_sha256: 6098c541db1881b768335fccef2b3eb10b860e21dba154fe82f8540f9f0cbb19
outbox: [resultado.md, como-regenerar.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-225

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-09: urgente, seguir ate a resolucao total. Origem: OP-876. Fontes externas: https://github.com/openai/math (CONTENTS.md e preprints/ das seis familias); os PDFs e o Lean das familias (lean/docs/NNN.md quando houver) sao baixados e congelados no bundle na etapa 0 - etapa 1 sem rede. Marcar profundidade de leitura por AGENTS.md 2.11; PDF nao extraivel vira vao registrado, nunca troca de corpo por resumo. Ausencia de afirmacao do projeto tocada exige controle positivo (AGENTS.md 2.10). Nao julgar se o manuscrito esta correto: registrar estado de verificacao declarado (Lean da afirmacao principal sim/nao, revisao externa sim/nao). NAO promover nem retratar claim, NAO escrever fora da outbox; o que for retratacao/rebaixamento vira proposta em outbox/propostas.md. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T225-s1`, 2026-10-09, etapa 0)

Tarefa de literatura, nao experimento numerico: ler o corpo congelado de seis familias do release
`openai/math` (commit `fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb`) e classificar afirmacoes do projeto
sob os objetivos 1, 5 e 6. Ordem direta do dono; origem `OP-876` (que leu so o resumo do
`CONTENTS.md`). O mesmo ator monta e executa; nao julga a entrega.

Edicao autorizada: somente `research/tarefas/T-225/outbox/`. Obrigatorias: `resultado.md` (com a
tabela familia x afirmacao) e `como-regenerar.md`. Opcionais: `tabelas/*.csv` (a mesma tabela em
CSV), `propostas.md` (via `node research/ferramentas/propor.js`), `codigo/*.js`.

### 2. AS FONTES EXTERNAS E A PROFUNDIDADE DE LEITURA QUE ELAS PERMITEM

O texto integral das seis familias excede o teto do bundle (`003a` sozinho: 738292 bytes em
`pdftotext -layout`, `wc -c`). Por isso o bundle congela EXCERTOS gerados por regra mecanica fixada
antes da etapa 1 (`fontes-t225/scripts/excerto.js`, `SECFIM=3`; regra integral em
`fontes-t225/README.md`, congelado): (A) 40 primeiras linhas; (B) secao 1 ate o inicio da secao 3;
(C) referencias inteiras; (D) janelas de +-6 linhas em torno de uma lista fixa de termos
(jacobsthal, primorial, cramer, riemann hypothesis, zero-free, vinogradov, korobov, mertens,
liouville, chowla, poisson-dirichlet, dickman, pomerance, entrop, lean, formaliz, referee,
peer review, acknowledg). Cada lacuna esta marcada no excerto com o intervalo de linhas omitido.
`003c` e `026a` entram inteiros.

Consequencia obrigatoria para a escrita (AGENTS.md 2.11): todo trecho de manuscrito citado leva o
marcador `[LIDO — <arquivo>, §x / linha n do excerto]`; leitura de excerto se declara como
`[LIDO — excerto: §1-§2 + referencias + janelas]`, NUNCA como `[LIDO — texto completo]`. Afirmacao
de AUSENCIA sobre o manuscrito ("o artigo nao cita X", "nao trata Y") so pode ser feita sobre o
excerto e se escreve assim: "o excerto (§1-§2, referencias e janelas) nao menciona X; as linhas
a-b do texto integral nao estao no bundle". Excecao: a lista de referencias esta inteira, entao
"a bibliografia nao lista X" e afirmacao sobre texto completo daquela secao.

Familias e manuscritos no bundle: 003 = `003a` (principal, 7/8) e `003c` (Landau-Siegel, inteiro);
`003b` (prova alternativa de 11/12) fica fora por orcamento, com resumo no `CONTENTS-familias.txt`.
007 = `007a`. 011 = `011b` (PD(1), principal) e `011c` (mu(p-1)=1); `011a` (fibras do totiente)
fora por orcamento, resumo no `CONTENTS-familias.txt`. 012 = `012a`. 021 = `021a`. 026 = `026a`
(inteiro). Estado de verificacao: `lean-docs/NNN.md` (escopo declarado da formalizacao; 011 nao
tem doc, HTTP 404 na montagem), `comparator/*.lean` (enunciados Lean),
`formalization-extrato.yaml` (catalogo: `scope: "Partial progress."`, `review: status: unchecked`;
lista quais declaracoes estao em `main_results`), `README-openai-math.md` (procedimento de
producao e ressalva de verificacao). Revisao externa: registrar o que essas fontes declaram, e
mais nada.

### 3. AFIRMACOES DO PROJETO A CLASSIFICAR (lista minima pre-registrada)

O executor classifica, para CADA familia, no minimo as afirmacoes abaixo, e varre o `REGISTRY.md`
inteiro (claims C-NNN, retratacoes R-NN, fronteiras F-NN) e o `brain-README.md` (6 objetivos) em
busca de outras sob os objetivos 1, 5 e 6 que a familia toque; afirmacao acrescentada declara
onde foi achada. Lista minima, com fonte congelada:

- Obj 6: (O6-a) texto do Objetivo 6 em `fontes-t225/git/brain-README.md` (~l.80-85: "validado
  matematicamente ... impede um Falso Zero ... sigma > 1/2"); (O6-b) `paper_primorial_dilation.md`
  (abstract e §1: teorema condicional, zero sigma > 1/2 "geometricamente proibido"); (O6-c)
  `artigo_final_primorial_dilation.md` (teorema condicional `N^sigma <= sqrt(N) ln N` violada para
  sigma > 1/2); (O6-d) `preprint_v1.0.tex` de coordenadas primoriais (equivalencia RH <=> entropia
  tensorial); (O6-e) C-109, C-110, C-111 e a fronteira F-04 no `REGISTRY.md`; (O6-f)
  `artigos/05_riemann_geometric_constraint/en/main.tex`; (O6-g) `17_fatos.md` (oscilacao de
  psi(x)-x, sigma > 1/2); (O6-h) `uniformidade_elliott_halberstam.md` (tipo BV para modulos
  primoriais, nivel 1-epsilon); (O6-i) `teoria_rh/RESUMO.md` item 7 (Vinogradov-Korobov) e
  `analise_gap_circularidade_completa` (Var(psi) = o(X^sigma), sigma > 1/2); (O6-j)
  `artigos/10_rh_primorial_obstructions/README.md` e `literatura_17.md`; (O6-k) lab
  `mertens-oscilacao-segunda-ordem` (`lab.md`, `MER-N-002`, `MER-P-003`).
- Obj 1: (O1-a) texto do Objetivo 1 no `brain-README.md`; (O1-b) C-020 Frente C
  (`K_crit ~ 0.43 pi(B)^2` "no Jacobsthal boundary": `REGISTRY.md` l.116, `EVD-A-BRAIN-C-020`,
  `resultados_np_cm_transition_2026-05-15.md`); (O1-c) `conexao_cramer_crt.md`
  (`A_c = gap_real / Jacobsthal ~ 12.5x`); (O1-d) `Bacias Compostas Induzidas por CRT.md` §11
  (relacao com Jacobsthal); (O1-e) `complexidade_np_bacias_crt/RESUMO.md` ("K_crit empiricamente
  alinhado com Iwaniec (1978)"); (O1-f) `primos_gaps/RESUMO.md` (comparar com Jacobsthal exatos e
  Ford-Green-Konyagin); (O1-g) fronteira F-06 e claims de gaps no `REGISTRY.md` (C-050, C-051,
  R-02, R-07); (O1-h) lab `informacao-crivo-gaps` (`lab.md`, `ICG-N-001`, `ICG-N-002`).
- Obj 5: (O5-a) texto do Objetivo 5 no `brain-README.md`; (O5-b) qualquer claim do `REGISTRY.md`
  sobre estatistica de fatores primos, entropia ou lei limite; (O5-c) `ICG-B-005` (ponte
  fatoracao 1/log).

Atribuicao de objetivo: o executor declara por qual texto cada afirmacao fica sob Obj 1, 5 ou 6.
Afirmacao que nao se deixa atribuir a nenhum dos tres e registrada, mas nao conta para o
criterio de morte.

### 4. CLASSES (pre-registro; nao se redefinem depois de ler)

Toda classificacao e CONDICIONAL a correcao do manuscrito ("se o manuscrito estiver correto").
- **superada**: o manuscrito declara provar algo que a afirmacao do projeto trata como aberto,
  conjectural ou como alvo/proximo passo, ou declara cota estritamente melhor que a que a
  afirmacao apresenta como estado da arte.
- **contradita**: o enunciado do manuscrito, se correto, implica a negacao da afirmacao.
- **perde-precedencia**: a afirmacao reivindica originalidade ou novidade de um resultado que o
  manuscrito enuncia, OU que a bibliografia do manuscrito atribui a trabalho anterior (citacao no
  manuscrito conta como literatura; registrar qual referencia).
- **complementada**: o manuscrito da resultado relacionado que nao muda o status da afirmacao.
- **intocada**: nenhuma relacao logica com o enunciado principal da familia.
Em empate entre duas classes, vale a mais conservadora para o projeto (a que mais rebaixa) somente
se o trecho citado sustentar as duas; senao, a que o trecho sustenta.

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese (de OP-876, do dono):** se as seis familias valem, ao menos uma afirmacao canonica do
  projeto sob Obj 1, 5 ou 6 deixa de estar de pe (superada, contradita ou perde-precedencia),
  porque 003 fixa um semiplano livre de zeros que o projeto pode tratar como aberto, e 021 fixa
  cota provada onde o projeto tem constante empirica de Jacobsthal.
- **Predicao (nao e criterio):** escrita pelo executor no inicio de `resultado.md`, antes da tabela.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** a tarefa falha se, lido o corpo das seis
  familias, nenhuma afirmacao canonica do projeto sob os objetivos 1, 5 ou 6 for classificada como
  superada, contradita ou perde-precedencia (fonte: tabela familia x afirmacao da outbox); falha
  tambem se mais de duas das seis familias ficarem sem corpo lido. "Corpo lido" nesta montagem =
  excerto §1-§2 + referencias + janelas, ou texto inteiro; a entrega declara isso ao lado do criterio.
- **Rigor pretendido:** R1 (leitura de literatura com trechos verificaveis; nada e medido).
- **Estado de execucao:** `passou` se o criterio de morte nao disparar; `falhou` se disparar.

### 6. CONTROLES

- Controle de leitura (por familia): o executor reproduz o enunciado principal LITERALMENTE do
  excerto, com linha, e confere com `busca-literal.js` (ou `node` sem `grep -i -F`) que o trecho
  existe verbatim no arquivo congelado; publica o comando.
- Controle de classificacao: para cada classe diferente de `intocada`, citar o trecho do
  manuscrito E o trecho do claim, ambos verbatim, com arquivo e linha.
- Afirmacao de ausencia sobre o PROJETO ("nenhuma afirmacao do projeto trata X"): so com motor,
  denominador (arquivos do bundle varridos) e controle positivo, rodados sobre `bundle/arquivos/`.
  As varreduras do portao feitas na montagem (secao 7) valem para o repositorio na montagem e
  podem ser citadas como tal.

### 7. PORTAO DE PRECEDENCIA (resultado da montagem, para citacao)

`node research/ferramentas/portao-precedencia.js buscar` sobre 405 arquivos (raizes:
`research/linhagens/psq`, `research/evidencias/brain`, `research/labs/mertens-oscilacao-segunda-ordem`,
`research/labs/informacao-crivo-gaps`, `fontes-legadas/brain/pesquisas/teoria_rh`,
`fontes-legadas/labs/mertens_oscilacao_segunda_ordem`, `fontes-legadas/labs/informacao_crivo_gaps`,
cinco arquivos de `artigos/`, `fontes-t225/git/brain-README.md`, `REGISTRY.md`, `RETRACTIONS.md`).
Consulta 2 (16 termos): zero hits para `zero-free`, `zero livre`, `livre de zeros`, `Chowla`,
`Liouville`, `Poisson-Dirichlet`, `Dickman`, `Pomerance`, `Landau-Siegel`, `quasi-Riemann`;
hits para `Jacobsthal` (16), `7/8` (16, todos numericos fora do contexto: tabelas `k=7,8`),
`sigma > 1/2` (32; o portao normaliza simbolos e casa tambem `sigma = 1/2`), `Vinogradov` (18),
`Korobov` (2); controles `Jacobsthal::REGISTRY.md`, `Mertens::research/labs/mertens.../lab.md`,
`σ > 1/2::brain-README.md`, `\sigma > 1/2::brain-README.md` reencontrados. Isto e "zero hits para
estas consultas", nao ausencia de precedente. Comandos exatos em `fontes-t225/portao/COMANDOS.md`; saidas integrais das consultas 1 e 2 congeladas (`t225-portao1.json`, `t225-portao2.json`); a consulta 3 (Poisson, Mertens, Cramer, Liouville, maior fator primo etc., 496 hits) tem so a contagem por termo em `COMANDOS.md` (saida integral fora do bundle por tamanho). ATENCAO: o zero de `Liouville` nao tem controle positivo da mesma palavra (ver `COMANDOS.md`).

### 8. PROIBICOES

Sem rede. Nao julgar se o manuscrito esta correto. Nao promover nem retratar claim; retratacao
ou rebaixamento so como proposta em `outbox/propostas.md` via `propor.js`. Nao escrever em
`fontes-legadas/`, `research/evidencias/`, REGISTRY, `artigos/`, `fontes-t225/`. Nao usar
`grep -i -F` juntos. Nao dizer "descobri"; autoria de toda hipotese do projeto e de Guilherme
Farias Lima. Claim token: `lease/lease.md`, unica leitura operacional fora do bundle.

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
| EXT-OAM-CONTENTS-FAMILIAS | fontes-t225/openai-math/CONTENTS-familias.txt | 62143b575b1dff88cc165352d52929f614b42cb9cf16b1f57d8ace6733c4d8bd | extrato de CONTENTS.md (familias 003, 007, 011, 012, 021, 026): resumos por familia e por manuscrito; sha do CONTENTS integral em SHA256SUMS-downloads.txt |  |
| EXT-OAM-README | fontes-t225/openai-math/README-openai-math.md | 5e8878ee04866f52ec942852552b9c28db278f65691c7ab49a87c9e93a9199fd | README integral do release: procedimento de producao e ressalva de verificacao |  |
| EXT-OAM-FORMALIZACAO | fontes-t225/openai-math/formalization-extrato.yaml | 43aa0fe2b366ff1242c96a5bf193100540da7dce4ec7dcb08ce9269c7b24ca0c | extrato do catalogo Lean: main_results das familias, scope e review status |  |
| EXT-OAM-SHA-DOWNLOADS | fontes-t225/openai-math/SHA256SUMS-downloads.txt | 19744e09e72054f1905c9c995ab9ab8ded36815df413f3b61cf52e19c19b8b72 | sha256 dos PDFs e downloads integrais |  |
| EXT-T225-README | fontes-t225/README.md | a36aef0c249761a9cf790f696f06aaeb84293bbd64cfafcf5eca80040dd7d3d8 | proveniencia das fontes externas e regra mecanica dos excertos |  |
| EXT-T225-PORTAO-COMANDOS | fontes-t225/portao/COMANDOS.md | ec07a9d6d8a8155272ed57360226d5a5eb3c5377691b60d25103664e635c6bd4 | comandos exatos do portao de precedencia e contagens da consulta 3 |  |
| EXT-T225-PORTAO-1 | fontes-t225/portao/t225-portao1.json | b7429985384e059635dbcdd9793d5b8884e89576f472aeb4800e6794b97ec293 | saida integral da consulta 1 do portao |  |
| EXT-T225-PORTAO-2 | fontes-t225/portao/t225-portao2.json | 1e3c722c5190967ef03e39aa90e39750c80d2556a72d73db8e274ee6a86a6876 | saida integral da consulta 2 do portao (405 arquivos) |  |
| EXT-T225-EXCERTO-JS | fontes-t225/scripts/excerto.js | 9365e164906c52af5152ad54b5347e4de3fc1f535ee9206296df0f28f0891dd8 | regra mecanica de excerto (codigo) |  |
| EXT-OAM-LEAN-003 | fontes-t225/openai-math/lean-docs/003.md | 41e52ed718260e6feb1db218f8e97287e703cb63c6f16e6c36f5563e6e2395ce | escopo declarado da formalizacao Lean da familia 003 |  |
| EXT-OAM-LEAN-007 | fontes-t225/openai-math/lean-docs/007.md | 0ad2938aa412b0521890c05327e30567c815e781a9381b8c5ede9bf0553d3397 | escopo declarado da formalizacao Lean da familia 007 |  |
| EXT-OAM-LEAN-012 | fontes-t225/openai-math/lean-docs/012.md | 8d35d76e45f9ce263f96f9b8f5560330ca73f3eba93a08d7c6060dfed1758bcb | escopo declarado da formalizacao Lean da familia 012 |  |
| EXT-OAM-LEAN-021 | fontes-t225/openai-math/lean-docs/021.md | 506a0d11753aa56926eb456406fcf975c17c0e604c3248c2500485825860f7a6 | escopo declarado da formalizacao Lean da familia 021 |  |
| EXT-OAM-LEAN-026 | fontes-t225/openai-math/lean-docs/026.md | f75ae21800250eb70265e6e2e77a59f6d54513b9494b9ad7488de2d3574b3959 | escopo declarado da formalizacao Lean da familia 026 |  |
| EXT-OAM-CMP-QuasiRiemannHypothesis | fontes-t225/openai-math/comparator/QuasiRiemannHypothesis.lean | 065f8c9a01d28db78c8b1bfc5083b535082a2d2aac2230d563f98b8caa812cc5 | enunciado Lean (comparator) QuasiRiemannHypothesis |  |
| EXT-OAM-CMP-DirichletSevenEighths | fontes-t225/openai-math/comparator/DirichletSevenEighths.lean | 8fb13ad977bca104591fcbc6ef01a58496e7385053c9b1445f95749afc0eff54 | enunciado Lean (comparator) DirichletSevenEighths |  |
| EXT-OAM-CMP-HeckeSevenEighths | fontes-t225/openai-math/comparator/HeckeSevenEighths.lean | cb5e404fa65a502c0a9006b9ad45c28914feb79e4b7b1ffcf05e4af82ed0cfc2 | enunciado Lean (comparator) HeckeSevenEighths |  |
| EXT-OAM-CMP-SiegelZeros | fontes-t225/openai-math/comparator/SiegelZeros.lean | bedaac0248a641910f79a380d9702d82c6bfbbfd3760a69d27c72c5d8fb136ce | enunciado Lean (comparator) SiegelZeros |  |
| EXT-OAM-CMP-OrdinaryElliott | fontes-t225/openai-math/comparator/OrdinaryElliott.lean | 8ba147f1228f9d16c73f7dd28f1da1fc44f25e5fc6e25174133baf266102de8a | enunciado Lean (comparator) OrdinaryElliott |  |
| EXT-OAM-CMP-OrdinaryTwoPointCorrelations | fontes-t225/openai-math/comparator/OrdinaryTwoPointCorrelations.lean | e09ff958b87d795ff14b125457531f960e91c888b12b94af672c74954f406869 | enunciado Lean (comparator) OrdinaryTwoPointCorrelations |  |
| EXT-OAM-CMP-JointDickman | fontes-t225/openai-math/comparator/JointDickman.lean | b45c341c7339e3cf13b6c62ffea0c815739b5b3a27043bfa0fca05f8b3909141 | enunciado Lean (comparator) JointDickman |  |
| EXT-OAM-CMP-Jacobsthal | fontes-t225/openai-math/comparator/Jacobsthal.lean | a2fe296ccf4e70242e6ce3db976d236525f7ca823e4a9a5c6fede1335ca0031e | enunciado Lean (comparator) Jacobsthal |  |
| EXT-OAM-CMP-JacobsthalImproved | fontes-t225/openai-math/comparator/JacobsthalImproved.lean | b1ca82177690ae1d9db59652ca64f126678f5fbe7c08b7a82243c07143f1e80a | enunciado Lean (comparator) JacobsthalImproved |  |
| EXT-OAM-CMP-PrimeGaps | fontes-t225/openai-math/comparator/PrimeGaps.lean | a8822683e840bc0f92cb3573b85a6b1d847314b869e7262c4a863b5c33858aa5 | enunciado Lean (comparator) PrimeGaps |  |
| EXT-OAM-003a | fontes-t225/openai-math/excertos/003a.excerto.txt | 86acd6533b5d129e0549cd84ecde65e48f54d044966f6e81b9cd6938f255a6fa | familia 003, manuscrito principal (zero-free Re s > 7/8): excerto mecanico |  |
| EXT-OAM-003c | fontes-t225/openai-math/excertos/003c.integral-colapsado.txt | 0dd508b676d21a493608621b22469195ed4262326ec0b14ec3a00ee09ee932f2 | familia 003, Landau-Siegel uniforme: texto inteiro |  |
| EXT-OAM-007a | fontes-t225/openai-math/excertos/007a.excerto.txt | 53b407ae4ef5465e1137770751e8d06558a7bdacfffe7fd2fb2c3737eb3b6111 | familia 007, Chowla de dois pontos: excerto mecanico |  |
| EXT-OAM-011b | fontes-t225/openai-math/excertos/011b.excerto.txt | cf5be711405619a6d08831a72945c70ceef0b6145ce4e903d6a6f8fbd8a40be9 | familia 011, lei PD(1) para p-1: excerto mecanico |  |
| EXT-OAM-011c | fontes-t225/openai-math/excertos/011c.excerto.txt | c39d823de9899b64c34f510fae6f4eff0c54296c97aa17419e10c5a9d1da5cd3 | familia 011, mu(p-1)=1 infinitas vezes: excerto mecanico |  |
| EXT-OAM-012a | fontes-t225/openai-math/excertos/012a.excerto.txt | a492a0307a7bbb728ce4ea24d6297eafc60b0362dfcc2141ae2983aad69f0cd7 | familia 012, Dickman conjunta n e n+1: excerto mecanico |  |
| EXT-OAM-021a | fontes-t225/openai-math/excertos/021a.excerto.txt | 291e9a1193047b5a11bd2db7298a2e4939e7eed8cda1fb9e03f99a3ac3c4e586 | familia 021, Jacobsthal h(k) << k^2/(loglog k)^2: excerto mecanico |  |
| EXT-OAM-026a | fontes-t225/openai-math/excertos/026a.integral-colapsado.txt | 5348becebd4f62a3ac895baa996dcd858a8f509d85d9f5909587934c9fe7c7f2 | familia 026, densidade positiva de gaps > C log p: texto inteiro |  |
| EXT-T225-BRAIN-README | fontes-t225/git/brain-README.md | 1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139 | texto dos 6 objetivos (git show 329f324e^:legacy/brain/README.md; mesmo sha da copia de T-044) |  |
| PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION | fontes-legadas/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md | c56f85112d0464ff9459ad18da35da5118e254485bbc476cae33a44b0bc7bbc9 | Obj 6: teorema condicional sigma > 1/2 (fase validada, origem legada) |  |
| PSQ-17-FATOS | fontes-legadas/brain/pesquisas/ponte_mat_cs/17_fatos.md | 3cc43c39321e417d3d94fb01d348676ec84fcc81dfd5b57b8be636c481eca3c1 | Obj 6: oscilacao de psi(x)-x e sigma > 1/2 (fase validada) |  |
| PSQ-UNIFORMIDADE-ELLIOTT-HALBERSTAM | fontes-legadas/brain/pesquisas/teoria_rh/uniformidade_elliott_halberstam.md | 7a987a0eb5429886a7072563f822a0a2b4f29ba0ccc7213ead75fd0be680276e | Obj 6: tipo BV para modulos primoriais (fase validada) |  |
| PSQ-TEORIA-RH-RESUMO | fontes-legadas/brain/pesquisas/teoria_rh/RESUMO.md | 4254576d7225857d0f4533ef8e403c8680cf88cf91632bfd76dc89a842cbb7f5 | Obj 6: proximos passos (Vinogradov-Korobov) (fase validada) |  |
| PSQ-ANALISE-GAP-CIRCULARIDADE-COMPLETA-2026-05-15 | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/analise_gap_circularidade_completa_2026-05-15.md | 426a044999905f21ae9d65dc823383e82a7ea089984fcd3f01e057eefe6a6407 | Obj 6: Var(psi) = o(X^sigma) como pergunta aberta (fase validada) |  |
| PSQ-RESULTADO-VARIANCIA-CRT-GAP-2026-05-15 | fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_variancia_crt_gap_2026-05-15.md | 67d44812fce7f24696e8a003be16ee8e85fa17dcfb64f0921e936132cc11aca3 | Obj 6: variancia CRT nao implica RH (fase validada) |  |
| ART-OBJ6-PAPER-PRIMORIAL-DILATION | artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md | 4e54dbfe3f4592efe20a339ff19a3682e425fd9f475712a546019f2d43f6730d | Obj 6: preprint nomeado pelo README (paper_primorial_dilation.md) |  |
| ART-COORDENADAS-PRIMORIAIS-EN | artigos/coordenadas_primoriais/en/preprint_v1.0.tex | 24a767f275c8612ebf2ae767215cf977275adeb8968ceb01615f9fe1b68f1ba2 | Obj 6: preprint de coordenadas primoriais (RH <=> entropia tensorial; ver C-109) |  |
| ART-05-RIEMANN-GEOMETRIC-EN | artigos/05_riemann_geometric_constraint/en/main.tex | 116620ceecbb24d8c561242d04aa7a2474b0b12b58ccd0208cada520cf11850b | Obj 6: artigo 05 (conditional framework for RH) |  |
| ART-10-README | artigos/10_rh_primorial_obstructions/README.md | 81fc48a1c1dcbc5fc1774a5e3384fa10b7e063e3253d0232fa80d743acfdcceb | Obj 6: mapa de obstrucoes (paper 10), C-109 |  |
| ART-10-LITERATURA-17 | artigos/10_rh_primorial_obstructions/literatura_17.md | 6b20d3d88c5b51066434a05a4cf4ab764b57823e185562c8a5b53bbf993d765e | Obj 6: varredura de literatura que rebaixou C-109 |  |
| LAB-MERTENS-OSCILACAO-SEGUNDA-ORDEM | research/labs/mertens-oscilacao-segunda-ordem/lab.md | b266025a7c8a66a46f14b517e635292f3f9d77390065f6e36262790526047899 | lab ativo citado por OP-876 (objeto: oscilacao do produto de Mertens) |  |
| MER-N-002 | fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/lab/notas/N-002-oscilacao-e-erro-de-contagem.md | 4eb3a5e2949ed6c299032db5688bc60b712741f631a09a3a3a9791509c6bb912 | lab mertens: oscilacao e erro de contagem (fase validada) |  |
| MER-P-003 | fontes-legadas/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-003-erro-de-contagem-carrega-a-oscilacao.md | 9b123c3c1537fdd76eb8a3597cdb8abbb2f4c3590f735b0a45c80e6e144ea81b | lab mertens: proposta com Diamond-Pintz (fase validada) |  |
| LAB-INFORMACAO-CRIVO-GAPS | research/labs/informacao-crivo-gaps/lab.md | 4a05b7b1d05b35f9ee8c85d17f1960272ca3c657b070197f5501c1e16ea52697 | lab ativo citado por OP-876 (B_excesso, gaps) |  |
| ICG-N-001 | fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-001-precedencia-mask8-informacao-gaps.md | 1cc8ccd74dad4b7f04688f97e89f49ba99d60b22cc3f449dd5db320c0c2aaf9d | lab informacao-crivo-gaps: precedencia (fase preparada) |  |
| ICG-N-002 | fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-002-hazard-informacional-proximo-primo.md | 1f8be012c01665ff39123ccd6deade9bbc5de63973eef896106b86953e636d96 | lab informacao-crivo-gaps: hazard do proximo primo (fase preparada) |  |
| ICG-B-005 | fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md | 2bf83ebea6f30ed8ef62d75e14f900b54e8a86fbbbc0d9a2275e599b997ec949 | Obj 5 candidato: ponte fatoracao 1/log (fase preparada) |  |
| EVD-A-BRAIN-C-020 | research/evidencias/brain/C-020/evidencia.md | b62b1b4ca1ac1d03e0a2b846047bb64819a9a32e9ae1b36b084f2b2d80ed99eb | Obj 1: dossie de C-020 (Frente C, Jacobsthal) |  |
| PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md | 39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390 | Obj 1: saida de C-020 com K_crit ~ 0.43 pi(B)^2 (fase validada) |  |
| PSQ-PRIMOS-GAPS-CONEXAO-CRAMER-CRT | fontes-legadas/brain/pesquisas/primos_gaps/conexao_cramer_crt.md | bf77b9593619e4d02683a5f8087c19b088bd7c5ec867b668b008cbc916d48afd | Obj 1: A_c = gap_real/Jacobsthal (fase validada) |  |
| PSQ-BACIAS-COMPOSTAS-INDUZIDAS-POR-CRT | fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md | 23e2fc7e02fe2197d5d0a0109b5dbdb03339aa484dee23129947206b666b2336 | Obj 1: secao 11, relacao com Jacobsthal (fase validada) |  |
| PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md | fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789 | Obj 1: K_crit e Iwaniec 1978 (fase validada) |  |
| PSQ-PRIMOS-GAPS-RESUMO | fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md | 587bb66fe93ba780fc6ebce3ac48f44487867f49763a99bd43c983136a1bf53e | Obj 1: pendencia de comparar com Jacobsthal exatos (fase validada) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-t225/openai-math/integral/ (dez textos integrais `pdftotext -layout`) | soma acima do teto de 1.000.000 bytes do bundle (`wc -c`: 003a sozinho 738292); entram por excerto mecanico (`fontes-t225/README.md`). Os integrais ficam no repositorio para o revisor conferir se alguma linha omitida mudaria a conclusao (pergunta 10). Leitura declarada como excerto, nunca como texto completo |
| fontes-t225/openai-math/excertos/003b.excerto.txt | familia 003, prova alternativa de um semiplano mais fraco (Re s > 11/12); o principal (003a, 7/8) esta no bundle; resumo do 003b fica no CONTENTS-familias.txt. Corte por orcamento |
| fontes-t225/openai-math/excertos/011a.excerto.txt | familia 011, fibras do totiente e primos com p-1 suave; o principal da familia (PD(1), 011b) esta no bundle; resumo do 011a no CONTENTS-familias.txt. Corte por orcamento |
| CONTENTS.md integral do openai/math (638727 bytes, sha em SHA256SUMS-downloads.txt) | 372 familias; so as seis da tarefa sao objeto. Extrato mecanico (familias.js) congelado; o integral nao foi copiado para o repositorio |
| lean/formalization.yaml integral (79482 bytes) | extrato mecanico (formaliz.js) das dez declaracoes nomeadas nos lean/docs, mais scope e review |
| PDFs das dez manuscritos (sha em SHA256SUMS-downloads.txt) | binarios; o texto extraido e o que se le. Ficaram no scratchpad da sessao, fora do repositorio |
| research/migracao/propriedade.md | lido para resolver propriedade na montagem; a etapa 1 nao resolve propriedade. Resolucao registrada na tabela de Arquivos (fase de cada entidade na finalidade) |
| research/governanca/papeis/ planejador, curador, diretor, zelador, revisor-integrador, revisor-critico; aposentados/montador-contexto.md; protocolos/pulso-da-pesquisa.md; research/migracao/MAPEAMENTO-LEGADO.md | normas de outros papeis ou de migracao; nao instruem a execucao desta tarefa. Corte por orcamento |
| research/ferramentas/busca-literal.js | ferramenta, nao fonte: o executor a roda pelo caminho (permitido: rodar ferramenta nao e ler fonte); a copia nao entra por orcamento |
| research/tarefas/T-044/bundle/arquivos/obsidian/brain/README.md | mesma fonte, mesmo sha256 (1d12a42a...) que fontes-t225/git/brain-README.md; caminho dentro de bundle de outra tarefa nao resolve no build |
| fontes-legadas/brain/pesquisas/ (demais arquivos de teoria_rh, ponte_mat_cs, primos_gaps, primos_curva_eliptica, complexidade_np_bacias_crt, nao listados em Arquivos) | classe em bloco (OP-367): o portao de precedencia (405 arquivos) devolveu hits nelas so para termos numericos ou de contexto (7/8 em tabelas k=7,8; Vinogradov citado como referencia de BV); as que enunciam afirmacao sob Obj 1/5/6 tocada pelos termos estao em Arquivos |
| research/linhagens/psq/ (copias research/ das entidades PSQ em fase validada) | dual-write evitado: origem legada e a autoritativa |
| research/evidencias/brain/ (demais dossies C-NNN alem de C-020) | o enunciado autoritativo de cada claim e a linha do REGISTRY congelado (fase preparada); C-020 entra pelo dossie porque a Frente C de Jacobsthal so esta detalhada la e no resultado np_cm |
| fontes-legadas/labs/mertens_oscilacao_segunda_ordem/ (N-001, P-001, P-002, P-004, veredito-P-004) | P-001/P-002 tratam do expoente do residuo absoluto, linha arquivada (lab.md); P-004 e o veredito (refutacao do erro de contagem) estao resumidos em lab.md; N-001 e anterior a N-002. Corte por orcamento |
| fontes-legadas/labs/informacao_crivo_gaps/ (N-003, N-004, B-002, B-003, B-004) | varreduras E6/E7 do pipeline mask8; mesmo objeto B_excesso de lab.md, sem afirmacao sobre lei limite de gaps ou de fatores. Corte por orcamento |
| fontes-legadas/brain/pesquisas/ponte_mat_cs/resultados/resultado_zq4_mertens.md | 17 hits de Mertens no portao (consulta 3). Lido ate a secao 1: verificacao computacional, por popcount de fitas primoriais P3 a P10, da fracao de sobreviventes do crivo (produto de Mertens em escala finita). Nao enuncia nada sobre zeros, Liouville ou M(x) nas linhas lidas; o que vale para o lab mertens esta em lab.md, MER-N-002 e MER-P-003 |
| artigos/ (demais: 01-04, 06-09, coordenadas_primoriais/pt_br, _outros-do-legado exceto paper_primorial_dilation) | objetivos 2-4 ou outros temas (Paley, Selberg, dispersao); pt_br e traducao do en congelado |
| fontes-legadas/brain/ROADMAP.md | planejamento; nao e afirmacao canonica |
| research/oportunidades/ (todas exceto a origem OP-876, transcrita em tarefa.md e nas instrucoes) | nenhuma outra trata do release openai/math: busca `grep -l -i -E` por openai/math e quasi-riemann na abertura de OP-876 (relato da propria OP-876) |
| research/tarefas/T-001 a T-224 (serie) | regra de serie (OP-367): nenhuma tarefa anterior le o release openai/math (publicado 2026-10-06/07) |
| fontes-t225/portao/t225-portao3.json | saida integral da consulta 3 (142150 bytes); contagem por termo transcrita em COMANDOS.md, congelado. Fora por orcamento |
| fontes-t225/SHA256SUMS-repo.txt e fontes-t225/scripts/familias.js, formaliz.js | auditoria e regeneracao do diretorio; nao sao fonte de afirmacao |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
