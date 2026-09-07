---
id: research.historico.ferramentas-harness-proveniencia
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/ferramentas/harness/PROVENIENCIA.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — PROVENIENCIA.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | agente-cientifico | copia congelada do motor | criacao | motor de grafo de solucao congelado do commit e2a5a4e de descobrir-algo-novo porque a OP-107 bloqueava toda promocao por falta de artefato regeneravel neste repositorio | e0f625ad5214 |
| 2 | 2026-08-26 | agente-cientifico | edicao manual | correcao | o manifesto repetia o engine_sha256 na prosa, e valor copiado em dois lugares diverge: o subcomando motor --atualizar so reescreve o bloco marcado, entao a copia da prosa ficaria mentindo depois de qualquer atualizacao | 7f443e14f40a |
| 3 | 2026-08-27 | agente-cientifico | execucoes.js motor | correcao | versao v002-8cb73abe9d6f congelada do commit cbd589c3fd1e da origem e adotada como corrente: as versoes anteriores continuam no disco porque sao elas que produziram os vereditos ja registrados | ebe072900556 |
| 4 | 2026-08-27 | agente-cientifico | execucoes.js motor | correcao | versao corrente passa a v001-9d1da09bef44 por escolha explicita: execucoes novas passam a rodar nela, e as antigas continuam validas na versao em que rodaram | d065996e8de2 |
| 5 | 2026-08-27 | agente-cientifico | execucoes.js motor | correcao | versao v002-8cb73abe9d6f removida: nenhuma execucao registrada a citava, entao guarda-la so ocupava disco | ff42d342f919 |
