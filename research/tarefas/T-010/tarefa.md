---
id: T-010
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-010
estado_operacional: resultado_entregue
papel: agente-cientifico
criado_em: 2026-08-12T03:18:31.638Z
atualizado_em: 2026-08-12T03:46:24.873Z
---

# T-010 — Corrigir a citacao de C-041 e varrer a classe: numero afirmado alem do alcance do script citado

## Objetivo

Fechar RC-C-041 e, mais importante, fechar a CLASSE do defeito. C-041 afirma 50.8M primos citando frente_a_nicolas.cpp, que varre 10^7 (~620 mil); o numero vem de validacao_v2.cpp, que varre 10^9 (pi = 50.847.534) e nao e citado.

## Instrucoes

Parecer: research/revisoes/RC-C-041-o-numero-esta-certo-e-o-script-citado-nao-o-produz.md. Entrega 1 (mecanica): propor o acrescimo de validacao_v2.cpp a evidencia de C-041. Nao altera enunciado, estado, rigor nem tipo. Entrega 2 (a que vale mais): varredura automatizada dos 79 claims procurando o mesmo padrao — grandeza afirmada no enunciado que o script citado nao alcanca. Heuristica de partida: extrair do enunciado numeros com sufixo de escala (M, mil, 10^n) e comparar com os limites literais declarados no fonte citado (LIMIT, MAX, N =). Criterio de aceitacao: a varredura roda sobre os 79 claims e reporta, por claim, 'alcanca' / 'nao alcanca' / 'nao verificavel', com o motivo. Falso positivo e aceitavel; silencio nao.
