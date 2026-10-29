---
id: LAB-CLIQUE-MAXIMO-ESPACOS
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem: ordem do dono em chat, 2026-10-29: salvar documentacao do experimento e do que foi descoberto
criado_em: 2026-10-29
atualizado_em: 2026-10-29
---

# LAB-CLIQUE-MAXIMO-ESPACOS — clique-maximo-espacos

## Objeto

Em que nível L da escada de filtros (vértices L=1, arestas L=2, triângulos L=3, ...) o filtro de L-cliques, combinado com um clique guloso, já prova o clique máximo omega de cada família de grafos — e quanto custa cada nível. Pergunta de partida do Guilherme: vértices, arestas e cliques são a mesma informação (o mesmo número N, um bit por par) vista em espaços diferentes.

## O que este lab NÃO é

Não é o clique máximo em grafos de Paley (LAB-RAMSEY-PALEY-CLIQUE); não é o déficit de cliques no TCG (linha H5/delta_k arquivada); não é o invariante de isomorfismo por descritor local (LAB-RAMSEY-ISOMORFISMO-5V); não é tentativa de provar P=NP: o problema de decisão do clique é NP-completo e a escada termina em força bruta no nível k-1.

## Herança

Sessão de chat com o dono em 2026-10-29 (página de cliques em duas cores e oito experimentos exploratórios). Os scripts e o relatório estão em experimentos/ e relatorio-2026-10-29.md, nesta pasta. Nada aqui passou por crítico nem integrador.

## Critério de encerramento

Encerra por resolvida se, para cada família testada (G(n,p) esparso e denso, clique plantado), houver nível mínimo L medido em n crescente com controle de força bruta, ou prova de que nenhum nível fixo basta. Encerra por superada se a escada coincidir integralmente com nucleus decomposition (Sariyüce et al., 2015) depois de leitura do texto completo e sem nada a acrescentar. Encerra por abandonada se o custo do nível 4 inviabilizar n>=30 denso e nenhuma rota analítica o substituir.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

## Dados a conferir

<!-- artefatos que este lab produziu e que ainda não foram verificados. -->
