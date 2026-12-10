---
id: OP-503
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-120 (PROP-T-120 proposta 6, confirmada por agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-503 — a contagem de EPISODIOS da mesma intersecao de 12 janelas da 2 em RES-T-118 sec 3.5 e 3 em RES-T-120 sec 3.2, e as duas convencoes de contagem estao nao declaradas

## Oportunidade

Sobre exatamente o mesmo conjunto de 12 janelas (`G3, S6, S7, S8, S11, S12, S13, S14, S15, S16,
S17, S22`), `RES-T-118` secao 3.5 conta **2 episodios** — tratando os buracos vizinhos `S9` e
`S10` como um so corte e absorvendo `G3` — e `RES-T-120` secao 3.2 conta **3 episodios** —
blocos contiguos de indices `S`, dando `S6..S8`, `S11..S17` e `S22`. Nenhuma das duas declarou a
regra antes de contar. A frase e falseavel: aplicar as duas convencoes, escritas, ao mesmo
conjunto publicado deve devolver `2` e `3` respectivamente se ela for verdadeira, e o mesmo
numero nas duas se ela for falsa.

## Por que vale

`RC-T-107` achado 1 ja obriga a reportar episodios em vez de janelas justamente para impedir que
12 janelas sobrepostas virem 12 achados; se a contagem de episodios varia por convencao nao
escrita, a obrigacao perde o efeito. O ganho concreto: uma regra unica e escrita, aplicavel por
qualquer executor futuro, e a reconferencia das contagens ja publicadas contra ela.

O que se perde ao nao fazer: cada entrega desta linhagem publica um numero de episodios com uma
regra propria, e comparacoes entre elas passam a medir a convencao em vez do dado.

## Custo estimado

Baixo para expor a divergencia — as duas contagens ja estao publicadas e conferidas acima, sem
medicao nova. O que encarece e normativo, nao de medicao: escolher entre "buraco de ate uma
janela vizinha nao corta o episodio" (a leitura de `RES-T-118`) e "so blocos de indices `S`
estritamente contiguos formam episodio" (a leitura de `RES-T-120`) e uma decisao de convencao
que, uma vez tomada, se aplica a toda a linhagem — nao e algo que a propria contagem decide.

## Critério de morte

Se, ao escrever as duas regras explicitamente e aplica-las ao mesmo conjunto de 12 janelas, as
duas convencoes concordarem no mesmo numero de episodios — isto e, se a divergencia `2` contra
`3` for erro de transcricao e nao de convencao —, entao nao ha ambiguidade normativa nenhuma
para resolver, e a tarefa derivada **falha**.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `episodio`, `EPISODIOS` e `buracos vizinhos`:
`OP-516` cita esta oportunidade como vizinha e nao duplicata (ela mede o argmax que oscila, nao
a convencao de contagem). Nenhuma outra trata da definicao de episodio. Origem: proposta 6 de
`PROP-T-120`, confirmada por `agente-1` em 2026-08-27; o corpo desta oportunidade estava vazio
ate esta triagem (2026-09-01) — reconstruido verbatim a partir do texto ja medido em
`research/tarefas/T-120/outbox/propostas.md` linha 71, sem medicao nova.

## Decisão

**Aceita em 2026-09-01, bloqueada.** O corpo desta oportunidade estava vazio e eu o reconstitui
integralmente a partir do texto ja medido em `research/tarefas/T-120/outbox/propostas.md`
(proposta 6), sem medicao nova. Achado correto e confirmado: `RES-T-118` conta 2 episodios,
`RES-T-120` conta 3, sobre o mesmo conjunto de 12 janelas, sem regra escrita. O que falta e uma
decisao normativa entre duas convencoes de contagem defensaveis — decisao que, uma vez tomada,
vale para toda a linhagem, e nao e algo que a contagem em si resolve. Alem disso, os artefatos
onde a regra se aplicaria (`RES-T-118` concluida/falhou e `RES-T-120`) nao sao meus para editar
fora do processo proprio de tarefa. Fica para o `agente-cientifico` (papel_alvo ja declarado)
escrever a regra unica e reconferir as contagens ja publicadas contra ela, conforme o criterio
de morte proprio da oportunidade.
