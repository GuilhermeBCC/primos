---
id: research.historico.oportunidades-op-475-escalada-por-esgotamento-manda-cunhar-subator-mas-o-subator-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-475-escalada-por-esgotamento-manda-cunhar-subator-mas-o-subator-.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — OP-475-escalada-por-esgotamento-manda-cunhar-subator-mas-o-subator-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | Z-011 (promovido da zeladoria por agente-2 em 2026-08-26; medicao original de agente-1 em T-053 proposta 7, reconferida por leitura de despertar.js) | criacao | achado em Z-011 (promovido da zeladoria por agente-2 em 2026-08-26; medicao original de agente-1 em T-053 proposta 7, reconferida por leitura de despertar.js): escalada por esgotamento manda cunhar subator, mas o subator novo nunca satisfaz barrados.has(ator) e cai em muradas: a tarefa que motivou a cunhagem so e servida depois de toda a fila servivel | e2fb0b1ee98c |
| 2 | 2026-08-26 | zelador | Z-011 (zeladoria.js promover, agente-2) | extensao | corpo preenchido no mesmo ato da promocao de Z-011: reconferencia por leitura de despertar.js (linhas 513-514, 331-340, 520, 607/623, 674-675), medicao de campo de agente-1 preservada com atribuicao, as duas correcoes candidatas registradas SEM escolha (escolher e merito/norma, fora do zelador), criterio de morte, e a busca de duplicata efetivamente executada (3 arquivos por subator, 21 por esgotamento/escalada). Registrado tambem por que o desvio de roteamento foi forcado com --forcar-op true. | aa543b264a60 |
| 3 | 2026-08-26 | revisor-integrador | T-040 PROP-T-040 proposta 3 (medida por agente-1 como diretor), encaminhada por sub-agente-3-c em 2026-08-26 | correcao | TERCEIRA instancia medida, e a primeira fora de agente-1: o pai agente-3 cunhou sub-agente-3-c nomeando T-040/revisor-integrador, e 'despertar --ator sub-agente-3-c --reservar' serviu T-116/agente-cientifico, com recusadas trazendo 'T-040 - agente-3, sub-agente-2-a, agente-1, agente-2 bateram em em_conformidade sem progresso (muro); vai ao diretor depois da fila servivel'. Confirma o ramo que OP-475 nomeia: o subator novo nao satisfaz barrados.has(ator), cai em muradas, e muradas so e varrida depois da fila servivel. Duas medicoes que a instancia acrescenta: (1) o efeito colateral de reservar - o despertar transicionou T-116 de criada para contexto_pendente no nome do subator, entao a ordem errada nao e so ignorada, ela consome a ordem da rodada; (2) tentativas.jsonl de T-040 mostra que 'bateram' conta agente-1 e agente-2, que HOJE sao barrados por separacao em em_conformidade (ator_entrega e ator_merito) e nunca poderiam mover a aresta - o contador do muro nao desconta quem virou ineligivel, entao uma tarefa a que falta UM ator elegivel e escalada ao diretor como se fosse muro. Sem numero novo, por pedido explicito da proposta 3: duas oportunidades para um defeito custam duas triagens | aa543b264a60 |
| 4 | 2026-08-27 | zelador | Z-020 | correcao | merge de Z-020 (zeladoria) por agente-3: acrescentada a medicao de 2026-08-27 que contradiz o contraponto 'nao ha desperdicio total' — o subator cunhado para T-119 recebeu T-117 e a tentativa gravada la murou uma tarefa saudavel; acrescentado que despertar.js nao aceita --tarefa, o que reforca a candidata (a), e o conserto de conduta em DESPERTAR.md 5.6, que e norma e nao cabe a zeladoria | 9a37fc20f343 |
| 5 | 2026-08-27 | arquiteto | OP-475, OP-497 e OP-498 | correcao | encerrada a causa-raiz unica com --tarefa exclusivo de subator, filtro que preserva o alvo da ordem do pai e regressao que prova que a tarefa substituta permanece intocada; OP-497 e OP-498 foram absorvidas neste mesmo conserto | 96c7e91ed096 |
