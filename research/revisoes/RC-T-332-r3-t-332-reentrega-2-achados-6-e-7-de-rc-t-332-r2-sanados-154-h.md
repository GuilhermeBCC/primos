---
id: RC-T-332-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-332
ator: sub-wf1221-22
severidade: menor
estado: aberta
origem: revisao de merito da reentrega de T-332 (resultado_entregue por sub-wf1221-21)
criado_em: 2026-12-21T17:37:10-03:00
atualizado_em: 2026-12-21T17:37:10-03:00
---

# RC-T-332-r3 — T-332 reentrega 2: achados 6 e 7 de RC-T-332-r2 sanados (154 h, 4 a 15 ms); tres celulas da tabela A truncadas em vez de arredondadas

## Contrato e execução

Prometido pela reentrega (evento 000018, sub-wf1221-21): sanar so os achados 6 e 7 de RC-T-332-r2 em resultado.md, sem tocar codigo nem tabelas. Conferi rodando de outbox/codigo/: c500-projetar.js (diff vazio, OKA), CUSTO_FALHA_MS=5 c500-projetar.js (OK5), c500-razao-piloto.js (OKR), c500-piloto-analise.js (OKP), cada um contra a saida guardada; sha256sum dos 8 .js e das 14 saidas em tabelas/ bate com a tabela da secao 9 (nenhuma diferenca). (b) e (c) seguem nao medidos e a entrega diz isso; o teto de C500.9 continua 73.

## Achados

1. Achado 6 de RC-T-332-r2 (155 h): sanado. resultado.md linha 141 diz 154 h; node -e 115.2*1.34 imprime 154.4.
2. Achado 7 (4 a 5 ms contra 4 a 15 ms): sanado. Linhas 122-123 dizem 4 a 15 ms; grep grande piloto-analise.saida.txt | grep -o "ms medio [0-9]*" da 4, 5, 4, 5, 15.
3. **menor.** Tres celulas da tabela A (secao 5) estao truncadas, nao arredondadas, ao contrario das demais: 278.2 x 1.12 = 311.6 (texto 311), 278.2 x 1.9 = 528.6 (texto 528) e 170.9 x 1.9 = 324.7 (texto 324); as outras celulas (por exemplo 278.2 x 1.34 = 372.8, texto 373; 187.8 x 1.9 = 356.8, texto 357) arredondam. Calculo por node -e sobre os totais impressos em projecao.saida.txt. Diferenca de 1 h em 300 a 500 h; nao altera leitura alguma (todas ja ficam acima ou abaixo de 400 h do mesmo lado). Conserto: 312, 529 e 325, ou declarar que a tabela A trunca.

## Explicação rival

Para (a) indeterminado, a explicacao mais barata e a de r2: dados fracos (6 nos por celula, piloto sem a=68), e a leitura honesta e nao saber, que e o que a entrega escreve. Nao ha rival que a derrube. O desenho B pode subestimar porque os filhos dos nos que ramificam sem theta podem diferir; a entrega declara isso na secao 5.

## O que não caiu

Sobreviveram: (a) indeterminado entre 82.1 h e 723 h; (b) como criterio provavel (toda projecao com razao fica em 92 h ou mais, acima de 72 h); recusa de teto novo, de promocao e de originalidade; regeneracao byte a byte das quatro saidas derivadas; digests da secao 9; errata de embrulho. Perguntas 9 e 10: a entrega nao afirma ausencia nem ineditismo (a busca externa nao refeita e declarada nao estabelecer ausencia, secao 7.6); a prova-contexto exclui C1000.9, o que a secao 1 declara como calibracao nao possivel. Nenhum achado bloqueante nem maior.

## Oportunidades

Nenhuma nova. OP-1098 (fila em largura do driver) ja cobre o defeito de memoria.
