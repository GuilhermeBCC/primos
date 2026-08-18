---
id: montagem:T-065:fbea715f-1b44-44bd-a125-9f7bbe25df8d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-18
atualizado_em: 2026-08-18
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-065
papel: agente-cientifico
tarefa_sha256: 93066e960bb07306983fea3b603d81ac3761469d3a8ee1391c9b3225884d8dff
outbox: [resultado.md, contagem-carries.py, contagem-carries.csv, gate-base-composta.csv]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-065

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa; linha 208 e o claim C-093, linha 70 a classificacao sub-R3 |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa; R-13 e o precedente de metodo da secao 3.4 |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | b274433a52faf0287502589110bd62195d53d41f9213a58994ff5616600b31e6 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 23f69c66722dd48d5975bbafaa75b65d025ebcdee570c502ff45e44519853734 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | e4a3bcc33b141fed052591eee9fa92c9c51e83b395a6568c05db92837581d9f4 | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | o papel que executa, integral (ver 11.2) |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e2d66730edf54ef9185202e6aa46b9d3a3ffc1d22dd5f70ba75e28917caea0f1 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 4f9f9dfd6a6da2c085c98371cd6ff4dcaabbe09b7d75030c6ec4df9cc62eaf49 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LEG-ROTA-20-VALORACAO-ACUMULADA | legacy/labs_archive/relacao_primo_quadrado_avancado/20_Rota_Teorema_Valoracao_Acumulada_Kummer.md | d5fa7cc47d12a1a02f4168fb5a8458ff6ffdf05a06b67a6e33938ea1891da0ed | ALVO: a linha 25 enuncia "Seja p um numero primo" sem restricao, e e essa generalidade que a tarefa testa. Secao 3 e a prova; secao 4 publica os limites da contagem ja feita |
| LEG-ROTA-21-ESCALA-ASINTOTICA | legacy/labs_archive/relacao_primo_quadrado_avancado/21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md | a47dc92d2317ce8ce3ea3a5d1ea09b1465d7f5740afc3d3007ab8e9965fea749 | ALVO: linha 26 e o termo linear, linha 28 a lei de erro, linha 63 restringe a validacao empirica a p em {2,3,5}, linha 66 e o "exatamente zero" que OP-171 mede |
| LEG-EXP-16-KUMMER-CUMULATIVE-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py | 65574255062677798446531f2b30747fa6a0bfc7eafe2ce340feb041866e6481 | a referencia de contagem: sum_valuations_brute na linha 6 enumera (n,k) e conta carries; linhas 50 e 51 fixam os tres primos e os tetos de m |
| LEG-EXP-17-KUMMER-ASYMPTOTIC-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/17_kummer_asymptotic_valuation.py | 3ffa442a03b92358495ed06f04ade87d2f4ee7e6e2da03e7c26901aad1831a4f | o script que a Rota 21 nomeia como validacao empirica; linhas 31 e 32 fixam os tres primos e max_m, linha 43 e a subtracao que OP-171 mede |
| LEG-EXP-12-KUMMER-SINGLE-CARRY | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/12_kummer_single_carry.py | 89aef4d7998652f2667e1297468b322dab2b1846f5b9fc0d4ecd87ac62479dc9 | ACHADO DO PORTAO DE PRECEDENCIA (secao 3.1): linha 41 declara primes = [2, 3, 5, 7] e a 42 max_m com 7: 3 — o unico script do lab que sai de {2,3,5} |
| LEG-ROTA-16-CARRY-UNICO | legacy/labs_archive/relacao_primo_quadrado_avancado/16_Rota_Teorema_Carry_Unico_Kummer.md | 8486a8ced337d107a5029f00a019a301d1ea4e95e1b18fc77775bc8e47f7869c | o documento do script 12, para voce julgar se o p=7 dele e ou nao precedente; a linha 65 e onde ele nomeia o script |
| LEG-OUT-CSV-KUMMER-SINGLE-CARRY | legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_single_carry.csv | 7e7b52fae3d64d3e1d9c447e1026a83d50c666b3d10b4ffac23fde8ad6595484 | a saida do script 12: tres linhas com Prime = 7, m de 1 a 3, Discrepancy 0.00e+00 nas tres |
| LEG-OUT-CSV-KUMMER-CUMULATIVE-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_cumulative_valuation.csv | 256c17cac9be1bc59b910b6c4f976382e19e63d809537daafeee458b2dc0c3a8 | proveniencia (OP-151, OP-153): a coluna Observed_Cumulative e a soma CONTADA em p de {2,3,5}. Serve de regressao do seu contador antes de ele sair para p maior |
| RES-T-063 | research/tarefas/T-063/outbox/resultado.md | bc986b5992d5c5bcae4d58d6e7f04e6ad6bd0a576b71be654516a766354417fc | a origem desta tarefa: metodo, cinco portoes com saida verbatim, faixas alcancadas, e a secao 9 item 2 que declara p fora de {2,3,5} nao medido |
| RC-T-063 | research/revisoes/RC-T-063-o-gate-de-tautologia-do-papel-secao-3-nao-foi-rodado-e-rodad.md | 28a1fc2778c5b95157beb78aa41068a5a04d8d28911662c470d25204317df700 | o parecer integral sobre T-063: o gate de base composta com codigo e saida integrais, as linhas de b=7, e a observacao dirigida a quem montasse T-065 |
| OP-160 | research/oportunidades/OP-160-rota-21-declara-validacao-empirica-num-script-que-nao-mede-n.md | b7070b101e9f05a6e0dfdcfb73c8195fab98aefeca787af7adc6957c8498d33f | o achado que abriu esta linha, com os padroes de grep publicados e o que ele explicitamente NAO afirma |
| OP-171 | research/oportunidades/OP-171-a-coluna-difference-do-csv-de-17-desvia-da-lei-exata-ate-2-2.md | 9ca813f77ea91d7d4cad7d63f5e318eb91b267fd3c65ee90bfd9db63bc3b7977 | citada na secao 8: a anatomia do cancelamento catastrofico na rota float do script 17 |
| OP-172 | research/oportunidades/OP-172-o-poder-de-um-teste-de-decaimento-vive-no-extremo-barato-da-.md | 9532bbf97d314a33b16ea6e57043540fb4df7e1781b312b479253f3295223344 | citada nas secoes 4.3 e 7.2: o poder discriminante vive no m pequeno e o acervo orca pelo teto de m |
| OP-118 | research/oportunidades/OP-118-nulo-entra-como-controle-sem-que-ninguem-meca-o-poder-dele-c.md | 6aadbdf81e5fd18240b41e77207fb911619fde7dab3c937d8e2e8d521578f0da | citada na secao 7.2: nulo que entra como controle sem que ninguem confira se podia rejeitar |
| OP-147 | research/oportunidades/OP-147-varredura-por-lista-de-grafias-perdeu-2-de-5-ocorrencias-de-.md | addd2a7e0c730943c3984bc67597d9eec507d4e4952ed2a735b8a48b6dc3ac89 | citada na secao 8: 40% de perda medida numa varredura por lista de grafias |
| OP-082 | research/oportunidades/OP-082-montagem-declara-verdade-conferida-o-zero-de-declaracoes-de-.md | f955f7e5258e338d9f22ea1c6af6a76ba58486490af50d9e232b6c9de388f9a1 | citada na secao 4: montagem que transforma a propria leitura em obrigacao do executor |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-063/outbox/contagem-carries.py | LIMITE DE FERRAMENTA, medido nesta montagem (11.3): parseMarkdownFile devolve id nulo para .py em research/, logo researchFrameworkSource nao resolve e a referencia bloquearia a montagem. O metodo esta descrito em prosa em RES-T-063, congelado. Familia de OP-141 |
| research/tarefas/T-063/outbox/contagem-carries.csv | mesmo limite de ferramenta: id nulo para .csv em research/. Os valores exatos dos extremos de cada primo estao na tabela da secao 5 de RES-T-063, congelado |
| research/migracao/propriedade.md | ledger de migracao, sem relacao com esta medicao, e 188.923 B que o executor nao le. Mantido fora por irrelevancia, NAO por teto. Ao contrario do manifesto de T-063, ele tambem NAO esta na tabela de Arquivos acima: as duas tabelas concordam (ver 11.4) |
| research/tarefas/T-060/outbox/resultado.md | a origem de T-063, nao desta tarefa: a medicao de que o script 17 nao conta ja esta resumida em RES-T-063, que esta congelado |
| research/tarefas/T-060/outbox/revisao-critica.md | o parecer sobre T-060; a barra que esta entrega enfrenta e RC-T-063, que esta congelado e e mais recente |
| legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_asymptotic_valuation.csv | a saida float do script 17, so p em {2,3,5}; OP-171 (congelada) ja publica a medicao dela contra a lei exata e esta tarefa nao a refaz |
| legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/13_kummer_general_carry.py a 15_kummer_valuation_sum.py | Rotas 17 a 19: fora do alvo, e o grep da secao 3.1 mediu que os tres fixam primes = [2, 3, 5] — nao acrescentam precedente |
| legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/plots/ e images/ | graficos PNG: binarios, montar-contexto.js recusa nao-UTF-8 (INVALID_TEXT). O que cada um plota esta legivel nas chamadas plt.savefig dos scripts congelados |
| legacy/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.tex | o Artigo 2 cobre a Rota 22 e a valoracao central, nao a generalidade em p da Rota 20 |
| legacy/labs_archive/relacao_primo_quadrado_avancado/00_Hub_Pesquisa.md | indice do lab; nao acrescenta nada sobre a faixa de primos |
| research/revisoes/RC-T-060-os-seis-vereditos-se-sustentam-e-o-de-rota-21-e-solido-mas-a.md | parecer da tarefa anterior a origem; superado por RC-T-063 para efeito desta tarefa |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
