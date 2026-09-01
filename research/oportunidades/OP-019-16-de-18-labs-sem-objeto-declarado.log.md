---
id: research.historico.oportunidades-op-019-16-de-18-labs-sem-objeto-declarado
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-019-16-de-18-labs-sem-objeto-declarado.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Histórico — OP-019-16-de-18-labs-sem-objeto-declarado.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-12 | sistema | retrospectiva:labs-sem-objeto (2026-08-12) | criacao | limiar 'labs-sem-objeto' cruzado na retrospectiva de 2026-08-12: o achado precisava virar fila, e projecao nao e fila | c5de4341f73f |
| 2 | 2026-08-12 | arquiteto | ajuste do papel no planejador | correcao | faltava declarar o papel: formular objeto de lab e ato de diretor, e sem o campo o planejador criaria tarefa de agente-cientifico que bloquearia por falta de autoridade | ab747b4fc068 |
| 3 | 2026-08-12 | arquiteto | alinhamento triagem/criacao | extensao | faltava criterio de morte, que a triagem so exigia de tipo pesquisa e a criacao exige de todos: a candidata passava na triagem e era recusada na criacao, e nunca virava tarefa | 574809f06509 |
| 4 | 2026-08-12 | planejador | planejar.js | reclassificacao | aceita pelo planejador e encaminhada para T-034; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 0f5b4a167266 |
| 5 | undefined | arquiteto | reparo do defeito de marcarEmTarefa | correcao | a entrada anterior foi gravada com tipo_mudanca invalido ('undefined') por marcarEmTarefa nao passar o tipo; o campo foi reparado para 'reclassificacao' e a ferramenta corrigida — o ato registrado na entrada anterior continua valendo | 0f5b4a167266 |
| 6 | 2026-09-01 | sistema | oportunidades.js encerrar | reclassificacao | OP-019 resolvida por T-034 e integracoes posteriores: dos 16 labs-alvo, 14 receberam objeto formulado; os dois sem material suficiente mantiveram 'Objeto nao declarado' e estao encerrados. retrospectiva.js mede hoje 18 labs, 9 abertos e 2 sem objeto, ambos terminais; nenhum lab vivo permanece sem objeto | 80af7fbfc887 |
