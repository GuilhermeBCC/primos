---
id: research.historico.oportunidades-op-328-a-transicao-para-contexto-pronto-invalida-o-bundle-que-ela-a
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-328-a-transicao-para-contexto-pronto-invalida-o-bundle-que-ela-a.md
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# Histórico — OP-328-a-transicao-para-contexto-pronto-invalida-o-bundle-que-ela-a.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-21 | sistema | T-052, montagem rodada 2 (agente-1, montador-contexto), 2026-08-21 | criacao | achado em T-052, montagem rodada 2 (agente-1, montador-contexto), 2026-08-21: a transicao para contexto_pronto invalida o bundle que ela acabou de aprovar: validateBundleReady confere tarefa_sha256 ANTES de gravar o evento que reescreve atualizado_em, e o conserto que OP-101 propoe (montar depois de entrar em montando_contexto) nao remove isso | 2575c2520bbf |
| 2 | 2026-08-21 | montador-contexto | T-052, montagem rodada 2 (agente-1) | retratacao | retratada pelo autor no ato: duplicata de OP-157 (2026-08-18, T-051), que ja enuncia que validateBundleReady confere o pin so na transicao para contexto_pronto e que essa mesma transicao reescreve tarefa.md, e mede 8 de 8 bundles divergentes contra a unica ocorrencia de T-052; OP-273 estendeu para 51 de 52. Estado aberta -> recusada. A busca de duplicata rodou depois da criacao e nao antes, e a secao Busca de duplicata foi escrita a partir da lista de oportunidades do despertar (que so traz o que alcanca a ordem por papel_alvo ou citacao) como se fosse a fila inteira; OP-157 tem papel_alvo diretor e por isso nao chegou. Segunda ocorrencia do mesmo defeito de rito em dois dias, apos OP-320. | 110e57b8a8db |
