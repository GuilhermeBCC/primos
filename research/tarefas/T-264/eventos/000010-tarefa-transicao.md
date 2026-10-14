---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-14T17:31:04.852Z
atualizado_em: 2026-10-14T17:31:04.852Z
id: 9cc6e86a-f122-4195-ad80-1389b6976253
evento_id: 9cc6e86a-f122-4195-ad80-1389b6976253
tarefa_id: T-264
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-14T17:31:04.852Z
hash_anterior: ac6eb37096dc65ccc5679f02918d4d519782bf5e6a8219a2a8bcffb220fc2ab8
hash: 4e9c0f9bee7a74fc762aeb366d4401936d1cf21efbc197cfaa52f63159e601a0
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal (return_for_formal_fix; conformidade, papel revisor-integrador itens 5 e 7), todos em outbox/resultado.md (cópia viva sha256 LF 18ec381ce1710c45...; bundle sem cópia de outbox, coordenadas = vivo): (1) linhas 16 e 42-43 e título/§0/§3/§5: estado 'passou' para K1 rho=0,60, mas tabelas/preregistro.txt linhas 35 e 38 fixam que controle que falha leva a 'erro' e G3 |z|<4; tabelas/stats_t264.txt registra 'G3 K1_0.600000 ... z=4.151' (grep -n; out_poder_4.txt linha 69). A correção por SE de cadeia (z~2,08) é posterior ao resultado e o próprio texto a marca como leitura; o papel proíbe mudar critério depois de ver o resultado. Rotular as linhas K1 rho=0,60 como 'erro' (fração pode ficar como informação) e escopar a conclusão (b) para 'até rho=0,30 em K1 e até rho=0,60 em K2' (K2 rho=0,60 passa G3, z=2,061); o 'até rho=0,60' do título/§0/§5 não vale para K1. (2) linha 104 (§8): 'O resultado K mostra que o expoente é cego à mudança de nível (variância): vale para theta_lin, os theta de m2_ec_fast e o nulo de mu' promove juízo a resultado e estende sem medição a outros theta; nenhuma variância de soma nem outro theta foi medido. Marcar como juízo/hipótese e retirar ou marcar a extensão. (3) linha 68: 'a diferença de poder vem de o viés agir só nos ~9 snapshots acima de 10^7' não foi medida (a linha 98 §7.3 admite ruído em f=0,001); marcar como juízo. Sugestão não vinculante de redação: trocar 'mostra' por 'sugere [juízo]'. Preservar região congelada (preregistro.txt, congelamento.txt e códigos: sha256 conferem; nenhum byte deles muda) e não reexecutar. Não é falha científica nem consome tentativa: o critério de morte não dispara (f_min=0,01), isso fica de pé. Não há OP de origem a mover (tarefa não conclui agora). T-267 conferida: tarefa.md bem formada, criada pelo crítico, sem duplicata (grep em tarefas/*/tarefa.md).
ator: integrador-T264-s1
outbox_sha256: 3869ec1916a90fcdccfbf41a4508482224b12ee47d8322f7caab167b57795196
outbox_markdown_sha256: propostas.md=f031e81578e70dc1f20aed420c5c0bb5fb0fdfe69573c81471990d3be6bbcba3;resultado.md=18ec381ce1710c45f63605e2b3836e310aca98bed9c5b696424df05d44f9c51d
outbox_codigo_sha256: gera-copias-t264.js=1a99a7e8bea7158ac8030b996ffb6f8caa9bb14aea97616abf85648d07ad8d53;stats-t264.js=af17ce9c4193f3ccbea3577288c171e72a460e78cd191bb98b54bcd8a9688d39
---

# Evento 000010 — tarefa.transicao

## Motivo

Defeito formal (return_for_formal_fix; conformidade, papel revisor-integrador itens 5 e 7), todos em outbox/resultado.md (cópia viva sha256 LF 18ec381ce1710c45...; bundle sem cópia de outbox, coordenadas = vivo): (1) linhas 16 e 42-43 e título/§0/§3/§5: estado 'passou' para K1 rho=0,60, mas tabelas/preregistro.txt linhas 35 e 38 fixam que controle que falha leva a 'erro' e G3 |z|<4; tabelas/stats_t264.txt registra 'G3 K1_0.600000 ... z=4.151' (grep -n; out_poder_4.txt linha 69). A correção por SE de cadeia (z~2,08) é posterior ao resultado e o próprio texto a marca como leitura; o papel proíbe mudar critério depois de ver o resultado. Rotular as linhas K1 rho=0,60 como 'erro' (fração pode ficar como informação) e escopar a conclusão (b) para 'até rho=0,30 em K1 e até rho=0,60 em K2' (K2 rho=0,60 passa G3, z=2,061); o 'até rho=0,60' do título/§0/§5 não vale para K1. (2) linha 104 (§8): 'O resultado K mostra que o expoente é cego à mudança de nível (variância): vale para theta_lin, os theta de m2_ec_fast e o nulo de mu' promove juízo a resultado e estende sem medição a outros theta; nenhuma variância de soma nem outro theta foi medido. Marcar como juízo/hipótese e retirar ou marcar a extensão. (3) linha 68: 'a diferença de poder vem de o viés agir só nos ~9 snapshots acima de 10^7' não foi medida (a linha 98 §7.3 admite ruído em f=0,001); marcar como juízo. Sugestão não vinculante de redação: trocar 'mostra' por 'sugere [juízo]'. Preservar região congelada (preregistro.txt, congelamento.txt e códigos: sha256 conferem; nenhum byte deles muda) e não reexecutar. Não é falha científica nem consome tentativa: o critério de morte não dispara (f_min=0,01), isso fica de pé. Não há OP de origem a mover (tarefa não conclui agora). T-267 conferida: tarefa.md bem formada, criada pelo crítico, sem duplicata (grep em tarefas/*/tarefa.md).
