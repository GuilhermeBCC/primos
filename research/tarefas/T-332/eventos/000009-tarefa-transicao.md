---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-12-21T20:29:26.184Z
atualizado_em: 2026-12-21T20:29:26.184Z
id: f45650e7-6c56-495e-9d78-dc8f2828ac05
evento_id: f45650e7-6c56-495e-9d78-dc8f2828ac05
tarefa_id: T-332
sequencia: 9
tipo_evento: tarefa.transicao
ocorrido_em: 2026-12-21T20:29:26.184Z
hash_anterior: 18ade459b07ad26d3c53d42c832b4b50cc8cabccc83305d86a51d2366fef4d2f
hash: 2f883c9d79fc590832030bc126a331aef404cc7e6ea3872217c0e780728a3100
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal de linguagem epistemologica (revisor-integrador.md item 7), apontado no parecer RC-T-332 achados 1 a 3 (severidade maior) e nao tratado na outbox. vivo@778e825e0664ddc7c7fd3ac6b3343f9e55849f8f6e2dba8205fc766641f399e0 (research/tarefas/T-332/outbox/resultado.md): linhas 17 e 134-135 declaram (a) 'nao disparou' numa 'estimativa central' (DELTA 0 a 0.5, razao 1.34) que a propria secao 0 diz nao ter sido pre-registrada e que a linha 135 diz cruzar 400 h na faixa 129-723 h; a leitura sustentada e (a) indeterminado, nao 'nao disparou'. Linha 111 e codigo/c500-projetar.js:17 (sha256 d16a0aeb...) cobram 40000 ms por no que ramifica (32795 nos DELTA 0 = 33.1 h de 115.2 h, tabelas/projecao.saida.txt), custo que o piloto com EST0/EST1 nao paga (nos grandes ramificam sem theta, ~5 ms em tabelas/piloto-analise.saida.txt): declare de qual desenho e a projecao ou recalcule. Linha 124-135: razao 1.12-1.90 vem so de a=70 e 71 e e aplicada ao a=68, que domina o custo: declare como extrapolacao. Linha 50: 'reencontra' as contagens, mas dsatur a=71 preve 96 e o piloto da 58; cite os dois. Linha 82: EST0 41.77 'de cabeca' sem comando; registre o comando. Sugestao nao vinculante: reescrever (a) como indeterminado e remover 'estimativa central'; o executor mede de novo antes de aplicar. Ground truth conferido por mim: sha256 de c500-projetar.js e projecao.saida.txt batem com o evento 000006; 32795*40/11/3600 = 33.1 h bate. Nao ha parecer bloqueante aberto; sem tarefa-origem a mover agora (tarefa nao terminal).
ator: sub-wf1221-17
outbox_sha256: 0244cbe3b6d3b01e14a1443845de2029c134bb88f2d69c9d188b5d6b50cf00f0
outbox_markdown_sha256: propostas.md=cf60916221664de67edf79a83ec4eb714127a3e650f8b767b68ef4754d8f7aa7;resultado.md=778e825e0664ddc7c7fd3ac6b3343f9e55849f8f6e2dba8205fc766641f399e0
outbox_codigo_sha256: arvore-c500.js=40dbb755fdd61523cef476009bfcc068d89c5627aee26ede721c462eb6e52805;c500-amostra-custo.js=0b91650a50c4738f8a95081b89b84224fc6ed70f0dd772a9e270691bd5fd6314;c500-contar.js=4c357d1952611b0bd358f0d6876da714bbba59371cf649daaad473adf03d17cc;c500-piloto-analise.js=0683974cb3597301e9ae050618e0799f7973968775a29583f8f13b06575f4b20;c500-projetar.js=d16a0aebdf99f83102f08ce96c40f5e69bdf0cac355a3204fddcb73a85167dd5;c500-razao-piloto.js=db5f2df5e9dbc21e80f24af67991e1fe7c6beab2c484015854d1264fa658b473;calib-theta.js=5a7a1d518b1f15baa72e2acd0373e6fc4db2f51a4feeec3db5c2ce9562d0c262;theta-escala.js=922d7a4fa95b8bca2488f60fe9242692257853824be30f61011a801acf1edc50
---

# Evento 000009 — tarefa.transicao

## Motivo

Defeito formal de linguagem epistemologica (revisor-integrador.md item 7), apontado no parecer RC-T-332 achados 1 a 3 (severidade maior) e nao tratado na outbox. vivo@778e825e0664ddc7c7fd3ac6b3343f9e55849f8f6e2dba8205fc766641f399e0 (research/tarefas/T-332/outbox/resultado.md): linhas 17 e 134-135 declaram (a) 'nao disparou' numa 'estimativa central' (DELTA 0 a 0.5, razao 1.34) que a propria secao 0 diz nao ter sido pre-registrada e que a linha 135 diz cruzar 400 h na faixa 129-723 h; a leitura sustentada e (a) indeterminado, nao 'nao disparou'. Linha 111 e codigo/c500-projetar.js:17 (sha256 d16a0aeb...) cobram 40000 ms por no que ramifica (32795 nos DELTA 0 = 33.1 h de 115.2 h, tabelas/projecao.saida.txt), custo que o piloto com EST0/EST1 nao paga (nos grandes ramificam sem theta, ~5 ms em tabelas/piloto-analise.saida.txt): declare de qual desenho e a projecao ou recalcule. Linha 124-135: razao 1.12-1.90 vem so de a=70 e 71 e e aplicada ao a=68, que domina o custo: declare como extrapolacao. Linha 50: 'reencontra' as contagens, mas dsatur a=71 preve 96 e o piloto da 58; cite os dois. Linha 82: EST0 41.77 'de cabeca' sem comando; registre o comando. Sugestao nao vinculante: reescrever (a) como indeterminado e remover 'estimativa central'; o executor mede de novo antes de aplicar. Ground truth conferido por mim: sha256 de c500-projetar.js e projecao.saida.txt batem com o evento 000006; 32795*40/11/3600 = 33.1 h bate. Nao ha parecer bloqueante aberto; sem tarefa-origem a mover agora (tarefa nao terminal).
