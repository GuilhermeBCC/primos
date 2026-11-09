---
id: research.historico.labs-clique-maximo-espacos-claims-certas-2026-11-03
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/claims-certas-2026-11-03.md
criado_em: 2026-11-03
atualizado_em: 2026-11-03
---

# Histórico — claims-certas-2026-11-03.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | criacao | pedido do Guilherme: cercar o clique maximo levantando primeiro todas as claims de que temos certeza; junta provado, medido (com script) e literatura (NAO LIDO) do lab | 233c7da9937b |
| 2 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | acrescenta 'Primeiro cerco': mapa-obstrucoes.js mostra que ate 8 vertices cores+descascar 1 prova tudo, que todo chi>omega ate 7v tem buraco impar, e que a obstrucao minima achada e a juncao de C5 (defeitos pequenos que somam) | 056a47ceeff6 |
| 3 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | acrescenta 'Regra das pecas': pedido do Guilherme de descontar o excesso de cada buraco impar; pecas-pequenas.js torna exatas as juncoes puras de C5 e derruba quase tudo no nivel 1, menos 8 C5 sem 20 arestas (pecas nascem misturadas) | 3464baa818fb |
| 4 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | acrescenta 'Pecas pelos buracos impares': pecas-buracos.js resolve as juncoes de C5 perturbadas, mas fica pior em sorteados e na juncao de 3 Grotzsch; o menor dos dois tetos provou todos os casos medidos no nivel 1 | b8133397383b |
| 5 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | acrescenta 'Buracos sobrepostos e antiburacos': pecas-sobrepostos.js mostra que buracos sobrepostos nao derrubam a regra, antiburacos empilhados derrubam, e com antiburacos como pecas todas as construcoes foram provadas | 805bcfc7debb |
| 6 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | acrescenta §11: buracos longos caem no teto de três, antiburacos longos (C11, C13) resistem; saída de experimentos/pecas-longos.js | 805bcfc7debb |
| 7 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | acrescenta §12: antiburacos de qualquer tamanho achados pelo complemento fecham as junções de C̄11 e C̄13 (M25); custo da busca explode no complemento denso (M26); saída de experimentos/antiburacos-qualquer.js | 164fb40d4858 |
| 8 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | acrescenta §13: um buraco por vez prova as junções com dezenas de nós em vez de milhares (M27), mas em sorteados densos peça por defeito sai pior que cor (M28); saída de experimentos/um-por-vez.js | c9705af4dabf |
| 9 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | acrescenta §14: peça só quando baixa o teto fica sempre ≤ cores e conserta M28 (M29, M30); nota de correção em §13: a junção de 3 Grötzsch não estava aberta na regra combinada (§8 já dava sobra 0); saída de experimentos/peca-barata.js | bfb778b9a710 |
| 10 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | acrescenta §15: fábrica grande acha G(60,0.7) e junções de Grötzsch em n=50,60 que escapam do nível 1 da regra combinada (M31); vizinhanças mostram que o teto precisa ser exato e a folga cresce com n (M32); saídas de experimentos/fabrica-grande.js e vizinhanca-densa.js | 53905371c921 |
| 11 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | acrescenta §16: nível 2 fecha os que escaparam do nível 1 (M33), busca comum ganha no relógio hoje (M34) mas cresce 21,5x por 10 vértices na junção de Grötzsch (M35); nota de correção em §15: a tabela de vizinhanças mede só a primeira passada; saída de experimentos/nivel-dois.js | 55889251230e |
| 12 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | acrescenta §17: Grötzsch com 5, 6, 7 cópias; o cruzamento previsto em M35 (n≈70) não veio (M36), a distância encolhe 8,5x→5,1x→3,3x (M37), nível 2 fecha n=77 (M38); saída de experimentos/nivel-dois.js modo grotzsch | 40b6f06ddb9e |
| 13 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | acrescenta §18: em n=88 o descascar de nível 2 ganha da busca comum (19,0x no relógio, 7,1x corrigido por nós) (M39); busca comum cresce 26,5x em nós e nível 2 só 1,05x (M40); saída de experimentos/nivel-dois.js grotzsch 8 | aa50b86edfb5 |
| 14 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | acrescenta §19: corrida entre busca comum e descascar acompanha o melhor dos dois em 8 famílias (M41), preço medido de 1,28x no descascar (M42), clique guloso achou ω em n=88 (M43); saída de experimentos/corrida.js | b4b85fd3ba55 |
| 15 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | §20: caça ao nível 3 (nivel-tres.js); junção pura de Grötzsch t=6,7 pede nível >= 3; sorteados densos fecham no nível 2; junções perturbadas t=9,10 em aberto | ae5d7ce9fd70 |
| 16 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | §21: teto com complemento partido (complemento-partido.js); junções puras de Grötzsch t=6..20 provadas pelo teto; perturbadas t=9,10 seguem abertas; versão sem mínimo afrouxa o teto | 8ce7e8aa6739 |
| 17 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | §22: teto partido com mínimo (MINIMO=1); junção perturbada de 9 Grötzsch provada ω=18; t=10 segue aberta sem mudança | 934478245143 |
| 18 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | §23: certificado por peças sem triângulo prova ω=20 na junção perturbada de 10 Grötzsch (omega-dez-grotzsch.js); logo o nível 2 falha de verdade ali | 278909f9e02b |
| 19 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | §24: teto por peças sem triângulo (pecas-sem-triangulo.js) fecha a junção perturbada de 10 Grötzsch no nível 2 e a de 9 no nível 1; rótulos embaralhados | 38e7f52f4498 |
| 20 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | correcao | §24: retira 'cerca de 0,8 h', duração total sem fonte regenerável | 30663631bc74 |
| 21 | 2026-11-05 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | §25: teto por peças sem K4 (pecas-sem-k4.js); junções de M(M(C̄7)) pedem nível >= 3 no teto da §24 e caem pelo teto sem K4 | c8062fc92265 |
| 22 | 2026-11-05 | arquiteto | ordem do dono em chat, 2026-11-05 | extensao | §26: custo do degrau r (custo-degrau.js); exato e barato nas junções de Mycielski; no denso as peças crescem até a busca exata | 15bc8d02ccc5 |
| 23 | 2026-11-05 | arquiteto | ordem do dono em chat, 2026-11-05 | extensao | §27: escada adaptativa no descascar (escada-adaptativa.js); fecha todas as famílias §20-§26 no nível 1 ou pelo teto, exceto G(80,0.75) no nível 2; tFinal junto só piora | e9ed2ec32901 |
| 24 | 2026-11-05 | arquiteto | ordem do dono em chat, 2026-11-05 | correcao | §27 M70: faixa de lentidão corrigida de 10×–99× para 5×–99× (conta: 27077/2631, 70677/14547, 27134/274, (35012+145516)/(419+2207)) | d4d0a04bb18d |
| 25 | 2026-11-05 | arquiteto | ordem do dono em chat, 2026-11-05 | extensao | §28: caça contra a escada (cacar-escada.js); escada não erra, mas perde custo para a busca comum em sorteados densos (até ~1918× no tempo); clique camuflado não engana | 79bfe974eeaa |
| 26 | 2026-11-05 | arquiteto | ordem do dono em chat, 2026-11-05 | extensao | §29: corrida escada × busca comum (corrida-escada.js); nenhum grafo lento para os dois; busca comum muito sensível à ordem dos rótulos (~39237× na junção de 8 Grötzsch) | 8baa09cd019e |
| 27 | 2026-11-05 | arquiteto | ordem do dono em chat, 2026-11-05 | extensao | acrescenta §30: busca comum em 8 ordens nas juncoes de Grotzsch t=5..10 e em G(100,0.85), G(120,0.8), com experimentos/ordens-busca.js; separa efeito da ordem (montagem e a pior) do efeito da familia (em t=10, 6 de 8 ordens estouram o CAP); troca o item do proximo passo ja feito | d70273e66871 |
| 28 | 2026-11-06 | arquiteto | ordem do dono em chat, 2026-11-06 | extensao | acrescenta §31: corrida busca comum em grau decrescente contra a escada, juncoes de Grotzsch t=10..16, com experimentos/corrida-grau.js; t=13 rodado de novo apos hibernacao; t=16 lento para os dois em 30 min; atualiza proximo passo | d8c1706280a0 |
| 29 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-06 | extensao | nota datada na §31 sobre a M83: t=16 com limite de 4 h, escada prova omega=32 so pelo teto em 1,94 h, busca comum para no limite; t=16 nao e lento para os dois; atualiza proximo passo | 215c3114d629 |
| 30 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | acrescenta §32: perfil do teto da escada com experimentos/custo-teto-escada.js em t=10..16; no t=16 o teto 32 sai em r=10 e os degraus r=11,12 gastam 95,5% do tempo pela regra dois-sem-ganho; propoe parar no alvo k | e810c303db6e |
| 31 | 2026-11-09 | arquiteto | ordem do dono em chat, 2026-11-09 | extensao | acrescenta §33: escada com alvo (experimentos/escada-alvo.js), t=10..16 com e sem alvo; mesmos vereditos; t=16 cai de 6995004 para 197620 ms; atualiza proximo passo | 197f4887ac1c |
| 32 | 2026-11-09 | arquiteto | ordem do dono em chat, 2026-11-09 | extensao | acrescenta §34: escada com alvo nos sorteados densos e no plantado, com e sem alvo e contra a busca comum; alvo quase nao ajuda (0,98x a 1,17x); busca comum ganha por 67x a 2154x; atualiza proximo passo | 80b5535ad52f |
| 33 | 2026-11-09 | arquiteto | ordem do dono em chat, 2026-11-09 | extensao | acrescenta §35: regra k+1 vivos que formam clique da omega=k+1, com prova curta; no plantado os 26 vivos sao o clique plantado (confirma M73); atualiza proximo passo | 12bba48de528 |
| 34 | 2026-11-09 | arquiteto | ordem do dono em chat, 2026-11-09 | extensao | acrescenta §36: busca comum so nos vivos do descascar (NUCLEO=1/2 em escada-alvo.js); 1,9x a 40,7x mais rapido que o nivel 2; nos densos o nivel 1 nao mata nada e o nucleo e o grafo todo; atualiza proximo passo | dd75ac6abb3d |
| 35 | 2026-11-09 | arquiteto | ordem do dono em chat, 2026-11-09 | extensao | acrescenta §37: nivel 1 que desiste apos 10 testes sem morte (CEDO em escada-alvo.js); ajuda nos densos, mas erra na juncao t=10 (106x mais lento); exemplo de L4; atualiza proximo passo para corrida final | 1e0eafc49713 |
