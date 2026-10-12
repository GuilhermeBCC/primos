---
id: montagem:T-234:3cf01438-b9d7-4b14-813f-45a23cfa0179
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-11
atualizado_em: 2026-10-11
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-234
papel: agente-cientifico
tarefa_sha256: b3e13e12df52e8ffa04f300a36901a8b2d4d0d4ac4d66eef3e74511c3079d91f
tarefa_contrato_sha256: 0638a3c0f61f850b2f9a8d872877b36bb2539e37ab2ae374ada37d6db9c9482c
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-234

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'. Origem: OP-892. Modelo exato: o bloco A4 de research/tarefas/T-228/outbox/resultado.md (versao reentregue) e o que foi aplicado em artigos/05_riemann_geometric_constraint/en/main.tex. Notas datadas: registro historico nao se reescreve (AGENTS.md 2.4); texto pronto na outbox com lugar exato de aplicacao segundo research/governanca/FONTES-E-ESCRITA.md e research/migracao/propriedade.md; quem aplica e o revisor-integrador. Toda referencia externa com marcador de profundidade (2.11). Modelo: T-227 e T-228. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T234-s1`, 2026-10-11, etapa 0)

Tarefa de registro, nao experimento: redigir, pronta para aplicar, a versao em portugues da nota
A4 de T-228 (aplicada em `en/main.tex`) para `artigos/05_riemann_geometric_constraint/pt/main.tex`,
com o lugar exato de aplicacao. O executor NAO aplica: escreve so na outbox; quem aplica e o
`revisor-integrador`, depois da barra de `AGENTS.md` §2.5. O mesmo ator monta e executa; nao julga.

Edicao autorizada: somente `research/tarefas/T-234/outbox/`. Obrigatoria: `resultado.md` (bloco
LaTeX pronto, lugar exato, criterio de morte aplicado, comando de regeneracao). Opcionais:
`propostas.md` (via `node research/ferramentas/propor.js`), `codigo/*.js`, `tabelas/*.txt|json`.
`outbox/codigo/conferir-main.js` e `outbox/tabelas/oam-main-2026-10-11.txt` foram escritos NA ETAPA
0 (estado `montando_contexto`) e entram como fonte congelada; o executor nao os reescreve.

### 2. ESTADO DE openai/math NA DATA (medido na etapa 0, unica fase com rede)

`curl -s -o commit-main.json https://api.github.com/repos/openai/math/commits/main` (HTTP 200,
2026-10-11T21:29Z, diretorio vazio do scratchpad), depois
`node research/tarefas/T-234/outbox/codigo/conferir-main.js <dir>` -> `tabelas/oam-main-2026-10-11.txt`:
`main=fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb`, o mesmo commit medido por T-228 em 2026-10-09
(`oam-conferencia-2026-10-09.txt`). Nenhum arquivo do release foi baixado de novo por esta tarefa:
com o mesmo commit, o conteudo do release e o que T-228 conferiu; as afirmacoes de estado da nota
(main_results, `review: unchecked`, sem `sorry_count`) vem das tabelas de T-228 (concluida, imutavel)
e devem ser atribuidas a essa medicao, datada de 2026-10-09.

### 3. ALVO E SUPERFICIE (resolvido na etapa 0)

- Alvo: `pt/main.tex` (copia congelada no bundle). Medido na montagem (`grep -n -E` sobre o arquivo,
  GNU grep): `\begin{thm}[Colapso Prematuro por Contradição]` l.95, `\label{thm:colapso}` l.96,
  enunciado l.97, `\end{thm}` l.98, `\begin{proof}` l.99. OP-892 e T-228 dizem "l.97": e a linha do
  enunciado, nao do bloco. O executor confere por igualdade exata as linhas de insercao.
- Superficie: `artigos/` e "nascido neste repositorio" (regime de A2/A4 de T-228; RC-T-228 achado 6);
  `artigos/` nao esta na tabela de `FONTES-E-ESCRITA.md` §2 (vao aberto em `OP-891`, estado aberta).
  Modelo aplicado: A4 em `en/main.tex` entre `\end{thm}` e `\begin{proof}` (evento 000016 de T-228).
- ANOMALIA medida na montagem, que o executor tem de tratar e nao silenciar: o teorema pt NAO
  declara hipotese. `en/main.tex` l.97 titula `Conditional on $C_k = O(k)---
id: montagem:T-234:3cf01438-b9d7-4b14-813f-45a23cfa0179
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-11
atualizado_em: 2026-10-11
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-234
papel: agente-cientifico
tarefa_sha256: b3e13e12df52e8ffa04f300a36901a8b2d4d0d4ac4d66eef3e74511c3079d91f
tarefa_contrato_sha256: 0638a3c0f61f850b2f9a8d872877b36bb2539e37ab2ae374ada37d6db9c9482c
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-234

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'. Origem: OP-892. Modelo exato: o bloco A4 de research/tarefas/T-228/outbox/resultado.md (versao reentregue) e o que foi aplicado em artigos/05_riemann_geometric_constraint/en/main.tex. Notas datadas: registro historico nao se reescreve (AGENTS.md 2.4); texto pronto na outbox com lugar exato de aplicacao segundo research/governanca/FONTES-E-ESCRITA.md e research/migracao/propriedade.md; quem aplica e o revisor-integrador. Toda referencia externa com marcador de profundidade (2.11). Modelo: T-227 e T-228. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox.  e l.99 diz "Assuming the
  Tensorial Uniformity Conjecture"; `pt/main.tex` l.95 titula "Colapso Prematuro por Contradição" e
  l.97 diz "Nenhum zero não-trivial ... provando que $\theta = 1/2$", sem hipotese. Na mesma versao pt,
  o resumo (l.50) fala em "framework condicional" e a conclusao (l.132) e condicional a $C_k = O(k)$;
  l.119 diz "atesta incondicionalmente". O modelo A4 diz "does not retract or weaken the conditional
  implication stated in Theorem~\ref{thm:collapse}" — traduzir isso literalmente afirmaria sobre o
  teorema pt uma condicionalidade que o enunciado pt nao tem. O executor decide a redacao fiel ao
  arquivo pt e justifica; nao julga se o argumento do artigo esta correto, e nao retrata nada.
- Rotulo no pt: `thm:colapso` (nao `thm:collapse`).

### 4. CONTEUDO OBRIGATORIO DA NOTA (o que o integrador de T-228 exigiu)

Datada (2026-10-11), assinada (`T-234`, origem `OP-892`, texto de `T-228`/`OP-878`), em portugues
como o artigo, visivel no PDF, e dizendo: (i) enunciado verbatim do Teorema 1.1 de 003a com linha e
marcador de profundidade junto da afirmacao (`[LIDO — excerto de 003a ..., l.102]`, AGENTS §2.11);
(ii) estado declarado de verificacao: enunciados-alvo em `main_results`, `review` "unchecked",
catalogo sem `sorry_count` para eles, Lean NAO compilado nem verificado por este projeto, nenhuma
revisao externa declarada; (iii) o manuscrito nao afirma RH (003a l.109); (iv) faixa 1/2 < Re <= 7/8
intocada; a nota nao retrata nem enfraquece nada do texto; (v) tudo condicional a correcao do
manuscrito, nao julgada. Nao escrever "provado", "resolvido", "fato" como voz do projeto.

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese:** se `pt/main.tex` ainda nao tem a nota, a versao pt do bloco A4 pode ser aplicada
  entre l.98 e l.99 sem exceder as fontes.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** a tarefa falha se pt/main.tex ja contiver
  a nota sobre sigma > 7/8 de openai/math 003, medido por busca com controle positivo. Aplicar sobre a
  copia congelada com script de `includes` por linha (sem grep), termos que a nota necessariamente
  traria (`7/8`, `openai`, `T-228`, `OP-878`, `ota datada`), com controle positivo no mesmo arquivo
  (`thm:colapso`) e os mesmos termos reencontrados em `en/main.tex`, onde a nota esta aplicada.
- **Rigor pretendido:** R1. **Estado:** `passou` se o criterio nao disparar; `falhou` se disparar.

### 6. CONTROLES

Todo trecho citado (003a, en/main.tex, pt/main.tex, RC-T-228, evento 000010) conferido VERBATIM por
script na outbox, com controle negativo (trecho fabricado da zero) e positivo; saida em `tabelas/`.

### 7. PROIBICOES

Sem rede. Nao aplicar a nota. Nao escrever em `fontes-legadas/`, `fontes-t225/`, `artigos/`,
REGISTRY, nem em pastas de outras tarefas (T-232..T-238 rodam em paralelo). Nao criar pasta na raiz.
Nao usar `grep -i -F`. Autoria: Guilherme Farias Lima.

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
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | 0611ced4f3c51f9dc3aabff7c8eb7eb83a39183f6b6cd0a5dd54329dd2687473 | norma: superficie de escrita por classe |  |
| OP-892 | research/oportunidades/OP-892-aplicar-a-nota-datada-de-sigma-7-8-tambem-em-artigos-05-riem.md | cce138bdef9942e2329770999d0b824ac33ff2a500ca3cc739fec0c7f39effc8 | origem da tarefa |  |
| OP-891 | research/oportunidades/OP-891-artigos-fora-da-tabela-de-superficies-de-fontes-e-escrita-2-.md | 66e27eb946688d14e21ecc4c8143f65216e08364f0e2ff5fdd30eb2a888be13a | vao de norma sobre artigos/ (superficie) |  |
| RC-T-228 | research/revisoes/RC-T-228-t-228-passou-se-sustenta-criterio-de-morte-nao-dispara-notas.md | 5de992eb15b76d66b9ed812a4a014544bf5a14eaef4c5c42d755f80744beed82 | achados (2)-(4) e (6): o que a nota tem de dizer e onde |  |
| RES-T-228 | research/tarefas/T-228/outbox/resultado.md | ac7aedbfbdf040597116ae37c180dd5a32171b5b25674db6c6717e462a21d251 | modelo: bloco A4 reentregue (4.4), nucleo comum, 2 | concluida |
| 4cf7ab99-39d1-4259-bf1f-e9e8b426833b | research/tarefas/T-228/eventos/000010-tarefa-transicao.md | f82dd123550cf023cc4f301fae42c4b321746fba4a06722f93037dfdc7a6a46b | devolucao: o que o integrador exige | concluida |
| 11bd9371-ac9f-4f72-86f3-8e403b636b40 | research/tarefas/T-228/eventos/000016-tarefa-transicao.md | c947d9dc590a08c444f0288e0f541ca0b4aab201d024dc4a9815705b5ebf98d7 | aceite e lugar onde A4 foi aplicada | concluida |
| T-228.oam-conferencia | research/tarefas/T-228/outbox/tabelas/oam-conferencia-2026-10-09.txt | deff15d0d505bc5eb05dbf481c570e73452a431f9733e26bb2ddd31d4bd108b1 | commit e sha256 de 2026-10-09 | concluida |
| T-228.oam-formalization-status | research/tarefas/T-228/outbox/tabelas/oam-formalization-status-2026-10-09.txt | 041ec9f1d69ae693d9ed133e6949b62bf6ed640b9be5a3ed25897c7cfc0add60 | main_results, review, sorry_count em 2026-10-09 | concluida |
| EXT-OAM-003a | fontes-t225/openai-math/excertos/003a.excerto.txt | 86acd6533b5d129e0549cd84ecde65e48f54d044966f6e81b9cd6938f255a6fa | Teorema 1.1 (l.102), l.109 |  |
| ART-05-RIEMANN-GEOMETRIC-EN | artigos/05_riemann_geometric_constraint/en/main.tex | b71e2c385ec6d9cd72d19f8a9f6d224e32d1bc2a29ad57f8c6c82151ea070359 | modelo aplicado (A4 entre end-thm e begin-proof) |  |
| ART-05-RIEMANN-GEOMETRIC-PT | artigos/05_riemann_geometric_constraint/pt/main.tex | baab643046ea472ca06c5b8257734540de1740d5ceb19f2c515073f1cefe247e | alvo: teorema l.95-98, proof l.99 |  |
| T-234.conferir-main | research/tarefas/T-234/outbox/codigo/conferir-main.js | c81b120e107b9ea9a84fdb9389783e400d1884bbf8a16d0a0dc14bf48c66c10a | etapa 0: commit de main em 2026-10-11 | montando_contexto |
| T-234.oam-main | research/tarefas/T-234/outbox/tabelas/oam-main-2026-10-11.txt | 42f89e6051b0497eac4eb5466f0ac1d144489113ba51b5f172e3e49b7e0379ea | etapa 0: main = fd4aeeb2 (igual a T-228) | montando_contexto |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-228/outbox/ (demais tabelas, codigo, propostas.md), T-228/bundle, T-228/eventos (exceto 000010 e 000016) | o que a nota pt precisa (modelo, exigencias, estado do release) esta em resultado.md, nos dois eventos e nas duas tabelas oam incluidas |
| fontes-t225/openai-math/ (lean-docs, comparator, formalization-extrato, CONTENTS-familias, integral, demais excertos) | o estado de verificacao vem das tabelas de T-228; a nota cita so o Teorema 1.1 e l.109 de 003a |
| research/tarefas/T-227 | citada como modelo pela tarefa; trata de K_crit (OP-877), nao de sigma > 7/8 nem de pt/main.tex |
| research/tarefas/T-232 a T-238 | rodam em paralelo; nao tratam de OP-892 |
| research/oportunidades/ (exceto OP-891 e OP-892), em particular OP-889, OP-890, OP-893 a OP-898 | outras propostas de T-228/T-230; nao mudam a nota pt |
| commit-main.json no scratchpad da sessao | resposta de rede bruta; representada por tabelas/oam-main-2026-10-11.txt |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
