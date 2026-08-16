---
id: T-043-resultado
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-16T19:48:00.000Z
atualizado_em: 2026-08-16T19:48:00.000Z
tarefa_id: T-043
papel: agente-cientifico
ator: agente-3
bundle_id: bundle:ae4f7719-aaf8-4627-8382-e76cd6f34335
alvo: research/evidencias/externas/MED-C108-razao-ate-1e6.md
alvo_entidade: C-108
tipo_enunciado: resultado_negativo
estado_epistemico: apoiado
estado_execucao: passou
rigor: R2
originalidade: reconstrucao_independente
modo_sustentacao: evidencia_computacional
desenho_estudo: verificacao_exaustiva
fase_estudo: confirmatorio
---

# T-043 — revisão adversarial de `MED-C108`: as três frentes, e o que cada uma mediu

**Veredito em uma linha.** As três frentes foram percorridas e **duas produziram divergência
verificável** contra as fontes congeladas: o off-by-one de fronteira que `T-033` §3.4 achou no
documento legado **está dentro do programa de `MED-C108`** — atinge as duas linhas
intermediárias capazes de detectá-lo (`X = 20000` e `X = 100000`) e nenhuma outra —, e a célula
da linha 110 do `REGISTRY` **atribui a um arquivo de 4 escalas** a medição de 9 escalas que ele
não contém. A frente 2 deu **limpo**: a troca de método preserva o objeto medido, verificada
contra o `legendre()` congelado em 2 260 primos, com 0 divergências.

**E o que isso não faz:** não derruba nada. Reconstruí as 9 escalas e as três conclusões de
`MED-C108` sobrevivem intactas — o `1.0818` em `10⁶`, o pico em `5·10⁴`, e a
não-monotonicidade (que fica marginalmente mais forte). O defeito são **duas células na quarta
casa** e um programa com fronteira errada, não o veredito.

O critério de morte desta rodada (§9 das instruções) exigia que **nenhuma** das três frentes
produzisse divergência. Duas produziram. A tarefa **não** morre pelo critério.

**O que eu não faço, e é explícito:** não promovo, não retrato e não classifico `C-108`. O
claim está marcado confirmado e permanece; o que revisei é a evidência que o sustenta. Toda
divergência numérica minha contra `MED-C108` é divergência entre **duas implementações**, e
não há terceiro árbitro no bundle — o programa que produziu as 9 escalas de `MED-C108` não
existe no repositório (`OP-109`, já registrada, não repetida aqui).

---

## 0. Aceite (papel §1)

Conferi os **9 digests** das fontes que uso, contra `bundle/prova-contexto.md`. Os 9 batem:

| fonte | sha256 (prova de contexto) | medido | bytes |
|---|---|:--:|---:|
| `MED-C108-razao-ate-1e6.md` | `354f2cfd…0f4fc7` | ✅ | 4 358 |
| `MED-C108-razao-ate-1e6.log.md` | `47d4c195…2372a9` | ✅ | 1 254 |
| `OP-031-…md` | `03882fc5…e91672` | ✅ | 4 106 |
| `verify_r09_wall_resultado.md` | `62a1e2b2…f34549` | ✅ | 3 366 |
| `verify_r09_wall_shuffle.js` | `d98832fd…12b9c5` | ✅ | 3 326 |
| `T-033-revisao-critica.md` | `3ab7a20c…f692a5` | ✅ | 18 062 |
| `T-033/outbox/resultado.md` | `bd8c7c80…80f966` | ✅ | 35 537 |
| `obsidian/brain/REGISTRY.md` | `c995471b…9325cb` | ✅ | 31 434 |
| `RETRACTIONS.md` | `662e222b…da902d` | ✅ | 2 593 |

Objetivo único, critério de morte pré-registrado, outbox declarada (`resultado.md`,
`propostas.md`), nenhum conflito bloqueante aberto. **Aceito.**

## 0.1 Hipótese, pré-registrada antes de rodar qualquer coisa (papel §2)

- **Hipótese:** se `MED-C108` reproduziu as sete escalas publicadas com uma reimplementação
  independente, então cada célula da sua tabela de fidelidade tem de ser recomputável de um
  corte de primos **consistente**, porque o objeto medido (`E(X) = Σ_{p≤X} a_p²/p`) é uma
  soma determinística cujo único parâmetro livre é o corte.
- **Predição:** ao recomputar `E(X)` com corte em `p ≤ X` e, separadamente, com corte no
  primeiro primo **acima** de `X`, as células publicadas casam com **uma** das duas colunas,
  de forma uniforme nas sete linhas.
- **Critério de sucesso:** apoiada se as sete linhas casarem com a mesma coluna.
- **Critério de morte (o da tarefa, §9 das instruções):** a revisão falha se as três frentes
  forem percorridas e **nenhuma** produzir divergência verificável.
- **Rigor pretendido:** R2 — reconstrução independente com ground truth e controles, contra
  fontes congeladas, sem terceiro árbitro para arbitrar implementações.

## 0.2 Ground truth primeiro (papel §3), no output do próprio programa

```
pi(10^6) = 78498 (esperado 78498) OK
pi(10^7) = 664579 (esperado 664579) OK
```

Controles no mesmo output, antes de qualquer interpretação:

```
controle metodo A x metodo B: 2260 primos <= 20011, divergencias: 0
primos de boa reducao <= 20011: 2260; violacoes de Hasse: 0
sanity CM (inertes com a_p=0): 1136/1136
invariancia a ordem: direta=2201.313362 invertida=2201.313362 dif=4.547e-13
```

O `1136/1136` é exatamente o número que `verify_r09_wall_resultado.md:31` declara —
*"inertes a_p=0 em 1136/1136"* — e o que `T-033` §3.3 mediu. O bound de Hasse
(`|a_p| ≤ 2√p`) não teve violação em 2 260 primos.

**Anomalia reportada antes de interpretar (papel §7), e é minha, não do alvo.** O controle
A×B **falhou na primeira execução**, com 1 divergência, em `p = 5`. Causa: no meu método B
(diferenças finitas) eu reduzia `c + 7` e `d2 + 6` com uma única subtração condicional, o que
é insuficiente quando `p` é menor que a constante somada. Corrigido com `%` explícito nas duas
linhas, e o controle passou a 0 divergências. Registro porque o controle existe exatamente
para isso, e porque um resultado que só aparece depois de consertar o instrumento tem de
dizer que consertou o instrumento.

## 0.3 As duas oportunidades que a rota entregou nesta ordem, e onde cada uma caiu

O despertar roteou duas. Li as duas, e digo onde pousaram — a que não pousa também tem de ser
dita.

**`OP-118` — *"nulo entra como controle sem que ninguém meça o poder dele contra os candidatos
que deveria testar"*** (`papel_alvo` declarado: este papel). **Pousou, e mudou o desenho da
frente 1.** A §8 das instruções declara que modelo nulo não se aplica aqui, e concordo — `E(X)`
é soma determinística, sem semente. Mas o achado de `OP-118` é mais geral que modelo nulo: é
sobre **controle cujo poder ninguém mede**. A tabela de fidelidade de `MED-C108` é exatamente
isso — um controle, publicado como se atestasse a reimplementação. Em vez de aceitá-la ou
recusá-la, medi o **poder** dela: das 9 escalas, **6 não conseguem distinguir** os dois cortes
possíveis, porque o primo-fronteira é inerte e contribui zero (§1.5). Um controle com três
linhas informativas em nove foi o que deixou o off-by-one passar. Sem `OP-118` eu teria
comparado números e parado.

**`OP-113` — *"fonte legada viva muda entre plan e build e derruba a montagem inteira com
HASH_MISMATCH"*** (chegou por citar artefato desta ordem). **Não pousou, e é resultado
negativo útil:** o modo de falha que ela descreve **não ocorreu aqui**. Conferi os 9 digests
antes de tocar em dado (§0) e os 9 batem, incluindo os 4 arquivos de `obsidian/` — que são
justamente as *fontes legadas vivas* de que `OP-113` fala, e que aqui incluem o `REGISTRY.md`,
reescrito pelo dono em 15/ago, um dia antes desta rodada. A montagem de `T-043` congelou depois
dessa reescrita e o congelamento se manteve. Registro para que a contagem de ocorrências de
`OP-113` não fique só com os casos em que ela dispara.

---

## 1. Frente 1 — fidelidade declarada

### 1.1 O que `MED-C108` afirma

`research/evidencias/externas/MED-C108-razao-ate-1e6.md:31-33`, verbatim:

> A fidelidade **não foi assumida**. A reimplementação reproduz primeiro os quatro valores
> publicados em `verify_r09_wall_resultado.md`, e depois as três escalas que o parecer de
> `T-033` acrescentou

### 1.2 A medição — o item (b) da §6 das instruções, medido e decidido

A montagem pediu (critério de aceitação 3) que eu **medisse** qual `E(20000)` a tabela de
fidelidade está comparando, e se o off-by-one de `p = 20011` que `T-033` §3.4 identificou está
dentro ou fora dele. Está **dentro**, e decidir isso não precisou do programa de `MED-C108`:
as seis células da linha bastam, porque cada uma é recomputável dos dois cortes possíveis.

Medido por mim (programa completo no apêndice):

| corte | primos de boa redução | `E(20000)` | `E/(X/lnX)` | `E/π(X)` | `|E/π − 1|` |
|---|---:|---:|:--:|:--:|:--:|
| `p ≤ 20000` | 2 259 | **2200.6865** | 1.0897 | 0.9729 | 0.0271 |
| `p ≤ 20011` | 2 260 | **2201.3134** | 1.0900 | 0.9732 | 0.0268 |

`MED-C108:54` publica, verbatim:

    | 20 000 | 2 201.3 | 2 262 | 2 019 | 1.0900 | 0.9732 | 0.0268 |

**As seis células da linha casam com o corte `p ≤ 20011`, e nenhuma com `p ≤ 20000`.** Não é
só o `E` transcrito: `1.0900`, `0.9732` e `0.0268` são funções de `E` e batem com `2201.31`,
não com `2200.69`. A linha inteira é o valor de 2 260 primos.

**E o corte é misto.** A mesma linha traz `π(X) = 2262`, que é `π(20000)` — primos **≤ 20000**.
Então `E` soma 2 260 termos (corte em 20011) e é dividido por uma contagem de 2 262 primos
(corte em 20000). As duas quantidades da razão `E/π` dessa linha estão tomadas em fronteiras
diferentes.

Sozinha, esta linha não distingue duas hipóteses: **(H1)** o programa de `MED-C108` repete o
off-by-one, ou **(H2)** a linha foi transcrita do valor publicado e as outras cinco colunas
foram derivadas dela. As duas produzem exatamente esta tabela, e o programa não está no
repositório (`OP-109`). **A linha `X = 100000` decide entre elas** — §1.5.

### 1.3 Por que a tabela de fidelidade não podia pegar isso — medido, não argumentado

Medi o que aconteceria se a reimplementação incluísse **sistematicamente** o primeiro primo
acima do corte, nas quatro linhas herdadas do documento legado:

| `X` | primeiro primo acima | `a_p` | `E(≤ X)` | `E(≤ X + 1 primo)` | diferença |
|---:|---:|---:|---:|---:|:--:|
| 2 000 | 2 003 | **0** | 285.2810 | 285.2810 | **0** |
| 5 000 | 5 003 | **0** | 639.7159 | 639.7159 | **0** |
| 10 000 | 10 007 | **0** | 1 184.8959 | 1 184.8959 | **0** |
| 20 000 | 20 011 | **−112** | 2 200.6865 | 2 201.3134 | 0.6269 |

Três dos quatro primos-fronteira são **inertes** (`p ≡ 2 mod 3`), e para a curva CM `d = −3`
inerte tem `a_p = 0` por `C-106`. Contribuição nula: o off-by-one é **invisível** em `2 000`,
`5 000` e `10 000`. A única das quatro linhas capaz de detectá-lo é `20 000` — e é exatamente
a linha em que a tabela de fidelidade compara contra `1.090`, o valor **publicado** com três
casas, e não contra `1.0897`, o valor **medido** por `REV-T-033` §2.3 com quatro.

Não afirmo escolha deliberada. Meço que **a tabela de fidelidade, como está construída, não
tem poder de detectar o defeito que a sua linha `20000` carrega**: três linhas são cegas por
aritmética da curva, e a quarta é comparada contra a fonte de menor resolução entre as duas
disponíveis no bundle.

### 1.4 O que a tabela de fidelidade não compara

`MED-C108:35-43` compara **uma** coluna: `E/(X/lnX)`. Não compara `E(X)`, não compara `π(X)`,
não compara `E/π(X)` — apesar de `REV-T-033` §2.3 publicar `E/π` nas sete linhas e de `T-033`
§3.3 publicar `E(X)` nas quatro primeiras. As colunas omitidas são justamente as que contêm as
divergências:

| `X` | fonte | `E/(X/lnX)` | `E/π(X)` |
|---:|---|:--:|:--:|
| 20 000 | `verify_r09_wall_resultado.md:28` (publicado) | 1.090 | — |
| 20 000 | `T-033` §3.3 (medido, `E = 2200.7`) | 1.090 | — |
| 20 000 | `REV-T-033` §2.3 (medido) | **1.0897** | **0.9729** |
| 20 000 | `MED-C108:54` | **1.0900** | **0.9732** |
| 20 000 | **este documento**, corte `p ≤ 20000` | **1.0897** | **0.9729** |
| 100 000 | `REV-T-033` §2.3 | 1.1033 | **0.9991** |
| 100 000 | `MED-C108:42,56` | **1.1034** | **0.9992** |

A minha reconstrução independente **casa com `REV-T-033`** na linha `20000`, nas duas colunas,
e não com `MED-C108`.

Sobre a divergência de quarta casa em `10⁵` (item (c) da §6 das instruções): a própria tabela
de fidelidade de `MED-C108:42` a **exibe** — `publicado 1.1033`, `medido aqui 1.1034` — sob
uma prosa que diz *"reproduz"*. Reproduzir em três casas e divergir na quarta é o que a tabela
mostra; a prosa não faz essa distinção.

### 1.5 As 9 escalas, reconstruídas — e o off-by-one é **do programa**, não da transcrição

Estendi a reconstrução às 9 escalas de `MED-C108` (620 s, programa no apêndice), medindo em
cada uma os **dois** cortes. O resultado decide `H1` contra `H2`.

Primeiro, quais linhas conseguem **distinguir** os dois cortes. Só as que têm primo-fronteira
com `a_p ≠ 0`, e para a curva CM `d = −3` isso quer dizer `p ≡ 1 mod 3` (split):

| `X` | primo seguinte | `p mod 3` | `a_p` | `a_p²/p` | a linha discrimina? |
|---:|---:|:--:|---:|---:|:--:|
| 2 000 | 2 003 | 2 | 0 | 0 | não |
| 5 000 | 5 003 | 2 | 0 | 0 | não |
| 10 000 | 10 007 | 2 | 0 | 0 | não |
| **20 000** | **20 011** | **1** | **−112** | **0.6269** | **sim** |
| 50 000 | 50 021 | 2 | 0 | 0 | não |
| **100 000** | **100 003** | **1** | **337** | **1.1357** | **sim** |
| 200 000 | 200 003 | 2 | 0 | 0 | não |
| 500 000 | 500 009 | 2 | 0 | 0 | não |
| **1 000 000** | **1 000 003** | **1** | **997** | **0.9940** | **sim** |

**Seis das nove linhas não carregam informação sobre o corte** — os dois valores são o mesmo
número. Restam três. Agora as três, contra o publicado:

| `X` | corte `p ≤ X` | corte `p ≤ X` + 1 primo | `MED-C108` publica | casa com |
|---:|---:|---:|---:|:--:|
| 20 000 | 2200.6865 → **2200.7** | 2201.3134 → **2201.3** | `2 201.3` (linha 54) | **+1 primo** |
| 100 000 | 9583.1326 → **9583.1** | 9584.2682 → **9584.3** | `9 584.3` (linha 56) | **+1 primo** |
| 1 000 000 | 78306.9050 → **78306.9** | 78307.8991 → **78307.9** | `78 306.9` (linha 59) | **corte correto** |

E as colunas derivadas confirmam, sem depender do arredondamento de `E`:

| `X` | quantidade | corte `p ≤ X` | corte + 1 primo | `MED-C108` | `REV-T-033` §2.3 |
|---:|---|:--:|:--:|:--:|:--:|
| 100 000 | `E/(X/lnX)` | 1.1033 | **1.1034** | **1.1034** | 1.1033 |
| 100 000 | `E/π(X)` | 0.9991 | **0.9992** | **0.9992** | 0.9991 |
| 100 000 | `\|E/π − 1\|` | 0.0009 | **0.0008** | **0.0008** | — |

**`H2` está refutada.** A escala `10⁵` não existe em publicação anterior alguma **exceto**
`REV-T-033` §2.3 — e `REV-T-033` publica `1.1033` e `0.9991`, que são o **corte correto**.
Logo `MED-C108` não pode ter copiado `9584.3`, `1.1034` e `0.9992` de lugar nenhum: esses
números foram **produzidos**. O off-by-one é do programa.

**E o padrão das três linhas tem uma explicação única e consistente.** Um acumulador que soma
o termo **antes** de testar o corte (`E += a_p²/p; if (p > X) break;`) inclui exatamente um
primo além de cada checkpoint — mas no **último** checkpoint não há primo seguinte na lista,
porque a lista termina em `XMAX = 10⁶`. Isso prevê, sem parâmetro livre: off-by-one em toda
linha intermediária discriminante (`20 000` e `100 000`, ambas ✗), corte correto na linha
final (`10⁶`, ✓), e silêncio nas seis linhas cegas. É exatamente o que está publicado.

Fica coerente também com `MED-C108:47` — *"78.495 primos de boa redução (excluídos 2, 3 e 7)"*
— que é o meu número medido para `p ≤ 10⁶` (`78498 − 3`): a **lista** está certa; o que
escorrega é onde cada checkpoint intermediário é lido.

### 1.6 Efeito na conclusão de `MED-C108`: **nenhum.** Digo isso com a mesma ênfase

Reconstruí as 9 linhas inteiras. Fora das duas células de `E` (`20 000` e `100 000`), **tudo
o que `MED-C108` publica confere**:

| `X` | `E(X)` medido aqui (corte correto) | `MED-C108` | `E/(X/lnX)` aqui | `MED` | `E/π` aqui | `MED` |
|---:|---:|---:|:--:|:--:|:--:|:--:|
| 2 000 | 285.2810 | 285.3 ✅ | 1.0842 | 1.0842 ✅ | 0.9415 | 0.9415 ✅ |
| 5 000 | 639.7159 | 639.7 ✅ | 1.0897 | 1.0897 ✅ | 0.9562 | 0.9562 ✅ |
| 10 000 | 1 184.8959 | 1 184.9 ✅ | 1.0913 | 1.0913 ✅ | 0.9641 | 0.9641 ✅ |
| 20 000 | 2 200.6865 | 2 201.3 ❌ | 1.0897 | 1.0900 ❌ | 0.9729 | 0.9732 ❌ |
| 50 000 | 5 116.0730 | 5 116.1 ✅ | 1.1071 | 1.1071 ✅ | 0.9967 | 0.9967 ✅ |
| 100 000 | 9 583.1326 | 9 584.3 ❌ | 1.1033 | 1.1034 ❌ | 0.9991 | 0.9992 ❌ |
| 200 000 | 18 040.3164 | 18 040.3 ✅ | 1.1010 | 1.1010 ✅ | 1.0031 | 1.0031 ✅ |
| 500 000 | 41 433.7435 | 41 433.7 ✅ | 1.0874 | 1.0874 ✅ | 0.9975 | 0.9975 ✅ |
| 1 000 000 | 78 306.9050 | 78 306.9 ✅ | 1.0818 | 1.0818 ✅ | 0.9976 | 0.9976 ✅ |

Controles da minha reconstrução em `10⁶`: **78 495** primos de boa redução, **0** violações de
Hasse, sanidade CM **39 265/39 265** inertes com `a_p = 0`, invariância à ordem
`78306.905048` nos dois sentidos (`dif = 3.056e-10`, o épsilon de ponto flutuante).

**As três conclusões de `MED-C108` sobrevivem à correção, e nenhuma depende das duas células
erradas:**

1. `E/(X/lnX) = 1.0818` em `10⁶` — **inalterado**, é a linha do corte correto. Continua
   `0.75 %` abaixo de `1.09`, e a segunda condição do critério de morte de `OP-031` continua
   falhando;
2. o **pico em `5·10⁴`** (`1.1071`) — **inalterado**, linha cega ao corte;
3. a **não-monotonicidade** de `|E/π − 1|` — **sobrevive e fica um pouco mais forte**: com o
   corte correto o mínimo em `10⁵` é `0.0009`, não `0.0008`, e ainda sobe a `0.0031` em
   `2·10⁵`.

Ou seja: `MED-C108` tem **duas células erradas na quarta casa e um defeito de programa
identificado**, e **está certo no que conclui**. Registro as duas coisas com o mesmo peso,
porque suprimir a segunda seria tão ruim quanto suprimir a primeira.

---

## 2. Frente 2 — o método. **Esta frente deu limpo.**

### 2.1 A troca declarada

`MED-C108:25-29`, verbatim:

> Contagem de pontos por símbolo de Legendre sobre `y² = x³ + 7` (secp256k1, CM `d = −3`),
> idêntico ao de `obsidian/labs/curvas_elipticas_schoof/codigo/verify_r09_wall_shuffle.js`,
> com **uma** troca: o símbolo sai de tabela de resíduos quadráticos montada em `O(p)` por
> primo, em vez de exponenciação modular em `O(p log p)`.

### 2.2 A troca preserva o objeto medido — medido contra o programa congelado

Rodei o `legendre()` e o `ap_curve()` **verbatim** de
`obsidian/labs/curvas_elipticas_schoof/codigo/verify_r09_wall_shuffle.js:8-12` contra a tabela
de resíduos, nos 2 260 primos de boa redução até 20 011:

```
primos testados (<=20011, boa reducao): 2260
A) exponenciacao modular (script congelado) x tabela COM guarda: divergencias = 0
```

**Zero divergências.** A troca é sã: `qr[v]` testa se `v` é resíduo quadrático não nulo, que é
exatamente `legendre(v,p) === 1`. Julgo a frente 2 **a favor de `MED-C108`** neste ponto.

### 2.3 O único ponto de quebra da troca, e o controle que o pegaria

A troca tem **uma** assimetria semântica: `legendre()` devolve três valores (`0`, `+1`, `−1`)
e a tabela devolve dois (`qr[v]` é 0 ou 1). Como `qr[(a*a) % p] = 1` é montada com `a = 0`
inclusive, `qr[0] = 1`, e a tabela **não distingue "zero" de "resíduo"**. A guarda explícita
`if (v !== 0)` é o que restaura a distinção. Medi o custo de omiti-la:

```
B) tabela COM guarda x tabela SEM guarda:  divergencias = 1503
   inertes com a_p != 0 na versao SEM guarda: 1136/1136
   E(20011) com guarda = 2201.3134 | sem guarda = 2204.7840 | razao sem/com = 1.0016
```

Sem a guarda, **1 503 dos 2 260 primos** dão `a_p` errado e **os 1 136 inertes deixam de ter
`a_p = 0`**, quebrando a sanidade CM de `C-106`. O efeito em `E` é `+0.16 %`, que desloca
`E/(X/lnX)` de `1.0900` para cerca de `1.0917` — visível na quarta casa da tabela de
fidelidade.

**Conclusão da frente, com as duas direções ditas:** a tabela de fidelidade de `MED-C108`
**tem** poder de detectar este modo de falha (0.16 % aparece na quarta casa), e ele portanto
não está presente. Mas `MED-C108` **não reporta a sanidade CM** — o controle direto, que
falharia 1136/1136 — nem o bound de Hasse. O documento não publica controle nenhum da
reimplementação.

### 2.4 O que a troca **não** conserta, e é onde ela quebra de verdade na escala nova

- **Precisão não é o limite em `10⁶`.** Os dois métodos multiplicam dois resíduos `< p`, logo
  precisam de `p² < 2⁵³`. Medido: o maior `p` seguro é **94 906 265**. Em `p ≤ 10⁶` nenhum dos
  dois chega perto; a troca **não move** esse teto. Quem for a `10⁸` — a escala de `C-012`,
  citada em `MED-C108:91-94` — atravessa esse teto com **qualquer** dos dois métodos, e é ali
  que a aritmética de ponto flutuante quebra silenciosamente.
- **A troca compra um log, não uma ordem.** `O(p log p) → O(p)` por primo mantém o total em
  `O(X²/ln X)`: quadrático em `X`. Os 794 s declarados em `MED-C108:47` para `10⁶` implicam
  cerca de **22 horas** para `10⁷` pelo mesmo caminho. A troca torna `10⁶` viável e **não**
  abre a década seguinte. Isso importa porque a pergunta que `MED-C108:91-94` declara em
  aberto (`§3.5-B3`, verificar a `10⁸`–`10⁹`) não é alcançável por este método.
- **Memória por primo.** `new Uint8Array(p)` alocado uma vez por primo: ~1 MB no maior primo
  de `10⁶`, ~78 495 alocações. Sustentável aqui; em `10⁸` seriam blocos de 100 MB.

Nenhum destes três é defeito da medição publicada — são o limite dela, e digo-os porque a
frente 2 perguntava o que a troca pode quebrar na escala nova.

---

## 3. Frente 3 — a redação da célula da linha 110 do `REGISTRY`

### 3.1 A divergência principal: a célula atribui a medição à fonte errada

`obsidian/brain/REGISTRY.md:110`, coluna Evidência, verbatim no seu início:

> `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md`: $E(X)=\sum a_p^2/p \to \pi(X)$
> — média de $a_p^2/p \to 1$, o 2º momento de Sato-Tate: medido $0.9415 \to 0.9976$ em 9
> escalas até $X=10^6$ (78.495 primos).

O arquivo citado está **congelado no bundle**. Medi o que ele contém:

| o que a célula atribui a ele | ocorrências no arquivo citado |
|---|:--:|
| `78.495` | **0** |
| `10^6` | **0** |
| `1.107` | **0** |
| `1.082` | **0** |
| `1.1515` | **0** |
| `1.0845` | **0** |
| `0.9976` | **0** |
| `9 escalas` | **0** |
| escalas efetivamente publicadas (linhas 25-28) | **4**, de `2000` a `20000` |

**Nenhum dos números que a célula atribui à fonte está na fonte.** Todos estão em
`research/evidencias/externas/MED-C108-razao-ate-1e6.md`, que a célula **não cita**. Medi o
`REGISTRY` inteiro: as strings `MED-C108` e `razao-ate-1e6` ocorrem **zero** vezes nos 31 434
bytes do arquivo.

E a convenção existe no próprio `REGISTRY`: o documento-irmão `MED-C081` é citado com caminho
completo, **duas vezes** (linhas 30 e 130), como
`` `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md` ``. A forma de citação
usada para `C-081` não foi usada para `C-108`.

**O efeito prático:** um leitor que siga a citação da célula de `C-108` chega a um arquivo com
4 escalas até `2·10⁴` e não encontra a medição de 9 escalas até `10⁶` que a célula anuncia. A
evidência mais forte que o claim tem hoje é a que o registro não aponta.

### 3.2 A célula omite exatamente o fato que manteve `OP-031` viva

A célula reporta `medido 0.9415 → 0.9976`: os dois extremos. Lida assim, a série parece
aproximação monotônica de 1. A série medida não é monotônica, e `MED-C108:65-66` diz isso
verbatim:

> `|E/π − 1|` **não** decresce monotonicamente — cai a 0.0008 em `10⁵` e sobe a 0.0031 em
> `2·10⁵`

Este é o fato que fez a **primeira** condição do critério de morte de `OP-031` falhar. A célula
o omite. A omissão corre **a favor** do claim, e é o mesmo padrão de "estabilidade aparente"
que `OP-031` foi aberta para corrigir — agora numa coluna diferente (`E/π` em vez de
`E/(X/lnX)`).

Registro que a célula **acertou** o resto: `1.084 → 1.107 em 5·10⁴ → 1.082 em 10⁶` bate com
`MED-C108:51,55,59` (`1.0842`, `1.1071`, `1.0818`); `π(X)/(X/lnX)` caindo de `1.1515` a
`1.0845` bate com `MED-C108:79-80`; e `78.495` é `π(10⁶) − 3 = 78498 − 3`, consistente com a
exclusão de `{2,3,7}`.

### 3.3 Duas afirmações da célula que as fontes congeladas não sustentam como escritas

**(i) "Invariância à ordem confirmada por shuffle (§27)".** Li o programa do §27 inteiro —
`verify_r09_wall_shuffle.js`, 49 linhas, congelado. Ele acumula `S += seq[i]/Math.sqrt(p)`
(linha 18) e imprime exatamente 8 coisas: contagem de primos, sanidade CM, `θ` real, `θ` do
shuffle, se `θ_real` cai na distribuição, o veredito, e duas linhas de nota. **Ele nunca
calcula `Σ a_p²/p`.** O que o shuffle confirma é que `θ` de `S(X) = Σ a_p/√p` é o mesmo
embaralhado — outra quantidade. A invariância à ordem de uma soma de quadrados é verdadeira
por construção, e `REV-T-033` §2.4 já a classificou como controle que *"não pode falhar"*.

**(ii) A mesma linha 21 do arquivo legado atribui ao mesmo script a tabela de `E(X)`** —
*"**Numérico (limpo).** `verify_r09_wall_shuffle.js` — $a_p$ reais de $y^2=x^3+7$ (secp256k1),
contagem de pontos:"* seguida da tabela de 4 escalas. O script congelado **não produz essa
tabela**. Os 4 valores publicados que `MED-C108` toma como base de fidelidade não têm, no
bundle, programa que os gere. Esta é uma lacuna **distinta** de `OP-109` (que é sobre o
programa de `MED-C108`): é o lado legado da mesma ausência.

### 3.4 Nomenclatura: "2º momento de Sato-Tate" colide com `C-018` no mesmo `REGISTRY`

A célula chama `⟨a_p²/p⟩ → 1` de *"o 2º momento de Sato-Tate"*. A linha 106 do mesmo arquivo
registra `C-018` como *"Sato-Tate CM d=-3: arco-seno 1/(π√(1-x²)), **NÃO uniforme**"*. E o
argumento analítico da fonte legada (`verify_r09_wall_resultado.md:16-17`) deriva
`⟨a_p²⟩ = p` da estrutura CM — *"metade inerte com $a_p=0$, metade split com $a_p^2\sim 2p$"* —
não da medida de Sato-Tate. O segundo momento vale nos dois casos; o **nome** é que colide com
o claim vizinho. `menor`, e é redação do dono: registro, não conserto.

### 3.5 Veredito da frente 3

A célula **não afirma mais do que a medição sustenta** nos números — todos que confere,
conferem. Ela erra em **onde** aponta (§3.1), **omite** a não-monotonicidade que manteve
`OP-031` viva (§3.2), e **credita ao shuffle** uma confirmação que o shuffle não produz
(§3.3). O enunciado `E(X) → π(X)` é do dono e permanece; não o julgo.

---

## 4. Anomalias que não pertencem a esta tarefa (papel §7 — não se silencia)

**(a) O `RETRACTIONS.md` e a célula nova de `C-108` divergem na forma da escala.** O portão da
§7 das instruções me avisou para não cruzar, e não cruzo — registro. `R-09` enuncia a escala
como `O(X/ln X)`; a célula nova de `C-108` e `MED-C108:84` dizem que `1.09` *"não era um
limite: era uma passagem"* e que o invariante é `E(X) → π(X)`. As duas formas são compatíveis
assintoticamente (`π(X) ~ X/ln X`), mas em escala finita não são a mesma afirmação — a razão
`π(X)/(X/lnX)` que eu medi vai de `1.1515` a `1.0845` no intervalo publicado, e ainda está
`8.45 %` acima de 1 em `10⁶`. `RETRACTIONS.md` é append-only e vive em `obsidian/`: **não é
minha para consertar**, e não a toco.

**(b) `MED-C108` não publica controle nenhum.** Nem sanidade CM, nem bound de Hasse, nem
invariância à ordem — apesar de a fonte legada publicar o `1136/1136` e de `T-033` §3.3
publicar os três. Uma reimplementação declarada como verificação de fidelidade que não reporta
o controle que pegaria o seu modo de falha mais provável (§2.3) é a lacuna que permitiu ao
off-by-one atravessar.

**(c) O `estado_epistemico: confirmado_no_escopo` e `rigor: R1` de `MED-C108` foram postos por
`preflight`, não por revisão.** O histórico congelado (`MED-C108-razao-ate-1e6.log.md:19-22`)
tem 4 entradas, **todas do mesmo ator, no mesmo dia**, e três delas com origem `preflight`. A
entrada 3 registra o motivo: *"estado_epistemico confirmado_no_escopo e rigor R1: medicao
computacional reproduzida contra sete escalas publicadas"*. A justificativa do campo é
exatamente a afirmação de fidelidade que esta tarefa acaba de medir e achar defeituosa em duas
das sete linhas. Não altero o campo — não é meu papel, e o documento vive fora da minha outbox.

## 5. O que eu medi, o que eu não medi, e o limite do que afirmo (papel §8, critério 5)

**Medi:**

- `E(X) = Σ_{p≤X} a_p²/p` para `y² = x³ + 7`, `p ∉ {2,3,7}`, nas 9 escalas de `MED-C108`, em
  **dois cortes** cada (`p ≤ X` e `p ≤ X` mais um primo), com ground truth `π(10⁶) = 78498` e
  `π(10⁷) = 664579` no output;
- a equivalência da troca de método contra o `legendre()` **verbatim** do script congelado, em
  2 260 primos: 0 divergências;
- o custo de omitir a guarda `v ≠ 0` na tabela de resíduos: 1 503/2 260 primos errados,
  1 136/1 136 inertes quebrados, `+0.16 %` em `E`;
- o teto de precisão comum aos dois métodos em ponto flutuante: `p ≤ 94 906 265`;
- contagem de ocorrências, no arquivo legado congelado, dos 8 números que a célula da linha 110
  lhe atribui: **0 para todos os 8**; e das strings `MED-C108` e `razao-ate-1e6` no `REGISTRY`
  inteiro: **0 ocorrências**;
- os 9 digests sha256 das fontes que uso, contra `bundle/prova-contexto.md`: **9/9 batem**.

**Não medi:**

- **o programa de `MED-C108`** — não existe no repositório (`OP-109`). Tudo o que digo sobre
  ele é inferido do que ele publicou, e a inferência de `H1` (§1.5) é forte mas **indireta**:
  ela explica as 9 linhas com um mecanismo sem parâmetro livre, e não substitui ler o código;
- **`E(X)` acima de `10⁶`** — o método é `O(X²/ln X)` e `10⁷` custaria ~22 h por este caminho;
- **`π(X)` de `MED-C108` linha a linha** — conferi as 9 e batem, mas isso é tabela conhecida,
  não medição minha independente;
- **o `§3.5-B3`** (se verificar a `10⁶` autoriza retratar claims medidos a `10⁸`–`10⁹`).
  `MED-C108:91-94` declara essa pergunta aberta e ela continua aberta. Acrescento só um dado
  duro: `10⁸` atravessa o teto de precisão de `9.49·10⁷` que medi na §2.4, com qualquer dos
  dois métodos;
- **nada em `obsidian/`** — não escrevi lá, e não li nada além dos 4 arquivos congelados no
  bundle.

**O limite do que afirmo:**

- toda divergência numérica minha contra `MED-C108` é divergência entre **duas
  implementações**, e **não há terceiro árbitro no bundle**. O que sustenta a minha e não a
  dele é: (i) a minha publica ground truth e três controles no output, (ii) a minha concorda
  com `REV-T-033` §2.3 nas duas linhas discriminantes onde `MED-C108` difere, e (iii) a minha
  tem dois métodos independentes conferidos entre si. Nenhum desses três é prova;
- **não promovo, não retrato e não classifico `C-108`.** Ele está marcado confirmado na linha
  21 do `REGISTRY` e continua. A barra é `AGENTS.md` §2.5 e quem a atravessa é o
  `revisor-integrador`;
- o enunciado `E(X) → π(X)` da célula é **do dono**. Não o julgo, e o que meço é compatível
  com ele;
- não escrevi fora da `outbox/` (critério 6). Os artefatos são `outbox/resultado.md` e
  `outbox/propostas.md`. A execução rodou no diretório de scratchpad da sessão, fora do
  repositório, e o programa está inteiro no apêndice.

**Classificação:** `estado_execucao: passou` — a revisão adversarial pré-registrada foi
executada nas três frentes e produziu divergência verificável em duas. `rigor: R2`:
reconstrução independente, ground truth no output, três controles, dois métodos conferidos
entre si, contra fontes congeladas por digest — e sem terceiro árbitro para arbitrar
implementações, que é o que impede R3.

## 6. Propostas

Registradas em `outbox/propostas.md` pelo canal próprio (`propor.js`), não em parágrafo deste
documento — lição de `T-033`, onde três propostas escritas dentro do `resultado.md` nunca
dispararam a porta `PROPOSTAS_PENDENTES` e ninguém ficou obrigado a decidi-las.

---

## Apêndice — programa, para regeneração

Executado em **Node.js sob Windows 11**, nesta rodada, a partir do diretório de scratchpad da
sessão (fora do repositório, por isso reproduzido aqui na íntegra). **Determinístico, sem
semente**: mesma saída em qualquer execução — não se aplica o piso de 20 realizações do papel
§4. Invocação: `node t043.js <XMAX>`. Rodado duas vezes: `20011` (0,8 s) e `1000000`
(**620,2 s**).

O `BLOCO 0` é o ground truth do papel §3: se falhar, nada abaixo vale. O controle **A×B** é o
que pegou o meu próprio bug em `p = 5` (§0.2): o método A é literalmente o do apêndice de
`T-033`, e o B é a versão por diferenças finitas que torna `10⁶` viável.

```js
"use strict";
// T-043 — verificacao adversarial de MED-C108. Deterministico, sem semente.
// Mede: E(X)=sum_{p<=X} a_p^2/p para y^2=x^3+7, e a variante "um primo alem do corte".
const XMAX = Number(process.argv[2] || 20011);

function sieve(n) {
  const c = new Uint8Array(n + 1), out = [];
  for (let i = 2; i <= n; i++) { if (!c[i]) { out.push(i); for (let j = i * i; j <= n; j += i) c[j] = 1; } }
  return out;
}

// BLOCO 0 — ground truth (papel §3), no output. Falhou aqui, nada abaixo vale.
const t0 = Date.now();
const P = sieve(Math.max(XMAX + 1000, 1e6));
const pi6 = P.filter(p => p <= 1e6).length;
console.log(`pi(10^6) = ${pi6} (esperado 78498) ${pi6 === 78498 ? "OK" : "FALHOU"}`);
if (XMAX >= 1e6) {
  const P7 = sieve(1e7), pi7 = P7.length;
  console.log(`pi(10^7) = ${pi7} (esperado 664579) ${pi7 === 664579 ? "OK" : "FALHOU"}`);
  if (pi7 !== 664579) process.exit(1);
}
if (pi6 !== 78498) process.exit(1);

// a_p = -sum_x chi(x^3+7). Metodo A: identico ao apendice de T-033 (qr[(a*a)%p]=1).
function apA(p) {
  const qr = new Uint8Array(p);
  for (let a = 0; a < p; a++) qr[(a * a) % p] = 1;
  let s = 0;
  for (let x = 0; x < p; x++) { const v = (((x * x) % p) * x + 7) % p; if (v !== 0) s += qr[v] ? 1 : -1; }
  return -s;
}
// Metodo B: mesma definicao, sem multiplicacao no laco (quadrados e cubos por diferencas finitas).
function apB(p) {
  const qr = new Uint8Array(p);
  let sq = 0;
  for (let a = 1; a <= (p - 1) >> 1; a++) { sq += 2 * a - 1; if (sq >= p) sq -= p; qr[sq] = 1; }
  let s = 0, c = 0, d1 = 1 % p, d2 = 6 % p;
  for (let x = 0; x < p; x++) {
    const v = (c + 7) % p;   // % e obrigatorio: p pode ser menor que 7
    if (v !== 0) s += qr[v] ? 1 : -1;
    c += d1; if (c >= p) c -= p;
    d1 += d2; if (d1 >= p) d1 -= p;
    d2 = (d2 + 6) % p;   // % e obrigatorio: p pode ser menor que 6
  }
  return -s;
}

// CONTROLE 1 — B reproduz A em todos os primos <= 20011 (o corte de T-033 mais o off-by-one).
let divAB = 0, checked = 0;
for (const p of P) { if (p > 20011) break; if (p === 2 || p === 3 || p === 7) continue; checked++; if (apA(p) !== apB(p)) divAB++; }
console.log(`controle metodo A x metodo B: ${checked} primos <= 20011, divergencias: ${divAB}`);
if (divAB) process.exit(1);

// MEDICAO
const primes = P.filter(p => p <= XMAX && p !== 2 && p !== 3 && p !== 7);
const ap = new Int32Array(primes.length);
let hasse = 0, inert = 0, inertZero = 0;
for (let i = 0; i < primes.length; i++) {
  const p = primes[i], a = apB(p);
  ap[i] = a;
  if (Math.abs(a) > 2 * Math.sqrt(p)) hasse++;
  if (p % 3 === 2) { inert++; if (a === 0) inertZero++; }
}
console.log(`primos de boa reducao <= ${XMAX}: ${primes.length}; violacoes de Hasse: ${hasse}`);
console.log(`sanity CM (inertes com a_p=0): ${inertZero}/${inert}`);

const SC = [2000, 5000, 10000, 20000, 50000, 100000, 200000, 500000, 1000000].filter(x => x <= XMAX);
console.log("\nX\tE(X)\t\tpi(X)\tX/lnX\t\tE/(X/lnX)\tE/pi\t|E/pi-1|\tE(<=X+1 primo)\tprimo extra");
for (const X of SC) {
  let E = 0, n = 0;
  for (let i = 0; i < primes.length; i++) { if (primes[i] > X) break; E += (ap[i] * ap[i]) / primes[i]; n++; }
  // variante: inclui o primeiro primo estritamente acima do corte
  let Eplus = E, pExtra = null;
  for (let i = 0; i < primes.length; i++) { if (primes[i] > X) { pExtra = primes[i]; Eplus = E + (ap[i] * ap[i]) / primes[i]; break; } }
  const piX = P.filter(p => p <= X).length, t = X / Math.log(X);
  console.log(`${X}\t${E.toFixed(4)}\t${piX}\t${t.toFixed(1)}\t\t${(E / t).toFixed(4)}\t\t${(E / piX).toFixed(4)}\t${Math.abs(E / piX - 1).toFixed(4)}\t\t${Eplus.toFixed(4)}\t${pExtra} (a_p=${pExtra ? ap[primes.indexOf(pExtra)] : "-"})`);
}

// CONTROLE 2 — invariancia a ordem (soma direta x invertida) no corte maximo
const lista = Array.from(ap, (a, i) => (a * a) / primes[i]);
const d = lista.reduce((x, y) => x + y, 0), r = [...lista].reverse().reduce((x, y) => x + y, 0);
console.log(`\ninvariancia a ordem: direta=${d.toFixed(6)} invertida=${r.toFixed(6)} dif=${Math.abs(d - r).toExponential(3)}`);
console.log(`tempo total: ${((Date.now() - t0) / 1000).toFixed(1)} s`);
```

**Saída de `node t043.js 1000000`, na íntegra:**

```
pi(10^6) = 78498 (esperado 78498) OK
pi(10^7) = 664579 (esperado 664579) OK
controle metodo A x metodo B: 2260 primos <= 20011, divergencias: 0
primos de boa reducao <= 1000000: 78495; violacoes de Hasse: 0
sanity CM (inertes com a_p=0): 39265/39265

X	E(X)		pi(X)	X/lnX		E/(X/lnX)	E/pi	|E/pi-1|	E(<=X+1 primo)	primo extra
2000	285.2810	303	263.1		1.0842		0.9415	0.0585		285.2810	2003 (a_p=0)
5000	639.7159	669	587.0		1.0897		0.9562	0.0438		639.7159	5003 (a_p=0)
10000	1184.8959	1229	1085.7		1.0913		0.9641	0.0359		1184.8959	10007 (a_p=0)
20000	2200.6865	2262	2019.5		1.0897		0.9729	0.0271		2201.3134	20011 (a_p=-112)
50000	5116.0730	5133	4621.2		1.1071		0.9967	0.0033		5116.0730	50021 (a_p=0)
100000	9583.1326	9592	8685.9		1.1033		0.9991	0.0009		9584.2682	100003 (a_p=337)
200000	18040.3164	17984	16385.3		1.1010		1.0031	0.0031		18040.3164	200003 (a_p=0)
500000	41433.7435	41538	38102.9		1.0874		0.9975	0.0025		41433.7435	500009 (a_p=0)
1000000	78306.9050	78498	72382.4		1.0818		0.9976	0.0024		78306.9050	null (a_p=-)

invariancia a ordem: direta=78306.905048 invertida=78306.905048 dif=3.056e-10
tempo total: 620.2 s
```

Na última linha, `primo extra = null` porque a lista termina em `XMAX = 10⁶`. O valor foi
obtido à parte, estendendo o crivo: `p = 1000003`, `a_p = 997`, contribuição `0.9940`, logo
`E(≤1000003) = 78307.8991`. É o que sustenta a §1.5.

**Programa auxiliar da frente 2** (`frente2.js`), que compara a troca de método contra o
`legendre()` congelado e mede o custo de omitir a guarda:

```js
"use strict";
// legendre() VERBATIM de obsidian/labs/curvas_elipticas_schoof/codigo/verify_r09_wall_shuffle.js:8
function legendre(a,p){a=((a%p)+p)%p;if(!a)return 0;let r=1,e=(p-1)>>1,b=a;while(e){if(e&1)r=r*b%p;b=b*b%p;e>>=1;}return r===1?1:-1;}
// ap_curve() VERBATIM das linhas 9-12 do mesmo arquivo
function ap_curve(p){ let N=1; for(let x=0;x<p;x++) N+=1+legendre((x*x%p*x+7)%p,p); return p+1-N; }
// tabela de residuos, COM a guarda de v=0 (apendice de T-033)
function apTab(p){ const qr=new Uint8Array(p); for(let a=0;a<p;a++) qr[(a*a)%p]=1;
  let s=0; for(let x=0;x<p;x++){const v=(((x*x)%p)*x+7)%p; if(v!==0) s+=qr[v]?1:-1;} return -s; }
// tabela de residuos, SEM a guarda: qr[0]=1 faz o zero contar como residuo
function apTabSemGuarda(p){ const qr=new Uint8Array(p); for(let a=0;a<p;a++) qr[(a*a)%p]=1;
  let s=0; for(let x=0;x<p;x++){const v=(((x*x)%p)*x+7)%p; s+=qr[v]?1:-1;} return -s; }
function sieve(n){const c=new Uint8Array(n+1),o=[];for(let i=2;i<=n;i++){if(!c[i]){o.push(i);for(let j=i*i;j<=n;j+=i)c[j]=1;}}return o;}

const primes=sieve(20011).filter(p=>p!==2&&p!==3&&p!==7);
let divExp=0, divSem=0, inertQuebrados=0, inert=0, Etab=0, Esem=0;
for(const p of primes){
  const e=ap_curve(p), t=apTab(p), s=apTabSemGuarda(p);
  if(e!==t) divExp++;
  if(t!==s) divSem++;
  if(p%3===2){ inert++; if(s!==0) inertQuebrados++; }
  Etab+=(t*t)/p; Esem+=(s*s)/p;
}
console.log(`primos testados (<=20011, boa reducao): ${primes.length}`);
console.log(`A) exponenciacao modular (script congelado) x tabela COM guarda: divergencias = ${divExp}`);
console.log(`B) tabela COM guarda x tabela SEM guarda:                        divergencias = ${divSem}`);
console.log(`   inertes com a_p != 0 na versao SEM guarda: ${inertQuebrados}/${inert}`);
console.log(`   E(20011) com guarda = ${Etab.toFixed(4)} | sem guarda = ${Esem.toFixed(4)} | razao sem/com = ${(Esem/Etab).toFixed(4)}`);
console.log(`\nmaior p com p^2 < 2^53 (limite comum aos dois metodos): ${Math.floor(Math.sqrt(2**53))}`);
```

**Saída, na íntegra:**

```
primos testados (<=20011, boa reducao): 2260
A) exponenciacao modular (script congelado) x tabela COM guarda: divergencias = 0
B) tabela COM guarda x tabela SEM guarda:                        divergencias = 1503
   inertes com a_p != 0 na versao SEM guarda: 1136/1136
   E(20011) com guarda = 2201.3134 | sem guarda = 2204.7840 | razao sem/com = 1.0016

maior p com p^2 < 2^53 (limite comum aos dois metodos): 94906265
```

**Quantidade exata de cada número desta entrega** (papel §6), para não haver ambiguidade
absoluto × relativo: `E(X)` é soma **adimensional** de `a_p²/p`; `E/(X/lnX)` e `E/π(X)` são
**razões adimensionais**, recomputáveis das colunas `E`, `π(X)` e `X/lnX` da mesma linha com os
algarismos publicados; `|E/π − 1|` é **diferença absoluta** dessa razão a 1; `0.6269`, `1.1357`
e `0.9940` são contribuições **absolutas** de um único primo a `E`; `+0.16 %`, `0.75 %` e
`8.45 %` são **pontos percentuais de diferença relativa**, não valores absolutos; `620,2 s` e
`794 s` são tempos **absolutos** de parede, em máquinas **diferentes** e por isso **não
comparáveis** entre si (papel §5).
