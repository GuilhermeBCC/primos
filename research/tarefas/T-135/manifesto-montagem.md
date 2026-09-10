---
id: montagem:T-135:c9fdad2c-fba5-4e09-a4d7-a654cd6fc5e0
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-09
atualizado_em: 2026-09-09
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-135
papel: agente-cientifico
tarefa_sha256: cd0d588822144a8a9c1f4287c30537b15ba92648ddc6c1d06cd4fc3141780aa6
tarefa_contrato_sha256: 12d86ac6379f1e788df5d29d77336f88a8113acb8378725ef1bebe3f8f212f3e
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-135

## Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31, sobre a proposta que `T-134` deixou na outbox.

O QUE JA ESTA MEDIDO, e nao precisa ser remedido:
- `motor.py` compara conjuntos de STRINGS (linhas 216-236: `pre <= afirmado`), o `criterio` da
  entrada vira `success_criteria` e o ultimo metodo tem esse mesmo texto como efeito. Fechar o
  destino e reencontrar a propria frase;
- trocar a forma fechada de `C-074` por uma inventada devolve `plan_found` identico em 3 passos
  — reproduzido duas vezes, por `agente-2` em `RC-T-126` e por mim em `T-134`;
- `motor.py` e codigo DESTE repositorio (o driver). O motor externo congelado vive em
  `research/ferramentas/harness/versoes/<id>/` e NAO se toca. O proprio cabecalho do `motor.py`
  declara essa separacao.

O QUE FAZER:

1. CONFERIR NA PORTA, antes de montar o problema: para cada `evidencia` de cada metodo no
formato `citation:<caminho>#L<a>-L<b>`, verificar que o arquivo existe a partir da raiz do
projeto, que `a >= 1`, que `a <= b`, e que `b` nao passa do numero de linhas do arquivo.
Citacao sem `#L..` confere so a existencia do arquivo. Referencia que nao comece com
`citation:` nao e citacao e passa (ex.: `claim:0`, que o proprio motor gera).

2. RECUSAR, e nao avisar. Citacao quebrada aborta a corrida com a lista do que quebrou e por
que — arquivo ausente, intervalo invertido, linha alem do fim. Avisar e continuar produziria o
`plan_found` que a tarefa existe para impedir.

3. REGISTRAR NA SAIDA quantas citacoes foram conferidas, para que o veredito CARREGUE o fato.
Um `plan_found` que nao diz que as citacoes foram conferidas nao vale mais que o de ontem.

4. DECLARAR O LIMITE, em comentario no codigo e na saida: **conferir existencia nao e conferir
que a linha sustenta o efeito.** O veredito continua invariante a verdade do que se declara, e
quem ler tem de saber disso. Esconder esse limite seria trocar um lastro falso por outro.

5. TESTE, em `research/testes/`: um caso feliz e os dois de recusa exigidos pelo ramo (c).

ENTRADAS POR CAMINHO: `research/ferramentas/harness/motor.py`;
`research/ferramentas/harness/PROVENIENCIA.md`; `research/schemas/execucao.schema.md`;
`research/tarefas/T-134/outbox/resultado.md`; `research/revisoes/RC-T-126-*.md`;
`.rag/harness-piloto/caso.json` como exemplo minimo de entrada.

O QUE NAO FAZER: nao tocar em `versoes/`; nao julgar sentido; nao mudar a semantica do veredito
do motor; nao reescrever o dossie de `C-074`, que e conserto de outra tarefa e de outro ator.

CRITERIO DE ACEITACAO: a entrega mostra o codigo, os dois casos de recusa rodados com a saida
real, o caso feliz declarando quantas citacoes conferiu, `npm test` e `validar.js`, e a
declaracao explicita do que a conferencia NAO garante.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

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

| research.ferramenta.harness.motor | research/ferramentas/harness/motor.py | 4041784f4030f400fc30dbbc0a5801d49d2e1bb2b8112e9684409256f204d95a | driver sob conserto: ENTRADA POR CAMINHO da tarefa |  |
| research.ferramenta.harness.proveniencia | research/ferramentas/harness/PROVENIENCIA.md | ff42d342f919a38689b716b74fc62bd3273386d34d3a2cbb68f00d1396c0bebb | separacao driver x motor congelado: ENTRADA POR CAMINHO da tarefa |  |
| research.schemas.execucao.v1 | research/schemas/execucao.schema.md | ddc591d02b120c2afb57241544555342403d2cefcbcfafce2eb47df6308e5524 | forma da entrada do harness: ENTRADA POR CAMINHO da tarefa |  |
| RES-T-134 | research/tarefas/T-134/outbox/resultado.md | 8d4915303c018d7373b0a145ffdc77268db5cac3bc1fc7cfcd1e8b10c837541c | medicao de origem do defeito: ENTRADA POR CAMINHO da tarefa | bloqueada |
| RC-T-126 | research/revisoes/RC-T-126-o-veredito-plan-found-do-harness-e-invariante-ao-conteudo-tr.md | 82b9a33c684f0391b3682f8b0b476a2dd178a5a2f55b1238d25bc37fedf8a089 | parecer que reproduziu a invariancia do veredito: ENTRADA POR CAMINHO da tarefa |  |
| RC-T-135 | research/revisoes/RC-T-135-o-numero-de-citacoes-conferidas-descreve-o-caso-json-nao-o-c.md | 3fcda78c76a8eee25f1dac6014e2adce8e1894dc17e664c5a3b82575dc3a499e | parecer de merito desta entrega; achados 2 e 3 originam OP-584 e OP-585 |  |
| OP-584 | research/oportunidades/OP-584-a-7-de-t-135-outbox-resultado-md-afirma-que-um-caso-com-cita.md | b96908d5292e96c7365ebdb2b043f83c60d73e209ceb338972d8933bc2ced8b6 | defeito 1 do reescopo (evento 000010) |  |
| OP-585 | research/oportunidades/OP-585-a-linha-caso-feliz-c-074-citacoes-3-conferida-s-da-tabela-da.md | 843cb7b68229dd07cd796c0bf98d0c2305d1abfc8381921e2f4b21c2cc744235 | defeito 2 do reescopo (evento 000010) |  |
| OP-539 | research/oportunidades/OP-539-os-dois-casos-legitimos-do-harness-c074-caso-json-c081-caso-.md | 4eb1de6a806dfbb341b476e9389cc5f6546d700256f8bc3bed0fd63507f22613 | decide se o caso de C-074 e regeneravel; aceita em 2026-09-01 |  |
| RES-T-135 | research/tarefas/T-135/outbox/resultado.md | 5ec570d27bfdf686aa2410b3e7f7a0af7889ac26d9285003a24b6bf351c2b011 | a entrega a consertar | montando_contexto |
| PROP-T-135 | research/tarefas/T-135/outbox/propostas.md | 459a1ee2bc01d9ccfb7cc9d7bb0b11d27de4bd5db3073e0a0643764d88fdecac | proposta 1 herdou a premissa falsa da 7 (OP-584) | montando_contexto |
| rag.harness-piloto.caso | .rag/harness-piloto/caso.json | dd33423690d4f6e31fe6cde3559720fdae02dff44a57b8399db71ef717477c5a | exemplo minimo de entrada: ENTRADA POR CAMINHO da tarefa |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/testes/operacao.test.js | 405.570 B (40,6% do teto de 1.000.000 B) contra 499.688 B de folga do plano: incorporar deixaria o bundle a ~5 KB do teto e a montagem falharia. A etapa 1 RODA o arquivo por `npm test`, nao o le como fonte. Medicao da etapa 0, registrada aqui e nao noutro lugar: o bloco de T-135 vai das linhas 2269 a 2333 e seu caso feliz usa UMA citacao (`citation:AGENTS.md#L1-L5`), nao tres — o que confirma OP-585 sem precisar do arquivo no bundle. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
