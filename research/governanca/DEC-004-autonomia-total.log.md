---
id: research.historico.governanca-dec-004-autonomia-total
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/DEC-004-autonomia-total.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Histórico — DEC-004-autonomia-total.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-12 | arquiteto | decisao do dono: sistema totalmente autonomo | criacao | registra a revogacao do gate de aprovacao do dono e a barra de evidencia que o substitui | 076461d6ac77 |
| 2 | 2026-08-12 | arquiteto | DEC-005 | correcao | anotacao de substituicao: a condicao 3 descrevia dois refutadores que o fluxo nunca construiu; DEC-005 a substitui e o texto original fica preservado | 1ca216c6b402 |
| 3 | 2026-08-21 | arquiteto | ordem do dono: ajustar as referencias a obsidian/ em todo o projeto, 2026-08-21 | correcao | o caminho do legado citado na norma era obsidian/, que deixou de existir no commit 425706c (2026-08-18): norma que nomeia diretorio inexistente nao proibe nem autoriza nada, e o montador-contexto.md ainda era a especificacao do que a ferramenta de fato faz | 778e224cf3bc |
| 4 | 2026-09-02 | dono | ordem direta do dono, 2026-09-01 | extensao | anotacao posterior por ordem direta do dono em 2026-09-01: o teto de fila da secao 4 foi desligado naquele dia (planejar.js TETO_PADRAO = Infinity) e o ato nao tinha sido anotado aqui; a secao 6 recebe a medida que ela mesma pede (7 das 8 falhas morreram pelo proprio criterio) e o registro de que sobrou uma das duas mitigacoes. Omissao achada pela revisao adversarial da avaliacao de fluxo | 93cd6d2eea67 |
| 5 | 2026-09-02 | dono | revisao adversarial de bb50783c, 2026-09-01 | correcao | Z-042: a anotacao da secao 4 sai do meio da lista de bullets e passa a ficar depois dela, como a anotacao do DEC-005 que ela imita; a fonte do 119 e do 28 de 147 passa a ser citada; e a secao 6 datas os dois instantes do dia e cita a fonte dos 122 e 115, contra a regra da propria secao 4 de que numero sem fonte vira suspeito | dd42d0bd0d89 |
| 6 | 2026-09-02 | auditoria-externa | revisao adversarial das propostas de fluxo, 2026-09-02 | correcao | correcao: a anotacao de 2026-09-01 afirmava que a cota por classe COTA_MIGRACAO continuava valendo depois de o teto ser desligado, e nao continua — vagas = teto - ocupadas com teto Infinity torna a cota inerte, conferido nos dois consumidores de vagas. Achado por revisao adversarial, medido em OP-567 | 137898dfc1f5 |
