---
id: montagem:T-168:1fd04c04-e3da-47a8-8f03-2dff0085361f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-16
atualizado_em: 2026-09-16
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-168
papel: agente-cientifico
tarefa_sha256: 79554ea50a1afa5e9ac3c7e527358a164fd832cf285ab9cf5dc6f853bebc2283
tarefa_contrato_sha256: bffcea5523f0cad7f2531bd76323797efa68c83eb1b09f64cc4e2208aa5732ce
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-168

## Instrucoes

Proposta pelo executor de T-124, confirmada por agente-2. Motivo declarado: `RES-T-124` sec. 11.2, declarada **POST-HOC** ali e aqui. Em `S19` a deriva de `m25` e afim em `A` com `R2 >= 0,999958` nos sete `W`, e as inclinacoes cercam duas constantes que a maquinaria de quantil preve sozinha: `-0,3000` para `m = 4` e `-1/3` para `m = 5`. Os tres `W` com `m = 4` caem em `[-0,3048; -0,2841]` e os quatro com `m = 5` em `[-0,3402; -0,3224]` — **os dois intervalos nao se tocam**. Isso e forte porque a previsao nao e um numero so: ela preve valores diferentes para os dois grupos e diz quais. **Mas e uma grade so**, e uma coincidencia numerica em sete casos nao e forma derivada. **O ganho concreto:** se a forma fechada valer, a deriva de `m25` deixa de precisar de simulacao para ser atribuida — e uma constante contra uma regressao, mais barata e mais forte que o modelo nulo N1 que esta entrega usou para a mesma direcao. **O que se perde ao nao fazer:** a atribuicao de `RES-T-124` sec. 10 fica apoiada em N1 sozinho, que e simulacao e custa 20 realizacoes; e a coincidencia de 11.2 fica registrada e nao conferida, que e como um numero sem fonte comeca a circular. CRITERIO DE MORTE: se, sobre as 25 grades, os intervalos das inclinacoes medidas dos `W` com `m = 4` e dos com `m = 5` **se sobrepuserem**, ou se a mediana do desvio absoluto contra a constante prevista passar de `0,02` (o dobro do maior desvio medido em `S19`, que foi `0,0159` em `W = 1`), entao a coincidencia de `S19` nao generaliza, a forma fechada nao esta estabelecida, e a tarefa **falha** — e o registro dessa falha e o argumento de que a linearidade e propriedade da grade e nao da maquinaria. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### O QUE MEDIR

Sobre cada uma das 25 grades definidas em `medir-p25.js` (`G1`, `G2`, `G3`, `S1..S22`, herdadas
verbatim de `medir-c2-selecao.js` de T-114 — a mesma definicao que gerou a tabela de S19 em
`RES-T-124` sec. 11.2) e sobre os sete `W` de `GRADE_W`:

1. rode `medirGrade(cadeias, grade.instantes)` para obter `porW[w].s` (a serie nao perturbada) e
   `porW[w].m` (quantas observacoes nao-nulas aquele `W` tem naquela grade — e o `m` que decide
   se o `W` cai no grupo previsto `-0,3000` ou `-1/3`);
2. sobre a escada `A_k = 40 * 2 ** (k/2)`, `k = 0..4` (`40`, `56,569`, `80`, `113,137`, `160 h`),
   modelo de ruido `M1`, `desloc = 0`, `4.000` seeds por degrau (`20` blocos de `200`, os mesmos
   parametros que T-124 usou em S19): compute `m25(W)` em cada degrau — a media de
   `P25(W, seed) = calcularQ(serie perturbada).p25` sobre as seeds em que ela nao e `null`.
   `amostraP25` + `quatro` (ambas em `medir-p25.js`, copiadas verbatim) ja fazem exatamente isso;
   nao reimplemente `quantil7`, `calcularQ`, `perturbar`, `mulberry32` nem `medirGrade`;
3. ajuste regressao linear de `m25(W)` contra `A` sobre os cinco pontos da escada, publicando
   inclinacao, intercepto e `R2`, para cada `(grade, W)`;
4. classifique cada `(grade, W)` pelo `m` medido no passo 1. **Somente `m = 4` e `m = 5` entram no
   teste de separacao** — o `objetivo` nomeia esses dois grupos e a previsao fechada so existe
   para eles (`E[U_(j)]` de `n` uniformes em `(-1,1)`, `h = (m-1)/4`: `-0,3000` para `m = 4`,
   `-1/3` para `m = 5`). `(grade, W)` com outro `m` (`G1` tem 6 instantes e pode produzir `m = 6`;
   grades no inicio/fim de `G3` podem produzir `m < 4`) sao publicados na tabela bruta mas **fora**
   do teste de separacao e fora do denominador do desvio mediano, porque a previsao fechada nao
   cobre esses `m` e incluir um valor sem previsao inflaria ou desinflaria a mediana por um numero
   que nao tem constante contra a qual desviar.

### CRITERIO DE MORTE — literal, ja fechado

`tarefa.md`: falha se os intervalos `[min,max]` das inclinacoes medidas dos `(grade,W)` com
`m = 4` e dos com `m = 5` **se sobrepuserem**, OU se a mediana de `|inclinacao_medida -
inclinacao_prevista|` sobre **todos** os `(grade,W)` com `m` em `{4,5}` passar de `0,02`. Os dois
testes sao avaliados e publicados; qualquer um dos dois disparando falha a tarefa. Publique
tambem: quantos `(grade,W)` entram em cada grupo (esperado: ate `3 * 25 = 75` com `m=4` e
`4 * 25 = 100` com `m=5`, menos os que degeneram para outro `m`), e a lista de `(grade,W)`
excluidos do teste com o `m` medido de cada um.

### GROUND TRUTH — antes de qualquer numero novo

**Nivel unico, mas ele carrega a tarefa inteira:** reproduza a tabela de `RES-T-124` sec. 11.2
(sete linhas, grade `S19`) byte a byte nos algarismos publicados — inclinacao medida, `R2`, e a
classificacao por `m`. `S19` e a 19a das `S1..S22` (`instantes = G3.slice(18, 23)`). Se qualquer
uma das sete inclinacoes ou dos sete `R2` divergir do publicado (`-0,3022/-0,2841/-0,3048/-0,3346/
-0,3224/-0,3402/-0,3262`, `R2 >= 0,999958` em todas), **nenhum resultado desta tarefa vale**:
pare, corrija o instrumento, e so entao meca as 25 grades. Publique a comparacao celula a celula,
nao um resumo.

### CONTROLES

Esta tarefa nao mede dependencia (nao ha shuffle/jitter/binning aplicavel — a mesma leitura que
`manifesto-montagem.md` de T-124 sec. 10 ja deu para as quatro estatisticas de `P25`, e
`m25` e uma delas). O controle aqui e estrutural: **C-zero por grade** — em `A = 0` o ruido e
nulo e `m25(W, A=0)` tem de ser exatamente `porW[w].s` nao perturbado quando `m(W) = 1`
observacao valida, ou o `quantil7` nao perturbado da serie quando `m(W) > 1`; publique isso para
pelo menos `S19` (ja tem numero publicado para comparar: `43,65/45,40/45,40/39,20/22,50/18,70/
13,70 h`) e para mais duas grades escolhidas antes de ver a inclinacao delas (a primeira e a
ultima da lista de 25, `G1` e `S22`, fixadas aqui para que a escolha nao seja post-hoc).

**Nao e "constante numerica" no sentido da secao 4 do papel** (variar faixa/posicao/resolucao/
escala de uma constante candidata): a constante `-0,3000`/`-1/3` ja foi **derivada** em
`RES-T-124` sec. 11.2 a partir de `E[U_(j)]`, nao ajustada por proximidade. O que esta tarefa faz
e testar se a derivacao **generaliza** para 24 grades novas — e o teste disso e o criterio de
morte acima, nao a bateria da secao 4.

### PARECERES ABERTOS/RESOLVIDOS CONTRA `RES-T-124` — declarar, nao resolver

`RC-T-124` (severidade `bloqueante`, **estado `resolvida`** — nao bloqueia) contra `RES-T-124`.
Nao ataca a sec. 11.2 diretamente: os dois achados que a fazem `bloqueante` sao sobre a atribuicao
do mergulho de `fneg2`/`Q1` (piso de deteccao do teste de extremo interior e a leitura de `f19`
sob a regra dos dois conjuntos), nao sobre a deriva de `m25`. A revisao **usa** a sec. 11.2 como
contexto ("N1 e a forma fechada de 11.2... atacam a deriva de `m25`, nao a ausencia de extremo em
`fneg2`... sao evidencia sobre outra quantidade") e roda o gate de tautologia do papel sec. 3
contra ela: confirma que a forma fechada **e** um polinomio de baixo grau na variavel de escala
com residuo quase nulo — o padrao que o gate reclama — mas nao vira achado porque a entrega ja
rotula a secao como POST-HOC e nao promove claim. **Esta tarefa foi criada pela mesma rodada que
escreveu `RC-T-124`** (a revisao nomeia `T-168` no fechamento, secao "Oportunidades"): e o proximo
passo que aquele parecer ja antecipava, nao um achado novo desta montagem.

### PORTAO DE PRECEDENCIA (papel, secao 0.2)

Rodado por `research/ferramentas/portao-precedencia.js buscar` nesta montagem, com os termos
`m25`, `quantil7`, `estatistica de ordem`, `forma fechada`, sobre quatro raizes:
`fontes-legadas/brain/REGISTRY.md`, `fontes-legadas/brain/.research/RETRACTIONS.md`,
`fontes-legadas/brain/.research/STATE.md`, `research/tarefas/T-124/outbox/resultado.md`.
**Controles positivos, os dois passaram:** `m25::RES-T-124`, `quantil7::RES-T-124`.

- **`RETRACTIONS.md`: zero hits** para estas consultas — nenhum claim retratado alcancado;
- **`STATE.md`: zero hits**;
- **`REGISTRY.md`: 2 hits, ambos falso positivo de tema.** As duas ocorrencias de "forma fechada"
  sao sobre `C-092`/`C-093`/`C-094` (auditoria P-012, densidade de binomiais squarefree e
  Kummer/Legendre) — frente de teoria dos numeros aditiva, sem relacao com a maquinaria de
  quantil desta linhagem de agenda. **Nenhum claim confirmado alcancado;**
- os `9` hits restantes caem todos em `RES-T-124`, a ancestralidade declarada.

**O denominador correto: "zero hits para estas consultas em `RETRACTIONS.md` e `STATE.md`"** —
nao "zero precedentes". Esta tarefa nao afirma novidade: ela testa se uma forma ja proposta como
POST-HOC (e explicitamente nao-promovida) generaliza, e o proprio criterio de morte autoriza que
ela nao generalize.

### NUNCA

- consultar fonte fora do bundle depois de congelado;
- promover claim mesmo que os 25/25 passem — quem julga merito e o `revisor-critico`;
- resolver, retirar ou contestar `RC-T-124`;
- escrever fora da `outbox/`;
- tratar `(grade,W)` com `m` fora de `{4,5}` como se tivesse previsao fechada.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| T-114:cadeia_congelada.csv | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | entrada unica de dado — cadeia de eventos congelada, 25 grades derivam dela |  |
| T-124:resultado.md | research/tarefas/T-124/outbox/resultado.md | 15fb9a05fb4a0ce4c267e24b8217471d285df3908732b786d7213129c3cc9cab | fonte da tabela sec. 11.2 (ground truth S19) e da previsao fechada -0,3000/-1/3 | bloqueada |
| T-124:medir-p25.js | research/tarefas/T-124/outbox/codigo/medir-p25.js | b646f2f14a5a80f5a4046e1f5a99107a0868cc341d37046aa209b0a8fe87f347 | instrumento fonte: quantil7, calcularQ, medirGrade, mulberry32, perturbar, amostraP25, quatro, GRADES (25 grades), GRADE_W, ESCADA, copiaveis verbatim | bloqueada |
| RC-T-124 | research/revisoes/RC-T-124-o-piso-de-deteccao-de-q1-e-fixado-pela-tendencia-e-nao-pelo-.md | 8fe35545916fba1e1245e6fb8e153ccc00bb743c664b4deeac3743cdc748b0f2 | parecer bloqueante-resolvida contra RES-T-124; roda o gate de tautologia contra a sec. 11.2 e nao a derruba; nomeia esta tarefa por escrito |  |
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
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
