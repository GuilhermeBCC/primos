---
id: T-093:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-093
ator: agente-1
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-21
atualizado_em: 2026-08-24
---

# T-093 — resultado

## 0. Resposta em uma linha

O refinamento funciona: sobre dados bit-identicos, as duas grades de busca convergem ao
**mesmo** minimizador dentro de `1.7e-9` — e com isso o intervalo `[2.5e-4, 5.3e-4]` de
`T-090` §5.4 e substituido por um numero, **`+4.98989e-4`**, que e quanto a troca B desloca
o `theta` LINEAR a 10⁹, medido duas vezes em grades diferentes com concordancia de `2.1e-9`.

## 1. Hipotese pre-registrada

- **Hipotese:** se a troca A (grade de busca em `alpha`) so re-amostra a mesma funcao
  objetivo, entao um minimizador refinado abaixo do passo da grade devolve o mesmo valor
  partindo das duas grades, porque o minimo da funcao nao depende de onde ela foi avaliada.
- **Predicao:** ao refinar por secao aurea o bracket aberto nos vizinhos do argmin da
  varredura, espera-se `theta_ref(baseline)` e `theta_ref(grade)` iguais dentro da resolucao
  do refinador, e as duas leituras da troca B (`amostras-baseline` e `ambas-grade`)
  colapsando de `+5.00125e-4` e `+2.66756e-4` para um unico valor.
- **Criterio de sucesso:** o refinamento e util se as duas leituras da troca B coincidirem
  dentro da tolerancia do refinador, substituindo o intervalo de `T-090` §5.4 por um numero.
- **Criterio de morte (do bundle, verbatim da proposta 3 de `T-090`):** *morre se os
  minimizadores refinados de `baseline` e de `grade` — que rodam sobre dados bit-identicos e
  diferem apenas na grade — se separarem por mais de `1e-6`, porque entao a grade estaria
  mudando a funcao objetivo e nao apenas a sua amostragem, e o argumento 1 de `T-090` §5.3
  (bit-identidade a montante) estaria errado.* Ver §8 — **nao disparou**.
- **Rigor pretendido:** R2.

`tarefa.md` traz o objetivo e o criterio cortados no meio (*"substituir a busca em grade de
`find_theta` por um refinamento local (secao"* / *"morre se os minimizadores refinados de
`baseline` e de `grade` — que rodam sobre"*). E o efeito de `planejar.js` ao criar tarefa a
partir de proposta, ja visto em `T-090`, e o bundle o declara e transcreve o texto integral.
Trabalhei sobre o texto integral. **Defeito ja registrado; nao abri duplicata.**

## 2. O que foi rodado

Script: `outbox/codigo/refinar-minimizador.sh`, uma invocacao por escala, quatro variantes
por invocacao. Ordem dos passos, herdada de `decompor-separacao.sh` de `T-090` (transcrita em
`bundle/instrucoes.md`; o `.sh` original nao pode ser congelado — `montar-contexto.js` so
resolve fonte com front matter, `OP-174`, ja aberta):

`sha256` do fonte congelado e **aborta se nao conferir** -> aplica
`codigo/find_theta_refinado.patch` -> **grep de verificacao de que o patch pegou** (tres
marcas presentes, e nenhum `printf` de `%.4f` sobrevivente no bloco de `theta`) -> copia por
variante -> `sed` de cada troca -> **grep de verificacao de cada `sed`, nos dois sentidos**
(a nova constante presente **e** a antiga ausente) -> `sed` de `MAX_P` -> compilacao com a
linha do cabecalho do proprio fonte -> execucao, com os tres digests no topo da saida.

Os greps de residuo (a constante antiga tem de ter sumido) sao acrescimo meu sobre a receita
de `T-090`: `sed` que casa parcialmente sai `0` igual a `sed` que casa inteiro, e so a
ausencia da constante antiga distingue os dois.

### 2.1 Digests — o que confere com o que

Fontes congelados (comando: `sha256sum` sobre `bundle/arquivos/`):

| fonte | `sha256` medido | confere com `prova-contexto.md` |
|---|---|---|
| `m2_ec_logdetrend.cpp` | `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` | sim |
| `m2_ec_fast.cpp` | `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e` | sim |
| `zeros_LE_v2.cpp` | `60b0257b9e57799f963a7be8f7201758e99036ef65d60dd7d498e364810e3823` | sim |
| `F-02_curvas_elipticas.md` | `9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7` | sim |

O `tarefa_sha256` de `prova-contexto.md` **nao** bate com o `sha256(tarefa.md)` vivo. E o
defeito conhecido de rito que o bundle declara (`OP-157`, `OP-273`, `OP-328`, todas abertas):
a transicao `montando_contexto -> contexto_pronto` reescreve `atualizado_em` depois do pin.
Os digests das **fontes**, que sao o que garante a integridade do bundle, conferem.
**Nao registrei a 53a ocorrencia.**

Copias efetivamente compiladas a 10⁹ (linha `# copia editada:` do topo de cada
`tabelas/saida_*.txt`):

| variante | troca A | troca B | `sha256` da copia compilada |
|---|---|---|---|
| `baseline` | nao | nao | `f35f49b14b25c9c9be2bdcc5bce055fdf92dd2d73a3fe2ec6f84be9238a0ac6a` |
| `grade` | **sim** | nao | `0987b46fec4b6154fedace1a6aaf55ebd998f1dd4c078d6711f76bd79855a8a3` |
| `amostras` | nao | **sim** | `8eb858e73f1ab1fcfc6b212ca1ad90e950f282304934865303e9618bf53cbde8` |
| `ambas` | **sim** | **sim** | `67b3bef07e8f451464475c9d7ba59c18328175a87e6c12f903a7401be3ed90eb` |

O digest de `baseline` e **identico** ao de `refinado_base.cpp` (o fonte congelado com o
patch e nada mais): prova de que nenhuma edicao de troca vazou para a variante que nao devia
ter nenhuma. Mesmo controle que `T-090` usou.

O patch reproduz o fonte refinado exatamente (comando: `cp` do congelado, `patch`,
`sha256sum` — resultado `f35f49b1...`, igual ao arquivo que compilei).

**Ambiente:** Windows 11 Home 10.0.26200, 12 nucleos (`nproc`), `g++ (MinGW-W64
x86_64-ucrt-posix-seh) 15.2.0`, `g++ -O3 -march=native -std=c++17 -o <bin> <fonte> -lm`.
`MAX_P` e constante de compilacao (`m2_ec_logdetrend.cpp:138`). Oito corridas: quatro
variantes por duas escalas. As quatro de 10⁹ rodaram simultaneamente em nucleos distintos.

## 3. Ground truth — conferido antes de qualquer theta ser lido

Comando: `grep -E 'Total:|amostras em|mu_linear'` sobre `tabelas/saida_*.txt`.

| escala | quantidade | esperado (bundle) | obtido nas 4 variantes | confere |
|---|---|---|---|---|
| 10⁹ | contagem de primos | `50847534` | `50847534` | sim |
| 10⁹ | `S2` | `6433402.87` | `6433402.87` | sim |
| 10⁹ | `mu` | `0.12652340` | `0.12652340` | sim |
| 10⁶ | contagem de primos | `78498` | `78498` | sim |
| 10⁶ | `S2` | `10089.40` | `10089.40` | sim |

`mu` soma sobre todos os primos, nao sobre as amostras (`m2_ec_logdetrend.cpp:229`), e
nenhuma das trocas o moveu — como o bundle previu.

## 4. Controle de regressao contra `T-090` — nada a montante mudou

O refinamento toca `find_theta` e a impressao, e nada antes disso. Se alguma quantidade a
montante tivesse mudado, o numero refinado nao seria comparavel com `T-090`. Nenhuma mudou.

### 4.1 Quantidades a montante, a 10⁹

| variante | amostras | intervalo | `mu` | `Log fit` A | `Log fit` B | `R2` |
|---|---|---|---|---|---|---|
| `baseline` | `1188` | `[503, 987972329]` | `0.12652340` | `166987.7708` | `-1788483.4390` | `0.376120` |
| `grade` | `1188` | `[503, 987972329]` | `0.12652340` | `166987.7708` | `-1788483.4390` | `0.376120` |
| `amostras` | `994` | `[503, 985581811]` | `0.12652340` | `165737.4882` | `-1769211.1781` | `0.375183` |
| `ambas` | `994` | `[503, 985581811]` | `0.12652340` | `165737.4882` | `-1769211.1781` | `0.375183` |

Os oito valores de `Log fit` e `R2` reproduzem `T-090` §5.4 digito a digito, e a
bit-identidade `baseline` = `grade` a montante — o argumento 1 de `T-090` §5.3 — reaparece
inteira nas minhas corridas.

### 4.2 O argmin **da grade** reproduz os quatro pontos de rede de `T-090`

A varredura continua no codigo justamente para permitir esta comparacao. Coluna
`alpha_grade` das linhas `REFINO LINEAR` de `tabelas/saida_*.txt`, mais `0.5`:

| variante | argmin da grade, esta tarefa | ponto de rede de `T-090` §5.2 | confere |
|---|---|---|---|
| `baseline` | `0.893423355839` | `0.893423356` | sim |
| `grade` | `0.893531177059` | `0.893531177` | sim |
| `amostras` | `0.893923480870` | `0.893923481` | sim |
| `ambas` | `0.893797932644` | `0.893797933` | sim |

**O estagio quantizado desta tarefa e `T-090`.** O que vem a seguir e novo.

## 5. O refinamento — o que foi feito, e o que ele mediu

`find_theta` (`m2_ec_logdetrend.cpp:258-279`) era varredura pura. O patch faz tres coisas:

1. **extrai a funcao objetivo.** O corpo do laco (linhas `262-276`) vira `cv_at(alpha, mode)`,
   verbatim. O ramo `vv<4` devolve `1e30`, que reproduz exatamente o `continue` original:
   com `bc` iniciando em `1e30` e comparacao estrita `d<bc`, o ponto nunca e escolhido;
2. **mantem a varredura como bracketing** e acrescenta secao aurea sobre
   `[alpha_{i-1}, alpha_{i+1}]`, 60 iteracoes, `gr=(sqrt(5)-1)/2` — a forma de
   `zeros_LE_v2.cpp:176-190`, codigo do proprio acervo, congelado no bundle;
3. **amplia a impressao** de `%.4f` para `%.10f` nos quatro modos, e acrescenta por modo:
   `alpha` da grade, `alpha` refinado, largura final do bracket, numero de iteracoes e estado
   (`refinado` ou `SATURADO-NAO-REFINADO`).

Sem o item 3 a tarefa inteira viraria ruido de arredondamento: o efeito medido e `~5e-4` e a
tolerancia do criterio e `1e-6`, ambos invisiveis em quatro casas. Esta e a instrucao mais
importante do bundle e foi cumprida; `OP-331` registra o mesmo defeito do lado da publicacao.

### 5.1 Argmin de extremo nao e refinado

Se o argmin da varredura cai no primeiro ou no ultimo ponto, nao existe vizinho para fechar o
bracket, e secao aurea sobre intervalo aberto devolveria numero sem significado. O refinador
detecta e **recusa-se a refinar**, devolvendo o valor da grade marcado `SATURADO-NAO-REFINADO`.
Disparou nas quatro corridas, no modo RAW, nas duas escalas (§10). Nenhum digito foi fabricado
para ele.

### 5.2 O que cada variante mediu, a 10⁹ (modo LINEAR)

| variante | passo da grade | argmin da grade | `theta` refinado | deslocamento | bracket final | iters |
|---|---|---|---|---|---|---|
| `baseline` | `2.500625e-4` | `0.893423355839` | **`0.893412647283`** | `-1.0709e-5` | `1.110e-16` | 60 |
| `grade` | `2.667556e-4` | `0.893531177059` | **`0.893412648962`** | `-1.1853e-4` | `1.110e-16` | 60 |
| `amostras` | `2.500625e-4` | `0.893923480870` | **`0.893911637180`** | `-1.1844e-5` | `1.110e-16` | 60 |
| `ambas` | `2.667556e-4` | `0.893797932644` | **`0.893911636808`** | `+1.1370e-4` | `1.110e-16` | 60 |

Todo deslocamento tem modulo abaixo de meio passo da sua grade (`1.2503e-4` e `1.3338e-4`),
como tem de ser: o minimo verdadeiro esta dentro do bracket que a grade abriu.

`baseline` e `grade` chegam ao mesmo ponto **por lados opostos** (`-1.07e-5` e `-1.19e-4`,
partindo de pontos de rede separados por `1.078e-4`). Isso e o que distingue *"convergiu no
mesmo ponto"* de *"nao mexeu em nada"*.

## 6. Unimodalidade — medida, nao suposta

`RC-T-090` Achado 3 (`menor`) diz que o limite de meio passo de `T-090` supoe unimodalidade
do `CV` que a entrega nao mede, e nomeia esta tarefa como quem a testa. Secao aurea pressupoe
unimodalidade no bracket; se a bacia tivesse estrutura fina, os dois bracos do criterio de
morte poderiam se separar sem que a grade tivesse mudado a funcao objetivo. **Sao duas
leituras diferentes do mesmo criterio, e so olhar a curva as separa.**

`tabelas/curva_cv.txt`: `1201` pontos por variante (argmin da grade `± 3` passos daquela
grade, `200` pontos por passo), `CV` com 16 algarismos, quatro variantes, escala 10⁹.

| variante | pontos | minimos locais | descida estrita ate o minimo | subida estrita depois | amplitude do `CV` na janela |
|---|---|---|---|---|---|
| `baseline` | 1201 | **1** | sim | sim | `3.3944e-5` |
| `grade` | 1201 | **1** | sim | sim | `4.9469e-5` |
| `amostras` | 1201 | **1** | sim | sim | `3.3967e-5` |
| `ambas` | 1201 | **1** | sim | sim | `4.9124e-5` |

Um unico minimo local, e a sequencia e estritamente decrescente ate ele e estritamente
crescente depois, nas quatro. **Na janela medida a bacia e unimodal**, e a leitura
alternativa do criterio de morte esta descartada por medicao, nao por suposicao.

Terceira verificacao independente do refinador: o argmin da propria curva densa (uma terceira
grade, passo `1.25e-6`) cai a `1.8e-7` – `5.9e-7` do valor refinado, sempre dentro de um passo
dessa grade densa.

**Limite do que isso mede:** unimodalidade **na janela de `±3` passos**, nao no dominio
inteiro de `alpha`. Fora dela nada foi medido, e o modo RAW e prova de que o dominio inteiro
nao e unimodal em todos os modos (§10).

## 7. O produto — as duas leituras da troca B, agora continuas

Este e o numero que a tarefa existe para entregar.

| leitura | grade fixada | diferenca | quantizado em `T-090` | **refinado, esta tarefa** |
|---|---|---|---|---|
| 1 | original | `theta_ref(amostras) - theta_ref(baseline)` | `+5.00125e-4` | **`+4.9898990e-4`** |
| 2 | de `m2_ec_fast` | `theta_ref(ambas) - theta_ref(grade)` | `+2.66756e-4` | **`+4.9898785e-4`** |

- **diferenca entre as duas leituras: `2.051e-9`**, contra `2.334e-4` no estado quantizado —
  uma reducao de cinco ordens de grandeza;
- **media: `+4.98988872e-4`**.

`T-090` §5.4 nao conseguiu escolher entre `5.001e-4` e `2.668e-4` e entregou o intervalo
`[2.5e-4, 5.3e-4]`. **O intervalo e substituido por `+4.98989e-4`**, que cai dentro dele.

### 7.1 A aditividade se restaura

`T-090` §5.1 mostrou que a leitura ingenua dos valores impressos dava `1 + 5 = 6 != 4` e
concluiu, corretamente, que o termo de interacao aparente de `-2e-4` era artefato de
quantizacao. Com os numeros refinados:

| quantidade | valor |
|---|---|
| troca A sozinha (dados do `baseline`) | `+1.679e-9` |
| troca B sozinha (grade original) | `+4.989899e-4` |
| soma | `+4.989916e-4` |
| medido com as duas aplicadas (`ambas - baseline`) | `+4.989895e-4` |
| **residuo de nao-aditividade** | **`+2.051e-9`** |

O residuo segue dos dois controles de nulidade de §8:
`residuo = (grade - baseline) + (amostras - ambas)` por identidade. Com os dois nulos na
resolucao do instrumento, nao sobra espaco para termo de interacao acima de `~2e-9`; e nesse
sentido que a explicacao de `T-090` para o `6 != 4` permanece sustentada.

## 8. Criterio de morte — nao disparou

O criterio: *morre se os minimizadores refinados de `baseline` e de `grade` se separarem por
mais de `1e-6`*.

| quantidade | valor |
|---|---|
| `theta_ref(baseline)` | `0.893412647283` |
| `theta_ref(grade)` | `0.893412648962` |
| **separacao** | **`1.679e-9`** |
| limiar | `1e-6` |
| folga | fator `596` |

**Nao disparou.** O controle-espelho — `amostras` contra `ambas`, o outro par que roda sobre
dados bit-identicos — da `3.720e-10`, e tambem passa.

A grade **nao** muda a funcao objetivo: so a amostra. O argumento 1 de `T-090` §5.3 esta
correto, e agora esta medido em vez de inferido de bit-identidade a montante.

**O que este criterio nao mede:** ele nao mede o efeito da troca B. E um controle de nulidade
— o unico ponto desta tarefa em que a resposta se sabia de antemao — e por isso e ele que
valida o instrumento cujo produto e §7. O bundle diz isso explicitamente e eu o repito para
que a leitura nao se perca.

## 9. A barra de erro real e `~2e-9` — e **nao** e a largura do bracket

O bundle manda declarar a largura final do bracket, e ela e `1.110e-16` nas quatro corridas.
**Esse numero nao e a barra de erro, e ler como se fosse erraria por sete ordens de
grandeza.** Secao aurea contrai por `0.618` por iteracao; partindo de dois passos (`5.0e-4`),
60 iteracoes dariam `~1.4e-16`, ou seja, o refinador **bateu no epsilon do `double`** e as
ultimas iteracoes compararam ruido de arredondamento, nao a funcao.

A resolucao real sai da curvatura da bacia. Ajustei
`CV = c*(alpha-alpha_min)^2 + ...` por minimos quadrados numa janela comum de
`±1.250312578145e-4` em `alpha`, centrada na amostra de `tabelas/curva_cv.txt` mais proxima
do minimo refinado. O recorte tem 201 pontos nas variantes de passo `2.500625e-4`
(`baseline`, `amostras`) e 187 nas de passo `2.667556e-4` (`grade`, `ambas`). Tomei o ruido
de arredondamento como `delta ~ eps*CV`, com `eps = 2.220446049250313e-16`.

Comando executado na raiz do repositorio; ele imprime, por variante, a contagem do recorte,
`c`, `delta` e `sqrt(delta/c)` que aparecem na tabela:

    python -c 'import re,pathlib,numpy as np,math; p=pathlib.Path("research/tarefas/T-093/outbox/tabelas/curva_cv.txt"); C={"baseline":.393412647283,"grade":.393412648962,"amostras":.393911637180,"ambas":.393911636808}; D={}; k=None; exec(compile("for l in p.read_text(encoding=\"utf-8\").splitlines():\n m=re.match(r\"^#+ variante: (\\w+)\",l)\n if m: k=m.group(1); D[k]=[]\n m=re.search(r\"CURVA_CV\\s+[+-]?\\d+\\s+(\\S+)\\s+(\\S+)\",l)\n if m and k: D[k].append((float(m.group(1)),float(m.group(2))))","<parse>","exec")); h=1.250312578145e-4; exec(compile("for k,v in D.items():\n q=min(v,key=lambda z:abs(z[0]-C[k]))[0]\n w=[(a,y) for a,y in v if abs(a-q)<=h+1e-15]\n c=np.polyfit([a-C[k] for a,y in w],[y for a,y in w],2)[0]\n delta=np.finfo(float).eps*min(y for a,y in v)\n print(k,len(w),f\"{c:.6e}\",f\"{delta:.3e}\",f\"{math.sqrt(delta/c):.3e}\")","<fit>","exec"))'

| variante | curvatura `c` | `delta` | resolucao esperada `sqrt(delta/c)` |
|---|---|---|---|
| `baseline` | `5.876944e+1` | `1.503e-16` | `1.599e-9` |
| `grade` | `5.876924e+1` | `1.503e-16` | `1.599e-9` |
| `amostras` | `5.863840e+1` | `1.523e-16` | `1.612e-9` |
| `ambas` | `5.863892e+1` | `1.523e-16` | `1.612e-9` |

Contra isso, ha duas separacoes independentes entre pares que **deveriam** dar zero:

| par | separacao medida |
|---|---|
| `baseline` vs `grade` | `1.679e-9` |
| `amostras` vs `ambas` | `3.720e-10` |

A discordancia `2.051e-9` entre as leituras 1 e 2 da troca B e a soma dessas duas separacoes,
nao uma terceira observacao independente. Previsao derivada `1.6e-9`, observado nas duas
separacoes independentes `0.4e-9` a `1.7e-9`. **A resolucao do instrumento e `~2e-9`**, e e
essa a barra que acompanha `+4.98989e-4`. Todo digito que eu publico alem do nono decimal e
ruido.

A curvatura de `baseline` e de `grade` concorda ate o setimo algarismo
(`5.876944e+1` contra `5.876924e+1`) — mais uma medicao da bit-identidade a montante, desta
vez sobre a **forma** da funcao objetivo e nao so sobre o seu argmin.

## 10. RAW — saturado, marcado, nao refinado

`theta` RAW nao para em minimo interior: satura no teto da grade. Escopo de `T-089` e de
`OP-318`/`OP-198`, nao desta tarefa. Registro e sigo:

| variante | `theta` RAW | estado | iteracoes de refinamento |
|---|---|---|---|
| `baseline` | `1.2000` | `SATURADO-NAO-REFINADO` | 0 |
| `grade` | `1.1000` | `SATURADO-NAO-REFINADO` | 0 |
| `amostras` | `1.2000` | `SATURADO-NAO-REFINADO` | 0 |
| `ambas` | `1.1000` | `SATURADO-NAO-REFINADO` | 0 |

Identico a 10⁶. A mudanca de `1.2000` para `1.1000` com a troca A e consequencia mecanica do
teto mudar de `1.2` para `1.1`, ja descrita por `T-090` §7 item 3 — **nao e resultado**, e o
refinador nao fabricou digito para ela.

## 11. LOG e LOGFIT — contexto, nenhuma conclusao

`find_theta` e a mesma lambda para os quatro modos, entao os outros dois tambem foram
refinados. Reporto porque nao se silencia numero; nao concluo nada.

| modo | `baseline` | `grade` | `amostras` | `ambas` |
|---|---|---|---|---|
| LOG | `0.546479865920` | `0.546479867406` | `0.545969478082` | `0.545969478661` |
| LOGFIT | `0.628459195130` | `0.628459195965` | `0.629402109832` | `0.629402109215` |

A mesma estrutura de §8 reaparece nos dois: `baseline`/`grade` concordam em `1.5e-9` e
`8.4e-10`, e `amostras`/`ambas` em `5.8e-10` e `6.2e-10` — todas na resolucao de §9. Isto e,
o resultado de §8 nao e propriedade do modo LINEAR: vale para os tres modos que tem minimo
interior. Nao tiro conclusao dai, e `T-090` §7 item 4 tampouco tirou.

## 12. A 10⁶ — pre-checagem, e a correcao de um numero de `T-090`

Rodada antes de pagar as corridas de 10⁹, com o mesmo binario refinado, mudando so `MAX_P`.

| variante | amostras | intervalo | argmin da grade | `theta` refinado |
|---|---|---|---|---|
| `baseline` | `1130` | `[503, 993683]` | `0.914928732183` | `0.914918165457` |
| `grade` | `1130` | `[503, 993683]` | `0.914871623875` | `0.914918161460` |
| `amostras` | `956` | `[503, 992429]` | `0.915678919730` | `0.915582043206` |
| `ambas` | `956` | `[503, 992429]` | `0.915671890630` | `0.915582044617` |

As contagens de amostras e os intervalos reproduzem `T-090` §4.2. Os argmins de grade de
`baseline` e `grade` reproduzem `0.914928732` e `0.914871624`, os dois pontos exatos que
`RC-T-090` Achado 4 mediu.

**A correcao.** `T-090` §5.5 escreveu que a troca A move o `theta` a 10⁶ em *"exatamente
zero"*; `RC-T-090` derrubou, medindo `-5.71e-5` entre os pontos exatos de rede. As duas
leituras eram limitadas pelo instrumento. Refinado, o efeito da troca A a 10⁶ e
**`-3.997e-9`**: nem `0` exato (que o instrumento nao pode afirmar), nem `-5.71e-5` (que era
distancia entre pontos de rede, nao efeito). Como em §8, e zero dentro da resolucao.

O criterio de morte tambem nao dispara a 10⁶ (`3.997e-9 < 1e-6`), mas **a pre-checagem nao e
a medicao**: o criterio e sobre 10⁹, e e §8 que o responde.

## 13. Anomalias — reportadas antes de interpretadas

1. **A largura do bracket bateu no epsilon do `double` e nao e a barra de erro.** Esperado:
   um bracket que estima a incerteza. Observado: `1.110e-16` nas quatro corridas, sete ordens
   abaixo da concordancia real entre corridas independentes (`~2e-9`). E estranho porque a
   instrucao do bundle diz que *"e ela, e nao a contagem de iteracoes, que da a barra de erro
   do numero que a tarefa entrega"* — e neste regime nao da. O teste que distingue bug de
   fenomeno esta feito em §9: a resolucao derivada da curvatura mais `eps` prediz `1.6e-9`, e
   as duas separacoes independentes medidas caem entre `0.4e-9` e `1.7e-9`; a discordancia
   `2.051e-9` e a soma delas por identidade. **Fenomeno, nao bug:** 60
   iteracoes contraem alem do que a aritmetica `double` resolve. Encaminhado em
   `outbox/propostas.md`.
2. **A separacao total entre `m2_ec_logdetrend` e `m2_ec_fast` a 10⁹ e `4.99e-4`, nao
   `4e-4`.** Esperado, do corpus: `4e-4`. Observado, refinado: `ambas - baseline =
   +4.989895e-4`. Nao e discrepancia de dados — as quantidades a montante reproduzem `T-090`
   exatamente (§4.1) — e sim o mesmo `4e-4` lido sem quantizacao. Isso alcanca `OP-332`, e o
   bundle manda encaminhar por proposta em vez de abrir oportunidade nova. Feito.
3. **As corridas de 10⁹ levaram `3322.6s` a `3339.0s`**, contra `2754.2s` a `2758.0s` medidos
   por `T-090` na mesma maquina e na mesma linha de compilacao — cerca de `1.21x`. Testei se
   era o refinamento: compilei o fonte congelado e o refinado a 10⁶ e cronometrei tres pares
   alternados (`1.6s`/`1.6s`, `1.6s`/`1.6s`, `1.6s`/`1.7s`). **O custo marginal do
   refinamento e no maximo `0.1s`**, e como `find_theta` custa em funcao do numero de
   amostras (`1188`) e nao de `MAX_P`, esse mesmo custo absoluto vale a 10⁹. A diferenca de
   `568s` nao e o refinamento. Nao a atribuo: minhas quatro corridas dividiram a maquina com
   a sessao interativa que as lancou, e `T-090` rodou cinco simultaneas contra as minhas
   quatro, entao a comparacao nao e controlada em nenhum dos dois sentidos. **Corretude nao
   esta em questao** — os controles de §3 e §4 passam todos. Encaminhado como proposta.
4. **A curvatura da bacia dobra de 10⁶ para 10⁹** (`2.76e+1` para `5.88e+1`, comando: ajuste
   de §9 aplicado as duas escalas). Consequencia: o mesmo ruido de `double` compra o dobro de
   resolucao em `alpha` a 10⁹. Reporto porque e regularidade nao pedida; com dois pontos nao
   afirmo tendencia.

## 14. Gate de tautologia — sem objeto, e por que

`OP-286` registra tres entregas seguidas que subiram a R2+ sem rodar o gate de tautologia
(`revisor-critico.md` §3) nem citar que ja fora rodado. Declaro explicitamente para nao
repetir a omissao: o gate e obrigatorio antes de **formula fechada que pretenda descrever
quantidade aritmetica** subir a R2+. **Esta entrega nao propoe formula fechada nenhuma.** Ela
mede onde fica o minimo de uma funcao objetivo fixa, sobre um programa congelado, em quatro
configuracoes. Nao ha expressao em `p` para avaliar em `p` nao-primo, negativo ou zero. O
gate nao tem objeto aqui — mesma leitura que `T-090` §8 fez e que `RC-T-090` nao contestou.

Pelo mesmo motivo o bundle dispensou modelo nulo. Os dois controles que ocupam esse lugar
foram cumpridos: ground truth antes de interpretar (§3) e o controle de efeito nulo, que e o
proprio criterio de morte (§8).

## 15. Limitacoes e o que ficou fora

- **Nenhuma conclusao sobre o valor de `theta_EC`.** `R-09` (`RETRACTIONS.md`, 17/mai/2026)
  retratou *"Σa_p/√p e soma correta para M₂ EC"*, e todo `theta` desta entrega e calculado
  sobre essa soma. **Dez casas decimais sobre uma soma retratada continuam sendo uma soma
  retratada:** mais digitos nao promovem nada. Nada aqui conclui que a soma e a certa, que
  `theta_lin` perto de `0.89` mede GRH, ou que `0.503` esta ao alcance.
- **`C-013` continua retratado.** `F-02_curvas_elipticas.md:30` retrata a interpretacao
  (*"θ_EC = 0.894 mede GRH"*). Esta tarefa mede deslocamento de minimizador entre duas
  configuracoes — pergunta que sobrevive a retratacao e nao a reabre.
- **O numero de §7 e o deslocamento causado pela troca B, nao um `theta` novo.** Ele nao
  torna nenhum `theta_EC` do corpus mais confiavel; torna comparavel duas leituras que antes
  nao eram.
- **Unimodalidade medida so na janela de `±3` passos** (§6), nao no dominio inteiro.
- **Duas escalas, nao um varrimento.** O deslocamento da troca B foi medido a 10⁶
  (`+6.638805e-4`) e a 10⁹ (`+4.989889e-4`). **Dois pontos nao decidem se a dependencia de
  escala decai**, e o bundle proibe concluir sobre isso; ver `outbox/propostas.md`.
- **Uma maquina, uma linha de compilacao, um compilador.** O piso de resolucao de §9 e do
  `double` do `x86_64` com `-O3 -march=native`; outra plataforma pode ter outro.
- **`theta` RAW e escopo de `T-089`** (§10); **LOG e LOGFIT sao contexto** (§11).
- **Nao promovi claim** e nao escrevi fora da `outbox/`. Nao toquei em `legacy/`.

## 16. Anexos e a que cada numero se prende

| arquivo | o que e | como confere |
|---|---|---|
| `codigo/find_theta_refinado.patch` | diff unificado contra o fonte congelado | `cp` + `patch` + `sha256sum` devolve `f35f49b1...` |
| `codigo/refinar-minimizador.sh` | script das oito corridas | executavel; aborta se o digest do fonte nao conferir |
| `tabelas/saida_baseline.txt` | saida bruta de 10⁹, sem troca | topo traz os tres digests |
| `tabelas/saida_grade.txt` | saida bruta de 10⁹, troca A | idem |
| `tabelas/saida_amostras.txt` | saida bruta de 10⁹, troca B | idem |
| `tabelas/saida_ambas.txt` | saida bruta de 10⁹, trocas A e B | idem |
| `tabelas/curva_cv.txt` | `4804` pontos de `CV(alpha)`, `1201` por variante | extraidos das quatro saidas por `grep -F CURVA_CV` |

Toda linha `REFINO` e `CURVA_CV` foi impressa pelo binario; nenhuma foi escrita a mao. As
corridas de 10⁶ da §12 estao citadas dos seus proprios `stdout` e **nao** foram anexadas —
a `outbox` autoriza quatro arquivos de saida e eu os usei para a medicao de 10⁹, que e a que
o criterio de morte julga. Quem quiser reproduzir a §12 roda o mesmo script com `1e6` no
lugar de `1e9`, e custa cerca de 22 segundos.
