---
id: T-182
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-182
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se a saida reexecutada nao reproduzir o excesso de divisibilidade da Fase 2 (1.40 e 0.60, cada um dentro de mais ou menos 0.02, para os mesmos q ate 199) ou se nenhum dos dois pares de K_crit da saida de 15/mai sair do programa; nos dois casos a saida de maio nao e saida deste programa, e o dossie de C-020 perde a unica evidencia que cita
criado_em: 2026-09-10T19:29:55.303Z
atualizado_em: 2026-09-24T00:00:29.669Z
---

# T-182 — reexecutar np_cm_transition.cpp de C-020 a partir do fonte recuperado do git e dizer qual das duas tabelas de K_crit…

## Objetivo

com o fonte recuperado de `git show 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` e trazido ao repositorio por rota declarada, compilar com a linha do proprio cabecalho, reexecutar e confrontar a saida com `resultados_np_cm_transition_2026-05-15.md`, dizendo se o programa produz K_crit 5/4 (Resultado-Chave) ou 4/3 (Fase 4, B = 10M) e por que a saida de maio traz os dois

## Instrucoes

Proposta pelo executor de T-175, confirmada por agente-2. Motivo declarado: T-175 rebaixou o dossie de C-020 para apoiado_parcialmente porque a unica evidencia e uma saida nunca reexecutada, com o fonte fora do repositorio desde o commit 329f324e (2026-08-26), e essa saida da dois pares de K_crit na mesma escala (research/tarefas/T-175/outbox/resultado.md, secao 5, anomalia 1; as tabelas sao identicas nas copias de brain/ e labs/, entao nao e defeito de copia). Sem reexecutar, ninguem separa definicao diferente de erro, e nenhuma rota sobe o rigor de C-020. Onde o fonte entra no repositorio (fontes-legadas/ tem protocolo proprio) e decisao de quem admitir. CRITERIO DE MORTE: a tarefa falha se a saida reexecutada nao reproduzir o excesso de divisibilidade da Fase 2 (1.40 e 0.60, cada um dentro de mais ou menos 0.02, para os mesmos q ate 199) ou se nenhum dos dois pares de K_crit da saida de 15/mai sair do programa; nos dois casos a saida de maio nao e saida deste programa, e o dossie de C-020 perde a unica evidencia que cita NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
