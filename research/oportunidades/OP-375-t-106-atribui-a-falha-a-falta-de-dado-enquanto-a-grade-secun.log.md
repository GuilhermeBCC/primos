---
id: research.historico.oportunidades-op-375-t-106-atribui-a-falha-a-falta-de-dado-enquanto-a-grade-secun
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-375-t-106-atribui-a-falha-a-falta-de-dado-enquanto-a-grade-secun.md
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# Histórico — OP-375-t-106-atribui-a-falha-a-falta-de-dado-enquanto-a-grade-secun.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-24 | sistema | T-106 / RC-T-106 | criacao | achado em T-106 / RC-T-106: T-106 atribui a falha a falta de dado enquanto a grade secundaria e a serie de fechamentos apontam granularidade em lote | 7333f841991d |
| 2 | 2026-08-24 | revisor-critico | T-106 | correcao | preenchimento do achado bloqueante de RC-T-106 com a medicao existente, o menor conserto e a busca de duplicata | 82f086a796d6 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 09e03b9691f2 |
| 4 | 2026-09-01 | planejador | OP-375, triagem em 2026-09-01 | reclassificacao | parcialmente consertada: corrigido o comentario compartilhado de retrospectiva.js; o resto e outbox de T-106, tarefa bloqueada em reescopo proprio, fora do escopo desta rodada | d8303e172b8d |
| 5 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-106/outbox/resultado.md — revisor-integrador-enc-1210-B: (a) node research/tarefas/T-106/outbox/codigo/confere_varredura.js -> 'W com mediana recalculada abaixo de 10: 0.5, 1 (2 de 7)', grade secundaria medianas 3 (0,5d) e 6 (1d), serie n(0,5d) 3/7/6/7/8/9/6/3/6/3/0x10/15, 28 linhas lidas, 0 divergencias, exit 0 => criterio de morte da OP nao disparou (nem a grade secundaria levanta 0,5d/1d acima de 10, nem a assinatura de dez zeros + salto para 15 falta nos dados); (b) grep -n -i 'falta de dado' resultado.md -> secoes 3 (titulo l.230) e 10 agora dizem 'a causa medida e a grade, e nao falta de dado'/'por criterio de morte', e o comentario de LIMIARES.janelaRecenteDias em retrospectiva.js l.89-98 abre com 'CORRIGIDO 2026-09-01 (OP-375...) a causa NAO e falta de dado'; os tres lugares que a OP nomeia foram trocados. RESSALVA REAL (lida em RC-T-106-r2 achado 1, maior): o mecanismo 'lote' substituto e especifico demais para W=0,5d (a taxa 7,6-9,1/dia basta); isso e outro defeito, encaminhado a Z-089/OP-809 e OP-808, e nao reabre a pergunta de OP-375 (retirar a causa 'falta de dado'). T-106 esta falhou (terminal; nenhuma tarefa derivada em curso). Artefato produzido por agente-2 (outbox de T-106) e pelo planejador (comentario, 2026-09-01); encerrador distinto. | 81cb755a1959 |
