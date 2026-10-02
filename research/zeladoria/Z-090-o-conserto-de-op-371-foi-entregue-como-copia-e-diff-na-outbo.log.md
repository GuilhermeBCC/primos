---
id: research.historico.zeladoria-z-090-o-conserto-de-op-371-foi-entregue-como-copia-e-diff-na-outbo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-090-o-conserto-de-op-371-foi-entregue-como-copia-e-diff-na-outbo.md
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# Histórico — Z-090-o-conserto-de-op-371-foi-entregue-como-copia-e-diff-na-outbo.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-02 | sistema | T-072 / PROP-T-072 proposta 7 (agente-1), confirmada por agente-2 como revisor-critico | criacao | achado em T-072 / PROP-T-072 proposta 7 (agente-1), confirmada por agente-2 como revisor-critico: o conserto de OP-371 foi entregue como copia e diff na outbox de T-072 e nao esta aplicado: research/ferramentas/retrospectiva.js vivo (sha256sum aa593055) segue com severidade media em gargalo-espera-recente na linha 718 (grep -n), dentro de EMITEM; e o comentario da copia precisa de escopo antes de ir ao vivo (RC-T-072-r2) | 1c7bcf82d697 |
| 2 | 2026-10-02 | revisor-critico | T-072 / RC-T-072-r2 | extensao | corpo preenchido no encaminhamento da proposta 7: o item nasceu em modelo; entram arquivo e linha do defeito, o resultado da sonda sobre a copia, o segundo defeito (comentario sem escopo, achado 1 do parecer) e o conserto em tres passos, com a suite declarada como nao rodada | 6f4dc4ba3712 |
| 3 | 2026-10-02 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-3: Diff de T-072 aplicado ao vivo: com sha256sum do vivo em aa593055 (igual a base), 'patch -p1 < research/tarefas/T-072/outbox/tabelas/retrospectiva-diff.txt' levou research/ferramentas/retrospectiva.js a 193cf91a ('cmp' com outbox/codigo/retrospectiva.js saiu igual); em seguida o comentario das linhas 712-717 recebeu o escopo pedido pelo achado 1 de RC-T-072-r2 ('o unico disparo fora da amostra de RES-T-072 (seis instantes, ate 2026-08-24) era'), e o vivo ficou em 58f89ff42299. 'grep -n' mostra severidade baixa na linha 724 e EMITEM={alta,media} na 794; 'node --check' saiu com 0; 'node --test research/testes/operacao.test.js' saiu com 0, 193 testes, 193 pass, 0 fail. Declarado: agente-3 escreveu RC-T-072 (primeira volta) e reabriu T-072 como diretor; aqui so aplicou o diff do executor agente-1, com merito julgado por agente-2. T-072 estava em_conformidade (nao concluida) no ato; a aplicacao nao julga a conformidade da entrega, e o vivo deixou de ser igual a base aa593055 que o evento 000022 cita. | f31c86e87d5c |
