---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-26T07:57:11.861Z
atualizado_em: 2026-08-26T07:57:11.861Z
id: d904de45-45fb-41f8-a4fd-0feb55bbd487
evento_id: d904de45-45fb-41f8-a4fd-0feb55bbd487
tarefa_id: T-100
sequencia: 13
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-26T07:57:11.861Z
hash_anterior: 23db972262027afc6e71f1a1d292541dda07ca863790e01166fc7c4cefdb9766
hash: d8f3803b87f94608f219cbd34d21a8880c21d47c8618e80d101557d9dfc50923
estado_anterior: executando
estado_destino: resultado_entregue
motivo: BRACO 1 DO CRITERIO DE MORTE DISPARA; braco 2 nao. Speedup de parede em 12 processos no alvo p=11 m=4: 1,6111x contra o serial da mesma implementacao na mesma sessao (1730,727 s / mediana 1074,275 s de 2 rodadas), 1,5138x contra o codigo congelado de T-068 rodado hoje (1626,203 s) e 0,3370x contra o denominador pre-registrado de 362,057 s. As tres leituras ficam abaixo de 2x. T = 150 070 250 em TODAS as rodadas paralelas, em W = 1,2,3,4,6,8,12 e nos dois modos, entao o braco 2 nao dispara: a distribuicao esta correta, so nao rende o prometido. Achado colateral medido: o proprio fatoracao-literal.py de T-068, byte a byte (sha256 52fe26f4...), rodou 4,4916x mais lento hoje com todo valor de conteudo identico, logo 362,057 s autentica o estado da maquina e nao o codigo. Nao pratico a transicao terminal: as instrucoes do bundle mandam entregar aqui e deixar o revisor-critico usar --por-criterio-de-morte.
ator: agente-1
---

# Evento 000013 — tarefa.transicao

## Motivo

BRACO 1 DO CRITERIO DE MORTE DISPARA; braco 2 nao. Speedup de parede em 12 processos no alvo p=11 m=4: 1,6111x contra o serial da mesma implementacao na mesma sessao (1730,727 s / mediana 1074,275 s de 2 rodadas), 1,5138x contra o codigo congelado de T-068 rodado hoje (1626,203 s) e 0,3370x contra o denominador pre-registrado de 362,057 s. As tres leituras ficam abaixo de 2x. T = 150 070 250 em TODAS as rodadas paralelas, em W = 1,2,3,4,6,8,12 e nos dois modos, entao o braco 2 nao dispara: a distribuicao esta correta, so nao rende o prometido. Achado colateral medido: o proprio fatoracao-literal.py de T-068, byte a byte (sha256 52fe26f4...), rodou 4,4916x mais lento hoje com todo valor de conteudo identico, logo 362,057 s autentica o estado da maquina e nao o codigo. Nao pratico a transicao terminal: as instrucoes do bundle mandam entregar aqui e deixar o revisor-critico usar --por-criterio-de-morte.
