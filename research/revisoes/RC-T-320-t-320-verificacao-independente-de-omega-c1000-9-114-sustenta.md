---
id: RC-T-320
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-320
ator: sub-crit-g
severidade: menor
estado: aberta
origem: revisao critica de T-320
criado_em: 2026-12-07T13:11:16-03:00
atualizado_em: 2026-12-07T13:11:16-03:00
---

# RC-T-320 — T-320: verificacao independente de omega(C1000.9)<=114 sustenta criterios 1 a 3; cota de arredondamento a priori condicional

## Contrato e execução

Prometido (`tarefa.md`): tres conferencias do executor sobre o teto omega(C1000.9) <= 114 (estrutural propria, amostra nova de nos theta, cota explicita de arredondamento da Cholesky) e, no criterio de morte, (4) furo logico do critico ou clique de 115, (5) teto publicado <= 114 anterior a 2026-12-05. Medido: o executor (`sub-cient-f`) declara criterios 1, 2 e 3 nao disparados e criterios 4 e 5 nao medidos por ele, rigor R1 (`outbox/resultado.md` §§2 a 6). Lacuna declarada pelo proprio executor: a cota a priori vale so condicional a Cholesky ter completado em cada no, e a cobertura direta e 72 de 48438 nos theta.

Conferido por `sub-crit-g` (todos rodados nesta sessao, nao lidos):
- **Estrutura, codigo meu, sem importar nada do lab nem do executor** (`node scratchpad/crit.js`, 1 arquivo, le `dados/C1000.9.clq` e `rodada-alvo115.tsv`): 450079 arestas unicas; nos exigidos 75314 = linhas do TSV 75314; `bad 0`; tamanhos |S| recomputados iguais aos do TSV (`sizeMis 0`); a = 113 nos 1000 nos de vertice e a = 112 em todos os filhos; nenhum filho `grande`/`falhou`; todo `theta` com lambda < a+1 (0 violacoes; menor folga 1.0e-4); as 96 primeiras linhas do TSV: `{grande 77, falhou 11, theta 8}`, o que confirma que a parte D do sorteio do executor estava de fato vazia, e nao escolhida. Ressalva de independencia: meu desempate da ordem de degenerescencia e o mesmo do lab (menor indice); a invariancia do argumento a outra ordem nao foi testada por mim.
- **Reexecucao pelo script do lab**, tres nos de menor folga, `REORT=1 ITMAX=3000 node arvore-c1000-reexecutar.js 82 / 732/641 / 340/535` na pasta `experimentos/`: certificado true, Cholesky refeita true, lambda e iteracoes iguais ao TSV nos tres (cada saida REEXEC traz "(TSV ...)" ao lado de cada valor, e batem). O no 340/535 e o de menor folga do TSV.
- **Regeneracao do artefato do executor com o codigo entregue** (que foi reembrulhado em `main()` depois das execucoes, `resultado.md` §9): `REORT=1 ITMAX=3000 xargs -P 11 node outbox/codigo/reexecutar-cota.js` sobre as 31 chaves de `amostra.tsv`: 31 linhas; `diff` das colunas nao-temporais contra `outbox/tabelas/cota-amostra.tsv`: vazio (1m29s). Isto fecha o buraco que o executor declarou (a sequencia de 31 nos nao tinha sido repetida depois do envelope).
- **Disjuncao**: `comm -12` entre as 41 chaves `REEXEC` de `reexecutar-denso/novo.saida.txt` e as 31 de `amostra.tsv`: 0 em comum.
- **Argumento da arvore (criterio 4, furo logico)**: reconstrui a cadeia. Clique K de 115, primeiro vertice v na ordem, K - v clique de 114 em N+(v), exige omega(N+(v)) <= 113 (a = 113, lambda < 114); em no ramificado, w primeiro de K - v em S, K - v - w clique de 113 em S_w, exige omega(S_w) <= 112 (a = 112, lambda < 113); coerente com `arvore-c1000.js` (`a: ALVO-2` na raiz, `job.a - 1` nos filhos, `limiar: a+1`). Lema theta: M simetrica, diagonal 1, arestas 1; o indicador de um clique K da x'Mx = |K|^2, logo lambda_max >= |K|; Cholesky de (a+1)(1-1e-6)I - M implica lambda_max < a+1 (a margem 1e-6(a+1) e 1.13e-4 para a=112). Nao achei furo. `M` so e alterada em nao-arestas (`otimizar`, laco do gradiente em `livres`), entao a estrutura vale por construcao no codigo, alem de conferida nos 31 + 8 nos pelo executor.
- Rodei `npm run -s research:despertar -- --ator sub-crit-g --tarefa T-320 --reservar` e a reserva so passou depois que eu confirmei as propostas (`propor.js confirmar --aceitar 1,2`): T-321 criada (busca externa com denominador para o criterio 5); a proposta 2 vira OP `defeito` pelo rito; a 3 recusada (causa nao medida, [juizo] do proprio executor, nao nasce de um resultado que mude conclusao).

Veredito: criterios de morte 1, 2 e 3 **nao disparam**, e a metade logica do criterio 4 nao achou furo. O criterio 5 continua nao medido (T-321). Nada disto promove claim nem prova omega <= 114: e resultado computacional R1.

## Achados

1. **menor — cota a priori de arredondamento assenta em teorema nao lido.** `resultado.md` §4.1 usa o erro retroativo da Cholesky (Higham, Teorema 10.3) com marcador `[hipotese — NAO LIDO: enunciado de memoria]`. A cota a posteriori (`F = L L^T - A` avaliado em dupla-dupla, sem teorema) cobre so os 31 + 8 nos reexecutados; para os outros 48399 nos theta a margem de arredondamento segue `[hipotese]`, condicional a (ii) Cholesky ter completado de fato no no e (iii) a estrutura de M. O executor diz isso (§4.2, ultimo paragrafo) e eu confirmo. Efeito: nao altera o veredito dos criterios 1 a 3, mas qualquer texto downstream nao pode escrever "48438 nos certificados" sem a condicional. Menor conserto: citar a frase condicional em qualquer sintese que use o numero, ou ler o enunciado e trocar o marcador por `[LIDO — ...]`.
2. **menor — 31 de 31 e 41 de 41 nao sao taxa.** A amostra e estratificada e carrega os nos de menor folga e os maiores (§3, `[juizo]`); a regra dos tres (0.0968 com n=31 e 0.0417 com n=72) so vale para amostra uniforme, o que o proprio texto nega. Tambem: a reexecucao com mesma semente e deterministica, entao ela prova que o codigo regenera o que gravou, nao que o certificado e valido; o que prova validade e a Cholesky refeita mais a cota (a posteriori, nos 39 nos). O texto separa as duas coisas; o menor conserto e nao citar os 31/31 como evidencia de taxa de acerto da populacao. O TSV nao guarda o sucesso da Cholesky, so o rotulo `theta`, que o codigo (`processaNo`: `certificadoLimiar ? 'theta' : 'falhou'`) so atribui com Cholesky aprovada; a ponte rotulo-para-certificado e leitura de codigo, `[juizo]`, nao medicao.
3. **menor — pre-registro conferivel so por relato.** A declaracao diz que o TSV nao foi aberto antes (`declaracao-amostra.txt` l. 6) e o horario (12:40:12) vem do proprio arquivo; o mtime da declaracao e 12:40:18 (`ls --time-style=full-iso`), porque quatro anotacoes foram acrescentadas depois, o que o executor declara (§1). O `amostra.tsv` e de 12:40:44. A ordem esta correta e o sorteio e reproduzivel (semente 20261207); nao ha como provar o "nao abri o TSV". Menor conserto: nenhum alem de manter como `[relato]`.
4. **observacao — criterio 5 e proveniencia do grafo.** (a) A ausencia de teto publicado <= 114 nao esta estabelecida; a ultima busca registrada e de 2026-12-02 e `[NAO LIDO — so resultados de busca]` (`fronteira.md` §1); T-321 existe para isso, e a reivindicacao de delta nao pode passar da barra sem ela. (b) `dados/C1000.9.clq` tem os 1000 vertices e 450079 arestas publicados (meu `crit.js`: `arestas 450079`), mas a igualdade com o arquivo DIMACS e por contagem e relato do `.meta.md`; o executor nao tinha como conferir contra a fonte. (c) `rodada-alvo115.log` nao esta em nenhum commit (`.gitignore:24`), e a linha `FIM alvo 115` do relatorio nao foi conferida pelo executor; minha varredura do TSV reproduz as contagens do `FIM` (o `FIM` do relatorio e a `conferencia-propria.saida.txt` do executor dao as mesmas cinco contagens; o meu `crit.js` so recontou os 1000 nos de vertice: `{grande 77, falhou 11, theta 619, dsatur 173, livre 120}`), de modo que o log nao e mais necessario para o resultado estrutural. Isto nao e achado de mérito, e vira oportunidade (a 2 do executor, ja encaminhada).

Nenhum achado bloqueante nem `maior`: a conclusao `resultado.md` (criterios 1, 2, 3 nao disparados, R1, nenhuma promocao) cabe na evidencia; o executor declarou cada limite que eu achei.

## Explicação rival

Rival mais barato, em duas partes.
(R1) *"Reexecutar com a mesma semente e o mesmo codigo regenera o mesmo lambda por determinismo, seja o certificado valido ou nao; os 31 de 31 nao dizem nada"*. Excluida em parte: a validade do certificado nao vem do lambda igual, vem da Cholesky completa mais a cota; o executor mede em cada um dos 39 nos `F = L L^T - A` por produto exato com razao margem/cota minima 7.7e+7 (`cota-amostra.resumo.txt`), e eu regenerei a tabela com o codigo entregue (diff vazio). Nao excluida para a populacao: so os 39 nos tem a cota a posteriori (achado 1).
(R2) *"A conferencia estrutural concorda com `conferir.saida.txt` porque ambas leem o mesmo TSV e o mesmo argumento, e o erro estaria no argumento"*. Excluida para o argumento por: derivacao acima, controle de cobertura do executor (30 de 30 grafos pequenos com omega exato: a mesma travessia cobre com alvo omega+1 e nao cobre com alvo omega) e meu `crit.js` independente de codigo. Nao excluida: que o grafo do arquivo seja o C1000.9 oficial (achado 4b), que e premissa e nao medicao.

## O que não caiu

- A cadeia primeiro-vertice (a = 113 na raiz, 112 nos filhos) e o lema theta: sem furo.
- 75314 nos exigidos, todos com linha, nenhum fora da arvore, coerencia de saida em todos (executor e meu `crit.js`, independentes).
- Reexecucao pelo lab de 3 nos de menor folga e pelo executor de 31 nos: lambda e iteracoes iguais; a regeneracao da tabela de cota pelo codigo entregue e identica.
- Sete mutacoes do TSV (7 de 7 detectadas) e controle de cobertura (30 de 30) do instrumento do executor; controles de cota C1 a C5.
- A honestidade de escopo do relatorio (R1, `em_teste`, sem claim, criterios 4/5 nao medidos).

## Oportunidades

- A proposta 1 do executor virou T-321 (busca externa com denominador, criterio 5); a proposta 3 recusada; a proposta 2 (defeito de `fontes-tNNN` com arquivo ignorado pelo Git) segue para registro como OP `defeito` pelo protocolo.
- `[hipotese]`: ler o enunciado do erro retroativo da Cholesky (Higham 10.3) e do teste de Rump 2006 fecharia o achado 1; e custo de leitura, nao experimento.
- `[hipotese]`: aplicar a cota a posteriori a mais nos (a rodada completa custa ~34 h segundo o relatorio) mudaria o status do achado 1 de condicional para medido em toda a populacao; fica como oportunidade, nao como condicao deste parecer.
