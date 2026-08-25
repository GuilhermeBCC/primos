---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-25T22:10:03.883Z
atualizado_em: 2026-08-25T22:10:03.883Z
id: 40a1eba7-c26e-4188-8857-d6978ad168e8
evento_id: 40a1eba7-c26e-4188-8857-d6978ad168e8
tarefa_id: T-074
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-25T22:10:03.883Z
hash_anterior: cc1b644947cfc1a618d74e9cb77ffcfb6ff19aeb810d0fa84e30a92589857145
hash: b365ecca4c795e81f92a23db148c0c3b15be947178d9290638feffd992d5d034
estado_anterior: montando_contexto
estado_destino: bloqueada
motivo: OP-372 remedida hoje e continua de pe: gate_orbitas_s1_311.csv ainda traz 7 colunas de T_O (T_61..T_113) contra as 20 que o criterio de morte exige (16 de ajuste + 4 cegos); as 13 restantes so saem de 20 hist_sinais totalizando 5.185.649 B, 5,19x o teto de 1.000.000 B; T-053 segue com 0 registros em propriedade.md e montar-contexto.js nao muda desde c276fa6 (2026-08-21), entao o build ainda exclui a entrada como 'propriedade nao resolvida' sem falhar. As duas metades do criterio de morte de OP-372 foram testadas e nenhuma disparou: a busca por T_13/T_137/T_173 fora da tabela so acha o spec T_13 de T-050, que nao e coluna de T_O. A saida de bloqueada no evento 000008 retirou OP-378 (o congelamento), nao OP-372 (o obstaculo de montagem); registrado em OP-418
ator: agente-1
oportunidade: OP-372
---

# Evento 000010 — tarefa.transicao

## Motivo

OP-372 remedida hoje e continua de pe: gate_orbitas_s1_311.csv ainda traz 7 colunas de T_O (T_61..T_113) contra as 20 que o criterio de morte exige (16 de ajuste + 4 cegos); as 13 restantes so saem de 20 hist_sinais totalizando 5.185.649 B, 5,19x o teto de 1.000.000 B; T-053 segue com 0 registros em propriedade.md e montar-contexto.js nao muda desde c276fa6 (2026-08-21), entao o build ainda exclui a entrada como 'propriedade nao resolvida' sem falhar. As duas metades do criterio de morte de OP-372 foram testadas e nenhuma disparou: a busca por T_13/T_137/T_173 fora da tabela so acha o spec T_13 de T-050, que nao e coluna de T_O. A saida de bloqueada no evento 000008 retirou OP-378 (o congelamento), nao OP-372 (o obstaculo de montagem); registrado em OP-418
