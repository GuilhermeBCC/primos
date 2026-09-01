---
id: OP-351
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-095 (RES-T-095 secao 6.4, reproduzido pelo critico)
papel_alvo: planejador
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-095/bundle/arquivos/legacy/labs/sato_tate_vertical_cliques/DOSSIE_C6.md@6700f1b4bd94
atualizado_em: 2026-09-01
---

# OP-351 — tarefa que exige ajuste nao declara faixa minima maior que o numero de monomios: o minimo de T-095 (21 primos) tem 25 monomios em k=6 e FECHA por subdeterminacao, o mesmo modo de falha das retratacoes do DOSSIE_C6

## Oportunidade

Tarefa que exige ajuste declara faixa minima de amostra sem exigir que ela supere o numero de parametros do ajuste, e o minimo assim declarado pode tornar o sistema subdeterminado exatamente no nivel que a tarefa mais queria decidir.


## Por que vale

Medido em `T-095` §6.4 e **reproduzido pelo critico** com solver racional exato proprio:

| k | equacoes (`p <= 200`, o minimo exigido) | monomios | excesso | posto | veredito |
|---|---|---|---|---|---|
| 5 | 21 | 16 | 5 | 16 | NAO FECHA |
| 6 | 21 | 25 | **-4** | **21** | **"FECHA"** |

No minimo que a propria `tarefa.md` de `T-095` exigia (passo 3: "todo `p = 1 mod 4` com `p <= 200`"), `k=6` tem **menos equacoes que monomios**. O sistema e subdeterminado, com 4 graus de liberdade, e fecha **por construcao**. Um executor que cumprisse exatamente o minimo entregaria *"o ansatz fecha em k=6"* com ajuste exato e 21 primos de apoio.

Esse e o modo de falha que o proprio lab registra como causa das retratacoes: `DOSSIE_C6.md` descreve o ajuste perfeito como *step 34* de uma stepwise sobre 34 primos, "saturado por construcao", declarado R3 por cinco agentes, todas erradas.

Na faixa cheia (39 primos, `p <= 409`) o veredito se inverte para NAO FECHA, entao a diferenca entre o minimo e o alvo foi a diferenca entre a conclusao certa e a oposta. Nenhuma norma viva exige hoje que a faixa minima seja declarada em funcao do numero de parametros.


## Custo estimado

Baixo. E uma linha de norma no papel do `planejador` (e, por consequencia, no gabarito de `tarefa.md`): toda tarefa que exija ajuste declara faixa minima `>= numero de parametros + margem`, e a tarefa declara o numero de parametros junto com a faixa.


## Critério de morte

Se, aplicada retroativamente as tarefas de ajuste ja fechadas desta linha, a regra nova nao mudar o minimo de nenhuma delas, ela nao esta mordendo nada e a tarefa derivada falha. `T-095` sozinha ja e um caso em que morde (minimo 21 contra 25 parametros).


## Busca de duplicata

Buscado em `research/oportunidades/` por `faixa`, `minimo`, `subdeterminado`, `saturado` e `amostra`. A classe `conclusao-alem-da-amostra` existe e e usada para entregas; nao ha oportunidade aberta que ataque a **formulacao da faixa minima pelo planejador**, que e onde o defeito nasce.


## Decisão

**Consertado.** Adicionada norma em `research/governanca/papeis/planejador.md`, dentro da
pergunta 1 ("As seis perguntas antes de aceitar"): quando a tarefa exige ajuste, o planejador
confere que a faixa mínima de amostra declarada garante equações `>=` parâmetros `+` margem, e
a tarefa passa a declarar o número de parâmetros ao lado da faixa. Citado o caso medido (`T-095`
§6.4: mínimo de 21 primos contra 25 monômios em `k=6`, fecha por subdeterminação e inverte para
NÃO FECHA na faixa cheia de 39 primos), no mesmo estilo dos exemplos já existentes (`OP-330`).
