---
id: montagem:T-228:01600885-6e87-415a-a07a-9c77127cde76
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-09
atualizado_em: 2026-10-09
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-228
papel: agente-cientifico
tarefa_sha256: 9d14b6bb82fd9937dbc0d3600fb90a45e2e30cab1b09daae9a059a3fc7daa144
tarefa_contrato_sha256: 20eea5c6f86a9305a82463e7aa1776c00c3b15d5c973c0bbb7fc9ffab57cda7d
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-228

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-09 ('pode seguir' sobre a lista de pendencias da T-225); urgente. Origem: OP-878 (ler inteira). Entradas: research/tarefas/T-225/outbox/resultado.md (celulas O6-*), RC-T-225, fontes-t225/openai-math (003). Antes de anotar, conferir no repositorio openai/math (rede so na etapa 0) se 003 continua publicado e se o Lean de QuasiRiemannHypothesis/DirichletSevenEighths segue completo. Registro historico nao se reescreve: nota datada. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T228-s1`, 2026-10-09, etapa 0)

Tarefa de registro, nao experimento: redigir, prontas para aplicar, as notas datadas pedidas por
`OP-878` sobre cinco textos do Objetivo 6, e dizer para cada uma o LUGAR EXATO de aplicacao segundo
`FONTES-E-ESCRITA.md` e `propriedade.md`. O executor NAO aplica nada: escreve so na outbox; quem
aplica e o `revisor-integrador`, depois da barra de `AGENTS.md` §2.5. O mesmo ator monta e executa;
nao julga a entrega.

Edicao autorizada: somente `research/tarefas/T-228/outbox/`. Obrigatoria: `resultado.md` (as cinco
notas, o lugar de cada uma, o estado de 003 e do Lean na data, o criterio de morte aplicado e o
comando de regeneracao). Opcionais: `propostas.md` (via `node research/ferramentas/propor.js`),
`codigo/*.js`, `tabelas/*.txt|json`. Os arquivos `outbox/codigo/conferir-oam.js` e
`outbox/tabelas/oam-*.txt`, `busca-*.json` foram escritos NA ETAPA 0 (estado `montando_contexto`) e
entram no bundle como fonte congelada; o executor nao os reescreve.

### 2. ESTADO DE openai/math NA DATA (medido na etapa 0, unica fase com rede)

Comandos (2026-10-09T22:53Z, diretorio vazio do scratchpad, nada baixado foi executado):
`curl https://api.github.com/repos/openai/math/commits/main` e `curl` de
`raw.githubusercontent.com/openai/math/main/<caminho>` para `CONTENTS.md`, `README.md`,
`lean/formalization.yaml`, `lean/docs/003.md`, `lean/ComparatorChallenges/{QuasiRiemannHypothesis,DirichletSevenEighths}.lean`,
`lean/ComparatorChallenges/README.md`, `lean/README.md` e os tres PDFs da familia 003 (todos HTTP 200);
schema `mathlib-initiative/formalization.yaml@main schema/v0.4.schema.json` (HTTP 200).
Depois: `node research/tarefas/T-228/outbox/codigo/conferir-oam.js <dir>`. Saidas congeladas:
`tabelas/oam-conferencia-2026-10-09.txt` (main = `fd4aeeb2...`, o mesmo commit de T-225; 9 de 9
downloads com `sha256` igual ao congelado por T-225, inclusive os tres PDFs de 003),
`tabelas/oam-formalization-status-2026-10-09.txt` (bloco `status` do catalogo, entradas
`main_results` das duas declaracoes, `review`, contagens com controle positivo),
`tabelas/oam-comparator-readme-2026-10-09.txt` (integral) e `tabelas/oam-schema-v04-status-review.txt`
(semantica dos campos `status.scope`, `sorry_count` e `review.status`). Como o `sha256` de hoje
iguala o de T-225, as copias de `fontes-t225/openai-math/` (CONTENTS-familias, lean-docs/003.md,
comparator/*.lean, formalization-extrato.yaml, README-openai-math.md, excerto de 003a) valem como
estado de 2026-10-09 e entram no bundle por esse caminho. O `CONTENTS.md` integral (638727 bytes, `wc -c` no download) e o
`formalization.yaml` integral (79482 bytes, `wc -c` no download) nao entram: o primeiro esta representado pelo extrato
de T-225 (mesmo `sha256` de origem), o segundo pelo extrato de status de hoje.

### 3. OS CINCO TEXTOS E A SUPERFICIE DE ESCRITA DE CADA UM (resolvido na etapa 0)

Norma: `FONTES-E-ESCRITA.md` §2 — legado: "sem reescrita; apenas overlay/relacao"; registro
canonico: escrito pelo `revisor-integrador`. Propriedade: `propriedade.md` (lido na montagem;
linhas citadas abaixo). Linha do texto-alvo = linha no arquivo congelado do bundle.

- **A1 — Objetivo 6 do README do brain** (`OP-878`: "brain README l.83"). Texto congelado:
  `fontes-t225/git/brain-README.md:83` (= `git show 329f324e^:legacy/brain/README.md`). Superficie
  viva: NENHUMA medida. `legacy/brain/README.md` saiu com `legacy/` em 2026-08-26; nao e origem
  declarada em `propriedade.md` (`busca-literal.js`, termo `brain/README.md`, sobre
  `propriedade.md` + `fontes-legadas/`: 8 hits, todos citacoes em prosa em `fontes-legadas/README.md`
  e em duas PROPOSTA.md, nenhum em `propriedade.md`; saida integral em
  `tabelas/busca-propriedade-brain-readme.json`); `ls fontes-legadas/brain/README.md` falha. As
  unicas copias no disco sao `fontes-t225/git/brain-README.md` (so leitura nesta ordem; diretorio
  com defeito aberto `OP-881`) e `research/tarefas/T-044/bundle/arquivos/obsidian/brain/README.md`
  (bundle congelado, imutavel) — `fontes-legadas/README.md` §4.1 declara esta ultima como a copia
  byte a byte que sobrevive. Varredura `busca-literal.js` do termo `Falso Zero` em `fontes-legadas`,
  `artigos`, `research/linhagens`, `fontes-t225/git` (`arquivos_varridos` 1875, `arquivos_ilegiveis` 82, campos do proprio json): 2 hits,
  `fontes-t225/git/brain-README.md:83` e `artigos/05_riemann_geometric_constraint/pt/main.tex:77`
  (`tabelas/busca-falso-zero.json`). O executor decide e justifica o lugar desta nota sabendo disso.
- **A2 — `paper_primorial_dilation.md:14`** (`artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/`).
  `artigos/` e "nascido neste repositorio" (porta de `montar-contexto.js`, comentario `OP-609/OP-771`):
  fora do ledger de migracao, logo a superficie e o proprio arquivo. `artigos/` nao aparece na
  tabela de `FONTES-E-ESCRITA.md` §2. O arquivo nao tem cabecalho de `research/` nem `.log.md`.
- **A3 — `artigo_final_primorial_dilation.md:230`** (`fontes-legadas/brain/pesquisas/teoria_rh/`).
  Entidade `PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION`, fase `validada` (`propriedade.md`, linha 253):
  legado autoritativo, `fontes-legadas/` e copia byte a byte e nao se edita. Copia preparada em
  `research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md` (NAO entra no bundle: incluir a
  mesma entidade pelos dois lados e dual-write, papel §0.1). Estrutura medida na montagem
  (`node` lendo o arquivo): front matter l.1-8; bloco de citacao de cabecalho l.10-29 (aviso de
  fase `preparada` e "Classificacao proposta" inserida em 2026-08-31 pelo arquiteto, por ordem do
  dono); `---` na l.31 abre o corpo verbatim; a frase-alvo esta na l.261 (= l.230 da origem + 31).
  Historico companheiro: `PSQ-artigo-final-primorial-dilation.log.md`. Limite de autoridade:
  `revisor-integrador.md` §1-bis diz que o executor nao escreve em `research/linhagens/` e que o
  integrador aplica por `preparar-linhagem.js aplicar`, ferramenta que recusa destino existente
  ("destino ja existe ... nada foi movido", l.415 da ferramenta).
- **A4 — `artigos/05_riemann_geometric_constraint/en/main.tex:99`**. Mesmo regime de A2 (nascido no
  repositorio). Teorema `thm:collapse`, l.97-100; `\begin{proof}` na l.101. A versao
  `pt/main.tex` tem o teorema correspondente (l.97) e esta FORA do objetivo (nao listada em `OP-878`).
- **A5 — `teoria_rh/RESUMO.md:62`** (`fontes-legadas/brain/pesquisas/teoria_rh/`). Entidade
  `PSQ-TEORIA-RH-RESUMO`, fase `validada` (`propriedade.md`, linha 251). Mesmo regime de A3. Copia
  preparada `research/linhagens/psq/PSQ-teoria-rh-resumo.md`: mesma estrutura (cabecalho l.10-29,
  `---` na l.31), frase-alvo na l.93 (= l.62 + 31); historico `PSQ-teoria-rh-resumo.log.md`
  (ultima entrada #2, 2026-08-31, arquiteto).

### 4. CONTEUDO OBRIGATORIO DE CADA NOTA

Datada (2026-10-09), assinada pela tarefa (`T-228`, origem `OP-878`, base `RES-T-225` e `RC-T-225`),
e dizendo: (i) a faixa sigma > 7/8 e declarada incondicional por `openai/math` familia 003 —
citar o enunciado verbatim do excerto congelado de `003a` com linha e marcador de profundidade
`[LIDO — excerto ...]` (AGENTS.md §2.11); (ii) estado de verificacao declarado na data: Lean do
enunciado-alvo nos `main_results` do catalogo, `review: status: unchecked`, sem revisao externa
declarada; (iii) que a nota NAO retrata nem enfraquece nenhuma implicacao condicional do texto
(RC-T-225 A2: superada so na sub-faixa sigma > 7/8; a faixa (1/2, 7/8] fica intocada); (iv) em A5
(e onde o texto o use), que Vinogradov-Korobov deixou de ser o termo de comparacao, porque as
regioes classicas encostam na reta Re s = 1 e 003 declara semiplano fixo (citar `003a:93` e
`003a:102`); (v) que tudo e condicional a correcao do manuscrito, que esta tarefa nao julga.
Nao escrever "provado", "resolvido" ou "fato" como voz do projeto; atribuir ao release.

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese:** se em 2026-10-09 a familia 003 continua publicada sem retirada nem refutacao e o
  Lean das duas declaracoes nao esta declarado incompleto, entao as notas podem afirmar "declarada
  incondicional por openai/math 003 (Lean do enunciado-alvo, review unchecked)" sem exceder a fonte.
- **Predicao:** escrita pelo executor no inicio de `resultado.md`.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** a tarefa falha se 003 tiver sido
  retirado ou refutado no release openai/math, ou se o Lean de QuasiRiemannHypothesis/
  DirichletSevenEighths estiver declarado incompleto, na data da montagem (fonte: copia congelada
  do CONTENTS.md e do catalogo Lean no bundle). O executor aplica o criterio sobre as fontes
  congeladas, e trata explicitamente o campo `status.scope: "Partial progress."` do catalogo:
  diz se ele e declaracao sobre estas duas declaracoes ou sobre o projeto inteiro, citando o
  schema congelado. Nao pre-julgado aqui.
- **Rigor pretendido:** R1 (registro com trechos verificaveis; nada e medido alem de presenca).
- **Estado de execucao:** `passou` se o criterio nao disparar; `falhou` se disparar.

### 6. CONTROLES

- Todo trecho citado (do manuscrito, do catalogo, dos cinco textos) e conferido VERBATIM por script
  na outbox (`String.prototype.includes` por linha, sem grep), com controle negativo (trecho
  fabricado da zero) e controle positivo; o comando e a saida vao para `tabelas/`.
- Afirmacao de ausencia (ex.: "nenhuma linha do catalogo declara sorry nas duas entradas") so com
  motor, denominador e controle positivo, sobre os arquivos congelados.

### 7. PROIBICOES

Sem rede. Nao aplicar nenhuma nota. Nao escrever em `fontes-legadas/`, `fontes-t225/`, `artigos/`,
`research/linhagens/`, `research/evidencias/`, REGISTRY, nem em pastas de T-226, T-227, T-229,
T-230. Nao criar pasta na raiz (`OP-881`). Nao retratar implicacao condicional nenhuma. Nao julgar
se o manuscrito esta correto. Nao usar `grep -i -F` juntos. Autoria de toda hipotese do projeto:
Guilherme Farias Lima. Claim token: `lease/lease.md`, unica leitura operacional fora do bundle.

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
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | 0611ced4f3c51f9dc3aabff7c8eb7eb83a39183f6b6cd0a5dd54329dd2687473 | norma: superficie de escrita por classe (legado: so overlay/relacao) |  |
| OP-878 | research/oportunidades/OP-878-anotar-nos-textos-do-obj-6-que-a-faixa-sigma-7-8-e-declarada.md | c581eb38c89bdfff23ec58eea0f022917b78cb4135ddadeb5f7eae63a1aa6fe3 | origem da tarefa (ler inteira) |  |
| RC-T-225 | research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md | 714e18c75ebb200ca0159ae150e5529e12f2be8ab3a83635fcc2dacd2d91e0b1 | parecer de merito de T-225 (A2: superada so na sub-faixa) |  |
| RES-T-225 | research/tarefas/T-225/outbox/resultado.md | cbf74fbb5daead5cf08846328df63ed71df48f6dcf9c8171204053e15b63d724 | celulas O6-* e estado de verificacao por familia | concluida |
| T-225.propostas | research/tarefas/T-225/outbox/propostas.md | 51f60f660249a4abcef49dbd4728755e5f280b410516b22cdfd9e52f8d7bb542 | proposta 3 de T-225, que virou OP-878 | concluida |
| EXT-T225-README | fontes-t225/README.md | a36aef0c249761a9cf790f696f06aaeb84293bbd64cfafcf5eca80040dd7d3d8 | proveniencia das copias openai/math e regra do excerto |  |
| EXT-OAM-CONTENTS-FAMILIAS | fontes-t225/openai-math/CONTENTS-familias.txt | 62143b575b1dff88cc165352d52929f614b42cb9cf16b1f57d8ace6733c4d8bd | extrato do CONTENTS.md (familia 003); sha da origem igual ao de 2026-10-09 |  |
| EXT-OAM-README | fontes-t225/openai-math/README-openai-math.md | 5e8878ee04866f52ec942852552b9c28db278f65691c7ab49a87c9e93a9199fd | README do release (ressalva de verificacao); sha igual ao de 2026-10-09 |  |
| EXT-OAM-FORMALIZACAO | fontes-t225/openai-math/formalization-extrato.yaml | 43aa0fe2b366ff1242c96a5bf193100540da7dce4ec7dcb08ce9269c7b24ca0c | extrato do catalogo Lean (T-225) |  |
| EXT-OAM-SHA-DOWNLOADS | fontes-t225/openai-math/SHA256SUMS-downloads.txt | 19744e09e72054f1905c9c995ab9ab8ded36815df413f3b61cf52e19c19b8b72 | sha256 congelados por T-225, base da comparacao de 2026-10-09 |  |
| EXT-OAM-LEAN-003 | fontes-t225/openai-math/lean-docs/003.md | 41e52ed718260e6feb1db218f8e97287e703cb63c6f16e6c36f5563e6e2395ce | escopo declarado da formalizacao de 003; sha igual ao de 2026-10-09 |  |
| EXT-OAM-CMP-QuasiRiemannHypothesis | fontes-t225/openai-math/comparator/QuasiRiemannHypothesis.lean | 065f8c9a01d28db78c8b1bfc5083b535082a2d2aac2230d563f98b8caa812cc5 | enunciado Lean (comparator); sha igual ao de 2026-10-09 |  |
| EXT-OAM-CMP-DirichletSevenEighths | fontes-t225/openai-math/comparator/DirichletSevenEighths.lean | 8fb13ad977bca104591fcbc6ef01a58496e7385053c9b1445f95749afc0eff54 | enunciado Lean (comparator); sha igual ao de 2026-10-09 |  |
| EXT-OAM-003a | fontes-t225/openai-math/excertos/003a.excerto.txt | 86acd6533b5d129e0549cd84ecde65e48f54d044966f6e81b9cd6938f255a6fa | excerto de 003a: Teorema 1.1 (l.102) e regioes classicas (l.93) |  |
| T-228.oam-conferencia | research/tarefas/T-228/outbox/tabelas/oam-conferencia-2026-10-09.txt | deff15d0d505bc5eb05dbf481c570e73452a431f9733e26bb2ddd31d4bd108b1 | etapa 0: commit de main e sha256 de hoje contra T-225 | montando_contexto |
| T-228.oam-formalization-status | research/tarefas/T-228/outbox/tabelas/oam-formalization-status-2026-10-09.txt | 041ec9f1d69ae693d9ed133e6949b62bf6ed640b9be5a3ed25897c7cfc0add60 | etapa 0: status/main_results/review do catalogo Lean integral de hoje | montando_contexto |
| T-228.oam-comparator-readme | research/tarefas/T-228/outbox/tabelas/oam-comparator-readme-2026-10-09.txt | 0e14def0ca1642ae4bf2d8b2d0dae58ff9671fd2e2dd163762ab6b8b0efeb4a3 | etapa 0: README do Comparator (integral) | montando_contexto |
| T-228.oam-schema-v04 | research/tarefas/T-228/outbox/tabelas/oam-schema-v04-status-review.txt | 17bdfd77563ea123cdafcd7108aa5b10c66911dde77a60fbe1c99589ffba6e30 | etapa 0: semantica de status.scope, sorry_count e review.status | montando_contexto |
| T-228.busca-brain-readme | research/tarefas/T-228/outbox/tabelas/busca-propriedade-brain-readme.json | eb1e8aac18219166420541ccc8f6b97d45ae495125c284e0fb2b4167f1147f5c | etapa 0: brain/README.md nao e origem declarada | montando_contexto |
| T-228.busca-falso-zero | research/tarefas/T-228/outbox/tabelas/busca-falso-zero.json | d3e40cba9982b3e93342207180c8d62960e2700027dae1545795be6453f4fa1f | etapa 0: copias vivas do texto do Objetivo 6 | montando_contexto |
| T-228.conferir-oam | research/tarefas/T-228/outbox/codigo/conferir-oam.js | f1776fd8f360bca1d93f03b431e4edfcfacd6de8f574f1dbe62324fc22f8226d | etapa 0: gerador dos extratos oam-* | montando_contexto |
| EXT-T225-BRAIN-README | fontes-t225/git/brain-README.md | 1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139 | A1: texto do Objetivo 6 (l.83); copia de git, sem superficie viva |  |
| ART-OBJ6-PAPER-PRIMORIAL-DILATION | artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md | 4e54dbfe3f4592efe20a339ff19a3682e425fd9f475712a546019f2d43f6730d | A2: l.14 (nascido no repositorio) |  |
| PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION | fontes-legadas/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md | c56f85112d0464ff9459ad18da35da5118e254485bbc476cae33a44b0bc7bbc9 | A3: l.230 (validada, origem legada autoritativa) |  |
| ART-05-RIEMANN-GEOMETRIC-EN | artigos/05_riemann_geometric_constraint/en/main.tex | 116620ceecbb24d8c561242d04aa7a2474b0b12b58ccd0208cada520cf11850b | A4: l.97-100 (nascido no repositorio) |  |
| PSQ-TEORIA-RH-RESUMO | fontes-legadas/brain/pesquisas/teoria_rh/RESUMO.md | 4254576d7225857d0f4533ef8e403c8680cf88cf91632bfd76dc89a842cbb7f5 | A5: l.62 (validada, origem legada autoritativa) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md e PSQ-teoria-rh-resumo.md (e .log.md) | copias preparadas das entidades A3 e A5; incluir as duas pontas da mesma entidade e dual-write (papel §0.1). A estrutura que o executor precisa (linhas do cabecalho, do `---` e da frase-alvo) esta medida nas instrucoes §3 |
| research/tarefas/T-044/bundle/arquivos/obsidian/brain/README.md | mesmo sha256 que fontes-t225/git/brain-README.md (fontes-t225/README.md); caminho dentro de bundle de outra tarefa nao resolve no build |
| fontes-legadas/README.md | §4.1 lido na montagem (copia sobrevivente do README do brain = bundle de T-044); o fato esta transcrito nas instrucoes §3 A1; o resto do arquivo nao instrui a tarefa |
| artigos/05_riemann_geometric_constraint/pt/main.tex | traducao pt do artigo 05 (teorema na l.97, `Falso Zero` na l.77): fora dos cinco textos de OP-878; registrado nas instrucoes para eventual proposta |
| fontes-t225/openai-math/ (integral/, demais excertos, lean-docs de outras familias, demais comparator) e fontes-t225/scripts, portao, SHA256SUMS-repo.txt | so a familia 003 e o Lean das duas declaracoes sao objeto; o resto foi lido por T-225 e nao muda as notas |
| CONTENTS.md e lean/formalization.yaml integrais de openai/math (download de 2026-10-09) | ficaram no scratchpad da sessao; representados pelo extrato de T-225 (sha da origem igual) e por tabelas/oam-formalization-status-2026-10-09.txt |
| PDFs de 003a/003b/003c (download de 2026-10-09) | binarios; sha256 conferido igual ao de T-225 (tabelas/oam-conferencia-2026-10-09.txt); o texto que se le e o excerto congelado de 003a |
| research/tarefas/T-225/ (bundle, demais outbox, eventos), research/tarefas/T-226, T-227, T-229, T-230, T-231 | T-225: entrega e parecer ja estao no bundle; as demais rodam em paralelo e nao tratam de OP-878 |
| research/oportunidades/ (exceto OP-878), em particular OP-881 | OP-881 (fontes-t225 sem cabecalho) e citada por instrucao do dono e nas instrucoes §3; nao muda o conteudo das notas |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
