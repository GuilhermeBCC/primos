---
id: OP-950
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-273 (integrador-T273-s1; RC-T-273 achado 3)
papel_alvo: agente-cientifico
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# OP-950 — lease de execucao adquirida antes da checagem de separacao: ator intruso segura a lease por instantes e causa LOCK_BUSY ao signatario

## Oportunidade

Em `transitionTask`, a lease (de claim e de execucao) e adquirida antes de `exigirSeparacao`: um ator que nao e o signatario de `contexto_pronto` segura a lease por instantes antes da recusa `SEPARACAO_VIOLADA`, e o signatario legitimo recebe `LOCK_BUSY` nessa janela.

## Por que vale

RC-T-273 achado 3: o `catch` solta a lease, entao nao ha brecha de separacao, mas ha negacao de servico transitoria, pre-existente (vale para `reivindicada`). Ator nao e autenticado em nenhum ramo; um intruso que repete a chamada amplia a janela.

## Custo estimado

Mover `exigirSeparacao` antes de `acquireLease` nos dois ramos (poucas linhas) mais um teste. O custo real e provar que checar sem a lease nao abre corrida entre a leitura dos eventos e a escrita: a ordem atual pode existir por isso. Arquivo nivel 3.

## Critério de morte

Morre se, com a checagem antes da aquisicao, o caso concorrente de `research/testes/aresta-contexto-pronto-executando.test.js` aceitar mais de uma transicao ou gravar mais de um evento `executando`, ou se se medir que a janela e inalcancavel (aquisicao com `waitMs: 0` e liberacao no mesmo tick).

## Busca de duplicata

`node research/ferramentas/busca-literal.js buscar --termo 'antes de exigirSeparacao' --termo 'lease residual' --em research/oportunidades --em research/revisoes` (ripgrep embutido; 2610 arquivos): 2 hits, um em log de OP-460 e outro em RC-T-273, nenhum sobre esta janela. Sem duplicata. Controle: `LOCK_BUSY` reencontrado em RC-T-273.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
