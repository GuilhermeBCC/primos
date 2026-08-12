---
id: bundle:2c325e9e-689f-45ff-a20d-c8aaa0cfb660:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:2c325e9e-689f-45ff-a20d-c8aaa0cfb660
---

# Instrucoes

Parecer: research/revisoes/RC-C-041-o-numero-esta-certo-e-o-script-citado-nao-o-produz.md. Entrega 1 (mecanica): propor o acrescimo de validacao_v2.cpp a evidencia de C-041. Nao altera enunciado, estado, rigor nem tipo. Entrega 2 (a que vale mais): varredura automatizada dos 79 claims procurando o mesmo padrao — grandeza afirmada no enunciado que o script citado nao alcanca. Heuristica de partida: extrair do enunciado numeros com sufixo de escala (M, mil, 10^n) e comparar com os limites literais declarados no fonte citado (LIMIT, MAX, N =). Criterio de aceitacao: a varredura roda sobre os 79 claims e reporta, por claim, 'alcanca' / 'nao alcanca' / 'nao verificavel', com o motivo. Falso positivo e aceitavel; silencio nao.
