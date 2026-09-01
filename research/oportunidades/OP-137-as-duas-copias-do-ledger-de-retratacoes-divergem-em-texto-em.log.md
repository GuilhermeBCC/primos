---
id: research.historico.oportunidades-op-137-as-duas-copias-do-ledger-de-retratacoes-divergem-em-texto-em
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-137-as-duas-copias-do-ledger-de-retratacoes-divergem-em-texto-em.md
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Histórico — OP-137-as-duas-copias-do-ledger-de-retratacoes-divergem-em-texto-em.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-16 | sistema | T-045 (proposta 3 do executor agente-3, encaminhada por agente-5 no parecer RC-T-045) | criacao | achado em T-045 (proposta 3 do executor agente-3, encaminhada por agente-5 no parecer RC-T-045): as duas copias do ledger de retratacoes divergem em texto em 8 das 13 e a copia do REGISTRY perde o arquivo de evidencia de R-11 | efe44ecf1430 |
| 2 | 2026-08-16 | revisor-critico | manual | correcao | corpo preenchido no mesmo ato do encaminhamento, pelo revisor-critico de T-045 (agente-5): a particao 6 substantivas / 2 formatacao / 5 so data, o caso R-11 e a busca de duplicata que o executor declarou nao ter feito | b3441607d479 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | d6380399f1fb |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Passa nas seis perguntas, conserto barato nomeado; recuso so por fila de tarefas no teto (22/12). | e4383e800ada |
| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Aplicado o conserto barato #1 do custo estimado: novo research/ferramentas/comparar-ledger-retracoes.js compara as 13 linhas de RETRACTIONS.md contra a secao 3 de REGISTRY.md campo a campo, normalizando data e crase, e sai com exit 1 quando ha divergencia real. Rodado hoje: reproduz exatamente a categorizacao da propria OP-137 -- 6 substantivas (R-02,R-03,R-04,R-11,R-12,R-13), 2 so formatacao (R-01,R-08) e 5 so data (R-05,R-06,R-07,R-09,R-10), com R-11 mostrando a perda de arquivo (preprint_selberg_duplication.tex vira so o diretorio). Nao decide qual copia vale e nao editei RETRACTIONS.md/REGISTRY.md (append-only, edicao e ato do dono per AGENTS.md 2.4). Nao foi ligado ao preflight/portao de precedencia como bloqueio automatico -- isso tornaria research:preflight vermelho em todo o projeto por uma divergencia que so o dono resolve, o que e mudanca de comportamento maior que o escopo desta oportunidade; fica como ferramenta standalone que qualquer papel pode rodar. | b63b01f2d224 |
| 6 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | 69e09d3b151d |
