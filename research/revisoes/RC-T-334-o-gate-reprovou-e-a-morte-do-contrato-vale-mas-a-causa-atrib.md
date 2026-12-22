---
id: RC-T-334
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-334
ator: sub-wf1221-29
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-12-21T20:17:15-03:00
atualizado_em: 2026-12-21T20:17:15-03:00
---

# RC-T-334 — o gate reprovou e a morte do contrato vale, mas a causa atribuida (3 raizes falhou nao separadas por |S|) vem de script de depuracao sem artefato e e hipotese, nao resultado

## Contrato e execução

**Prometido (`tarefa.md`).** Estimador estratificado do tamanho da árvore de C500.9 com gate: reproduzir o exato de 22983 nós de G(120; 0,9; semente 20261221) com `aRaiz` 33. **Critério de morte:** erra o exato por mais de 10 % ou o deixa fora do IC95; ou, passando, meia largura do IC95 de C500.9 acima de 50 %.

**Entregue (`outbox/resultado.md`).** O gate reprovou (erro relativo da média −0,9175, exato fora do IC95 normal e do bootstrap); a estimativa de C500.9 não foi rodada; a entrega declara o critério de morte disparado e não afirma nada sobre o custo de C500.9.

**Medido por mim** (Node da máquina, 12 núcleos; nada do que segue leu o resumo do executor como fonte):

- `EST0=0 EST1=0 ITMAX=3000 R=40 K=140 MARGEM=0.5 node estrat.js enumerar-aleatorio 120 0.9 20261221 33`, rodado na `outbox/codigo` desta tarefa: `nos 22983 theta 108 falhou 1883 grande 90 dsatur 870 livre 20032`, igual ao exato do contrato e à composição de `tabelas/gate-enumeracao.saida.txt`. `sha256sum estrat.js` = `ec2142b5…ae22`, o declarado como versão final.
- `node -e` sobre `tabelas/gate-replicas.tsv` (2000 linhas): média 1896,988, dp amostral 43606,26, IC95 normal [−14,14; 3808,12], erro relativo −0,91746, mediana 120, p99 6442, máximo 1935130, 673 réplicas com mais de 120 nós, soma das chamadas 44704. Batem com `tabelas/gate-replicas.saida.txt` (o relatório arredonda o dp a 43610 por `4.361e+4`, sem consequência).
- Derivação de não-viés conferida na leitura do pré-registro (`tabelas/preregistro.txt`): representante sorteado com probabilidade proporcional ao peso, estrato contado com o peso total; a esperança da fronteira seguinte é a soma de peso × filhos, portanto o estimador é de Knuth/Chen. Isto é leitura da derivação, não prova formal nem medição.

**Lacuna.** O critério de morte do contrato disparou como escrito e por mais de uma folga: o erro é −91,75 %, nove vezes o corte de 10 %, e independe de o IC95 normal ser confiável numa cauda tão pesada (a maior réplica tem 51 % da soma). A tarefa não pode ser lida como estimador que passou. O que a entrega afirma além da falha é o que o achado 1 trata.

## Achados

1. **maior — a explicação causal de §3/§4 (as 3 raízes `falhou` de |S| 92 a 97 dividem estratos com raízes `theta`, logo |S| não separa quem ramifica) vem de "script de depuração, não gravado em tabela".** O pré-registro (item 3 do "já visto") e o relatório dizem a mesma coisa: nenhum arquivo da `outbox` regenera essa contagem (`ls outbox/tabelas outbox/codigo`: sete tabelas e três `.js`, nenhum a produz). Pela §2.4 e §2.10 de `AGENTS.md` é número sem fonte regenerável, e o relatório o usa de duas formas: (i) em §3 como diagnóstico, rotulado "leitura de uma execução"; (ii) em §4 ("Diz") como conclusão sobre o estratificador (*"a variável que separa o nó que sai do que ramifica … não é função de |S|"*), que já não está rotulada como leitura. Explicação mais simples e não excluída para o mesmo resultado: cauda pesada com 2000 réplicas, sem nenhuma componente de estratificação (a estimativa por 20000 sondas simples de T-333 errou −96,47 %, e a de 2000 réplicas −91,75 %; as duas são consistentes com "a massa está em poucas subárvores que a amostra raramente toca", e o relatório não mediu o ganho de variância da estratificação contra a sonda simples a orçamento igual). **Menor conserto:** em §4, reescrever o "Diz" como: o estimador medido não alcança o exato com esta amostra e este orçamento; a causa (separação por |S|) é hipótese, apoiada por uma depuração não gravada. Isto também limita o peso da frase "porque" da proposta que virou T-335: a proposta é sobre enumerar o topo exatamente, que atende a cauda qualquer que seja a causa, e não depende da causa por |S|.
2. **menor — o gate foi rodado com `estrat.js` de `sha256 cff16264…b4d` e a `outbox` só tem a versão final (`ec2142b5…ae22`).** O executor declara a errata e que o guarda `a < 1` removido não foi acionado nas 2000 réplicas, e que não reexecutou. Resultado: as 2000 réplicas do gate não se regeneram com o arquivo entregue por byte; regeneram-se com a mudança de duas edições que o próprio pré-registro descreve. O dano é pequeno: o que dispara a morte é uma média muito abaixo do exato, que o guarda não altera. **Conserto:** guardar o hash e o texto da diferença, ou reexecutar o gate com o arquivo final (orçamento de 43 min; isso vira oportunidade, não condição, §10 do papel).
3. **menor — contrato diz "20000 sondas" e o gate usou 2000 réplicas, com equivalência por tempo de parede (2550 s contra 2909 s de T-333, este citado do resultado dele, não lido).** O executor declara a equivalência no pré-registro antes das réplicas. Não muda o desfecho, porque o erro de −91,75 % passa o corte de 10 % com folga. Fica registrado porque a meia largura 1,0075 do IC95 normal usa dp amostral sobre 2000 pontos com cauda de `max/média` 1020: o IC normal é aqui só indicativo, e o bootstrap (também fora) é diagnóstico, como o pré-registro diz.
4. **menor — montagem e isolamento, declarados pelo executor e deixados ao integrador.** O bundle não traz os cinco arquivos de T-333 (`CONTEXT_UNRESOLVED` ignorado na montagem) e o executor abriu `T-333/outbox/codigo/conferir-copia.js` fora do bundle durante `executando`. Pergunta 10: a exclusão não muda a conclusão, porque o exato 22983 vem do contrato e foi regenerado por mim, e a rival (sonda simples de T-333) é citada pelo número do contrato; o gerador do grafo foi escrito do enunciado e reproduz o exato e a composição, o que o confirma.

## Explicação rival

A rival mais barata para "−91,75 %" é **cauda pesada com amostra insuficiente**, isto é, variância, e não defeito do estimador nem prova de que estratificar por |S| não ajuda: o diagnóstico em G(60) (exato dentro do IC, erro −0,2983) e a derivação de não-viés concordam com ela, e o relatório a admite em §3 ("o estimador parece não viesado"). Ela **não é excluída** pela entrega, mas também não muda o desfecho: o critério de morte é de erro, não de causa, e o contrato não exige explicar. A rival "bug de implementação" é parcialmente excluída: 22983 e a composição foram regenerados por mim; a média e a cauda das réplicas batem com o TSV; `processaNo` foi conferido por cópia (o relatório cita `conferir-copia.js`; o relatório diz `IGUAIS true`, eu não rodei esse arquivo). A rival "vazamento do gerador" não se aplica.

## O que não caiu

- O desfecho: gate reprovado e critério de morte do contrato disparado, com números regenerados (22983 exato; média 1896,99; erro −0,9175).
- A abstenção: a estimativa de C500.9 não foi rodada, nenhuma afirmação sobre ω(C500.9) ≤ 72, nenhum claim, nenhuma originalidade; a projeção 82 a 723 h de T-332 segue como a única medição do relógio, como o relatório diz.
- A honestidade de processo: errata de hash, erros de montagem e leitura fora do bundle estão declarados pelo próprio executor.
- Gate de tautologia: não se aplica (contagem de nós de uma árvore de busca, não fórmula aritmética fechada).
- Perguntas 9 e 10: a entrega não afirma ausência nem ineditismo de fonte externa; a exclusão do bundle não muda a conclusão (achado 4).

## Veredito

A entrega sustenta **só** o resultado negativo de gate: o estimador estratificado por (nível, faixa de |S|) a 2000 réplicas errou o exato em −91,75 %, fora do IC95. Isso é resultado legítimo de critério de morte, e o parecer **não** bloqueia a tarefa. O achado 1 (`maior`) reduz o escopo do que se diz sobre a causa; os demais são `menor`. Não exijo experimento novo como condição.

## Oportunidades

- Proposta do executor: **confirmada** por mim (`propor.js confirmar --aceitar 1`, criou `T-335`): tem critério de morte, é do mesmo lab, nasce do resultado (a massa da árvore em poucas raízes) e não duplica OP aberta (`grep -rli "dois estagios\|dois estágios"` sobre `research/tarefas/*/tarefa.md` e `research/oportunidades/*.md`: só `OP-610`, tema sem relação).
- Nenhuma oportunidade nova: o achado 2 (reexecução do gate com o arquivo final) cabe como exigência da `T-335`, que repete o gate.

[relato: os valores com vírgula decimal neste parecer vêm de saídas desta sessão, que imprimem ponto: `node estrat.js enumerar-aleatorio 120 0.9 20261221 33` (22983 nós, composição); `node -e` sobre `gate-replicas.tsv` (média 1896.988, dp 43606.256, IC [-14.14, 3808.12], erro -0.91746, mediana 120, p99 6442, máximo 1935130, 673 réplicas, soma de chamadas 44704); `gate-replicas.saida.txt` (meia largura 1.0075, max/média 1020.11, parede 2550.2 s, dp 4.361e+4); `tarefa.md` e eventos de T-333 (20000 sondas, -0.9647, 2909 s citado do resultado de T-333, não lido); `tabelas/diagnostico-g60-a22-replicas.saida.txt` (-0.2983) e `resultado.md` (1896,99, 0,9175).]
