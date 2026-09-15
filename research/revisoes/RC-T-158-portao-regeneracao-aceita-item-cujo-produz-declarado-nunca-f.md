---
id: RC-T-158
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-158
ator: agente-1
severidade: maior
estado: aberta
origem: revisao de merito, resultado_entregue de T-158
criado_em: 2026-09-15T19:14:02-03:00
atualizado_em: 2026-09-15T19:14:02-03:00
---

# RC-T-158 — portao-regeneracao aceita item cujo produz declarado nunca foi gerado pela execucao

## Contrato e execução

O critério de morte pré-registrado em `tarefa.md` promete três medições: (2) teto/determinismo
sobre os `.js` elegíveis; (3) o portão implementado reprova as duas famílias que motivaram
`OP-577` na entrega original de `T-141`; (4) a execução não escreve na árvore git. `resultado.md`
declara as três sobreviventes e entrega `portao-regeneracao.js` + `medir-determinismo.js` +
tabelas brutas.

**O que de fato medi, e não apenas li:**

- Recontei os agregados de `outbox/tabelas/determinismo-2026-09-15.json` (`node -e`, ver histórico
  de comandos desta sessão): 73 arquivos, 1 estourou (`T-112/errata-r2.js`), 5 divergiram
  (`T-119`, `T-121`, `T-124`, `T-125`, `T-167`) — os números de `resultado.md` §2.2 batem.
- Reproduzi de forma independente, **fora do repositório** (cópia em scratchpad, nunca em
  `research/tarefas/`), as duas famílias do item 3: copiei `git show
  ccdf7533:research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js` (sha256
  `329cfa3c...`, bate com o congelado em `instrucoes.md`) mais os três arquivos de entrada que
  ele lê (`REGISTRY.md`, `arvore-hoje.txt`, `arvore-329f324e-pai.txt`, copiados do bundle real de
  `T-141`) para uma pasta `T-141-test` fictícia, escrevi um `regenerar.json` fiel aos dois
  comandos publicados por aquela entrega histórica, e chamei `validarRegeneracao` de
  `outbox/codigo/portao-regeneracao.js` diretamente. **Família 1** (sem `--json`): `exit=1`
  com a mensagem exata `TypeError: Cannot read properties of undefined (reading 'length')`
  citada em `instrucoes.md` — bate. **Família 2** (`--json`, `produz` sem o `.tsv`):
  `ARTEFATO_SEM_GERADOR` apontando exatamente `outbox/tabelas/artefatos-citados.tsv` — bate.
  O item 3 está corretamente medido e é reproduzível por quem não confiar na palavra do executor.
- Testei o controle inverso (item declara `produz` de um arquivo que o programa não escreve, mas
  o programa sai com `exit=0`): descobri que `validarRegeneracao` **não** trata esse caso como
  falha — ver Achado 1.
- Não reexecutei as 73×2 rodadas nem os testes de item 4 em escala real (custo alto e seria
  repetir, não conferir); avaliei a garantia de item 4 lendo o código (`cwd` sempre em `tmpRoot`,
  `--allow-fs-write` restrito a `tmpRoot`, `finally` remove a cópia) — consistente com a alegação,
  mas não é medição independente nova, é conferência de desenho.

**A lacuna:** o resultado entrega um portão que passa nas duas famílias que motivaram a OP, mas
o próprio mecanismo de comparação tem um buraco que nenhuma das duas famílias testadas exercita
— ver Achado 1. A seção 6 do próprio `resultado.md` já hedge isso ("não que o design final está
pronto para integração sem revisão de mérito"), e é exatamente esse hedge que este parecer cobra.

## Achados

**1 (maior) — item cujo `produz` nunca foi gerado pela execução não falha o portão.**
`outbox/codigo/portao-regeneracao.js:130-140` classifica um artefato declarado em `produz` como
`nao_gerado_pela_execucao` quando o arquivo não existe na cópia após a execução (`exit=0`), ou
como `publicado_ausente` quando o publicado não existe. Nenhum dos dois estados é tratado como
erro em `validarRegeneracao` (linhas 182-189): só `ARTEFATO_NAO_REGENERA` (hash diverge) lança.
Reproduzido (`portao-regeneracao.js` chamado diretamente, fora do repositório): um item com
`comando` que roda e sai `exit=0` mas nunca escreve o arquivo que declara em `produz`, com esse
mesmo arquivo publicado em `outbox/tabelas/`, passa **sem erro** (`relatorio` registra
`nao_gerado_pela_execucao` e a função retorna normalmente).

Isso é o mesmo defeito de forma que motivou `OP-577` — "entrega publica 'regenera' com um comando
que não regenera" —, só que pela porta que a família 2 (`ARTEFATO_SEM_GERADOR`) não cobre: lá o
arquivo publicado **não tem nenhum item que o declare**; aqui o item **declara e mesmo assim não
produz**. Um `produz` mentiroso (path errado, condicional que não bate, bug que pula a escrita)
atravessa o portão exatamente como o portão foi desenhado para impedir. Não derruba os itens 2, 3
e 4 como medidos — a entrega original de `T-141` não tinha esse padrão — mas estreita o escopo
real do que "implementação completa dos 11 itens da Decisão de sandbox" (resultado.md §5) cobre,
e é o tipo de lacuna que o `revisor-integrador` precisa saber antes de plugar isto em
`validateDeliveryReady`.

**Menor conserto:** no laço de `validarRegeneracao` sobre `execucao.artefatos`, tratar
`nao_gerado_pela_execucao` e `publicado_ausente` como falha (novo `.code`, ex.
`ARTEFATO_NAO_REGENERADO`), do mesmo jeito que `ARTEFATO_NAO_REGENERA` já é tratado.

**2 (menor) — a narrativa de causa única para as 5 divergências não bate com os próprios dados
citados.** `resultado.md` §2.3 diz que "os outros 4" (`T-119`, `T-121`, `T-124`, `T-125`, além do
investigado `T-167`) "têm o mesmo padrão de sintoma (**mesmo `stdoutBytes` nas duas
execuções**, `sha256` diferente)". Reli `outbox/tabelas/determinismo-2026-09-15.json`: `T-121`,
`T-124` e `T-125` de fato têm `stdoutBytes1 === stdoutBytes2`; **`T-119` não** —
`stdoutBytes1: 25536`, `stdoutBytes2: 25535`, um byte de diferença. Um campo de timestamp ISO de
tamanho fixo trocando de valor não muda a contagem de bytes; uma contagem que muda é mais
consistente com saída de tamanho variável (ex. um número que ganha/perde um dígito), o que é uma
causa **diferente** da que a seção declara para o grupo inteiro. Não muda o veredito do item 2
(6/73 continua abaixo do limiar de 1/4, com ou sem essa causa específica), mas a entrega afirma
ter investigado e diagnosticado uniformemente um conjunto que, pelos seus próprios números, não é
uniforme — resposta à pergunta 8 do papel (conclusão mais forte que a evidência permite).

**Menor conserto:** restringir a frase a `T-121`, `T-124`, `T-125` (que batem) e declarar `T-119`
como não investigado / causa distinta, ou investigar `T-119` byte a byte como foi feito com
`T-167`. Ver Oportunidades — isto pode ser sintoma de algo real em `T-119`, não do portão.

## Explicação rival

A alternativa mais barata a este portão — "algum ponto do fluxo já roda o comando publicado e
recusa `exit != 0`" — é exatamente o que o item 1 do critério de morte pede para descartar antes
de codificar, e o resultado não reabre essa pergunta porque ela já fazia parte da montagem do
bundle (a Decisão de sandbox, referenciada, já a resolveu quando aceitou a OP). Não há explicação
mais barata para o Achado 1: um portão que checasse só `exit code` sem olhar `produz` não pegaria
a família 2 (`ARTEFATO_SEM_GERADOR`) de jeito nenhum, então a comparação por artefato é necessária
— o que falta é completá-la, não substituí-la.

## O que não caiu

As três medições pré-registradas (itens 2, 3, 4) resistiram à tentativa de refutação. Reproduzi
de forma independente, fora do repositório e sem confiar no relato do executor, as duas famílias
do item 3 — inclusive a mensagem de erro exata da família 1 — e reconferi os agregados do item 2
a partir do JSON bruto. O controle positivo (mesma família 2, artefato órfão removido) não foi
reexecutado por mim, mas é consistente com o desenho do código lido. O portão, como testado pelas
próprias famílias que motivaram a OP, funciona. O que não sobrevive é a alegação implícita de
completude ("implementação completa dos 11 itens") e a uniformidade da causa das 5 divergências.

## Oportunidades

- `OP-740` — `T-119/outbox/codigo/varrer-piso-c1.js` diverge entre duas execuções com contagem
  de bytes de stdout **diferente** (25536 vs 25535), não apenas conteúdo diferente em campo de
  tamanho fixo — ao contrário dos outros arquivos do mesmo lote (`T-121`, `T-124`, `T-125`), que
  têm `stdoutBytes` idêntico. Registrada com `papel_alvo: agente-cientifico`, citando este parecer
  e `outbox/tabelas/determinismo-2026-09-15.json` de `T-158`.
