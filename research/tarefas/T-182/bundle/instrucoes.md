---
id: bundle:2a9341bb-d86b-47d1-a411-9497a8255a0d:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:2a9341bb-d86b-47d1-a411-9497a8255a0d
---

# Instrucoes

Proposta pelo executor de T-175, confirmada por agente-2. Motivo declarado: T-175 rebaixou o dossie de C-020 para apoiado_parcialmente porque a unica evidencia e uma saida nunca reexecutada, com o fonte fora do repositorio desde o commit 329f324e (2026-08-26), e essa saida da dois pares de K_crit na mesma escala (research/tarefas/T-175/outbox/resultado.md, secao 5, anomalia 1; as tabelas sao identicas nas copias de brain/ e labs/, entao nao e defeito de copia). Sem reexecutar, ninguem separa definicao diferente de erro, e nenhuma rota sobe o rigor de C-020. Onde o fonte entra no repositorio (fontes-legadas/ tem protocolo proprio) e decisao de quem admitir. CRITERIO DE MORTE: a tarefa falha se a saida reexecutada nao reproduzir o excesso de divisibilidade da Fase 2 (1.40 e 0.60, cada um dentro de mais ou menos 0.02, para os mesmos q ate 199) ou se nenhum dos dois pares de K_crit da saida de 15/mai sair do programa; nos dois casos a saida de maio nao e saida deste programa, e o dossie de C-020 perde a unica evidencia que cita NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Nota da montagem (agente-3, etapa 0; nao altera objetivo nem criterio de morte pre-registrados acima): tres oportunidades abertas nomeiam esta tarefa e estao no bundle (OP-719, OP-720, OP-724, com os tres pareceres RC-T-175, -r2 e -r3 de onde saem). Elas dizem que o criterio de morte, como escrito, testa proveniencia da saida de 15/mai e nao a correcao do programa sobre y^2 = x^3 + 7. Portanto: (1) reporte o criterio de morte exatamente como pre-registrado, sem reescreve-lo; (2) reporte a parte, com o comando que a produziu, cada uma destas medicoes que o bundle permite, e diga o que ficou sem medir: a reexecucao do fonte como esta contra a saida de maio celula a celula; a leitura da linha 82 do fonte contra o que OP-724 afirma; a comparacao com a contagem exata de #E(F_p) que RC-T-175-r2 documenta; e K_crit em mais de uma escala de B se o fonte permitir trocar B por parametro. Tente refutar cada afirmacao dos pareceres em vez de concorda-las: elas sao de revisor, nao de fonte. Se a linha 82 for corrigida para uma medicao, a versao corrigida vai para a outbox como copia com outro nome; o fonte original nao se altera nem se escreve em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
