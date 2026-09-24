---
id: montagem:T-187:ad78d9a4-b9b3-4862-b24d-8d15560ac45c
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-23
atualizado_em: 2026-09-23
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-187
papel: agente-cientifico
tarefa_sha256: bf169ecc740db279156021cb40ef1688a52ce4314bd6e26794f4eeb1058a1295
tarefa_contrato_sha256: cc6c9266614c4761a9f5ca5b70b69e9a9a3b01b7b719a5ce35819b6ff9f75c5f
outbox: [resultado.md, propostas.md, dossie/evidencia.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-187

## Instrucoes

Proposta pelo executor de T-137, confirmada por agente-2. Motivo declarado: T-137 mediu as duas frases presentes no dossie congelado (sha256 bruto 779bff69c036...) e fora da secao que o objetivo dela autoriza editar. RC-T-126 as redigiu como achados menores com o menor conserto escrito, e fechar o parecer em 04/set nao as levou a rota nenhuma: a de L151-L153 e agora a unica frase do dossie que ainda le plan_found como resultado CRITERIO DE MORTE: se o conserto exigir mudar rigor, estado_epistemico ou originalidade no front matter, falha: reclassificar e ato do revisor-integrador pela barra de AGENTS.md 2.5, nao conserto de redacao NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

ACRESCIMO DA MONTAGEM (agente-1, 2026-09-23). Nada abaixo e conclusao; sao os passos que a
entrega tem de medir antes de escrever o conserto.

AUTORIDADE. O executor NAO escreve em `research/evidencias/` nem em nenhum `.log.md`: entrega
em `outbox/dossie/evidencia.md` a versao integral proposta do dossie, e quem aplica e o
`revisor-integrador`. Nada aqui promove `C-074`: a fase continua `preparada`, e `rigor`,
`estado_epistemico` e `originalidade` nao mudam.

FATO POSTERIOR A CRIACAO DA TAREFA (11/set 20:45Z), em fonte congelada: o dossie foi alterado
por `T-137` (entrada 8 do `evidencia.log.md`), e o objeto vivo congelado aqui nao e mais o
dossie `779bff69c036` que a tarefa cita; e o `78fbf07cc346`, identico byte a byte a
`T-137/outbox/dossie/evidencia.md`. Os numeros de linha do objetivo (L151-L153, L158-L159)
sao do dossie anterior e nao valem como endereco no atual.

CRITERIOS DE ACEITACAO, todos de medicao:

1. Localizar no dossie congelado, por conteudo e nao pelo numero de linha do objetivo, (a) a
   frase de `Resultado esperado e obtido` que lista o `plan_found` do harness como obtencao
   (`RC-T-126` achado 5) e (b) a frase que apoia `R3` nas duas pernas (achado 6). Publicar
   numero de linha e texto no dossie congelado, e dizer se cada uma ainda existe como o parecer
   a cita. Medir tambem, em QUALQUER secao, outras frases que leiam `plan_found` como
   obtencao ou que justifiquem `R3`, publicando a receita e tentando refutar o zero lendo
   integralmente `Resultado esperado e obtido` e `Limitacoes`.
2. Conserto, e so ele: (a) retirar de `Resultado esperado e obtido` a leitura de `plan_found`
   como obtencao; a redacao do parecer (mover para `Controles e ground truth`) e sugestao nao
   vinculante (papel 9.1) — se `Controles e ground truth` ja registra a corrida depois de
   `T-137`, meca isso e decida se mover duplica; (b) reescrever a frase de `R3` para dizer o que
   as pernas sao. Antes de escrever "referencia nao reexecutada" e "medicao propria R2",
   confira as duas contra as fontes do bundle: o `Rigor alcancado` declarado em
   `T-095/outbox/resultado.md`, e o que `OP-240`/`OP-675` registram sobre o script que a
   celula legada cita. Se a conferencia mostrar que a frase de `RC-T-126` seria falsa, nao
   publique a frase do parecer: escreva a verdadeira e declare a divergencia.
3. Criterio de morte, medido e nao declarado: front matter identico byte a byte ao congelado,
   salvo `atualizado_em` se o executor decidir move-lo, declarado. Se o conserto exigir mudar
   `rigor`, `estado_epistemico` ou `originalidade`, a tarefa falha por criterio de morte.
4. Fora do escopo, NAO editado: `Proveniencia e reproducao` (paragrafo do harness e objeto de
   `T-188`, viva: passou de `criada` a `contexto_pendente` por `agente-3` durante esta montagem, evento 000002), `Evidencias`, `Enunciado-alvo`, o bloco `^A-BRAIN-C-074`,
   `Estado legado`, `Evidencia registrada no legado`. Frase medida em 1 fora das duas secoes
   do objetivo vira proposta em `propostas.md` com criterio de morte, ou justificativa escrita.
5. Verificacao mecanica por script em `outbox/codigo/`, lendo somente o bundle: diff linha a
   linha congelado x proposto publicado em `resultado.md`; front matter, bloco de afirmacao,
   `Estado legado`, `Evidencia registrada no legado` e as secoes fora do escopo identicos;
   `sha256` com LF do congelado e do proposto. O script tem de discriminar: publique ao menos
   uma mutacao que ele reprova.
6. Para o integrador, em `resultado.md`: o `sha256` do dossie congelado como pre-condicao de
   aplicacao (se o vivo divergir — por exemplo, porque `T-188` foi integrada antes — o dossie
   mudou depois da montagem e o conserto nao se aplica por copia), e a linha proposta para
   `evidencia.log.md` (papel, origem `T-187`, `tipo_mudanca`, motivo), sem `digest_depois`.
7. Separacao, declarada: `agente-1`, que monta e executa esta tarefa, executou `T-137` (cujo
   executor propos esta tarefa), bloqueou `T-126` pelo rito em 2026-08-31 e fechou `RC-T-126`
   como `revisor-critico` em 2026-09-04 — os achados 5 e 6 consertados aqui sao desse parecer.
   Nao julgou `T-187`; o codigo aceitou a entrada em `montando_contexto`. O parecer de merito
   desta entrega tem de vir de terceiro.
8. Nao e trabalho de novidade: o portao de precedencia (papel, secao "Portao de precedencia") nao se aplica e nao foi
   rodado.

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
| EVD-A-BRAIN-C-074 | research/evidencias/brain/C-074/evidencia.md | 78fbf07cc346f35ad98f4767844d0908324bc31d65f5444c8bf4d821fe55baaa | objeto do conserto: dossie da fase preparada, nao autoritativo; o enunciado autoritativo segue no REGISTRY do nucleo |  |
| research.historico.evidencias-brain-c-074-evidencia | research/evidencias/brain/C-074/evidencia.log.md | ed25bd6cbcb8f94704467afabcdc4ea3328b22cf6fd0c80a00e71a16f7becede | historico do objeto: entrada 8 registra a integracao de T-137 em 11/set |  |
| RC-T-126 | research/revisoes/RC-T-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr.md | 82b9a33c684f0391b3682f8b0b476a2dd178a5a2f55b1238d25bc37fedf8a089 | parecer cujos achados 5 e 6 sao o objeto; redige o menor conserto de cada um |  |
| research.historico.revisoes-rc-t-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr | research/revisoes/RC-T-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr.log.md | 4b0056cb2af1db9fbf5bfaba3ae31e249571e89fbd8b5b183ba4349614975a92 | resolucao do parecer em 04/set |  |
| RC-T-137 | research/revisoes/RC-T-137-o-conserto-de-controles-sustenta-se-e-o-criterio-de-morte-na.md | 9fe34a879e736b4cab4377ee7bd485e9cdad7633e1332081fc876f0bc5559ad9 | parecer aberto (menor) sobre T-137 que aceitou esta tarefa e mede a contradicao interna do dossie ate T-187 e T-188 |  |
| RES-T-137 | research/tarefas/T-137/outbox/resultado.md | f71e44fee18dfd7f59fe930a1441d77b769d840427d7c9afd31ea2c014ed8a6b | medicao das frases fora do escopo de T-137 (origem das linhas citadas no objetivo); T-137 concluida |  |
| PROP-T-137 | research/tarefas/T-137/outbox/propostas.md | 182613180023b85cf37dff24d6a31722c3138126fda4970e14f2fe948c9ec499 | proposta que originou esta tarefa e a vizinha T-188; T-137 concluida |  |
| RES-T-095 | research/tarefas/T-095/outbox/resultado.md | b09f55723f1b52bd499448654a01fa096ecce083ee85fe69446553426285f6cf | perna (2): rigor alcancado declarado pela propria entrega; T-095 concluida |  |
| OP-240 | research/oportunidades/OP-240-duas-fontes-legadas-enunciam-c4-p-p-e-discordam-a-do-preprin.md | 992b018cf35b9e35b611dac29e27697aa4864e039ae6e7ea117031c80ecf2cda | perna (1): o que se sabe da fonte legada citada pela celula Evidencia |  |
| OP-675 | research/oportunidades/OP-675-c-074-enuncia-formula-de-c4-via-somas-de-jacobi-e-cita-c5-fr.md | b595ed5a2208a06e4e8b76310d897a52807855d931f4a0e29831c949640c1a52 | perna (1): c5_frobenius_verify.js citado para c4; encerrada como duplicata de OP-240 |  |
| T-188 | research/tarefas/T-188/tarefa.md | eadf3d1e8e9a5693c986f5ffa99d6c3654231b4593f05594864506bb40b8eb5e | tarefa vizinha que edita o mesmo dossie (Proveniencia); delimita o que nao e deste conserto |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-137/outbox/dossie/evidencia.md | identico byte a byte ao dossie vivo incorporado (sha256 78fbf07cc346... nos dois, medido por sha256sum na montagem) |
| research/tarefas/T-137/outbox/codigo/ | script de verificacao de T-137; o executor escreve o proprio, e a receita esta descrita em RES-T-137 |
| research/tarefas/T-137/bundle/ | bundle de T-137; as fontes relevantes a este conserto foram reincorporadas aqui nas versoes vivas |
| research/tarefas/T-095/outbox/ (exceto resultado.md) | o conserto nao toca numero algum do dossie; so o rigor declarado em resultado.md importa |
| research/tarefas/T-126/ | T-126 cancelada; a secao Resultado esperado e obtido que ela escreveu esta no dossie vivo incorporado |
| research/tarefas/T-181/outbox/resultado.md | remocao do motor em 10/set: ja registrada nas Limitacoes do dossie vivo; relevante a T-188, nao a este conserto |
| research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md | proveniencia da transcricao; o conserto nao toca transcricao nem os tres digests legados |
| research/oportunidades/OP-240-duas-fontes-legadas-enunciam-c4-p-p-e-discordam-a-do-preprin.log.md | historico da OP; o corpo incorporado basta |
| research/oportunidades/OP-246-formula-c5-frobenius-md-169-publica-uma-grafia-de-c4-p-p-que.md | mesma familia de OP-240 (grafia de c4 no legado); objeto e o legado, nao a redacao de R3 |
| research/oportunidades/OP-352-a-grafia-de-c-4-em-formula-c5-frobenius-md-linha-169-reprova.md | idem OP-246 |
| research/revisoes/RC-T-134-os-dois-unicos-resultados-empiricos-da-entrega-nao-tem-caso-.md | reprodutibilidade da corrida do harness: questao de Proveniencia (T-188), fora do objetivo |
| research/revisoes/RC-T-135-o-numero-de-citacoes-conferidas-descreve-o-caso-json-nao-o-c.md | objeto e tabela de T-135 sobre caso.json, nao o dossie |
| research/revisoes/RC-T-053-*, RC-T-074-*, RC-T-075-*, RC-T-128-*, RC-T-129-*, RC-T-138-*, RC-T-139-*, RC-T-173-*, RC-PROP-LINGUAGEM-ASERCAO-* | citam C-074 no corpo (grep -l C-074 na montagem); nenhum trata da secao Resultado esperado e obtido nem da justificativa de R3 pelo titulo |
| research/oportunidades/OP-247-*, OP-525-*, OP-526-*, OP-527-*, OP-528-*, OP-535-*, OP-536-*, OP-539-*, OP-544-*, OP-556-*, OP-557-*, OP-585-*, OP-588-*, OP-674-*, OP-706-*, OP-707-*, OP-709-* | citam C-074 (grep -l C-074 na montagem); objetos sao harness, portao de precedencia, validar.js ou migrar.js, nao as duas frases deste conserto |
| research/oportunidades/OP-761-*, OP-763-* | chegaram na ordem por papel_alvo agente-cientifico; lidas pelo titulo: piloto.jsonl de T-174 e np_cm_transition.cpp de T-182, sem relacao com C-074 |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-247-o-portao-de-precedencia-da-montagem-mede-simbolo-e-a-colisao.md | C-074 | titulo | OP-247 — o portao de precedencia da montagem mede SIMBOLO e a colisao medida em T-075 era  |
| research/oportunidades/OP-528-o-veredito-do-harness-e-invariante-a-verdade-do-efeito-decla.md | C-074 | titulo | OP-528 — o veredito do harness e invariante a verdade do efeito declarado: substituindo a  |
| research/oportunidades/OP-544-avaliar-uma-asercao-sem-publicar-poder-discriminante-recria-.md | C-074 | titulo | OP-544 — avaliar uma asercao sem publicar poder discriminante recria o defeito de RC-T-126 |
| research/oportunidades/OP-556-o-achado-2-de-rc-t-126-ficou-sem-oportunidade-propria-o-cont.md | C-074 | titulo | OP-556 — o achado 2 de RC-T-126 ficou sem oportunidade propria: o controle do harness de T |
| research/oportunidades/OP-585-a-linha-caso-feliz-c-074-citacoes-3-conferida-s-da-tabela-da.md | C-074 | titulo | OP-585 — a linha 'caso feliz (C-074) citacoes 3 conferida(s)' da tabela da §2 de T-135 nao |
| research/oportunidades/OP-675-c-074-enuncia-formula-de-c4-via-somas-de-jacobi-e-cita-c5-fr.md | C-074 | titulo | OP-675 — C-074 enuncia formula de c4 via somas de Jacobi e cita c5_frobenius_verify.js, cu |
| research/revisoes/RC-T-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr.md | C-074 | titulo | RC-T-126 — o veredito plan_found do harness e invariante ao conteudo: trocando a forma fec |
| research/revisoes/RC-T-134-os-dois-unicos-resultados-empiricos-da-entrega-nao-tem-caso-.md | C-074 | titulo | RC-T-134 — os dois unicos resultados empiricos da entrega nao tem caso.json em lugar nenhu |
