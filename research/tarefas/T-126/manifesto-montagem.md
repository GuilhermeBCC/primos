---
id: montagem:T-126:6f92762e-1dce-452e-b3fa-31891e0f00a9
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-31
atualizado_em: 2026-08-31
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-126
papel: agente-cientifico
tarefa_sha256: e987d1dab60184e3a419c0ca1102383abc81c18b757c60101371fcab65b9685d
tarefa_contrato_sha256: e36e22c64889d85b9a74b4df692e0ba3a88fcc4a2fe319f6162fd94576e0c583
outbox: [resultado.md, propostas.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-126

## Instrucoes

ORIGEM: ordem do dono em 2026-08-31 ("completar os dossies"), reescopada para piloto pelo
arquiteto. O escopo integral sao 70 dossies incompletos mais 10 claims sem dossie nenhum; esta
tarefa faz UM e mede.

POR QUE `C-074` E O PILOTO, e nao outro: a evidencia dele ja existe aqui e foi produzida em
casa. `T-095` (concluida, R2) contou `c_4(P_p)` por implementacao propria em 39 primos
`p <= 409` e RECUPEROU a forma fechada de `C-074` termo a termo — `[p^2 - 22p + 81 + 4a^2]/1536`,
residuo exatamente zero em 39/39. Isto e controle independente do que a celula legada declara
("Evans+1981 reproduzido, c5_frobenius_verify.js, 147 primos"). Nenhum outro claim tem, hoje,
verificacao propria tao recente e tao regeneravel.

O QUE FAZER:

1. LER o schema antes de escrever: `research/schemas/evidencia.schema.md`. As 7 secoes
obrigatorias sao `Enunciado-alvo`, `Escopo`, `Evidencias`, `Controles e ground truth`,
`Resultado esperado e obtido`, `Limitacoes` e `Proveniencia e reproducao`. O dossie atual tem
as duas ultimas mais `Estado legado` e `Evidencia registrada no legado`.

2. PRESERVAR o que ja esta la. A fase `preparada` e transcricao verbatim do legado e os tres
digests (`legado_claim_sha256`, `legado_evidencia_sha256`, `legado_registry_sha256`) sao o que
o shadow read confere. NAO reescreva o enunciado transcrito, NAO mexa nos digests, NAO apague
as secoes de estado legado. Completar e ACRESCENTAR.

3. PREENCHER as quatro secoes ausentes SO com o que existe em disco. Fontes disponiveis, por
caminho: `research/tarefas/T-095/outbox/` (resultado.md, dados-contagens.csv,
codigo-contagem.cpp, codigo-ajuste.js, saida-bruta.txt, como-regenerar.md) — e a evidencia
computacional propria; `fontes-legadas/brain/REGISTRY.md` linha de `C-074` — o que o legado
declara; `research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md` — o instantaneo verbatim que o
dossie ja pina. Se faltar coisa, o ramo (a) do criterio de morte diz o que fazer: declarar,
nao inventar.

4. FERRAMENTA DE BUSCA, se ajudar a achar artefato: existe indice RAG local,
`node research/ferramentas/rag-piloto.js buscar --papel <voce> --consulta "<pergunta>" --top 6`.
E busca, nao autoridade: o que ele devolve tem de ser conferido no arquivo antes de virar
evidencia.

5. HARNESS DE DESCOBERTA — use, e e passo obrigatorio desta tarefa.
`research/ferramentas/harness/motor.py`. Ele nao serve so para achar rota nova: serve para
CONFERIR descoberta. O modo e o do piloto de 2026-08-26 (`.rag/harness-piloto/caso.json`):
o `corpus` recebe o estado da arte como asercoes declaradas, `metodos` recebe cada passo com
`pre`, `efeitos` e `evidencia` em forma `citation:<arquivo>#L..-L..`, e `destino`/`criterio`
recebem O CLAIM. Rode com
`python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>`.

Para `C-074` o destino e a forma fechada, e o corpus e o estado da arte que o proprio claim
declara (Evans-Pulham-Sheehan 1981) mais a contagem propria de `T-095`. O que o veredito
significa, e aqui nao ha margem para arredondar:

- `plan_found` = existe cadeia de metodos declarados que fecha o claim. E o que a secao
  `Resultado esperado e obtido` do dossie passa a poder citar;
- `no_verified_path` com `frontier_exhausted` = **nenhuma rota DECLARADA fechou o destino**, e
  isso e **candidato a retratacao**, nao retratacao. O limite e do corpus que voce mesmo
  declarou: corpus pobre produz fronteira exaurida sem que o claim tenha nada de errado.

DUAS CAUTELAS QUE O PROPRIO PROJETO JA MEDIU, e que a entrega tem de respeitar por escrito
(`research/schemas/execucao.schema.md`, secao "Vocabularios fechados"):

- **`plan_found` sozinho engana.** A regra do motor e evidencia NAO-VAZIA, nao evidencia boa:
  no piloto uma corrida chegou ao destino por um unico passo marcado `conjectural:` e o motor
  aceitou. Declare `toca_conjectural` e diga quais passos sao;
- **`blocking_frontier` vazio nao e "achei o que falta".** O proponente e deterministico e so
  oferece passo que um metodo declarado sustenta, logo nunca propoe passo que falhe e
  **nunca gera obstaculo** — no piloto, duas corridas terminaram em `frontier_exhausted` com
  ZERO obstaculos. Nomear o que falta exigiria um proponente que TENTE, e o motor nao e isso.

Se der `no_verified_path` para `C-074` — um claim `CONFIRMED` com reproducao propria em 39
primos —, isso e ACHADO e vai na entrega com o `caso.json` junto, para outro ator repetir. Nao
retrate nada: retratar e ato de outro papel, e o veredito e relativo ao corpus declarado.

6. MEDIR E DECLARAR, que e o produto desta tarefa tanto quanto o dossie: quanto tempo levou,
quantas fontes precisou abrir, quais secoes foram baratas e quais foram caras, e o que dessa
experiencia se generaliza para os outros 69 e o que NAO se generaliza (`C-074` tem `T-095`
atras dele; a maioria nao tem).

7. CONFERIR ao fim: `node research/ferramentas/migrar.js compare-claim --claim C-074` tem de
continuar `ok: true`, e `node research/ferramentas/validar.js` tem de passar.

O QUE NAO FAZER: NAO mudar a fase de `C-074` para `migrada` — transferir autoridade e ato do
revisor-integrador sobre `research/migracao/propriedade.md`, que e superficie canonica, e alem
disso NAO EXISTE comando para essa transicao (`migrar.js` so tem prepare-claim,
prepare-retraction e compare-claim). MEDIR o que faltaria para a transicao e entregar isso
escrito e trabalho desta tarefa; executa-la nao e. Nao promover claim, nao classificar outros
dossies, nao escrever em `fontes-legadas/`, nao tocar nos outros 69.

CRITERIO DE ACEITACAO: a entrega mostra o dossie antes e depois secao a secao, declara a fonte
de cada afirmacao nova, traz a saida de `compare-claim` e de `validar.js`, e fecha com a medicao
de custo e a estimativa para os 69 — com o que a sustenta e o que a enfraquece.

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
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | 62510c74bd876880e770889dcc12b56c405181dd015a6488bc4879a27eb8d1a8 | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 1880b834c16dd5e5a304c9cbaae614aade0cf47beed9b0eed39a833f7873c739 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 7807e6bb5b685ad21e15f161679d00c48228cb5598b54258932da797b68849b1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e453065be7f816f1f63116059e76e1647b14c6aa81d86a4d69e77bd94c7d5309 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 8b564d421c1ead78eb340342f609972a63469145ce9a43ab6d5710a2dfc2e8c2 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 25ae4a8b17f1269a6b9c64e11bcb5f5b41e1b77f98ab3c0384642f83e0518103 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 3abc383ec02d8201157e52cc4290eb240873f9525a944e3b219d9f76eca8a1d7 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | b688137baad8a4b9521353845070149b6cc1137e5425b75cc25a58924a2f0e76 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | b05a40715a870ab759a85ba8079c4ab80660a45a37aa1b3c77be18a9c2002bd5 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-247-o-portao-de-precedencia-da-montagem-mede-simbolo-e-a-colisao.md | C-074 | titulo | OP-247 — o portao de precedencia da montagem mede SIMBOLO e a colisao medida em T-075 era  |
