---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-12-20T19:41:03.189Z
atualizado_em: 2026-12-20T19:41:03.189Z
id: e133c2b6-2e77-4d06-9c0d-053f824b9fb3
evento_id: e133c2b6-2e77-4d06-9c0d-053f824b9fb3
tarefa_id: T-104
sequencia: 27
tipo_evento: tarefa.transicao
ocorrido_em: 2026-12-20T19:41:03.189Z
hash_anterior: 9609c6f282e4853d86ecf0ff5eb346aadb0d184c2a2e6a1785cc73c66d1f3a22
hash: 1030bf821944f3e63b019a8797433bca258046f7e10167a049a7f678a275567f
estado_anterior: executando
estado_destino: resultado_entregue
motivo: reentrega apos devolucao formal 000024. Divergencia da sugestao: mantive os fatos e corrigi o defeito demonstrado. (1) §0/§4 reescritos: mu e parte do residuo 3, conclusao agora 'contribui via mu, nulo via A e B no LINEAR', e a frase do controle R1 declarada verdadeira por construcao. (2) §5.1 recalculado por awk sobre tabela_coeficientes.txt: |mu_R2-mu_R1| 1.92e-4 a 5.57e-4, 0.150% a 0.440% (reproduz o revisor). (3) novo §3.1 compara restrito x livre com tabela_comparacao_t096.txt, diferencas por node -e; a 1e6 restrito e livre coincidem e a restricao e no-op. Aparato, codigo e tabelas nao mudaram; so resultado.md.
ator: sub-wf1210-9
outbox_codigo_sha256: analisar-dd.js=b387c60b6840053c317e14d6c9ac65c141ccc4a53f0de1b754e72eb9f0139bb3;curvatura.js=fc17586fb4fb233346bec04490207e4230575d97ac1ad6acee49efed0727542d;passo3-detrending-restrito.js=5534e31c881dfab11eea337a803afe116617b279c4e1235791e163e3a886fd4a;tabela-controle-muR1.js=75c9ab9890a720fbcca4afdec57bb6810228e53a3f26e9b03d7b0f10e9dd4fb3
---

# Evento 000027 — tarefa.transicao

## Motivo

reentrega apos devolucao formal 000024. Divergencia da sugestao: mantive os fatos e corrigi o defeito demonstrado. (1) §0/§4 reescritos: mu e parte do residuo 3, conclusao agora 'contribui via mu, nulo via A e B no LINEAR', e a frase do controle R1 declarada verdadeira por construcao. (2) §5.1 recalculado por awk sobre tabela_coeficientes.txt: |mu_R2-mu_R1| 1.92e-4 a 5.57e-4, 0.150% a 0.440% (reproduz o revisor). (3) novo §3.1 compara restrito x livre com tabela_comparacao_t096.txt, diferencas por node -e; a 1e6 restrito e livre coincidem e a restricao e no-op. Aparato, codigo e tabelas nao mudaram; so resultado.md.
