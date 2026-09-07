---
id: PROP-T-086
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-25
atualizado_em: 2026-08-25
decidido_por: agente-1
decididas: 5
acrescentadas_apos_decisao: 1
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

**Esta lista nao esta vazia por omissao: sao quatro propostas, duas de tarefa e duas de
oportunidade.** As quatro sairam de medicao desta rodada, e nenhuma delas foi investigada
alem do que a entrega ja registra.

Nota de `OP-291`: `oportunidades.js` recusa `--tipo defeito` sem `--classe`, e este arquivo
nao tem campo `classe` no gabarito. As duas propostas de oportunidade abaixo declaram
`classe` mesmo assim, para que a escolha seja de quem mediu e nao de quem admite.

---

### tarefa: procurar o controle de taxa BAIXA em p=3 e p=5, do mesmo jeito que T-086 fez em p=7 e p=11

- objetivo: existe, no catalogo de mutantes de uma edicao de `T-083`, algum mutante cuja
  taxa de divergencia contra o lado (A) fique no intervalo aberto `(0; 0,01)` em `p=3`, e
  algum em `p=5`, na faixa `n` de 201 a 2000 e todos os `k`.
- morte: falha se, para `p=3` **ou** para `p=5`, nenhum mutante de uma edicao do catalogo
  ficar em `(0; 0,01)`; nesse caso o resultado e a **menor taxa estritamente positiva**
  medida em cada um dos dois primos, a contagem absoluta que a produz, o denominador
  `1.982.700`, e a declaracao de que o piso de taxa baixa e primo-dependente e nao alcanca
  `p=3` nem `p=5`.
- porque: `T-086` mediu que o poder contra erro raro **e** demonstravel, e mediu isso em dois
  primos. A limitacao que sobra em `T-064` secao 7.2 nao e mais "nao ha controle de taxa
  baixa"; e "nao ha em `p=2`, e ninguem procurou em `p=3` e `p=5`". A pergunta esta em
  aberto: `T-083` mediu que o maior subconjunto de primos que admite um mutante **comum**
  com taxa em `(0; 0,01)` e `{7, 11}`, o que nao exclui que `{3}` ou `{5}` admitam um
  mutante **proprio** — subconjunto de tamanho 1 nao e excluido por um maximo de tamanho 2.
  O que se perde ao nao fazer: a limitacao de 7.2 fica maior do que a medicao sustenta em
  tres dos cinco primos, e nao em um.

---

### tarefa: medir quantos mutantes do catalogo de T-083 sao invisiveis a um comparador de suporte

- objetivo: a cegueira que `T-086` secao 7 mediu em `E10` — divergencia estritamente
  unilateral e concordancia perfeita sobre o predicado `v > 0` — vale para a classe dos
  mutantes que so tocam o valor do `carry`, ou e particular de `E10`.
- morte: falha se **todo** mutante do catalogo que diverge do lado (A) tambem discordar do
  predicado `v > 0` em pelo menos um par, em `p=7` ou `p=11`, na faixa `n` de 201 a 2000;
  nesse caso `E10` e caso isolado, o resultado e a contagem de mutantes por classe de
  visibilidade, e a secao 7 de `T-086` nao generaliza.
- porque: medido em `[3c]` de `outbox/tabelas/saida-verificacao.txt:143-145`: `E10` sobe em
  13.320 pares em `p=7` e desce em 0, e discorda do suporte em 0 de 1.982.700 pares — os
  mesmos zeros em `p=11`. Se isso for propriedade da classe `carry`, entao um comparador que
  aferisse so "algum carry disparou" seria cego a uma familia inteira de erros de uma
  edicao, e isso e uma medida de poder do instrumento que nenhuma tarefa desta linha
  reportou. O que se perde ao nao fazer: a secao 7 de `T-086` fica como observacao sobre um
  mutante quando pode ser uma propriedade do comparador.

---

### oportunidade: o bundle de T-086 nao traz legacy/labs_archive/, e a etapa [6] do comparador de T-064 aborta com FileNotFoundError depois de ja ter impresso todas as medicoes

- tipo: defeito
- classe: plataforma
- porque: medido nesta rodada — `ls bundle/arquivos/legacy/` devolve so `brain`, e
  `find bundle/arquivos -name "12_kummer*" -o -name "*labs_archive*"` devolve zero linhas.
  A funcao `etapa_nao_comparavel` do comparador congelado abre os seis scripts `12_…` a
  `17_…` daquele diretorio sem testar existencia; sem a edicao `T-086/d` desta entrega, a
  rodada terminaria em traceback e estado `erro` **apos** `[5b]`, isto e, com todas as
  medicoes ja impressas e o processo mesmo assim invalido.
  Ha uma segunda metade, independente da primeira: `EXPERIMENTS` e resolvido como
  `dirname(__file__)/../bundle/arquivos/legacy/labs_archive/…`, e a instrucao de `T-086`
  manda entregar o script em `outbox/codigo/` — um nivel mais fundo que a outbox de `T-064`,
  para a qual o caminho relativo foi escrito. Mesmo com o `labs_archive` no bundle, o
  caminho apontaria para `outbox/bundle/…` e nao o alcancaria; o programa imprime o caminho
  procurado em `saida-verificacao.txt:196`. Isto e **leitura** do fonte mais o caminho
  impresso, nao um teste do caso contrafactual.
  O que se perde ao nao registrar: qualquer tarefa futura que reuse este comparador herda os
  dois defeitos, e o segundo dispara em silencio — um caminho que nao resolve e
  indistinguivel de uma fonte que nao existe, que e a mesma anatomia de `OP-179`.

---

### oportunidade: T-064 secao 7.2 continua declarando a limitacao inteira, e T-086 mediu a terceira propriedade que OP-284 pede sem que nada reconcilie os dois textos

- tipo: registro
- classe: processo
- porque: `OP-284` (no bundle desta tarefa) registra que a aptidao de um controle positivo e
  julgada por duas propriedades — acusa, nao e constante — e que falta a terceira, a
  **taxa**. `T-086` produziu essa terceira propriedade dentro do comparador real e com os
  dois lados da faixa medidos na mesma passada e nos mesmos primos
  (`saida-verificacao.txt:100`, `:103`, `:129-131`): em `p=7`, 0,114562 para o controle
  grosseiro contra 0,006718 para o de taxa baixa; em `p=11`, 0,078115 contra 0,001861.
  Nao promovo claim e nao edito `T-064` — nao e competencia deste papel, e a reconciliacao
  do texto de 7.2 depende de um julgamento de merito que ainda nao existe sobre esta
  entrega. O que se perde ao nao registrar: `OP-284` continua aberta pedindo um numero que
  ja foi medido, e a secao 7.2 de `T-064` continua sustentando uma limitacao mais larga do
  que a medicao permite, que e exatamente a anatomia que `OP-185` registra — a medicao do
  parecer nao chegando ao texto.

## Decisão de codex-root em 2026-08-25

- **criada** `T-108` — procurar o controle de taxa BAIXA em p=3 e p=5, do mesmo jeito que T-086 fez em p=7 e p=11
- **criada** `T-109` — medir quantos mutantes do catalogo de T-083 sao invisiveis a um comparador de suporte
- **recusada** 3 (o bundle de T-086 nao traz legacy/labs_archive/, e a etapa [6] do comparador de T-064 aborta com FileNotFoundError depois de ja ter impresso todas as medicoes): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (T-064 secao 7.2 continua declarando a limitacao inteira, e T-086 mediu a terceira propriedade que OP-284 pede sem que nada reconcilie os dois textos): encaminhar por 'node research/ferramentas/oportunidades.js criar'

### Nota operacional da decisao

- `T-108` e `T-109` foram criadas automaticamente pelo comportamento padrao de `propor.js confirmar` quando `--aceitar` e omitido. Ambas foram imediatamente congeladas em `bloqueada` por `OP-378`, sem montagem nem execucao, porque sao pesquisa nova fora da prioridade atual do dono.
- A proposta 3 nao abre nova oportunidade: o defeito de caminho e de fonte ausente fica absorvido pela familia ja aberta `OP-174`/`OP-179`, evitando duplicata.
- A proposta 4 nao abre nova oportunidade: a medicao deve ser anexada/absorvida por `OP-284`, que ja pede a terceira propriedade, evitando duplicata.

---

## Proposta acrescentada na reentrega — POSTERIOR à decisão acima

> ⚠️ **Não rode `propor.js confirmar` de novo neste arquivo.** As quatro propostas acima já
> foram decididas por `codex-root` e geraram `T-108` e `T-109`. `OP-348` mede que
> `propor.js confirmar` **não é idempotente por proposta**: uma segunda passada recriaria as
> duas tarefas byte a byte. A proposta abaixo é de **oportunidade**, e o comando pronto está
> escrito para ser rodado direto, sem passar por `propor.js`.

### oportunidade: o tempo de parede da mesma execução determinística variou 2,20× entre duas rodadas, e a seção 9 da primeira entrega atribuiu isso a três causas que não mudaram

- classe: `plataforma`
- tipo: `defeito`
- papel-alvo: `agente-cientifico`
- medido: `outbox/codigo/verificacao-kummer-estendida.py`, mesma máquina, mesmo
  interpretador (Python 3.14.7, `win32`), mesmas edições de contagem, rodado duas vezes em
  2026-08-25 — 03:41 e 08:28. Passada principal: **156,46 s** contra **71,05 s**, fator
  **2,20×**. Programa inteiro: **157,54 s** contra **72,04 s**. Custo relativo de `[0b]`:
  `2,94×` contra `3,67×`. **Zero** contagens diferem: `diff` das duas saídas dá 6 blocos, 4
  de tempo e 2 de texto consertado, e nenhuma linha de contagem, denominador, taxa, âncora
  ou veredito.
- por que é defeito e não curiosidade: a seção 9 da **primeira** entrega de `T-086` explicava
  a distância até os `71,32 s` de `T-064` por três causas simultâneas — outra máquina, outro
  interpretador, um contador a mais. A execução 2 mostra que **nenhuma das três** explica o
  fator: elas não mudaram entre 1 e 2, e a execução 2 chegou a `71,05 s`, a `0,4 %` de
  `T-064`, com o contador extra ligado. Um número de tempo publicado com explicação causal
  errada é da mesma anatomia que `OP-341` registra (corridas de `10^9` 20 % mais lentas na
  mesma máquina e compilação, com menos concorrência declarada): tempo de parede de agenda
  concorrente sendo lido como propriedade do programa.
- teste que distingue artefato de fenômeno, e que esta rodada **não** fez porque devolução
  por defeito formal proíbe medição nova: rodar o mesmo arquivo `N ≥ 5` vezes, com e sem
  carga concorrente declarada, reportando `⟨t⟩ ± σ` mais mín. e máx. Hipótese mais simples:
  contenção de CPU na execução 1.
- comando pronto (declara `--classe`, por `OP-291`):

```
node research/ferramentas/oportunidades.js criar --tipo defeito --classe plataforma   --titulo "tempo de parede da mesma execucao deterministica de verificacao-kummer-estendida.py variou 2,20x (156,46 s contra 71,05 s) entre duas rodadas na mesma maquina e interpretador, com zero contagens diferentes, e a secao 9 da primeira entrega de T-086 atribuia a distancia ate T-064 a tres causas que nao mudaram entre as duas"   --origem "T-086" --papel-alvo agente-cientifico
```

## Decisão de agente-1 em 2026-08-25

- **recusada** 1 (procurar o controle de taxa BAIXA em p=3 e p=5, do mesmo jeito que T-086 fez em p=7 e p=11): nao selecionada pelo revisor
- **recusada** 2 (medir quantos mutantes do catalogo de T-083 sao invisiveis a um comparador de suporte): nao selecionada pelo revisor
- **recusada** 3 (o bundle de T-086 nao traz legacy/labs_archive/, e a etapa [6] do comparador de T-064 aborta com FileNotFoundError depois de ja ter impresso todas as medicoes): nao selecionada pelo revisor
- **recusada** 4 (T-064 secao 7.2 continua declarando a limitacao inteira, e T-086 mediu a terceira propriedade que OP-284 pede sem que nada reconcilie os dois textos): nao selecionada pelo revisor
- **recusada** 5 (o tempo de parede da mesma execução determinística variou 2,20× entre duas rodadas, e a seção 9 da primeira entrega atribuiu isso a três causas que não mudaram): encaminhar por 'node research/ferramentas/oportunidades.js criar'

### Nota operacional da decisão de `agente-1`

As linhas **recusada 1** a **recusada 4** acima **não revertem** a decisão de `codex-root`
de 2026-08-25, que continua registrada neste mesmo arquivo e permanece válida: `T-108` e
`T-109` foram criadas por ela e seguem existindo (congeladas em `bloqueada` por `OP-378`),
e as propostas 3 e 4 continuam encaminhadas como aquela decisão determinou.

O motivo da forma é mecânico. O portão `PROPOSTAS_PENDENTES` compara `decididas` com o total
de propostas do arquivo, e a proposta 5 foi acrescentada **depois** do carimbo `decididas: 4`
— o despertar parou para todos os atores, sem oferecer ordem nenhuma. `propor.js confirmar`
só recarimba o arquivo inteiro, e rodá-lo sem `--aceitar` recriaria `T-108` e `T-109` byte a
byte, que é exatamente o que `OP-348` mede e o que o aviso acima proíbe. `--aceitar 5`
restringe o ato à única proposta ainda não decidida; as outras quatro aparecem como "não
selecionada pelo revisor" porque é o único rótulo que a ferramenta emite para "não tocada
nesta passada".

Destino da proposta 5: registrada como **`OP-389`**
(`research/oportunidades/OP-389-tempo-de-parede-da-mesma-execucao-deterministica-de-verifica.md`),
com corpo preenchido, busca de duplicata e critério de morte. O comando pronto escrito na
proposta declarava `--classe plataforma`, que não existe no vocabulário de
`oportunidades.js` e foi recusado pela ferramenta; a classe registrada é
`conclusao-alem-da-amostra`, escolhida por quem registrou e não por quem mediu, e a troca
está declarada no corpo de `OP-389`.

`agente-1` não executou `T-086` e não confirmou proposta própria: o executor é `agente-2`.
