---
id: Z-060
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: planejar.js
origem: T-167 (auditoria de rito da volta 2, por sub-auditoria-integrador no papel revisor-integrador)
ator_fechamento: agente-3
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Z-060 — planejar.js exige --ator na triagem e o descarta: nenhum registro nomeia quem triou uma tarefa, e nenhuma guarda de separacao pode le-lo

## O que esta errado

`research/ferramentas/planejar.js` **exige** `--ator` na triagem e nunca mais usa a variavel.
Medido por comando proprio em 2026-09-07T14:33:53-03:00:

```
$ grep -n "ator" research/ferramentas/planejar.js
235:  if (!op.morte) recusas.push("sem criterio de morte declarado (obrigatorio em todo tipo)");
247:  // ausencia de campo novo seria o retroativo obrigatorio que ja mordeu este repositorio
260:  const ator = String(options.ator || "").trim();
261:  if (!ator) throw new Error("--ator obrigatorio: quem planeja nao executa, e o fluxo confere.");
338:    throw new Error(`${op.id}: criterio de morte obrigatorio. Sem a medicao que faz a tarefa falhar, ela nunca termina.`);
411:  const plano = planejar({ root: flags.root, ator: flags.ator, teto: flags.teto ? Number(flags.teto) : undefined });
```

Seis linhas casam, e tres delas casam pela subcadeia `atorio` de *obrigatorio* e *retroativo*.
As unicas ocorrencias reais da variavel sao a leitura, a checagem de nao-vazio e a passagem da
flag pelo `main`. Conferido no mesmo comando: `criar(op, options)` nunca recebe `ator`,
`createTask` e chamado sem campo de ator, e `marcarEmTarefa` grava no historico da oportunidade
`papel: "planejador", origem: "planejar.js"` — **papel e ferramenta, nunca o ator**.

Consequencia no caso vivo, lida em 2026-09-07T14:28:41-03:00:
`research/oportunidades/OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.log.md`,
entrada 4, diz *"planejador | planejar.js | reclassificacao | aceita pelo planejador e
encaminhada para T-167"*. Nao ha, em `T-167`, em `OP-651` nem no git (o commit que criou a
tarefa e um autocommit de rotina), nenhum registro que nomeie o ator que triou.
`research/tarefas/T-167/tentativas.jsonl` so guarda ator a partir de `resultado_entregue`.

O efeito nao e cosmetico. A guarda de separacao de `research/ferramentas/tarefas.js` monta os
conjuntos de atores barrados **exclusivamente** a partir da cadeia de eventos da tarefa —
`executoresDe(eventos)`, `atoresDe(eventos, "em_revisao")` mais
`atoresDe(eventos, "em_conformidade", "em_revisao")`, e `atoresDe(eventos, "devolvida")`, nas
linhas devolvidas pelo mesmo comando as 14:33:53-03:00:

```
$ grep -n "const executores = executoresDe\|const juizesDeMerito\|const devolveram = atoresDe" \
    research/ferramentas/tarefas.js | cut -d: -f1
832
843
880
```

Como a triagem nao deixa evento nem campo, **nenhuma guarda pode referenciar o triador — nem
hoje nem depois**, e nenhuma auditoria pode reproduzir quem triou. O `--ator` obrigatorio da a
impressao contraria: a propria mensagem de erro afirma *"o fluxo confere"*, e o fluxo nao tem
o que conferir.

**Escopo, declarado.** Isto **nao** e afirmacao de que o triador deva ser barrado de julgar o
rito. A barra de `AGENTS.md` §2.5 nomeia duas exclusoes — executor e critico — e triar nao e
nenhuma das duas; mudar isso e norma, e norma e do dono. O defeito aqui e anterior a essa
pergunta: hoje ela **nao pode nem ser feita por comando**, porque o dado nao existe.

## O menor conserto

Persistir o ator da triagem onde alguma coisa possa le-lo. O ato mais barato que fecha o
buraco sem tocar norma: passar `ator` de `planejar()` para `criar()` e dali para
`marcarEmTarefa`, acrescentando-o a entrada de historico da oportunidade que hoje so grava
`papel: "planejador", origem: "planejar.js"`.

Se nao couber num ato — porque a alternativa mais forte, gravar o ator no evento
`tarefa.criada`, muda o schema de evento e o que a cadeia de hashes cobre —, o item **promove**
para oportunidade, e a decisao de escopo (historico da OP, campo de evento, ou os dois) nao e
do zelador.

**Alternativa honesta, se a decisao for nao persistir:** retirar a exigencia de `--ator` ou
reescrever a mensagem, porque uma flag obrigatoria que o codigo joga fora e cuja mensagem
promete *"o fluxo confere"* documenta um controle que nao existe.
