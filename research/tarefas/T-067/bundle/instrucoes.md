---
id: bundle:f4b32b17-b78e-46d1-8957-9a98dce99e06:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:f4b32b17-b78e-46d1-8957-9a98dce99e06
---

# Instrucoes

Proposta pelo executor de `T-065`, confirmada por `agente-2` (que tambem deu o parecer de merito
`RC-T-065`). Montagem por `agente-2` em 2026-08-18. Ver limite 11.1.

### 1. Objetivo unico e verificavel

Decidir se a diferenca exata

```
mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))
```

continua zero quando o lado medido vem da **coluna por fatoracao real** — a unica rota que
carrega primalidade, por `RES-T-065` secao 5.3 — nos pontos que `T-065` deixou fora por custo:
`p=13 m=4`, e `p=17` e `p=19` em todo `m` alcancavel.

Uma decisao por par `(p,m)` alcancado, mais a **curva de custo medida** e o teto que ela impoe.
A curva nao e subproduto: o proprio criterio de morte a nomeia como o resultado no braco 2.

### 2. Por que esta tarefa existe

`RC-T-063` mediu, e `RES-T-065` secao 5.3 confirmou e estendeu, que a coluna **contada** (carries)
bate com a forma fechada em **48 de 48** linhas do gate de `T-065`, das quais **26 de base
composta**. Uma identidade que vale em base composta nao carrega primalidade: subir de primo por
ela nao acrescenta conteudo aritmetico. Isso e a mesma classe de `R-13` (`RETRACTIONS`,
congelado): *"identidade formal em Z[p] (vale composto/negativo/zero), sem conteudo aritmetico"*,
com cinco predicoes cegas de erro zero que nao pegaram o erro semantico.

O que sobra com conteudo aritmetico e a coluna `T_por_fatoracao_real`, que gera cada linha de
Pascal por recorrencia exata em inteiros e extrai o expoente `p`-adico por divisao sucessiva —
sem carries, sem digitos, sem Kummer, sem Legendre. `T-065` a levou a 11 pontos, dos quais
`RC-T-065` mede que **8 sao nao triviais** (`p=7` em `m=2,3,4`; `p=11` em `m=2,3,4`; `p=13` em
`m=2,3`). Sao esses 8 pontos, e so eles, o lastro aritmetico de toda a linha.

### 3. Portao de precedencia — o que a montagem olhou, e o achado que corrige a propria tarefa

Busca por constante e termo tecnico exato, nao por tema (papel secao 2). O que foi rodado:

**3.1 `RETRACTIONS` lido integralmente, nao por lista de grafias.** O arquivo tem 21 linhas e 13
entradas `R-NN`; li as 13. Faco assim por causa de `OP-074` e `OP-093`: varredura por lista de
termos declara negativo que e artefato da lista, e `OP-147` mediu 40% de perda numa varredura
assim. **Nenhuma retratacao alcanca Kummer, carries ou valoracao `p`-adica.** `R-13` e o
precedente de **metodo**, nao de tema, e esta congelado.

**3.2 `REGISTRY` — `C-093` e o unico claim da area, e ele nao esta confirmado.** Linha 208:
*"Sete Teoremas Analiticos de Carries e Valoracoes de Kummer mod p^2 no Pascal"*, marcado
**amarelo sub-R3**, com auditoria `P-012` dizendo *"itens 1-2 = Teorema de Kummer (1852), 3-4 =
Legendre [conhecidos]"*, e a linha 70 registrando *"nao promover sem forma fechada"*. Pela leitura
conservadora que o papel do montador secao 2 exige, **esta tarefa nao afirma novidade**: ela e
validacao numerica da faixa de um teorema de 1852. O bundle diz isso explicitamente, e o
resultado nao deve reivindicar outra coisa.

**3.3 Nenhum script do lab sai de `p=7`.** Grep por `primes = ` e `max_m` nos experimentos 12 a 18
de `legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/`: o `12` declara
`primes = [2, 3, 5, 7]` com `max_m[7] = 3`; os `13`, `14`, `15`, `16` e `17` declaram
`[2, 3, 5]`. **Zero precedentes de `p=13 m=4`, `p=17` ou `p=19` no legado.**

**3.4 O achado que corrige a tarefa: `p=17` e `p=19` em `m=2,3` JA FORAM MEDIDOS, e por fatoracao
real.** `RC-T-065` (congelado, secao *"O que nao caiu"*) publica, com codigo independente do
revisor:

```
p=17 m=2: T=18.496      = fechada   diferenca_exata=0
p=17 m=3: T=11.319.552  = fechada   diferenca_exata=0
p=19 m=2: T=29.241      = fechada   diferenca_exata=0
p=19 m=3: T=22.223.160  = fechada   diferenca_exata=0
p=23 m=2: T=64.009      = fechada   diferenca_exata=0
p=23 m=3: T=70.665.936  = fechada   diferenca_exata=0
```

A `tarefa.md` pede *"`p=17` e `p=19` em todo `m` alcancavel"* como se fossem primos intocados. Nao
sao: `m<=3` neles ja tem valor publicado. **Isso muda o que a tarefa pode acrescentar.** Rodar
`m=2,3` em `p=17` e `p=19` continua valendo como **replicacao independente** — sao numeros de um
parecer, produzidos por codigo que nao esta no repositorio (limite 11.4) —, mas nao como faixa
nova. A faixa nova comeca em `m=4`.

Estes seis valores sao alvo de regressao: se a sua implementacao discordar de qualquer um deles,
o desacordo e achado antes de ser resultado, e voce reporta os dois valores.

**3.5 O que a busca nao cobre.** Nao ha busca por tema aqui, por decisao. Ausencia de precedente
nao prova originalidade (papel secao 2), e no caso desta tarefa a questao nem se coloca: `3.2` ja
resolveu que a linha nao reivindica novidade.

### 4. Ponteiros estruturais — leitura da montagem, NAO veredito

Isto e o que a montagem leu ao selecionar as fontes. **Nao e conferido, nao e obrigacao, e nao
transforma leitura em fato** — `OP-082` mede exatamente o dano de uma montagem que promove a
propria leitura a criterio de aceitacao do executor.

**4.1** `RES-T-065` secao 9 declara *"Sem paralelismo explicito: o primario e numpy vetorizado em
thread unica, e o aritmetico e Python puro"*, com `cpu_count = 12` na mesma linha. A coluna
aritmetica e trivialmente paralelizavel por linha de Pascal. Nao afirmo ganho — **nao medi** —,
mas registro que o teto da secao 6 foi medido em uma thread e que 11 nucleos ficaram parados.

**4.2** `RC-T-065` Achado 2 mede que `107 186 761` dos `113 453 463` coeficientes declarados por
`T-065` (94,5%) vieram de uma linha rodada **fora do default** do script, sem saida verbatim no
documento. O revisor reimplementou e bateu (`150070250`, 1369,3 s na maquina dele contra 870,1 s
na do executor). Se voce publicar numero de linha rodada fora do default, cole a saida.

**4.3** `OP-181` e `OP-149` medem a mesma armadilha em dois lugares: um gate cujo controle
positivo colapsa em tautologia e nada no output acusa. Ver secao 7.

**4.4** `OP-182` registra que as secoes 4 das Rotas 20 e 21 ainda declaram faixa empirica
`{2,3,5}` enquanto a faixa medida hoje e maior. Corrigir os documentos de `legacy/` **nao e
seu** — e ato do dono. Nao escreva neles.

### 5. Escopo — o que esta autorizado, e a fronteira do metodo

**Autorizado:** escrever e rodar `outbox/coluna-aritmetica.py`; medir `T` pela coluna de fatoracao
real nos pares que couberem no seu orcamento; comparar em **racionais exatos** (`Fraction`), com
tolerancia zero; medir a taxa (coeficientes fatorados por segundo) em cada ponto; rodar o controle
positivo da secao 7; publicar CSV e resultado.

**Fora de escopo:** promover ou mover `C-093`; escrever em `legacy/` ou `obsidian/`; reescrever as
Rotas 20 e 21; refazer a coluna contada e a secundaria de `T-065` como se acrescentassem conteudo
aritmetico (secao 5.3 de `RES-T-065`, congelada, ja fechou isso); avaliar as quatro condicoes do
`revisor-integrador`.

**A fronteira do metodo, dita antes de voce medir:** a igualdade que voce vai testar e a composicao
de dois teoremas provados (`forma fechada <-> carries`, combinatoria de digitos; `carries <-> v_p`,
Kummer 1852). Zero em mais primos testa a **implementacao** e a **faixa**, nao uma questao
matematica aberta. `RES-T-065` diz isso com todas as letras (*"a igualdade em si ja era
esperada"*) e `RC-T-065` subscreve. Escreva o seu resultado sabendo disso.

### 6. Orcamento medido pela montagem — para voce decidir onde parar, nao para decidir por voce

As tres taxas da coluna aritmetica que `T-065` publicou (`RES-T-065` secoes 5.3 e 9), recomputadas
nesta montagem a partir dos pares (coeficientes, segundos) do proprio documento:

| ponto | coeficientes | tempo | taxa recomputada |
|---|---:|---:|---:|
| `p=7, m=4` | 2 883 601 | 3,6 s | 8,01e+05 /s |
| `p=13, m=3` | 2 414 503 | 2,2 s | 1,10e+06 /s |
| `p=11, m=4` | 107 186 761 | 870,1 s | 1,23e+05 /s |

A taxa **cai** com o tamanho do inteiro. Os tres pontos batem com o que a `tarefa.md` cita
(`8,0e5`, `1,1e6`, `1,2e5`).

Contagem de coeficientes por ponto: `N = p^m`, pares `(n,k)` com `0 <= k <= n < N`, logo
`N(N+1)/2`. Calculado nesta montagem em inteiros exatos:

| `p` | `m` | coeficientes `C(n,k)` | tempo a 1,23e5 /s | a 1,0e5 /s |
|---|---:|---:|---:|---:|
| 13 | 4 | 407 879 641 | 3 316 s (0,92 h) | 4 079 s (1,13 h) |
| 17 | 3 | 12 071 241 | 98 s | 121 s |
| 17 | 4 | 3 487 920 481 | 28 357 s (7,9 h) | 34 879 s (9,7 h) |
| 19 | 3 | 23 526 370 | 191 s | 235 s |
| 19 | 4 | 8 491 846 681 | 69 039 s (19,2 h) | 84 918 s (23,6 h) |
| 23 | 4 | 39 155 632 561 | 318 338 s (88 h) | 391 556 s (109 h) |
| 13 | 5 | 68 929 431 571 | 560 402 s (156 h) | 689 294 s (191 h) |
| 7 | 5 | 141 246 028 | 1 148 s (0,32 h) | 1 412 s (0,39 h) |

`407 879 641` para `p=13, m=4` bate com o numero que a propria `tarefa.md` declara. As taxas usadas
sao as **medidas em `p=11, m=4`**, que e o ponto mais caro ja rodado; como a taxa cai com o
tamanho do inteiro, os tempos acima sao **piso**, nao previsao.

**O que essa tabela diz, e e o achado de orcamento desta montagem:**

- `p=13, m=4` — o alvo do titulo da tarefa — custa **cerca de uma hora**. Cabe numa rodada;
- `p=17, m=3` e `p=19, m=3` custam **minutos**, e sao a replicacao da secao 3.4;
- `p=17, m=4` custa **8 a 10 horas no piso**, e `p=19, m=4` **19 a 24 horas**. Nenhum dos dois
  cabe numa rodada sem paralelismo ou algoritmo melhor;
- `m=5` em qualquer primo `>= 13` esta acima de **150 horas**. Fora de alcance por completo.

**Consequencia para o braco 2 do criterio de morte, e ela e sua para decidir.** O braco 2 diz que
a tarefa falha *"se a faixa aritmetica alcancada nao superar `m=4` em nenhum primo novo"*, com a
justificativa *"repetir a mesma altura em primo maior nao acrescenta faixa"*. A montagem le duas
leituras possiveis:

- **(A) literal, com a justificativa:** e preciso `m >= 5` em primo novo. O mais barato disso e
  `p=13, m=5`, 156 h no piso. **Inalcancavel nesta rodada**;
- **(B) alcancar `m=4` em primo onde ele nao existia** (`p=13`, `p=17`, `p=19`): `p=13, m=4` cabe
  em uma hora, `p=17 m=4` nao cabe.

O papel do montador secao 2 manda prevalecer a leitura conservadora, a que **nao promove**: e a
**(A)**. Sob ela, o braco 2 dispara, e o criterio de morte ja diz o que fazer nesse caso —
*"o resultado e a curva de custo medida e o teto que ela impoe"*. Isso e resultado, nao fracasso da
execucao. **Reporte a leitura que voce adotou, antes de reportar o veredito**, e nao troque de
leitura depois de ver o numero: criterio escrito depois do resultado nao e criterio (papel do
montador secao 4).

### 7. Controle positivo — exigido pelo papel do montador secao 4, e aqui ele tem uma armadilha medida

A tarefa nao propoe estatistica com ajuste; propoe uma **igualdade exata**. O nulo que se aplica a
uma igualdade exata e o **controle positivo**: um ponto onde a igualdade **tem de falhar**. Sem
ele, uma implementacao que sempre devolve zero passa o teste inteiro.

O controle positivo desta linha e **base composta**: a coluna por fatoracao real `v_b(C(n,k))`
calculada em `b` composto **nao** satisfaz a forma fechada, enquanto a coluna contada satisfaz.
`RC-T-065` mediu 20 falhas em 26 linhas de base composta, e as 6 excecoes sao `m=1` em potencia de
primo, com mecanismo medido (`max v_q = e-1` sobre `n < q^e`, logo ambos os lados sao zero).

**A armadilha, medida e congelada em duas oportunidades:**

- `OP-181` — um gate que obtem `v_b` como `min_q floor(v_q / e_q)` **por contagem de carries**
  perde o controle positivo em base **prima**, porque ali as duas colunas viram a mesma conta;
  concordarem nao mede nada, **e nada no output acusa**;
- `OP-149` — um cross-check que e *"a mesma identidade de base computada duas vezes"* nao pode
  falhar por erro de modelo, e foi apresentado como se fizesse o papel do nulo.

**O que o bundle exige de voce:** rode a coluna aritmetica em **pelo menos 3 bases compostas com
`m >= 2`**, obtendo `v_b` por **fatoracao real** (nao por carries), e publique as linhas verbatim.
Se alguma **nao** falhar, isso e achado e vai no resultado antes de qualquer conclusao. E declare
no output, por linha, se aquela linha e controle positivo ou nao — `OP-118` mede o custo de nulo
que entra como controle sem que ninguem confira se ele podia rejeitar.

### 8. Metodo — armadilhas ja medidas neste projeto

**8.1 Racionais exatos, tolerancia zero.** `OP-171` mede o cancelamento catastrofico da rota float
do script 17: desvio de ate 2,2e-2 contra uma lei que e exatamente zero. Compare
`Fraction == Fraction`. Nao use `numpy.float64` no lado da comparacao.

**8.2 Regressao antes de faixa nova.** Antes de gastar uma hora em `p=13 m=4`, reproduza os pontos
baratos que ja tem valor publicado: os 11 da tabela da secao 5.3 de `RES-T-065` e os 6 de
`RC-T-065` citados em 3.4. `LEG-OUT-CSV-KUMMER-CUMULATIVE-VALUATION` (congelado) da a coluna
`Observed_Cumulative` contada em `p` de `{2,3,5}` como regressao independente do legado.

**8.3 Portoes antes de medicao.** `RES-T-065` secao 9 declara que os seis portoes de ground truth
rodam antes de qualquer medicao e o programa aborta se algum falhar. Faca igual: um teto de uma
hora gasto com um bug de indice e uma rodada perdida.

**8.4 Declare o que rodou fora do default.** Se algum ponto exigir mudar constante no topo do
script, diga qual, e cole a saida. Ver 4.2.

**8.5 Meca a taxa em cada ponto**, com a mesma metrica das tabelas da secao 6 (coeficientes de fato
fatorados por segundo). A curva de custo e resultado nomeado pelo criterio de morte, nao anotacao
de rodape. Publique tambem `cpu_count`, versao do Python e se houve paralelismo.

### 9. Proibido

- promover claim, mover `C-093`, ou avaliar as quatro condicoes do `revisor-integrador`;
- escrever em `legacy/` ou `obsidian/`;
- escrever fora de `research/tarefas/T-067/outbox/` (ver 11.5);
- ler o repositorio: use somente o bundle. Se faltar contexto, registre a lacuna;
- apresentar a coluna contada ou a secundaria como conteudo aritmetico adicional;
- truncar faixa em silencio. Se parou por tempo, diga o teto e o motivo.

### 10. Criterios de aceitacao

1. Uma decisao por par `(p,m)` alcancado pela coluna de fatoracao real, com `T` medido, forma
   fechada e diferenca exata, em racionais exatos;
2. Faixa alcancada por primo **e o motivo de cada teto**, com o tempo medido;
3. Os seis valores de `RC-T-065` citados em 3.4 reproduzidos ou contraditos explicitamente;
4. Controle positivo da secao 7 rodado: >= 3 bases compostas com `m >= 2`, saida verbatim, com a
   declaracao por linha de que ela e controle positivo;
5. Curva de custo medida: coeficientes, tempo e taxa por ponto, e o teto que ela impoe;
6. A leitura do braco 2 do criterio de morte (secao 6) declarada **antes** do veredito;
7. Secao explicita do que **nao** foi medido;
8. Metodo de busca por arquivo, para quem for reproduzir.

### 11. Limites conhecidos desta montagem

**11.1 — quem monta esta tarefa deu o parecer de merito da tarefa que a propos.** `agente-2`
escreveu `RC-T-065` e confirmou as quatro propostas da outbox de `T-065`, entre elas a que criou
`T-067`; `agente-2` monta o contexto agora. Nenhuma das tres recusas de separacao e violada —
critico e montador de **tarefas distintas** —, mas o vies e real: quem escolheu as fontes desta
tarefa e quem julgou a origem dela, e a secao 3.4 desta montagem cita medicoes do proprio
montador como piso. Elas estao congeladas em `RC-T-065` e sao conferiveis linha a linha; **e o
executor nao deve trata-las como carimbo** — o criterio de aceitacao 3 pede reproducao, e
contradizer o parecer e resultado legitimo.

**11.2 — `bundle/papel.md` e um ponteiro de poucas centenas de bytes que so nomeia o papel**
(`OP-143`). **O papel `agente-cientifico` integral esta em
`bundle/arquivos/research/governanca/papeis/agente-cientifico.md`.** Leia esse.

**11.3 — o codigo e os CSVs de `T-065` nao entraram, e isto foi medido, nao suposto.** Chamando
`parseMarkdownFile` diretamente sobre os cinco artefatos da outbox de `T-065`:

| arquivo | `id` devolvido | bytes | congelavel? |
|---|---|---:|:--:|
| `research/tarefas/T-065/outbox/contagem-carries.py` | **nulo** | 26 550 | nao |
| `research/tarefas/T-065/outbox/contagem-carries.csv` | **nulo** | 3 599 | nao |
| `research/tarefas/T-065/outbox/gate-base-composta.csv` | **nulo** | 2 090 | nao |
| `research/tarefas/T-065/outbox/resultado.md` | `RES-T-065` | 38 183 | sim |
| `research/tarefas/T-065/outbox/propostas.md` | `PROP-T-065` | 6 887 | sim |

`montar-contexto.js` resolve fonte do lado `research/` comparando a entidade pedida com o campo
`id` do frontmatter (`researchFrameworkSource`). Arquivo sem frontmatter devolve `id` nulo, a
fonte vira referencia nao resolvida, e pelo papel do montador secao 5 a irresolucao bloqueia a
montagem. Ficaram fora como **exclusao declarada**.

**Isto e `OP-174`, aberta, e ela e da montagem de `T-065` — a mesma linha, uma tarefa antes.** A
consequencia agora e mais cara que la: `T-065` herdava de `T-063` um metodo descrito em prosa;
`T-067` herda de `T-065` uma **curva de custo** que o criterio de morte manda comparar, e a
comparacao vai ser feita entre duas implementacoes que ninguem diffou. `OP-174` esta congelada
neste bundle para que voce leia a medicao e o que ela custa. **Declare no resultado que a sua
taxa e da sua implementacao**, e nao a de `T-065`, ao compara-las.

**11.4 — o codigo que produziu os seis valores de `p=17`, `p=19` e `p=23` nao existe no
repositorio.** `RC-T-065` diz *"com codigo meu"* e publica os valores; nao ha artefato. O papel
`revisor-critico` nao tem outbox de codigo. Os seis valores sao portanto **numeros publicados sem
artefato**, e e por isso que o criterio de aceitacao 3 pede reproducao em vez de aceitacao.

**11.5 — a allowlist da outbox e lida em dois lugares com perguntas opostas** (`OP-179`, aberta):
`validate-outbox` le `bundle/outbox/MANIFESTO.md` para responder *"pode escrever?"*, e `tarefas.js`
resolve a entrega em `<tarefa>/outbox/` para responder *"tem de existir?"*. **Escreva em
`research/tarefas/T-067/outbox/`**, nao em `bundle/outbox/`. Entrega no caminho errado e
indistinguivel de outbox vazia.

**11.6 — `research/migracao/propriedade.md` NAO esta no bundle, e as duas tabelas concordam.** O
plano automatico o puxou por Wikilink de `MAPEAMENTO-LEGADO.md`; a montagem o retirou da tabela de
Arquivos **e** o declarou em Exclusoes. Sao 188 923 B de ledger de migracao que esta medicao nao
usa. Faco a retirada explicita porque `OP-175` mede o manifesto de `T-063` declarando o mesmo
arquivo nas duas tabelas ao mesmo tempo, com o arquivo congelado — 44,5% daquele bundle.

**11.7 — o que ficou fora por escolha, e nao por teto.** O bundle fechou muito abaixo de 1 MB.
Ficaram fora `RES-T-063` (superado por `RES-T-065` para efeito desta tarefa), os scripts 13, 14,
15, 17 e 18 do lab (todos com `primes = [2, 3, 5]`, medido em 3.3), o script 12 e a Rota 16 (o
`p=7` deles ja foi julgado em `RES-T-065` secao 6 e o resultado esta congelado), e os graficos
PNG.

**11.8 — o que a montagem NAO conferiu.** Nao conferiu a corretude matematica das provas das Rotas
16, 20 e 21; nao rodou nenhum script; nao rodou a coluna aritmetica em ponto nenhum; nao conferiu
os seis valores de `RC-T-065` (leu-os do parecer congelado); e nao mediu ganho de paralelismo —
4.1 registra nucleos ociosos, nao promessa de aceleracao. As tabelas da secao 6 **sao** medicao
desta montagem: as taxas foram recomputadas dos pares publicados e as contagens de coeficientes
calculadas em inteiros exatos.

**11.9 — `preflight` rodado antes desta montagem**, com `npm run research:preflight`: passou,
2.471 documentos, 2.471 IDs. Os 700 erros que `OP-170` mede ja estavam consertados.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
