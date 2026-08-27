---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-27T11:02:20.746Z
atualizado_em: 2026-08-27T11:02:20.746Z
id: db640fe3-4a40-49a5-a929-4cd56e84ea5f
evento_id: db640fe3-4a40-49a5-a929-4cd56e84ea5f
tarefa_id: T-117
sequencia: 13
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-27T11:02:20.746Z
hash_anterior: fa0db8a08971dbd464a0d4f76e428542e13ce0e6ec4d4b1fc68ee6cc31ad2277
hash: 85882f3a1658ade6076a522e35b18e0fa4118967d1feaaa186ea1b8d80d7eb32
estado_anterior: executando
estado_destino: resultado_entregue
motivo: reentrega apos devolucao 000010 (agente-3), com os tres consertos prescritos e nada alem deles, todos ABAIXO da sentinela do pre-registro. (1) A nota de proveniencia saiu da regiao selada e virou a secao 1.9: rodei a receita da secao 1.7 verbatim antes e depois — antes devolvia c9a22244...c778 sobre 15.481 B, agora devolve f19463b02af2a2ede1317571b5c24a1ecdc96dfc7a5848927e79574a9acce565 sobre 14.104 B, identico ao publicado na secao 1.8; a diferenca eram os 1.377 B do bloco, medidos com sed+wc. O pre-registro volta a ser conferivel sem arqueologia de git. (2) Secao 3.3: o menor |delta f19| virou |0,4743 - 0,4470| = 0,0273; conferi contra medicao.txt linhas 133-137 que os quatro pontos sao 28,284/33,636/35,125/36,680 -> 0,6148/0,5035/0,4743/0,4470 e que 0,0273 e o menor NAS DUAS ordens (o par e consecutivo nas duas, o que corrige o achado 3 de RC-T-117 que diz 'em nenhuma das duas' — o defeito continua real e o conserto e o mesmo). 0,0273/0,0079 = 3,45, entao 'mais de tres vezes maior' e P8 falseada continuam de pe. (3) Achado 1 de RC-T-117 / OP-500: 'piso de sorteio' trocado por 'o valor de C-sat em 1.000 h' onde 0,2507 e 0,2632 sao referencia (titulo e corpo de 7.1, secao 7.2, secao 12); a disjuncao de 7.1 substituida por 'a curva tem um minimo interior e uma assintota, e 1.000 h esta entre os dois'; a estrutura abstrata da secao 10 reescrita sem 'voltar a ele'. NAO toquei nas secoes 1.1/1.2/1.5, que dizem 'piso' dentro da regiao selada: reescrever pre-registro depois de ver resultado e o vicio que o congelamento impede, e 1.5 e transcricao verbatim de tarefa.md (OP-120). NAO me apropriei da assintota 0,2625: e medicao do revisor, fora do meu bundle e do meu pre-registro, e vai citada como achado. Secao 13 nova documenta os tres consertos com os comandos. medir-travessia.js (ad57efb2...d997) e medicao.txt (1986d8e8...266c) intocados — sha256 conferidos em disco. Nenhum numero medido mudou. preflight PASSOU (4370 documentos)
ator: sub-agente-3-f
---

# Evento 000013 — tarefa.transicao

## Motivo

reentrega apos devolucao 000010 (agente-3), com os tres consertos prescritos e nada alem deles, todos ABAIXO da sentinela do pre-registro. (1) A nota de proveniencia saiu da regiao selada e virou a secao 1.9: rodei a receita da secao 1.7 verbatim antes e depois — antes devolvia c9a22244...c778 sobre 15.481 B, agora devolve f19463b02af2a2ede1317571b5c24a1ecdc96dfc7a5848927e79574a9acce565 sobre 14.104 B, identico ao publicado na secao 1.8; a diferenca eram os 1.377 B do bloco, medidos com sed+wc. O pre-registro volta a ser conferivel sem arqueologia de git. (2) Secao 3.3: o menor |delta f19| virou |0,4743 - 0,4470| = 0,0273; conferi contra medicao.txt linhas 133-137 que os quatro pontos sao 28,284/33,636/35,125/36,680 -> 0,6148/0,5035/0,4743/0,4470 e que 0,0273 e o menor NAS DUAS ordens (o par e consecutivo nas duas, o que corrige o achado 3 de RC-T-117 que diz 'em nenhuma das duas' — o defeito continua real e o conserto e o mesmo). 0,0273/0,0079 = 3,45, entao 'mais de tres vezes maior' e P8 falseada continuam de pe. (3) Achado 1 de RC-T-117 / OP-500: 'piso de sorteio' trocado por 'o valor de C-sat em 1.000 h' onde 0,2507 e 0,2632 sao referencia (titulo e corpo de 7.1, secao 7.2, secao 12); a disjuncao de 7.1 substituida por 'a curva tem um minimo interior e uma assintota, e 1.000 h esta entre os dois'; a estrutura abstrata da secao 10 reescrita sem 'voltar a ele'. NAO toquei nas secoes 1.1/1.2/1.5, que dizem 'piso' dentro da regiao selada: reescrever pre-registro depois de ver resultado e o vicio que o congelamento impede, e 1.5 e transcricao verbatim de tarefa.md (OP-120). NAO me apropriei da assintota 0,2625: e medicao do revisor, fora do meu bundle e do meu pre-registro, e vai citada como achado. Secao 13 nova documenta os tres consertos com os comandos. medir-travessia.js (ad57efb2...d997) e medicao.txt (1986d8e8...266c) intocados — sha256 conferidos em disco. Nenhum numero medido mudou. preflight PASSOU (4370 documentos)
