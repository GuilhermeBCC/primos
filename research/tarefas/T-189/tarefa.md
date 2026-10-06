---
id: T-189
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-189
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: o `criterio_de_morte` de `T-147`, verbatim — simular a fila real numa cópia descartável e mostrar que a escada alcança o degrau 15 em vez de repetir a mesma pasta mais de `ATORES_ANTES_DE_ESCALAR` vezes seguidas; cada teste novo tem de falhar contra o código de hoje (freio do degrau 13, contadores independentes, filtros herdados, `porque` condicional, separação de atores do degrau 7 — critério (a) de `OP-566`); `npm test` e `validar.js` verdes; tabela de `FLUXO.md` conferida contra o array `PRIORIDADE` por script. Teste adicional que este diretor acrescenta, porque mede exatamente o que tornou o achado 2 caro: servir a ordem de parecer (`servirParecerQueTrava`) `ATORES_ANTES_DE_ESCALAR` vezes para uma tarefa que TAMBÉM está elegível ao degrau 13 por causa viva, e confirmar que o freio do parecer dispara sem consumir nem ser consumido pelo orçamento do degrau 13 (e vice-versa) — se as duas contagens se somarem ou uma silenciar a outra, o achado 2 não foi fechado, só disfarçado.
criado_em: 2026-09-14T23:26:11.791Z
atualizado_em: 2026-10-06T15:57:51.258Z
---

# T-189 — freio no degrau 13 com contador independente do parecer, porque condicional e filtros herdados (OP-581, achados 1 a 4)

## Objetivo

em `research/ferramentas/despertar.js`, (a) dar a `servirParecerQueTrava` uma chave de tentativa própria — `estado_atual` distinto de `"bloqueada"` (ex.: `"bloqueada:parecer"`) — e atualizar `freioDoParecer` e `pareceresQueTravam` para lerem essa mesma chave nova em vez de `"bloqueada"`; (b) só depois disso, aplicar a `bloqueadas` de causa VIVA (o `.find()` que hoje é `bloqueadas[0]` em `despertar.js:1315-1317`) o mesmo freio que o ramo de causa CAÍDA já tem em `despertar.js:1046-1053` — `atoresQueBateram(dir, "bloqueada")` contra `ATORES_ANTES_DE_ESCALAR`, pulando para a próxima candidata e registrando recusa em vez de silenciar; (c) tornar condicional a frase de `servirParecerQueTrava` (`despertar.js:877`) que hoje afirma sem condição "fechado o parecer, a causa cai e a faixa seguinte a serve ao diretor" — ela só é verdadeira quando `causa.caiu` seria `true` após o fechamento (a lógica de `porqueDaBloqueada`, `despertar.js:702-719`, já sabe decidir isso); (d) fazer `pareceresQueTravam` (`despertar.js:829-861`) herdar os dois filtros de `bloqueadasElegiveis` (`despertar.js:764-779`): ator que produziu o bloqueio vigente, e OP-378 congelada. Ler também `Z-047` (`research/zeladoria/Z-047-fechar-o-caminho-ate-os-degraus-de-lab-freio-no-degrau-13-co.md`, fora do bundle desta rodada) para o ponto "remoção de `ator_montagem_em_curso`" e `OP-566` para o "critério (a)" citados no `criterio_de_morte` de T-147 — nenhum dos dois foi verificado nesta rodada por não estarem no bundle do diretor.

## Instrucoes

Proposta pelo executor de T-147, confirmada por agente-2. Motivo declarado: decisão registrada em `outbox/resultado.md` desta tarefa. Resumo: os quatro achados de OP-581 são reais (confirmados por leitura direta de `despertar.js`), moram na mesma vizinhança de código, e o achado 2 é pré-condição do achado 1 — por isso permanecem uma tarefa só, na ordem (b) depende de (a) primeiro. CRITERIO DE MORTE: o `criterio_de_morte` de `T-147`, verbatim — simular a fila real numa cópia descartável e mostrar que a escada alcança o degrau 15 em vez de repetir a mesma pasta mais de `ATORES_ANTES_DE_ESCALAR` vezes seguidas; cada teste novo tem de falhar contra o código de hoje (freio do degrau 13, contadores independentes, filtros herdados, `porque` condicional, separação de atores do degrau 7 — critério (a) de `OP-566`); `npm test` e `validar.js` verdes; tabela de `FLUXO.md` conferida contra o array `PRIORIDADE` por script. Teste adicional que este diretor acrescenta, porque mede exatamente o que tornou o achado 2 caro: servir a ordem de parecer (`servirParecerQueTrava`) `ATORES_ANTES_DE_ESCALAR` vezes para uma tarefa que TAMBÉM está elegível ao degrau 13 por causa viva, e confirmar que o freio do parecer dispara sem consumir nem ser consumido pelo orçamento do degrau 13 (e vice-versa) — se as duas contagens se somarem ou uma silenciar a outra, o achado 2 não foi fechado, só disfarçado. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
