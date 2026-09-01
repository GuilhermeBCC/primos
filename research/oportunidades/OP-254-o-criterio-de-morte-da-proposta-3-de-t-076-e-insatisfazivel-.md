---
id: OP-254
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-076 (revisao critica, agente-3)
papel_alvo: planejador
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-076/bundle/arquivos/research/governanca/papeis/revisor-critico.md@6107f18ff7e9
  - research/tarefas/T-076/outbox/propostas.md@7d9c462ce020
atualizado_em: 2026-08-31
---

# OP-254 — o criterio de morte da proposta 3 de T-076 e insatisfazivel por construcao: acrescentar primos so refina assinatura e nunca funde duas distintas, logo assinatura partilhada entre classes nunca pode aparecer (cruzam_classe=0 com 2,4,3 e 7 primos)

## Oportunidade

A proposta 3 de `research/tarefas/T-076/outbox/propostas.md` pede medir se a disjunção
`assinaturas_presentes_em_mais_de_uma_classe = 0 de 18` sobrevive a primos fora dos 7 do
gate, e declara: *"falha se, medindo W em ao menos 3 primos fora dos 7 do gate, alguma
assinatura passar a ser partilhada por orbitas de duas classes distintas"*. Esse critério
**não pode disparar**: a assinatura é a tupla de `W` sobre um conjunto de primos, e
acrescentar coordenadas só pode **separar** órbitas que já eram iguais — nunca igualar duas
que já diferiam. Como as 18 assinaturas nos 7 primos já são puras por classe, com mais
primos continuam puras, qualquer que seja o valor de `W` nos primos novos.

## Por que vale

É a **terceira** ocorrência da mesma classe de defeito na mesma linha de pesquisa: `OP-235`
(ramo 2 do critério de morte de `T-053`), `OP-250` (ramo 2 do critério de morte de `T-076`)
e agora esta, com a diferença de que as duas primeiras foram apanhadas na montagem e esta
teria entrado na fila como tarefa se a confirmação de propostas fosse carimbo. O ganho é o
planejador passar a exigir, de todo critério que conte elementos distintos sobre uma
partição, a direção em que a contagem pode se mover: refinamento é monótono, e critério
escrito na direção monótona errada é rito, não teste. O que se perde ao não fazer é uma
rodada inteira de execução para redescobrir que a medição não podia falhar — foi o custo de
`T-053` e de `T-076`, duas vezes.

Nota: a pergunta de fundo da proposta é legítima e não morre com o critério. Não escrevo o
critério substituto — quem propõe é quem o escreve (`revisor-critico.md` §10), e esta
oportunidade é do defeito, não da tese.

## Custo estimado

Baixo para o diagnóstico, que já está medido abaixo. O custo real é de norma: uma linha no
papel do planejador exigindo a direção de monotonia, e a triagem das propostas de tarefa que
contam elementos distintos.

## Critério de morte

Falha se existir uma definição de assinatura usada nesta linha em que acrescentar uma
coordenada possa **fundir** duas assinaturas antes distintas — porque então a monotonia que
esta oportunidade afirma não vale e o critério da proposta 3 era satisfazível. Falha também
se, medido sobre as 571 órbitas, algum subconjunto próprio dos 7 primos produzir
`assinaturas_presentes_em_mais_de_uma_classe` **maior** que o do conjunto completo em algum
par de subconjuntos encaixados — o que contradiria a direção medida.

## Busca de duplicata

Medido por `agente-3` em `scratchpad/RC-T076/check.js`, sobre as tabelas congeladas do
bundle `bce86169-2ffc-4cc7-8ffd-be0055022118`:

```
primos=61                      sig_571=17 cruzam_classe=1
primos=61+73                   sig_571=18 cruzam_classe=0
primos=61+73+89+97             sig_571=18 cruzam_classe=0
primos=101+109+113             sig_571=18 cruzam_classe=0
primos=61+73+89+97+101+109+113 sig_571=18 cruzam_classe=0
```

A série é monótona no sentido oposto ao do critério: o compartilhamento só cai quando se
acrescentam primos, e já está em 0 com dois deles.

Busca de duplicata na fila: `OP-235` e `OP-250` são a mesma classe de defeito (critério de
morte insatisfazível por construção) em alvos diferentes — `T-053` e o ramo 2 de `T-076` —
e nenhuma das duas mede a monotonia de refinamento nem alcança as propostas do canal
`propor.js`. Esta não é duplicata das duas; é a terceira ocorrência, e o que ela acrescenta
é o ponto de interceptação (a confirmação de propostas) e o teste genérico (direção da
monotonia).

## Decisão

Conferido em 2026-08-31: a proposta 3 já foi **recusada** pelo próprio revisor-crítico
(agente-3) em 2026-08-20, verbatim em `research/tarefas/T-076/outbox/propostas.md`, "Decisão
de agente-3", item 3 — pelo mesmo motivo que esta oportunidade registra (critério insatisfazível
por construção, monotonia na direção errada). A proposta nunca virou tarefa; não há artefato
vivo carregando o critério defeituoso adiante. O único conserto que resta é o de norma que o
"Custo estimado" já isolava: "uma linha no papel do planejador exigindo a direção de
monotonia" — isso é `research/governanca/papeis/planejador.md`, governança protegida por
`PAPEIS.md` §8 (`grep -n "monoton" planejador.md` confirma que a regra ainda não existe lá).
Estado: aceita — bloqueio real de governança, não falta de tempo.
