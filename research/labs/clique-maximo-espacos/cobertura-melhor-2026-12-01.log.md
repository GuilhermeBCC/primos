---
id: research.historico.labs-clique-maximo-espacos-cobertura-melhor-2026-12-01
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/cobertura-melhor-2026-12-01.md
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# Histórico — cobertura-melhor-2026-12-01.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | criacao | Guilherme pediu para fechar as classes indecididas, começando pela união de cliques. cobertura-melhor.js: cota de cima por cobertura de conjuntos com 8 colorações, piso por pares que se excluem (\|F\| − ν), e construção por arranjo de cobertura para a união de cliques. 36/36 exatas, 7 fechadas; cografo, intervalo, split e limiar ficam provadamente caros; união de cliques sublinear medido; bipartido, grade e esparso abertos. α conferidos iguais à rodada anterior (36/36). | 0c3b3335d61c |
| 2 | 2026-12-01 | arquiteto | revisão adversarial (subagente revisor, 2026-12-01) | correcao | Revisão adversarial: números e matemática do piso confirmados (reexecução completa e força bruta n=5..8); corrigidos escopo (pisos valem para k_pequeno da codificação A1), critério de 'cara' declarado (piso ≥ n), split/limiar/co-intervalo/aleatório rebaixados a indício, argumento do piso completado (grafo H e primos pequenos distintos), tendência +21/+34 substituída pela lista completa de acréscimos, estimativa de arranjo revista para log t, piso da união agora calculado em t=4 e herdado por monotonicidade, reprodutibilidade (Node v26.7.0, semente 7919) e limite da conferência por cmp | f233d0b5ceb1 |
| 3 | 2026-12-01 | arquiteto | revisão adversarial (subagente revisor, 2026-12-01) | correcao | Afirmação 'conferidos com os mesmos α' ganha os comandos que a sustentam (§2.10): 6/6 α em n≈48 contra a tabela de classes-primos-pequenos, 2/2 contra reexecução parcial, 36/36 entre as duas execuções de cobertura-melhor feitas pelo revisor. | 4d7cec0b80cf |
| 4 | 2026-12-01 | arquiteto | exato-abertas-2026-12-01 | extensao | cobertura-melhor.js passou a exportar gulosaAleatoria, coberturaConjuntos, codifica, pisoExclusao e arranjo, com os pontos de entrada sob require.main; saída de node experimentos/cobertura-melhor.js 1 idêntica byte a byte (cmp). Usado por exato-abertas.js. | 4d7cec0b80cf |
| 5 | 2026-12-01 | arquiteto | exato-abertas-2026-12-01 | correcao | Nota na Leitura 3: todo bipartido tem k* ≤ n/2 (construção direta), então o 31 do bipartido em n=48 cai para 24; grade e ciclo fechados como Θ(log n) no relatório seguinte. Texto original mantido. | 90e01c31da01 |
| 6 | 2026-12-02 | arquiteto | uniao-cliques-log-2026-12-02 | extensao | Nota na Leitura 2: a pergunta aberta (união de cliques logarítmica ou só sublinear) foi respondida — Θ(log n) por piso de Bollobás e teto probabilístico. Texto original mantido. | 3df874975552 |
