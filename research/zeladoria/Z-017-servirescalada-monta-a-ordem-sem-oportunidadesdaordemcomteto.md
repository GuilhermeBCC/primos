---
id: Z-017
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: DESPERTAR.md
origem: T-116 (ordem de diretor por esgotamento, agente-1, 2026-08-27)
ator_fechamento: agente-2
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# Z-017 — servirEscalada monta a ordem sem oportunidadesDaOrdemComTeto: toda ordem de escalada chega com zero achados e sem oportunidades_omitidas, corte silencioso que DESPERTAR.md proibe

## O que esta errado

Em `research/ferramentas/despertar.js`, `servirEscalada` (linha 466) monta o objeto `ordem`
literal sem o spread `...oportunidadesDaOrdemComTeto(papel, ...)` que o caminho normal aplica
na linha 735 — entao toda ordem de escalada (esgotamento e muro) sai com `oportunidades`
ausente **e** `oportunidades_omitidas` ausente.

Medido na propria ordem desta rodada (`agente-1`, `T-116`, 2026-08-27): o JSON servido tem as
chaves `tarefa, lab, titulo, papel, arquivo_do_papel, pasta, estado_atual, proximo_estado,
porque, subator, ator` — nenhuma das duas. No mesmo instante,
`oportunidades.js listar --papel-alvo diretor --estado aberta` devolve **41**, e o papel da
ordem de escalada e sempre `diretor` (linha 478, fixo). Com `TETO_OPORTUNIDADES_NA_ORDEM = 12`,
o esperado seriam 12 achados mais um `oportunidades_omitidas` de 29 — chegaram 0, sem aviso.

Sao duas normas de `DESPERTAR.md` divergindo do codigo, nao uma:

- secao 2, *"`oportunidades` sao achados abertos que alcancam esta ordem, e voce tem de le-los"* —
  o canal `papel_alvo` foi criado justamente para rotear achado de **processo**, que e o tipo
  que uma ordem de escalada recebe;
- secao *"A ordem cabe 12 oportunidades, e diz quantas ficaram de fora"* — *"O corte **nunca**
  e silencioso, pela mesma razao que um bundle truncado e proibido: produz trabalho que parece
  completo e nao e."* Aqui o corte e de 100% e e silencioso.

O custo nao e hipotetico: `OP-475` (aberta, `papel_alvo: diretor`) descreve exatamente o
defeito de roteamento desta faixa de ordem, e nao alcancou o agente que recebeu esta faixa de
ordem. Distinto de `OP-475`/`OP-476`, que sao sobre a tarefa que a escalada nao destrava; este
e sobre os achados que a ordem nao carrega.

## O menor conserto

Um ato: acrescentar ao objeto `ordem` de `servirEscalada`, junto de `subator` e `ator`, a mesma
linha que o caminho normal ja usa —

```js
...oportunidadesDaOrdemComTeto("diretor", path.resolve(PROJECT_ROOT, root, m.tarefa.id)),
```

A funcao ja e exportada (linha 962) e ja implementa teto e aviso de omissao; nao ha logica nova.
`papel` e literal `"diretor"` nesta faixa (linha 478), e `m.tarefa.id` da o diretorio da tarefa,
que e o segundo sinal de roteamento (mencao a ferramenta ou artefato).

Criterio que mede o conserto: apos a mudanca, uma ordem de escalada de `diretor` traz
`oportunidades` nao vazia com `OP-475` entre elas, ou traz `oportunidades_omitidas` dizendo
quantas ficaram fora — hoje nao traz nenhuma das duas coisas.
