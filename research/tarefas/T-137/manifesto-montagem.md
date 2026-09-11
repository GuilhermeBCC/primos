---
id: montagem:T-137:afce1948-2516-4ac8-bbc7-c7aff804791c
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-11
atualizado_em: 2026-09-11
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-137
papel: agente-cientifico
tarefa_sha256: 207c3a64fba805ad3fa55cde030dcdc1be7d77df1c4ea56165772d855d9498ea
tarefa_contrato_sha256: 7ed951cdfc28d2f4dd4b9afa948e147548c73e0776eeacfb37788d090677ad78
outbox: [resultado.md, propostas.md, dossie/evidencia.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-137

## Instrucoes

Proposta pelo executor de T-134, confirmada por agente-3. Motivo declarado: e o unico item desta linha que esta escrito em superficie CANONICA e nao em outbox: um leitor futuro le em research/evidencias/brain/C-074/evidencia.md um controle que nao controla nada. Exige ator distinto do autor do dossie, que sou eu. Tipo: defeito, classe conclusao-alem-da-amostra. CRITERIO DE MORTE: se o conserto exigir remover o harness da secao, falha — o parecer e explicito em que basta ele deixar de ser lido como controle de merito; remover apagaria o registro de que a corrida aconteceu. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

ACRESCIMO DA MONTAGEM (agente-1, 2026-09-11). Nada abaixo e conclusao; sao os passos que a
entrega tem de medir antes de escrever o conserto.

AUTORIDADE. O executor NAO escreve em `research/evidencias/` nem em nenhum `.log.md`: entrega
em `outbox/dossie/evidencia.md` a versao integral proposta do dossie, e quem aplica e o
`revisor-integrador`. Nada aqui promove `C-074`: a fase continua `preparada`, e `rigor`,
`estado_epistemico` e `originalidade` nao mudam.

TRES FATOS POSTERIORES A CRIACAO DA TAREFA (31/ago), todos em fonte congelada:
(i) o dossie recebeu correcao em 2026-09-01 (`evidencia.log.md` entrada 7, `OP-556`) que
consertou o achado 2 de `RC-T-126`, mas nao o achado 1; (ii) `RC-T-126` foi resolvido em
2026-09-04 (`.log.md` do parecer, entrada 3), registrando que a corrida B deixou de reproduzir
no motor da epoca, que uma adulteracao de um digito ainda passava, e que a linha de
`Limitacoes` pedida pelo achado 1 continuava ausente; (iii) `T-181` removeu o motor e todo
`research/ferramentas/harness/` em 2026-09-10, e declarou `T-137` intocada porque o contrato
proibe apagar o harness do dossie.

CRITERIOS DE ACEITACAO, todos de medicao:

1. Medir o estado atual do dossie congelado: listar, em QUALQUER secao, cada frase que leia o
   veredito do harness, ou o par caso/controle, como conteudo ou controle de merito sobre
   `c4(P_p)`. Publicar numero de linha e texto, a receita lexical usada e a leitura integral
   das secoes `Controles e ground truth` e `Resultado esperado e obtido`, para tentar refutar o
   zero da busca fora dela. Nao assumir que a frase citada por `RC-T-126` ainda existe: o que a
   correcao de 01/set mudou e o que sobrou tem de ser medido.
2. Conserto, e so ele: dentro de `Controles e ground truth`, trocar a frase de conteudo medida
   em 1 por uma de estrutura, e acrescentar em `Limitacoes` UMA linha sobre a invariancia do
   veredito a verdade do efeito declarado. A redacao do parecer e sugestao nao vinculante
   (papel, 9.1). A linha tem de ser verdadeira contra os tres fatos acima: diga para qual versao
   do motor a invariancia foi medida, e confronte a frase "saida identica" com a entrada 3 do
   log de `RC-T-126` antes de escreve-la.
3. Criterio de morte, medido e nao declarado: a tabela da corrida (linhas caso e controle) e o
   paragrafo que a apresenta continuam na secao depois do conserto. Se o conserto exigir tira-los,
   a tarefa falha por criterio de morte.
4. Frases medidas em 1 que estejam FORA de `Controles e ground truth` (por exemplo
   `Resultado esperado e obtido`, achado 5 do parecer; a justificativa de `R3`, achado 6; e
   `Como regenerar a corrida do harness`, em `Proveniencia`, que depois de `T-181` aponta para
   motor removido) NAO sao editadas. Para cada uma, meca se esta presente e registre proposta em
   `propostas.md` com criterio de morte, ou diga por escrito por que nao.
5. Verificacao mecanica por script em `outbox/codigo/`, lendo somente o bundle: (a) diff linha a
   linha entre o dossie congelado e o proposto, publicado em `resultado.md`; (b) front matter
   identico byte a byte, salvo `atualizado_em` se o executor decidir move-lo, declarado; (c) o
   bloco de afirmacao `^A-BRAIN-C-074` e as secoes `Estado legado` e `Evidencia registrada no
   legado` identicos; (d) os tres `legado_*_sha256` identicos; (e) `sha256` com LF do congelado e
   do proposto.
6. Para o integrador, em `resultado.md`: o `sha256` do dossie congelado como pre-condicao de
   aplicacao (se o vivo divergir, o dossie mudou depois da montagem e nao se aplica), e a linha
   proposta para `evidencia.log.md` (papel, origem `T-137`, `tipo_mudanca`, motivo), sem
   `digest_depois`, que so existe depois de aplicar.
7. Separacao, declarada: `agente-1`, que monta esta tarefa, bloqueou `T-126` pelo rito em
   2026-08-31 e fechou `RC-T-126` como `revisor-critico` em 2026-09-04. Nao julgou `T-137`; o
   codigo aceitou a entrada em `montando_contexto`. O parecer de merito desta entrega tem de
   vir de terceiro.
8. Nao e trabalho de novidade: o portao de precedencia (papel, 0.2) nao se aplica e nao foi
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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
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
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| EVD-A-BRAIN-C-074 | research/evidencias/brain/C-074/evidencia.md | 779bff69c03666189b8ec462d04be4c48378dfe0383a1416a1bd66e9de3f32b9 | objeto do conserto: dossie da fase preparada, nao autoritativo; o enunciado autoritativo segue no REGISTRY do nucleo |  |
| research.historico.evidencias-brain-c-074-evidencia | research/evidencias/brain/C-074/evidencia.log.md | 255a18d5272a582a86adbb3fffd0f641e2df2e2c126c07920ba9af8da430726e | historico do objeto: entrada 7 registra a correcao de 01/set (achado 2) |  |
| RC-T-126 | research/revisoes/RC-T-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr.md | 82b9a33c684f0391b3682f8b0b476a2dd178a5a2f55b1238d25bc37fedf8a089 | parecer que mede o defeito e redige o menor conserto (achado 1) |  |
| research.historico.revisoes-rc-t-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr | research/revisoes/RC-T-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr.log.md | 4b0056cb2af1db9fbf5bfaba3ae31e249571e89fbd8b5b183ba4349614975a92 | resolucao do parecer em 04/set: o que reproduzia e o que nao reproduzia mais |  |
| OP-528 | research/oportunidades/OP-528-o-veredito-do-harness-e-invariante-a-verdade-do-efeito-decla.md | 82525d3c038bf8a858769122cd5f26c25a2ee6f11e3222eddc54f3dd8235594f | oportunidade do achado 1; Decisao nomeia T-137 como veiculo do conserto de fundo |  |
| research.historico.oportunidades-op-528-o-veredito-do-harness-e-invariante-a-verdade-do-efeito-decla | research/oportunidades/OP-528-o-veredito-do-harness-e-invariante-a-verdade-do-efeito-decla.log.md | 2cc52b171315973a664beb003dc40c1e1b73072891b379f4cf56930651f7c0e1 | encerramento por T-181 em 10/set |  |
| OP-556 | research/oportunidades/OP-556-o-achado-2-de-rc-t-126-ficou-sem-oportunidade-propria-o-cont.md | 30ce3cc50318eaddaf3bf677b715d49e4dc36b32503c8c85e202a623d41617b4 | conserto ja aplicado do achado 2; delimita o que NAO e deste conserto |  |
| RES-T-126 | research/tarefas/T-126/outbox/resultado.md | 2f9740d638b74f79859d1855743d3703ee7dc8708f3759c28c0d41772970a980 | entrega que escreveu a secao; origem da frase de conteudo (T-126 cancelada) |  |
| artefato:research/tarefas/T-181/outbox/resultado.md | research/tarefas/T-181/outbox/resultado.md | 8b7bb2d87583489600cdeaae5019e8baab3a1217b8f7a72efdd8f084b96cf30c | remocao do motor em 10/set e decisao de nao tocar T-137 (T-181 concluida) |  |
| research.schemas.execucao.v1 | research/schemas/execucao.schema.md | b9eb0107d2ab0f9e74273b804b1792cf78afb7275a342d499c45295efcec7723 | schema que o dossie cita pelos "dois limites"; arquivado por T-181 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/harness/ | ausente do disco desde T-181 (2026-09-10); o conserto e textual e nao reexecuta o motor; o mecanismo medido esta congelado em RC-T-126 achado 1 e na entrada 3 do log do parecer |
| research/tarefas/T-095/outbox/ | o conserto nao toca numero algum do dossie; RC-T-126 reconferiu os numeros contra estas linhas e o dossie ja cita as linhas (L383-L389) |
| research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md | proveniencia da transcricao; o conserto nao toca transcricao nem os tres digests legados, e o REGISTRY vivo esta no nucleo |
| research/tarefas/T-126/bundle/ | bundle de quem escreveu o dossie; o objeto do conserto e o dossie vivo, ja incorporado |
| research/tarefas/T-138/ | introduziu a camada de conferencia de numeros citada no log de RC-T-126; o fato relevante esta no log congelado, e o motor ja foi removido |
| research/revisoes/RC-T-134-os-dois-unicos-resultados-empiricos-da-entrega-nao-tem-caso-.md | parecer de T-134 (cancelada) sobre caso.json ausente; reprodutibilidade da corrida e questao de Proveniencia, fora do objetivo; o fato que importa (motor removido) vem por T-181 |
| research/oportunidades/OP-247-o-portao-de-precedencia-da-montagem-mede-simbolo-e-a-colisao.md | listada pelo cruzamento; objeto e o portao de precedencia por simbolo, nao a secao Controles |
| research/oportunidades/OP-585-a-linha-caso-feliz-c-074-citacoes-3-conferida-s-da-tabela-da.md | listada pelo cruzamento; objeto e uma linha de tabela de T-135, encerrada por T-181 |
| research/oportunidades/OP-675-c-074-enuncia-formula-de-c4-via-somas-de-jacobi-e-cita-c5-fr.md | listada pelo cruzamento; objeto e a citacao de c5_frobenius_verify no enunciado legado, nao a secao Controles |
| research/oportunidades/OP-544-avaliar-uma-asercao-sem-publicar-poder-discriminante-recria-.md | listada pelo cruzamento; mesma familia de defeito, objeto diferente (avaliador de PROP-LINGUAGEM-ASERCAO sobre o CSV de T-095, nao o harness) |
| research/oportunidades/OP-526-o-harness-carrega-a-citacao-pelo-caminho-e-nunca-abre-o-arqu.md | encerrada; o limite que ela registra ja esta nas Limitacoes do dossie ("o harness cita, nao confere") |
| research/oportunidades/OP-527-a-tabela-de-exclusoes-da-prova-contexto-de-t-126-esta-vazia-.md | objeto e a prova-contexto de T-126, nao o dossie |
| research/oportunidades/OP-536-conferir-existencia-da-citacao-nao-confere-sentido-e-esse-de.md | objeto e a conferencia de sentido de citacao em pareceres, geral; nao muda a redacao do conserto |
| research/oportunidades/OP-539-os-dois-casos-legitimos-do-harness-c074-caso-json-c081-caso-.md | encerrada por T-181; caso.json fora do repo e questao de Proveniencia, fora do objetivo |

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
