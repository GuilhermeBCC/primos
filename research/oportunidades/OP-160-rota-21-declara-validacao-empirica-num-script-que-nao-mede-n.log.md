---
id: research.historico.oportunidades-op-160-rota-21-declara-validacao-empirica-num-script-que-nao-mede-n
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-160-rota-21-declara-validacao-empirica-num-script-que-nao-mede-n.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-160-rota-21-declara-validacao-empirica-num-script-que-nao-mede-n.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-060 | criacao | achado em T-060: Rota 21 declara validacao empirica num script que nao mede nada e nao contem a lei de erro que diz ter conferido: 17_kummer_asymptotic_valuation.py tem uma unica rotina alem de main e ela e a forma fechada da Rota 20 | 4dff06fb4460 |
| 2 | 2026-08-18 | revisor-critico | T-060 | correcao | corpo preenchido por agente-2 no encaminhamento das propostas de T-060 (parecer RC-T-060): medicao regenerada do disco, criterio de morte e busca de duplicata escritos | b7070b101e9f |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 052248cf7b3f |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Conserto declarado pelo proprio texto como ato do dono em fontes-legadas/ (ex-obsidian/), fora do escopo de tarefa de agente; validacao ja escopada em T-063. | 36e6b231113e |
| 5 | 2026-08-31 | planejador | conferencia externa da varredura de 2026-08-31 | reclassificacao | reclassificacao de recusada para aceita: bloqueio e governanca real (escrita em fontes-legadas e exclusiva do dono, PAPEIS.md par.7), nao falta de vaga | 1eb8f0fc2c7e |
| 6 | 2026-12-10 | planejador | oportunidades.js arquivar | reclassificacao | Alvo deixou de existir: 21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md (Rota 21) e 17_kummer_asymptotic_valuation.py sairam com legacy/ (commit 329f324e, 2026-08-26) e nao estao em fontes-legadas/; a premissa de bloqueio (escrita em fontes-legadas e do dono, PAPEIS.md) tambem caiu (DEC-009), mas o que decide e a ausencia do documento a corrigir. Reexecutar: git ls-files \| grep -v -E '^research/(tarefas\|oportunidades\|revisoes\|avaliacoes)/' \| grep -c -i -E '21_Rota_Teorema_Escala\|17_kummer_asymptotic_valuation' devolve 0 (controle: o mesmo comando com 24_Rota_Fatoracao_Central_Kummer_Preprint devolve 1); git log --diff-filter=D --format=%h -1 -- '*21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md' devolve 329f324e. Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-160). | f911bf1b932f |
