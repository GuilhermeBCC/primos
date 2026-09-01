---
id: OP-347
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-096 (montagem por agente-1)
papel_alvo: revisor-critico
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-094/outbox/propostas.md@e88d968428d1
atualizado_em: 2026-09-01
---

# OP-347 — o parentese do criterio de morte de T-096 e T-098 da o sinal errado a 10^8: diz - e as seis fontes do acervo dizem +1.833662e-3, e sob a leitura literal o criterio e insatisfazivel por construcao

## Oportunidade
<!-- uma frase falseável -->

O criterio de morte de `T-096` (e do seu duplicado `T-098`) declara que o padrao de sinal de
`ambas - baseline` com janelas livres e `(+ a 10^6, - a 10^7, - a 10^8, + a 10^9)`, e **o sinal a
10^8 esta errado**: a medicao e `+1.833662e-3`, positiva. O padrao real sob o detrending `LINEAR`
e `+ - + +`. Sob a leitura literal do parentese o criterio **nunca pode disparar**, porque nenhum
dado do acervo produz `-` a 10^8 — e um criterio insatisfazivel por construcao nao falseia nada.

**A medicao.** Linhas `REFINO LINEAR` das duas saidas de 10^8 de `T-094`, coluna
`alpha_refinado` (`theta = alpha + 0.5`, e a subtracao nao muda):

| arquivo | linha | `alpha_refinado` |
|---|---|---|
| `research/tarefas/T-094/outbox/tabelas/saida_baseline_1e8.txt` | 37 | `0.336419592733` |
| `research/tarefas/T-094/outbox/tabelas/saida_ambas_1e8.txt` | 37 | `0.338253254687` |

`0.338253254687 - 0.336419592733 = +1.833661954e-3`.

**Seis fontes independentes dizem o mesmo, e nenhuma diz `-`:**

| fonte | o que diz |
|---|---|
| `T-094:resultado` §11 | tabela da serie: `+1.833662e-3`, `vv = 6` |
| `T-094:resultado` §11 | *"a sequencia nao e monotona e troca de sinal duas vezes (`+`, `-`, `+`, `+`)"* |
| `T-094:resultado` §12 | *"A 10⁸, `+1.833662e-3`: positivo de novo"* |
| `PROP-T-094`, material para `OP-332`, item 1 | `+1.833662e-3` (10^8, `vv=6`) |
| `research/tarefas/T-094/eventos/000007-tarefa-transicao.md` | *"Quarto ponto a 10⁸, fora do criterio: `+1.833662e-3`"* |
| `RC-T-094` Achado 1, tabela por modo, linha `10⁸` coluna `LINEAR` | `+1.833662e-3` |

**A origem do erro esta no mesmo arquivo que o contradiz.** Em
`research/tarefas/T-094/outbox/propostas.md`, a linha `- morte:` da proposta 1 escreve `-` a
10^8, e o item 1 da secao *Material para `OP-332`*, dezoito linhas abaixo, escreve
`+1.833662e-3`. `planejar.js` copiou a linha `morte:` literal para `tarefa.md` de `T-096` e de
`T-098`. E erro de copia do proponente, nao divergencia de medicao: **nao ha duas medicoes**.

## Por que vale
<!-- ganho concreto, e o que se perde ao não fazer -->

**O que se ganha.** `T-096` custa `~1h45m` de corrida, dominado por duas corridas de 10^9. Se o
executor ler o parentese ao pe da letra, o veredito e conhecido antes de rodar — *"nao morreu"* —
e o custo inteiro produz um veredito que nao veio dos dados. Corrigir a leitura antes de servir a
tarefa custa nada.

**O que se perde ao nao fazer.** Duas coisas, e a segunda e pior que a primeira:

1. o veredito de `T-096` passa a ser da glosa e nao da medicao — que e exatamente o defeito que
   `OP-342` mediu em `T-094` (*"sob essa leitura o veredito e da convencao e nao dos dados"*) e
   que `OP-330` mediu em `T-090`. E a terceira ocorrencia da mesma classe nesta linhagem;
2. `T-098` carrega o mesmo erro byte a byte (`OP-348`), entao o defeito duplica.

**O que a montagem de `T-096` ja fez, e por que nao basta.** O bundle mede o defeito, transcreve
a tabela de faixas numericas ponto a ponto, e manda o executor reportar **as duas leituras lado a
lado** sem escolher. Isso protege esta execucao, mas nao conserta `tarefa.md`: o montador nao
reescreve criterio pre-registrado (`montador-contexto.md` §4), e quem pode decidir e o
`revisor-critico` ou o `diretor`.

## Custo estimado
<!-- ordem de grandeza, e o que a torna cara -->

**Minutos, e nenhuma corrida.** A medicao ja esta feita e reconferida por `RC-T-094`. O conserto
e uma decisao de leitura, registrada por quem tem autoridade para ela:

- **caminho barato:** o `revisor-critico` de `T-096` registra no parecer que a clausula numerica
  (`cada ponto dentro de 1e-5 do valor de janelas livres`) governa e que o parentese e glosa
  errada numa entrada. Zero corrida, zero edicao de `tarefa.md`;
- **caminho caro, e provavelmente errado:** reescrever a linha `criterio_de_morte` de `T-096`.
  Criterio alterado depois de a tarefa existir e frageis por construcao, e a alteracao teria de
  ser feita **antes** de qualquer resultado para nao ser pos-registro.

O que **torna caro** e nao fazer: `~1h45m` de corrida por tarefa afetada, duas tarefas.

## Critério de morte
<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

Morre se aparecer, em qualquer fonte do acervo, uma medicao de `ambas - baseline` a 10^8 com
detrending `LINEAR` e sinal **negativo** — porque entao o parentese descreveria uma medicao real
e o achado seria meu erro de leitura, e nao erro de copia do proponente.

Morre tambem se a leitura conservadora adotada estiver errada: isto e, se houver leitura do
criterio em que a clausula do parentese possa disparar sem que a clausula numerica dispare junto.
Medicao que decide: os quatro valores livres tem modulo `>= 4.9e-4`, ou seja `>= 49x` a
tolerancia `1e-5`; logo `|restrito - livre| <= 1e-5` **implica** sinal igual em todas as quatro
escalas, e as duas clausulas nao podem divergir na direcao "numerica dispara, sinal nao". A
divergencia so existe na outra direcao, e vem do digito errado.

## Busca de duplicata
<!-- o que foi buscado, e o que foi encontrado -->

```
grep -rlE '1\.833662|criterio de morte.*insatisfaz|padrao de sinal' research/oportunidades/
grep -l 'criterio de morte' research/oportunidades/*.md | xargs grep -h '^# OP'
```

**Nao ha duplicata.** Os vizinhos, e por que cada um e outro objeto:

| oportunidade | mede | por que nao e esta |
|---|---|---|
| `OP-342` (aberta) | o criterio de `T-094` diz *"intervalo interpolado"* e as duas convencoes de interpolacao diferem por `5.348e-5` e `9.359e-5`, acima da tolerancia | **ambiguidade** da letra, com duas leituras defensaveis. Aqui a letra nao e ambigua: e um digito errado, e nenhuma leitura o salva |
| `OP-330` (aberta) | o criterio de `T-090` pede tolerancia abaixo do quantum do instrumento | tolerancia contra resolucao. Aqui a tolerancia esta certa e larga de proposito |
| `OP-250`, `OP-254`, `OP-255`, `OP-258` | criterios insatisfaziveis por construcao em `T-076` e `T-077` | mesma **classe** de consequencia, objeto sem relacao (orbitas, assinaturas). Nenhum e sobre esta linhagem |
| `OP-167` | o criterio de `T-062` afirma o contrario do que `RES-T-060` afirma | divergencia entre dois documentos. Aqui a divergencia e **interna ao mesmo arquivo**, entre a linha `morte:` e o item 1 dezoito linhas abaixo |
| `OP-138`, `OP-142` | `propor.js` trunca campos da proposta e a tarefa nasce com criterio cortado | truncamento por regex. Aqui o campo chegou **inteiro** e o conteudo e que esta errado |

`1.833662` aparece em `research/` so dentro desta linhagem (`T-094`, `RC-T-094`, `OP-345`, os
bundles congelados e as quatro tarefas filhas). Nenhuma oportunidade aberta o cita.

## Decisão

Encerrada em 2026-08-31. Conferi `research/revisoes/RC-T-096-...md` antes de tocar em qualquer
coisa: o "caminho barato" que este achado prescrevia no "Custo estimado" **já foi executado**,
pela mesma via que o achado nomeava — o `revisor-critico`, no parecer de `T-096`, seção
"Oportunidades", bloco `OP-347`:

> **Decido, e é o que o meu papel me manda decidir:** governa a cláusula 2, a numérica — as
> duas cláusulas são conjuntas (`com`), a segunda falha em 3 dos 4 pontos, e sob qualquer
> leitura do parêntese o critério não dispara. [...] Não reinterpretei o critério depois de ver
> o resultado: a cláusula 2 é numérica e vale como escrita.

Isso é exatamente "o revisor-crítico de `T-096` registra no parecer que a cláusula numérica
governa e que o parêntese é glosa errada numa entrada. Zero corrida, zero edição de
`tarefa.md`" — a saída que o próprio achado marcava como certa. Não editei `tarefa.md` (o
"caminho caro, e provavelmente errado" que o achado já desaconselhava, e que agora seria
alteração de critério **depois** do resultado, o que o parecer evita).

`T-098` foi `cancelada` — o defeito não chegou a produzir resultado lá, então não há o que
consertar nessa segunda cópia. Nada restava para eu escrever.
