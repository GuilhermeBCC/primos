---
id: research.historico.labs-clique-maximo-espacos-indice-por-arestas-2026-11-28
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/indice-por-arestas-2026-11-28.md
criado_em: 2026-11-28
atualizado_em: 2026-11-28
---

# Histórico — indice-por-arestas-2026-11-28.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-28 | arquiteto | pedido do Guilherme em chat (2026-11-28): achar a fórmula do índice do clique pelas arestas | criacao | Registra as fórmulas do combToIndex escritas pelas arestas (peso da corrente com a posição lida das descidas, forma telescopada, mudança de camada), a prova de que uma soma fixa por aresta não dá o índice denso para k>=3 e n-k>=3, e a ordem mínima de Möbius medida, com as correções do revisor adversarial. | 881f1e26c32d |
| 2 | 2026-11-30 | arquiteto | pedido do Guilherme em chat (2026-11-29): usar a fórmula das arestas na busca do clique | extensao | Acrescenta §10: a fórmula posta em três buscas exatas (A, B, C1), conferidas contra força bruta; o índice não muda o custo, e isso vale por construção (teste com índice trocado por lixo dá custo idêntico), como apontou o revisor adversarial; o que baixa o custo é o desenho da busca e a ordem dos vértices. Scripts copiados para experimentos/formula-arestas-busca/. | 92b65d5ff78b |
| 3 | 2026-11-30 | arquiteto | pedido do Guilherme em chat (2026-11-30, 'Sim, testar'): lembrar os conjuntos de candidatos na busca | extensao | Acrescenta §11: memo por conjunto de candidatos e poda pelo irmão nas buscas A, A-degen e MCQ. A primeira versão foi reprovada pelo revisor por aliasing no MCQ (irmão guardado encolhia); refeita com cópia e asserção de integridade, aprovada com correções pelo segundo revisor. Veredito por unidade (consultas e passos): memo quase não paga; poda pelo irmão nunca piora em consultas e baixa 13/47 em passos (irm1N), com ganho nos densos e nos gêmeos. Scripts copiados para experimentos/formula-arestas-busca/. | 0075eae96a83 |
| 4 | 2026-11-30 | arquiteto | pedido do Guilherme em chat (2026-11-30, 'Sim, medir'): poda pelo irmão sobre a busca A-degen | extensao | Acrescenta §11a: a A-degen já estava medida nas rodadas v4 revisadas; a tabela base a base tirada desses dados mostra 0 podas nos densos sem gêmeos (só custo de 1,1% a 2,8% em passos) e ganho só com gêmeos globais. Conclusão: o ganho da poda pelo irmão não se soma à melhor busca dos densos. Explicação do porquê fica como hipótese. | 2d0a1ca6a58a |
| 5 | 2026-11-30 | arquiteto | revisão da §11a (2026-11-30) | correcao | Aplica as correções do revisor: '0 podas' é soma na amostra inteira e só para irm1 em n=24..50; faixa de custo nomeia a forma; ganho em passos só com gêmeos globais e nem em todos, com ganhos pequenos em consultas sem gêmeos; juízo restrito aos densos com n>=40 sem gêmeos, onde a A-degen sem poda ganha do MCQ com poda. | ce271de7928a |
