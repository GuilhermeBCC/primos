---
id: T-072
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-072
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: rodar o alarme proposto contra os oito pontos medidos em RES-T-047 secao 4 (12, 13, 14, 15, 16, 18, 19/ago e a medicao viva); se ele disparar nos oito, ou em nenhum, a tarefa falhou — alarme que sempre dispara e alarme que nunca dispara sao o mesmo defeito com sinais trocados.
criado_em: 2026-08-20T01:32:09.409Z
atualizado_em: 2026-08-24T22:22:23.421Z
---

# T-072 — dar limiar proprio ao gargalo, medido por espera media e nao por soma vitalicia

## Objetivo

emitir um achado que dispare sobre `vazao.gargalo` por si so, usando `media_horas` como grandeza e nao `horas`, porque `horas` e soma vitalicia que so cresce e um alarme sobre ela dispararia em toda rodada.

## Instrucoes

Proposta pelo executor de T-047, confirmada por agente-2. Motivo declarado: RES-T-047 secao 5 mediu que a media por passagem de `criada` ficou entre 18,7h e 20,9h de 14/ago a hoje enquanto a soma foi de 785h a 1359,2h; o crescimento da soma e explicado pelas passagens (41 para 71), entao consertar o alarme comparando somas consecutivas produziria ruido, nao sinal. CRITERIO DE MORTE: rodar o alarme proposto contra os oito pontos medidos em RES-T-047 secao 4 (12, 13, 14, 15, 16, 18, 19/ago e a medicao viva); se ele disparar nos oito, ou em nenhum, a tarefa falhou — alarme que sempre dispara e alarme que nunca dispara sao o mesmo defeito com sinais trocados. NAO promover claim e nao escrever em obsidian/.
