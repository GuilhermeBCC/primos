---
id: OP-141
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-047
papel_alvo: montador-contexto
criado_em: 2026-08-16
atualizado_em: 2026-08-24
---

# OP-141 — montar-contexto.js nao congela nenhuma das 21 ferramentas de research/ferramentas/: o metadado delas vive em // research-meta, parseMarkdownFile devolve null, a fonte vira referencia nao resolvida e o build retorna OK assim mesmo

## Oportunidade

> **Conserto aplicado pelo arquiteto em 2026-08-18, e esta OP segue `aberta` de proposito.**
>
> `metadata.js` passou a ler o bloco `// research-meta` (`parseResearchMeta`, chamado por
> `parseMarkdown` quando nao ha front matter `---`). Verificado: `despertar.js`, `tarefas.js`,
> `retrospectiva.js` e `labs.js` agora devolvem `metadata.id`, e o parse de markdown segue
> intacto (`FLUXO.md` -> `research.governanca.fluxo.v1`). `montar-contexto.js` tambem passou a
> aceitar `legacy/` como raiz legada, quebrada hoje pelo rename `425706c` (`OP-170`).
> `T-057`, `T-047` e `T-048` saíram de `bloqueada` para `contexto_pendente`.
>
> **Veio do arquiteto e nao da esteira porque o impasse era circular:** a tarefa que
> consertaria o montador precisava do montador para congelar o proprio codigo-fonte. Nenhum
> papel do fluxo conseguia sair dele, e foi exatamente assim que as tres tarefas bloquearam.
>
> **O que sobra, e por isso nao esta encerrada:** (a) nenhuma montagem foi refeita ponta a
> ponta ainda — as tres voltaram para `contexto_pendente` e podem bloquear de novo por outro
> motivo; (b) ninguem **valida** os blocos `research-meta`: `validar.js` varre so `.md`, entao
> as 21 ferramentas carregam cabecalho que agora e lido mas nunca conferido; (c) o item 3 da
> medicao original (assimetria `.js` sob legado × sob `research/`) continua valendo como
> sintoma e merece o teste de regressao que esta OP nao escreveu. Encerrar e do planejador.

`montar-contexto.js` nao consegue congelar nenhuma ferramenta de `research/ferramentas/`.
O resolvedor de fonte tem tres rotas — dono em `propriedade.md`, `researchFrameworkSource`
e `entidadeLegada` — e as tres falham para esses arquivos: nenhum deles esta em
`propriedade.md`, `researchFrameworkSource` chama `parseMarkdownFile`, que so le
front matter delimitado por `---`, e `entidadeLegada` so aceita caminho sob `obsidian/`.

**O que foi medido** (comandos, nao leitura):

1. `node -e "parseMarkdownFile('research/ferramentas/retrospectiva.js').metadata"` devolve
   **`null`**. As 21 ferramentas carregam o metadado em comentario `// research-meta`:
   `for f in research/ferramentas/*.js; do head -c 4 "$f" | grep -q '^---'; done` acha
   **0 de 21** com front matter `---`.

2. `mountContext` sobre um `task-dir` de teste (copia de `T-047/tarefa.md` e do
   `manifesto-montagem.md` gerado por `plan`, mais UMA linha para
   `research/ferramentas/retrospectiva.js` com o sha256 correto,
   `a0f8f83fa3dd06c4c8d58d85b7b6356dc80095df283698317649d85e511e588f`) retornou:

   ```
   OK bytes 353909
   unresolved [{ "referencia": "research.ferramentas.retrospectiva",
                 "motivo": "entidade ausente do manifesto de propriedade e caminho fora de obsidian/" }]
   exclusions [{ "caminho": "research/ferramentas/retrospectiva.js",
                 "motivo": "propriedade nao resolvida" }]
   ```

   **O build nao falhou.** A fonte central some para `exclusions` e o bundle e publicado.

3. `find research/tarefas/*/bundle/arquivos -name "*.js"` acha **1** arquivo em 27 bundles,
   e ele esta sob `obsidian/`
   (`T-043/bundle/arquivos/obsidian/labs/curvas_elipticas_schoof/codigo/verify_r09_wall_shuffle.js`).
   `grep -l "research/ferramentas" research/tarefas/*/bundle/prova-contexto.md` acha **0**.

A assimetria e exata: `.js` sob `obsidian/` congela pela rota legada; `.js` sob
`research/ferramentas/` nao congela por rota nenhuma.

## Por que vale

Toda tarefa cujo **objeto** e uma ferramenta do fluxo fica sem bundle montavel. Duas ja
estao na fila: `T-047` (objeto: o achado `fila-parada` de `retrospectiva.js`) e `T-048`
(objeto: `labs.js encerrar nao exige segundo ator`). `T-047` bateu nisto — e por isso esta
oportunidade existe.

O modo de falha e pior que a recusa: **o build passa**. Um montador que nao confira
`prova-contexto.md` publica bundle sem a fonte que a tarefa manda medir, e o executor
recebe um mundo que parece completo. `montador-contexto.md` §5 manda bloquear diante de
referencia nao resolvida, mas a ferramenta nao para — quem cumpre a norma e o humano, nao
o portao.

Sem conserto, a classe inteira de defeitos de processo — hoje ao menos 8 oportunidades
abertas nomeiam um `.js` de `research/ferramentas/` — so pode ser investigada por quem le
o repositorio inteiro, que e exatamente o que o bundle existe para evitar.

## Custo estimado

Pequeno para a rota, medio para a decisao.

A rota mais estreita: `researchFrameworkSource` aceitar tambem o cabecalho
`// research-meta` — o formato ja existe, e `metadata.js` ja o escreve; falta um leitor.
Assim `--entities research.ferramentas.retrospectiva` resolveria com o `id` que o proprio
arquivo declara, sem tocar em `propriedade.md`.

A parte cara e decidir se ferramenta e **fonte** de bundle. Hoje `propriedade.md` e ledger
de migracao cientifica e nao descreve codigo do fluxo; registrar 21 ferramentas ali
misturaria dois acervos. A alternativa — uma terceira rota so para `research/ferramentas/`
— e mais barata mas cria caminho privilegiado que ninguem auditou.

Independente da rota escolhida, ha um conserto **separavel e barato**: fazer o build
**falhar** quando um arquivo declarado na tabela `Arquivos` nao resolve, em vez de
retornar OK com a fonte em `exclusions`. Isso e o §5 do papel virando portao.

## Critério de morte

Acrescentar `research/ferramentas/retrospectiva.js` a tabela `Arquivos` de um manifesto de
montagem e rodar `montar-contexto.js build`. Se o arquivo aparecer em
`bundle/arquivos/research/ferramentas/retrospectiva.js` e em `## Fontes incorporadas` de
`prova-contexto.md`, a tarefa derivada cumpriu. Se continuar em `## Exclusoes`, ou se o
build ainda retornar OK com a fonte ausente, falhou.

## Busca de duplicata

`grep -l "montar-contexto" research/oportunidades/*.md` devolve 17 oportunidades. Lidas as
17: `OP-025` decidiu a ausencia em `propriedade.md` **para o lado `obsidian/`** e criou
justamente a guarda que barra o lado `research/` — e esta oportunidade e o caso que a
guarda alcanca sem querer; `OP-098` trata de recusa por codificacao (UTF-16LE,
`INVALID_TEXT`), nao de resolucao de propriedade; `OP-095`/`OP-103`/`OP-104` tratam do teto
de bytes; `OP-046`/`OP-043` do truncamento de `instrucoes.md`; `OP-101`/`OP-113` da ordem
entre `plan`, `build` e a transicao. Nenhuma trata de fonte sob `research/` que nao seja
`.md`.

`grep -ril "research-meta" research/oportunidades/` nao acha nenhuma oportunidade sobre o
formato de cabecalho das ferramentas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. O parser de blocos `research-meta` foi implementado em `research/ferramentas/metadata.js`, permitindo resolver e congelar ferramentas de código. Artefato resolvente: commit `8787c09`; `T-057` concluiu sob o fluxo corrigido.**
