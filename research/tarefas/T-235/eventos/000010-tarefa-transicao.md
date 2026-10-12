---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-12T01:55:05.139Z
atualizado_em: 2026-10-12T01:55:05.139Z
id: 13e1565b-03ff-4c5a-94b9-a961e9fc7732
evento_id: 13e1565b-03ff-4c5a-94b9-a961e9fc7732
tarefa_id: T-235
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-12T01:55:05.139Z
hash_anterior: b3e428a372e9d785bac6fe034fefb0f7527703966211e5605bdcff2cd351463f
hash: 408665d2f1137c65cc49177f6aad42a058be9ea3eae7b3007096c61f7f21c9c2
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal em outbox/resultado.md@sha256:eb832fd970d549b3506851e9a8e929f568acd401ccdf2c3137d4274bcfff5656 (cópia da outbox; RC-T-235 achados 1-3, comando e números reproduzíveis no parecer: t2.cpp/t3.cpp, 1609 primos, 33 regressões, p=3547). (a) §6 (l.101-108), 'a troca seria cornacchia(p,s,t) por cornacchia_v2(p,s,t) em compute_ap_fast; isso é uma nota de uso': afirmação que falha, pois a guarda c[i]==-c[0] de compute_ap_fast depende da ordem (s,t) e a troca não é drop-in (33 regressões de a_p em 1609 primos). Corrigir §6 para dizer que a troca NÃO é drop-in, exige revisar a guarda -c[0] do chamador, e citar OP-899 (defeito de compute_ap_fast). (b) tabela §4, linha S, 'mesmo como par ordenado (s,t)': explicitar que a ordem de referência é a de eisenstein_bf (s<=t) e que o cornacchia original difere dela em 5677 de 39231 pares. (c) declarar na leitura a unicidade da representação com 0<=s<=t que o oráculo e rep_ok pressupõem. Medição, código e tabelas não mudam: só texto. Sugestão não vinculante; o executor confere antes de aplicar. Nenhum bloqueante aberto; RC-T-235 é maior e permanece.
ator: integrador-T235-s1
outbox_sha256: 269cf858c3f4d07012b7de7014faecb96f84166492163fe0a8f507f26c21144a
outbox_markdown_sha256: resultado.md=eb832fd970d549b3506851e9a8e929f568acd401ccdf2c3137d4274bcfff5656
outbox_codigo_sha256: gera-medicao.js=5358c820b13882c419a3c9d66534b56440f8ca500793593c9342c00aed721cd2
---

# Evento 000010 — tarefa.transicao

## Motivo

Defeito formal em outbox/resultado.md@sha256:eb832fd970d549b3506851e9a8e929f568acd401ccdf2c3137d4274bcfff5656 (cópia da outbox; RC-T-235 achados 1-3, comando e números reproduzíveis no parecer: t2.cpp/t3.cpp, 1609 primos, 33 regressões, p=3547). (a) §6 (l.101-108), 'a troca seria cornacchia(p,s,t) por cornacchia_v2(p,s,t) em compute_ap_fast; isso é uma nota de uso': afirmação que falha, pois a guarda c[i]==-c[0] de compute_ap_fast depende da ordem (s,t) e a troca não é drop-in (33 regressões de a_p em 1609 primos). Corrigir §6 para dizer que a troca NÃO é drop-in, exige revisar a guarda -c[0] do chamador, e citar OP-899 (defeito de compute_ap_fast). (b) tabela §4, linha S, 'mesmo como par ordenado (s,t)': explicitar que a ordem de referência é a de eisenstein_bf (s<=t) e que o cornacchia original difere dela em 5677 de 39231 pares. (c) declarar na leitura a unicidade da representação com 0<=s<=t que o oráculo e rep_ok pressupõem. Medição, código e tabelas não mudam: só texto. Sugestão não vinculante; o executor confere antes de aplicar. Nenhum bloqueante aberto; RC-T-235 é maior e permanece.
