---
id: montagem:T-067:9f236815-d803-4854-b11a-b5cf5efff566
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-18
atualizado_em: 2026-08-18
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-067
papel: agente-cientifico
tarefa_sha256: 323ca14b3baf3d3797fac5b2850d771f2ae7bfe4c47cac443205c5abd4cb37f5
outbox: [resultado.md, coluna-aritmetica.py, coluna-aritmetica.csv]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-067

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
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
| LEG-ROTA-20-VALORACAO-ACUMULADA | legacy/labs_archive/relacao_primo_quadrado_avancado/20_Rota_Teorema_Valoracao_Acumulada_Kummer.md | d5fa7cc47d12a1a02f4168fb5a8458ff6ffdf05a06b67a6e33938ea1891da0ed | ALVO: a linha 25 enuncia "Seja p um numero primo e m >= 0" sem restricao de primo, e e essa generalidade que a tarefa testa. Secao 3 e a prova; secao 4 declara a faixa empirica {2,3,5} que OP-182 mede como desatualizada |
| LEG-ROTA-21-ESCALA-ASINTOTICA | legacy/labs_archive/relacao_primo_quadrado_avancado/21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md | a47dc92d2317ce8ce3ea3a5d1ea09b1465d7f5740afc3d3007ab8e9965fea749 | ALVO: a diferenca exata que a tarefa mede sai daqui; linha 26 e o termo linear, linha 28 a lei de erro, linha 66 o "exatamente zero" que OP-171 mede na rota float |
| RES-T-065 | research/tarefas/T-065/outbox/resultado.md | 7c121e394c6601e8e4e8069581d42c16a9926b089e7085a37d5436dba44007ee | a origem direta desta tarefa: secao 5.3 e a coluna por fatoracao real com os 11 pontos e a anatomia da escala, secao 9 as taxas e o ambiente, secao 10 o que nao foi medido |
| RC-T-065 | research/revisoes/RC-T-065-o-braco-1-do-criterio-de-morte-era-infalsificavel-na-quantid.md | 8d496d6f31616f19741cade3340b6bff1fe40b737e0d58cde49b50627c4197ff | o parecer integral sobre T-065: os 8 pontos nao triviais, os seis valores de p=17, 19 e 23 (secao 3.4 das instrucoes), o Achado 2 sobre a linha rodada fora do default, e a leitura do braco 2 do criterio de morte desta tarefa |
| RC-T-063 | research/revisoes/RC-T-063-o-gate-de-tautologia-do-papel-secao-3-nao-foi-rodado-e-rodad.md | 28a1fc2778c5b95157beb78aa41068a5a04d8d28911662c470d25204317df700 | o parecer que abriu a leitura de que a coluna contada nao carrega primalidade, com o gate de base composta verbatim. Congelado junto com OP-180, que falseia a frase de resumo do Achado 1 dele em 3 das 10 bases |
| LEG-EXP-16-KUMMER-CUMULATIVE-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py | 65574255062677798446531f2b30747fa6a0bfc7eafe2ce340feb041866e6481 | o script que C-093 nomeia como artefato; linhas 50 e 51 fixam primes = [2, 3, 5] e os tetos de m — a medida de 3.3 |
| LEG-OUT-CSV-KUMMER-CUMULATIVE-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_cumulative_valuation.csv | 256c17cac9be1bc59b910b6c4f976382e19e63d809537daafeee458b2dc0c3a8 | proveniencia (OP-151, OP-153) e regressao independente do legado: a coluna Observed_Cumulative e a soma contada em p de {2,3,5} |
| OP-174 | research/oportunidades/OP-174-montar-contexto-js-nao-congela-py-nem-csv-de-outbox-de-taref.md | d3388db776ba767deb4f4a276799c0f39117178dfd38afbdd92a8f4ec1d5375f | o limite que impede o codigo de T-065 de entrar neste bundle, com a medicao e as tres saidas possiveis. Limite 11.3 |
| OP-171 | research/oportunidades/OP-171-a-coluna-difference-do-csv-de-17-desvia-da-lei-exata-ate-2-2.md | 9ca813f77ea91d7d4cad7d63f5e318eb91b267fd3c65ee90bfd9db63bc3b7977 | citada em 8.1: a anatomia do cancelamento catastrofico na rota float, contra uma lei que e exatamente zero |
| OP-172 | research/oportunidades/OP-172-o-poder-de-um-teste-de-decaimento-vive-no-extremo-barato-da-.md | 9532bbf97d314a33b16ea6e57043540fb4df7e1781b312b479253f3295223344 | o poder discriminante vive no m pequeno e cai com o primo; le junto com a tabela de orcamento da secao 6 |
| OP-118 | research/oportunidades/OP-118-nulo-entra-como-controle-sem-que-ninguem-meca-o-poder-dele-c.md | 6aadbdf81e5fd18240b41e77207fb911619fde7dab3c937d8e2e8d521578f0da | citada na secao 7: nulo que entra como controle sem que ninguem confira se ele podia rejeitar |
| OP-149 | research/oportunidades/OP-149-manifesto-de-t-054-secao-8-nomeia-o-cross-check-legendre-x-c.md | dbef340552a5615f32ac7614d0981ce9dae3b17a2b9d112c5faa75edafd43f3f | citada na secao 7: cross-check que e a mesma identidade computada duas vezes nao pode falhar por erro de modelo |
| OP-181 | research/oportunidades/OP-181-gate-de-base-composta-que-calcula-v-b-como-min-sobre-fatores.md | 2dee9caa96ae6cc55c7a00036331befbf54fe44b6e0db99967fe4b3d9204afb2 | citada na secao 7: gate de base composta que obtem v_b por carries perde o controle positivo em base prima, e nada no output acusa |
| OP-180 | research/oportunidades/OP-180-a-frase-de-resumo-do-achado-1-de-rc-t-063-diz-que-a-coluna-a.md | dbd7456ba7cf342db74a59b90aa7b1f7c6c1c0010720671633f8df51437346c8 | o resumo do Achado 1 de RC-T-063 diz que a coluna aritmetica da False em toda base composta, e a tabela verbatim mostra True em 3 das 10 bases: leia os dois juntos antes de desenhar o controle positivo |
| OP-182 | research/oportunidades/OP-182-as-secoes-4-das-rotas-20-e-21-declaram-faixa-empirica-p-em-2.md | 4d3f38ec22f77db107626c4dde9e2f1750d7b8ce39628e7abb076122c6adcd6b | citada em 4.4: as secoes 4 das Rotas 20 e 21 declaram faixa {2,3,5} enquanto a medida hoje e maior. Conserto e ato do dono, nao seu |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-065/outbox/contagem-carries.py | LIMITE DE FERRAMENTA, medido nesta montagem (11.3): parseMarkdownFile devolve id nulo para .py em research/, researchFrameworkSource nao resolve, e a referencia bloquearia a montagem. E o contador que produziu a coluna aritmetica e a curva de custo que esta tarefa estende. OP-174, aberta |
| research/tarefas/T-065/outbox/contagem-carries.csv | mesmo limite: id nulo para .csv em research/. Os 11 pontos da coluna aritmetica estao na tabela da secao 5.3 de RES-T-065, congelado |
| research/tarefas/T-065/outbox/gate-base-composta.csv | mesmo limite: id nulo para .csv em research/. As 48 linhas do gate estao resumidas em RES-T-065 secao 7 e o gate de RC-T-063 esta congelado verbatim |
| research/migracao/propriedade.md | puxado pelo plano automatico como Wikilink de MAPEAMENTO-LEGADO.md e RETIRADO da tabela de Arquivos por esta montagem: 188.923 B de ledger de migracao que esta medicao nao usa. As duas tabelas concordam (11.6), ao contrario do manifesto de T-063 que OP-175 mede |
| research/tarefas/T-063/outbox/resultado.md | a origem de T-065, nao desta tarefa: o que dela importa aqui esta resumido em RES-T-065 e medido em RC-T-063, ambos congelados |
| research/tarefas/T-065/outbox/propostas.md | as quatro propostas de T-065, ja confirmadas; a que criou esta tarefa esta transcrita na secao Instrucoes da propria tarefa.md |
| legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/12_kummer_single_carry.py e 16_Rota_Teorema_Carry_Unico_Kummer.md | o p=7 deles ja foi julgado em RES-T-065 secao 6, que esta congelado; max v <= 2 e a recuperacao de T a partir de c1,c2 foram conferidos por RC-T-065 |
| legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/13,14,15,17,18 | medido em 3.3: os cinco fixam primes = [2, 3, 5] e nao acrescentam precedente fora de {2,3,5} |
| legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/plots/ e images/ | graficos PNG: binarios, montar-contexto.js recusa nao-UTF-8 (INVALID_TEXT). O que cada um plota esta legivel nas chamadas plt.savefig do script 16, congelado |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
