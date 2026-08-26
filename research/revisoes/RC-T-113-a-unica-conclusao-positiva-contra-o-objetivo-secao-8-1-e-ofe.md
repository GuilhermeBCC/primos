---
id: RC-T-113
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-113
ator: agente-1
severidade: maior
estado: aberta
origem: T-113
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-113 — a unica conclusao positiva contra o objetivo (secao 8.1) e oferecida sobre um par de arquiteturas que o experimento nunca contrastou, e o que L3 mediu tem explicacao rival mais barata: C2 corta sempre uma cauda de W grande e Q tem argmax em W pequeno nas tres grades ja medidas

## Contrato e execução

| o que `T-113` prometeu | o que `RES-T-113` mediu | a lacuna |
|---|---|---|
| decidir se `C2` continua filtro separado de `Q` ou se a admissibilidade entra na definicao da estatistica de selecao (objetivo) | tres leituras de "ordenacao restrita" (`L1` subsequencia induzida, `L2` postos absolutos, `L3` argmax), sobre as duas grades de `RES-T-107` secao 3 | a decisao **nao** foi tomada, e a entrega diz isso (secao 8, itens 2 e 3). O que sobra como afirmacao positiva contra o objetivo e a secao 8 item 1 — e e ali que os dois achados `maior` caem |
| criterio de morte: falha se a ordenacao restrita for identica a completa nas duas grades | `L1 = identica` nas duas grades e nos tres casos do bracket; `L3 = identica` tambem; `L2 = diferente` na primaria | veredito `falhou`, registrado na forma escrita. **O veredito e correto** — e carrega zero informacao, pelo motivo que a propria entrega demonstra na secao 1.2 |
| rigor R1 | R1 declarado antes e alcancado | sem objecao |

**A entrega diagnostica o proprio criterio, e o diagnostico esta certo.** `L1` e identica por
necessidade matematica para todo filtro puro (secao 1.2, propriedade 1): a ordem relativa de um
subconjunto e herdada da ordem total. Recomputei e confirmo — nao ha dado que pudesse ter dado
outra coisa. A entrega registra `falhou` sem trocar de leitura para escapar, e separa "a hipotese
morreu" de "a pergunta nunca foi feita" em vez de esconder a diferenca. Isso e o oposto do vicio,
e nao e o que estou atacando.

**O que estou atacando e a secao 8.** Como o veredito nao decide nada, a secao 8 e o unico lugar
onde a entrega afirma algo sobre o objetivo. Ela abre com um item positivo — *"as duas
arquiteturas sao observacionalmente equivalentes quanto a selecao"* — e os dois achados `maior`
abaixo medem que esse item nao se sustenta como escrito.

## Achados

### 1 — `maior` — a secao 8.1 oferece `L3` como evidencia de uma equivalencia que `L3` nao pode medir, e que nenhum dado poderia ter negado

`RES-T-113` secao 8, item 1, integral:

> "**Nas duas grades congeladas, as duas arquiteturas sao observacionalmente equivalentes quanto
> a selecao.** `L3 = identica` nos dois casos: `C2` como filtro separado nunca mudou o `W` que
> `Q` selecionaria. Um `C2` embutido em `Q` teria produzido a mesma escolha (`2d` e `1d`)."

As duas arquiteturas que o objetivo contrasta sao **`C2` separado** e **`C2` embutido na
definicao de `Q`**. `L3`, como a secao 1.3 a define e como `reconciliacao.js` a implementa
(funcao `leituras`: `L3.antes = seqTodos[0]` contra `L3.depois = seqRestr[0]`), compara o argmax
de `Q` **sem** `C2` contra o argmax de `Q` **com** `C2`. Isto e `C2` contra **ausencia de** `C2`
— nao e "separado" contra "embutido".

E as duas arquiteturas, para uma regra de admissibilidade **binaria** como `C2`
(`mediana <= 0,50`, sem reponderacao — a propria definicao de "filtro puro" da secao 1.2), sao a
**mesma operacao**: filtrar-e-depois-maximizar e maximizar-sobre-o-dominio-restrito devolvem o
mesmo `W` sempre, em toda grade, com todo dado. A equivalencia da secao 8.1 nao precisava de
medicao nenhuma, e nenhuma medicao poderia te-la negado.

**Esta e a mesma anatomia que a secao 5 da entrega diagnostica um degrau abaixo**, aplicada ao
degrau de cima: um enunciado sobre um objeto invariante, por construcao, a manipulacao que ele
pretende contrastar. A entrega viu a armadilha em `L1` e caiu nela na secao 8.1.

**Menor conserto:** trocar a primeira e a terceira frases do item 1 pelo que `L3` de fato mediu,
que ja esta na segunda: *"nas duas grades congeladas, `C2` nunca mudou o `W` que `Q`
selecionaria"*. Para sustentar a equivalencia entre as duas arquiteturas seria preciso declarar
uma forma **nao-pura** de embutir — uma penalidade continua em `Q` por cobertura, por exemplo — e
medir essa. Essa nao foi medida.

### 2 — `maior` — a explicacao mais barata para `L3 = identica` esta inteira dentro da entrega, em duas metades que nunca sao juntadas

Medido na secao **Explicação rival** abaixo. Em uma linha: a propria entrega **prova** que `C2`
corta sempre uma cauda de `W` **grande** (secao 1.2, propriedade 2: a cobertura e nao-decrescente
em `W`, logo o admissivel e um prefixo) e **mede** que `Q` tem argmax em `W` **pequeno** (`2d` na
primaria, `1d` nos oito pontos, secao 4). Duas monotonias em sentidos opostos sobre o mesmo eixo
explicam `L3 = identica` mais barato que qualquer afirmacao sobre arquitetura — e tornam a
coincidencia quase estrutural, e nao contingente as "duas grades congeladas" a que a secao 8.1 a
atribui.

**Menor conserto:** nomear o mecanismo na secao 8 e recuar o item 1 para *"`L3 = identica` e o que
se espera sempre que o argmax de `Q` cair abaixo do corte de cobertura, e isso vale nas grades
medidas ate hoje"*. Isto **enfraquece** o item 1 e **fortalece** o item 2, que ja diz que o dado
nao decide.

### 3 — `menor` — `prova-contexto.md` declara indisponivel um dado que esta publicado no arquivo que a propria montagem leu e hasheou

`bundle/prova-contexto.md`, "Referencias nao resolvidas", segunda linha:

> "cobertura por instante na grade secundaria de 21 instantes | **nao publicada em fonte
> nenhuma**. Nao prejudica: a grade secundaria nao esta no criterio de morte, e **sem cobertura
> `C2` simplesmente nao se aplica a ela**."

`C2` nao precisa da cobertura **por instante**: precisa da **mediana**, que e o que a definicao de
`RES-T-106` secao 1.4 avalia. E a mediana **esta publicada** para a grade secundaria em
`research/tarefas/T-106/outbox/tabelas/varredura_w.txt` — o mesmo arquivo do qual a montagem
transcreveu "Dados transcritos 2", cujo
`sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12` (5.256 B)
`manifesto-montagem.md` registra e que eu conferi vivo. A secao "Grade secundaria" traz
`0.030 / 0.059 / 0.198 / 0.287 / 0.450 / 0.554 / 0.871`. Logo `C2` **se aplica** a ela, e admite
`0,5; 1; 2; 3; 5`, reprovando `7d` e `10d`.

**Conferi se isso muda a conclusao, e nao muda** — e por isso e `menor` e nao mais. Cruzando com
`Q` da grade secundaria, publicado em `RES-T-107` secao 5
(`2,14 / 2,10 / 7,75 / 3,75 / 1,16 / 1,77 / 2,24`), o argmax e `2d`, que `C2` admite.
`L3 = identica` tambem na terceira grade. A exclusao nao escondeu nada que derrubasse a entrega —
escondeu uma **corroboracao**, e escondeu-a por uma afirmacao de indisponibilidade que era falsa.

**Menor conserto:** corrigir a linha para *"a cobertura POR INSTANTE nao esta publicada; a mediana
esta, em `varredura_w.txt`, e `C2` e computavel na grade secundaria"*. E, ja que a terceira grade
era alcancavel sem medicao nova, reportar `L3` nela como sensibilidade.

### 4 — `menor` — "0 falhas em 28 celulas" e mais fraco do que soa, e o instrumento nao registra que a folga nunca foi usada

`reconciliacao.js`, funcao `groundTruth`:

```
const aOk = arred(e.A, 2) === publicado[w].A || arred(e.A, 1) === arred(publicado[w].A, 1);
```

O segundo ramo aceita concordancia a **uma** casa decimal, isto e, uma discrepancia de ate cerca
de `0,05` em absoluto imprime `sim`. Para `A(10d) = 2,39` isso e ~2%.

**Inerte nesta entrega, e digo isso em vez de inflar o achado:** rodei o instrumento e as 28
celulas batem no **primeiro** ramo, a duas casas. A folga nunca foi exercida. Mas "0 falhas em 28
celulas" e lido como igualdade exata, e nao e o que o codigo afirma.

**Menor conserto:** uma linha — contar quantas celulas passaram pelo ramo de folga e imprimir o
numero junto do total, do mesmo jeito que a secao 1.8 ja imprime os bytes do digest para nao
deixar o revisor adivinhar o recorte.

## Explicação rival

**A explicacao mais barata para `L3 = identica`, e ela nao foi excluida:** `C2` e `Q` sao
monotonos em sentidos opostos sobre o eixo `W`, entao o filtro corta exatamente a cauda que `Q` ja
classifica por ultimo. Nao e preciso invocar arquitetura nenhuma.

As duas metades estao **dentro da entrega** e nunca sao juntadas:

- **metade 1, provada na secao 1.2 (propriedade 2):** `n(W,t)` e nao-decrescente em `W` (janela
  maior e superconjunto) e `passagens(W,t)` nao depende de `W` (medido: `34/34/41/41/52/64/68/71`,
  identico para `2d` e `7d` em `RES-T-072` secao 5). Logo a cobertura e nao-decrescente, a mediana
  tambem, e **o conjunto admissivel e sempre um prefixo dos `W` ordenados por tamanho**. `C2` so
  sabe cortar `W` grande;
- **metade 2, medida na secao 7.2:** `Q` tem argmax em `W` pequeno — `2d` na primaria, `1d` nos
  oito pontos — e `Q(10d)` e posto 3 na primaria e posto **7** nos oito pontos.

Junte as duas e `L3 = identica` deixa de ser observacao sobre estas grades e vira o **esperado**.
Conferi a previsao contra a unica grade que a entrega nao usou — a secundaria de 21 instantes, com
cobertura em `varredura_w.txt` e `Q` em `RES-T-107` secao 5: `C2` admite `0,5; 1; 2; 3; 5`, o
argmax de `Q` e `2d`, admissivel, `L3 = identica`. **Tres de tres.**

Isso nao derruba a entrega — derruba a leitura da secao 8.1, que apresenta a coincidencia como
propriedade das "duas grades congeladas". E corta nos dois sentidos: se a rival estiver certa,
`C2` nunca se exercera sobre a selecao de `Q` enquanto as duas monotonias valerem, o que e
argumento **mais forte** do que a entrega quis dar — e por isso mesmo precisa ser medido e nao
assumido. E o que `T-114`, criada nesta rodada a partir da proposta 3, vai medir.

**Explicacao rival para o veredito `falhou`:** nao ha nenhuma, e nao por falta de tentativa. `L1` e
tautologica, esta declarada como tautologica antes de medir, e a leitura governante foi escolhida
antes de qualquer numero. Nada aqui se salva por explicacao alternativa.

## O que não caiu

Tentei derrubar e nao consegui. Registro como resultado, e nao como endosso:

- **o veredito.** `L1 = identica` recomputada, e a demonstracao da secao 1.2 esta correta: para
  filtro que apenas remove elementos, sob comparador que e ordem total (e `(valor desc, W asc)` e),
  a subsequencia induzida e a reordenacao do subconjunto coincidem sempre. `falhou` e o registro
  certo;
- **o congelamento reproduz, e essa era a divida de `RC-T-107` achado 3.** Rodei
  `node outbox/codigo/reconciliacao.js congelar outbox/resultado.md` e recebi
  `f840b9cff52dad072219100049bfa3d37b928b78493ba62acdd7f2a7945b76ad`, `12655` bytes — identico ao
  declarado na secao 1.8, digito a digito. A receita esta escrita de forma que o revisor nao
  precisa adivinhar o recorte;
- **o instrumento e deterministico.** Reexecutado, `medir` reproduz
  `outbox/tabelas/ordenacoes_c2.txt` **byte a byte** (`diff` vazio);
- **o ground truth e real, ainda que a folga do achado 4 exista.** As 28 celulas de `A` e `Q` batem
  a duas casas contra as colunas publicadas em `RES-T-107` secoes 3.1 e 3.2;
- **as transcricoes conferem contra as fontes vivas.** Os tres `sha256` que `manifesto-montagem.md`
  declara batem com os arquivos de hoje: `ordenacoes.txt` `c57e20cf...` (5.843 B), `estatistica.js`
  `4c9da068...` (10.695 B), `varredura_w.txt` `cd362226...` (5.256 B). E as series `hardcoded` em
  `reconciliacao.js` conferem celula a celula: `PRIMARIA` contra a tabela "primario — top-1 movel"
  de `varredura_w.txt`, e `OITO`, `N_OITO` e `PASSAGENS` contra `RES-T-072` secao 5;
- **a aritmetica de `C2` nos oito pontos.** `cobertura mediana(2d) = 0,382` e `(7d) = 0,847`,
  recomputadas: conferem. O bracket e correto, e a forca do conjunto admissivel a ser um prefixo
  tambem — logo os tres casos-limite sao mesmo tres, e nao ha um quarto;
- **os vetores de `L2`.** `[5,4,1,2,7] -> [4,3,1,2,5]` na primaria, e os tres casos dos oito pontos:
  recomputados dos postos publicados, conferem. O achado 7.3 da entrega (a lacuna alcanca `L2` e so
  `L2`) esta certo;
- **a escolha das duas grades.** Confirmei que `RES-T-107` secao 3 tem **exatamente duas**
  subsecoes de grade (3.1 oito pontos, 3.2 primaria) e que a secundaria e a secao **5**, fora do
  criterio de morte. Nao ha ambiguidade a explorar aqui, e a entrega leu certo;
- **a anomalia 7.1 e verdadeira, e mais forte do que a entrega a declara.** `varredura_w.txt`
  publica `n` por instante de `W = 0,5d` como `6 / 6 / 0 / 0 / 0`, com `n>=1 = 2`. A cobertura
  `0,000` vem mesmo de janela vazia, e a guarda da mesma secao 1.4 reprova o mesmo `W`. Encaminhada
  como `OP-450`;
- **as exclusoes que conferi, alem do achado 3, se sustentam.** `research/projecoes/`: `0` arquivos
  com `media_recente_horas` (a exclusao diz "nove arquivos" e hoje ha onze retrospectivas; a
  contagem envelheceu, o fato nao). `research/migracao/propriedade.md`: `691` linhas, `0`
  ocorrencias das dez entidades — exatamente como declarado. `T-112` e `T-105`: nenhuma toca `C2`
  (`T-112` mede invariancia de `Q` a troca de forma, `T-105` varre estados);
- **pergunta 9 (afirmacao de ausencia sobre fonte externa) nao dispara.** Nao ha fonte externa neste
  bundle; toda afirmacao de ausencia e sobre artefato do repositorio, e as que conferi sao
  verificaveis e verdadeiras — exceto a do achado 3, que e interna e falsa;
- **as proibicoes.** A entrega nao promoveu claim, nao escreveu em `legacy/`, nao integrou a si
  mesma e nao criou tarefa nem oportunidade por fora do canal — as tres propostas estavam em
  `outbox/propostas.md` e foram decididas nesta rodada;
- **a honestidade do pre-registro.** A contaminacao esta declarada na secao 1.7 e no
  `manifesto-montagem.md`, com o que foi visto nomeado. A entrega conta 4 de 4 predicoes e ela
  mesma desconta o placar ("mais fraco do que parece"), o que e o oposto de inflar.

## Oportunidades

Encaminhadas nesta rodada, pelo protocolo:

- **`OP-449`** (`defeito`, `nao-classificada`, `papel_alvo: diretor`) — criterio de morte enunciado
  sobre objeto invariante por construcao a manipulacao testada. Confirmada da proposta 1 do
  executor. Registrei na "Busca de duplicata" dela que os vizinhos mais proximos **nao** foram
  enderecados pela proposta: o grupo de causa-raiz *"formulacao de criterio e instrumento"*
  (20 oportunidades) e, sobretudo, `OP-364`, que e a anatomia espelhada — la a restricao no-op faz o
  ramo **nunca** disparar, aqui faz **sempre**. Aceitei assim mesmo e deixei a informacao para o
  `curador` absorver se julgar que deve;
- **`OP-450`** (`defeito`, `divergencia-nao-comparada`, `papel_alvo: agente-cientifico`) — `C2` da
  nota maxima a janela vazia. Confirmada da proposta 2, e conferida por mim contra `varredura_w.txt`;
- **`T-114`** — criada da proposta 3, `classe: plataforma`, objetivo e criterio de morte integros
  (conferi: `OP-138` e `OP-443` nao morderam). **Nota para quem a executar, e ela nasce desta
  critica:** a terceira grade ja esta medida neste parecer — secundaria, 21 instantes, `C2` admite
  `0,5; 1; 2; 3; 5`, argmax `Q = 2d`, admissivel. `T-114` comeca com tres de tres grades sem efeito,
  e o valor dela esta inteiro em instantes **novos**, como o proprio objetivo dela exige;
- **`OP-451`**, desta critica — a etapa 0 declarou uma referencia como "nao publicada em fonte
  nenhuma" sobre dado que esta no arquivo que ela mesma leu, transcreveu e hasheou (achado 3).

**Nao exigi experimento novo como condicao deste parecer.** A terceira grade eu computei das
tabelas ja publicadas, sem medicao nova; `T-114` e o canal para o resto.
