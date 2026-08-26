---
id: T-115
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-115
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se em menos de 50% das seeds o argmax de S19 permanecer inadmissivel por C2, entao o unico resultado positivo de T-114 e artefato do arredondamento do instrumento e nao propriedade da serie, e a tarefa **falha** — e esse registro derruba a secao 3.2 de RES-T-114, que e o proposito de a tarefa existir.
criado_em: 2026-08-26T15:28:15.941Z
atualizado_em: 2026-08-26T23:38:57.421Z
---

# T-115 — medir se o argmax inadmissivel de S19 e S20 sobrevive a perturbacao da ordem do arredondamento de horas()

## Objetivo

em S19 e S20 o argmax de Q e W = 10d, reprovado por C2, mas os sete Q cabem entre 1,00 e 1,82 e a margem para o segundo e 1,197x em S19 e 1,061x em S20 (RES-T-114 secoes 3.2 e 7.2); medir se o argmax continua sendo 10d quando cada s(W,t) e perturbado por um ruido uniforme de amplitude 0,05 h — exatamente meio passo do arredondamento que `horas()` de replay.js aplica (`Math.round(ms/HORA*10)/10`) —, sobre >= 200 seeds, reportando a fracao de seeds em que o argmax permanece inadmissivel por C2.

## Instrucoes

Proposta pelo executor de T-114, confirmada por agente-2. Motivo declarado: RES-T-114 secao 7.2 declara este teste como "o teste que falta" e explicitamente NAO o faz, porque ele nao estava pre-registrado no bundle e acrescenta-lo depois de ver o resultado seria escolher instrumento vendo o teste — o vicio de R-08. O ganho concreto: T-114 e a unica medicao do projeto em que C2 chega a mudar a selecao, e ela repousa sobre uma diferenca de 0,30 em Q num intervalo de 0,80, com s ja arredondado a 0,1 h na origem. O que se perde ao nao fazer: a secao 3.2 de RES-T-114 vira, por inercia, "existe evidencia de que C2 exerce selecao", sem que ninguem tenha medido se essa evidencia sobrevive ao proprio quantum do instrumento. O bundle precisa da cadeia congelada (sha256 af09e376..., 57.505 B), de outbox/codigo/medir-c2-selecao.js de T-114 e de RES-T-114; nao precisa de replay vivo. CRITERIO DE MORTE: se em menos de 50% das seeds o argmax de S19 permanecer inadmissivel por C2, entao o unico resultado positivo de T-114 e artefato do arredondamento do instrumento e nao propriedade da serie, e a tarefa **falha** — e esse registro derruba a secao 3.2 de RES-T-114, que e o proposito de a tarefa existir. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
