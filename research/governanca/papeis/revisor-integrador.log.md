---
id: research.historico.governanca-papeis-revisor-integrador
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/papeis/revisor-integrador.md
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Histórico — revisor-integrador.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | d282cba06357 |
| 2 | 2026-08-05 | arquiteto | redistribuicao-agents-05ago | extensao | piso de rigor R3, pacote minimo de avanco e idempotencia da transicao estavam fora do arquivo do papel | 1035ebf93a21 |
| 3 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | 9c60d699545f |
| 4 | 2026-08-12 | arquiteto | DEC-004: fechar o furo do integrador | correcao | estado em_conformidade entra no ciclo e o integrador vira condicao executavel da barra de promocao | 3a1acea9c567 |
| 5 | 2026-08-12 | arquiteto | DEC-005 | correcao | o item 9 mandava conferir um quorum de dois atores refutadores; o integrador confere que o parecer de merito existe e e de outro ator, nao que ele esta certo | 11bcce6000fb |
| 6 | 2026-08-12 | arquiteto | OP-017, rota (a) | extensao | o integrador ganhou o ato de integrar linhagem preparada, que a decisao de OP-017 criou: era o unico papel com autoridade sobre superficie canonica e nao havia procedimento escrito para ele | 0f4c669f0d2f |
| 7 | 2026-08-14 | arquiteto | DEC-004, propagacao pendente | correcao | secao 6 e a tabela R3 ainda exigiam aprovacao explicita do dono para toda promocao, e a secao 7 listava escalate_to_owner - texto pre-DEC-004 que a secao 2 do mesmo arquivo ja contradizia; o unico documento que o papel le mandava esperar por um gate revogado | 6d1db5e8a034 |
| 8 | 2026-08-19 | arquiteto | T-071; estado devolvida instalado por T-070 | extensao | a secao 7 nomeava return_for_formal_fix sem dizer qual transicao a executa: o papel prescrevia uma decisao que o integrador nao sabia como emitir | ca9aac3ac3e2 |
