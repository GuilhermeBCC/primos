---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-31T23:19:23.387Z
atualizado_em: 2026-08-31T23:19:23.387Z
id: fdf91137-6d35-428d-affe-5d3e79481f47
evento_id: fdf91137-6d35-428d-affe-5d3e79481f47
tarefa_id: T-138
sequencia: 7
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-31T23:19:23.387Z
hash_anterior: 3a4a230d4454d7dc18b65ff457d5505758043cc5f15a764a93965c5ba7b53690
hash: d161deab98f235d46cb6ec5d60e5199a1044033648a3185019c2b6596269cc72
estado_anterior: executando
estado_destino: resultado_entregue
motivo: Entrega em outbox/resultado.md mais 3 propostas. Camada 1 no ar: todo numero com 2+ digitos que aparece no efeito tem de aparecer em alguma citacao do proprio metodo. Limiar escolhido POR MEDICAO antes de escrever a regra — com limiar 1 o rotulo da asercao (P4:, P5:) entrava como numero e acusava caso legitimo. Os quatro comportamentos rodados: legitimo passa, formula inventada de RC-T-126 recusa, variante de UM digito (1537 contra 1536) recusa, e escape declarado passa registrando motivo no resumo.json. O 95 acusado em c081-caso era achado real e nao falso positivo: o metodo que afirma 'nao de 95' citava linhas que nao contem 95, e citar direito resolve mantendo o veredito. Sem modelo, e por medicao: o embedding local nao separa formula certa de errada (0,6956 contra 0,6530) e o qwen3:0.6b responde SIM as tres variantes. Peguei em ato um defeito proprio: metodo() descarta campos extras, entao o escape nao funcionava na primeira versao. npm test 242 passando de 244, validar.js passa com 4603 documentos, versoes/ intocado.
ator: arquiteto
---

# Evento 000007 — tarefa.transicao

## Motivo

Entrega em outbox/resultado.md mais 3 propostas. Camada 1 no ar: todo numero com 2+ digitos que aparece no efeito tem de aparecer em alguma citacao do proprio metodo. Limiar escolhido POR MEDICAO antes de escrever a regra — com limiar 1 o rotulo da asercao (P4:, P5:) entrava como numero e acusava caso legitimo. Os quatro comportamentos rodados: legitimo passa, formula inventada de RC-T-126 recusa, variante de UM digito (1537 contra 1536) recusa, e escape declarado passa registrando motivo no resumo.json. O 95 acusado em c081-caso era achado real e nao falso positivo: o metodo que afirma 'nao de 95' citava linhas que nao contem 95, e citar direito resolve mantendo o veredito. Sem modelo, e por medicao: o embedding local nao separa formula certa de errada (0,6956 contra 0,6530) e o qwen3:0.6b responde SIM as tres variantes. Peguei em ato um defeito proprio: metodo() descarta campos extras, entao o escape nao funcionava na primeira versao. npm test 242 passando de 244, validar.js passa com 4603 documentos, versoes/ intocado.
