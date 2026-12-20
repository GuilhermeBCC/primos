---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-12-20T19:39:34.417Z
atualizado_em: 2026-12-20T19:39:34.417Z
id: f9c2cf59-23cc-484d-af4f-a72629daec73
evento_id: f9c2cf59-23cc-484d-af4f-a72629daec73
tarefa_id: T-104
sequencia: 24
tipo_evento: tarefa.transicao
ocorrido_em: 2026-12-20T19:39:34.417Z
hash_anterior: aa8493933881e918ef7a04dbc4eb45186c0f778fe4ab3551d801619e25b67b04
hash: d39f2629213a1f3e7472ad00020f7e4f1a0dc9b11809aee856cdda81dce0eed7
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal em outbox/resultado.md (consistencia e linguagem, itens 5 e 7 do papel), confirmado por mim e coincidente com RC-T-104 (maior). (1) §0 e §4 dizem que o deslocamento vem da leitura R2 de mu e nao do ajuste do detrending sobre a faixa inteira, e chamam R2 de escolha de montagem. Mas mu e um dos tres coeficientes do residuo 3 de T-096 §10, e R2 e a leitura 'ajustado so sobre as amostras das janelas'; o proprio controle (tabelas/tabela_controle_muR1.txt) mostra que trocar mu de faixa inteira (R1) para janelas (R2) move alpha 9.9e-6 a 2.4e-3 e que A e B nao movem nada no LINEAR. A conclusao sustentada e 'o residuo 3 contribui via mu e e nulo via A e B no modo LINEAR', nao 'o residuo 3 nao contribui'; a frase 'com R1 o criterio teria disparado nos 4 pontos' e verdadeira por construcao (R1 e o mu de T-096), nao medicao. (2) §5.1 diz diferenca mu_R2-mu_R1 de ~2e-4 a 4e-4 (~0.2% a 0.3%); recalculei sobre as 8 linhas de tabelas/tabela_coeficientes.txt (colunas mu_R1 e mu_R2): vai de 1.922e-4 (ambas 1e6) a 5.574e-4 (ambas 1e8), 0.150% a 0.440%. (3) A pergunta do objetivo (restrita x livre) nao e respondida: tabelas/tabela_comparacao_t096.txt ja traz a coluna livre (T-094 §11) e resultado.md nao a compara; a 1e6 restrita e livre coincidem e a restricao de janelas e no-op, entao o deslocamento de 1.707e-3 ali nao vem da restricao. Sugestao nao vinculante: reescrever §0/§4/§5.1 e acrescentar a comparacao com a livre; meca de novo antes de aplicar. Escopo e criterio de morte inalterados; aparato, digests (analisar-dd.js, curvatura.js, passo3-detrending-restrito.js e tabela-controle-muR1.js conferem com o evento 000021) e criterio de morte lido como escrito estao em ordem. Nao e falha cientifica nem operacional. T-104 nao nasceu de OP em em_tarefa conferida por mim; nada a mover
ator: sub-wf1210-8
outbox_sha256: d96c195affa59949054ef2b22460643117019d86a1ccd9d76655947781083d03
outbox_markdown_sha256: resultado.md=9632e9c46d196dbac0e5f30a5a9b6814fe43ccf8e581fdeabc174df8db3f25cc
outbox_codigo_sha256: analisar-dd.js=b387c60b6840053c317e14d6c9ac65c141ccc4a53f0de1b754e72eb9f0139bb3;curvatura.js=fc17586fb4fb233346bec04490207e4230575d97ac1ad6acee49efed0727542d;passo3-detrending-restrito.js=5534e31c881dfab11eea337a803afe116617b279c4e1235791e163e3a886fd4a;tabela-controle-muR1.js=75c9ab9890a720fbcca4afdec57bb6810228e53a3f26e9b03d7b0f10e9dd4fb3
---

# Evento 000024 — tarefa.transicao

## Motivo

Defeito formal em outbox/resultado.md (consistencia e linguagem, itens 5 e 7 do papel), confirmado por mim e coincidente com RC-T-104 (maior). (1) §0 e §4 dizem que o deslocamento vem da leitura R2 de mu e nao do ajuste do detrending sobre a faixa inteira, e chamam R2 de escolha de montagem. Mas mu e um dos tres coeficientes do residuo 3 de T-096 §10, e R2 e a leitura 'ajustado so sobre as amostras das janelas'; o proprio controle (tabelas/tabela_controle_muR1.txt) mostra que trocar mu de faixa inteira (R1) para janelas (R2) move alpha 9.9e-6 a 2.4e-3 e que A e B nao movem nada no LINEAR. A conclusao sustentada e 'o residuo 3 contribui via mu e e nulo via A e B no modo LINEAR', nao 'o residuo 3 nao contribui'; a frase 'com R1 o criterio teria disparado nos 4 pontos' e verdadeira por construcao (R1 e o mu de T-096), nao medicao. (2) §5.1 diz diferenca mu_R2-mu_R1 de ~2e-4 a 4e-4 (~0.2% a 0.3%); recalculei sobre as 8 linhas de tabelas/tabela_coeficientes.txt (colunas mu_R1 e mu_R2): vai de 1.922e-4 (ambas 1e6) a 5.574e-4 (ambas 1e8), 0.150% a 0.440%. (3) A pergunta do objetivo (restrita x livre) nao e respondida: tabelas/tabela_comparacao_t096.txt ja traz a coluna livre (T-094 §11) e resultado.md nao a compara; a 1e6 restrita e livre coincidem e a restricao de janelas e no-op, entao o deslocamento de 1.707e-3 ali nao vem da restricao. Sugestao nao vinculante: reescrever §0/§4/§5.1 e acrescentar a comparacao com a livre; meca de novo antes de aplicar. Escopo e criterio de morte inalterados; aparato, digests (analisar-dd.js, curvatura.js, passo3-detrending-restrito.js e tabela-controle-muR1.js conferem com o evento 000021) e criterio de morte lido como escrito estao em ordem. Nao e falha cientifica nem operacional. T-104 nao nasceu de OP em em_tarefa conferida por mim; nada a mover
