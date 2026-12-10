---
id: research.historico.oportunidades-op-171-a-coluna-difference-do-csv-de-17-desvia-da-lei-exata-ate-2-2
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-171-a-coluna-difference-do-csv-de-17-desvia-da-lei-exata-ate-2-2.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-171-a-coluna-difference-do-csv-de-17-desvia-da-lei-exata-ate-2-2.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-063 | criacao | achado em T-063: a coluna Difference do CSV de 17 desvia da lei exata ate 2,2e-16 absoluto e 5,6e-11 relativo, e o "exatamente zero" da Rota 21 linha 66 e falso em 27 das 33 linhas do proprio CSV | 5f7db3b5e287 |
| 2 | 2026-08-18 | revisor-critico | T-063 | correcao | corpo preenchido por agente-1 no encaminhamento das propostas de T-063 (parecer RC-T-063): medicao da secao 7.1 reproduzida de forma independente (27 de 33 linhas, 2,2210e-16 absoluto, 5,6074e-11 em p=5 m=8), custo corrigido para declarar que o conserto textual toca obsidian e e do dono, e busca de duplicata refeita contra OP-160, OP-162 e OP-166 | 9ca813f77ea9 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 66f987c35ab3 |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Conserto de texto na Rota 21 toca fontes-legadas/ (ex-obsidian/), mesma razao declarada em OP-160/OP-162: e ato do dono, nao de agente. | b3e0c467e02d |
| 5 | 2026-08-31 | planejador | conferencia externa da varredura de 2026-08-31 | reclassificacao | reclassificacao de recusada para aceita: bloqueio e governanca real (escrita em fontes-legadas e exclusiva do dono, PAPEIS.md par.7), nao falta de vaga | 1478efa8352d |
| 6 | 2026-12-10 | planejador | oportunidades.js arquivar | reclassificacao | Alvo deixou de existir: a Rota 21 (21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md, linha 66 com 'exatamente zero') e o CSV kummer_asymptotic_valuation.csv sairam com legacy/ (commit 329f324e, 2026-08-26) e nao estao em fontes-legadas/. Reexecutar: git ls-files \| grep -v -E '^research/(tarefas\|oportunidades\|revisoes\|avaliacoes)/' \| grep -c -i -E '21_Rota_Teorema_Escala\|kummer_asymptotic_valuation\.csv' devolve 0 (controle: o mesmo comando com 24_Rota_Fatoracao_Central_Kummer_Preprint devolve 1); git log --diff-filter=D --format=%h -1 -- '*kummer_asymptotic_valuation.csv' devolve 329f324e. Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-171). | fcc7b81bfdf9 |
