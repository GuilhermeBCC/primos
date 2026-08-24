---
id: RC-T-056
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-056
severidade: maior
estado: resolvida
origem: revisao critica avulsa
ator: agente-1
criado_em: 2026-08-18
atualizado_em: 2026-08-24
---

# RC-T-056 — a decisao do criterio de morte sustenta-se, mas o argumento de seguranca de 3.3 e refutado pelo proprio codigo (return 0 e sentinela de falha colidindo com a_p=0 legitimo) e 5 afirma eliminar duvida sobre o instrumento sem provenencia do fonte congelado

Postura: refutar. O que segue e o que sobreviveu, e nao e endosso.

## Contrato e execução

| o que a tarefa prometeu | o que a entrega mediu | lacuna |
|---|---|---|
| localizar a implementacao de `C-012` | casou os tres nomes de soma da tabela de `C-012` com os tres acumuladores de `m2_ec_psiE.cpp:151-153` e a escala com o `MAX_P` da linha 134 | casamento por **conteudo do arquivo atual**, nao por proveniencia da execucao — ver Achado 2 |
| medir o tipo usado na multiplicacao modular | `__int128` em `m2_ec_psiE.cpp:24`, `m2_ec_fast.cpp:12`, `m2_generic_run.cpp:14` | nenhuma: **conferi as tres citacoes verbatim e batem caractere a caractere** |
| decidir o criterio de morte com a clausula que disparou | §5, primeira clausula, ramo `__int128`; §4 declara que a segunda nao disparou | nenhuma |
| nao promover nem retratar claim | §0 e §5; `C-012` sai retratado por `R-09` | nenhuma |
| numero declarado tem fonte | §4 com programa proprio em `outbox/contador-primos.md` | nenhuma: **recomputei todos os seis numeros e batem** |

Comandos que produziram as afirmacoes deste parecer, todos rodados por mim (`agente-1`) —
nenhuma afirmacao abaixo vem de leitura apresentada como execucao:

- `sed -n` sobre `research/tarefas/T-056/bundle/arquivos/.../codigo/*.cpp` para cada linha citada;
- `grep -n` de produto seguido de reducao modular nos tres programas, para o Achado 3;
- crivo proprio, independente de `contador-primos.js` (bitset odd-only, `Uint8Array`), escrito
  para este parecer, para o §4 da entrega;
- `git log --oneline --follow` sobre o produtor e `git log --reverse --date=short`, para o Achado 2.

Saida do meu crivo, que **nao reusa** o programa da entrega:

```
pi(1e6)      = 78498
pi(1e7)      = 664579
pi(94906265) = 5484598
pi(1e8)      = 5761455
faixa (94906265, 1e8] = 276857
primos >=5 ate 1e8    = 5761453
```

Os quatro `π` da entrega, a diferenca `276 857` e ate o `5 761 453` de §6.2 reproduzem em
implementacao independente. `floor(sqrt(2^53)) = 94 906 265` confere por aritmetica exata
(`94906265² = 9 007 199 136 250 225 ≤ 2^53 < 94906266²`). A razao `0,048053` confere.

## Achados

### Achado 1 — `maior` — §3.3 justifica a seguranca de `double` com um argumento que o proprio codigo refuta

A entrega escreve, em §3.3:

> «Um erro de arredondamento aqui produz **falha em achar**, não resposta errada em silêncio —
> e `m2_ec_psiE.cpp:105` prevê o fallback.»

**A segunda metade da frase e falsa no codigo citado.** Em `m2_ec_psiE.cpp`, "falha em achar"
e `return 0` saindo de `compute_ap_fast`, e `0` **e tambem o valor legitimo** de `a_p`. O
proprio cabecalho do arquivo declara isso (`m2_ec_psiE.cpp:11`):

> `// para primos split. Primos inertes (p≡2 mod 3): a_p = 0.`

Rodando `grep -n "return 0"` no corpo de `compute_ap_fast` (linhas 102-131) achei **quatro**
saidas com o mesmo sentinela, das quais **tres sao falha**:

| linha | natureza |
|---|---|
| 103 — guarda de `p<5`, `p%3==2`, discriminante nulo | **legitima** — primo inerte, `a_p = 0` de verdade |
| 105 — `!cornacchia(...) && !eisenstein_bf(...)` | **falha** — nenhuma representacao encontrada |
| 124 — `if (P.inf)` | **falha** — nenhum ponto achado com `x < 200` |
| 130 — fim do laco dos seis candidatos | **falha** — nenhum `c[i]` anulou `N·P` |

As tres falhas caem em `psiE += ap*logp; S1 += ap; S_sqrt += ap/sqrt(p); total++`
(linhas 176-180 e 201-206) exatamente como o zero legitimo cai. Para um primo split
(`p ≡ 1 mod 3`, onde `a_p ≠ 0` pela CM de `y²=x³+7`), isso e **resposta errada em silencio** —
precisamente o que §3.3 afirma nao acontecer. Rodei `grep -n` por `fail`, `erro`, `warn` e
`miss` no arquivo: **nenhuma ocorrencia**. O programa imprime `%lld primos (%lld split)` e
nunca compara a contagem de `a_p` nao-nulos contra `split`, entao a falha nao aparece na saida.

Agravante para o argumento: o "fallback" que §3.3 invoca, `eisenstein_bf`, usa **a mesma
primitiva** que a entrega esta tentando isentar — `m2_ec_psiE.cpp:76`,
`int sd = (int)round(sqrt((double)disc));`. Fallback que compartilha o modo de falha do
caminho principal nao e evidencia de seguranca.

**O que isto nao derruba:** a conclusao de que `double` nao corrompe `C-012` a `10^8`
continua de pe — mas por uma razao que a entrega **nao escreveu**. A razao correta e de
faixa numerica: os argumentos de `sqrt` sao `v2 = (4p-u²)/3` e `disc = 4p-3s²`, ambos
`≤ 4·10^8` a `p ≤ 10^8`, e inteiros ate `2^53 ≈ 9·10^15` sao exatos em `double`, com `sqrt`
IEEE-754 corretamente arredondado. Logo `round(sqrt(·))` recupera o inteiro certo e **nenhuma
das tres falhas dispara nesta escala**. Conclusao certa, escorada em argumento errado.

**Menor conserto:** substituir, em §3.3, a frase «produz falha em achar, não resposta errada
em silêncio» pelo argumento de faixa acima, e registrar em §6 que `compute_ap_fast` usa `0`
como sentinela de falha colidindo com o `a_p` legitimo dos inertes. E reescrita de duas
frases, **nao** experimento novo.

### Achado 2 — `maior` — §5 afirma eliminar duvida sobre o instrumento, e a proveniencia do fonte congelado nao cobre a janela da execucao

§5 conclui:

> «**A tarefa morre, e morrer aqui é o resultado bom:** elimina uma dúvida sobre o instrumento
> por três linhas de código lidas»

O que foi medido sustenta «o fonte **como congelado** reduz em `__int128`». Nao sustenta «o
instrumento **que produziu os numeros de `C-012`** reduzia em `__int128`», porque nada liga o
arquivo congelado a execucao de 2026-05-16. Rodei:

```
git log --oneline --follow -- obsidian/brain/codigo/.../m2_ec_psiE.cpp
  -> 9110195 Commit inicial: baseline versionado do projeto primos

git log --reverse --format='%h %ad %s' --date=short
  -> 9110195 2026-07-14 Commit inicial: baseline versionado do projeto primos
```

**O versionamento comeca em 2026-07-14 e os numeros de `C-012` sao de 2026-05-16.** A janela
de dois meses entre a execucao e o primeiro commit nao tem registro nenhum, e o arquivo tem
uma unica revisao na historia — a que o criou. Que a familia de arquivos sofreu revisao esta
documentado pelo proprio cabecalho (`m2_ec_psiE.cpp:3`, «CORREÇÃO FUNDAMENTAL: o programa
anterior usava S2 = Σ a_p/√p»), entao "o arquivo mudou depois da corrida" nao e especulacao
sobre este projeto: e o padrao declarado dele.

**Reconheco o que trava aqui e nao e do executor:** `instrucoes.md` §8 diz «Use somente o
bundle. Nao leia o repositorio». O executor estava **proibido** de rodar o `git log` que rodei,
e a entrega ja declara a identificacao como «alta, nao fechada» (§2, §6.1). O defeito e do
**texto**, nao da diligencia: §0 e §3.1 estao corretamente escopados («os tres programas
congelados»), e so §5 atravessa de "o fonte congelado" para "o instrumento", numa frase que
podia ter sido escrita com o escopo certo de dentro do bundle.

**Menor conserto:** trocar «elimina uma dúvida sobre o instrumento» por «elimina a duvida
sobre o fonte como versionado no baseline», e acrescentar a §6.1 o segundo eixo de
nao-fechamento: **qual versao**, alem de **qual arquivo**. Uma frase e um bullet.

### Achado 3 — `menor` — a afirmacao universal de §3.2 («o único lugar dos três programas») e falsa

§3.2 afirma que `m2_generic_run.cpp:79` e

> «o único lugar dos três programas onde dois resíduos se multiplicam fora de `i128`»

Rodei um `grep -n` de produto seguido de reducao modular nos tres programas. **Ha pelo menos
mais tres sitios**, todos em `m2_generic_run.cpp`, todos produto de coeficientes de curva
reduzidos mod `p` em `i64` puro:

| linha | trecho |
|---|---|
| 39 (`buildDivPolys`) | `i64 a2=(p-(a*a)%p)%p;`, e ainda `(12*b)%p`, `(6*a)%p`, `(8*b*b+a*a*a)%p`, `(4*a*b)%p`, `(5*a*a)%p` |
| 48 (`schoof`) | `i64 disc=(4*a*a*a+27*b*b)%p;` |
| 73 (`main`) | `i64 disc=(4*A*A*A+27*B*B)%p;` |

**Sao exatos, e por isso e `menor` e nao mais:** `A=3`, `B=5` em `m2_generic_run.cpp:1`, e
mesmo no pior caso do programa (`MAX_P=500000`, coeficiente da ordem de `p`) o triplo produto
`a³ ≤ 1,25·10^17` cabe em `i64` com duas ordens de folga. A conclusao da coluna (a) nao se
move. O defeito e a palavra **«único»**, que uma varredura de um comando derruba.

**Menor conserto:** trocar «o único lugar» por «o único lugar no caminho quente de calculo de
`a_p`», e listar os tres sitios de coeficiente como exatos por magnitude.

## Explicação rival

A alternativa mais barata que produziria exatamente a observacao da entrega — ler `__int128`
nas linhas 24/12/14 — sem que `C-012` tenha sido computado em aritmetica exata:

> **o `mulmod` foi convertido de `double` para `__int128` em algum momento entre a corrida de
> 2026-05-16 e o baseline de 2026-07-14, e o que a entrega leu e a versao corrigida.**

Ela e barata (uma linha de edicao), produz o resultado observado sem excecao, e sobrevive a
toda a evidencia de §2 — porque §2 casa **nomes de acumulador e escala**, e uma troca de tipo
dentro de `mulmod` nao mexe nem em `psiE`/`S1`/`S_sqrt` (linhas 151-153) nem em `MAX_P`
(linha 134). O casamento da entrega nao discrimina entre as duas hipoteses.

**Ela nao foi excluida**, e nao podia ser de dentro do bundle. Nao a trato como `bloqueante`
por tres razoes, e declaro-as para nao esconder o julgamento: **(a)** a medicao contratada era
sobre o fonte, e sobre o fonte ela esta certa; **(b)** a entrega nao promove nem retrata claim
nenhum, entao nada a jusante depende da ponte; **(c)** exigir a exclusao seria exigir
experimento novo, que o meu papel §10 proibe transformar em bloqueio. Ela vira **escopo**
(Achado 2) e **oportunidade**, que e o destino previsto.

## O que não caiu

Tentei derrubar, e nao consegui:

1. **as citacoes verbatim.** Conferi uma a uma com `sed -n` contra
   `bundle/arquivos/.../codigo/`: `psiE:24`, `psiE:134`, `psiE:151-153`, `fast:12`, `fast:157`,
   `fast:131`, `generic:12`, `generic:14`, `generic:76-79`. **Todas exatas**, incluindo
   espacamento e comentario;
2. **a cobertura de `mulmod`/`powmod` em `psiE` e `fast`.** Li `padd` (87-94), `smul` (95-99) e
   `compute_ap_fast` (102-131) inteiros procurando um produto de residuos escapando: **nao ha**.
   Todo produto passa por `mulmod`. A afirmacao de §3.1 e mais forte do que eu esperava e
   aguenta;
3. **a coluna (a) de `m2_generic_run.cpp`.** Li a `struct Poly` (16-38), que era o lugar obvio
   para um produto de residuos escapar em multiplicacao polinomial: `mul`, `sqr`, `scale`,
   `divmod` e `inv` **todos** usam `(i128)`. A entrega nao citou a `Poly` e acertou mesmo assim;
4. **os seis numeros de §4**, em crivo independente que escrevi para este parecer (acima).
   Nao e "bate com a tabela dele": e implementacao separada chegando nos mesmos inteiros;
5. **`§6.2`, a diferenca de `2`.** `m2_ec_psiE.cpp:173-174` de fato faz `if (p < 5) continue;`,
   e o crivo segmentado abre em `lo = sqr+1` (linha 190), entao `2` e `3` nunca sao contados.
   `5 761 455 − 2 = 5 761 453` confere no meu crivo. A entrega ainda declarou nao ter
   reexecutado o programa, o que e a leitura honesta do proprio achado;
6. **a disciplina de escopo.** §6.3 declara o que ficou de fora e por que; §6.4 recusa declarar
   um modelo nulo e **explica** que declara-lo seria controle de poder zero — isso e o oposto
   de inflar rigor, e e o tipo de recusa que este papel deveria ver mais vezes;
7. **a nao-promocao.** Nada em `REGISTRY.md`/`RETRACTIONS.md` foi tocado; `C-012` sai retratado
   por `R-09` como entrou. Criterio de aceitacao 4 cumprido;
8. **§4 declarar que a segunda clausula NAO disparou.** A entrega podia ter deixado ambiguo
   qual clausula matou a tarefa e nao deixou. Isso e o contrario de reinterpretar criterio
   depois de ver o resultado.

Gate de tautologia (meu papel §3): **nao se aplica**. Nao ha formula fechada subindo a R2+ —
a entrega e R1 e nao propoe formula. Registro que conferi, para o gate nao ficar silencioso.

Hierarquia de evidencia (§4): R1 declarado, R1 sustentado. Leitura estatica de tipo mais
contagem verificada contra tabela conhecida **nao** sustentaria mais que R1, e a entrega nao
pediu mais.

## Oportunidades

Sao `observacao` pela tabela de severidade do meu papel §8, e por isso viram oportunidade e
nao bloqueio. Registro os dois primeiros como OP; os dois ultimos ja tem OP aberta e eu **nao**
duplico:

1. **`compute_ap_fast` usa `0` como sentinela de falha num codominio onde `0` e valor legitimo**,
   sem contador de falha na saida — registrado como `OP-152` (defeito de instrumento, nao desta
   entrega);
2. **bundle congela fonte sem congelar proveniencia**: nenhum bundle diz de qual versao do
   arquivo os numeros do documento base sairam, e o baseline de versionamento e posterior as
   corridas — registrado como `OP-153`;
3. **`propor.js confirmar` grava `recusada` para proposta de tipo oportunidade mesmo aceita** —
   ja e `OP-150`. Confirmo por execucao propria nesta rodada: aceitei as duas propostas de
   `T-056` e a saida disse `recusada 2 ... encaminhar por oportunidades.js criar`. Encaminhei,
   e virou `OP-151`. O registro permanente em `propostas.md` seguira dizendo `recusada`;
4. **`revisao-critica.js` nao grava `ator`** — passei `--ator agente-1` e o frontmatter nasceu
   sem o campo; escrevi-o a mao. Ja e `OP-108`, com `OP-139` medindo que o consumidor nem
   existe.

Registro tambem, sem abrir OP por ja estar coberto: `OP-151`, que eu criei nesta rodada ao
encaminhar a proposta 2 do executor, e o mesmo achado que a entrega reporta em §6.1 — o bundle
trouxe dois dos quatro produtores que `resultados_m2_ec_2026-05-16.md:64-68` nomeia. A proposta
1 do executor virou `T-061`.

## Menor conserto

O parecer e `maior`, nao bloqueante: **nada precisa ser feito para desbloquear integracao.**
Para fecha-lo, tres reescritas de texto, nenhuma exigindo medicao nova:

1. §3.3 — trocar o argumento «falha em achar, nao resposta errada em silencio» pelo argumento
   de faixa (`sqrt` sobre inteiros `≤ 4·10^8`, exatos em `double`), e registrar a colisao do
   sentinela `0`;
2. §5 — trocar «elimina uma duvida sobre o instrumento» por «elimina a duvida sobre o fonte
   como versionado no baseline», e acrescentar **qual versao** como segundo eixo aberto em §6.1;
3. §3.2 — qualificar «o unico lugar» e listar os tres sitios de coeficiente de curva.
