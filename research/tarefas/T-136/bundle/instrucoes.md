---
id: bundle:9fe930ed-7cd3-45e9-a703-4e9922a51645:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:9fe930ed-7cd3-45e9-a703-4e9922a51645
---

# Instrucoes

Proposta pelo executor de T-131, confirmada por agente-2. Motivo declarado: T-131 fechou o item 2 dos tres que a investigacao anterior mediu, e mediu de novo que este e o item que de fato prende: migrar as 70 entidades nao solta um byte de fontes-legadas. Enquanto isso nao for decidido, todo trabalho de migracao e feito sob a expectativa de um desfecho que a regra atual nao permite. E decisao de norma e por isso o papel_alvo e o dono. Tipo: registro. CRITERIO DE MORTE: se a decisao for que a pasta fica, a tarefa entrega isso escrito e encerra — resultado legitimo, e melhor que a expectativa tacita de que migrar um dia a dispensa; se a decisao mudar a regra, a tarefa falha se a mudanca deixar qualquer proveniencia sem conferencia, porque afrouxar o portao para excluir a pasta seria trocar integridade por espaco em disco. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

ACRESCIMO DA MONTAGEM (agente-3, 2026-09-11). Nada abaixo e conclusao; sao os passos que a
entrega tem de medir antes de escrever qualquer decisao.

AUTORIDADE. A proposta declarou que o destino da decisao e o dono. O executor NAO edita
`research/ferramentas/propriedade.js` nem `research/migracao/propriedade.md` (ambos fora da
outbox) e nao emite decisao estrategica em nome do dono: entrega a analise medida e UMA
recomendacao, e toda mudanca de regra sai como proposta em `propostas.md`, com criterio de
morte proprio.

ENTRADAS POR CAMINHO: `research/ferramentas/propriedade.js`; `research/migracao/propriedade.md`;
`research/migracao/propriedade.log.md`; `research/ferramentas/validar.js`;
`research/ferramentas/migrar.js`; `research/ferramentas/recertificar.js`;
`research/ferramentas/montar-contexto.js`; `research/testes/nucleo.test.js`;
`fontes-legadas/README.md`.

CRITERIOS DE ACEITACAO, todos de medicao:

1. Recontar no `propriedade.md` congelado: linhas de dados, linhas com `origem_legada`,
   origens distintas, e a quebra por fase (`legado`, `preparada`, `validada`, `migrada`). O
   `630` vem de `T-131` e o `547` de `OP-573`; confira os dois contra o arquivo congelado e,
   se divergirem, publique os dois numeros com a data de cada um. Declare o script que conta.
2. Ler `validateOwnership` e enumerar, por fase, cada conferencia que depende do arquivo
   vivo em `fontes-legadas/` e o que ela garante. Depois procurar, nas outras fontes do
   bundle (`migrar.js`, os dossies descritos em `RES-T-126`/`RES-T-128`, `recertificar.js`),
   se alguma OUTRA conferencia cobre a mesma garantia depois de `migrada`, e sobre qual
   objeto (arquivo inteiro, trecho extraido do `REGISTRY`, digest no front matter). O
   critério de morte depende exatamente disto: tente refutar a hipotese de que existe
   cobertura redundante, e publique o que achou e o que nao achou com o denominador.
3. Para cada uma das tres saidas do objetivo (coluna deixa de apontar para pasta viva; regra
   so ate `migrada`; pasta fica) e para qualquer quarta que as fontes sustentem, escrever:
   onde os bytes certificados passam a morar, que conferencia sobra, e quantas linhas ficam
   SEM conferencia. Aplicar o criterio de morte a cada uma, por escrito.
4. Se uma saida depender de fato que o bundle nao contem (por exemplo, se os bytes de cada
   origem existem num objeto do git), NAO afirme o fato: diga que ele e premissa nao medida
   nesta tarefa e proponha a medicao como tarefa em `propostas.md`. O limite do baseline
   (`propriedade.md`, secao sobre 14/jul/2026) e `OP-026` sao as fontes para o que o git
   pode ou nao provar.
5. `Exclusoes` registra duas afirmacoes de terceiros, em documentos de raiz que a ferramenta
   nao congela (`LEIA-ME-WORKTREE.md`, `FUNCIONAMENTO.md`), sobre o que o validador aceita
   numa linha `migrada` e sobre a procedencia gravada no cabecalho das linhagens. Nao as
   aceite nem as descarte: confira cada uma no codigo congelado (`propriedade.js`,
   `preparar-linhagem.js`) e publique o trecho que a sustenta ou a derruba.
6. Este nao e trabalho de novidade: o portao de precedencia do papel (0.2) nao se aplica, e
   por isso nao foi rodado na montagem.

## Equivalencias de caminhos legados

- `legacy/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/.research/STATE.md` -> `fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `legacy/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)
- `legacy/README.md` -> `fontes-legadas/README.md` (sha256 `5af4e32556847f0ac3e77d1eb0b30c207cfbf43ec5930e54d8ce17ce4b7269e5`)
- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
