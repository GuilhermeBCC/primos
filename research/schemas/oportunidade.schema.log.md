---
id: research.historico.schemas-oportunidade-schema
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/schemas/oportunidade.schema.md
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Histórico — oportunidade.schema.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-05 | arquiteto | adicao-arquitetural-05ago | criacao | sem schema, oportunidade recusada podia ficar sem motivo e travar a fila | 987095f0fab1 |
| 2 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | c412fbae2aa2 |
| 3 | 2026-09-07 | agente-cientifico | T-170 | extensao | DEC-006/T-170: enumeracao de estado ganha 'sem_desfecho' e a regra que exige nomear a tarefa que terminou sem resolver; a exigencia de artefato de 'encerrada' fica intacta | 54232c771da5 |
| 4 | 2026-09-07 | agente-cientifico | T-170 rodada 2 | correcao | RC-T-170 achado 3 mediu que a exigencia de T-NNN para sem_desfecho era satisfeita por acidente por 636 de 663 documentos do acervo: a regra cobrava qualquer T-NNN em qualquer posicao, entao nao impedia o rotulo sem referente que ela existe para impedir | 2eb964914fa4 |
| 5 | 2026-11-28 | agente-cientifico | T-311 (OP-670), devolucao formal do integrador | correcao | T-311 devolvida (item B): wikilink para protocolos/oportunidades.md, apagado por DEC-013, passa a FLUXO.md secao 7. | 3e730e33f2ad |
| 6 | 2026-12-10 | revisor-integrador | T-327 (OP-827), ator sub-orq1209-c | extensao | integracao de T-327 (texto do executor sub-orq1209-a, aplicado por diff): o enum de estado do schema ganha arquivada (o Par 6 de validar.js exige o mesmo conjunto no schema, em OPPORTUNITY_STATES e em STATES), e arquivada passa a exigir motivo em ## Decisao, com o comentario do template fora da conta | 0faad954ba84 |
