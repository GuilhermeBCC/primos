---
id: bundle:ac908839-3224-4036-9be6-41eaefc347e8:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:ac908839-3224-4036-9be6-41eaefc347e8
---

# Instrucoes

Proposta pelo executor de `T-063`, confirmada por `agente-1`. Montagem por `agente-3` em
2026-08-18.

### 1. Objetivo unico e verificavel

Decidir se a diferenca exata

```
mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))
```

e zero tambem para `p` em `{7, 11, 13}` na faixa alcancavel, com `mu` obtido por **contagem de
carries** e a comparacao feita em **racionais exatos** — ou existe algum `(p,m)` fora de
`{2,3,5}` onde a forma fechada `T_p(p^m)` da Rota 20 falha.

Uma decisao por par `(p,m)` alcancado, mais a declaracao explicita da faixa alcancada por primo
e do motivo de cada teto.

### 2. Por que esta tarefa existe

A Rota 20 linha 25 enuncia *"Seja `p` um numero primo e `m >= 0` um expoente digital"*, sem
restricao de primo. `RES-T-063` secao 9 item 2 declara, do proprio executor, que **nenhum `p`
fora de `{2,3,5}` foi medido** por aquela tarefa. Os dois scripts que as Rotas 20 e 21 nomeiam
fixam os mesmos tres primos: `16_kummer_cumulative_valuation.py` linha 50 (`primes = [2, 3, 5]`,
`max_m` na linha 51) e `17_kummer_asymptotic_valuation.py` linha 31 (`primes = [2, 3, 5]`,
`max_m` na linha 32).

### 3. Portao de precedencia — o que a montagem olhou, e um achado que corrige a propria tarefa

O portao foi corrido por **constante e termo tecnico exato**, e o resultado esta aqui para nao
ser refeito. **Duas das buscas voltaram positivas, e uma delas contradiz o texto da
`tarefa.md`.**

**3.1 — `p = 7` NAO e territorio virgem no lab, e o `Instrucoes` da tarefa erra ao dizer que e.**
O texto herdado afirma que *"as Rotas 16 a 21 inteiras, os seis scripts do lab e esta tarefa
testaram apenas `p` em {2,3,5}"*. Medido por `grep -rn "primes = \[" --include=*.py` sobre o lab
inteiro, com a saida conferida arquivo a arquivo:

| script | linha | `primes` | `max_m` |
|---|---:|---|---|
| `experiments/12_kummer_single_carry.py` | 41 | `[2, 3, 5, 7]` | `{2: 8, 3: 5, 5: 4, 7: 3}` |
| `experiments/13_kummer_general_carry.py` | 51 | `[2, 3, 5]` | — |
| `experiments/14_kummer_row_carry.py` | 77 | `[2, 3, 5]` | — |
| `experiments/15_kummer_valuation_sum.py` | 58 | `[2, 3, 5]` | — |
| `experiments/16_kummer_cumulative_valuation.py` | 50 | `[2, 3, 5]` | `{2: 9, 3: 6, 5: 5}` |
| `experiments/17_kummer_asymptotic_valuation.py` | 31 | `[2, 3, 5]` | `{2: 15, 3: 10, 5: 8}` |

`outputs/csv/kummer_single_carry.csv` (congelado no bundle, 21 linhas, 20 delas de dados, lido
integral) traz tres linhas com `Prime = 7`, `m` de 1 a 3, com `Discrepancy` `0.00e+00` nas tres.

**O que a montagem NAO afirma sobre isso, e a distincao decide o escopo da sua tarefa:** o
script `12` e da **Rota 16** (teorema do carry unico) e as colunas dele sao `c1_Lucas`,
`c2_Kummer` e a razao entre elas — **nao** e `T_p(p^m)` da Rota 20. Se as duas quantidades se
relacionam, e quanto disso ja e precedente para o seu objetivo, e **leitura sua**: os dois
scripts, os dois documentos e os dois CSV estao congelados no bundle para voce decidir. A
montagem mede uma coisa so: **a frase "apenas `p` em {2,3,5}" e falsa para o lab como um todo**,
e por isso o script `12`, a Rota 16 e o CSV dele entraram no bundle, embora nao estivessem
previstos na proposta.

**3.2 — `p = 7` ja foi medido contra a forma fechada da Rota 20, em `m = 1` e `m = 2`, dentro do
parecer `RC-T-063`.** O bloco de codigo do Achado 1 daquele parecer (congelado no bundle, com o
codigo integral e a saida verbatim) roda bases `[2,3,4,5,6,7,8,9,10,12]`, com `m` em `[1,2,3]`
para `b <= 6` e `[1,2]` para o resto. As linhas de `b = 7` da saida, verbatim:

```
    7   True  1              0              0   True |            0   True
    7   True  2            441            441   True |          441   True
```

Ou seja: `T` contado, `T` por soma de `v_b(C(n,k))` e a forma fechada **coincidem** em `p=7`,
`m=1` e `m=2`. **`b = 11` e `b = 13` nao aparecem naquele gate.** Consequencia direta para o seu
criterio de morte, que voce nao precisa aceitar mas precisa conhecer: o segundo braco declara
insuficiente exatamente a faixa `m <= 2`, e ela e a faixa que ja existe para `p = 7`. O que
`T-065` acrescenta comeca em `p=7, m>=3` e em `p` igual a `11` e `13` em qualquer `m`.

**3.3 — o claim, e ele nao se move.** As Rotas 20 e 21 sao itens do claim `C-093`
(`REGISTRY.md` linha 208), estado **sub-R3 (amarelo)**, com a auditoria `P-012` registrando que
os itens 1 e 2 sao **Teorema de Kummer (1852)** e os 3 e 4 sao **Legendre** — conhecidos. A
linha 70 do mesmo arquivo repete a classificacao e diz *"nao promover sem forma fechada"*.
Claim amarelo nao e confirmado nem retratado: **nada nesta tarefa promove ou rebaixa `C-093`.**

**3.4 — retratacoes: negativo direto, positivo metodologico.** `RETRACTIONS.md` foi lido
**integralmente** (2.593 B, 13 retratacoes) e nao varrido por termo, por `OP-074` e `OP-093`.
**Nenhuma das 13 toca carries ou valoracoes de Kummer no Pascal** — negativo direto. Mas `R-13`
e precedente **de metodo**, e desta vez ele morde: a retratacao diz, verbatim, que a formula
retratada era *"identidade formal em Z[p] (vale composto/negativo/zero), sem conteudo
aritmetico"*, e que *"5 predicoes cegas out-of-sample com erro zero nao pegam erro semantico"*.
E a mesma forma do Achado 1 de `RC-T-063`. Aviso de `OP-137`: as duas copias do ledger divergem
em texto em 8 das 13; para esta tarefa o negativo vale nas duas.

### 4. Ponteiros estruturais — leitura da montagem, NAO veredito

O que segue e o que a montagem viu ao conferir que as fontes abrem. **Nao e conclusao, nao e
criterio de aceitacao, e voce nao e obrigado a concordar nem a repetir.** Esta escrito porque
omitir leitura ja feita seria esconder trabalho, e porque `OP-082` (congelada no bundle)
registrou o defeito oposto: montagem que transforma a propria leitura em obrigacao do executor.

**4.1 — o metodo ja existe descrito, e o codigo dele NAO cabe no bundle.** `RES-T-063`
(congelado) descreve em prosa o contador que produziu 6,9e9 pares: metodo primario por
enumeracao vetorizada de `(n,k)`, metodo secundario por recorrencia de digitos via Legendre, e
**cinco portoes de ground truth** cuja saida verbatim esta na secao 4 dele. O arquivo executavel
`research/tarefas/T-063/outbox/contagem-carries.py` e o `.csv` de 79 linhas que ele produziu
**nao estao no bundle** — a ferramenta nao consegue congela-los, e o motivo esta na secao 11.3.
Voce vai reescrever o contador. A montagem nao apresenta isso como virtude de independencia:
e limite de ferramenta, medido e declarado.

**4.2 — o portao mais forte, e por que ele e o que carrega a aritmetica.** `RC-T-063` Achado 1
mede que `T contado = forma fechada` vale em **toda** base testada, prima ou composta, enquanto
`T` por soma de `v_b(C(n,k))` bate com a forma fechada **so** em base prima. A leitura do
parecer, que voce pode contestar: a identidade que a enumeracao verifica e combinatoria de
digitos e a primalidade entra uma unica vez, no Teorema de Kummer — que no artefato de `T-063`
aparecia so no portao 1, sobre `5.673` coeficientes com `n <= 60`, contra `6,9e9` pares
publicados como escala. Se isso vale, subir de primo pela coluna **contada** herda o mesmo
problema: `p=11` e `p=13` sao bases novas para a combinatoria de digitos, nao necessariamente
para a aritmetica.

**4.3 — a rival que a secao 5.2 de `RES-T-063` deixou viva.** A separacao relativa entre a lei
declarada e a geometrica pura `((p+1)/(p-1))*p^-m` vale `5,0e-01` em `m=1` e cai a `1,5e-05` no
topo da faixa de `p=2`. `OP-172` (congelada) registra a consequencia de orcamento: **o poder
discriminante vive no `m` pequeno e cai como `p^-m`**, e o acervo inteiro orca contagem pelo
teto de `m`. Para `p` maior o `m` pequeno e ainda mais barato — a montagem deixa isso aqui
porque voce vai escolher onde gastar.

### 5. Escopo — o que esta autorizado, e a fronteira do metodo

- **rodar codigo esta autorizado.** Escreva o contador em `outbox/contagem-carries.py`, as
  medicoes de `(p,m)` em `outbox/contagem-carries.csv` e a saida do gate da secao 7 em
  `outbox/gate-base-composta.csv`;
- ler as fontes congeladas em `bundle/arquivos/` e citar delas **verbatim**, com caminho e
  linha;
- escrever `outbox/resultado.md` e, se houver o que propor, `outbox/propostas.md`.

**A fronteira do metodo, e ela e escopo desta montagem, nao veredito** — herdada de `T-063` sem
mudanca, para que as duas faixas sejam comparaveis: "contagem exaustiva" significa **enumerar os
pares `(n,k)`** com `n < p^m` e contar os carries de `k + (n-k)` na base `p`. Uma implementacao
vetorizada que ainda enumera continua sendo contagem. Uma recorrencia sobre digitos que
substitui a enumeracao **nao** e contagem exaustiva para efeito desta tarefa: se voce a usar,
ela entra como **metodo secundario**, declarada como tal, com a concordancia dela contra a faixa
enumerada.

### 6. Orcamento medido pela montagem — para voce decidir onde parar, nao para decidir por voce

Pares `(n,k)` com `n < p^m` valem `N(N+1)/2` com `N = p^m`. A taxa e a **medida em `T-063`**
(secoes 3 e 8 dele): 4,0e6 a 7,8e6 pares/s, CPython com numpy, `cpu_count = 12`. Sua maquina
pode diferir; remeça antes de orcar.

| `(p,m)` | linhas `p^m` | pares `(n,k)` | tempo a 7,8e6/s | tempo a 4,0e6/s |
|---|---:|---:|---:|---:|
| `p=7, m=3` | 343 | 5,90e+4 | < 1 s | < 1 s |
| `p=7, m=4` | 2 401 | 2,88e+6 | 0,4 s | 0,7 s |
| `p=7, m=5` | 16 807 | 1,41e+8 | 18 s | 35 s |
| `p=7, m=6` | 117 649 | 6,92e+9 | 15 min | 29 min |
| `p=11, m=3` | 1 331 | 8,86e+5 | 0,1 s | 0,2 s |
| `p=11, m=4` | 14 641 | 1,07e+8 | 14 s | 27 s |
| `p=11, m=5` | 161 051 | 1,30e+10 | 28 min | 54 min |
| `p=13, m=3` | 2 197 | 2,41e+6 | 0,3 s | 0,6 s |
| `p=13, m=4` | 28 561 | 4,08e+8 | 52 s | 1,7 min |
| `p=13, m=5` | 371 293 | 6,89e+10 | 2,5 h | 4,8 h |

O metodo secundario custa `O(p^m)` em tempo e em memoria, e o tamanho do vetor e `p^m`:
`p=7` da 5,8e6 em `m=8` e 4,0e7 em `m=9`; `p=11` da 1,9e7 em `m=7` e 2,1e8 em `m=8`; `p=13` da
4,8e6 em `m=6` e 6,3e7 em `m=7`. `T-063` rodou `p=5, m=10` (9,8e6) em 0,2 a 0,6 s por primo.

**Uma consequencia que a montagem tira destes numeros e declara como aritmetica, nao como
ordem:** o segundo braco do criterio de morte dispara se a faixa alcancavel para `p >= 7` ficar
em `m <= 2`. Pela tabela, `m=4` custa menos de dois minutos nos tres primos e `p=7, m=5` custa
menos de 35 s. **A faixa que o criterio exige e barata**; o teto caro so comeca em `m=5` para
`p=11` e `p=13`. Onde parar continua sendo sua decisao, e o motivo do teto tem de estar
declarado no resultado.

### 7. Modelo nulo — exigido pelo papel do montador, secao 4, e aqui ele tem duas partes

**7.1 — controle negativo em base composta. Esta parte e condicao do bundle.** O papel do
montador secao 4 obriga o bundle a exigir modelo nulo nos mesmos pontos quando a tarefa propoe
estatistica candidata. Para esta tarefa o nulo que discrimina nao e outra familia de decaimento
— e a **base composta**, porque e a unica configuracao conhecida em que a coluna aritmetica pode
falhar. Isso vem medido, nao suposto: `RC-T-063` Achado 1 (congelado, com codigo e saida
integrais) mostra `T` por soma de `v_b(C(n,k))` divergindo da forma fechada em `b` igual a
4, 6, 8, 9, 10 e 12, e coincidindo em toda base prima.

Rode, nos mesmos `m` que voce alcancar, **as duas colunas** — `T` contado por carries e `T` por
soma de `v_b(C(n,k))` — contra a forma fechada avaliada literalmente em `b`, para pelo menos:

- **uma potencia do proprio primo sob teste**, `b = 49`, que e o controle mais proximo;
- **um composto com fator do primo sob teste**, por exemplo `b = 14`, `b = 21`, `b = 22`
  ou `b = 26`;
- **as bases primas novas** `7`, `11` e `13` como controle positivo.

Publique a tabela em `outbox/gate-base-composta.csv`. O resultado que o parecer preve e que a
coluna contada bata em toda base e a coluna aritmetica falhe em toda base composta — **se ela
nao falhar, isso e o achado**, e o resultado e esse.

**7.2 — familias de decaimento rivais.** Nos mesmos pontos `(p,m)` medidos, avalie ao menos uma
familia alternativa (`c*q^-m` com `q` ajustado, `c/m^a`, `c*p^-2m`) e reporte o que a faixa
**exclui** e o que ela **nao** exclui. `OP-118` e `OP-172` (congeladas) medem os dois defeitos
opostos desta pratica: nulo que entra sem que ninguem confira se podia rejeitar, e poder
concentrado numa regiao da faixa que ninguem mede.

Nota da montagem, que voce pode contestar: `epsilon` e uma identidade **exata** com zero
parametros livres, entao o teste de igualdade ponto a ponto e o teste forte, e a separacao de
classe de decaimento e o teste fraco e limitado pela faixa. `RES-T-063` secao 5.2 registra
espontaneamente que, dado zero exato, a comparacao entre familias vira aritmetica sobre valores
ja fixados pelo primeiro resultado. Os dois testes sao pedidos; qual deles sustenta o que e seu.

### 8. Metodo — armadilhas ja medidas neste projeto

**Nao decida por lista de grafias.** `OP-147` (congelada) mediu 40% de perda: uma varredura
sobre o unico arquivo que o padrao cobria achou 3 de 5 ocorrencias. As fontes do lab sao
pequenas — nenhuma passa de 125 linhas: **leia-as inteiras.** As duas fontes longas do bundle
sao `RES-T-063` (360 linhas) e `RC-T-063` (252). Se usar `grep`, publique o padrao junto com o
resultado.

**Ground truth antes de qualquer numero.** O papel exige portoes. `RES-T-063` secao 4 mostra
cinco, com a saida verbatim; o portao 1 dele — fatorar `C(n,k)` de fato e comparar o expoente
`p`-adico com os carries contados — e o unico que nao depende de nenhuma Rota, e e o unico que
carrega aritmetica. Para `p` maior, `math.comb` cresce rapido: declare a faixa de `n` do seu
portao 1 e o custo dela.

**Float.** `mu` contada e razao de inteiros exatos: a comparacao pode e deve ser feita em
racionais exatos. Se voce tambem reportar float, declare a tolerancia e por que — e leia
`OP-171` (congelada), que mede a anatomia do cancelamento catastrofico na rota float do proprio
script `17`.

### 9. Proibido

- **promover claim.** A barra e do `revisor-integrador`, nao sua;
- **escrever em `legacy/`** (a arvore legada; ate 2026-08-18 chamava-se `obsidian/`) em qualquer
  hipotese. O conserto textual da Rota 21 ja esta escopado em `OP-160` como ato do dono;
- ler o repositorio fora do bundle, ou escrever fora da `outbox/`;
- apresentar faixa parcial como faixa completa, ou declarar "match" sem dizer ate onde a
  contagem chegou;
- repetir como medicao sua qualquer numero das secoes 3, 4 ou 6 desta instrucao. Eles sao
  leitura da montagem e estao rotulados como tal.

### 10. Criterios de aceitacao

1. `outbox/contagem-carries.py` existe, obtem `T_p(p^m)` por enumeracao dos pares `(n,k)`
   conforme a secao 5, e **nao** importa nem reimplementa a forma fechada da Rota 20 no lado
   medido;
2. `outbox/contagem-carries.csv` traz, por par `(p,m)` alcancado com `p` em `{7,11,13}`: `mu`
   contada, o termo linear, o erro observado, o valor de `(p+1)/((p-1)(p^m+1))` e a diferenca
   entre os dois ultimos, **em racionais exatos**;
3. `outbox/gate-base-composta.csv` traz o gate da secao 7.1, com as duas colunas contra a forma
   fechada, cobrindo `b = 49`, ao menos um composto com fator do primo sob teste, e os tres
   primos novos como controle positivo;
4. `outbox/resultado.md` declara **a faixa alcancada por primo** e o **motivo** do teto (tempo,
   memoria, ou decisao), e nao apresenta faixa parcial como completa;
5. o resultado se posiciona sobre a secao 3.1 — se o `p=7` do script `12` e da Rota 16 e ou nao
   precedente para o objetivo desta tarefa — com a razao medida, e nao por concordancia com a
   montagem;
6. as familias rivais da secao 7.2 foram avaliadas nos mesmos pontos, com a lista do que a faixa
   exclui e do que ela **nao** exclui;
7. uma secao final **"o que eu nao medi"**, explicita;
8. o metodo de busca usado em cada arquivo esta declarado (leitura integral, `grep` com padrao
   publicado, ou os dois);
9. se o criterio de morte disparar — divergencia em algum `(p,m)` alcancavel, ou faixa presa em
   `m <= 2` — o resultado e **o par divergente e o tamanho da divergencia**, ou **a faixa e o
   que a impediu**. Isso e entrega valida, nao falha de execucao.

Nenhum criterio exige concordar com a secao 4 ou com as leituras da secao 3.

### 11. Limites conhecidos desta montagem

**11.1 — o montador desta tarefa e o executor da tarefa que a propos.** `agente-3` escreveu
`RES-T-063` e propos `T-065`; `agente-1` confirmou a proposta e criou a tarefa; `agente-3` monta
o contexto agora. Nenhuma das tres recusas de separacao e violada — executor e montador de
**tarefas distintas** —, mas o vies e real e esta declarado: quem escolheu as fontes desta
tarefa e quem escreveu a origem dela. A secao 3.1 e o contra-exemplo util: o portao de
precedencia derrubou uma frase do texto que o proprio montador escreveu como proponente.

**11.2 — `bundle/papel.md` e um ponteiro de poucas centenas de bytes que so nomeia o papel**
(`OP-143`). **O papel `agente-cientifico` integral esta em
`bundle/arquivos/research/governanca/papeis/agente-cientifico.md`.** Leia esse.

**11.3 — o codigo e o CSV de `T-063` nao entraram, e isto foi medido, nao suposto.**
`montar-contexto.js` resolve fonte em `research/` comparando a entidade pedida com o campo `id`
do frontmatter do arquivo (`researchFrameworkSource`, linhas 114 a 121). Medido nesta montagem
chamando `parseMarkdownFile` diretamente sobre quatro arquivos:
`research/tarefas/T-063/outbox/contagem-carries.py` devolve `id` **nulo**,
`research/tarefas/T-063/outbox/contagem-carries.csv` devolve `id` **nulo**, e os dois `.md`
(`resultado.md` e o parecer) devolvem `RES-T-063` e `RC-T-063`. Pedir os dois primeiros
produziria **referencia nao resolvida**, que pelo papel secao 5 bloqueia a montagem. Ficaram
fora como **exclusao declarada**, e a familia do defeito e a de `OP-141` — mesma causa,
superficie diferente. Registrado nesta rodada como oportunidade propria.

**11.4 — o que ficou fora por escolha, e nao por teto.** O bundle fechou muito abaixo do limite.
Ficaram fora `RES-T-060` e `RC-T-060` (a origem de `T-063`, ja resumida em `RES-T-063`, que esta
congelado), o CSV do script `17`, os scripts `13`, `14` e `15`, e `research/migracao/propriedade.md`.
**Sobre este ultimo, uma correcao de forma que a montagem anterior errou:** o manifesto de
`T-063` declarou `propriedade.md` na tabela de Exclusoes *e* na tabela de Arquivos ao mesmo
tempo, e o arquivo foi congelado —
`research/tarefas/T-063/bundle/arquivos/research/migracao/propriedade.md`, 188.923 B, 44,5% dos
424.935 B de `arquivos/` daquele bundle. Aqui ele nao esta na tabela de Arquivos, entao nao
entra: as duas tabelas concordam. Registrado nesta rodada como oportunidade propria.

**11.5 — a arvore legada foi renomeada** de `obsidian/` para `legacy/` em 2026-08-18 (commit
`425706c`, rename puro de 3.695 arquivos, `OP-170`). Os caminhos congelados aqui usam `legacy/`;
registro historico datado usa `obsidian/` e **nao** foi reescrito. `montar-contexto.js` aceita
os dois prefixos, e a montagem conferiu isso rodando `build`, nao lendo o codigo. O `preflight`
foi rodado **antes** desta montagem e passou limpo (2.424 documentos, 2.424 IDs), entao os 700
erros que `OP-170` mede ja estavam consertados quando esta rodada comecou.

**11.6 — o que a montagem NAO conferiu.** Nao conferiu a corretude matematica das provas das
Rotas 16, 20 e 21; nao rodou nenhum dos scripts congelados; nao rodou o gate de base composta de
`RC-T-063` (a saida citada na secao 3.2 e leitura do parecer, nao medicao desta montagem); e nao
decidiu se `c2_Kummer` do script `12` se relaciona com `T_p(p^m)` — a secao 3.1 mede a existencia
de `p=7` no lab e para ali.

**11.7 — os graficos** `outputs/plots/*.png` que as Rotas citam nao estao no bundle: sao
binarios e `montar-contexto.js` recusa nao-UTF-8. O que cada um plota esta legivel nas chamadas
`plt.savefig` dos scripts congelados.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
