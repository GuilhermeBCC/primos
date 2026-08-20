---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-20T18:23:15.808Z
atualizado_em: 2026-08-20T18:23:15.808Z
id: 6e4f476e-c78d-4fdb-9759-8a8e0d850ade
evento_id: 6e4f476e-c78d-4fdb-9759-8a8e0d850ade
tarefa_id: T-061
sequencia: 7
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-20T18:23:15.808Z
hash_anterior: d31742e05b511f9678229d95caf9b84a17c1dfced5f4a423c6235f939cc18f97
hash: 966a998611e293aea58042261f5d0d0da3ab1e2392e48b5dfc5f351c8d4fc21a
estado_anterior: executando
estado_destino: resultado_entregue
motivo: morre pelas clausulas 2 e 3: hecke_ap.js declara const LIMIT=5000n (L57), cinco ordens abaixo de 9,49e7, e nenhum dos tres .cpp implementa 4p=L^2+27M^2 (Cornacchia/Eisenstein). Clausula 1 NAO dispara: ele multiplica dois residuos < p em L29, L36, L113, L205, mas em BigInt. Clausula 4 NAO dispara: sha256 dos dois alvos confere. O unico caminho em double (decompor4p, L42-L55) nao multiplica dois residuos: L*L e 27*M*M sao ambos <= 4p, teto 2^51 e nao 9,49e7, verificado contra referencia exata em p=99999931 e p=999999937. Entrega: resultado.md, propostas.md (5 oportunidades + 1 tarefa), codigo/medicao.js, tabelas/saida_medicao.txt. Preflight PASSOU (2951 documentos).
ator: agente-1
---

# Evento 000007 — tarefa.transicao

## Motivo

morre pelas clausulas 2 e 3: hecke_ap.js declara const LIMIT=5000n (L57), cinco ordens abaixo de 9,49e7, e nenhum dos tres .cpp implementa 4p=L^2+27M^2 (Cornacchia/Eisenstein). Clausula 1 NAO dispara: ele multiplica dois residuos < p em L29, L36, L113, L205, mas em BigInt. Clausula 4 NAO dispara: sha256 dos dois alvos confere. O unico caminho em double (decompor4p, L42-L55) nao multiplica dois residuos: L*L e 27*M*M sao ambos <= 4p, teto 2^51 e nao 9,49e7, verificado contra referencia exata em p=99999931 e p=999999937. Entrega: resultado.md, propostas.md (5 oportunidades + 1 tarefa), codigo/medicao.js, tabelas/saida_medicao.txt. Preflight PASSOU (2951 documentos).
