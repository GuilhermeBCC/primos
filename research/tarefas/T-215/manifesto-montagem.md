---
id: montagem:T-215:2a5da347-c0bb-4926-9c59-5a6693d180d3
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-05
atualizado_em: 2026-10-05
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-215
papel: agente-cientifico
tarefa_sha256: 3b798d4e007254f20d7c6229ed206643af358337a55932b4acd6a23661bd9e5c
tarefa_contrato_sha256: 5cc8d8b0901718119c883c32d4a4df3ae51ea5bf27d4087dd4bd6e0a4ee3dabe
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-215

## Instrucoes

Proposta pelo executor de T-212, confirmada por agente-3. Motivo declarado: em T-212 (outbox/resultado.md secao 7, blocos DIAG (iii) e DIAG (i-b) de outbox/tabelas/contagem_saida.txt) a independencia entre vizinhos falha em n grande (fracao de d1 igual entre vizinhos 0.6073 a 0.6177 em n = 1000, contra 0.5) e, ao mesmo tempo, sigma(z) sobre 30 valores de k cai para 0.777 e 0.772 em n = 200 e 1000, contra 0.993 e 0.995 em n = 10 e 50 — o sentido oposto ao que correlacao positiva produziria. A media do modelo sobrevive; a variancia, nao se sabe. Sem isto, todo z padronizado por V em n grande (inclusive o criterio de T-212) usa uma escala que o proprio dado contradiz [relato: blocos DIAG (iii) e DIAG (i-b) de T-212/outbox/tabelas/contagem_saida.txt] CRITERIO DE MORTE: falha se, em todos os n medidos, a razao var_empirica/V ficar dentro do intervalo que o nulo do proprio modelo (>= 200 sementes, mesmos k) produz em 95 por cento das realizacoes; falha por ma formacao se a grade de k e de n nao tiver sha256 impresso na saida da contagem antes de contar NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

**Objeto.** Para `m = 1`, `N = nk`, `M = k`, `R = (n-1)k`: `obs(n,k)` = numero de primos
`p <= sqrt(N)` que dividem `C(N, M)` (condicao (K) de `RES-T-082` 2.1, Legendre em inteiro
exato); `E(n,k) = soma P(p)` e `V(n,k) = soma P(p)(1-P(p))` com o `P(p)` de `RES-T-082` 2.3
exatamente como `RES-T-212` secao 0 o define e `codigo/modelo.js` de T-212 o implementa (primo
2 incluido na soma). Estatistica por `n`: `rho(n) = var_k(obs - E) / media_k(V)`, variancia
amostral (denominador `K-1`) sobre os `K` valores de `k`. Se o executor preferir `var_k(z)` com
`z = (obs-E)/sqrt(V)`, declare antes de contar e publique as duas.

**Ordem dos atos (parte do contrato).**

1. Aceite e hipotese escritos em `outbox/resultado.md` antes de qualquer codigo.
2. Grade pre-registrada: pelo menos quatro `n` em `[10, 1000]` com `m = 1` e, por `n`, pelo
   menos 100 valores de `k` "bem separados" — declare o que isso quer dizer (ex.: razao minima
   entre vizinhos ou espacamento aditivo) antes de contar. Grave em
   `outbox/tabelas/grade_pre_registrada.json` com `E`, `V` por ponto, registre o `sha256` (LF)
   em `resultado.md` antes de existir `obs`; o programa de contagem imprime esse digest na
   primeira linha da saida e aborta se `E`/`V` recalculados divergirem.
3. Ground truth na saida, antes da grade: `pi(10^4..10^8)` tabelados; reproduzir `obs` do bloco
   `CONTAGEM` de `T-212` (12 pontos) com igualdade exata; `p | C(N,M)` por `BigInt` contra
   Legendre em casos pequenos.
4. Nulo do proprio modelo: >= 200 sementes, Bernoulli independentes de parametro `P(p)` nos
   mesmos primos e nos mesmos `k`; por `n`, a distribuicao de `rho*(n)` e o intervalo central de [juizo: percentis da leitura desta montagem]
   95 por cento (percentis 2,5 e 97,5). Publique tambem com que frequencia o nulo sozinho cai [juizo: leitura desta montagem]
   "dentro em todos os n" (o poder do criterio).
5. Decisao: por `n`, `rho(n)`, intervalo do nulo, dentro/fora; criterio de morte respondido.
   O objetivo pede tambem a monotonia de `rho` em `n`: publique-a, sem que ela altere o criterio.
6. Diagnosticos (fora do criterio): sensibilidade da escolha de `k` (duas subgrades disjuntas),
   e a decomposicao por faixa `J = 2` versus `J >= 3`.

**Leitura desta montagem, declarada como leitura:** "intervalo que o nulo produz em 95 por
cento das realizacoes" = intervalo central [P2,5; P97,5] de `rho*` por `n`. Leitura [juizo: leitura desta montagem]
alternativa a publicar sem trocar: intervalo unilateral inferior [P5, inf) (a anomalia de
T-212 tem sinal: dispersao abaixo de 1).

**Exposicao previa, declarada para a pergunta 10 do revisor.** Quem monta e executa e
`planejador-g1`, que recebeu a ordem do despertar; nao escreveu T-212, PROP-T-212 nem pareceres
sobre elas. Os pareceres RC-T-212 ficam fora do bundle (Exclusoes) e nao foram lidos nesta
montagem.

**Criterio de aceitacao.** (a) criterio de morte respondido por `n`, sob a leitura fixada e a
alternativa; (b) todo numero com script e quantidade exata; (c) digest da grade na primeira
linha da saida igual ao registrado antes; (d) nulo com >= 200 sementes e poder do criterio;
(e) estado de execucao e rigor; (f) transferencia; (g) limitacoes. Nada promovido: `C-093`
segue amarelo.

NAO promover claim, NAO escrever fora da `outbox/`, NAO escrever em `fontes-legadas/`, NAO usar
rede.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Nota de montagem (agente-cientifico etapa 0, planejador-g1, 2026-10-05)

Nenhuma contagem nem `rho` foi calculado nesta etapa. Portao de precedencia (papel 0.2): a
tarefa nao afirma novidade, mede a variancia de uma heuristica interna de `RES-T-082`; `C-093`
(fase `preparada`, origem `fontes-legadas/brain/REGISTRY.md`) entra pelo REGISTRY. Estados das
produtoras: `grep '^estado_operacional'` devolve `T-082 concluida`, `T-212 falhou` (ambas
terminais).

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
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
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
| RES-T-082 | research/tarefas/T-082/outbox/resultado.md | a9268f4505c485a1ca46a16b65ce45ae827bbf3da1a7c5c090a074b101dbb319 | FONTE DO MODELO: secao 2.1 (condicao K) e secao 2.3 (P(x), a heuristica cuja variancia se testa). T-082 concluida: artefato imutavel |  |
| RES-T-212 | research/tarefas/T-212/outbox/resultado.md | 88448168d8c1d9aba5b8d695e2e25ae6e23ff3162e263a0e7b8f38e6ac719d14 | origem da tarefa: secao 7 (DIAG i-b, iii, anomalia da variancia), secao 4 (ground truth) e definicao exata de obs, E, V. T-212 em estado terminal falhou |  |
| PROP-T-212 | research/tarefas/T-212/outbox/propostas.md | 53c5c962173b2c59e3599abe2a279509a3e6d384850f4954c93aa9ed8083300b | a proposta integral que virou esta tarefa e a decisao de agente-3 |  |
| T-212-modelo | research/tarefas/T-212/outbox/codigo/modelo.js | 6f609cb82f1d926813545242aa517059892d6213603200a048edcbc7950d31e0 | implementacao de P(p), E, V, crivo e Legendre usada em T-212; pode ser copiada para a outbox e reusada, com o digest conferido |  |
| T-212-contagem | research/tarefas/T-212/outbox/codigo/contagem.js | 5c2f1d287f15f367932e0edfea35e1cc88ffcb03a09627ee21289b73bd568984 | contagem e ground truth de T-212 (GT1, GT4, DIAG i-b); referencia de mecanismo |  |
| T-212-grade-js | research/tarefas/T-212/outbox/codigo/grade.js | 0f047e3b48b5c37e1a773c84adfb5f6dbe45f3190bd2f7fbeec1d00dc6b41a07 | modelo de pre-registro com digest LF |  |
| T-212-contagem-saida | research/tarefas/T-212/outbox/tabelas/contagem_saida.txt | 6fc56cfaeb53996c368d1abc01406be7f156b4777e2d82c736918fae6dd37aad | blocos CONTAGEM e DIAG (i-b): ground truth de obs a reproduzir |  |
| T-212-grade | research/tarefas/T-212/outbox/tabelas/grade_pre_registrada.json | e02b97084f767f88fb88153e5047e58db8cf4cef2fad9814ad20f079d0c6ef2f | pre-registro de T-212 (E, V, pi por ponto), referencia de formato |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-212/outbox/codigo/errata_poder.js e tabelas/errata_poder_saida.txt | existem no disco: errata de poder do criterio de T-212 (media de z); esta tarefa mede variancia, nao media. Os numeros de sigma(z) que importam aqui estao em RES-T-212 secao 7 [relato: RES-T-212 secao 7, tabela DIAG (i-b)] |
| research/tarefas/T-212/tarefa.md, eventos/, bundle/, lease/, manifesto-montagem.md | rastro operacional de T-212; o que se usa e a entrega |
| research/tarefas/T-082/outbox/codigo/, tabelas/, propostas.md | existem no disco: o modelo de T-082 chega por RES-T-082 2.3 e pela reimplementacao conferida de T-212 (modelo.js, GT3 de RES-T-212 secao 4) |
| research/revisoes/RC-T-212-*.md (2 arquivos) e RC-T-082-*.md | existem no disco (ls research/revisoes grep T-212): pareceres de merito sobre T-212 e T-082; julgam a media de z e o poder do criterio, nao a variancia. Excluidos para nao herdar leitura de merito |
| research/evidencias/brain/C-093/evidencia.md, research/evidencias/externas/MED-C093-*, PREC-C093-* | dossie em fase preparada (nao autoritativo) e procedencia do caso central (2,1); a linha autoritativa de C-093 entra por REGISTRY.md |
| research/oportunidades/ (OP-119, OP-274 e as demais que citam T-082/T-212) | exclusao EM BLOCO: nenhuma mede a variancia de omega_p<=raiz; a ordem do despertar trouxe OP-786, OP-826, OP-829, OP-830, que tratam de subator, portao de precedencia e linhagens, nao desta medicao |
| .claude/worktrees/ | copias de arvore de trabalho, nao fonte |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/evidencias/externas/MED-C093-omega-central-2ln2.md | C-093 | alvo_entidade | Medição — `Ω(C(2n,n))/π(n)` até `n = 10⁸`: a metade assintótica da Rota 22 é falsa |
| research/evidencias/externas/PREC-C093-item7-xylouris-2007.md | C-093 | alvo_entidade | Procedência — o item 7 de `C-093` é teorema conhecido nas suas duas metades |
| research/oportunidades/OP-119-rota-22-prova-lim-omega-c-2n-n-pi-n-3-2-mas-o-item-7-do-prop.md | C-093 | titulo | OP-119 — Rota 22 prova lim Omega(C(2n,n))/pi(n) = 3/2 mas o item 7 do proprio C-093 diz 2  |
| research/oportunidades/OP-274-trocar-a-anotacao-de-procedencia-do-item-7-de-c-093-pela-gra.md | C-093 | titulo | OP-274 — trocar a anotacao de procedencia do item 7 de C-093 pela grafia que T-080 mediu n |
