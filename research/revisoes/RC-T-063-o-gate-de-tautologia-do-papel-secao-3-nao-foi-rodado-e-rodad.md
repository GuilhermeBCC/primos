---
id: RC-T-063
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-063
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# RC-T-063 — o gate de tautologia do papel secao 3 nao foi rodado, e rodado ele mostra que a identidade medida sobrevive em base composta: os 6,9e9 pares exercitam combinatoria de digitos sem conteudo aritmetico, e a ponte de Kummer fica nos 5.673 coeficientes do portao 1

## Contrato e execução

**O que a entrega promete.** `RES-T-063` declara estado `passou`, rigor **R3**, e criterio de
morte **nao acionado nos dois bracos**: zero divergencias em 33 pontos `(p,m)` comparados em
racionais exatos, e faixa suficiente para separar `O(p^-m)` de quatro familias rivais.

**O que o artefato de fato mede.** Recontei por conta propria, sem usar o script da entrega,
com contador de carries e forma fechada escritos do zero:

| `(p,m)` | `T` recontado | forma fechada Rota 20 | `mu` | erro | `epsilon` | diferenca |
|---|---:|---:|---|---|---|:--:|
| 2, 9 | 394 752 | 394 752 | `514/171` | `1/171` | `1/171` | **0** |
| 3, 6 | 532 899 | 532 899 | `731/365` | `1/365` | `1/365` | **0** |
| 5, 5 | 8 550 000 | 8 550 000 | `912/521` | `1/2084` | `1/2084` | **0** |

Os tres pontos que recontei batem **caractere a caractere** com a tabela da secao 5. A
identidade central da secao 6 — `erro_observado - epsilon = (T_contado - T_Rota20)/N` —
tambem se confirma no meu codigo para `(p,m)` em `{2,3,5} x {1,4,9}` e para desvios `delta`
em `{0,1,7}`. A sensibilidade declarada na secao 5.1 confere: `1/N = 4,657e-10` em
`p=2, m=16`, contra os `4,66e-10` publicados. **Nao encontrei um unico numero errado nesta
entrega.**

**A lacuna.** Ela nao esta nos numeros — esta no que os numeros testam. O papel secao 3 torna
**obrigatorio**, antes de qualquer forma fechada que pretenda descrever quantidade aritmetica
subir a R2+, avaliar a formula fora do dominio primo e verificar que ela **falha** ali. A
entrega declara R3 e **nao rodou esse gate**: `grep -i -E "tautolog|nao.primo|composto"` sobre
`RES-T-063` retorna so a citacao de `RC-T-060` na linha 218. A secao 5.2 roda modelos nulos,
que sao outra coisa — comparam familias de decaimento entre si, nao testam o dominio.

## Achados

### Achado 1 — `maior` — o gate de tautologia nao foi rodado, e rodado ele separa a entrega em duas metades de peso muito diferente

**Medicao antes do diagnostico.** Rodei o gate que o papel secao 3 exige. A forma fechada da
Rota 20 (bundle linha 4275) e

```
T_p(p^m) = (p^m/4) * ( (m-1)(p^m+1) - 2(p^m-p)/(p-1) )
```

Avaliei-a literalmente em base `b` composta, contra **duas** definicoes do lado medido: `T`
por **contagem de carries** na base `b` (o que a entrega mede) e `T` por **soma de
`v_b(C(n,k))`** (o objeto aritmetico que a Rota 20, linha 4275 do bundle, afirma igualar).

Codigo integral, escrito do zero e sem importar nada da entrega (`python gate.py`):

```python
from fractions import Fraction as F
from math import comb

def carries(x, y, b):
    c = 0; carry = 0
    while x or y or carry:
        d = x % b + y % b + carry
        carry = 1 if d >= b else 0
        c += carry
        x //= b; y //= b
    return c

def T_contado(b, m):                      # o que a entrega mede: carries na base b
    N = b ** m
    return sum(carries(k, n - k, b) for n in range(N) for k in range(n + 1))

def T_valuacao(b, m):                     # o objeto aritmetico: soma de v_b(C(n,k))
    N = b ** m; tot = 0
    for n in range(N):
        for k in range(n + 1):
            c = comb(n, k); e = 0
            while c % b == 0:
                c //= b; e += 1
            tot += e
    return tot

def T_fechada(b, m):                      # a forma fechada da Rota 20, avaliada em b
    return F(b ** m, 4) * (F(m - 1) * (b ** m + 1) - F(2 * (b ** m - b), b - 1))

for b in [2, 3, 4, 5, 6, 7, 8, 9, 10, 12]:
    for m in ([1, 2, 3] if b <= 6 else [1, 2]):
        tc, tv, tf = T_contado(b, m), T_valuacao(b, m), T_fechada(b, m)
        print(b, m, tc, tf, tc == tf, "|", tv, tv == tf)
```

Saida verbatim, **integral**:

```
 base  primo  m      T contado      T fechada  bate? |   T valuacao  bate?
    2   True  1              0              0   True |            0   True
    2   True  2              1              1   True |            1   True
    2   True  3             12             12   True |           12   True
    3   True  1              0              0   True |            0   True
    3   True  2              9              9   True |            9   True
    3   True  3            216            216   True |          216   True
    4  False  1              0              0   True |            0   True
    4  False  2             36             36   True |           28  False
    4  False  3           1440           1440   True |         1216  False
    5   True  1              0              0   True |            0   True
    5   True  2            100            100   True |          100   True
    5   True  3           6000           6000   True |         6000   True
    6  False  1              0              0   True |            1  False
    6  False  2            225            225   True |          329  False
    6  False  3          18900          18900   True |        26147  False
    7   True  1              0              0   True |            0   True
    7   True  2            441            441   True |          441   True
    8  False  1              0              0   True |            0   True
    8  False  2            784            784   True |          568  False
    9  False  1              0              0   True |            0   True
    9  False  2           1296           1296   True |         1053  False
   10  False  1              0              0   True |            4  False
   10  False  2           2025           2025   True |         2690  False
   12  False  1              0              0   True |            7  False
   12  False  2           4356           4356   True |         6350  False
```

Duas leituras do `m=1` que registro para nao serem lidas como ruido: em base **prima** o
`m=1` e nulo nos dois lados (nao ha carry possivel numa unica posicao digital), enquanto em
`b=6`, `b=10` e `b=12` a coluna aritmetica ja e **nao nula** em `m=1` (`1`, `4` e `7`) — porque
`C(n,k)` pode ser divisivel por um `b` composto sem que a adicao gere carry algum. A separacao
entre as duas colunas aparece, portanto, no menor caso nao trivial que existe.

**O que isso mede.** A coluna que a entrega exercitou — `T contado` contra `T fechada` — da
`True` em **toda** base testada, prima ou composta (4, 6, 8, 9, 10, 12). A coluna aritmetica —
`T valuacao` contra `T fechada` — da `True` em toda base prima e, em base composta, **depende
do caso**: falha (`False`) em toda base composta com dois primos distintos (6, 10, 12) e em
toda base composta com `m >= 2` (4, 6, 8, 9, 10, 12); em base **potencia de primo** com `m=1`
(4, 8, 9) a concordancia e `True`, mas degenerada — para `b=q^e`, o maximo de `v_q(C(n,k))`
sobre `n<q^e` vale exatamente `e-1`, nunca `e`, entao `floor(v_q/e)=0` identicamente e as duas
colunas sao `0=0` sem conteudo aritmetico, nao confirmacao da formula. **Correcao de
2026-08-31 (`OP-180`), medida por codigo independente em `RES-T-065` secao 7.3 e reproduzida
nesta revisao em quatro potencias novas (`64=2^6`, `81=3^4`, `125=5^3`, `128=2^7`):** a frase
original ("da False em toda base composta") era falseada pela propria tabela acima, em 3 das
10 bases rodadas (`b=4,8,9` com `m=1`).

**O diagnostico, e ele e o motivo da severidade.** A prova da Rota 20 nas linhas 4283 a 4318 do
bundle conta pares `(x,y)` que geram carry no nivel `L` e soma uma serie geometrica. **A
primalidade nao entra em passo nenhum dessa prova.** Ela entra uma unica vez em toda a cadeia:
no Teorema de Kummer, que converte carries em `v_p(C(n,k))`. Logo a identidade que os
**6 942 735 016 pares** enumerados verificaram e combinatoria de digitos que vale em qualquer
base, e estava garantida antes de qualquer execucao — enquanto **todo** o conteudo aritmetico
da entrega esta na ponte de Kummer, que aparece so no portao 1: `5 673 coeficientes, n <= 60`.

Sao seis ordens de grandeza entre o numero que a entrega publica como escala (`6,9e9`) e o
numero que sustenta a parte com conteudo aritmetico (`5,7e3`).

**Por que `maior` e nao `bloqueante`.** Porque o gate, na leitura que importa para o teorema,
**passa**: a coluna `T valuacao` falha em toda base composta com dois primos distintos e em
toda base composta com `m >= 2` (correcao de `OP-180`: nao "em toda base composta" sem
qualificacao — em base potencia de primo com `m=1` a concordancia e degenerada, nao falha), o
que basta para que a Rota 20 como enunciado aritmetico tenha conteudo e nao seja identidade
vazia. O papel secao 3 rebaixaria a R0 uma formula que continuasse valendo fora do dominio — e
a formula, no seu enunciado aritmetico, nao continua nos casos nao-degenerados. Nenhuma
conclusao da entrega e falsa. O que nao se sustenta e a **atribuicao de peso**: o R3 e
justificado por escala (secao 0: "codigo rodado", "dois metodos independentes",
33 pontos), e a escala esta quase toda do lado que nao tem conteudo aritmetico. Isso e
exatamente "sobrevive, mas com escopo menor que o declarado".

**Por que nao `menor`.** Porque nao e detalhe de redacao: o numero `6,9e9` e a evidencia
central do documento e a base declarada do rigor, e ele mede a metade sem conteudo aritmetico.
Quem ler a secao 0 sem o gate vai atribuir ao resultado aritmetico uma escala que ele nao tem.

**Menor conserto.** Uma secao curta em `RES-T-063` — nao um experimento novo, porque a medicao
ja esta acima e e regeneravel pelo bloco de codigo reproduzido neste parecer — declarando que
(i) a identidade `T contado = forma fechada` vale tambem em base composta e portanto e
combinatoria de digitos, (ii) o conteudo aritmetico da cadeia esta no portao 1 e na sua faixa
`n <= 60`, e (iii) o R3 e sobre a extensao da faixa verificada, nao sobre a escala como
evidencia aritmetica. **Nenhum numero da entrega precisa mudar.**

## Explicação rival

A explicacao mais barata que produziria "diferenca exata `0` em 33 de 33 pontos" e: *a
igualdade e uma identidade de combinatoria de digitos, verdadeira por construcao em qualquer
base, e portanto o zero estava garantido antes de a maquina ligar.*

**Ela existe, e nao foi excluida pela entrega** — mas tambem nao foi ignorada por ela, e essa
distincao decide a severidade. A secao 6 chega a **um passo** desta rival: mede que
`erro_observado == epsilon` se e somente se `T_contado == T_Rota20`, conclui que o testado e a
Rota 20 e nao a Rota 21, e diz que `epsilon` "nao adquire lastro independente". O passo que
falta e perguntar se a propria Rota 20, do jeito que foi exercitada, tem lastro aritmetico — e
a resposta medida acima e que a forma exercitada nao tem.

**O que exclui a rival de derrubar tudo:** o portao 1. Ele fatora `C(n,k)` de fato via
`math.comb` e divisao sucessiva, e compara com os carries contados — 5 673 coeficientes, 0
divergencias. A rival "e so combinatoria de digitos" nao explica o portao 1, porque ali o lado
direito e uma fatoracao de inteiro, nao um digito. Por isso o achado e de escopo e nao de
validade.

## O que não caiu

Obrigatorio, e aqui e bastante:

- **os numeros, todos.** Recontei `T` em `(2,9)`, `(3,6)` e `(5,5)` com codigo proprio e bati
  exatamente, incluindo `mu`, `erro` e `epsilon` em racionais exatos;
- **a identidade da secao 6**, confirmada no meu codigo em 9 pares `(p,m)` e 3 valores de
  desvio;
- **a independencia do lado medido.** Confirmei por leitura que `contagem-carries.py` nao
  importa nem reimplementa a forma fechada no lado medido: as rotinas sao `carries_scalar`,
  `row_sum_scalar`, `row_sums_enumerated` e `row_sums_legendre`, e a forma fechada vive so em
  `termo_linear` / `epsilon_rota21`, do lado esperado. **Nao ha circularidade de
  implementacao** — a circularidade que o achado 1 aponta e matematica, nao de codigo;
- **a honestidade do documento.** A secao 5.1 declara espontaneamente que o zero em float e
  degenerado e "consequencia do zero exato, nao confirmacao dele"; a secao 5.2 declara que o
  poder do nulo nao e independente do primeiro resultado; a secao 3 declara que `p=5` ficou um
  degrau **abaixo** da faixa que o script `17` publica; a secao 9 lista nove coisas nao
  medidas, entre elas `p` fora de `{2,3,5}`. **Nada foi silenciado, e a secao 6 se autolimita
  sem que ninguem a obrigasse.** Isto e o oposto do defeito que `OP-160` mede no artefato
  original;
- **o teste de linguagem** (papel secao 5): `grep -i -E "trivial|obvio|claramente|consequencia
  direta|basta ver|evidentemente"` sobre `RES-T-063` retorna **vazio**;
- **o criterio de morte nao foi reinterpretado.** A secao 1 o reproduz e declara que nao foi
  mexido depois do resultado; comparei com o `criterio_de_morte` do `tarefa.md` e do evento
  `000001`, e e o mesmo texto;
- **a integridade do bundle**: 45 fontes, 45 digests conferem, declarado na secao 2 e
  consistente com o evento `000006`.

**Nao encontrei contraexemplo, nem artefato de implementacao, nem metrica desalinhada, nem
conclusao mais forte que a evidencia** — salvo a atribuicao de escala do achado 1. As oito
perguntas do papel secao 2 foram todas passadas; a que mordeu foi a 7 (explicacao mais
simples), e ela mordeu o escopo, nao o resultado.

## Oportunidades

- **`OP-171`** (`defeito`, `divergencia-nao-comparada`, `papel_alvo: revisor-critico`) — criada
  nesta rodada ao confirmar as propostas da entrega. **Reproduzi a medicao antes de admiti-la**:
  lendo o CSV congelado do bundle contra `epsilon` em racionais exatos obtive `27 de 33` linhas
  com desvio nao nulo, maior absoluto `2,2210e-16`, maior relativo `5,6074e-11` em `p=5, m=8` —
  identico ao que a secao 7.1 publica. Registro aqui que ela **corrige em parte `OP-162`**, que
  ao separar as Rotas afirma que "a Rota 21 tambem qualifica, na linha 66" e a trata como caso
  sadio;
- **`OP-172`** (`pesquisa`, `papel_alvo: planejador`) — criada nesta rodada, tambem por proposta
  do executor: o poder discriminante do teste vive no `m` pequeno e cai como `p^-m`, enquanto o
  orcamento e feito pelo teto de `m`;
- **`T-065`** — tarefa criada nesta rodada da proposta 1 do executor: estender a verificacao a
  `p` em `{7, 11, 13}`. Registro como **observacao** e nao como achado, pelo papel secao 10
  (exigir experimento novo vira oportunidade, nunca bloqueio): o gate do achado 1 sugere que a
  extensao mais informativa para essa tarefa nao e so subir de primo, mas incluir **base
  composta como controle negativo** — e a unica configuracao em que a coluna aritmetica pode
  falhar. Fica como sugestao para quem for montar `T-065`, sem forca de condicao.

## Menor conserto

Acrescentar a `RES-T-063` a secao curta descrita no achado 1: declarar que a identidade medida
sobrevive em base composta e portanto e combinatoria de digitos; nomear o portao 1 e sua faixa
`n <= 60` como o unico lugar onde a primalidade e carregada; e reescrever a justificativa do R3
da secao 0 para que a escala de `6,9e9` seja apresentada como extensao de faixa verificada, e
nao como peso de evidencia aritmetica.

**Este parecer e `maior`, portanto nao impede integracao** — exige reescrita de escopo. Nenhum
numero muda, nenhum experimento novo e condicao, e o codigo do gate esta reproduzido acima para
quem quiser regenera-lo.
