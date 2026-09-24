---
id: montagem:T-188:c542e8de-3a89-4025-a2d6-0419f6746a54
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-24
atualizado_em: 2026-09-24
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-188
papel: agente-cientifico
tarefa_sha256: ad2d2329c3acb446c07d62fed28ad255a1f851c12893cb9187ac23ec1383d160
tarefa_contrato_sha256: 22c7e10bd368a7ef1220336b9b9f1759ceb06af56737f56c801786f0c35f84e6
outbox: [resultado.md, propostas.md, dossie/evidencia.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-188

## Instrucoes

Proposta pelo executor de T-137, confirmada por agente-2. Motivo declarado: T-137 leu o paragrafo (L189-L194 do dossie congelado) contra o resultado de T-181 e contra RC-T-126 achado 3, e ele afirma tres coisas que o disco nao sustenta mais: o comando aponta para arquivo removido, o PROVENIENCIA.md foi removido, e o caso.json transcrito ja nao rodava como estava em 04/set (log de RC-T-126, entrada 3). T-181 declarou T-137 intocada, e o objetivo de T-137 nao cobre esta secao CRITERIO DE MORTE: se o conserto apagar o registro de que a corrida de 2026-08-31 aconteceu (versao v001-9d1da09bef44, data e comando usado), falha, pela mesma razao do criterio de morte de T-137: remover apagaria o registro de que a corrida aconteceu NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

ACRESCIMO DA MONTAGEM (agente-3, 2026-09-24). Nada abaixo e conclusao; sao fatos medidos na
montagem, com o comando, e os passos que a entrega tem de medir antes de escrever o conserto.

AUTORIDADE. O executor NAO escreve em `research/evidencias/` nem em nenhum `.log.md`: entrega
em `outbox/dossie/evidencia.md` a versao integral proposta do dossie, e quem aplica e o
`revisor-integrador`. Nada aqui promove `C-074`: fase `preparada`, `rigor`, `estado_epistemico`
e `originalidade` nao mudam.

FATOS DA MONTAGEM (fora do bundle, portanto transcritos aqui com o comando):
(i) o dossie vivo congelado e o `78fbf07cc346...` (`sha256sum`, bytes brutos, 2026-09-24),
identico ao digest da entrada 8 do `evidencia.log.md` (T-137 integrada). Os numeros de linha do
objetivo (L189-L194) sao do dossie anterior `779bff69c036`; no congelado, `grep -n "Como
regenerar a corrida do harness"` da L204, e o paragrafo vai ate L209. Nao use numero de linha do
objetivo como endereco.
(ii) `ls research/ferramentas/harness` em 2026-09-24 sai com "No such file or directory". O
commit que removeu o diretorio e `535525b4f7e01339469171fcc537f8b6b975f627`, datado 2026-09-10
12:54:09 -0300 (`git show --stat --format='%H %ad' 535525b4 -- research/ferramentas/harness`:
10 arquivos, incluindo `motor.py`, `PROVENIENCIA.md` e `versoes/v001-9d1da09bef44/`, 9171
delecoes). O registro em prosa da remocao esta em `T-181/outbox/resultado.md` secao 3, no bundle.
(iii) `T-187` (irma, mesma proposta de T-137) esta viva: `executando` por `agente-1` em
2026-09-24, e entrega tambem uma versao INTEGRAL do mesmo dossie, editando `Resultado esperado e
obtido`. As duas nao se aplicam por copia uma depois da outra.

CRITERIOS DE ACEITACAO, todos de medicao:

1. Localizar no dossie congelado, por conteudo, o paragrafo `Como regenerar a corrida do
   harness` e publicar numero de linha e texto. Separar cada afirmacao dele e medir cada uma
   contra as fontes do bundle: (a) "`caso.json` e `controle.json` transcritos na entrega de
   T-126" contra `T-126/outbox/resultado.md` secao 2.1, `RC-T-126` achado 3 e a entrada 3 do log
   do parecer; (b) o comando `python .../motor.py <caso>.json --saida <pasta>`; (c) "motor
   versionado em ... versao v001-9d1da09bef44"; (d) `PROVENIENCIA.md`; (e) "saida gitignorada por
   ser regeneravel" contra `T-181` secao 3 (`.gitignore`). Para cada uma: vale hoje, valia em
   2026-08-31, ou nunca valeu. Nao assuma que a leitura de T-137 ainda descreve o texto.
2. Medir tambem, em QUALQUER secao, outras frases que apontem para caminho removido por `T-181`
   ou afirmem que a corrida do harness e regeneravel (por exemplo a linha do motor em `Controles
   e ground truth` e a citacao de `execucao.schema.md`). Publicar a receita (termos e
   ferramenta; use `busca-literal.js` com controle positivo, nao `grep -i -F`) e tentar refutar
   o zero lendo integralmente `Proveniencia e reproducao`. Essas frases NAO sao editadas: viram
   proposta em `propostas.md` com criterio de morte, ou justificativa escrita de por que nao.
3. Conserto, e so ele: reescrever o paragrafo para dizer que a corrida aconteceu, quando, com
   que versao do motor e com que comando, que ela deixou de ser regeneravel e por que, e onde a
   remocao esta registrada. Toda afirmacao nova tem de ter fonte no bundle ou num fato (i)-(iii)
   acima, citado como fato da montagem. Nao afirme que caso/controle estao transcritos de forma
   executavel se a medicao do item 1 disser o contrario.
4. Criterio de morte, medido e nao declarado: depois do conserto, o paragrafo contem a data
   `2026-08-31`, a versao `v001-9d1da09bef44` e o comando usado. Faltando qualquer um, a tarefa
   falha por criterio de morte.
5. Verificacao mecanica por script em `outbox/codigo/`, lendo somente o bundle: diff linha a
   linha congelado x proposto publicado em `resultado.md`; tudo fora do paragrafo identico byte
   a byte (front matter, bloco `^A-BRAIN-C-074`, todas as outras secoes e paragrafos), salvo
   `atualizado_em` se o executor decidir move-lo, declarado; `sha256` com LF do congelado e do
   proposto; checagem do item 4 no proposto. O script tem de discriminar: publique ao menos uma
   mutacao que ele reprova (por exemplo, o proposto sem a versao).
6. Para o integrador, em `resultado.md`: o `sha256` do dossie congelado como pre-condicao; o
   texto antigo e o novo do paragrafo, isolados, para que o conserto possa ser reaplicado por
   paragrafo se `T-187` for integrada antes (fato iii) — nesse caso a pre-condicao por copia
   falha e o integrador confere que o paragrafo antigo continua identico no vivo antes de
   trocar; e a linha proposta para `evidencia.log.md` (papel, origem `T-188`, `tipo_mudanca`,
   motivo), sem `digest_depois`.
7. Separacao, declarada: `agente-3`, que monta esta tarefa, aplicou `T-137` como
   `revisor-integrador` (log do dossie, entrada 8; evento de T-137 `em_conformidade ->
   concluida`) — o executor de T-137 propos esta tarefa — e julgou o merito de `T-181` (abriu e
   fechou `em_revisao`). Nao julgou `T-188`; o codigo aceitou a entrada em `montando_contexto`.
   O parecer de merito desta entrega tem de vir de terceiro.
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
| research.historico.evidencias-brain-c-074-evidencia | research/evidencias/brain/C-074/evidencia.log.md | ed25bd6cbcb8f94704467afabcdc4ea3328b22cf6fd0c80a00e71a16f7becede | historico do objeto: entrada 6 (T-126 escreveu a secao Proveniencia), entrada 8 (T-137 integrada em 2026-09-11, digest 78fbf07cc346) |  |
| artefato:research/tarefas/T-181/outbox/resultado.md | research/tarefas/T-181/outbox/resultado.md | 8b7bb2d87583489600cdeaae5019e8baab3a1217b8f7a72efdd8f084b96cf30c | remocao do motor, de PROVENIENCIA.md e da regra do .gitignore em 2026-09-10 (secao 3); lista o dossie de C-074 como excecao historica (secao 5) (T-181 concluida) |  |
| RES-T-126 | research/tarefas/T-126/outbox/resultado.md | 2f9740d638b74f79859d1855743d3703ee7dc8708f3759c28c0d41772970a980 | entrega que escreveu o paragrafo; secao 2.1 e a transcricao do caso.json que o paragrafo cita (T-126 cancelada) |  |
| RC-T-126 | research/revisoes/RC-T-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr.md | 82b9a33c684f0391b3682f8b0b476a2dd178a5a2f55b1238d25bc37fedf8a089 | achado 3 mede o paragrafo: caso.json transcrito nao roda, controle.json nao transcrito |  |
| research.historico.revisoes-rc-t-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr | research/revisoes/RC-T-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr.log.md | 4b0056cb2af1db9fbf5bfaba3ae31e249571e89fbd8b5b183ba4349614975a92 | entrada 3 (2026-09-04): caso.json transcrito ainda nao roda como esta; controle.json sem transcricao |  |
| artefato:research/tarefas/T-137/outbox/resultado.md | research/tarefas/T-137/outbox/resultado.md | f71e44fee18dfd7f59fe930a1441d77b769d840427d7c9afd31ea2c014ed8a6b | medicao que originou esta tarefa (tabela da linha L189-L194) e receita lexical ja usada sobre o dossie (T-137 concluida) |  |
| artefato:research/tarefas/T-137/outbox/propostas.md | research/tarefas/T-137/outbox/propostas.md | 182613180023b85cf37dff24d6a31722c3138126fda4970e14f2fe948c9ec499 | proposta que criou T-188 e a irma T-187; delimita o que e de cada uma (T-137 concluida) |  |
| OP-539 | research/oportunidades/OP-539-os-dois-casos-legitimos-do-harness-c074-caso-json-c081-caso-.md | 2357df102273f0f698bf2b6f862b93df9eae44a96d0f75874480b22b12304eaf | caso.json de C-074 fora do repositorio; encerrada por T-181 |  |
| research.historico.oportunidades-op-539-os-dois-casos-legitimos-do-harness-c074-caso-json-c081-caso- | research/oportunidades/OP-539-os-dois-casos-legitimos-do-harness-c074-caso-json-c081-caso-.log.md | fc070e871d1d3d35a2540a3b7406bbe8e587c3663e113a52f972d1262e81aa01 | motivo do encerramento por T-181 |  |
| research.schemas.execucao.v1 | research/schemas/execucao.schema.md | b9eb0107d2ab0f9e74273b804b1792cf78afb7275a342d499c45295efcec7723 | schema citado pelo dossie; arquivado por T-181, com o motivo |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/harness/ | ausente do disco (`ls research/ferramentas/harness` em 2026-09-24: "No such file or directory"); removido por T-181, commit 535525b4 (`git show --stat 535525b4 -- research/ferramentas/harness`: 10 arquivos, 9171 delecoes); o conserto e textual e nao reexecuta o motor |
| research/tarefas/T-187/ | tarefa irma, viva (executando por agente-1 em 2026-09-24, lease ate 2026-09-25T00:45Z), edita a secao Resultado esperado e obtido do mesmo dossie; fotografia mutavel, nao congelada; o conflito de aplicacao esta descrito nas Instrucoes |
| research/tarefas/T-095/outbox/ | o conserto nao toca numero algum nem o paragrafo da perna 2; RC-T-126 ja reconferiu esses numeros |
| research/tarefas/T-126/bundle/ | bundle de quem escreveu o dossie; o objeto e o dossie vivo e a entrega de T-126, ja incorporados |
| research/tarefas/T-138/ | introduziu a conferencia de numeros citada no log de RC-T-126; o fato relevante esta no log congelado e o motor foi removido |
| research/tarefas/T-134/ | cancelada por T-181; rodava motor.py contra outro nucleo, nao este dossie |
| research/revisoes/RC-T-134-os-dois-unicos-resultados-empiricos-da-entrega-nao-tem-caso-.md | mede caso.json ausente em T-134 (cancelada); para C-074 a mesma lacuna esta medida por RC-T-126 achado 3 e OP-539, incorporados |
| research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md | proveniencia da transcricao legada; o paragrafo da linhagem (L197 do dossie) nao e objeto do conserto |
| research/oportunidades/OP-527-a-tabela-de-exclusoes-da-prova-contexto-de-t-126-esta-vazia-.md | aceita, carrega achados 3 e 4 de RC-T-126 segundo o log do parecer, mas o objeto dela e a prova-contexto de T-126 e a pergunta 10 do revisor-critico, nao a redacao do dossie |
| research/oportunidades/OP-528-o-veredito-do-harness-e-invariante-a-verdade-do-efeito-decla.md | encerrada por T-181; objeto e a invariancia do veredito, ja consertada em Limitacoes por T-137 |
| research/oportunidades/OP-247-o-portao-de-precedencia-da-montagem-mede-simbolo-e-a-colisao.md | listada pelo cruzamento; portao de precedencia, nao a secao Proveniencia |
| research/oportunidades/OP-544-avaliar-uma-asercao-sem-publicar-poder-discriminante-recria-.md | listada pelo cruzamento; objeto e outro avaliador |
| research/oportunidades/OP-556-o-achado-2-de-rc-t-126-ficou-sem-oportunidade-propria-o-cont.md | listada pelo cruzamento; conserto do achado 2 ja aplicado em Controles (log entrada 7) |
| research/oportunidades/OP-585-a-linha-caso-feliz-c-074-citacoes-3-conferida-s-da-tabela-da.md | listada pelo cruzamento; linha de tabela de T-135, encerrada por T-181 |
| research/oportunidades/OP-675-c-074-enuncia-formula-de-c4-via-somas-de-jacobi-e-cita-c5-fr.md | listada pelo cruzamento; objeto e a citacao do script legado no enunciado, nao a Proveniencia |
| research/oportunidades/OP-761-registrarpiloto-de-t-174-anexa-linha-a-piloto-jsonl-em-todo-.md | chegou pela ordem por papel_alvo; objeto e piloto.jsonl de T-174, sem relacao com este dossie |
| research/oportunidades/OP-763-t-182-np-cm-transition-cpp-tem-um-segundo-defeito-alem-da-li.md | chegou pela ordem por papel_alvo; objeto e np_cm_transition.cpp de T-182, sem relacao com este dossie |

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
