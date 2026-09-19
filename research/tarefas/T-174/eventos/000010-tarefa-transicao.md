---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-19T16:07:35.011Z
atualizado_em: 2026-09-19T16:07:35.011Z
id: 96a8c6e1-977b-41ab-b14a-84a7d43847ba
evento_id: 96a8c6e1-977b-41ab-b14a-84a7d43847ba
tarefa_id: T-174
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-19T16:07:35.011Z
hash_anterior: 65f394cf3dd260747125c9baf1423b2fa642cae06deed8721a4d9775d32e1d0e
hash: c9c6c11a1e592299d87d7060209269bf03a2b740441427e0ea3afc1334b12974
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal (consistencia, papel 1 item 5). (1) research/tarefas/T-174/outbox/resultado.md@882ab48c06a4:341-348 afirma que E3.2-E3.6 'so podem passar chamando um caminho que depende' de frenteAdmitida, logo reprovariam sem o conserto, e nao mostra a saida sem conserto de nenhum dos cinco (tarefa.md E3/E5 e criterio de morte item 2 pedem as duas saidas). Medido por mim em 2026-09-19T16:06:50Z: cp de research/ferramentas + research/testes para pasta temporaria, despertar.js trocado por 'git show 31a9b3fc:research/ferramentas/despertar.js', 'node --test research/testes/frente-cientifica.test.js'. Resultado: E3.1, E3.2, E3.3, E3.5, E3.6 reprovam; E3.4 PASSA sem o conserto (a escada antiga ja grava a recusa 'montagem em curso' em tentativas.jsonl de T-9041, que e o que o assert das linhas 165-168 de research/testes/frente-cientifica.test.js@03797db29b9f confere). A afirmacao do resultado.md e falsa para E3.4, e o teste nao trava o comportamento novo. (E3.7 e E3.8 falharam na minha copia so por 'git show c6a45914' exigir repositorio; ignore.) (2) Base inconsistente: resultado.md:53-55 e o indice do diff (0f3de4ae..2ac23993) usam 31a9b3fc; resultado.md:321 e research/testes/frente-cientifica.test.js:227 (COMMIT_BASE) usam c6a45914, que NAO e base limpa: 'git diff 31a9b3fc c6a45914 -- research/ferramentas/despertar.js' ja traz a linha do import TERMINAL (autocommit varreu trabalho em curso; OP-657). Pedido de conserto (defeito, nao redacao): publicar na outbox a saida real, com comando e hora, dos oito testes contra despertar.js de 31a9b3fc, tomando a base limpa por 'git show 31a9b3fc:...' e nao por ar de commit; corrigir a afirmacao de E3.2-E3.6 conforme a medicao; para E3.4 (e E3.7/E3.8, que passam dos dois lados por construcao) ou reforcar o teste para discriminar ou declarar por escrito que nao discrimina, dizendo como isso se concilia com o criterio de morte item 2; unificar a base num so commit. Sugestao nao vinculante: assert sobre 'piloto.jsonl' ausente/presente em E3.4. Mede de novo antes de aplicar. Nao toquei em merito nem em RC-T-174 (menor, aberta).
ator: agente-1
outbox_sha256: a35ed4b10479707af6a99eb62b7f61bf08f3c61b250fb8887fb819e91af03222
outbox_markdown_sha256: propostas.md=8a1d7e4d96c732cdac8765f4e45cd9898f45bacab7655d94088b774a347ee536;resultado.md=882ab48c06a416465df374d292b8f1e32d01acc0bc3782680d2bb524407cf1af
---

# Evento 000010 — tarefa.transicao

## Motivo

Defeito formal (consistencia, papel 1 item 5). (1) research/tarefas/T-174/outbox/resultado.md@882ab48c06a4:341-348 afirma que E3.2-E3.6 'so podem passar chamando um caminho que depende' de frenteAdmitida, logo reprovariam sem o conserto, e nao mostra a saida sem conserto de nenhum dos cinco (tarefa.md E3/E5 e criterio de morte item 2 pedem as duas saidas). Medido por mim em 2026-09-19T16:06:50Z: cp de research/ferramentas + research/testes para pasta temporaria, despertar.js trocado por 'git show 31a9b3fc:research/ferramentas/despertar.js', 'node --test research/testes/frente-cientifica.test.js'. Resultado: E3.1, E3.2, E3.3, E3.5, E3.6 reprovam; E3.4 PASSA sem o conserto (a escada antiga ja grava a recusa 'montagem em curso' em tentativas.jsonl de T-9041, que e o que o assert das linhas 165-168 de research/testes/frente-cientifica.test.js@03797db29b9f confere). A afirmacao do resultado.md e falsa para E3.4, e o teste nao trava o comportamento novo. (E3.7 e E3.8 falharam na minha copia so por 'git show c6a45914' exigir repositorio; ignore.) (2) Base inconsistente: resultado.md:53-55 e o indice do diff (0f3de4ae..2ac23993) usam 31a9b3fc; resultado.md:321 e research/testes/frente-cientifica.test.js:227 (COMMIT_BASE) usam c6a45914, que NAO e base limpa: 'git diff 31a9b3fc c6a45914 -- research/ferramentas/despertar.js' ja traz a linha do import TERMINAL (autocommit varreu trabalho em curso; OP-657). Pedido de conserto (defeito, nao redacao): publicar na outbox a saida real, com comando e hora, dos oito testes contra despertar.js de 31a9b3fc, tomando a base limpa por 'git show 31a9b3fc:...' e nao por ar de commit; corrigir a afirmacao de E3.2-E3.6 conforme a medicao; para E3.4 (e E3.7/E3.8, que passam dos dois lados por construcao) ou reforcar o teste para discriminar ou declarar por escrito que nao discrimina, dizendo como isso se concilia com o criterio de morte item 2; unificar a base num so commit. Sugestao nao vinculante: assert sobre 'piloto.jsonl' ausente/presente em E3.4. Mede de novo antes de aplicar. Nao toquei em merito nem em RC-T-174 (menor, aberta).
