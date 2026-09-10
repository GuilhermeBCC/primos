---
id: OP-706
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-135, montagem de agente-3 em 2026-09-10
papel_alvo: agente-cientifico
criado_em: 2026-09-09
atualizado_em: 2026-09-10
---

# OP-706 — motor.py nao tem bloco research-meta e nao esta em propriedade.md, entao nao resolve em bundle nenhum: as 3 tarefas que o nomeiam como ENTRADA POR CAMINHO (T-135, T-138, T-143) tem ZERO linhas dele na tabela Arquivos

## Oportunidade

`research/ferramentas/harness/motor.py` nao pode ser congelado em bundle nenhum, e acrescentar
o bloco `# research-meta` de sete linhas no topo do arquivo o resolve.

## Por que vale

`montar-contexto.js` resolve uma linha de `## Arquivos` por quatro portas, e `motor.py` falha
nas quatro:

- `ownershipByEntity(propriedade.md)` — `grep -n "motor.py\|harness" research/migracao/propriedade.md`
  devolve **zero linhas**;
- `researchFrameworkSource` (`:184-:194`) — exige `parseMarkdownFile(file).metadata.id` igual a
  entidade declarada. `motor.py` comeca com docstring `"""Driver do primos...`, sem bloco de
  metadados, entao `metadata` e vazio;
- `artefatoOutboxConcluida` — so casa `research/tarefas/T-NNN/outbox/`;
- `entidadeLegada` — so casa `legacy/`, `obsidian/`, `fontes-legadas/`.

Medido em 2026-09-10, montando `T-135` com a linha declarada:

```
"unresolvedReferences": [
  { "referencia": "research.ferramenta.harness.motor",
    "motivo": "entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/: research/ferramentas/harness/motor.py" }
]
```

**Nao e limite da ferramenta.** `RX_RESEARCH_META` (`montar-contexto.js:174`) aceita `//` **e**
`#` como marcador de comentario, precedido opcionalmente por shebang e linha de `coding:` — a
forma Python esta explicitamente prevista. O que falta e o bloco no arquivo.

**Alcance medido**, varrendo o paragrafo `ENTRADAS POR CAMINHO:` das `tarefa.md`: tres tarefas
nomeiam `motor.py` — `T-135`, `T-138`, `T-143`. Nas tres, `awk` sobre a secao `## Arquivos` do
`manifesto-montagem.md` devolve **zero** linhas com `motor.py`: ele so aparece na prosa de
`## Instrucoes`. Nenhuma tarefa sobre o driver jamais teve o driver dentro do proprio bundle.

Isto e a **causa** do que `OP-538` (encerrada) tratou como sintoma: la o conserto foi tornar a
omissao nao-silenciosa (`paragrafoEntradasPorCaminho`, `:258-:269`), e a omissao passou a ser
reportada. Reportada, porem, ela continua acontecendo, e agora bloqueia a montagem por `§0.5` do
papel `agente-cientifico` em vez de passar muda — que e melhor, e ainda assim impede a tarefa.

## Custo estimado

Baixo em codigo: sete linhas de comentario no topo de `motor.py`, na forma que
`extrair-declaracao-js.js` ja usa, trocando `//` por `#`.

O que a encarece e a decisao de **id**: `motor.py` e o unico `.py` do harness fora de
`versoes/`, e o `id` escolhido entra no ledger de toda montagem futura que o congele. Escolher
`research.ferramenta.harness.motor` custa nada agora e nao se troca depois sem reescrever pinos.
O bloco tambem tem de ser conferido contra `validar.js`, que ja cobra cabecalho de codigo.

## Critério de morte

Uma montagem que declare `research/ferramentas/harness/motor.py` na tabela
`## Arquivos` fecha com `unresolvedReferences` vazio para essa linha e grava
`bundle/arquivos/research/ferramentas/harness/motor.py`. Se o bloco entrar e a linha continuar
irresoluvel, a hipotese (falta so o cabecalho) esta errada e o defeito e outro.

## Busca de duplicata

`node research/ferramentas/oportunidades.js listar --estado aberta` em 2026-09-10:
113 abertas. `grep -rli "motor.py" research/oportunidades/*.md`, excluidos os `.log.md`, devolve
**15** arquivos. Li o `estado:` e o titulo dos 15, e o corpo integral de tres (`OP-538`, `OP-539`,
`OP-585`); nenhum trata de congelar `motor.py` em bundle. O denominador desta busca e a fila de
oportunidades, nao o acervo: se a mesma medicao existir fora dela, esta busca nao a alcanca.

- `OP-538` (**encerrada**) e a mais proxima e e materialmente distinta: mede a *prova-contexto de
  T-135 declarar zero exclusoes*, e foi fechada tornando a omissao visivel. Nao toca no motivo
  pelo qual a fonte nao resolve;
- `OP-527` (aceita) e a mesma forma em `T-126`, tambem sobre a tabela de Exclusoes;
- `OP-588`, `OP-546`, `OP-554`, `OP-553`, `OP-540` tratam do comportamento do driver (camada 1,
  `resumo.json`, ancora larga), nao da sua entrada em bundle;
- `OP-539` (aceita) e a analoga para os `caso.json` de `C-074`/`C-081`: artefato nomeado por
  entrega e ausente do repositorio. Mesma familia, objeto distinto.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
