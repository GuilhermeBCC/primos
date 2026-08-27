---
id: T-117
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-117
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se em nenhum degrau ate 1.280 h (12.800x o quantum) a fracao de S19 cair abaixo de 0,50, entao a estatistica governante nao tem ponto de virada acessivel acima do piso de sorteio, a escada e um instrumento errado para medir tolerancia, e a tarefa **falha** — e o registro dessa falha e o argumento a favor de medir tolerancia pela razao margem/desvio (71,4 em S19, secao 3 de RES-T-115) em vez de por busca de amplitude.
criado_em: 2026-08-26T23:53:55.172Z
atualizado_em: 2026-08-27T11:02:20.746Z
---

# T-117 — achar a amplitude em que a inadmissibilidade do argmax de S19 atravessa 0,50, que a escada de T-115 nao alcancou

## Objetivo

a escada pre-registrada de T-115 (0,05 / 0,1 / 0,2 / 0,5 / 1 / 2 / 5 / 10 / 20 h) mede a fracao de seeds em que o argmax de S19 permanece inadmissivel por C2 caindo de 1,0000 a 20 h para 0,6935, e o controle C-sat mede o piso de sorteio em 0,2507 a 1.000 h; a travessia de 0,50 esta portanto entre 20 e 1.000 h e ficou FORA da escada. Localizar essa amplitude por busca em degraus de razao 2 entre 20 e 1.280 h, com 4.000 seeds por degrau e o mesmo M1, e reportar a razao dela para o quantum de 0,1 h — que e a unica forma de dizer QUANTO o resultado de RES-T-114 secao 3.2 tolera, em vez de dizer apenas que tolera 0,05 h.

## Instrucoes

Proposta pelo executor de T-115, confirmada por agente-3. Motivo declarado: T-115 falseou a propria predicao P6, que punha a virada entre 1 e 5 h, e a causa esta medida na secao 7.2 de RES-T-115: a fracao nao vai a zero, vai ao piso de ~0,25 que sete W com dois reprovados por C2 produzem por sorteio. O ganho concreto: o bundle, o instrumento congelado e a funcao `perturbar` ja existem em `research/tarefas/T-115/outbox/codigo/perturbar-argmax.js`, entao a medicao custa o replay e nada mais. O que se perde ao nao fazer: RES-T-115 fica dizendo "sobrevive a 0,05 h e ainda esta em 0,69 a 20 h" sem um numero que feche o intervalo, e a proxima pessoa que quiser saber a tolerancia real vai reabrir a mesma escada. NAO acrescentei os degraus dentro de T-115 de proposito: o manifesto de montagem proibia acrescentar degrau depois de ver numero, e acrescentar seria escolher instrumento vendo o teste. CRITERIO DE MORTE: se em nenhum degrau ate 1.280 h (12.800x o quantum) a fracao de S19 cair abaixo de 0,50, entao a estatistica governante nao tem ponto de virada acessivel acima do piso de sorteio, a escada e um instrumento errado para medir tolerancia, e a tarefa **falha** — e o registro dessa falha e o argumento a favor de medir tolerancia pela razao margem/desvio (71,4 em S19, secao 3 de RES-T-115) em vez de por busca de amplitude. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
