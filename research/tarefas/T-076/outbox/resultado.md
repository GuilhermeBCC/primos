---
id: T-076-resultado
tipo_documento: evidencia.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-076
ator: agente-2
criado_em: 2026-08-20
---

# T-076 — resultado

Executor `agente-2`, papel `agente-cientifico`. Fonte única: o bundle
`bundle:bce86169-2ffc-4cc7-8ffd-be0055022118`. Nenhum caminho fora do bundle foi lido para
produzir número, e nenhuma rede foi usada.

## 0. Aceite (secção 1 do papel)

Conferi antes de tocar em dado, com `node scratchpad/T076/digest.js`:

- os **42** arquivos congelados em `bundle/arquivos/` batem o `sha256` e o tamanho
  declarados em `bundle/prova-contexto.md`: `confere=42 diverge=0 ausente=0`;
- `tarefa_sha256`, `contexto_sha256` e `manifesto_propriedade_sha256` do front matter da
  prova de contexto batem com `sha256sum` de `bundle/tarefa.md`, `bundle/contexto.md` e
  `bundle/arquivos/research/migracao/propriedade.md`, respectivamente.

`research/tarefas/T-076/tarefa.md` (o arquivo **vivo**, fora do bundle) tem digest diferente
de `bundle/tarefa.md`. Isso é esperado e não é divergência de bundle: o arquivo vivo muda
`estado_operacional` e `atualizado_em` a cada transição, e foi congelado antes das minhas.
O corpo e o critério de morte são idênticos.

Objetivo único, critério de morte presente, entradas acessíveis, outbox declarada
(`resultado.md`, `propostas.md` opcional). Nenhum parecer bloqueante aberto **contra
T-076** — `RC-T-053` é `maior` e é contra `T-053`. **Aceito.**

A lease de `T-076` tinha expirado (`expira_em: 2026-08-20T09:25:26.599Z`) antes de a
execução começar, como o próprio despertar reportou. Readquiri com
`node research/ferramentas/lease.js acquire --lease research/tarefas/T-076/lease --owner agente-2 --ttl-ms 7200000`,
token `7582d9bb-aaaa-421c-8190-5330d8d388ec`.

## 1. Hipótese pré-registrada (secção 2 do papel)

Escrita antes de qualquer código rodar sobre as tabelas.

- **Hipótese:** se `W_S(p)` é constante na órbita — o que `T-053` mediu, e o CONFLITO 1 da
  montagem cita —, então `T_O(p) = |O| · W(p)` exatamente, e portanto `T_O/|O|` não é uma
  quantidade nova mas o próprio `W(p)`; o número de assinaturas distintas é então o número
  de valores distintos de `W`, e não depende de `|O|`, **porque** o mecanismo é a definição
  do observável (`T_O` é soma sobre os membros da órbita) e não uma coincidência aritmética.
- **Predição:** ao dividir `T_O` por `|O|` nas 571 órbitas × 7 primos, espera-se **zero**
  violações de divisibilidade, e um número de assinaturas distintas muito menor que 571.
- **Critério de sucesso:** apoiada se as violações forem 0 e se a contagem por classe da
  partição congelada for reprodutível e declarada.
- **Critério de morte:** o da `tarefa.md`, copiado verbatim na secção 2 abaixo. Não o
  reescrevi.
- **Rigor pretendido:** R2 — igualdade exata em inteiros sobre corpus congelado, sem ajuste,
  sem tolerância numérica, **mas** condicionada a uma enumeração (`T-053`) que está em
  revisão com parecer `maior` aberto. A secção 10 registra o que isso limita.

## 2. Critério de morte, verbatim da `tarefa.md`

> falha se, nas orbitas fora das 29, `T_O/|O|` assumir mais de 8 assinaturas distintas nos
> mesmos 7 primos do gate, porque entao o colapso 29 -> 2 e artefato do recorte anti-R-13 e
> nao estrutura; falha tambem se `|O|` nao dividir `T_O` exatamente em alguma orbita fora
> das 29, porque entao a divisao nao esta definida e a pergunta nao se sustenta.

**Como o CONFLITO 1 o afeta.** O segundo ramo é insatisfazível por construção, e a montagem
mediu por quê (`OP-250`, congelada no bundle): a definição em
`gate_orbitas_s1_311.js:258` diz que `T_O(p) = Σ_{S∈O} W_S(p)`, e a medição de `T-053` em
`saida_gate_orbitas_s1_311.txt:22-23` diz que `W_S(p)` é constante na órbita com
`violacoes=0` em 114.688 pares. Das duas juntas, `T_O = |O|·W` sempre. Conferi o ramo uma
vez, como a montagem mandou, e reporto como **confirmação de leitura**, não como
descoberta. Não reescrevi o critério e não o considero satisfeito por decreto: ele foi
medido e não disparou.

Os 7 primos são `61, 73, 89, 97, 101, 109, 113`, nesta ordem, em toda tupla deste documento.

## 3. Método, e a definição de "assinatura" declarada antes de medir

A montagem pré-registrou **duas** tentativas antes de pivotar, e antecipou que a contagem
poderia ser sensível à definição de assinatura. Declarei três definições **antes** de rodar
a contagem, e a primária é `D1`:

- **`D1` (primária):** a tupla ordenada exata dos 7 inteiros `T_O/|O|`;
- **`D2`:** `D1` a menos de sinal global;
- **`D3`:** `D1` projetiva — cada termo dividido pelo primeiro termo não nulo, como razão
  exata reduzida (aritmética `BigInt`, sem ponto flutuante).

`D2` e `D3` entram como **sensibilidade**, exatamente no papel que a tentativa 2 previa.
Como se vê na secção 5, as três dão a mesma contagem em todos os grupos, então a tentativa 1
decidiu e a tentativa 2 não foi consumida.

A partição usada é a **partição congelada em 5 classes** de `modelo_p_u2.csv`
(`fecha_no_gate` × `modelo_exato` × `depende_de_u`), como o CONFLITO 2 manda, e **não** o
rótulo "anti-R-13", que está em disputa aberta em `OP-236`. **Não arbitrei `OP-236`** e nada
neste documento depende de qual das duas leituras é a correta.

Toda divisão é `BigInt`; nenhum valor passou por ponto flutuante. As únicas operações em
`Number` são contagens e a busca de `u` na secção de conferência independente.

## 4. Saída integral do programa

`scratchpad/T076/analise.js`, executado com `node analise.js` (Node.js, entrada: as duas
tabelas congeladas verbatim em `bundle/instrucoes.md`, itens (A) e (B), extraídas por
`sed -n '121,692p'` e `sed -n '696,1267p'`). A allowlist da outbox só admite `resultado.md`
e `propostas.md`, então a saída vai integral aqui dentro, como a instrução 3 do bundle
mandou por causa de `OP-249`. O código-fonte integral está na secção 11.

Conferências de ground truth aparecem **no output**, antes de qualquer resultado novo
(secção 3 do papel).

```
[GROUND_TRUTH] conferencia contra valores tabelados no bundle, antes de qualquer resultado novo
  OK    linhas_gate_orbitas_s1_311.csv: obtido=571 esperado=571
  OK    linhas_modelo_p_u2.csv: obtido=571 esperado=571
  OK    juncao_sem_par_no_gate: obtido=0 esperado=0
  OK    juncao_tamanho_divergente: obtido=0 esperado=0
  OK    gate_tamanho_orbita_zero: obtido=0 esperado=0
  OK    gate_celulas_T_nao_inteiras (7 col x 571 linhas): obtido=0 esperado=0
  OK    classe 220 (fecham o gate; polinomio so em p): obtido=220 esperado=220
  OK    classe 29 (fecham; dependem de u; modelo exato): obtido=29 esperado=29
  OK    classe 190 (falham o gate; modelo exato com u): obtido=190 esperado=190
  OK    classe 7 (fecham; sem modelo exato): obtido=7 esperado=7
  OK    classe 125 (falham; sem modelo exato): obtido=125 esperado=125
  OK    classes_distintas_encontradas: obtido=5 esperado=5

[RAMO_2_DIVISIBILIDADE] |O| divide T_O exatamente? (ramo 2 do criterio de morte)
  OK    pares_(orbita,primo)_checados: obtido=3997 esperado=3997
  violacoes_de_divisibilidade=0 em 3997 pares (571 orbitas x 7 primos)
  classe 220 (fecham o gate; polinomio so em p): orbitas=220 violacoes=0
  classe 29 (fecham; dependem de u; modelo exato): orbitas=29 violacoes=0
  classe 190 (falham o gate; modelo exato com u): orbitas=190 violacoes=0
  classe 7 (fecham; sem modelo exato): orbitas=7 violacoes=0
  classe 125 (falham; sem modelo exato): orbitas=125 violacoes=0

[GROUND_TRUTH_A1] reproducao da anomalia A1 de T-075 antes de estender
  OK    assinaturas_distintas_nas_29 (D1): obtido=2 esperado=2

[RAMO_1_CONTAGEM] assinaturas distintas de T_O/|O|, contagem BRUTA por classe
  o limiar 8 e aplicado depois, em bloco separado (CONFLITO 4: o 8 nao tem proveniencia)
  D1 = tupla ordenada exata dos 7 inteiros T_O/|O| em p=61,73,89,97,101,109,113
  D2 = D1 a menos de sinal global: escolhe entre v e -v a menor lexicograficamente
  D3 = D1 projetiva: cada termo dividido pelo primeiro termo nao nulo, como razao exata reduzida

  grupo                                               | orbitas |   D1 |   D2 |   D3
  ----------------------------------------------------+---------+------+------+-----
  220 (fecham o gate; polinomio so em p)              |     220 |    5 |    5 |    5
  29 (fecham; dependem de u; modelo exato)            |      29 |    2 |    2 |    2
  190 (falham o gate; modelo exato com u)             |     190 |    4 |    4 |    4
  7 (fecham; sem modelo exato)                        |       7 |    1 |    1 |    1
  125 (falham; sem modelo exato)                      |     125 |    6 |    6 |    6
  fora das 29, dentro das 439 do Objetivo (220+190)   |     410 |    9 |    9 |    9
  fora das 29, todas as 571 da tabela (220+190+7+125) |     542 |   16 |   16 |   16
  as 571 inteiras                                     |     571 |   18 |   18 |   18

[APLICACAO_DO_LIMIAR_8] so agora, sobre a contagem bruta acima, na definicao primaria D1
  fora das 29, dentro das 439 do Objetivo (220+190): D1=9  -> MAIOR que 8: ramo 1 DISPARA
  fora das 29, todas as 571 da tabela (220+190+7+125): D1=16  -> MAIOR que 8: ramo 1 DISPARA

[ESTRUTURA] assinaturas D1 nas 571, por multiplicidade decrescente
  assinaturas_distintas_nas_571=18
  as 12 mais frequentes:
  n=108 classes={220} |O|={4,6,8,12,24,48}
       W=(-336,-408,-504,-552,-576,-624,-648)
  n= 90 classes={190} |O|={6,12,24,48}
       W=(-144,-344,-312,88,-576,-560,-264)
  n= 62 classes={220} |O|={6,12,24,48}
       W=(3024,4488,6888,8280,9024,10608,11448)
  n= 54 classes={190} |O|={24,48}
       W=(-240,-376,-408,-232,-576,-592,-456)
  n= 46 classes={125} |O|={12,24,48}
       W=(1072,104,1288,-680,2752,-4336,-1928)
  n= 37 classes={190} |O|={4,6,8,12,24,48}
       W=(1200,7272,6408,-11688,18624,18576,3192)
  n= 30 classes={125} |O|={12,24,48}
       W=(464,-120,488,-296,1088,-2448,-1096)
  n= 29 classes={220} |O|={3,6,12,24,48}
       W=(6384,9384,14280,17112,18624,21840,23544)
  n= 24 classes={29} |O|={6,12,24,48}
       W=(1008,7208,6216,-12328,18624,18512,2808)
  n= 24 classes={125} |O|={6,12,24,48}
       W=(272,-184,296,-936,1088,-2512,-1480)
  n= 12 classes={220} |O|={1,2,4,6,8,12,24}
       W=(9744,14280,21672,25944,28224,33072,35640)
  n= 10 classes={125} |O|={12,24,48}
       W=(-400,3240,-3640,-1320,1216,-3120,-21000)
  assinaturas_com_multiplicidade_1=0 de 18

[ESTRUTURA_29] as 2 assinaturas das 29, integrais
  n=5  orbitas_da_familia_B_de_T-075_entre_elas=5/5  |O|={1,2,4,6,8}
    W=(-70224,-516120,-556920,1112280,-1843776,-1987440,-353160)
    orbitas=28 221 226 550 563
  n=24  orbitas_da_familia_B_de_T-075_entre_elas=0/24  |O|={6,12,24,48}
    W=(1008,7208,6216,-12328,18624,18512,2808)
    orbitas=37 38 41 45 88 98 100 217 220 222 223 225 231 253 306 346 380 411 431 499 503 512 553 566
  OK    particao_das_29_bate_com_familias_A_e_B_de_T-075: obtido=24+5 esperado=24+5

[ESTRUTURA_TAMANHO] a assinatura e determinada pelo tamanho da orbita?
  |O|=  1: orbitas=  3 assinaturas_distintas=3
  |O|=  2: orbitas=  2 assinaturas_distintas=2
  |O|=  3: orbitas=  4 assinaturas_distintas=4
  |O|=  4: orbitas= 12 assinaturas_distintas=7
  |O|=  6: orbitas= 18 assinaturas_distintas=13
  |O|=  8: orbitas= 22 assinaturas_distintas=7
  |O|= 12: orbitas= 80 assinaturas_distintas=15
  |O|= 24: orbitas=232 assinaturas_distintas=16
  |O|= 48: orbitas=198 assinaturas_distintas=12
  tamanhos_com_mais_de_uma_assinatura=9 de 9

[ESTRUTURA_CRUZA_CLASSE] uma mesma assinatura aparece em mais de uma classe?
  assinaturas_presentes_em_mais_de_uma_classe=0 de 18

[ESTADO] falhas_de_ground_truth=0

[CHECK_INDEPENDENTE] as formas fechadas de T-075 (item F do bundle) reproduzem as 2 assinaturas?
  familia A: W = T_O/|O| = 2*(p-5)*(p-2-2*u^2)      familia B: W = 2*(p-4)*(p-5)*(2*u^2-p)
  com p = u^2 + v^2 e u impar; u derivado por busca, nao digitado:
  p=61:u=5  p=73:u=3  p=89:u=5  p=97:u=9  p=101:u=1  p=109:u=3  p=113:u=7
  OK    familia_A_prevista_bate_com_assinatura_das_24 (7/7 primos): obtido=1008,7208,6216,-12328,18624,18512,2808 esperado=1008,7208,6216,-12328,18624,18512,2808
  OK    familia_B_prevista_bate_com_assinatura_das_5 (7/7 primos): obtido=-70224,-516120,-556920,1112280,-1843776,-1987440,-353160 esperado=-70224,-516120,-556920,1112280,-1843776,-1987440,-353160

[CHECK_D3] teste de sanidade da definicao projetiva D3 sobre entrada sintetica
  OK    D3 colapsa 3 vetores proporcionais e separa o 4o (esperado 2 classes): obtido=2 esperado=2
  OK    D1 mantem os 4 vetores sinteticos separados: obtido=4 esperado=4
  logo D3 nao e degenerada: D3=D1 nas 571 significa que nenhuma
  das 18 assinaturas e multiplo racional de outra, e nao que D3 nao funciona.

[ESTADO_FINAL] falhas_de_ground_truth=0
```

## 5. Resultado

### 5.1 Ramo 2 do critério de morte — não dispara, e foi medido

`violacoes_de_divisibilidade=0` em **3.997** pares `(órbita, primo)` — 571 órbitas × 7
primos —, e **0** em cada uma das cinco classes separadamente. `|O|` divide `T_O`
exatamente em todas as órbitas fora das 29, e também dentro delas.

Isto **confirma a leitura de `OP-250`** por medição direta e independente da que a montagem
fez: ela derivou a divisibilidade da definição mais a constância de `W_S`; eu a verifiquei
aritmeticamente sobre as 3.997 células. O ramo 2 não pode disparar, e agora não disparou.

Quantidade exata: `violacoes` é a contagem absoluta de células `(órbita, primo)` em que
`T_O mod |O| ≠ 0`, não uma densidade.

### 5.2 Ramo 1 do critério de morte — contagem bruta, por classe

Contagem **bruta** primeiro, limiar depois, como o CONFLITO 4 mandou:

| grupo | órbitas | D1 | D2 | D3 |
|---|---|---|---|---|
| 220 — fecham o gate; polinómio só em `p` | 220 | 5 | 5 | 5 |
| 29 — fecham; dependem de `u`; modelo exato | 29 | **2** | 2 | 2 |
| 190 — falham o gate; modelo exato com `u` | 190 | 4 | 4 | 4 |
| 7 — fecham; sem modelo exato | 7 | 1 | 1 | 1 |
| 125 — falham; sem modelo exato | 125 | 6 | 6 | 6 |
| fora das 29, dentro das 439 do Objetivo (220+190) | 410 | **9** | 9 | 9 |
| fora das 29, todas as 571 da tabela (220+190+7+125) | 542 | **16** | 16 | 16 |
| as 571 inteiras | 571 | 18 | 18 | 18 |

As **125** estão medidas e reportadas em separado, como a montagem determinou: elas não
aparecem na `tarefa.md` nem nas 439 do Objetivo, mas têm `T_O` e `|O|` medidos na mesma
tabela e portanto `T_O/|O|` é computável nelas.

### 5.3 Aplicação do limiar 8 — o ramo 1 **dispara**

- fora das 29, dentro das 439 do Objetivo: `D1 = 9`, que é **maior que 8** → dispara;
- fora das 29, em todas as 571 da tabela: `D1 = 16`, que é **maior que 8** → dispara.

Pela letra do critério pré-registrado, **a tarefa falha pelo critério de morte**. O limiar
foi aplicado depois da contagem bruta e sobre a definição primária declarada antes de medir;
a contagem sobrevive intacta a quem discorde do 8, que é o ponto do CONFLITO 4.

### 5.4 A reprodução de A1 de T-075 confere

`assinaturas_distintas_nas_29 (D1): obtido=2 esperado=2`. A medida que originou esta tarefa
reproduz na minha leitura. Não há desacordo com `T-075` a resolver antes de estender.

A partição das 29 em `24 + 5` coincide exatamente com as famílias A e B que `T-075` mediu, e
as 5 são precisamente as órbitas `28, 221, 226, 550, 563` que o item (F) do bundle nomeia.

### 5.5 Conferência independente pelas formas fechadas

As formas fechadas de `T-075` (item F do bundle) preveem as duas assinaturas sem passar pela
tabela `(A)`, e batem em **7/7** primos:

- família A: `W = T_O/|O| = 2·(p−5)·(p−2−2u²)` → `1008,7208,6216,-12328,18624,18512,2808`;
- família B: `W = 2·(p−4)·(p−5)·(2u²−p)` → `-70224,-516120,-556920,1112280,-1843776,-1987440,-353160`.

com `p = u² + v²` e `u` ímpar, `u` derivado por busca no programa e não digitado
(`p=61:u=5 p=73:u=3 p=89:u=5 p=97:u=9 p=101:u=1 p=109:u=3 p=113:u=7`). As duas previsões
igualam as duas assinaturas observadas, termo a termo.

Isto é conferência de caminho independente: se eu tivesse errado a junção, a divisão ou a
ordem das colunas, estas duas igualdades de 7 termos não fechariam.

## 6. Anomalias, reportadas antes de interpretar (secção 7 do papel)

### A1 — o limiar é cruzado pelo agrupamento, não pela dispersão de nenhuma classe

- **esperado:** que "mais de 8 assinaturas fora das 29" indicasse dispersão nas órbitas de
  fora, no sentido do texto do critério;
- **observado:** **nenhuma classe isolada chega a 8.** Os máximos são 220→5, 190→4, 125→6,
  7→1, 29→2. O maior valor por classe é **6**. O 9 aparece só ao unir 220 com 190, e o 16 só
  ao unir as quatro classes de fora;
- **por que é estranho:** o critério mede uma contagem sobre um conjunto-união, e a união de
  conjuntos disjuntos de assinaturas soma as contagens quase exatamente (5+4=9; 5+4+1+6=16).
  O número que dispara é, nesta medição, aditivo por construção — ele cresce com o número de
  classes agrupadas, não com a dispersão dentro delas;
- **teste que distingue bug de fenómeno:** contar assinaturas partilhadas entre classes. Se
  as classes partilhassem assinaturas, a união seria sub-aditiva e a leitura mudaria.
  **Medido: `assinaturas_presentes_em_mais_de_uma_classe = 0 de 18`.** As classes têm
  conjuntos de assinaturas dois a dois disjuntos, e a aditividade é exata.

**Não interpreto isto.** Dizer se o critério deveria ter contado por classe ou por união é
juízo sobre o critério, não medição, e o critério é pré-registrado — critério escrito depois
de ver o resultado não é critério. Registro a medição e proponho a oportunidade
correspondente na `propostas.md`.

### A2 — nenhuma assinatura tem multiplicidade 1

`assinaturas_com_multiplicidade_1 = 0 de 18`. A distribuição não tem cauda: a assinatura
menos frequente das 571 aparece em **5** órbitas (a família B das 29). Isto não era pedido e
não era esperado por nada no bundle.

### A3 — a assinatura não é determinada pelo tamanho da órbita

`tamanhos_com_mais_de_uma_assinatura = 9 de 9`. Cada um dos 9 tamanhos observados
(`|O| ∈ {1,2,3,4,6,8,12,24,48}`) carrega mais de uma assinatura; `|O|=24` carrega 16 das 18.
Na direção oposta, uma mesma assinatura aparece em vários tamanhos — a mais frequente
(`n=108`) aparece em `|O| ∈ {4,6,8,12,24,48}`.

Este é o ponto que a secção 7 abaixo tem de resolver contra o portão de precedência.

### A4 — `D1`, `D2` e `D3` coincidem em todos os grupos

Nenhuma das 18 assinaturas é o negativo de outra, nem múltiplo racional de outra. Verifiquei
que `D3` não é degenerada com um teste de sanidade sobre entrada sintética: sobre 4 vetores
onde 3 são proporcionais entre si, `D3` colapsa em 2 classes e `D1` mantém 4. Logo
`D3 = D1` nas 571 é informação sobre os dados, não defeito da definição.

## 7. O portão de precedência por FORMA — reproduzo o red team, não o contradigo

A montagem obriga a resolver isto explicitamente, e é o ponto mais importante deste
documento.

O lab vizinho já perguntou "o valor orbital depende apenas do tamanho da órbita?" e
respondeu **não**, duas vezes, com red team registado (`validacao_perfil_valores_orbitas_A.py`,
`validacao_orbitas_par_misto_MA.py` `[LIDO — cópias congeladas no bundle bce86169: docstring e
resultado verbatim transcritos nas instruções da montagem]`; `LOG.md:959` `[LIDO — só a linha
959, citada verbatim nas instruções da montagem; o corpo de LOG.md não estava no bundle e não
foi lido]`). Medi colapso no objeto de T-076. As duas
coisas parecem opostas e **não são**, porque não são a mesma proposição:

- nas fontes acima, o vizinho refutou **"o valor orbital é determinado pelo tamanho"** — isto é, `|O| ↦ valor`
  seria função. **Isto reproduz-se no meu objeto e eu medi:** A3 acima mostra que `|O|` não
  determina a assinatura em nenhum dos 9 tamanhos. Neste ponto eu **reproduzo o red team
  anterior, não descubro nada**;
- o que medi é outra proposição: `|O|` é **fator exato** de `T_O`, e o quociente `W` é que
  carrega a aritmética. Fator não é determinante. Os três arquivos do lab vizinho congelados
  no bundle bce86169 (`validacao_perfil_valores_orbitas_A.py`,
  `validacao_orbitas_par_misto_MA.py`, `pesquisa/estado.md`) não testam o quociente
  `[LIDO — nos três, pela busca de RC-T-076 achado 1: 4 linhas, todas sobre "determinado por
  tamanho", nenhuma sobre o quociente; em pesquisa/estado.md reconferido na volta de
  2026-09-26 por busca-literal.js, 0 ocorrências de quocient/dividid/por tamanho/tamanho da
  orbita, com controle positivo]`. `LOG.md` (900.264 B `[relato: instruções da montagem de 2026-08-20 e RC-T-076 achado 1; tamanho não remedido nesta volta; segundo o evento 000016, o arquivo não existe mais em fontes-legadas/]`) não estava no bundle e não foi lido, e
  o restante do lab não foi lido: sobre o lab inteiro esta entrega não afirma nada.

Portanto: **não há divergência a explicar, e eu não afirmo que o objeto vizinho se comporta
ao contrário.** Pela regra de leitura conservadora, a leitura que não promove prevalece, e
ela é esta: o colapso que medi é o colapso do **resíduo depois de fatorar `|O|`**, e é
consequência aritmética da definição de `T_O` mais a constância de `W_S` que `T-053` mediu —
o CONFLITO 1 — e não um fenómeno novo sobre tamanhos de órbita.

O portão por símbolo registou ausência de precedente. Não cito essa ausência como prova de
originalidade e não afirmo ineditismo nenhum neste documento.

## 8. A anomalia A1 de T-075 tem explicação na fonte

`T-075` escreveu, na secção 5 do seu resultado: *"E estranho porque o tamanho da orbita nao
e quantidade aritmetica — e mesmo assim divide exatamente."*

**Não é estranho, e a estranheza era artefato de bundle incompleto.** `T_O` é, por
definição, a soma de `W_S(p)` sobre os membros da órbita
(`gate_orbitas_s1_311.js:258`), e `W_S(p)` é constante na órbita
(`saida_gate_orbitas_s1_311.txt:22-23`, `violacoes=0` em 114.688 pares). Uma soma de `|O|`
cópias do mesmo inteiro é divisível por `|O|`: a divisão exata é identidade, não coincidência.
O bundle de `T-075` não continha — e não podia conter — `gate_orbitas_s1_311.js`, por
`OP-141` e `OP-174`, ambas abertas; o executor de `T-075` não tinha como ler a definição.

Registro isto porque a montagem o exige e porque o achado é do processo, não da pessoa:
**não é crítica ao executor anterior**, é medição de uma lacuna de bundle que duas
oportunidades já nomeiam.

Pelo mesmo motivo, o fator `|O|` explícito nas duas famílias fechadas do item (F) **não é
confirmação independente** da divisibilidade: é a mesma identidade vista pelo lado da forma
fechada. Não a conto como segunda evidência.

## 9. Classificação da saída (secção 8 do papel)

- **estado de execução: `falhou`** — e no sentido preciso da secção 8: a execução **não**
  satisfez o critério pré-registrado. O ramo 1 disparou (`D1 = 9 > 8` nas 410 do Objetivo;
  `D1 = 16 > 8` nas 542 da tabela). A tarefa mediu exatamente o que prometia medir, e o
  efeito, no limiar que ela própria fixou antes de olhar, não estava lá. Isto é **resultado**,
  não erro: nenhuma execução foi inválida e nenhuma conferência de ground truth falhou
  (`falhas_de_ground_truth=0`, 20 conferências);
- **rigor alcançado: R2**, e o que ele qualifica é **aritmética sobre os números congelados
  de `T-053`** — divisibilidade exata e contagem exata de tuplas de inteiros, sem ajuste,
  sem tolerância e sem grau de liberdade. **Não é fato sobre `c4(Γ_e)`**, e a secção 10
  registra o que cai junto se a enumeração de `T-053` cair.

`falhou` aqui é o **estado de execução** do vocabulário científico
(`nao_executado | executando | passou | falhou | inconclusivo | erro`). Não é o estado
operacional terminal `falhou` da máquina de tarefas, que se alcança a partir de `em_revisao`
e é decisão do `revisor-critico` sobre mérito, não minha. Entrego em `resultado_entregue`.

**Não promovo conclusão.** Não afirmo que o colapso é estrutura nem que é artefato: as duas
leituras exigem um mecanismo que esta tarefa não mede, e a montagem pré-registrou exatamente
essa restrição. O que este documento estabelece é: *a contagem, nesta definição, é 9 nas 410
e 16 nas 542; a definição está declarada; e nenhuma classe isolada passa de 6.*

**Modelo nulo:** a dispensa registada pela montagem continua válida, e verifiquei a condição
que a reativaria. Não introduzi ajuste, não introduzi tolerância numérica, e **não afirmo em
lugar nenhum "poucas assinaturas para tantas órbitas"** — reporto contagens absolutas de
tuplas distintas, que é uma quantidade exata sobre inteiros congelados. Onde o número de
assinaturas aparece ao lado do número de órbitas, é justaposição de duas contagens
absolutas, não uma razão nem uma afirmação de improbabilidade.

## 10. Limitações e o que ficou fora do escopo

1. **Todo número de entrada vem de `T-053`, que está em `em_revisao` com `RC-T-053`
   (severidade `maior`) aberta contra ela.** Se a enumeração das 571 órbitas cair, tudo
   acima cai junto. Este resultado é aritmética *sobre* aquela enumeração, não verificação
   dela: não reenumerei órbitas, não recomputei `T_O` e não toquei em `c4(Γ_e)`;
2. **`OP-239` mede que a forma `T_O = c(p−5)(p−2−2u²)` vale para 24 das 29, não para 29.**
   Minha medição é consistente com isso e independente dela: as 29 partem-se em `24 + 5` e
   as 5 têm assinatura própria. Não arbitrei `OP-239`;
3. **Não arbitrei `OP-236`.** Medi sobre a partição congelada em 5 classes, que é objetiva,
   e não sobre o rótulo "anti-R-13". Se a leitura de `OP-236` mudar, as contagens por classe
   desta tabela não mudam — só muda qual delas se chama "as 29";
4. **7 primos, todos ≥ 61 e ≤ 113.** A "assinatura" é um objeto de 7 coordenadas. Nada aqui
   diz o que acontece em `p` fora deste conjunto, e duas órbitas com a mesma assinatura nos
   7 podem separar-se no oitavo primo. A contagem é um **piso** do número de classes reais,
   nunca um teto;
5. **Não medi mecanismo.** Por que `W` assume 18 valores e não outro número, e por que as
   classes têm assinaturas disjuntas, está fora do escopo desta tarefa;
6. **A órbita de grau 0** existe nas 572 de `T-053` e não nas 571 das tabelas (A) e (B).
   Nenhuma contagem minha é 572; não a medi porque ela não vai ao gate;
7. **Não escrevi fora da `outbox/`.** Não toquei em `obsidian/`, `legacy/`,
   `research/governanca/`, e não reclassifiquei `C-074`.

## 11. Código integral

`scratchpad/T076/analise.js`, verbatim. Os dois `.csv` de entrada são as tabelas (A) e (B)
de `bundle/instrucoes.md`, extraídas sem alteração.

```javascript
"use strict";
// T-076 - contagem de assinaturas distintas de T_O/|O| nos 7 primos do gate.
// Entradas: as duas tabelas congeladas verbatim em bundle/instrucoes.md, (A) e (B).
// Todo numero da saida sai deste script. Nenhum valor e digitado a mao.
const fs = require("node:fs");
const path = require("node:path");
const DIR = __dirname;
const PRIMOS = [61, 73, 89, 97, 101, 109, 113];

function parseCsv(file) {
  const linhas = fs.readFileSync(path.join(DIR, file), "utf8").trim().split(/\r?\n/);
  const cab = linhas[0].split(",").map((s) => s.replace(/^"|"$/g, ""));
  return linhas.slice(1).map((l) => {
    const campos = l.split(",").map((s) => s.replace(/^"|"$/g, ""));
    const o = {};
    cab.forEach((c, i) => { o[c] = campos[i]; });
    return o;
  });
}

const A = parseCsv("gate.csv");
const B = parseCsv("modelo.csv");

const falhas = [];
function checa(rotulo, obtido, esperado) {
  const ok = String(obtido) === String(esperado);
  if (!ok) falhas.push(rotulo);
  console.log("  " + (ok ? "OK   " : "FALHA") + " " + rotulo + ": obtido=" + obtido + " esperado=" + esperado);
  return ok;
}

console.log("[GROUND_TRUTH] conferencia contra valores tabelados no bundle, antes de qualquer resultado novo");
checa("linhas_gate_orbitas_s1_311.csv", A.length, 571);
checa("linhas_modelo_p_u2.csv", B.length, 571);

const porOrbita = new Map(B.map((r) => [r.orbita, r]));
let semPar = 0, tamDiverge = 0, tamZero = 0, naoInteiro = 0;
for (const a of A) {
  const b = porOrbita.get(a.orbita);
  if (!b) { semPar++; continue; }
  if (a.tamanho_orbita !== b.tamanho) tamDiverge++;
  if (Number(a.tamanho_orbita) === 0) tamZero++;
  for (const p of PRIMOS) if (!/^-?\d+$/.test(a["T_" + p])) naoInteiro++;
}
checa("juncao_sem_par_no_gate", semPar, 0);
checa("juncao_tamanho_divergente", tamDiverge, 0);
checa("gate_tamanho_orbita_zero", tamZero, 0);
checa("gate_celulas_T_nao_inteiras (7 col x 571 linhas)", naoInteiro, 0);

function classe(b) {
  return b.fecha_no_gate + "|modelo_exato=" + b.modelo_exato + "|depende_de_u=" + b.depende_de_u;
}
const CLASSES = {
  "FECHA|modelo_exato=true|depende_de_u=false": { nome: "220 (fecham o gate; polinomio so em p)", esperado: 220 },
  "FECHA|modelo_exato=true|depende_de_u=true":  { nome: "29 (fecham; dependem de u; modelo exato)", esperado: 29 },
  "FALHA|modelo_exato=true|depende_de_u=true":  { nome: "190 (falham o gate; modelo exato com u)", esperado: 190 },
  "FECHA|modelo_exato=false|depende_de_u=null": { nome: "7 (fecham; sem modelo exato)", esperado: 7 },
  "FALHA|modelo_exato=false|depende_de_u=null": { nome: "125 (falham; sem modelo exato)", esperado: 125 },
};
const contagem = new Map();
for (const b of B) contagem.set(classe(b), (contagem.get(classe(b)) || 0) + 1);
for (const k of Object.keys(CLASSES)) checa("classe " + CLASSES[k].nome, contagem.get(k) || 0, CLASSES[k].esperado);
checa("classes_distintas_encontradas", contagem.size, 5);

console.log("");
console.log("[RAMO_2_DIVISIBILIDADE] |O| divide T_O exatamente? (ramo 2 do criterio de morte)");
const registros = [];
let violacoesGlobais = 0;
for (const a of A) {
  const b = porOrbita.get(a.orbita);
  const tam = BigInt(a.tamanho_orbita);
  const T = PRIMOS.map((p) => BigInt(a["T_" + p]));
  const viola = T.filter((t) => t % tam !== 0n).length;
  violacoesGlobais += viola;
  registros.push({
    orbita: a.orbita, grau: Number(a.grau), tamanho: Number(a.tamanho_orbita),
    classe: classe(b), status_gate: a.status_gate,
    W: T.map((t) => t / tam), violacoes: viola,
  });
}
const paresChecados = A.length * PRIMOS.length;
checa("pares_(orbita,primo)_checados", paresChecados, 571 * 7);
console.log("  violacoes_de_divisibilidade=" + violacoesGlobais + " em " + paresChecados + " pares (571 orbitas x 7 primos)");
for (const k of Object.keys(CLASSES)) {
  const g = registros.filter((r) => r.classe === k);
  console.log("  classe " + CLASSES[k].nome + ": orbitas=" + g.length +
    " violacoes=" + g.reduce((s, r) => s + r.violacoes, 0));
}

function bgcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }
const DEFS = {
  D1: {
    desc: "tupla ordenada exata dos 7 inteiros T_O/|O| em p=61,73,89,97,101,109,113",
    f: (r) => r.W.join(","),
  },
  D2: {
    desc: "D1 a menos de sinal global: escolhe entre v e -v a menor lexicograficamente",
    f: (r) => { const a = r.W.join(","), b = r.W.map((x) => -x).join(","); return a < b ? a : b; },
  },
  D3: {
    desc: "D1 projetiva: cada termo dividido pelo primeiro termo nao nulo, como razao exata reduzida",
    f: (r) => {
      const k = r.W.find((x) => x !== 0n);
      if (k === undefined) return "ZERO";
      return r.W.map((x) => {
        const ax = x < 0n ? -x : x, ak = k < 0n ? -k : k;
        const g = bgcd(ax, ak) || 1n;
        let n = x / g, d = k / g;
        if (d < 0n) { n = -n; d = -d; }
        return n + "/" + d;
      }).join(",");
    },
  },
};
function assinaturas(grupo, def) { return new Set(grupo.map(DEFS[def].f)).size; }

console.log("");
console.log("[GROUND_TRUTH_A1] reproducao da anomalia A1 de T-075 antes de estender");
const g29 = registros.filter((r) => r.classe === "FECHA|modelo_exato=true|depende_de_u=true");
checa("assinaturas_distintas_nas_29 (D1)", assinaturas(g29, "D1"), 2);

console.log("");
console.log("[RAMO_1_CONTAGEM] assinaturas distintas de T_O/|O|, contagem BRUTA por classe");
console.log("  o limiar 8 e aplicado depois, em bloco separado (CONFLITO 4: o 8 nao tem proveniencia)");
for (const d of Object.keys(DEFS)) console.log("  " + d + " = " + DEFS[d].desc);
const grupos = [];
for (const k of Object.keys(CLASSES)) {
  grupos.push({ rotulo: CLASSES[k].nome, classe: true, itens: registros.filter((r) => r.classe === k) });
}
grupos.push({
  rotulo: "fora das 29, dentro das 439 do Objetivo (220+190)", classe: false,
  itens: registros.filter((r) => r.classe === "FECHA|modelo_exato=true|depende_de_u=false" ||
                                 r.classe === "FALHA|modelo_exato=true|depende_de_u=true"),
});
grupos.push({
  rotulo: "fora das 29, todas as 571 da tabela (220+190+7+125)", classe: false,
  itens: registros.filter((r) => r.classe !== "FECHA|modelo_exato=true|depende_de_u=true"),
});
grupos.push({ rotulo: "as 571 inteiras", classe: false, itens: registros });

const larg = Math.max.apply(null, grupos.map((g) => g.rotulo.length));
console.log("");
console.log("  " + "grupo".padEnd(larg) + " | orbitas |   D1 |   D2 |   D3");
console.log("  " + "-".repeat(larg) + "-+---------+------+------+-----");
for (const g of grupos) {
  console.log("  " + g.rotulo.padEnd(larg) + " | " + String(g.itens.length).padStart(7) + " | " +
    ["D1", "D2", "D3"].map((d) => String(assinaturas(g.itens, d)).padStart(4)).join(" | "));
}

console.log("");
console.log("[APLICACAO_DO_LIMIAR_8] so agora, sobre a contagem bruta acima, na definicao primaria D1");
for (const g of grupos) {
  if (g.rotulo.indexOf("fora das 29") !== 0) continue;
  const n = assinaturas(g.itens, "D1");
  console.log("  " + g.rotulo + ": D1=" + n + (n > 8 ? "  -> MAIOR que 8: ramo 1 DISPARA" : "  -> nao maior que 8: nao dispara"));
}

console.log("");
console.log("[ESTRUTURA] assinaturas D1 nas 571, por multiplicidade decrescente");
const hist = new Map();
for (const r of registros) {
  const k = DEFS.D1.f(r);
  if (!hist.has(k)) hist.set(k, []);
  hist.get(k).push(r);
}
const ord = Array.from(hist.entries()).sort((a, b) => b[1].length - a[1].length);
console.log("  assinaturas_distintas_nas_571=" + ord.length);
console.log("  as 12 mais frequentes:");
for (const par of ord.slice(0, 12)) {
  const v = par[1];
  const cls = Array.from(new Set(v.map((r) => CLASSES[r.classe].nome.split(" ")[0]))).join(",");
  const tam = Array.from(new Set(v.map((r) => r.tamanho))).sort((a, b) => a - b).join(",");
  console.log("  n=" + String(v.length).padStart(3) + " classes={" + cls + "} |O|={" + tam + "}");
  console.log("       W=(" + par[0] + ")");
}
const cauda = ord.filter((p) => p[1].length === 1).length;
console.log("  assinaturas_com_multiplicidade_1=" + cauda + " de " + ord.length);

console.log("");
console.log("[ESTRUTURA_29] as 2 assinaturas das 29, integrais");
const h29 = new Map();
for (const r of g29) { const k = DEFS.D1.f(r); if (!h29.has(k)) h29.set(k, []); h29.get(k).push(r); }
const B5 = { 28: 1, 221: 1, 226: 1, 550: 1, 563: 1 };
for (const par of h29.entries()) {
  const v = par[1];
  const orb = v.map((r) => r.orbita);
  const nB = orb.filter((o) => B5[o]).length;
  console.log("  n=" + v.length + "  orbitas_da_familia_B_de_T-075_entre_elas=" + nB + "/" + v.length +
    "  |O|={" + Array.from(new Set(v.map((r) => r.tamanho))).sort((a, b) => a - b).join(",") + "}");
  console.log("    W=(" + par[0] + ")");
  console.log("    orbitas=" + orb.join(" "));
}
checa("particao_das_29_bate_com_familias_A_e_B_de_T-075",
  Array.from(h29.values()).map((v) => v.length).sort((a, b) => b - a).join("+"), "24+5");

console.log("");
console.log("[ESTRUTURA_TAMANHO] a assinatura e determinada pelo tamanho da orbita?");
const porTam = new Map();
for (const r of registros) {
  if (!porTam.has(r.tamanho)) porTam.set(r.tamanho, new Set());
  porTam.get(r.tamanho).add(DEFS.D1.f(r));
}
let tamComMuitas = 0;
const tams = Array.from(porTam.entries()).sort((a, b) => a[0] - b[0]);
for (const par of tams) {
  if (par[1].size > 1) tamComMuitas++;
  console.log("  |O|=" + String(par[0]).padStart(3) +
    ": orbitas=" + String(registros.filter((r) => r.tamanho === par[0]).length).padStart(3) +
    " assinaturas_distintas=" + par[1].size);
}
console.log("  tamanhos_com_mais_de_uma_assinatura=" + tamComMuitas + " de " + porTam.size);

console.log("");
console.log("[ESTRUTURA_CRUZA_CLASSE] uma mesma assinatura aparece em mais de uma classe?");
let cruzam = 0;
for (const par of ord) {
  const cls = new Set(par[1].map((r) => r.classe));
  if (cls.size > 1) cruzam++;
}
console.log("  assinaturas_presentes_em_mais_de_uma_classe=" + cruzam + " de " + ord.length);

console.log("");
console.log("[ESTADO] falhas_de_ground_truth=" + falhas.length + (falhas.length ? " -> " + falhas.join("; ") : ""));

console.log("");
console.log("[CHECK_INDEPENDENTE] as formas fechadas de T-075 (item F do bundle) reproduzem as 2 assinaturas?");
console.log("  familia A: W = T_O/|O| = 2*(p-5)*(p-2-2*u^2)      familia B: W = 2*(p-4)*(p-5)*(2*u^2-p)");
console.log("  com p = u^2 + v^2 e u impar; u derivado por busca, nao digitado:");
const U = {};
for (const p of PRIMOS) {
  for (let u = 1; u * u < p; u += 2) {
    const v2 = p - u * u, v = Math.round(Math.sqrt(v2));
    if (v * v === v2) { U[p] = u; break; }
  }
}
console.log("  " + PRIMOS.map((p) => "p=" + p + ":u=" + U[p]).join("  "));
const prevA = PRIMOS.map((p) => BigInt(2 * (p - 5) * (p - 2 - 2 * U[p] * U[p]))).join(",");
const prevB = PRIMOS.map((p) => BigInt(2 * (p - 4) * (p - 5) * (2 * U[p] * U[p] - p))).join(",");
const obsA = Array.from(h29.entries()).find((e) => e[1].length === 24)[0];
const obsB = Array.from(h29.entries()).find((e) => e[1].length === 5)[0];
checa("familia_A_prevista_bate_com_assinatura_das_24 (7/7 primos)", prevA, obsA);
checa("familia_B_prevista_bate_com_assinatura_das_5 (7/7 primos)", prevB, obsB);

console.log("");
console.log("[CHECK_D3] teste de sanidade da definicao projetiva D3 sobre entrada sintetica");
const sint = [
  { W: [2n, 4n, 6n, 8n, 10n, 12n, 14n] },
  { W: [1n, 2n, 3n, 4n, 5n, 6n, 7n] },
  { W: [-3n, -6n, -9n, -12n, -15n, -18n, -21n] },
  { W: [1n, 2n, 3n, 4n, 5n, 6n, 8n] },
];
checa("D3 colapsa 3 vetores proporcionais e separa o 4o (esperado 2 classes)", assinaturas(sint, "D3"), 2);
checa("D1 mantem os 4 vetores sinteticos separados", assinaturas(sint, "D1"), 4);
console.log("  logo D3 nao e degenerada: D3=D1 nas 571 significa que nenhuma");
console.log("  das 18 assinaturas e multiplo racional de outra, e nao que D3 nao funciona.");

console.log("");
console.log("[ESTADO_FINAL] falhas_de_ground_truth=" + falhas.length + (falhas.length ? " -> " + falhas.join("; ") : ""));
```

## 12. Errata datada — volta de 2026-09-26 (conserto de OP-257)

Executor `agente-2`, bundle `bundle:4bc8bc80-256e-4376-a48b-b873e40463d7`, escopo = evento
000016 (reescopo do diretor). As secções 0–11 acima são a entrega de 2026-08-20 e continuam
referindo-se ao bundle `bce86169`; nenhuma medição, tabela, `sha256`, comando ou conclusão
delas mudou.

O que mudou, e só isto (secção 7):

1. a frase *"O vizinho nunca testou o quociente."* (antiga linha 358) foi recuada para os três
   arquivos do lab vizinho congelados no bundle `bce86169`, com marcador de profundidade de
   leitura ao lado, e com a declaração explícita de que `LOG.md` e o restante do lab não
   foram lidos e de que esta entrega não afirma nada sobre o lab inteiro;
2. a citação do red team no parágrafo de abertura da secção 7 ganhou marcadores `[LIDO — ...]`
   (as duas validações: docstring e resultado transcritos nas instruções da montagem;
   `LOG.md:959`: só a linha citada verbatim), e o primeiro item passou a dizer *"nas fontes
   acima"*, restringindo o escopo da refutação atribuída ao vizinho.

Verificação no arquivo final, pelo critério de morte de `OP-257`:
`node research/ferramentas/busca-literal.js buscar` com as consultas `nunca testou`,
`não trata`, `nao trata`, `não cita`, `nao cita`, `não cobre`, `nao cobre`, `o vizinho não`,
`o vizinho nao`, `O vizinho não`, `O vizinho nao`, `O vizinho nunca`, sobre este arquivo e
sobre a cópia congelada `bundle/arquivos/research/tarefas/T-076/outbox/resultado.md`, com
o termo conhecido `O vizinho nunca testou` como caso positivo na cópia congelada. Duas
rodadas: (a) antes de esta secção 12 existir, com controle positivo declarado em
`--controle`: **0 hits neste arquivo** e 2 hits na cópia congelada (linha 358,
`nunca testou` e `O vizinho nunca`), controle reencontrado; (b) depois de escrita esta
secção, mesmo comando sobre o arquivo final: 20 hits no total, 2 na cópia congelada (linha
358) e 18 neste arquivo, **todos na secção 12** (menor linha com hit: 728; hits antes da linha 719, onde a
secção 12 começa: 0) — são as próprias consultas e a frase antiga citadas entre aspas ou
crases aqui, não afirmações. Com hits, a ferramenta devolve `controle_positivo: null`; o
caso positivo da rodada (b) é o próprio hit da cópia congelada na linha 358.

Achados 2 (`maior`) e 3 (`menor`) de `RC-T-076` **não** foram tocados nesta volta: são
opcionais no escopo do evento 000016 e pedem reescrita de escopo em A1/A2 e na secção 5.5,
o que não é recuo de uma linha.
