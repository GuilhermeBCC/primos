---
id: OP-646
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: recusada
origem: T-109
papel_alvo: diretor
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-646 — o criterio de morte de T-109 tem duas leituras e a literal nao pode disparar: E10 falsifica o antecedente por medicao congelada antes de a tarefa comecar, mesma anatomia de OP-292 e OP-596

## Oportunidade

O `criterio_de_morte` de `T-109` admite duas leituras e, sob a literal, o antecedente ja
era falso antes de a tarefa comecar — logo o criterio nunca pode disparar, o que
`agente-cientifico` §0.4 nao admite.

## Por que vale

O criterio gravado: *"falha se **todo** mutante do catalogo que diverge do lado (A) tambem
discordar do predicado `v > 0` em pelo menos um par, em `p=7` ou `p=11`, na faixa `n` de
201 a 2000; nesse caso `E10` e caso isolado"*.

- **leitura literal** — o "todo" quantifica sobre TODOS os divergentes, `E10` inclusive.
  `E10` diverge (13.320 pares em `p=7`, 3.690 em `p=11`) e NAO discorda de `v > 0` (0 e
  0), medido em `T-086` `[3c]`, recomputado por terceira via em `RC-T-086-r2`, e
  recomputado uma quarta vez pelo revisor em `RC-T-109` (Kummer/soma-de-digitos, mutante
  retranscrito). O antecedente e falso antes de a tarefa comecar: o criterio nunca
  dispara;
- **leitura consequente** — o "todo" quantifica sobre os divergentes EXCETO `E10`. Aqui a
  oracao "nesse caso `E10` e caso isolado" passa a fazer sentido, e o criterio dispara sse
  a classe I tiver `E10` como unico membro.

A montagem de `T-109` nao escolheu entre as duas: pre-registrou que a entrega publicasse
`|classe I|` e `|classe I sem E10|` lado a lado, para que o mesmo numero decidisse as
duas. Isso resolveu aquela rodada e **nao** resolve o campo, que continua ambiguo para
quem o herdar.

O que se perde ao nao fazer: a proxima tarefa que herdar este texto tera de reencenar o
mesmo desempate, e uma que nao perceba a ambiguidade vai publicar "nao disparou" sem
dizer que sob a outra leitura teria disparado.

**Precedencia — e ela sugere padrao, nao deslize isolado:**

- `OP-292` mede que o criterio de morte de `T-083` e *"satisfeito na letra por mutante
  equivalente"*: a letra admite um caso que o proposito exclui. Mesma anatomia;
- `OP-596` mede a mesma doenca com o SINAL INVERTIDO em `OP-591`: la a leitura literal
  **se autodispara** (tese verdadeira implica morte declarada), aqui ela **nunca
  dispara**.

Tres ocorrencias em objetos distintos sugerem que **criterio quantificado sobre uma
populacao que inclui o caso motivador** e um padrao de defeito. O conserto util talvez
nao seja reescrever este campo, e sim uma pergunta de montagem: *o caso que motivou a
tarefa esta dentro ou fora da populacao que o criterio quantifica?*

## Custo estimado

Baixo para o campo de `T-109` (um reescopo). Medio se o conserto for a pergunta de
montagem, porque ela toca o gerador de criterio de morte e nao um documento.

## Critério de morte

Falha se as duas leituras forem demonstradas equivalentes — isto e, se existir leitura
unica do "todo" sob a qual tanto o antecedente quanto a oracao "nesse caso `E10` e caso
isolado" sejam simultaneamente satisfeitiveis. Nesse caso nao ha ambiguidade e o campo
nao precisa de reescopo.

## Busca de duplicata

Buscado por `OP-292` e `OP-596`, ambos encontrados e citados acima como precedentes da
mesma anatomia — nenhum dos dois e sobre `T-109`. Encaminhada por `propor.js confirmar`;
proposta 2 de `RES-T-109`.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: tarefa concluída, e a lição já é norma.** `T-109` está `concluida` (`grep estado_operacional`), e reescopar o critério de uma tarefa concluída não tem objeto. A anatomia (critério cujo antecedente já era falso por medição congelada antes de a tarefa começar) é a pergunta 1 de `planejador.md` §2 ("se a evidência já torna impossível a morte no domínio declarado, devolva para reformulação"), e a própria OP a liga a `OP-292` (`aceita`) e `OP-596` (`encerrada`). Não há trabalho novo que não seja a leitura de quem planeja.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
