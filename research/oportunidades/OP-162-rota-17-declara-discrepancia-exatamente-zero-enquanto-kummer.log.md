---
id: research.historico.oportunidades-op-162-rota-17-declara-discrepancia-exatamente-zero-enquanto-kummer
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-162-rota-17-declara-discrepancia-exatamente-zero-enquanto-kummer.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-162-rota-17-declara-discrepancia-exatamente-zero-enquanto-kummer.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-060 | criacao | achado em T-060: Rota 17 declara discrepancia exatamente zero enquanto kummer_general_carry.csv traz 18 linhas de 85 com residuo nao nulo entre -4.44e-16 e 4.44e-16 | 07a438d25f34 |
| 2 | 2026-08-18 | revisor-critico | T-060 | correcao | corpo preenchido por agente-2 no encaminhamento das propostas de T-060 (parecer RC-T-060): medicao regenerada do disco, criterio de morte e busca de duplicata escritos | 471de900bf53 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | ce59f17e6a8e |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Conserto de uma frase toca fontes-legadas/ (ex-obsidian/), o proprio documento declara explicitamente que e ato do dono, nao de agente. | 7c217d208203 |
| 5 | 2026-08-31 | planejador | conferencia externa da varredura de 2026-08-31 | reclassificacao | reclassificacao de recusada para aceita: bloqueio e governanca real (escrita em fontes-legadas e exclusiva do dono, PAPEIS.md par.7), nao falta de vaga | b3a24f01e8f1 |
| 6 | 2026-12-10 | planejador | oportunidades.js arquivar | reclassificacao | Alvo deixou de existir: 17_Rota_Teorema_Geral_Carries_Kummer.md (Rota 17) e o CSV kummer_general_carry.csv sairam com legacy/ (commit 329f324e, 2026-08-26); o preprint vivo 24 e paper_kummercarries.tex nao repetem 'exatamente zero' (grep -c -i -E devolve 0 nos dois). Reexecutar: git ls-files \| grep -v -E '^research/(tarefas\|oportunidades\|revisoes\|avaliacoes)/' \| grep -c -i -E '17_Rota_Teorema_Geral_Carries\|kummer_general_carry\.csv' devolve 0 (controle: o mesmo comando com 24_Rota_Fatoracao_Central_Kummer_Preprint devolve 1); git log --diff-filter=D --format=%h -1 -- '*17_Rota_Teorema_Geral_Carries_Kummer.md' devolve 329f324e. Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-162). | 67fda0e55784 |
