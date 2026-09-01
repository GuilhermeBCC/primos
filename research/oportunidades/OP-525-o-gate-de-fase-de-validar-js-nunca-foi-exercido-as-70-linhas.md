---
id: OP-525
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-126 (proposta 3, encaminhada pelo revisor-critico)
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-525 — o gate de fase de validar.js nunca foi exercido: as 70 linhas de claim de propriedade.md estao todas em preparada e nenhuma jamais esteve em migrada

## Oportunidade

`validar.js:87` declara `const FASES_ISENTAS = new Set(["preparada", "validada"])`, e a linha 97
pula a checagem para toda entidade cuja fase esteja nesse conjunto. **Nenhuma entidade jamais
saiu dele.** O ramo que retira a isenção e faz as regras plenas voltarem — R3/R4 para hipótese
confirmada, prova independente para conjectura — nunca rodou sobre entidade real.

**Conferido em 2026-08-31, e não transcrito da proposta:** `research/migracao/propriedade.md`
tem **83** linhas de entidade (70 de claim `C-` e 13 de retratação `R-`), **256** delas em
`preparada`, e **zero** em `migrada` — as três ocorrências da palavra `migrada` no arquivo
(linhas 16, 19 e 684) são todas prosa de cabeçalho, não célula de fase. A linha 19 diz, ela
mesma: *"Nenhuma entidade foi pre-migrada."*

Frase falseável: **a primeira promoção real a `migrada` será a primeira vez que esse caminho de
`validar.js` executa em produção.**

## Por que vale

É registro de limite, não pedido de trabalho — por isso veio como oportunidade e não como
tarefa. O ganho é saber disto **antes** e não no meio da migração dos 70.

`T-126` conferiu por leitura que as duas regras que voltam não mordem `C-074`, que é
`reproducao_resultado_conhecido`. Leitura não é execução, e é essa a distância que este registro
mede: um portão que nunca abriu não tem evidência de que abre. O que se perde ao não registrar é
a ordem dos acontecimentos — descobrir um defeito no gate durante a primeira promoção mistura
duas causas de falha (a entidade está errada? o validador está errado?) num momento em que
separá-las custa caro.

Vizinha de [[research/oportunidades/OP-526-o-harness-carrega-a-citacao-pelo-caminho-e-nunca-abre-o-arqu.md]] e de `T-130` (criada da proposta 2 de `T-126`), que pede o comando de
promoção que hoje não existe: quando esse comando for escrito, é este caminho que ele vai
exercitar pela primeira vez. As duas coisas deveriam ser feitas na mesma passagem.

## Custo estimado

Nulo — é registro. O trabalho que ele antecipa, se alguém quiser antecipá-lo de fato, é uma
promoção de mentira em cópia descartável de `propriedade.md` para ver o gate rodar, e isso é
ordem de minutos. Não é o que esta oportunidade pede, e quem a triar não deve confundir as duas.

## Critério de morte

Não se aplica: é registro, e registro não gera tarefa por si. Se alguém derivar tarefa daqui, o
critério de morte é dela e não deste documento.

O que **falsearia o registro**: encontrar no histórico do repositório uma entidade que esteve em
`migrada` e voltou. Buscado no estado atual de `propriedade.md`, não no histórico completo — esta
é a fronteira declarada da minha conferência.

## Busca de duplicata

Buscado por `FASES_ISENTAS`, `migrada` e `fase` nas oportunidades abertas. Nenhuma trata do gate
de fase de `validar.js`. `T-130`, criada nesta mesma rodada da proposta 2 de `T-126`, é a
vizinha mais próxima e é sobre o comando de promoção, não sobre o gate que ele acionaria.

## Decisão

**Encerrada em 2026-09-01.** Resolvida de verdade: reconferi `research/migracao/propriedade.md`
por script — 83 linhas de entidade (70 `C-` + 13 `R-`), a coluna `Fase` e `preparada` nas 83,
`0` em `migrada`, `0` em `validada`; as 3 ocorrencias da palavra `migrada` no arquivo (prosa de
cabecalho) batem com o declarado. O registro esta correto e completo, e o proprio texto diz que
nao pede trabalho alem de existir. `RC-T-126` (parecer bloqueante contra `T-126`, mesma origem)
foi checado e e sobre outro objeto — o veredito `plan_found` do harness `motor.py`, nao o gate de
fase de `validar.js` — e nao impede este encerramento (`--mesmo-com-parecer true`).
