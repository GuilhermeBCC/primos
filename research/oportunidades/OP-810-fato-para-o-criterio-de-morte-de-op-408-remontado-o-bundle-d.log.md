---
id: research.historico.oportunidades-op-810-fato-para-o-criterio-de-morte-de-op-408-remontado-o-bundle-d
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-810-fato-para-o-criterio-de-morte-de-op-408-remontado-o-bundle-d.md
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# Histórico — OP-810-fato-para-o-criterio-de-morte-de-op-408-remontado-o-bundle-d.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-02 | sistema | T-072 / PROP-T-072 proposta 6 (agente-1), confirmada por agente-2 como revisor-critico | criacao | achado em T-072 / PROP-T-072 proposta 6 (agente-1), confirmada por agente-2 como revisor-critico: fato para o criterio de morte de OP-408: remontado o bundle de T-072 sobre o fonte vivo, o congelado novo (aa593055) difere do antigo (f565a7a6) em uma linha dentro da definicao de gargalo-espera-recente (campo papel_alvo, commit 1c3e62a8 de Z-043) e a linha de EMITEM sai igual; reproduzido por diff sobre git show 139eb3a3 | 11a0c6db0103 |
| 2 | 2026-10-02 | revisor-critico | T-072 / RC-T-072-r2 | extensao | corpo preenchido no encaminhamento da proposta 6: a OP nasceu com as secoes em modelo e o curador precisa do fato reproduzido por comando (dois hunks, um dentro da definicao; EMITEM igual) e das duas leituras do criterio de morte de OP-408 antes de triar | fd7b8df5eea3 |
| 3 | 2026-10-02 | planejador | triagem por planejador-g1, rodada 2026-10-02 | reclassificacao | triada por planejador-g1; aceita sem tarefa: a leitura pedida foi feita e gravada como nota na Decisao de OP-408; falta so o encerramento, que nao e do planejador | 280e81643256 |
| 4 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/oportunidades/OP-408-a-guarda-de-sha256-do-bundle-congela-o-fonte-compartilhado-i.md — revisor-integrador-enc-1210-C: git show 139eb3a3:...T-072/bundle/arquivos/research/ferramentas/retrospectiva.js \| sha256sum -> f565a7a6; sha256sum do congelado novo -> aa593055; diff das linhas de chave gargalo-espera-recente -> uma linha difere (campo papel_alvo planejador, commit 1c3e62a8 de Z-043 por git log -S); diff de const EMITEM -> vazio (EMITEM_IGUAL); grep -m1 estado: em OP-408 -> aceita (criterio de morte desta OP nao disparou). A leitura do fato contra o criterio de OP-408 que a OP pedia esta gravada na nota datada de 2026-10-02 (linha 105 da Decisao de OP-408, planejador-g1, com os mesmos comandos). Ressalva: OP-408 continua aceita e seu rotulo final nao foi decidido aqui. Artefato (nota) produzido por planejador-g1; encerrador distinto. | 5706dfecea08 |
