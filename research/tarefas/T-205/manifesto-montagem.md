---
id: montagem:T-205:cd3c457d-1848-4a3b-846f-9d8083710f12
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-25
atualizado_em: 2026-09-25
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-205
papel: agente-cientifico
tarefa_sha256: 73ba767a0346be13fd447ad28d7361ecf7ac0c7073fe4bd12b5732f7375e7193
tarefa_contrato_sha256: 42a0eab4a6b4cf4b940b07fdba2aed22cd031d97549abc11d460a7fd5ccdca80
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-205

## Instrucoes

Oportunidades de origem: research/oportunidades/OP-772-*.md e research/oportunidades/OP-774-*.md. As duas sao precondicao da instalacao que T-199 (criada) faz; T-199 nao as cobre (lido o objetivo dela em 2026-09-24). Entradas: research/tarefas/T-186/outbox/codigo/propriedade-corrigido.js (o gate), research/ferramentas/preparar-linhagem.js (writeFileSync em 353, registrarPropriedade), research/ferramentas/recertificar.js (writeFileSync em 132), research/migracao/propriedade.md linha 712 (`grep -n "Hash legado"`, 2026-09-24). Saidas na outbox: (1) fixture por escritor, rodada contra o gate corrigido, com comando e saida; (2) texto novo da linha 712 e a entrada de propriedade.log.md correspondente, como proposta — a escrita no ledger e de quem instala T-199, no mesmo ato. NAO fazer: nao instalar o gate de T-186 (e T-199); nao escrever em research/migracao/propriedade.md nem nos escritores; nao mudar a obrigatoriedade das colunas. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

### Montagem (etapa 0, por agente-3, 2026-09-25)

Montado por `agente-3` sobre o commit `8f104def8ae58060d79ff626210f2ac5f4b17f5e` (`git log -1 --format=%H` no
instante da montagem). Classe `plataforma`: o objeto e codigo de escrita do ledger e uma linha de norma, nao
claim. Portao de precedencia (papel secao 0.2): **nao se aplica** — a tarefa nao afirma novidade cientifica.

#### 1. Objetivo (unico, da tarefa)

Medir, numa copia isolada do repositorio, se os dois escritores de `research/migracao/propriedade.md` fora de
`migrar.js` — `preparar-linhagem.js` (`registrarPropriedade`, linha 353 do congelado; caminho sem `--destino`
e caminho `aplicar`) e `recertificar.js` (linha 132 do congelado) — podem gravar linha que o
`validateOwnership` de `propriedade-corrigido.js` (T-186) recuse; e redigir, como proposta, o texto novo da
linha de `## Regras da tabela` (hoje linha 712: "`Hash legado` usa SHA-256 hexadecimal quando `Origem legada`
for informada") e a entrada correspondente de `propriedade.log.md`.

#### 2. Entradas (todas em `arquivos/`)

- `research/tarefas/T-186/outbox/codigo/propriedade-corrigido.js` — o gate (T-186 `concluida`: imutavel);
- `research/ferramentas/propriedade.js` — o gate vigente (controle);
- `research/ferramentas/preparar-linhagem.js`, `research/ferramentas/recertificar.js` — os objetos medidos;
- `research/migracao/propriedade.md` e `research/migracao/propriedade.log.md` — o ledger e seu historico
  (formato de entrada do log para a proposta);
- `OP-772`, `OP-774` — origem; `RES-T-186` e os pareceres `RC-T-186` e `RC-T-186-r2` — contexto do gate;
- `research/tarefas/T-199/tarefa.md` — a instalacao que esta tarefa precede (estado `criada` na montagem).

#### 3. Como medir (o instrumento)

Copia isolada do repositorio no subdiretorio proprio de scratchpad (`<scratchpad>/agente-3-T-205/`), no `HEAD`
do momento, conferindo que o `sha256` dos arquivos do bundle bate com a copia (divergencia declarada antes de
qualquer resultado). As duas ferramentas resolvem `PROJECT_ROOT` por `__dirname`, entao rodadas na copia so
escrevem na copia. Rodar a copia e usar o instrumento, nao ler fonte fora do bundle. Nunca rodar escritor nem
trocar arquivo no diretorio real do repositorio.

#### 4. Criterios de aceitacao (cada um com comando e saida na entrega)

1. **Escritor `preparar-linhagem.js`, caminho canonico (sem `--destino`).** Fixture minima na copia (uma
   origem legada existente, lista JSONL com `migrar: sim`), rodar, e passar o ledger resultante no
   `propriedade-corrigido.js` (CLI `node propriedade-corrigido.js <propriedade.md> <raiz>`). Publicar a linha
   gravada e o `ok`/`issues`.
2. **Escritor `preparar-linhagem.js aplicar`.** Mesmo, pelo caminho `--destino` + `aplicar`. Se o caminho
   `aplicar` nao passar por `registrarPropriedade`, dizer por qual funcao ele escreve.
3. **Escritor `recertificar.js`.** Fixture em que uma origem mude (na copia), rodar a recertificacao e passar
   o ledger no gate corrigido. Publicar a linha antes/depois e o `ok`/`issues`.
4. **Tentar refutar o "grava sempre as duas".** Para cada escritor, dizer por leitura do codigo congelado de
   onde vem cada coluna e montar ao menos uma fixture adversarial (por exemplo, entrada sem origem, origem
   vazia, digest ausente) — se a ferramenta a aceitar e gravar coluna vazia, a OP-774 sobrevive; se recusar
   antes de gravar, dizer com que mensagem. O zero ("nenhum caminho grava vazio") so vale com o denominador
   declarado (quais caminhos foram exercitados).
5. **Controle.** Ao menos uma linha sem `Hash legado` inserida a mao na copia tem de ser RECUSADA pelo gate
   corrigido (e aceita ou nao pelo vigente, publicar) — sem isso o gate nao foi exercitado.
6. **Proposta de norma.** Texto novo da linha 712 que nao admita linha sem `Origem legada` nem sem `Hash
   legado` (criterio de morte, ramo 2), e a entrada de `propriedade.log.md` no formato da tabela congelada,
   como **proposta** em `resultado.md` — nao escrever no ledger. Conferir que o texto novo nao contradiz as
   outras linhas de `## Regras da tabela` (por exemplo, a de `Hash legado` informativo em `legado`).
7. **Ramo 3 do criterio de morte.** No instante da entrega, `grep -n "quando .Origem legada. for informada"
   research/migracao/propriedade.md` e leitura fora do bundle; o executor registra a saida desse comando
   rodado na copia isolada (que reflete o `HEAD`), e declara que e a copia.
8. **Suite.** `npm test` e `npm run research:preflight` rodados na copia depois da medicao, com a saida.
9. Fechar com o que mediu, o que nao mediu, o limite do que afirma, e a pergunta de transferencia (papel
   secao 8).

#### 5. Criterio de morte (pre-registrado, copiado da tarefa)

Falha se a outbox nao trouxer, com comando e saida, a rodada de `preparar-linhagem.js` e de `recertificar.js`
sobre fixture contra o gate corrigido de T-186; ou se a redacao proposta para `## Regras da tabela` ainda
admitir linha sem `Origem legada` ou sem `Hash legado`; ou se, no instante da entrega, o `grep` acima nao achar
a linha.

#### 6. Oportunidades que a ordem trouxe

`OP-786` (subator null para pai fora do padrao de nome), `OP-784` (formula de c3 no lab sato-tate) e `OP-785`
(outbox de T-198): lidas pelo titulo na montagem, sem relacao com escritores do ledger; nao entram.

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

| artefato:research/tarefas/T-186/outbox/codigo/propriedade-corrigido.js | research/tarefas/T-186/outbox/codigo/propriedade-corrigido.js | 9459d71ed9632a566a36eb736f616c29c229667592b70301daf1cfecff787989 | O GATE: validateOwnership corrigido de T-186 (T-186 concluida: imutavel) |  |
| research.ferramentas.propriedade | research/ferramentas/propriedade.js | e57af4eb63c69eead3e4f57f0f1710fc093eaff2f9f73e6cc70313eb52ba2a29 | gate vigente (controle) |  |
| research.ferramentas.preparar-linhagem | research/ferramentas/preparar-linhagem.js | 9baca4444d105db8ad879c6684548fbccdc9844ae86fbef3d25ae1a04abbcd52 | OBJETO MEDIDO: escritor do ledger (registrarPropriedade, aplicar) |  |
| research.ferramentas.recertificar | research/ferramentas/recertificar.js | f7a987335032022cefb395194dc5c1ffc3c66c515bbace4d7a6ead79fad99339 | OBJETO MEDIDO: escritor do ledger (regrava hash_legado) |  |
| research.historico.migracao-propriedade | research/migracao/propriedade.log.md | 056aed601f64348a09ee2f90d45cc43c7bb2e932e531f9a10c0be626f7fd7506 | formato da entrada de historico a propor (criterio 6) |  |
| OP-772 | research/oportunidades/OP-772-t-199-instalar-o-gate-de-t-186-contradiz-a-regra-escrita-em-.md | 4d7e0b3f2d16c2af688c5c0e625636784e82f405d61670c25fdaa9e525505320 | ORIGEM: regra escrita x gate |  |
| OP-774 | research/oportunidades/OP-774-t-199-res-t-186-secao-5-e-a-exclusao-do-bundle-dizem-que-so-.md | bfe219d8e08f0086d43355b60fa3ac79121da167b3a5353b01c838b575f5d60b | ORIGEM: escritores fora de migrar.js |  |
| RES-T-186 | research/tarefas/T-186/outbox/resultado.md | 818cf85be4173b8a2344d4f2454de6dd4ab43a097b3498c50d53cc7bb1a8dfd3 | contexto do gate (T-186 concluida: imutavel) |  |
| RC-T-186 | research/revisoes/RC-T-186-regra-escrita-do-ledger-conflita-com-obrigatoriedade-propost.md | a37f1297b73f62be4b12a5511cab72930816d450aa291c5b711143af11900e01 | parecer que originou OP-772 (resolvida) |  |
| RC-T-186-r2 | research/revisoes/RC-T-186-r2-reentrega-explicita-conflito-normativo-e-preserva-medicao-do.md | 66df3a915b64d69c7c2d7122bd90f62f93f84ec27612343d156b9505c4ec850d | parecer de merito da reentrega de T-186 (aberta, menor) |  |
| T-199 | research/tarefas/T-199/tarefa.md | 60bbbae7247e1a1dd9ca7f80dd1f78c9aaf566d9142c3a4a09ea02bf276c2d3c | a instalacao que esta tarefa precede (criada) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/metadata.js | dependencia estatica (`require` relativo) de preparar-linhagem.js, 10400 bytes. Carregada na copia isolada (Instrucoes secao 3) quando o escritor roda; nao grava linha no ledger. Nao muda nenhuma conclusao |
| research/ferramentas/historico.js | dependencia estatica (`require` relativo) de preparar-linhagem.js e recertificar.js, 8352 bytes. Carregada na copia isolada (Instrucoes secao 3) quando o escritor roda; nao grava linha no ledger. Nao muda nenhuma conclusao |
| research/testes/operacao.test.js | 405525 bytes; contem os testes de `preparar-linhagem` (transcrever, idsUnicos, prepararUm, aplicar) e de `recertificar` (OP-412, Z-073). Roda pela suite na copia (criterio 8). **O que se perde:** ler a fixture de um teste que mude de estado — o executor reporta pelo nome e pela saida |
| research/ferramentas/migrar.js | o terceiro escritor do ledger, ja medido por T-186 (RES-T-186 secao 5, no bundle). Fora do objetivo desta tarefa, que cobre os dois escritores que T-186 nao mediu (OP-774) |
| research/tarefas/T-186/bundle/, research/tarefas/T-186/outbox/codigo/medir-t186.js, gerar-nucleo-corrigido.js, sonda-fixtures-nucleo.js, research/tarefas/T-186/outbox/tabelas/ | instrumentos e bundle de T-186; o gate e o resultado ja estao no bundle. Nao muda nenhuma conclusao |
| research/tarefas/T-199/bundle/, eventos/, outbox/ | T-199 esta `criada` e sem bundle proprio relevante; so o objetivo (tarefa.md) importa aqui. Nao muda nenhuma conclusao |
| research/governanca/protocolos/migracao-entidade.md | protocolo citado no cabecalho de `preparar-linhagem.js`; norma do fluxo de migracao, nao do formato da linha. O formato gravado esta no codigo congelado. Nao muda nenhuma conclusao |
| test/run.js, demais research/testes/*.js | runner e suite; rodam na copia (criterio 8), nao sao lidos. Nao muda nenhuma conclusao, salvo teste que mude de estado — reportado pelo nome |
| research/oportunidades/OP-786-*.md, OP-784-*.md, OP-785-*.md | trazidas pela ordem (papel_alvo / citacao de artefato); lidas pelo titulo na montagem, sem relacao com escritores do ledger (Instrucoes secao 6). Nao muda nenhuma conclusao |
| fontes-legadas/ (origens declaradas no ledger alem das do nucleo) | arquivos cujo `sha256` o gate confere; exercitados pela copia isolada, nao lidos. **O que se perde:** ler uma origem que reprove — nesse caso o executor reporta a issue integral |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
