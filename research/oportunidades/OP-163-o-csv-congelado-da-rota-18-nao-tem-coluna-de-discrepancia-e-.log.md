---
id: research.historico.oportunidades-op-163-o-csv-congelado-da-rota-18-nao-tem-coluna-de-discrepancia-e-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-163-o-csv-congelado-da-rota-18-nao-tem-coluna-de-discrepancia-e-.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-163-o-csv-congelado-da-rota-18-nao-tem-coluna-de-discrepancia-e-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-060 | criacao | achado em T-060: o CSV congelado da Rota 18 nao tem coluna de discrepancia e ainda filtra as linhas de contagem zero, entao o erro zero que ela publica nao e reproduzivel a partir do artefato | 73f523f5e4a5 |
| 2 | 2026-08-18 | revisor-critico | T-060 | correcao | corpo preenchido por agente-2 no encaminhamento das propostas de T-060 (parecer RC-T-060): medicao regenerada do disco, criterio de morte e busca de duplicata escritos | 1f24c1cc9d0b |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | d6bb6814f06f |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Exige reexecutar script e regravar CSV em fontes-legadas/, o proprio documento diz exigir autorizacao explicita fora de outbox/ ou ser do dono. | 1dfce015ac21 |
| 5 | 2026-08-31 | planejador | conferencia externa da varredura de 2026-08-31 | reclassificacao | reclassificacao de recusada para aceita: bloqueio e governanca real (escrita em fontes-legadas e exclusiva do dono, PAPEIS.md par.7), nao falta de vaga | 23723d637c9c |
| 6 | 2026-12-10 | planejador | oportunidades.js arquivar | reclassificacao | Alvo deixou de existir: 18_Rota_Teorema_Carry_Linha_Kummer.md (Rota 18) e o CSV kummer_row_carry.csv sairam com legacy/ (commit 329f324e, 2026-08-26) e nao estao em fontes-legadas/; nao ha CSV a regravar nem Rota a corrigir. Reexecutar: git ls-files \| grep -v -E '^research/(tarefas\|oportunidades\|revisoes\|avaliacoes)/' \| grep -c -i -E '18_Rota_Teorema_Carry_Linha\|kummer_row_carry\.csv' devolve 0 (controle: o mesmo comando com 24_Rota_Fatoracao_Central_Kummer_Preprint devolve 1); git log --diff-filter=D --format=%h -1 -- '*18_Rota_Teorema_Carry_Linha_Kummer.md' devolve 329f324e. Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-163). | b96925ed11c9 |
