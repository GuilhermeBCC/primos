---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-12-21T20:34:36.455Z
atualizado_em: 2026-12-21T20:34:36.455Z
id: 64f80d16-5076-43c8-94bb-7e9294aa7294
evento_id: 64f80d16-5076-43c8-94bb-7e9294aa7294
tarefa_id: T-332
sequencia: 15
tipo_evento: tarefa.transicao
ocorrido_em: 2026-12-21T20:34:36.455Z
hash_anterior: ea851e9b054231bf89e97fc205c6d7a943fe9153dbd73c84f179d8530a4b7e84
hash: 9394416b0493fb6da21d77d65343e47b4b6a585205419476c0e694f9ea6619a3
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal de consistencia entre relatorio e calculo (revisor-integrador.md item 5), apontado em RC-T-332-r2 achados 6 e 7 (menor) e nao sanado na outbox. vivo@0af32c6ec0d4292f95c938d2502da33c1da74615af8a41fc57959060b6acfdc5 (research/tarefas/T-332/outbox/resultado.md): (1) linha 141, tabela do desenho A, DELTA 0, coluna x1.34, diz 155 h; 115.2 x 1.34 = 154.368 (node -e "console.log(115.2*1.34)"), logo 154 h; as demais celulas conferem pelo mesmo calculo. (2) linha 122 diz que os nos grande custam '4 a 5 ms' e, na mesma frase, 'medias de 4 a 15 ms'; as cinco linhas 'grande' de tabelas/piloto-analise.saida.txt dao 4, 5, 4, 5 e 15 ms (a de 15 ms em a=71, faixa 400), entao o intervalo consistente com a saida e 4 a 15 ms. Sugestao nao vinculante: trocar 155 por 154 e escrever 4 a 15 ms; meça de novo antes de aplicar. O que NAO e defeito e nao deve mudar: leitura de (a) como indeterminado, (b) e (c) nao medidos, teto 73, rigor R1, codigo e tabelas (digests da secao 9 conferem por sha256sum). Conferi: digests de codigo e tabelas batem com a secao 9; nenhum parecer bloqueante aberto; parecer de merito de ator distinto do executor; propostas decididas (OP-1098). A tarefa nao nasceu de oportunidade (evento 000001 sem vinculo).
ator: sub-wf1221-20
outbox_sha256: 17cd7e735dc344180ea81435511cfb3e355726061d601426b1334dee834a93ce
outbox_markdown_sha256: propostas.md=cf60916221664de67edf79a83ec4eb714127a3e650f8b767b68ef4754d8f7aa7;resultado.md=0af32c6ec0d4292f95c938d2502da33c1da74615af8a41fc57959060b6acfdc5
outbox_codigo_sha256: arvore-c500.js=40dbb755fdd61523cef476009bfcc068d89c5627aee26ede721c462eb6e52805;c500-amostra-custo.js=0b91650a50c4738f8a95081b89b84224fc6ed70f0dd772a9e270691bd5fd6314;c500-contar.js=4c357d1952611b0bd358f0d6876da714bbba59371cf649daaad473adf03d17cc;c500-piloto-analise.js=0683974cb3597301e9ae050618e0799f7973968775a29583f8f13b06575f4b20;c500-projetar.js=d16a0aebdf99f83102f08ce96c40f5e69bdf0cac355a3204fddcb73a85167dd5;c500-razao-piloto.js=db5f2df5e9dbc21e80f24af67991e1fe7c6beab2c484015854d1264fa658b473;calib-theta.js=5a7a1d518b1f15baa72e2acd0373e6fc4db2f51a4feeec3db5c2ce9562d0c262;theta-escala.js=922d7a4fa95b8bca2488f60fe9242692257853824be30f61011a801acf1edc50
---

# Evento 000015 — tarefa.transicao

## Motivo

Defeito formal de consistencia entre relatorio e calculo (revisor-integrador.md item 5), apontado em RC-T-332-r2 achados 6 e 7 (menor) e nao sanado na outbox. vivo@0af32c6ec0d4292f95c938d2502da33c1da74615af8a41fc57959060b6acfdc5 (research/tarefas/T-332/outbox/resultado.md): (1) linha 141, tabela do desenho A, DELTA 0, coluna x1.34, diz 155 h; 115.2 x 1.34 = 154.368 (node -e "console.log(115.2*1.34)"), logo 154 h; as demais celulas conferem pelo mesmo calculo. (2) linha 122 diz que os nos grande custam '4 a 5 ms' e, na mesma frase, 'medias de 4 a 15 ms'; as cinco linhas 'grande' de tabelas/piloto-analise.saida.txt dao 4, 5, 4, 5 e 15 ms (a de 15 ms em a=71, faixa 400), entao o intervalo consistente com a saida e 4 a 15 ms. Sugestao nao vinculante: trocar 155 por 154 e escrever 4 a 15 ms; meça de novo antes de aplicar. O que NAO e defeito e nao deve mudar: leitura de (a) como indeterminado, (b) e (c) nao medidos, teto 73, rigor R1, codigo e tabelas (digests da secao 9 conferem por sha256sum). Conferi: digests de codigo e tabelas batem com a secao 9; nenhum parecer bloqueante aberto; parecer de merito de ator distinto do executor; propostas decididas (OP-1098). A tarefa nao nasceu de oportunidade (evento 000001 sem vinculo).
