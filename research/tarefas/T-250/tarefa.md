---
id: T-250
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-250
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: a hipotese 'o mu publicado a 10^9 e efeito do defeito' e abandonada se o original nao reproduzir 0,12652340 dentro de 1e-6 (instrumento invalido) ou se mu(v2) a 10^9 ficar acima do percentil 95 do nulo (fonte: tabelas da outbox)
criado_em: 2026-10-13T21:43:54.352Z
atualizado_em: 2026-10-14T01:33:15.599Z
---

# T-250 — OP-927: re-medir mu e theta_lin com o código consertado a 10^9, a escala do número publicado

## Objetivo

rodar m2_ec_logdetrend (cópia recuperada por T-211) original e com compute_ap_fast_v2 a 10^9, com controle de que o original reproduz mu_linear 0,12652340 publicado, e comparar mu(v2) com um modelo nulo de >=20 réplicas a 10^9 (ou, se o custo impedir, com o nulo extrapolado de 10^7 e 10^8 declarado como tal)

## Instrucoes

Ordem direta do dono (Guilherme): 'continue' com as OPs de pesquisa 925, 926, 927 (2026-10-13). Origem: OP-927 (ler inteira). Base: T-245, RC-T-245, T-239, T-248. Medir custo antes (T-245 levou ~220-340 s a 10^8; 10^9 ~10x): planeje a execução com run_in_background e espere; declare carga da máquina (OP-440). Pré-registrar antes; manifesto com origem_estado dos .cpp antes do primeiro build (OP-921). Scratch em tmpdir.
