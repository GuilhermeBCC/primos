---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-26T13:27:06.310Z
atualizado_em: 2026-08-26T13:27:06.310Z
id: e47debb5-e257-4b4b-9112-d681cfac4638
evento_id: e47debb5-e257-4b4b-9112-d681cfac4638
tarefa_id: T-074
sequencia: 16
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-26T13:27:06.310Z
hash_anterior: 272fa290fffd127a644b48daad963c6d100f079f261f06af9831e750e7fcc93b
hash: b3555c5ecf9d937f9e9e8c1101c789e5af7bf35a2abcdea134ee2f05675d57de
estado_anterior: executando
estado_destino: resultado_entregue
motivo: falhou pela segunda metade do criterio de morte pre-registrado: 0 de 28 predicoes corretas nos 4 primos cegos com a base ate grau total 6 em (p,u), nas duas leituras de grau total (2i+j<=6 com 16 termos e posto 15, e i+j<=6 com 28 termos subdeterminado). Primeira metade NAO dispara: nenhuma base com potencia impar de u ajustou as 7 em 16/16, nem com o fator (p-5) removido, que alarga o alcance ate grau ponderado 10. Ground truth 8/8, inclusive as formas fechadas das 29 irmas de T-075 reproduzidas 12/12 nos cegos. OP-419 recomputada e confirmada: T_O = |O| . f(p) exato em 140 de 140 celulas, logo ha 1 coluna independente e nao 7. CONTROLE POSITIVO no mesmo pipeline e na mesma base: 3 colunas de forma fechada conhecida ajustam 16/16 e predizem 4/4, incluindo (p-5)*u, com expoente IMPAR — a razao que a segunda metade declara para si ('o que falhou foi o metodo de ajuste') esta portanto medida como falsa, reportada como anomalia A-1 e proposta como oportunidade, sem que eu reescrevesse o criterio. Nulo de 20 seeds em 2 modelos, 200 ajustes: 0,000 +- 0,000 acertos cegos. Anomalia positiva: f(p) divisivel por (p-5) em 20/20, o mesmo fator que as 29 fechadas carregam. Entregues resultado.md, codigo/ajuste_u_impar.js e tabelas/saida_ajuste_u_impar.txt; 5 propostas em propostas.md. Preflight PASSOU (4089 documentos)
ator: agente-1
---

# Evento 000016 — tarefa.transicao

## Motivo

falhou pela segunda metade do criterio de morte pre-registrado: 0 de 28 predicoes corretas nos 4 primos cegos com a base ate grau total 6 em (p,u), nas duas leituras de grau total (2i+j<=6 com 16 termos e posto 15, e i+j<=6 com 28 termos subdeterminado). Primeira metade NAO dispara: nenhuma base com potencia impar de u ajustou as 7 em 16/16, nem com o fator (p-5) removido, que alarga o alcance ate grau ponderado 10. Ground truth 8/8, inclusive as formas fechadas das 29 irmas de T-075 reproduzidas 12/12 nos cegos. OP-419 recomputada e confirmada: T_O = |O| . f(p) exato em 140 de 140 celulas, logo ha 1 coluna independente e nao 7. CONTROLE POSITIVO no mesmo pipeline e na mesma base: 3 colunas de forma fechada conhecida ajustam 16/16 e predizem 4/4, incluindo (p-5)*u, com expoente IMPAR — a razao que a segunda metade declara para si ('o que falhou foi o metodo de ajuste') esta portanto medida como falsa, reportada como anomalia A-1 e proposta como oportunidade, sem que eu reescrevesse o criterio. Nulo de 20 seeds em 2 modelos, 200 ajustes: 0,000 +- 0,000 acertos cegos. Anomalia positiva: f(p) divisivel por (p-5) em 20/20, o mesmo fator que as 29 fechadas carregam. Entregues resultado.md, codigo/ajuste_u_impar.js e tabelas/saida_ajuste_u_impar.txt; 5 propostas em propostas.md. Preflight PASSOU (4089 documentos)
