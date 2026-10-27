---
id: T-272
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-272
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 5
criterio_de_morte: morre se, reproduzidas por script proprio, as medicoes nao sustentarem nenhuma das candidatas A-G (ganho medido nulo ou risco a AGENTS.md 2.5 em todas)
criado_em: 2026-10-27T00:06:51.171Z
atualizado_em: 2026-10-27T00:34:53.234Z
---

# T-272 — Medir o custo do fluxo nas 271 tarefas e propor simplificacoes com embasamento numerico regeneravel

## Objetivo

medir, por script versionado na outbox sobre research/tarefas/*/eventos e research/oportunidades, onde o fluxo gasta passos e onde ele falha (devolucoes por estado de origem e por classe de motivo; repasse de achados do critico pelo integrador; transicoes de montagem e reivindicacao; reivindicada->executando acima do TTL de 5 min e bloqueios por lease; quem fecha tarefa por criterio de morte; idade das OPs aceitas; OPs com corpo vazio; ocorrencias de HASH_MISMATCH/CRLF), e para cada simplificacao candidata (A-G abaixo) dizer se o numero a sustenta, qual o ganho medido, e qual condicao de AGENTS.md 2.5 ela poderia enfraquecer

## Instrucoes

Origem: pedido do dono em 2026-10-26 ('use a experiencia do projeto para simplificar o fluxo, faca um bom embasamento para cada mudanca'). Medicao preliminar do arquiteto (scripts no scratchpad, NAO regeneraveis; reproduzir por conta propria e corrigir se divergir): 271 tarefas, 3430 transicoes, mediana de 10 transicoes e 32,18 h por tarefa fechada; 103 devolucoes, 103 delas a partir de em_conformidade (0 do critico, porque em_revisao->devolvida nao existe em NEXT de tarefas.js); por classe de motivo (regex grosseira): ~50 'texto excede o medido/linguagem', ~24 hash/bundle, ~17 cabecalho/historico; em T-200+ 32 de 34 devolucoes citam RC-T-NNN ou 'achado' (integrador repassando achado menor do critico); 1437 de 3430 transicoes sao de montagem/reivindicacao; apos 2026-08-25 (montador aposentado) contexto_pronto e reivindicada pelo mesmo ator em 264 casos e por ator diferente em 39; reivindicada->executando: 294 casos, 56 acima de 5 min (TTL de CLAIM); bloqueios citando lease: T-098, T-104 (3x), T-159, T-262; falhou fechado por papeis variados (critico 1, integrador 5, rotulos legados 22); 222 OPs aceitas, todas com mais de 14 dias, mediana 56 dias; 9 OPs com secao Oportunidade vazia; 73 arquivos citando HASH_MISMATCH ou CRLF. Candidatas: (A) aresta em_revisao->devolvida para o critico devolver ajuste formal de achado proprio antes de em_conformidade; (B) contexto_pronto->executando direto quando o ator e o mesmo que montou, com a lease de execucao de 4 h no mesmo ato (reivindicada fica para ator diferente); (C) fixar no papel que tarefa com criterio de morte disparado e fechada pelo integrador com falhou --por-criterio-de-morte e que o critico para em em_conformidade; (D) tarefas.js create --origem OP-NNN move a OP aceita->em_tarefa no mesmo ato e recusa OP aberta (Z-100), e a fila de aceitas ganha prazo/triagem; (E) oportunidades.js criar recusa corpo vazio; (F) hash de saida do montar-contexto normalizado em LF (OP-936); (G) checklist de entrega no papel agente-cientifico com os itens que mais geraram devolucao (por construcao vs medido; pos-hoc marcado; juizo marcado; denominador e controle positivo em ausencia; identidades que fecham contas; citar sentinela/numero ja existente). Para cada uma: medir o ganho, apontar o risco (nenhuma pode enfraquecer as quatro condicoes de AGENTS.md 2.5 nem a separacao de atores; AGENTS.md e nivel 3 — nao propor mudanca nele), e dizer se o numero NAO sustenta (rejeitar e valido). Nao implementar nada: entrega e medicao + parecer por candidata. Script em outbox/codigo com comando e saida em outbox/tabelas.
