---
id: T-203
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-203
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: falha se, depois do conserto, `build` com uma linha `## Arquivos` apontando para `test/run.js` ainda terminar com codigo 0 sem congelar o arquivo; ou se `build` congelar por hash um caminho em migracao sem linha em propriedade.md; ou se algum dos seis pedidos do script de ataque de OP-791 (`./research/notas/fantasma.md`, `Research/notas/fantasma.md`, `./fontes-legadas/x.md`, `Fontes-Legadas/x.md`, `.GIT/config`, `research/./notas/fantasma.md`) congelar arquivo com origem `repositorio` que resolva dentro de research/, de uma raiz legada ou de .git/; ou se o `build` atual, antes do conserto, ja recusar a linha de test/run.js (entao o que T-186 viu foi outra coisa e a tarefa mediu o defeito errado).
criado_em: 2026-09-25T01:45:49.369Z
atualizado_em: 2026-10-08T23:16:18.497Z
---

# T-203 — montar-contexto.js: caminho da raiz fora de research/ (AGENTS.md, package.json, test/) congelavel, e linha de Arquivos irresolvida falha o build (OP-609, OP-771)

## Objetivo

Depois do conserto, (1) `montar-contexto.js build` congela por hash um caminho nascido neste repositorio fora de research/ (AGENTS.md, package.json, test/run.js) declarado em `## Arquivos`; (2) quando uma linha de `## Arquivos` nao resolve, o build sai com codigo diferente de zero nomeando a linha, em vez de move-la em silencio para `Referencias nao resolvidas`; e (3) a porta `nascidoNoRepositorio` decide a raiz sobre o pedido normalizado (componente `.` rejeitado ou `path.posix.normalize`, e comparacao sem caixa ou pelo caminho resolvido), de modo que nenhum disfarce de grafia de research/, de raiz legada ou de .git/ congele com origem `repositorio` (OP-791, achado A1 de RC-T-203). A volta parte da copia ja entregue em T-203/outbox/codigo/montar-contexto.js (sha256 d13caca1...), nao do zero.

## Instrucoes

Oportunidades de origem: research/oportunidades/OP-609-*.md e research/oportunidades/OP-771-*.md. Mesmo arquivo e mesma decisao (o que fazer com caminho fora de research/ sem linha em propriedade.md), por isso uma tarefa so. Entradas: research/ferramentas/montar-contexto.js (bloco que empurra `entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/`, linha 358 por grep em 2026-09-24), research/migracao/propriedade.md, lib/legado.js, os bundles de T-186 e T-191 como casos reais (OP-766 mede que T-191 ficou sem package.json). Saidas: copia corrigida e testes na outbox, com um build antes/depois para cada caso. Declare a regra que separa 'nasceu neste repositorio' de 'em migracao sem linha'. NAO fazer: nao abrir a porta para caminho EM MIGRACAO sem linha em propriedade.md (e a guarda que OP-609 manda preservar); nao remontar bundle ja congelado de tarefa viva. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.
