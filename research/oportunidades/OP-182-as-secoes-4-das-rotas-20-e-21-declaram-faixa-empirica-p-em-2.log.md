---
id: research.historico.oportunidades-op-182-as-secoes-4-das-rotas-20-e-21-declaram-faixa-empirica-p-em-2
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-182-as-secoes-4-das-rotas-20-e-21-declaram-faixa-empirica-p-em-2.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-182-as-secoes-4-das-rotas-20-e-21-declaram-faixa-empirica-p-em-2.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-065 | criacao | achado em T-065: as secoes 4 das Rotas 20 e 21 declaram faixa empirica p em {2,3,5} enquanto o enunciado da linha 25 nao restringe primo; apos T-065 a faixa medida e {2,3,5,7,11,13} e os dois documentos de legacy ficaram desatualizados | c1fa782ac6e8 |
| 2 | 2026-08-18 | revisor-critico | T-065 | extensao | corpo preenchido por agente-2 (revisor-critico) no mesmo ato do parecer RC-T-065: oportunidade, por que vale, custo, criterio de morte e busca de duplicata | 4d3f38ec22f7 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | f4f843257a45 |
| 4 | 2026-08-31 | planejador | OP-182, triagem em 2026-08-31 | reclassificacao | triagem: bloqueio real por escrita em legacy/ reservada ao dono, PAPEIS.md §7 | 36095715be3d |
| 5 | 2026-12-10 | planejador | oportunidades.js arquivar | reclassificacao | Alvo deixou de existir: as Rotas 20 e 21 (20_Rota_Teorema_Valoracao_Acumulada_Kummer.md e 21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md), que declaravam a faixa p em {2,3,5}, sairam com legacy/ (commit 329f324e, 2026-08-26); o preprint vivo 24 nao repete essa faixa (grep -c -E devolve 0). Reexecutar: git ls-files \| grep -v -E '^research/(tarefas\|oportunidades\|revisoes\|avaliacoes)/' \| grep -c -i -E '20_Rota_Teorema_Valoracao_Acumulada\|21_Rota_Teorema_Escala' devolve 0 (controle: o mesmo comando com 24_Rota_Fatoracao_Central_Kummer_Preprint devolve 1). Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-182). | ca2a4abd92ff |
