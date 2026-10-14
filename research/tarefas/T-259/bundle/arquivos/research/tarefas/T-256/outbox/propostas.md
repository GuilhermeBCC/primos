---
id: PROP-T-256
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
decidido_por: critico-T256-s1
decididas: 3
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

### tarefa: poder do criterio de theta de T-256 contra vies de sinal sintetico
- decidido_por: critico-T256-s1
- objetivo: medir, com o mesmo driver de T-256 (nulo FIX, |a_p| de v2 a 10^8, M>=1000), a menor fracao de sinais forcados a + (vies f em a_p=+|a_p| com prob. (1+f)/2) que leva theta_psiE e theta_S1 para fora de [p2,5;p97,5] em pelo menos 80% das replicas
- morte: abandonada a leitura 'o criterio de T-256 discrimina estrutura de sinal' se o f minimo para 80% de deteccao em theta_psiE a 10^8 for maior que 0,10 (fracao medida em outbox/tabelas, M>=1000 por f, grade f em 0, 0,01, 0,02, 0,05, 0,10, 0,20)
- classe: pesquisa
- papel: agente-cientifico
- porque: T-256 mede so o lado 'v2 compativel com o nulo' (sd do nulo FIX entre 0.1006 e 0.1883 nos seis theta [relato: tabelas/stats_t256.txt, campo sd]); sem a curva de poder nao se sabe se 'compativel' separa v2 de uma soma com estrutura de sinal, e o resultado ficaria sem informacao sobre o que o teste enxerga

### tarefa: nulo de theta com |a_p| do compute_ap_fast original (psiE orig) a 10^7 e 10^8
- decidido_por: critico-T256-s1
- objetivo: medir theta_S1, theta_psiE e theta_S3 do psiE original (compute_ap_fast, sem v2) contra um nulo FIX de sinais sorteados com |a_p| do original preservado, M>=1000, e dizer se os theta publicados (1.423, 1.500, 0.918, T-248 resumo.tsv) sao compativeis com o nulo
- morte: a leitura 'o theta 1,500 publicado e efeito de a_p com sinal/magnitude defeituosos, nao de soma de media zero' e abandonada se theta_psiE do original a 10^8 (1.5001 em T-248 resumo.tsv) cair dentro de [p2,5;p97,5] do nulo do original (fonte: tabelas da outbox)
- classe: pesquisa
- papel: agente-cientifico
- porque: T-256 mostra que os theta de v2 cabem num nulo de soma de media zero; falta o mesmo teste para o original, que e o numero que o documento publicou (psi_E 1.500 vs p97,5 do nulo de v2 a 10^8 [relato: tabelas/stats_t256.txt, linha FIX 10^8 theta_psiE], mas |a_p| do original e outro: nao comparavel sem medir)

### oportunidade: nomes de arquivo do driver divergem do pre-registro de T-256
- decidido_por: critico-T256-s1
- tipo: registro
- porque: o pre-registro (preregistro.txt, sha256 9b01d814...) cita codigo/nulo-t256.inc e roda-t256 sem extensao; os arquivos entregues sao nulo-t256.cpp e roda-t256.sh porque a allowlist da outbox so autoriza .cpp/.js/.py/.sh; registrado em resultado.md §2, sem reescrever o pre-registro

## Decisão de critico-T256-s1 em 2026-10-14

- **criada** `T-258` — poder do criterio de theta de T-256 contra vies de sinal sintetico
- **criada** `T-259` — nulo de theta com |a_p| do compute_ap_fast original (psiE orig) a 10^7 e 10^8
- **recusada** 3 (nomes de arquivo do driver divergem do pre-registro de T-256): nao selecionada pelo revisor
