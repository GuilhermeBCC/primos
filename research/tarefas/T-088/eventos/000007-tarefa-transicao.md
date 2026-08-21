---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-21T02:59:00.250Z
atualizado_em: 2026-08-21T02:59:00.250Z
id: d2d3000b-1765-49ea-8300-1ef015540de3
evento_id: d2d3000b-1765-49ea-8300-1ef015540de3
tarefa_id: T-088
sequencia: 7
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-21T02:59:00.250Z
hash_anterior: b6027e647a76e08d70663815c62169c88c3f0076e8b0d84024309f9aa2062b65
hash: a8f1920928a9094f8f024aa8f258ca29486e24daf34834ccad8074db91f07227
estado_anterior: executando
estado_destino: resultado_entregue
motivo: Entregue: passou, R2, nenhuma das tres clausulas de morte disparou. Os dois fontes implementam a MESMA formula de detrend S2(X) - mu*pi(X) (fast L218+L225; detrended L131+L141/L143+L136), em escalas que diferem por 100x (MAX_P 10^9 contra 10^7, L131 e L98), e a rotina foi localizada por leitura nos dois (6 includes de biblioteca padrao, 0 cabecalho local, 0 leitura de arquivo externo). Logo :40/:47 e :67 de resultados_m2_ec_2026-05-16.md nao sao erro de nome: a duplicacao de papel e real. Excluida por medicao a rival herdada de RES-T-061 L322-325 (MAX_P sobrescritivel por argv): 0 ocorrencias de argc/argv/getenv nos dois, main() sem parametros, logo o literal e a escala. ACHADO que diverge de entrega anterior: RES-T-085 secao 5.2 identifica 664579 como pi(10^6); crivo proprio (portao 1) da pi(10^6)=78498 e pi(10^7)=664579, conferidos contra a tabela do papel secao 3 — com o valor certo as duas escalas de OP-310 (10M e 664K) sao o teto e a contagem da MESMA corrida, nao duas. Registrei tambem que a formula igual nao garante o numero igual: os motores de a_p diferem (fast L99 cornacchia+fallback contra detrended L81 eisenstein; teto de busca L103 x<200 contra L68 x<min(p,1000)) e mu e media sobre a faixa inteira, logo taxas de falha diferentes movem mu sem diagnostico — le junto com OP-288. NAO compilei nem executei os dois binarios, NAO promovi claim, NAO toquei theta_EC, GRH nem C-013 (cerca de R-09 e OP-294 respeitada), e nada foi escrito em obsidian/. Tres propostas em outbox/propostas.md, nao julgadas por mim. OP-309 NAO e fechada por esta entrega: o documento nao mudou.
ator: agente-3
---

# Evento 000007 — tarefa.transicao

## Motivo

Entregue: passou, R2, nenhuma das tres clausulas de morte disparou. Os dois fontes implementam a MESMA formula de detrend S2(X) - mu*pi(X) (fast L218+L225; detrended L131+L141/L143+L136), em escalas que diferem por 100x (MAX_P 10^9 contra 10^7, L131 e L98), e a rotina foi localizada por leitura nos dois (6 includes de biblioteca padrao, 0 cabecalho local, 0 leitura de arquivo externo). Logo :40/:47 e :67 de resultados_m2_ec_2026-05-16.md nao sao erro de nome: a duplicacao de papel e real. Excluida por medicao a rival herdada de RES-T-061 L322-325 (MAX_P sobrescritivel por argv): 0 ocorrencias de argc/argv/getenv nos dois, main() sem parametros, logo o literal e a escala. ACHADO que diverge de entrega anterior: RES-T-085 secao 5.2 identifica 664579 como pi(10^6); crivo proprio (portao 1) da pi(10^6)=78498 e pi(10^7)=664579, conferidos contra a tabela do papel secao 3 — com o valor certo as duas escalas de OP-310 (10M e 664K) sao o teto e a contagem da MESMA corrida, nao duas. Registrei tambem que a formula igual nao garante o numero igual: os motores de a_p diferem (fast L99 cornacchia+fallback contra detrended L81 eisenstein; teto de busca L103 x<200 contra L68 x<min(p,1000)) e mu e media sobre a faixa inteira, logo taxas de falha diferentes movem mu sem diagnostico — le junto com OP-288. NAO compilei nem executei os dois binarios, NAO promovi claim, NAO toquei theta_EC, GRH nem C-013 (cerca de R-09 e OP-294 respeitada), e nada foi escrito em obsidian/. Tres propostas em outbox/propostas.md, nao julgadas por mim. OP-309 NAO e fechada por esta entrega: o documento nao mudou.
