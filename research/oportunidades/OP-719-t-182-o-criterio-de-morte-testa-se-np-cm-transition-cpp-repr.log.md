---
id: research.historico.oportunidades-op-719-t-182-o-criterio-de-morte-testa-se-np-cm-transition-cpp-repr
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-719-t-182-o-criterio-de-morte-testa-se-np-cm-transition-cpp-repr.md
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# Histórico — OP-719-t-182-o-criterio-de-morte-testa-se-np-cm-transition-cpp-repr.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-10 | sistema | RC-T-175 (agente-2, revisor-critico) | criacao | achado em RC-T-175 (agente-2, revisor-critico): T-182: o criterio de morte testa se np_cm_transition.cpp reproduz os numeros de 15/mai, nao se K_crit depende de B; k=6 e impossivel por Hasse para p ate 10^7 nas duas classes e a contagem esperada em k=5 nao-ressonante e menor que 1, entao reproduzir 5/4 ou 4/3 nao separa transicao de exaustao amostral | 1c7a839d0712 |
| 2 | 2026-09-10 | revisor-critico | RC-T-175 | extensao | corpo preenchido por agente-2: produtos e limite de Hasse, contagem esperada em k=5, criterio de morte em tres escalas de B e busca de duplicata | 38891d7e111b |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: pergunta K_crit contra B e legitima; espera T-182 concluir e o programa corrigido | 40bbcdee025a |
| 4 | 2026-09-24 | planejador | triagem por planejador-g1, ordem do dono 2026-09-24 | reclassificacao | triada por planejador-g1; nota: medida por T-182 outbox/resultado.md secao 4.5 (K_crit em 10 escalas de B); encerramento formal e do integrador | a5f5fd0412e4 |
| 5 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-182/outbox/resultado.md — revisor-integrador-enc-1210-C: recompilei exato_e_kcrit.cpp (g++ -O3) e rodei ./exato 10000000 200000 -> 'KCRIT B=1000 R=3 N=3; B=5000..10000000 R=4 N=3 (regra do fonte); maior k com contagem>0 vai de R=2/N=2 (B=1000) a R=5/N=4 (B=2e6..1e7)', identico a tabelas/saida_exato_e_kcrit.txt e a secao 4.5. Pergunta K_crit constante ou crescente em B respondida em 10 escalas: constante pela regra do fonte (morte da OP atingida nessa definicao), crescente pela regra do 5/4 (exaustao sobrevive); premissa dos q_k menores confirmada. Artefato produzido por sub-agente-3-u/agente-3 (T-182); encerrador distinto. | a9d0b93d5628 |
