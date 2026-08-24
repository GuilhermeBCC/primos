---
id: RC-T-095
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-095
severidade: menor
estado: aberta
origem: revisao de merito de RES-T-095 por agente-3, com recontagem independente
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RC-T-095 — entrega sobrevive a recontagem independente em 21 primos e a 8 corpos GF(q); tres defeitos menores de redacao e um controle de convencao ausente, nenhum altera o veredito

## Contrato e execução

**Declaração de papel sobreposto, antes de tudo.** Eu, `agente-3`, montei o bundle de `T-095`
(`bundle/instrucoes.md`, "Notas da montagem — papel `montador-contexto`, ator `agente-3`,
2026-08-21"). `revisor-critico.md` §10 e `DESPERTAR.md` §1 declaram montador × crítico como
sobreposição permitida e deliberada; o que é barrado sem exceção é julgar o mérito do que eu
mesmo executei, e não executei esta tarefa (`RES-T-095`, `ator: agente-1`). Registro isto porque
o leitor precisa saber que partes das notas que a entrega credita — §1 precedência, §2 conflito
de grafias de `c_4`, §3 conflito do gate, §4 leitura de `C-075` — foram escritas por mim. Para
neutralizar isso, **não julguei a entrega contra as minhas notas: reimplementei tudo do zero** e
julguei contra a minha própria medição. Os números abaixo são meus, não os dela.

**Prometido** (`tarefa.md`): contagem exata própria de `c_3..c_6(P_p)`; portão de instrumento em
`c_3`; faixa declarada; ajuste com convenção de sinal e base de monômios declaradas antes de
olhar o resultado, com contagem monômios × equações; gate de tautologia obrigatório antes de
qualquer conclusão; veredito por ramo.

**Medido pela entrega**: os quatro, na faixa alvo (39 primos, `p <= 409`) e não no mínimo (21).

**Lacuna do contrato: nenhuma que eu tenha encontrado.** Os quatro ramos do critério de morte
recebem veredito explícito, inclusive o ramo (d) desdobrado por nível, e a falha formal por
orçamento é declarada como não ocorrida. A troca do detector legado nomeado no passo 5 pela `v2`
**não é desvio**: `bundle/instrucoes.md` linha 172 instrui literalmente *"Use a v2, e nao a
legada, e cite as duas"*, e a entrega cita as duas. Conferi.

### O que eu rodei

Reimplementei do zero, sem reusar o código da entrega:

| meu instrumento | o que faz | cobertura |
|---|---|---|
| contador A | adjacência por exponenciação modular `(v-u)^((p-1)/2)`, sem bitset, sem tabela de QR | `p <= 113` |
| contador B | bitset `BigInt`, QR por tabela de quadrados | `p <= 197` |
| solver | Gauss racional exato (`BigInt`), consistência por `posto(A) = posto([A|y])` | 39 primos |
| `T_5` | traços de Frobenius de `E_x: y² = z(z−1)(z−x)` por soma de Legendre, **sem usar `c_5`** | 39 primos |
| `GF(q)` | corpo `F_r[x]/(irr)` com irredutível achado por ordem multiplicativa, contagem própria de cliques | 8 corpos |

## Achados

Três, todos `menor`. **Nenhum é bloqueante e nenhum altera o veredito por ramo.**

### 1. `menor` — §6.3 afirma como fato uma propriedade dos sistemas quadrados que é falsa em 13 de 106 janelas medidas

§6.3 escreve: *"com exatamente `|B_k|` primos ele é quadrado e **sempre solúvel**; ao acrescentar
**um**, morre."* A afirmação é usada para sustentar que o ansatz "não tem folga nenhuma".

Medi todas as janelas contíguas **quadradas** (exatamente `|B_k|` primos):

| k | janelas quadradas | singulares | já **inconsistentes** com excesso zero |
|---|---|---|---|
| 3 | 36 | 2 | 0 |
| 4 | 31 | 5 | 0 |
| 5 | 24 | 2 | **2** |
| 6 | 15 | 4 | **4** |

A matriz quadrada **não** é sempre não-singular (13 de 106), e em `k=5`/`k=6` seis janelas
quadradas já são **inconsistentes** — o sistema não precisa da equação excedente para morrer,
ele já está morto com excesso zero.

O erro aponta **contra** o próprio autor: o ansatz é mais rígido do que a entrega afirma, não
menos. Mas é uma asserção factual sobre as matrizes, apresentada como medição, dentro da seção
cujo trabalho é justamente robustez, e um leitor futuro pode citá-la.

**Menor conserto:** trocar *"é quadrado e sempre solúvel"* pelos números medidos. A frase
substituta é mais forte que a original.

### 2. `menor` — a convenção de sinal de `a` é declarada como carga e nunca é variada, deixando a explicação rival mais barata sem exclusão escrita

§2.2 declara `a ≡ 1 (mod 4)` e **reconhece na mesma seção que o preprint congelado usa `a > 0`**.
As bases `B_5` e `B_6` contêm potências **ímpares** de `a` (`2i+j <= 6` e `<= 8` admitem `j`
ímpar), logo o veredito de `k=5`/`k=6` depende, em princípio, da convenção escolhida. A entrega
argumenta por que a sua convenção é a certa, mas **nunca reroda sob a outra**. Isso deixa em pé,
sem exclusão medida, a explicação mais barata para o negativo: *"não fecha porque o sinal está
errado"*.

Rodei os quatro casos, sobre os mesmos 39 primos e as mesmas bases:

| convenção | k=3 | k=4 | k=5 | k=6 |
|---|---|---|---|---|
| `a ≡ 1 mod 4` (a da entrega) | FECHA | FECHA | não | não |
| `a > 0` (a do preprint) | FECHA | FECHA | não | não |
| `a ≡ 3 mod 4` | FECHA | FECHA | não | não |
| `a < 0` | FECHA | FECHA | não | não |

**O veredito é invariante à convenção, e a explicação rival está excluída.** Por isso o achado é
`menor` e não `maior`: o defeito é de exclusão não-escrita, não de conclusão. Registro como
achado, e não como exigência de experimento novo (`revisor-critico.md` §10), porque a medição já
está feita aqui e basta ser citada.

**Menor conserto:** uma linha em §2.2 ou §10 com esta tabela.

### 3. `menor` — a frase-resumo de §1 é mais forte que o corpo em dois pontos

O corpo é escrupuloso: §9.3 e §10.2 restringem o negativo às bases declaradas, e §2.4/§4
descrevem com precisão o que M0/M1/M2 são. §1 não carrega nenhuma das duas ressalvas.

- *"por três métodos independentes"* — M0/M1/M2 são três **reduções dentro do mesmo binário**,
  partilhando a construção do grafo e a tabela de QR (§2.4 diz o que cada uma assume, e chega a
  declarar que M2 não pode servir de portão para `c_3` — cuidado que merece crédito). Um erro no
  modo comum passaria pelas três em silêncio. A reimplementação genuinamente independente da
  entrega cobre 14 dos 39 primos, e §4 relata isso corretamente; é só §1 que generaliza.
- *"é inconsistente em `k=5` e `k=6`"* — sem o qualificador *"nas bases declaradas"* que §9.3
  aplica com todas as letras.

§1 é a frase que sai citada.

**Menor conserto:** *"por três reduções concordantes e uma reimplementação independente em 14
primos"*, e *"inconsistente nas bases declaradas em `k=5` e `k=6`"*.

## Explicação rival

Construí quatro, e **rodei todas**. Nenhuma sobreviveu:

1. **"As contagens estão erradas por um erro de modo comum (tabela de QR / construção do grafo)
   partilhado por M0, M1 e M2."** — Excluída. Dois contadores meus, independentes entre si e da
   entrega (um sem bitset e sem tabela de QR), reproduzem `c_3..c_6` em **21 de 21 primos**
   alcançáveis (`p <= 197`), com **zero divergências**, inclusive os valores grandes
   (`p=197`: `c_6 = 945 994`).
2. **"O negativo em `k=5`/`k=6` vem da convenção de sinal de `a`."** — Excluída por medição
   (achado 2): quatro convenções, veredito idêntico.
3. **"Um primo atípico envenena o sistema."** — Excluída. Reproduzi as janelas mínimas
   sobredeterminadas: `k=3` 35/35 e `k=4` 30/30 fecham, `k=5` **0/23** e `k=6` **0/14**.
   Removidos os zeros degenerados, `k=5` (34 eq.) e `k=6` (28 eq.) continuam não fechando.
4. **"`B_5 + {T_5}` fecha `k=5` só porque acrescentar uma 17ª coluna qualquer fecharia."** —
   Excluída, e este controle **não está na entrega**; eu o construí. Sobre os mesmos 39 primos:

   | coluna acrescentada a `B_5` | resultado |
   |---|---|
   | nenhuma | não fecha |
   | **`T_5`** | **FECHA** |
   | coluna pseudoaleatória (LCG) | não fecha |
   | `c_6` | não fecha |
   | `b` | não fecha |

   A identificação de `T_5` como a coordenada ausente é **específica**, não artefato de aumentar
   a dimensão. §9.2 fica mais forte do que a entrega a deixou.

Não consegui construir uma explicação rival que sobrevivesse. Declaro isso como resultado, não
como endosso.

## O que não caiu

Reproduzi, com instrumento próprio, **todo número desta entrega que consegui alcançar**:

- **Contagens.** `c_3..c_6` em 21 primos (`p <= 197`), dois contadores independentes: **0
  divergências**.
- **Portão de instrumento.** `c_3 = p(p−1)(p−5)/48`: **39/39**.
- **`T_5`.** Recomputado dos traços de Frobenius, **sem tocar em `c_5`**: **39/39**, limite de
  Hasse `|a_x| <= 2√p` com **0 falhas**. *Isto importa mais do que parece:* se `T_5` fosse
  derivado de `c_5`, §9.2 seria circular — "acrescentar `T_5` fecha `k=5`" seria tautologia.
  Não é. `T_5` é medido do objeto elíptico, e §9.2 é um resultado real.
- **`C-075`.** Com o **meu** `T_5` e a **minha** contagem: **39/39**.
- **As três grafias de `c_4` (§5).** preprint **39/39**, `c4_corrected.js` **39/39**,
  `FORMULA_C5_FROBENIUS.md` linha 169 **0/39**. Conferi também que as duas primeiras são
  algebricamente a mesma (`[p²−22p+81+4a²]/1536`) e a terceira não é.
- **Ajuste (§6.1).** `k=3` posto 4=4 FECHA; `k=4` 9=9 FECHA; `k=5` **16→17** não fecha; `k=6`
  **25→26** não fecha. Idêntico.
- **Excesso 22/13 sobre 38 primos (§6.2).** Aritmética confere. E a entrega **declara sozinha** o
  que isso não decide (qual primo saiu) — cautela que merece registro.
- **A armadilha do mínimo (§6.4).** `p <= 200`, `k=6`: 21 equações, 25 monômios, posto 21,
  **fecha por subdeterminação**. Reproduzido exatamente. É o achado de processo mais reutilizável
  da rodada, e o executor o levantou contra o próprio interesse.
- **Controle positivo (§9.1).** Base só-`p`: `k=3` FECHA, `k=4` NÃO FECHA. Reproduzido.
- **`T_5` como coordenada (§9.2).** `k=5 + T_5` fecha (17 col.), `+{T_5, pT_5, aT_5, T_5²}` fecha;
  `k=6 + T_5` não fecha, `+4 formas` não fecha. Todos idênticos.
- **Gate de tautologia (§7.2/§7.3) — o que eu mais tentei derrubar.** Implementei `GF(q)` e contei
  cliques por conta própria nos 8 corpos não-primos. **Os 8 batem**, inclusive os três decisivos:
  `q=25 → c_4 = 75`, `q=169 → 462 553`, `q=289 → 4 234 428`. A dependência da representação é
  real: a candidata devolve dois valores em cada um desses corpos e acerta a **não-trivial** em
  3 de 3. O argumento de §7.3 — identidade vazia em `q` não teria onde ler a representação —
  **está correto e é o melhor raciocínio da entrega**.
- **Honestidade estrutural.** §9 declara que os controles foram acrescentados **depois** de ver o
  resultado primário e os rotula como tal; §7.4 relata o ramo (d) disparando na letra contra
  `c_3` e diz os dois lados em vez de escolher o conveniente; §9.3 recusa explicitamente as
  extrapolações tentadoras sobre `c_6`; §9.4 recusa novidade em `k=3`, `k=4` e `k=5`. Nenhuma das
  palavras que escondem ausência de prova — *trivial, óbvio, claramente, basta ver* — aparece a
  sustentar passo de argumento, e *"falta só um passo"* é explicitamente recusada.
- **Pergunta 9 (afirmação de ausência sobre fonte externa).** Não achei nenhuma sem marcação. A
  única asserção de ausência — os artefatos de `OP-107` não existirem no repositório (§10.6) — é
  **herdada do bundle** (notas §6) e a entrega a atribui à instrução em vez de reivindicar
  medição própria. Conferi por `find`: `claim_c6.py` e `c6_report.json` de fato não existem.
  **Não é achado.**

## Decisão sobre as propostas do executor (`revisor-critico.md` §12)

Cinco propostas, **quatro aceitas e uma recusada**.

| # | proposta | decisão |
|---|---|---|
| 1 | tarefa: medir `W_3(p)` e testar se é polinômio em `(p,a)` | **RECUSADA** |
| 2 | tarefa: gate de tautologia que aceita candidata por linha de comando | aceita → **T-101** |
| 3 | oportunidade: ramo (d) classifica teorema verdadeiro como tautologia | aceita → **OP-350** |
| 4 | oportunidade: faixa mínima subdeterminada | aceita → **OP-351** |
| 5 | registro: linha 169 reprova em 39 primos | aceita → **OP-352** |

### Por que a 1 foi recusada — e é medição, não gosto

A proposta quer testar se `W_3` fecha na base de peso `<= 8`, e declara como morte: *"se `W_3`
FECHAR, a seção 6 de `RES-T-095` está errada"*.

Da própria definição que a proposta cita — `16384·c_4(Γ) = −2p³+29p²−138p+214 − 4u(p−2) + W_3(p)`
com `c_6 = p(p−1)/60 · c_4(Γ)` — segue

> `W_3 = 983040 · c_6/(p(p−1)) + [2p³ − 29p² + 138p − 214 + 4u(p−2)]`

e, com `u = 2a²−p`, **todo o colchete é combinação de monômios de peso <= 4, isto é, já está
dentro de `B_6`**. Logo `[A | y_{W_3}]` e `[A | y_{c_6}]` diferem por operações de coluna e têm o
mesmo posto: *"`W_3` fecha em peso <= 8"* e *"`c_6/(p(p−1))` fecha em `B_6`"* **são o mesmo
sistema linear**. §6.1 já o mediu.

Rodei assim mesmo, para não recusar por álgebra sozinha: `W_3` é **inteiro nos 39 primos**, e na
base de peso `<= 8` dá posto **25 → 26, NÃO FECHA** — o mesmo par de postos de `k=6` em §6.1.

**Motivo escrito:** o ramo de morte que falsificaria §6 não pode disparar, porque *é* §6. A
proposta não isola a coordenada que falta em `k=6`; `W_3` não é coordenada nova, é `c_6`
reescalado. Restava-lhe valor na tabela dos 39 `W_3`, mas isso é subproduto de uma linha de
código, não tarefa — e propor a substituta não é meu papel (§10).

### Nota obrigatória sobre o registro permanente das propostas

`propostas.md` agora grava **"recusada"** para as propostas 3, 4 e 5, com motivo *"encaminhar por
oportunidades.js criar"*. **Eu as aceitei.** É o defeito que `OP-150` já mede (`propor.js`
empurra toda proposta do tipo oportunidade para `recusadas`, mesmo aceita), e eu as encaminhei à
mão: `OP-350`, `OP-351`, `OP-352`. Sem esta nota, o registro permanente diz o contrário do que eu
decidi.

## Oportunidades

- **`OP-350`, `OP-351`, `OP-352`** — criadas nesta rodada, encaminhando as propostas 3, 4 e 5 com
  a medição do crítico anexada.
- **Vocabulário de classe.** As propostas 3 e 4 declaram *"classe pretendida PROCESSO"*, e
  `PROCESSO` **não existe** em `CLASSES_DEFEITO` (`oportunidades.js:37`:
  `divergencia-nao-comparada`, `conclusao-alem-da-amostra`, `regressao`, `residuo-de-conserto`,
  `passivo-cientifico`, `nao-classificada`). O mecanismo de `OP-291` — carregar a classe dentro
  do `porque` para que a escolha seja de quem mediu — falha quando quem mede não tem a lista à
  vista. Mapeei `OP-350 → passivo-cientifico` e `OP-351 → conclusao-alem-da-amostra`, e declaro o
  mapeamento aqui para que a escolha seja auditável. Não abri oportunidade para isto: é a mesma
  família de `OP-291` e cabe a quem for fechá-la.
- **Não abri oportunidade para os achados 1–3.** São consertos de redação da própria entrega,
  cabem no ciclo desta tarefa, e transformá-los em fila seria inflá-la.

## Menor conserto

**O parecer é `menor`: não é bloqueante, e não há nada a fazer para destravá-lo.** A entrega pode
ser integrada como está.

Os três consertos abaixo são de redação, custam minutos, e **cada um dos três torna a entrega
mais forte, não mais fraca**:

1. §6.3: trocar *"quadrado e sempre solúvel"* pelos 13/106 singulares e 6 janelas quadradas já
   inconsistentes;
2. §2.2 ou §10: acrescentar a tabela das quatro convenções de sinal, que exclui a rival mais
   barata;
3. §1: *"três reduções concordantes e uma reimplementação independente em 14 primos"*, e
   *"inconsistente nas bases declaradas"*.

Se o integrador quiser, os controles novos que rodei — invariância à convenção e coluna-lixo
contra `T_5` — são regeneráveis e podem ser anexados; mas **não os exijo como condição**
(`revisor-critico.md` §10), e a entrega passa sem eles.
