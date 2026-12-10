---
id: research.historico.oportunidades-op-296-m2-schoof-cpp-de-brain-declara-max-p-100000-e-o-log-da-propr
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-296-m2-schoof-cpp-de-brain-declara-max-p-100000-e-o-log-da-propr.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Histórico — OP-296-m2-schoof-cpp-de-brain-declara-max-p-100000-e-o-log-da-propr.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | sistema | T-084 (parecer RC de agente-3; proposta 1 do executor agente-2) | criacao | achado em T-084 (parecer RC de agente-3; proposta 1 do executor agente-2): m2_schoof.cpp de brain declara MAX_P=100000 e o log da propria corrida conta 664579 primos, e nenhuma das duas copias tem propriedade arbitrada | 6080ef37da51 |
| 2 | 2026-08-20 | arquiteto | manual | correcao | corpo preenchido por agente-3 no parecer RC-T-084: medicao do executor de T-084 reconferida fora do instrumento, mais a busca de duplicata que o executor nao podia rodar (research/oportunidades/ fora do bundle) | 3417807fb302 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 6d22e9300ed3 |
| 4 | 2026-08-31 | planejador | OP-296, triagem em 2026-08-31 | reclassificacao | triagem E1: arbitrar propriedade entre duas copias e decisao de curadoria, nao registro mecanico | 057b48d42c34 |
| 5 | 2026-12-10 | planejador | oportunidades.js arquivar | reclassificacao | Alvo deixou de existir: as duas copias de m2_schoof.cpp (a de brain/ com MAX_P=100000 e a de labs/curvas_elipticas_schoof/codigo) e m2_schoof_results.txt sairam com legacy/ (commit 329f324e, 2026-08-26); fontes-legadas/labs/curvas_elipticas_schoof/codigo nao existe e propriedade.md nao cita m2_schoof, entao nao ha propriedade a arbitrar. Corrige a premissa do .log de 2026-08-31, que dizia que as duas copias existiam em fontes-legadas. Reexecutar: git ls-files \| grep -v -E '^research/(tarefas\|oportunidades\|revisoes\|avaliacoes)/' \| grep -c -i -E 'm2_schoof' devolve 0 (controle: o mesmo comando com m2_ec_fast\.cpp devolve 1, arquivo do mesmo diretorio); git log --diff-filter=D --format=%h -1 -- '*m2_schoof.cpp' devolve 329f324e. Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-296). | cd9ac295d646 |
