---
id: research.historico.oportunidades-op-730-classe-de-caractere-com-acento-em-regex-de-varredura-casa-ze
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-730-classe-de-caractere-com-acento-em-regex-de-varredura-casa-ze.md
criado_em: 2026-09-11
atualizado_em: 2026-09-11
---

# Histórico — OP-730-classe-de-caractere-com-acento-em-regex-de-varredura-casa-ze.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-11 | sistema | T-077 (nona passagem, devolucao formal 000057; proposta 8 encaminhada por sub-agente-1-ao) | criacao | achado em T-077 (nona passagem, devolucao formal 000057; proposta 8 encaminhada por sub-agente-1-ao): classe de caractere com acento em regex de varredura casa zero linhas e falha em silencio: em T-077/outbox/resultado.md o padrao com classe acentuada casa 8 linhas contra 68 da alternancia explicita, e 'nao satisfeita' com classe acentuada casa 0 contra 6 | 0a0fbd4ebd0a |
| 2 | 2026-09-11 | revisor-critico | T-077 proposta 8 encaminhada por sub-agente-1-ao | extensao | corpo da oportunidade preenchido com a medicao dos quatro padroes, rotas de conserto, criterio de morte e busca de duplicata | 953bc365e14c |
| 3 | 2026-09-15 | arquiteto | OP-730 | correcao | A explicacao universal por bytes omitia o locale: quatro classes perdem a grafia acentuada em C, mas casam ambas em C.UTF-8. Registrar regressao reproduzivel e limitar o diagnostico sem apagar a medicao historica nem encerrar o risco em C. | 56ba39dd00b2 |
| 4 | 2026-09-15 | arquiteto | OP-730 | correcao | Remover sinal de adicao acidental entre o nome do locale e o verbo na nota anterior; os resultados medidos permanecem inalterados. | 7f194c49b96a |
| 5 | 2026-09-15 | arquiteto | OP-730 | extensao | O auditor agora recusa os padroes com classes multibyte sem inferir locale; regressao cobre quatro grafias e formas de argumento, preservando literal, alternancia e nomes de arquivo. Registrar a prevencao operacional sem revalidar a varredura historica. | c6430b1130cf |
| 6 | 2026-09-15 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/testes/busca-literal.test.js — Dependencia de locale reproduzida nas quatro grafias; auditarGrep recusa regex de classe multibyte sem locale verificado. Suite com grep instalado: 25 aprovados, dois skips de abort historico, zero falhas. Nao altera nem revalida T-077. | 6ddc639e8ec2 |
