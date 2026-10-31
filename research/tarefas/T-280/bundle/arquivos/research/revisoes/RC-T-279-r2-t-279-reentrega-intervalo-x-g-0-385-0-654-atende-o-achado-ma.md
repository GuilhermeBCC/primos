---
id: RC-T-279-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-279
ator: critico-T279-s1
severidade: menor
estado: aberta
origem: revisao critica da reentrega de T-279
criado_em: 2026-10-29T13:41:03-03:00
atualizado_em: 2026-10-29T13:41:03-03:00
---

# RC-T-279-r2 — T-279 reentrega: intervalo X/G [0.385; 0.654] atende o achado maior

## Contrato e execução

Reentrega após RC-T-279 (`maior`). Conferido rodando: `sha256sum` dá `intervalo_xg_t279.js` f7413d6a...089d e `intervalo_xg_t279.json` 640f5082...5dde, como declarado; `medida_t279.json` segue 23e8f863...87ea e `horas_r05.tsv`, `pre-registro.txt` e `medir_t279.js` iguais aos de antes. O script só grava com `--saida` e recusa fora da outbox; rodei sem `--saida`, com stdout para o scratchpad (`ixg.txt`), e o sha256 da saída = 640f5082..., idêntico ao json versionado; `git status` da outbox limpo. Intervalo reproduzido: G 26, X 10, sem retorno 7 (5 `cancelada`, 2 `bloqueada` por `git show` do commit), 10/26, 10/19, 17/26; `critico_abriu == devolvedor` = 12.

## Achados

1. **menor** (resolvido) — Intervalo [0,385; 0,654] com 0,526 como exclusão do denominador e não como "limite superior"; texto diz que cruza 0,5, que a comparação com 0,793 não decide a aresta e que a explicação rival (censura) não foi excluída. Não excede o medido. Os achados 2 a 4 de RC-T-279 foram incorporados (12 de 26 agora do json e do script versionado; razão 28,66 ao limiar de 4 h; bimodalidade; regime antigo). Sem conserto exigido.

## Explicação rival

Censura no denominador: agora nomeada e não excluída pelo resultado, sem ser alegada como excluída.

## O que não caiu

Reprodução, controles positivos, ausência de gatilho de morte, e a distinção relógio × custo evitável.

## Oportunidades

Nenhuma nova.
