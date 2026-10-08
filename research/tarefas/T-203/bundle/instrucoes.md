---
id: bundle:41860a99-ab17-426b-8173-c321e432f41f:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:41860a99-ab17-426b-8173-c321e432f41f
---

# Instrucoes

Oportunidades de origem: research/oportunidades/OP-609-*.md e research/oportunidades/OP-771-*.md. Mesmo arquivo e mesma decisao (o que fazer com caminho fora de research/ sem linha em propriedade.md), por isso uma tarefa so. Entradas: research/ferramentas/montar-contexto.js (bloco que empurra `entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/`, linha 358 por grep em 2026-09-24), research/migracao/propriedade.md, lib/legado.js, os bundles de T-186 e T-191 como casos reais (OP-766 mede que T-191 ficou sem package.json). Saidas: copia corrigida e testes na outbox, com um build antes/depois para cada caso. Declare a regra que separa 'nasceu neste repositorio' de 'em migracao sem linha'. NAO fazer: nao abrir a porta para caminho EM MIGRACAO sem linha em propriedade.md (e a guarda que OP-609 manda preservar); nao remontar bundle ja congelado de tarefa viva. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Nota da montagem (remontagem por agente-5 em 2026-10-08, depois do reescopo do evento 000011): esta volta parte da copia entregue em `outbox/codigo/montar-contexto.js` (congelada abaixo com `origem_estado: montando_contexto`), nao do zero. O defeito a consertar esta em RC-T-203 (A1, bloqueante; A2, menor) e em OP-791; RC-T-203-r2 acrescenta `.GIT/config`. O script de ataque citado por OP-791 (`ataque.js`) e as sondas de RC-T-203 (`sonda.js`, `sonda2.js`) viveram em scratchpads dos revisores e NAO estao no repositorio: nao ha como congela-los. O executor reconstroi o ataque dentro da propria outbox a partir da descricao dos seis pedidos (tarefa.md, criterio de morte; OP-791; RC-T-203 tabela de A1), e a entrega declara que o script e reconstrucao, nao o original.

Quatro entradas continuam nao congelaveis pela ferramenta viva, e o motivo e o proprio defeito: `lib/legado.js`, `test/run.js`, `package.json` e `AGENTS.md` estao fora de `research/` e sem linha em `research/migracao/propriedade.md` (lendo `resolveSources` da versao viva: ramo 'entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/'). Vao para Exclusoes com esse motivo. Consequencias: (a) `test/run.js`, `package.json` e `npm test` sao EXECUTADOS, nunca lidos; (b) de `lib/legado.js` o executor precisa so do que `montar-contexto.js` importa, transcrito abaixo; (c) as medicoes antes/depois usam raiz sintetica em diretorio temporario da execucao (o harness `montarRaiz`/`build` de `outbox/codigo/montar-contexto-t203.test.js` ja faz isso). Se o conserto exigir ler outra parte de `lib/legado.js` ou de `package.json`, devolva com ponto-alvo (papel secao 9).

Transcricao de `lib/legado.js` (sha256 dos bytes brutos `718a8bad76137a5358206b6f46381819eb5de6fa1c547b88eac2458074277dbe`, 5193 bytes por `fs.statSync`, medido por `node <scratchpad>/t203/mesclar.js` em 2026-10-08; o mesmo sha256 que a montagem de 2026-09-25 transcreveu, logo o arquivo nao mudou): exporta `{ RAIZES, caminhoLegado, raizDuravel, raizLegada, relativoLegado }`; `const RAIZES = ["legacy", "obsidian", "fontes-legadas"];`; `raizLegada(projectRoot)` devolve a primeira de RAIZES que existe em disco, ou RAIZES[0]; `caminhoLegado(projectRoot, ...partes)` = `path.join(projectRoot, raizLegada(projectRoot), ...partes)`; `raizDuravel` devolve `fontes-legadas` quando `path.join(projectRoot, "fontes-legadas", ...partes)` existe, senao `raizLegada`; `relativoLegado` = `[raizDuravel(...), ...partes].join("/")`. `montar-contexto.js` importa somente `RAIZES` (como `RAIZES_LEGADAS`).

Fecho de dependencias: `montar-contexto.js` requer `./metadata.js`, `./papeis.js`, `./propriedade.js`, `./tarefas.js` e `../../lib/legado.js`. Os tres primeiros entram congelados. `tarefas.js` (107808 bytes por `fs.statSync`) fica em Exclusoes nesta volta: nao e objeto do conserto, e com ele o bundle encostaria no teto de 1.000.000 bytes ao lado das duas versoes de `montar-contexto.js`. Os testes existentes de montar-contexto moram em `research/testes/operacao.test.js` (418158 bytes por `fs.statSync`) e ficam de fora pelo teto; testes novos vao em arquivo proprio em `outbox/codigo/`, e `npm test` inteiro roda so como regressao.

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
