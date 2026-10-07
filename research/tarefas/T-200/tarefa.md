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
criterio_de_morte: falha se, depois do conserto e numa raiz temporaria: `tarefas.js transition --status bloqueada --oportunidade OP-NNN` ou `--status cancelada --reason X` sem `--ator` ainda passar; ou o ator que abriu ou fechou em_revisao ainda obtiver ok em `--dry-run` para falhou ou cancelada a partir de em_revisao ou de em_conformidade; ou um revisor-integrador distinto do executor e dos juizes de merito perder em_conformidade -> falhou --por-criterio-de-morte; ou REGRA_CRITERIO_MORTE (ou qualquer texto de briefing ou papel tocado) ainda mandar o revisor-critico praticar falhou; ou um ator barrado por separacao perder a saida bloqueada (testes OP-081 e OP-714 vermelhos); ou NEXT mudar; ou `npm test` tiver fail que a corrida de controle no mesmo commit nao tem.
criado_em: 2026-09-25T01:45:49.185Z
atualizado_em: 2026-10-07T23:32:13.263Z
---

# T-200 — fechar as duas saidas sem ator e sem quorum de tarefas.js: bloqueada/cancelada fora de EXIGEM_ATOR e em_revisao->falhou por um juiz (OP-721, OP-639)

## Objetivo

Depois do conserto, numa raiz temporaria e contra o research/ferramentas/tarefas.js VIVO no momento da remontagem (o congelado em 2026-09-25, sha256 c5e9933e..., ja nao e o vivo: sha256sum em 2026-10-06 deu 0a58e4cc...; a copia d14b2a35... da outbox anterior nao se instala): (1) `transition --status bloqueada --oportunidade OP-NNN` e `--status cancelada --reason X` sem `--ator` sao recusados (OP-721); (2) o juiz de merito desta tarefa (quem abriu ou fechou o degrau em_revisao) recebe QUORUM_INSUFICIENTE em `falhou` e em `cancelada`, partindo de em_revisao ou de em_conformidade, pela mesma guarda que ja cobre concluida e devolvida, SEM mudar NEXT (OP-639; OP-783 item b); (3) falhou por criterio de morte passa a ser ato do revisor-integrador: o revisor-critico registra no parecer que o criterio disparou e fecha em_revisao -> em_conformidade, e o integrador, distinto, pratica em_conformidade -> falhou --por-criterio-de-morte; a constante REGRA_CRITERIO_MORTE de research/ferramentas/montar-contexto.js (linha 504 por grep em 2026-10-06), o comentario de NEXT.em_revisao.add("falhou") em tarefas.js e o teste OP-362 de research/testes/operacao.test.js, que pina aquele texto, sao reescritos para dizer isso (OP-783 item a; decisao do diretor agente-1, coerente com revisor-critico.md secao 8 e revisor-integrador.md, que ja dao falhou ao integrador); (4) o critico com parecer bloqueante conserva a saida bloqueada (testes OP-081 e OP-714) — sem que nenhum outro teste existente mude de estado.

## Instrucoes

Oportunidades de origem: research/oportunidades/OP-721-*.md e research/oportunidades/OP-639-*.md. Mesmo arquivo e mesma familia de defeito (transicao que fecha ou congela tarefa sem o ator que a separacao exige), por isso uma tarefa so. Entradas: research/ferramentas/tarefas.js (EXIGEM_ATOR, linha 814 por grep em 2026-09-24; bloco QUORUM_INSUFICIENTE, linha 932, que le `status === "concluida" || status === "devolvida"`), research/testes/operacao.test.js (testes OP-081 e OP-714, que protegem a saida `bloqueada` de ator barrado por separacao). Saidas: na outbox, a copia corrigida de tarefas.js e os testes novos, com a medicao antes/depois numa raiz temporaria. tarefas.js esta em ARQUIVOS_ANCORADOS de catraca-normativa.js: a instalacao passa pelo quorum de nivel 3. NAO fazer: nao mexer nas rotas de quorum de nivel 3 que sao objeto de T-196 (OP-701), viva; nao mudar NEXT (arestas do grafo); nao reescrever eventos historicos com `ator: null`. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). CRITERIO DE MORTE: ver campo. Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.
