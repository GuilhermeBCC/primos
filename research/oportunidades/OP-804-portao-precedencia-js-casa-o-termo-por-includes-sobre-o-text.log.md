---
id: research.historico.oportunidades-op-804-portao-precedencia-js-casa-o-termo-por-includes-sobre-o-text
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-804-portao-precedencia-js-casa-o-termo-por-includes-sobre-o-text.md
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# Histórico — OP-804-portao-precedencia-js-casa-o-termo-por-includes-sobre-o-text.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-02 | sistema | T-092 outbox/propostas.md proposta 7 (executor agente-2, segunda volta), confirmada por agente-1 como revisor-critico em 2026-10-02 | criacao | achado em T-092 outbox/propostas.md proposta 7 (executor agente-2, segunda volta), confirmada por agente-1 como revisor-critico em 2026-10-02: portao-precedencia.js casa o termo por includes() sobre o texto normalizado, sem fronteira de token (linha 69, grep -n 'includes(' research/ferramentas/portao-precedencia.js): MAX_P vira 'max p', prefixo de 'max psi', e devolve 1 hit falso em REGISTRY.md:157 (C-111), reproduzido em 2026-10-02 com buscar --termo MAX_P sobre a copia congelada no bundle de T-092 | 38306290efef |
| 2 | 2026-10-02 | revisor-critico | T-092, confirmacao da proposta 7 por agente-1 | extensao | corpo preenchido no mesmo ato da criacao: a ferramenta cria o esqueleto vazio e pede o corpo antes da triagem; entram a frase falseavel e o criterio de morte do executor, a reproducao do hit falso feita na confirmacao e a busca de duplicata com os dois grep nomeados | 33920db9e5e8 |
| 3 | 2026-10-02 | planejador | triagem por planejador-g1, rodada 2026-10-02 | reclassificacao | triada por planejador-g1; aceita pelo planejador e encaminhada para T-214; defeito de ferramenta com conserto inteiro nomeado e criterio de morte que pode mandar nao instalar; papel zelador no molde de T-209/T-210 | ae0cb8e45ec5 |
| 4 | 2026-10-04 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-214/outbox/resultado.md — T-214 concluida (evento 000016, agente-3): fronteira de token instalada nas duas comparacoes de portao-precedencia.js (vivo 107a90fe...); buscar MAX_P sobre o REGISTRY congelado de T-092 da total_hits 0 e o controle C-013 passa; os 10 demais hits de T-092 reaparecem; teste OP-804 em operacao.test.js passa. Limites encaminhados em OP-824 (LaTeX colado) e OP-825 (flexoes) | 70b5eca879c2 |
