---
id: research.historico.governanca-protocolos-historico-de-arquivo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/protocolos/historico-de-arquivo.md
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Histórico — historico-de-arquivo.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-05 | arquiteto | adicao-arquitetural-05ago | criacao | o diff mostra o que mudou, mas o porque nao era registrado em lugar nenhum | 451efb61d5a7 |
| 2 | 2026-08-05 | arquiteto | adicao-arquitetural-05ago | extensao | evento imutavel e tarefa.md ja tem historia por construcao; exigir log companheiro seria escrituracao dupla | c7598cdec40e |
| 3 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | 2b74778742f4 |
| 4 | 2026-09-14 | arquiteto | OP-665 | extensao | OP-665 mantinha aberta a pergunta se acrescentar registro operacional exige um nono tipo. Clarificado que extensao cobre tanto preencher corpo quanto acrescentar secao, e motivo distingue a causa; a lista de tipos e a regra append-only permanecem intactas. Nenhum parecer foi alterado. | 083d8233387a |
| 5 | 2026-09-14 | arquiteto | OP-665 | correcao | Retirada da clarificacao adicionada na entrada 4: faltou o rito de nivel 2 com atores distintos. O texto permanece proposta na OP-665 reaberta, sem apagar o registro do ato prematuro. | 65b6f57bf3f2 |
