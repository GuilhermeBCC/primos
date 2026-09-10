---
id: OP-539
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-138
papel_alvo: agente-cientifico
criado_em: 2026-08-31
atualizado_em: 2026-09-10
---

# OP-539 — os dois casos legitimos do harness (c074-caso.json, c081-caso.json) nao existem no repositorio: o ramo (a) de T-138 nao e repetivel por terceiro

## Oportunidade

`c074-caso.json` e `c081-caso.json` — os dois casos legítimos usados para medir o harness em
`T-138` — foram montados à mão num diretório temporário de sessão (scratchpad) e nunca
entraram no repositório. O que sobreviveu deles é a transcrição em prosa dentro de
`research/tarefas/T-126/outbox/resultado.md` e `research/tarefas/T-134/outbox/resultado.md`
(uma tabela com o veredito de cada um), não o JSON executável.

## Por que vale

`T-134` já havia declarado que `caso.json` deve viajar junto da entrega para outro ator repetir
a corrida. Transcrever o veredito num `resultado.md` não é o mesmo que ter o arquivo: repetir a
medição hoje exige recopiar a caso.json à mão a partir da prosa, e recopiar à mão é exatamente
onde entra o erro que estas duas camadas de conferência (existência de citação, presença de
número) existem para pegar. Sem o artefato, o ramo (a) do critério de morte de `T-138` — "os
casos legítimos continuam passando" — não é repetível por terceiro, só por quem tem a sessão
original.

## Custo estimado

Baixo em código (é copiar dois arquivos para `research/`), mas o custo real é que os dois
arquivos **não existem em lugar nenhum acessível**: nasceram num scratchpad de sessão anterior,
que é efêmero e não sobrevive entre sessões. Confirmado nesta rodada:
`find research -iname "*caso.json"` não devolve nada, e as duas tabelas de resultado só trazem
o veredito agregado (`ok`/`acusa <número>`), não os métodos, citações e efeitos que
comporiam o JSON.

## Critério de morte

Não se aplica — é `registro`, não `pesquisa`.

## Busca de duplicata

Origem: proposta 1 do executor em `research/tarefas/T-138/outbox/propostas.md`, encaminhada por
`agente-2` em 2026-08-31. Nenhuma outra OP aberta cobre a ausência destes dois artefatos
específicos.

## Decisão

**Aceita em 2026-09-01.** Achado correto e reconfirmado: `find research -iname "*caso.json"`
não encontra nenhum dos dois arquivos em lugar nenhum do repositório hoje. Não é consertável
por mim nesta rodada — reconstruir `c074-caso.json` e `c081-caso.json` do zero, a partir só das
tabelas de veredito agregado que sobreviveram, não seria REGENERAR o artefato original, seria
escrever um novo, com risco real de citações, métodos e efeitos diferentes dos que de fato
rodaram (e que produziriam um veredito só coincidentemente igual, não o mesmo caso). Isso é
trabalho de reconstrução científica — decidir de novo quais citações e métodos compõem o caso de
`C-074` e de `C-081` — e não uma correção de artefato existente. Fica para quem tiver acesso ao
histórico de sessão original ou decida remontar os dois casos como trabalho novo, com a mesma
disciplina de citação que `T-135`/`T-138` já exigem.
