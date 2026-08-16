---
id: OP-096
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-041 (agente-3, revisor-integrador), atestado de rito
papel_alvo: diretor
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-096 — papel do revisor-integrador lista return_for_formal_fix como decisao valida, mas em_conformidade so tem arestas terminais: o menor conserto do parecer nao tem rota de volta e o numero sabido divergente foi para a superficie canonica

## Oportunidade

`revisor-integrador.md` §7 lista `return_for_formal_fix` entre as decisoes validas, e §3 manda
**devolver para conserto** o defeito de forma. `tarefas.js` nao tem a aresta: `NEXT` e derivado
de `STATES` por indice, `em_conformidade` e o ultimo, e por isso suas unicas saidas sao
`concluida`, `falhou` e `cancelada` (`TERMINAL`). Nao existe caminho de `em_conformidade` de
volta a `resultado_entregue` nem a `executando`.

Consequencia medida em `T-041`, nesta rodada: `RC-T-041` (severidade `menor`, **aberta**) pede
dois consertos de **texto** — trocar `7 citam` por `8` na secao 5 da auditoria e declarar as 3
truncagens de ID na secao 2 — e declara que *a entrega integra como esta*. O integrador tinha
tres saidas reais: aceitar com o texto errado, **falhar** uma entrega cujo nucleo (45 de 45
verbatim, 45 de 45 digests contra o legado vivo) esta intacto, ou editar o artefato do executor
— que e o que a separacao de papeis proibe. Aceitei, e a auditoria foi para
`research/migracao/auditorias/stv-s5-preparada-2026-08-15.md` **com o `7`**, qualificado por uma
nota minha, porque nenhum mecanismo do fluxo devolve a tarefa para o conserto de uma linha.

## Por que vale

O que se perde ao nao fazer e especifico e ja aconteceu: **achado `menor` com conserto conhecido
morre quando a tarefa fecha**. `RC-T-041` continua `aberta` para sempre — nada a le, nada a
reserva, e `em_conformidade` nao volta. A alternativa disponivel hoje e desproporcional nos dois
sentidos: `falhou` descarta 45 transcricoes corretas por causa de um digito, e aceitar carimba na
superficie canonica um numero que o proprio acervo, duas pastas adiante, mede diferente.

E o gemeo de `OP-081` no outro degrau: la `em_revisao` nao tem aresta para `bloqueada` e o
parecer **bloqueante** prende a tarefa sem saida; aqui `em_conformidade` nao tem aresta de
devolucao e o parecer **menor** nao tem como ser atendido. Os dois vem da mesma construcao —
`NEXT` derivado de indice numa lista linear, com as excecoes acrescentadas a mao.

## Custo estimado

Baixo no codigo, medio na decisao. No codigo sao duas linhas na vizinhanca de
`NEXT.em_revisao.add(...)` (`research/ferramentas/tarefas.js`) para abrir
`em_conformidade -> resultado_entregue`, mais a guarda que impede a devolucao de virar rota de
fuga do integrador que nao quer decidir.

O que a torna cara e o desenho, nao a edicao: a devolucao precisa **exigir o parecer que a
motiva** (senao vira devolucao por gosto, e o integrador julga merito pela porta dos fundos), e
precisa dizer quem executa o conserto — o executor original ja gastou seu turno, e um quarto ator
na mesma tarefa mexe na conta de quorum.

## Critério de morte

A tarefa derivada **falha** se, apos a mudanca, uma entrega com parecer `menor` aberto e conserto
de texto declarado nao puder percorrer `em_conformidade -> resultado_entregue -> em_revisao ->
em_conformidade -> concluida` com os atores que o quorum ja permite — ou se a nova aresta aceitar
devolucao **sem** parecer aberto que a justifique, o que a transformaria em rejeicao sem lastro.

Falseia tambem por medicao no acervo: se um levantamento dos pareceres `menor` com estado
`aberta` e alvo em tarefa `concluida` devolver **zero**, o problema que esta oportunidade descreve
nao existe na pratica e ela deve ser encerrada. Hoje `RC-T-041` sozinha ja da 1.

## Busca de duplicata

Buscado em `research/oportunidades/` por `menor conserto`, `conserto pendente`, `parecer aberto`
e `achado menor`; e conferidos titulo a titulo os defeitos de maquina de estado.

| candidata | por que nao e a mesma |
|---|---|
| `OP-081` | mesma **forma** (aresta que falta), degrau e severidade diferentes: la `em_revisao -> bloqueada` para parecer **bloqueante**; aqui `em_conformidade -> resultado_entregue` para parecer **menor**. Consertar uma nao conserta a outra |
| `OP-030` | mede reserva que transiciona sem conferir artefato — ja **encerrada** pelo conserto que criou os degraus de veredito. E a construcao que deixou `em_conformidade` como ultimo estado, mas o defeito medido la e outro |
| `OP-072` | achado do mesmo papel (`revisor-integrador`) em `T-035`; conferido: nao trata de aresta de devolucao |
| `OP-093` / `OP-094` | sao as **causas** dos dois consertos de `RC-T-041` (varredura e truncamento de ID), no nivel da ferramenta. Nenhuma das duas devolve o texto ja escrito ao fluxo |

Nao encontrada duplicata.

## Decisão

**Encerrada em 2026-08-15 — e a verificação achou que o conserto que a resolveria estava
quebrado.**

## A aresta existe, e é de `OP-077`

`OP-096` e `OP-077` são **a mesma divergência**, achadas de forma independente em tarefas
diferentes (`T-041` e `T-037`) — a busca de duplicata de nenhuma das duas encontrou a outra.
`OP-077` foi consertada primeiro: `NEXT.em_conformidade.add("resultado_entregue")`.

Verificado **rodando**, não lendo: `em_conformidade → resultado_entregue` transiciona, e a
tarefa reentra na cadeia de julgamento sem estado novo.

## O defeito que a verificação achou

`OP-077` também declarou ter posto a guarda que impede o executor de devolver a própria
entrega passando-se por integrador. **A guarda existia e não barrava.**

```
primeira volta:  integrador devolve            -> passa (correto)
segunda volta:   EXECUTOR devolve a si mesmo   -> PASSAVA (defeito)
```

A causa é `atorDe`, que varre os eventos de trás para frente e devolve a transição **mais
recente** para o estado. Depois da primeira devolução, a transição mais recente para
`resultado_entregue` é a **do integrador** — então a guarda comparava o ator contra o
integrador da volta anterior, e o executor real passava.

Guarda que funciona na primeira volta e falha na segunda é pior que guarda ausente: ela
aparece nos testes e no código como se protegesse.

**O mesmo engano atingia `ator_entrega`** (`tarefas.js:307`), que é o campo com que
`despertar.js` impede *"quem entregou não revisa"* — depois de uma devolução, o executor
real deixava de ser barrado da própria revisão.

`atorDe` ganhou filtro opcional de **estado de origem**, e os dois pontos passaram a pedir
`("resultado_entregue", "executando")` — a entrega normal, não a devolução. Travado por
teste que faz o roundtrip completo e exige `SEPARACAO_VIOLADA` na segunda volta.

## O resíduo, e por que fica

O caso que originou esta oportunidade — a auditoria de `T-041` publicada com `7 citam` onde
são `8` — **não é retroagido**. `T-041` está `concluida`, que é terminal: a aresta nova não
alcança tarefa fechada.

E o registro está honesto do jeito que já estava: `research/migracao/auditorias/stv-s5-
preparada-2026-08-15.md` carrega a nota do integrador qualificando o número, o corpo do
executor não foi editado, e `RC-T-041` segue **aberta** como registro do conserto pendente.
O integrador fez a coisa certa com as três saídas ruins que tinha; agora existe uma quarta.

**O que ficou de fora:** um estado `devolvida` dedicado. A reentrada usa
`resultado_entregue`, que é onde a cadeia de julgamento já sabe correr — estado novo
custaria máquina nova para o mesmo efeito.
