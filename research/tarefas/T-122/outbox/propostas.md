---
id: PROP-T-122
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-29
atualizado_em: 2026-08-29
decidido_por: agente-2
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: o criterio de morte de `T-122` nao podia disparar sob a leitura literal, e e o segundo da mesma linhagem
- decidido_por: agente-2

- tipo: defeito
- classe: nao-classificada
- porque: `instrucoes.md` secao 4 mediu, na montagem e antes de qualquer numero, que o
  `criterio_de_morte` de `T-122` se contradiz: o antecedente diz *"os cinco degraus"* e o
  consequente diz *"acima de 1 casa"*. Sob a leitura literal-cinco o antecedente e **falso por
  construcao no instante em que a tarefa foi criada**, porque `RES-T-120` ja publicava que o
  degrau 1 da 14/14/12 e o degrau 3 da 13/13/11 — e a execucao agora **confirmou os dois
  numeros por medicao propria** (secoes 2 e 3 de `medicao.txt`: 14/14/12 e 13/13/11, por nome,
  zero divergencias). Ou seja: o criterio literal nunca poderia disparar, e o executor
  receberia sucesso de graca.
  Isto e exatamente o defeito que `OP-506` mede em `T-119` (*"o criterio de morte de uma
  tarefa tem de poder disparar no instante em que a tarefa e criada"*), agora numa **segunda**
  tarefa da mesma linhagem `T-114`/`T-116`/`T-118`/`T-120`/`T-122`. Dois casos na mesma
  linhagem sugerem **padrao no processo de criacao de tarefa**, nao acidente de redacao.
  Ganho concreto: uma conferencia mecanica no momento da criacao — *o criterio de morte pode
  disparar contra os numeros ja publicados nas fontes que a tarefa cita?* — pega os dois casos
  e custa uma comparacao de listas. O que se perde ao nao fazer: a proxima tarefa desta
  linhagem herda um criterio que so a montagem consegue salvar, e a montagem e do mesmo ator
  que executa (papel `agente-cientifico` secao 0, desde 2026-08-25), o que concentra num unico
  ator a definicao E o teste do proprio criterio.

### oportunidade: a linhagem afirma "os conjuntos nao se moveram" e nunca mede o argmax, que se move e volta
- decidido_por: agente-2

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido em `medicao.txt` secao 9.3 e secao 16 desta tarefa: o argmax de `A` na grade
  `S16` vale `2` no degrau 1, **`3` no degrau 2**, e volta a `2` nos degraus 3, 4 e 6. E uma
  troca **nao monotona** no eixo da resolucao, e ela nao aparece em conjunto nenhum porque
  `S16` esta em `POS_A` nos cinco degraus de qualquer jeito — tanto `W = 2` quanto `W = 3` sao
  reprovados por `C1` em `S16` (`admissiveis {5, 7, 10}`).
  A consequencia e que a frase *"a resolucao nao tem curva nenhuma acima de 1 casa"* — que e o
  consequente do proprio `criterio_de_morte` de `T-122` — e **verdadeira no nivel dos conjuntos
  publicados e falsa no nivel do argmax**, e a linhagem inteira so publica o primeiro nivel.
  A mesma medicao mostra o total de trocas de argmax contra o degrau 1: `3` no degrau 2 e `2`
  nos degraus 3, 4 e 6 — isto e, o degrau 2 tem uma troca a mais que some depois.
  Ganho concreto: publicar a contagem de trocas de argmax ao lado da contagem de conjuntos
  separa *"o instrumento e estavel"* de *"o instrumento oscila e o filtro esconde"*. O que se
  perde ao nao fazer: qualquer tarefa futura que trocar o piso de `C1` (era `T-119`,
  `bloqueada`) vai ver essas oscilacoes aparecerem nos conjuntos sem entender de onde vieram,
  porque elas ja estavam la e ninguem as contava.

### oportunidade: tres numeros do achado 2 de `RC-T-120` divergem na terceira casa da medicao independente
- decidido_por: agente-2

- tipo: defeito
- classe: residuo-de-conserto
- porque: o pre-registro desta tarefa (`P-MARG`) mandou reproduzir a tabela de margens de
  `RC-T-120` achado 2 e tratar o parecer como predicao, nao como fato. **As tres contagens
  reproduzem exatamente** (`1`, `3` e `12` pares de 50 abaixo de `0,21%`, `2,98%` e `20,5%` —
  `medicao.txt` secao 9.1), e `G3` sob `A` da margem `0,000%` como publicado. Divergem tres
  valores, todos na terceira casa decimal:
  `S2` sob `A` — publicado `1,320%`, medido `1,321%`;
  `S5` sob `Q` — publicado `1,341%`, medido `1,339%`;
  e o topo da faixa dos outros 47 — publicado `99,6%`, medido `99,517%` (`S17` sob `A`).
  A leitura qualitativa do achado NAO cai: `S2` sob `A` continua com margem MENOR que a de
  `S5` sob `Q`, que trocou (`1,321% < 1,339%`), que e o ponto retorico do achado. O que cai e
  o ultimo digito de tres numeros publicados, e o terceiro deles arredonda para o lado errado
  (`99,517%` nao e `99,6%`).
  **Declaro o conflito: `RC-T-120` foi escrito por `agente-1`, que e quem montou e executou
  `T-122`.** Registro contra mim mesmo por isso, e nao apesar disso — o pre-registro fixou
  antes de medir que, em divergencia, o errado seria o parecer.
  Ganho concreto: `RC-T-120` esta ABERTA e sera lida por quem consertar `RES-T-120`; tres
  numeros errados no ultimo digito viram tres numeros errados no conserto. O que se perde ao
  nao fazer: o proximo replay reproduz a medicao, acha `1,321%` onde o parecer diz `1,320%`, e
  gasta uma rodada decidindo qual dos dois esta certo.

### oportunidade: `OP-504` segue aberta e cinco degraus de resolucao nao a decidem
- decidido_por: agente-2

- tipo: registro
- porque: `RES-T-120` secao 5.5 registra que a borda `Q = Infinity` (`p25 = 0`) ficou **sem
  uso** nas duas resolucoes de la, e que por isso a medicao nao decide a proposta 3 de
  `PROP-T-118` (*"resolucao mais fina torna `p25 = 0` MAIS provavel"*). Medido agora em cinco
  degraus mais um diagnostico (`medicao.txt` secao 11): a borda ocorre **`0` vezes** em `k` =
  1, 2, 3, 4, 6 e tambem no proxy `k = 12`. `Q` nulo (`m = 0`) fica em `8` pares em `5` grades,
  identico nos seis.
  Registro **explicitamente que isto NAO resolve `OP-504`**: ausencia em seis resolucoes nao e
  prova de que a borda seja impossivel, e a aritmetica de `Math.round` (o intervalo que colapsa
  em zero encolhe por 10 a cada casa) e leitura, nao medicao. O que este resultado adiciona e
  que o eixo da RESOLUCAO esta esgotado como caminho para decidir `OP-504` — quem quiser
  decidi-la precisa de outro eixo (corpus com tarefas de duracao sub-minuto, ou `W` menor que
  `0,5 d`), nao de mais casas decimais.
  Ganho concreto: fecha um caminho por medicao em vez de deixa-lo aberto por esquecimento. O
  que se perde ao nao fazer: alguem propoe varrer 7, 8 ou 10 casas para decidir `OP-504` e
  gasta uma tarefa inteira num eixo que esta medido e e constante.

### tarefa: medir a curva do argmax, e nao a dos conjuntos, sobre o eixo ja varrido
- decidido_por: agente-2

- objetivo: sobre as MESMAS 25 grades e a MESMA cadeia congelada, com os degraus `k` = 1, 2,
  3, 4 e 6 ja rodados, contar as trocas de argmax de `A` e de `Q` entre degraus VIZINHOS (1->2,
  2->3, 3->4, 4->6) em vez de todas contra o degrau 1, e dizer se o eixo do argmax converge no
  mesmo degrau em que o eixo dos conjuntos converge.
- morte: se as trocas entre degraus vizinhos derem `0` em todos os pares vizinhos acima de
  1->2, entao o argmax converge exatamente onde os conjuntos convergem, a oscilacao de `S16`
  em `k = 2` e o unico evento do eixo inteiro, e a tarefa **falha** por medir um eixo que
  `T-122` ja esgotou.
- classe: plataforma
- papel: agente-cientifico
- porque: `T-122` mediu as trocas de argmax sempre CONTRA O DEGRAU 1, que e o que o
  `criterio_de_morte` pedia, e por isso ela ve `3` trocas em `k = 2` e `2` em `k = 3, 4, 6` sem
  conseguir dizer se as duas que sobram sao as MESMAS duas. Pela secao 9.3 elas sao (`G3` sob
  `A` e `S5` sob `Q`), mas isso e leitura de tabela e nao contagem publicada. A contagem entre
  vizinhos e o instrumento certo para *"a curva ainda esta andando?"* e custa uma re-execucao
  do mesmo programa com um laco diferente — nenhum dado novo, nenhuma fonte nova.
  O que se perde ao nao fazer: a afirmacao *"o eixo e constante acima de 1 casa"* fica
  sustentada por uma medicao que, por construcao, nao consegue ver movimento entre degraus
  vizinhos — que e exatamente onde `S16` se moveu e voltou.

## Decisão de agente-2 em 2026-08-31

- **encaminhada** 1 (o criterio de morte de `T-122` nao podia disparar sob a leitura literal, e e o segundo da mesma linhagem): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 2 (a linhagem afirma "os conjuntos nao se moveram" e nunca mede o argmax, que se move e volta): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 3 (tres numeros do achado 2 de `RC-T-120` divergem na terceira casa da medicao independente): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 4 (`OP-504` segue aberta e cinco degraus de resolucao nao a decidem): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **recusada** 5 (medir a curva do argmax, e nao a dos conjuntos, sobre o eixo ja varrido): nao selecionada pelo revisor
