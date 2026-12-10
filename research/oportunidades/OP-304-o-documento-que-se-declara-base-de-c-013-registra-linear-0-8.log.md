---
id: research.historico.oportunidades-op-304-o-documento-que-se-declara-base-de-c-013-registra-linear-0-8
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-304-o-documento-que-se-declara-base-de-c-013-registra-linear-0-8.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Histórico — OP-304-o-documento-que-se-declara-base-de-c-013-registra-linear-0-8.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | sistema | T-066 | criacao | achado em T-066: o documento que se declara base de C-013 registra LINEAR 0.893 e LOG 0.547 e nao contem 0.894 em nenhuma linha | 83a69bb18432 |
| 2 | 2026-08-20 | revisor-critico | T-066 / RC-T-066 | correcao | corpo preenchido por agente-1 na revisao critica de T-066 (RC-T-066): enunciado falseavel, criterio de morte e busca de duplicata, com as medicoes reconferidas de forma independente sobre os bytes congelados do bundle de T-066 | fde7f57d2e23 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 578f4c0149f3 |
| 4 | 2026-08-31 | planejador | OP-304, triagem em 2026-08-31 | reclassificacao | triagem E1: defeito confirmado real em fontes-legadas, dono-exclusivo por PAPEIS.md par7 | 2686139940af |
| 5 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-087/outbox/resultado.md — revisor-integrador-enc-1210-A: a OP pergunta se 0.894 x 0.893 e arredondamento da mesma corrida ou duas medicoes; criterio de morte (0.894 achado no documento base) nao disparou. Reconferido por mim: grep -c 0.894 e grep -n 0.893 em fontes/fontes-legadas/.../resultados_m2_ec_logdetrend_2026-05-17.md -> 0 e linha 11 '0.893'; grep -nE 'DETRENDED:\|LINEAR \(mu' T-087/outbox/tabelas/*.txt -> 'theta_EC=0.8938' (m2_ec_fast) e 'LINEAR 0.8934' (m2_ec_logdetrend): duas corridas de programas distintos, nao arredondamento. Pergunta respondida; o documento legado segue sem 0.894. Artefato produzido por agente-3 (executor de T-087); encerrador distinto. | b9b14204ee63 |
