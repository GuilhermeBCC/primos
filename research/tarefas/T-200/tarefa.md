---
id: T-200
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-200
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: falha se, depois do conserto e numa raiz temporaria, `tarefas.js transition --status bloqueada --oportunidade OP-NNN` ou `--status cancelada --reason X` sem `--ator` ainda passar; ou se `--dry-run --status falhou` pelo ator que abriu `em_revisao` ainda devolver ok; ou se um ator barrado por separacao perder a saida `bloqueada` (testes OP-081 e OP-714 de operacao.test.js vermelhos); ou se `npm test` tiver fail que a corrida de controle no mesmo commit nao tem.
criado_em: 2026-09-25T01:45:49.185Z
atualizado_em: 2026-09-25T02:10:35.829Z
---

# T-200 — fechar as duas saidas sem ator e sem quorum de tarefas.js: bloqueada/cancelada fora de EXIGEM_ATOR e em_revisao->falhou por um juiz (OP-721, OP-639)

## Objetivo

Depois do conserto, numa raiz temporaria, (1) `transition --status bloqueada --oportunidade OP-NNN` e `--status cancelada --reason X` sem `--ator` sao recusados, e (2) o ator que abriu `em_revisao` nao fecha a tarefa em `falhou` sozinho pela mesma guarda de quorum que ja cobre `concluida` e `devolvida` — sem que nenhum teste existente mude de estado.

## Instrucoes

Oportunidades de origem: research/oportunidades/OP-721-*.md e research/oportunidades/OP-639-*.md. Mesmo arquivo e mesma familia de defeito (transicao que fecha ou congela tarefa sem o ator que a separacao exige), por isso uma tarefa so. Entradas: research/ferramentas/tarefas.js (EXIGEM_ATOR, linha 814 por grep em 2026-09-24; bloco QUORUM_INSUFICIENTE, linha 932, que le `status === "concluida" || status === "devolvida"`), research/testes/operacao.test.js (testes OP-081 e OP-714, que protegem a saida `bloqueada` de ator barrado por separacao). Saidas: na outbox, a copia corrigida de tarefas.js e os testes novos, com a medicao antes/depois numa raiz temporaria. tarefas.js esta em ARQUIVOS_ANCORADOS de catraca-normativa.js: a instalacao passa pelo quorum de nivel 3. NAO fazer: nao mexer nas rotas de quorum de nivel 3 que sao objeto de T-196 (OP-701), viva; nao mudar NEXT (arestas do grafo); nao reescrever eventos historicos com `ator: null`. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). CRITERIO DE MORTE: ver campo. Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.
