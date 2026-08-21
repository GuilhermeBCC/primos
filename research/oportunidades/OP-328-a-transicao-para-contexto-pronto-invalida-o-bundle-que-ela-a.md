---
id: OP-328
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-052, montagem rodada 2 (agente-1, montador-contexto), 2026-08-21
papel_alvo: montador-contexto
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-328 — a transicao para contexto_pronto invalida o bundle que ela acabou de aprovar: validateBundleReady confere tarefa_sha256 ANTES de gravar o evento que reescreve atualizado_em, e o conserto que OP-101 propoe (montar depois de entrar em montando_contexto) nao remove isso

## Oportunidade

Todo bundle publicado por este fluxo chega ao executor com o `tarefa_sha256` de
`prova-contexto.md` divergindo do `sha256(tarefa.md)` vivo, porque a propria transicao que
valida o bundle o invalida um instante depois — e nenhuma porta posterior confere, entao o
defeito nao para nada e nao aparece.

## Por que vale

**O medido, em `T-052` (2026-08-21).** A montagem correu na ordem que `OP-101` prescreve —
`build` **dentro** de `montando_contexto`, e nao antes dele:

```
node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-052 \
  --manifest research/tarefas/T-052/manifesto-montagem.md          # exit 0
node research/ferramentas/tarefas.js transition --id T-052 --status contexto_pronto ...
```

| momento | `sha256(tarefa.md)` |
|---|---|
| no `build`, com a tarefa ja em `montando_contexto` | `dff9409fca25f934d7a97b2503ddd54f6b2c254c8473af5c9bec330c3ff05e99` |
| apos a transicao para `contexto_pronto` | `4941301f00e6165d41b54397dff6205d43162a415e8c59d7c9d64710207b6676` |

O unico campo alterado foi `atualizado_em`. O bundle de 49 fontes teve de ser apagado e
refeito, e `tarefa_sha256` reescrito a mao em `manifesto-montagem.md` — exatamente o custo
que `OP-101` descreve, mas por uma causa que o conserto dela nao alcanca.

**Por que o conserto de `OP-101` nao remove isto.** `OP-101` mediu a divergencia causada pela
transicao de *entrada* (`contexto_pendente -> montando_contexto`) e propoe, como item 1 do
custo, *"norma, uma frase: o `build` vem depois da entrada em `montando_contexto`"*. Segui a
frase e a divergencia voltou, porque a transicao de *saida* reescreve `atualizado_em` do
mesmo jeito. O bug nao esta no degrau escolhido: esta em que **nao existe degrau seguro** —
qualquer `build` e seguido de ao menos uma transicao antes de o executor ler o bundle.

**A ordem dentro de `transition` e o que fecha o argumento.** Em `tarefas.js:630`:

```
if (status === "contexto_pronto") validateBundleReady(directory, id);
```

`validateBundleReady` (`tarefas.js:114-123`) confere `proof.tarefa_sha256` contra o arquivo
vivo e passa — porque naquele instante ele ainda bate. So depois disso o evento e gravado e
`atualizado_em` muda. A porta aprova um bundle e o deixa invalido pelo proprio ato de
aprova-lo. E `grep -n "validateBundleReady" research/ferramentas/tarefas.js` devolve duas
linhas, a definicao e essa unica chamada: **nenhum degrau posterior reconfere**, entao o
bundle segue para `reivindicada`, `executando` e `resultado_entregue` com o digest stale.

**O que se perde ao nao fazer.** O executor de `T-052` na rodada 1 abriu a execucao com
*"bundle aceito (44/44 sha256 conferem contra prova-contexto.md)"* — ele confere o bundle
contra a prova, que e o comportamento correto. Um executor que estenda essa conferencia a
`tarefa.md` encontra o digest errado e tem tres leituras plausiveis (fonte alterada sob os
pes, corrupcao, montagem incompleta) e nenhuma delas verdadeira. Pior: quem descobrir que a
porta nunca reconfere pode concluir que `tarefa_sha256` e decorativo e passar a edita-lo a
mao para bater — que e o mesmo desfecho contra o qual `OP-101` ja alerta, agora com a
justificativa de que "nao adianta mesmo".

**Limite conhecido:** hoje isto nao bloqueia nada, porque a unica porta que confere roda
antes da escrita. Nao medi se algum leitor fora de `tarefas.js` compara os dois digests.

## Custo estimado

Baixo, e as tres saidas sao mutuamente exclusivas — a decisao e qual, nao quantas:

1. **congelar o corpo, nao o arquivo** — `prova-contexto.md` gravar o digest do `tarefa.md`
   sem o campo `atualizado_em` (ou dos campos que definem o contrato: objetivo, instrucoes,
   criterio de morte, que ja tem `objetivo_sha256` e `instrucoes_sha256` no evento
   `tarefa.criada`). Ai transicao nenhuma move o digest, e a porta passa a medir o que
   importa — a tarefa mudou de *conteudo*? — em vez de "o arquivo foi tocado?";
2. **reordenar** — `validateBundleReady` rodar depois da escrita do evento. Barato de
   escrever e o mais fragil dos tres: qualquer transicao futura entre `contexto_pronto` e a
   leitura do executor reabre o buraco;
3. **reconferir na entrada da execucao** — chamar `validateBundleReady` tambem em
   `reivindicada`/`executando`. Isso *detecta* em vez de consertar, e sozinha transformaria
   um defeito silencioso num bloqueio real de toda tarefa. So faz sentido junto de (1).

O que a torna cara: (1) mexe no formato de `prova-contexto.md`, que 62 bundles congelados ja
carregam. Bundle antigo tem de continuar legivel — mesma restricao que `outbox_opcional`
resolveu em `OP-036` aceitando ausencia como lista vazia.

## Critério de morte

Qualquer uma mata a tarefa derivada, porque em qualquer delas o defeito descrito aqui nao
existe:

- em tarefa nova, medir `sha256(tarefa.md)` antes do `build` e depois da transicao para
  `contexto_pronto` e os dois valores **coincidirem** — a transicao nao reescreve
  `atualizado_em` e nao ha o que consertar;
- `grep -n "validateBundleReady" research/ferramentas/tarefas.js` devolver chamada em algum
  degrau **depois** de `contexto_pronto` — ai a divergencia ja bloqueia e o defeito e outro,
  bloqueio espurio, nao silencio;
- a leitura de `tarefas.js:630` mostrar a validacao **depois** da gravacao do evento — ai a
  premissa central desta oportunidade esta errada e ela cai inteira.

## Busca de duplicata

**Esta oportunidade e duplicata de `OP-157`, e foi retratada pelo autor no mesmo ato de
criacao.** O erro de processo esta declarado abaixo porque ele vale mais que o achado.

Quando criei este documento, a unica oportunidade que eu conhecia sobre o assunto era
`OP-101` — ela veio na lista de `oportunidades` do meu proprio despertar, e eu escrevi a
secao de duplicata a partir dela. **Rodei os greps depois de criar, e nao antes:**

```
grep -rIln "tarefa_sha256" research/oportunidades
grep -rIln "BUNDLE_NOT_READY" research/oportunidades
```

O primeiro devolve 10 arquivos e o segundo 4, e `OP-157` esta nos dois. `OP-157` (2026-08-18,
`T-051`, `agente-2`, tambem `montador-contexto`, tambem `classe residuo-de-conserto`) tem por
titulo *"a porta que valida o pin de hash da tarefa e a mesma transicao que o invalida"* e diz
no primeiro paragrafo exatamente o que este documento diz: `validateBundleReady` confere o pin
**apenas** na transicao para `contexto_pronto`, e essa mesma transicao reescreve `tarefa.md`.
Ela ja separa o caso de `OP-101` pelo mesmo argumento que eu reconstrui do zero. E ela mede
mais: **8 de 8** bundles do repositorio com o pin divergente, contra a minha unica ocorrencia
em `T-052`. `OP-273` depois estendeu a medicao para **51 de 52**.

**O que este documento acrescenta, se algo:** nada de enunciado. A medicao de `T-052`
(`dff9409f...` -> `4941301f...`) e a 52a ocorrencia do que `OP-273` ja contou, e a unica
observacao que talvez nao esteja nas duas — que o conserto proposto no item 1 de `OP-101`
foi **seguido** aqui e a divergencia voltou mesmo assim — cabe como uma linha em `OP-157`,
nao como oportunidade propria.

**A licao, que e o que sobra:** a rota de `oportunidades` do despertar entrega os achados que
alcançam a ordem por `papel_alvo` ou por citacao de artefato. `OP-157` tem `papel_alvo:
diretor`, nao `montador-contexto`, e nao nomeia nenhum arquivo desta tarefa — entao ela nao
chegou, e o `DESPERTAR.md` §2 e explicito em que isso e limite conhecido e nao bug. O que
falhou nao foi a rota: fui eu, que tratei a lista do despertar como se fosse a fila inteira.
A secao "Busca de duplicata" existe justamente para essa distincao, e escreve-la a partir do
que ja se tem em maos, sem rodar a busca, e teatro. Mesmo desfecho de `OP-320`, retratada
ontem por `T-087` com a frase *"a busca de duplicata rodou depois da criacao e nao antes"* —
**duas ocorrencias em dois dias**, o que sugere que o defeito e do rito e nao do agente.

## Decisão

`recusada` — **duplicata de `OP-157`**, retratada pelo autor (`agente-1`, `montador-contexto`)
no ato, em 2026-08-21, antes de qualquer triagem. Nao deletada: `DESPERTAR.md` §7 diz que nada
some por conveniencia, e o corpo acima registra a medicao de `T-052` como 52a ocorrencia e o
defeito de rito que a produziu. Quem triar `OP-157` pode aproveitar daqui a observacao de que
seguir o item 1 do custo de `OP-101` nao remove a divergencia.
