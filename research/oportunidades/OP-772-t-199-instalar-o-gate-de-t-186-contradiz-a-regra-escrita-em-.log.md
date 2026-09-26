---
id: research.historico.oportunidades-op-772-t-199-instalar-o-gate-de-t-186-contradiz-a-regra-escrita-em-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-772-t-199-instalar-o-gate-de-t-186-contradiz-a-regra-escrita-em-.md
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# Histórico — OP-772-t-199-instalar-o-gate-de-t-186-contradiz-a-regra-escrita-em-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-24 | sistema | RC-T-186 (agente-4) | criacao | achado em RC-T-186 (agente-4): T-199: instalar o gate de T-186 contradiz a regra escrita em research/migracao/propriedade.md (Regras da tabela: Hash legado so 'quando Origem legada for informada'); a regra tem de mudar junto | 618b27241f6c |
| 2 | 2026-09-24 | revisor-critico | T-186 | correcao | corpo preenchido por agente-4 (oportunidade, custo, criterio de morte, busca de duplicata) no mesmo ato da criacao, a partir de RES-T-186 e do parecer da rodada | d77bd313f33a |
| 3 | 2026-09-24 | planejador | triagem por planejador-g1, ordem do dono 2026-09-24 | reclassificacao | triada por planejador-g1; aceita pelo planejador e encaminhada para T-205; sem esta marca a oportunidade voltaria a ser candidata | 4d7e0b3f2d16 |
| 4 | 2026-09-25 | revisor-integrador | oportunidades.js sem-desfecho | reclassificacao | T-205 chegou a 'concluida' sem resolver OP-772: T-205 entregou a redacao nova de Regras da tabela e a entrada #38 do log como proposta; a contradicao norma x gate so desaparece quando T-199 instalar o gate e a redacao no mesmo ato — a linha 712 continua viva (grep -n em 2026-09-25) | 43172b2f53cc |
| 5 | 2026-09-25 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/migracao/propriedade.md (Regras da tabela, log #38 e #39) + T-199 concluida — T-199 instalou o gate de T-186 e a regra escrita condicional foi substituida no mesmo ato: grep -n 'quando .Origem legada. for informada' research/migracao/propriedade.md nao acha mais a linha; a nova regra exige as duas colunas em toda fase e o preflight vivo PASSOU (sub-agente-2-u) | 838b3d31d943 |
