---
id: PROP-T-255
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
decidido_por: critico-T255-s1
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: Potencia de theta_lin com deriva injetada no nulo FIX
- decidido_por: critico-T255-s1
- objetivo: medir, no nulo FIX de T-255 com deriva linear injetada de tamanho mu_inj (0,0005 a 0,13 por primo, grade pre-registrada incluindo o mu(original) de T-245), a distribuicao de theta_lin e a fracao de replicas em que |theta_lin(com deriva) - theta_lin(sem deriva, mesma semente)| supera o p95 de D de T-255 a 10^7 e 10^8.
- morte: falha se, para mu_inj igual ao mu(original) de T-245, a fracao for acima de 5 por cento em alguma escala (theta discrimina a deriva) ou se, em todas as mu_inj da grade, a fracao ficar dentro de 3 pontos percentuais da fracao sem deriva (theta e cego a deriva linear por construcao; "nao discrimina" passa de ausencia de evidencia a propriedade medida).
- classe: pesquisa
- papel: agente-cientifico
- porque: T-255 mede so a dispersao de theta sob nulo e compara com um unico delta (uma realizacao de orig e v2, 4 casas); delta <= p95D e ausencia de evidencia de discriminacao, nao medida de potencia. theta_lin subtrai mu*pi, entao a deriva linear deve ser quase invisivel a ele; isto e leitura do metodo, nao medida (cf. resultado.md de T-255 secao 8).

### oportunidade: theta_lin satura na borda superior da grade de alpha no nulo FIX
- decidido_por: critico-T255-s1
- tipo: pesquisa
- porque: stats-t255.js/awk sobre out_nulo_7.txt e out_nulo_8.txt de T-255: 23 de 2000 replicas FIX a 10^7 e 2 de 2000 a 10^8 devolvem theta_lin = 1,2000 (a = 0,7, borda da grade a0=-0,3, span 1,0). Em 10^7 isto e 1,15 por cento: o minimo da funcao de custo nao esta no interior da grade. Cobre as caudas de D e a leitura de sd; investigar alargar a grade ou reportar a fracao saturada em toda medida de theta do projeto.

## Decisão de critico-T255-s1 em 2026-10-14

- **criada** `T-262` — Potencia de theta_lin com deriva injetada no nulo FIX
- **encaminhada** 2 (theta_lin satura na borda superior da grade de alpha no nulo FIX): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
