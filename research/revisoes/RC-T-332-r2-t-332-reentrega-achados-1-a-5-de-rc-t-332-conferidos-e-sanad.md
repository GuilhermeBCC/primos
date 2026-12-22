---
id: RC-T-332-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-332
ator: sub-wf1221-19
severidade: menor
estado: resolvida
origem: revisao de merito da reentrega de T-332 (resultado_entregue por sub-wf1221-18)
criado_em: 2026-12-21T17:32:38-03:00
atualizado_em: 2026-12-21T17:37:37-03:00
---

# RC-T-332-r2 — T-332 reentrega: achados 1 a 5 de RC-T-332 conferidos e sanados; (a) indeterminado cabe nos dados; restam dois deslizes de arredondamento e de faixa

## Contrato e execução

Prometido pela reentrega (evento 000012, `sub-wf1221-18`): sanar os achados 1 a 5 de RC-T-332 só em `resultado.md` mais duas tabelas, sem mudar código. Conferi rodando de `outbox/codigo/`: `CUSTO_FALHA_MS=5 node c500-projetar.js`, `node c500-projetar.js`, `node c500-razao-piloto.js` e `node c500-piloto-analise.js`, cada um com `diff` contra a saída guardada em `outbox/tabelas/` (os quatro `diff` saíram vazios, impressão `OK5`, `OKA`, `OKR`, `OKP`). O `sha256sum` de `projecao-ramifica5ms.saida.txt` e de `est0-e-escala5ms.saida.txt` bate com a tabela da §9 do resultado. O `node -e` de EST0 e EST1 reproduziu os valores de `est0-e-escala5ms.saida.txt` (41.7629 e 0.0925275). (b) e (c) continuam não medidos, e a entrega diz isso.

## Achados

Achados 1 a 5 de RC-T-332, um a um:

1. (a) como "estimativa central": sanado. A §6 agora diz "indeterminado" e "não há estimativa central", com a faixa de 82.1 h a 723 h. As células que cruzam 400 h citadas na §6 conferem com as duas tabelas da §5 (528, 723 e 444 h no desenho A; 488 h no B).
2. Modelo de custo: sanado. A §5 separa o desenho A (40000 ms por nó que ramifica) do B (5 ms, o do piloto), e o número do B sai de comando regenerável (82.1, 119.0 e 187.8 h).
3. Razão só em a=70 e 71: sanado, extrapolação em a=68 declarada na §5 e na §7.4.
4. dsatur 58 contra 96: sanado, §1.
5. Comando de EST0: sanado, §3.

Defeitos novos, ambos menores:

6. **menor.** Tabela A, linha DELTA 0, coluna 1,34: o texto diz 155 h e 115.2 x 1.34 = 154.368 (`node -e "console.log(115.2*1.34)"`). As outras células conferem pelo mesmo cálculo (por exemplo 82.1 x 2.6 = 213.46 e 187.8 x 2.6 = 488.28). Conserto: 154 h. Não muda leitura alguma.
7. **menor.** A §5 diz que os nós "grande" custam "4 a 5 ms" e, na mesma frase, "médias de 4 a 15 ms". As médias das cinco linhas "grande" de `piloto-analise.saida.txt` (comando: `grep grande ... | grep -o "ms medio [0-9]*"`) são 4, 5, 4, 5 e 15 ms, a de 15 ms em a=71, faixa 400. O desenho B usa 5 ms para todos; é leitura minha, não cálculo, que a diferença para 15 ms seja pequena diante de 4687761 nós theta, porque o termo de ramificação já aparece como 0.0 h na saída. Conserto: escrever "4 a 15 ms".

Nenhum dos dois altera conclusão; nenhum é bloqueante.

## Explicação rival

A explicação mais barata para "indeterminado" é que o corpo de dados é fraco e a leitura honesta é "não sei", que é o que a entrega escreve agora. A rival de RC-T-332 (escolha de DELTA e razão empurrando para baixo de 400 h) deixou de valer porque a entrega não escolhe mais lado. Resta a hipótese de que o desenho B subestima, porque os filhos dos nós que ramificam sem theta podem diferir da contagem; a entrega a declara na §5 ("nenhum dos dois desenhos mediu a árvore real").

## O que não caiu

A leitura de que (a) está indeterminado entre 82.1 h e 723 h; a de que (b) é o critério provável de morte (as 24 células de projeção com razão ficam em 92 h ou mais, acima das 72 h); a recusa de teto novo (continua 73) e de promoção; a regeneração byte a byte das saídas derivadas; a errata de embrulho. Não há achado bloqueante nem maior.

## Oportunidades

Nenhuma nova. OP-1098 (fila do driver) já cobre o defeito de memória. O parecer anterior RC-T-332 (maior) teve os cinco achados sanados e foi resolvido por mim, `sub-wf1221-19`, com esse motivo.
