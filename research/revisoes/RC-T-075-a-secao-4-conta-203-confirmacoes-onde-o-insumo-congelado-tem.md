---
id: RC-T-075
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-075
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# RC-T-075 — a secao 4 conta 203 confirmacoes onde o insumo congelado tem 2 formas distintas apos normalizar por |O|, e as duas formas fechadas sao reescrita algebrica exata desses 2 vetores, nao medicao independente

## Contrato e execução

**O que a entrega promete afirmar.** Que as formas fechadas medidas em `T-053` para 29 orbitas
de `c4(Gamma_e)` ou sao algebricamente redutiveis a `c4(P_p)` de `C-074`, ou sao objeto
distinto. Declara execucao `falhou` pela segunda metade do criterio de morte pre-registrado,
rigor **R2**, e conclui *"sao objetos distintos e a colisao e so de metodo"*, com ressalva de
que a colisao e mais funda do que "metodo" porque as tres formas dependem do mesmo invariante
aritmetico `u_C` com o mesmo grau 1.

**O que o artefato de fato mede.** Reexecutei `outbox/codigo/verifica.js` (exit 0, 0 falhas) e
a saida e **byte-identica** a `outbox/tabelas/saida_verificacao.txt`. Refiz por aritmetica
propria, em inteiros exatos, os blocos 0, 1, 2, 4 e 6, e **nenhum numero da entrega diverge**.
O ground truth existe e vem primeiro: `c4` do preprint reproduz contagem direta de 4-cliques em
11/11 primos. A conclusao central — nao existe `lambda(p) != 0` que leve `c4(P_p)` em nenhuma
das duas familias — esta correta como escrita, e o invariante `rho` que a sustenta e de fato
invariante sob a normalizacao que a entrega declara usar.

**A lacuna.** Ela e de **escopo de evidencia**, nao de aritmetica. A entrega reporta suas
verificacoes por contagem de instancias — *"29/29 orbitas, 7/7 primos"*, *"12/12 nos primos
cegos"*, *"11/11"* duas vezes — e essas contagens leem como confirmacoes independentes. Nao
sao. O insumo congelado contem **9 vetores de coeficiente distintos** entre as 29 orbitas e,
depois de dividir por `|O|`, **2 classes**; as duas formas fechadas da secao 4 sao reescrita
algebrica **exata** desses 2 vetores, verificavel sem dado nenhum. A entrega reconhece o limite
em `8.2` e `8.3` em termos de *underdetermination* e de peso dos primos cegos, mas o corpo
continua contando instancias, e a secao 5 promove uma consequencia algebrica da secao 4 a
anomalia independente.

Alem disso, dois instrumentos que o papel torna **obrigatorios** nao aparecem: o gate de
tautologia (papel secao 3) e a construcao explicita da explicacao rival (papel secao 6).
Executei os dois; ver `## Explicação rival` e `## O que não caiu`.

## Achados

### 1 — `maior` — a contagem de confirmacoes e de repeticoes, nao de formas independentes

**Medido** (aritmetica propria, sobre o mesmo vetor `ORBITAS` embutido em `verifica.js`):

| | contado pela entrega | distinto de fato |
|---|--:|--:|
| vetores de coeficiente nas 29 orbitas | 29 | **9** |
| classes apos dividir por `\|O\|` | (nao reportado) | **2** |
| igualdades da secao 4 (`29 x 7`) | 203 | **2 identidades**, avaliadas 203 vezes |
| grafias de `c4` conferidas na secao 2 | 2 (`11/11` cada) | **1** |
| valores cegos da secao 4 | 12 | **8** de forma nova + 4 reafirmacoes |

As duas classes normalizadas sao `[20,-14,20,2,-4,0]` (familia A) e
`[0,-40,80,18,-36,0,-2,4,0,0]` (familia B). Expandi as duas formas fechadas a mao e elas
coincidem **termo a termo** com os vetores congelados — para `|O| = 48`,
`-2*48*(p-5)*(u_C+2)` da exatamente `[960,-672,960,96,-192,0]`; para `|O| = 6`,
`2*6*(p-4)*(p-5)*u_C` da exatamente `[0,-240,480,108,-216,0,-12,24,0,0]`. Sao **identidades
polinomiais**, nao ajustes: reproduzem os 203 valores porque *tem* de reproduzir.

As duas grafias de `c4` da secao 2 coincidem em **400/400** pares `(a,b)` arbitrarios, primos
ou nao (`(p-9)^2 - 4b^2` e `p^2-20p+81+2u` sao a mesma expressao sob `p = a^2+b^2`,
`u = a^2-b^2`): o `11/11` vale uma vez, nao duas. E nos primos cegos, os quatro valores da
orbita 38 sao **exatamente metade** dos da orbita 37 em 4/4 primos (`|O|` 24 contra 48, mesma
classe A): o teste cego cobre 2 classes, nao 3 orbitas independentes.

**Isto nao derruba a conclusao.** Derruba o tamanho do lastro declarado. A frase da secao 4
*"cobrindo uma orbita de cada familia"* tambem esta errada de fato: sao 1 de B e 2 de A.

**Menor conserto:** trocar as contagens de instancia por contagens de forma — "2 formas
distintas apos normalizar por `|O|`, instanciadas em 29 orbitas x 7 primos", "8 valores de
forma nova nos 4 primos cegos, mais 4 reafirmacoes de proporcionalidade a `|O|`", "1 grafia
conferida contra forca bruta, 11/11" — e dizer na secao 4 que as formas fechadas sao reescrita
algebrica exata dos vetores congelados. Nenhum numero muda; muda o que eles medem.

### 2 — `menor` — a anomalia A1 e a secao 4 reescrita, e a tarefa derivada herdou o enquadramento

A secao 5 reporta A1 — *"as 29 formas colapsam em EXATAMENTE 2 depois de dividir por `|O|`.
Esperado: 29 formas independentes (...). Observado: duas. E estranho"* — como achado
independente. Mas a secao 4, duas paginas antes, ja estabeleceu `T_O = |O| * f_A(p)` e
`T_O = |O| * f_B(p)`. Dado isso, `T_O/|O|` assume exatamente 2 valores **por construcao**.
Recomputei as assinaturas usando **so** as formas fechadas da secao 4, sem tocar nos valores
medidos: **2**. O bloco 7 mede a secao 4.

O conteudo real — `|O|` divide `T_O` exatamente, e `|O|` nao e quantidade aritmetica — e
legitimo e ja esta na fatoracao da secao 4. O que nao se sustenta e apresenta-lo como segunda
observacao surpreendente. Isso importa porque a proposta que confirmei como **T-076** nasce
desse enquadramento; a pergunta que ela faz (*colapsa fora das 29?*) continua aberta e
legitima, e so a premissa precisa da correcao.

**Menor conserto:** em A1, escrever que o colapso em 2 e consequencia algebrica da fatoracao da
secao 4, e que o fato bruto e a divisibilidade exata por `|O|`. Anotar o mesmo na `tarefa.md`
de T-076.

### 3 — `menor` — afirmacao de ausencia que o proprio bundle contradiz

A secao 5 afirma, sobre a familia B ser `polinomio(p) * u_C` puro: *"Nao ha nada no bundle que
preveja isso"* (A4), e sobre o fator `(p-4)`: *"T-053 secao 7.3 (...) nao explica `(p-4)`"*
(A5).

A segunda e literalmente verdadeira sobre a secao 7.3. A primeira nao e. O `T-053` congelado
**inteiro** no bundle (`bundle/arquivos/research/tarefas/T-053/outbox/resultado.md`) traz, nas
linhas 79 e 96, `|D4| = (p-2)(p-3)(p-4)(p-5)`, conferido como ground truth com **0 divergencias
em 20 primos** — e `T_O = Soma_{S in O} W_S` corre exatamente sobre `D4`. O bundle contem um
`(p-4)`, e ele e o tamanho do conjunto sobre o qual a soma e feita. Ver `## Explicação rival`.

**Menor conserto:** substituir *"nada no bundle preve isso"* por *"o bundle traz
`|D4| = (p-2)(p-3)(p-4)(p-5)` (T-053 linha 96, 0/20 divergencias); nao testei se o fator
`(p-4)(p-5)` da familia B vem dai"*.

### 4 — `menor` — o gate de tautologia do papel nao foi executado, e sobre a secao 4 e inexecutavel com este bundle

O papel torna o gate **obrigatorio** antes de qualquer forma fechada que pretenda descrever
quantidade aritmetica subir a R2+, e a entrega declara **R2**. Nenhum bloco de `verifica.js`
avalia em `p` nao-primo. Executei o gate:

- **sobre `c4(P_p)`, ele passa.** Contra contagem direta em `Z/n` para `n = 1 mod 4` composto
  que admite `n = a^2+b^2` com `a` impar e `b` par, a formula do preprint **falha em 6/7**
  (`n = 25, 45, 49, 65, 81, 85` — por exemplo `1485` contra `17` medido em `n = 45`), e so
  coincide em `n = 9`, onde os dois lados sao `0` e o teste e degenerado. `c4` tem conteudo
  aritmetico;
- **sobre as formas da secao 4, ele e inexecutavel.** Elas avaliam em qualquer `n` — o gate
  exige que **falhem** em `n` nao-primo, e nao ha `T_O` medido em `n` nao-primo no bundle para
  confrontar. Isso e ausencia de ground truth, nao aprovacao.

Registro tambem, porque o papel manda e a entrega nao o faz: o criterio de morte automatico do
gate (*polinomio de grau baixo na variavel de escala reproduz o alvo com residuo relativo
< 1e-9*) dispara aqui com residuo **exatamente 0** — as duas formas sao polinomios de grau 3 em
`(p, u^2)`. A entrega tem defesa: quem escolheu a base foi `T-053`, nao `T-075`, e a secao 8.3
nega conteudo aritmetico aos 12/12 cegos. A defesa e boa; ela precisa estar escrita.

**Menor conserto:** uma linha na secao 8 dizendo que o gate foi executado sobre `c4` (6/7
compostos separam) e que sobre as formas da secao 4 ele nao e executavel por falta de `T_O`
fora dos primos.

### 5 — `menor` — a robustez que a secao 7 declara e do rotulo, nao da pergunta

A secao 7 diz: *"O veredito nao depende de qual leitura se adote, e isso e o que o torna
robusto"*. Verdadeiro para a palavra `falhou`. Falso para o que a tarefa perguntou: a primeira
metade do criterio prescreve *"encerra por falta de ineditismo"* — a linha **seria** reducao de
resultado ja confirmado — e a segunda prescreve *"sao objetos distintos"*. As duas conclusoes
sao opostas, e a entrega escolhe a segunda.

A escolha esta **certa** e eu a confirmei em inteiros exatos (ver `## O que não caiu`). O que
nao se sustenta e a frase de robustez, porque ela sugere que a escolha nao precisava ser feita.

**Menor conserto:** trocar por *"o rotulo `falhou` nao depende da leitura; a conclusao
cientifica depende, e a segunda metade e a sustentada, porque `alpha(p)` nao e polinomio e a
relacao afim e automatica em modulo de posto 2"*.

## Explicação rival

O papel (secao 6) exige construir ativamente a alternativa mais barata que produziria o mesmo
resultado. A entrega nao traz a secao. Construi duas.

**Rival 1 — o objeto comparado tinha a aridade errada.** `c4(P_p)` e um numero por primo; `T_O`
e um numero por **(orbita, primo)**. Comparar orbita-a-orbita compara um agregado com uma
parcela, e a contraparte natural de `c4` seria a **soma sobre as orbitas**. Se a soma se
reduzisse a `c4` por `lambda(p)`, a conclusao *"objetos distintos"* cairia e a primeira metade
do criterio dispararia com a leitura oposta.

**Medida, e ela cai.** Calculei `rho` das somas nos mesmos 7 primos do gate:

| p | `rho[soma das 29]` | `rho[soma da familia A]` | `rho[c4]` |
|---|---|---|---|
| 61 | −2,2222… | 2 | 1291 |
| 73 | −1,5385… | 2 | 1975 |
| 89 | −1,0909… | 2 | 3111 |
| 97 | −0,9524… | 2 | 3775 |
| 101 | −0,8955… | 2 | 4131 |
| 109 | −0,8000 | 2 | 4891 |
| 113 | −0,7595… | 2 | 5295 |

Nenhuma das duas somas iguala `rho[c4]` em **7/7** primos. O rival esta **excluido**, e a
exclusao reforca a entrega em vez de derruba-la — mas ela nao a tinha feito.

**Rival 2 — o fator `(p-4)` da familia B vem do tamanho de `D4`, e nao de estrutura da
orbita.** Esta **nao esta excluida**, e e o achado 3. `T_O = Soma_{S in O} W_S` corre sobre
`D4`, e o `T-053` congelado no bundle da `|D4| = (p-2)(p-3)(p-4)(p-5)` com 0/20 divergencias. A
familia B e `2*|O|*(p-4)*(p-5)*u_C`: os dois ultimos fatores de `|D4|`, vezes `u_C`. A
explicacao mais barata para `rho[B] = 0` e para o `(p-4)` que a entrega registra como
inexplicado e que a familia B mede uma quantidade proporcional a `|D4|` truncado, e nao um
invariante novo.

**Nao a excluo e nao a afirmo**, e nao proponho a tese substituta — isso deixaria de ser
parecer. Registro que ela e mais barata que qualquer coisa no bundle, que a entrega nao a
construiu, e que ela **nao alcanca a conclusao central**: `rho[B] = 0` contra
`rho[c4] = (p^2-20p+81)/2` separa as formas seja qual for a origem do `(p-4)`. Por isso este
parecer e `maior` e nao `bloqueante`. Ela alcanca **T-077**, que confirmei nesta mesma rodada e
cuja pergunta e exatamente *o que separa a familia A da familia B*.

## O que não caiu

Tentei derrubar a entrega e o essencial sobreviveu. Registro como resultado, nao como endosso.

1. **Reproducao.** `node outbox/codigo/verifica.js` → exit 0, 0 falhas, saida **byte-identica**
   a `outbox/tabelas/saida_verificacao.txt`. Nao ha numero na entrega sem fonte executavel.
2. **Ground truth veio primeiro e e real.** `c4` do preprint contra contagem por forca bruta
   `O(p^4)`: **11/11**. E sobrevive ao gate de tautologia que eu rodei e o executor nao:
   **6/7** compostos separam.
3. **A aritmetica esta certa.** Expandi a mao as duas formas fechadas e elas batem termo a
   termo com os vetores congelados. `u_C = 2*u_T^2 - p` confere. `rho[c4] = (p^2-20p+81)/2`,
   `rho[A] = 2`, `rho[B] = 0` conferem em 7/7.
4. **O bloco 6 nao esconde nada atras do ponto flutuante.** O original usa `float` com
   tolerancia `1e-6`; refiz a mesma conta **em inteiros exatos** (multiplicando pelos
   denominadores): a reconstrucao `T_O = alpha*c4 + beta` fecha **7/7 exatamente**, e `alpha` e
   inteiro em **0/7** — `-172032/305` em `p=61`, `-34816/73` em `p=73`, `-35328/97` em `p=97`.
   A leitura da entrega esta correta: `alpha` nao e polinomio, logo a relacao afim nao e
   normalizacao.
5. **O argumento central e valido.** Tres valores distintos de `rho` em `Q(p)` implicam que nao
   existe `lambda(p) != 0` levando `c4` em nenhuma das familias. Isso e matematica, nao
   estatistica, e nao depende do numero de primos.
6. **A entrega declara os proprios limites, e declara-os bem.** As secoes 8.1 a 8.5 antecipam a
   dependencia de `T-053` (que esta `em_revisao` com `RC-T-053` **aberta**), o limite dos primos
   cegos, e a fragilidade de `rho` sob outra definicao de normalizacao. A ressalva da secao 7 —
   *"a colisao e mais funda que so de metodo"* — e honesta e e o achado cientifico mais
   interessante da entrega.
7. **O papel foi respeitado nas linhas duras.** Nao promoveu claim, nao reclassificou `C-074`,
   nao escreveu em `obsidian/` nem em `legacy/` — inclusive deixando intacto o
   `FORMULA_C5_FROBENIUS.md` que sabia estar errado, e propondo a correcao em vez de faze-la.

**Sobre a retratacao implicita.** A entrega derruba, na pratica, a frase da propria `tarefa.md`
(`T_O = c(p-5)(p-2-2u^2)` "para as 29"), mostrando que ela e falsa para 5 delas. Contra-auditei
como o papel manda (secao 7): a derrubada e **confirmada**, nao pendente — ha artefato
regeneravel (script, comando, saida), a correcao e exata e nao aproximada, e eu a reproduzi
independentemente. `OP-239` ja registrava o mesmo. Mantenho.

## Menor conserto

O parecer e `maior`, nao `bloqueante`: nao ha nada aqui que impeca a integracao, e a conclusao
`falhou` pela segunda metade do criterio de morte esta correta e reproduzida.

Para o parecer ser resolvido, basta a **reescrita de escopo** do achado 1, que e o unico que
muda o que a entrega afirma ter medido:

1. na secao 2 e na secao 4, trocar contagem de instancias por contagem de formas (2 classes
   apos normalizar por `|O|`; 1 grafia conferida, nao 2; 8 valores cegos de forma nova, nao 12);
2. na secao 4, dizer que as formas fechadas sao reescrita algebrica **exata** dos vetores
   congelados de `T-053`, e corrigir *"uma orbita de cada familia"* para *"duas de A e uma de
   B"*;
3. na secao 5, marcar A1 como consequencia da secao 4 (achado 2);
4. na secao 5, corrigir a afirmacao de ausencia de A4 (achado 3);
5. na secao 8, uma linha sobre o gate de tautologia (achado 4) e uma sobre a robustez do rotulo
   contra a da pergunta (achado 5).

Nenhum numero da entrega muda. Nenhum experimento novo e exigido — o que precisaria de medicao
nova (rival 2, o `(p-4)`) esta encaminhado como pergunta de **T-077**, nao como condicao deste
parecer.

## Oportunidades

- **T-076** e **T-077** criadas nesta rodada: confirmei as 4 propostas de `outbox/propostas.md`
  (papel secao 12). As duas do tipo `tarefa` viraram tarefas; as duas do tipo `oportunidade`
  foram **aceitas por mim** e encaminhadas a mao como `OP-246` e `OP-247`, porque
  `propor.js confirmar` gravou `recusada` no rodape de `propostas.md` para ambas. Isso e
  `OP-150`/`OP-215`, ja abertas, e reincidiu aqui — nao abro duplicata, mas registro a
  instancia: um leitor futuro de `propostas.md` de T-075 lera "recusada" onde o revisor aceitou.
- `RC-T-075` foi criada com `--ator agente-2` e o front matter **nao tem campo `ator`**. Isso e
  `OP-108`/`OP-139`, ja abertas; registro a reincidencia sem duplicar.
- O achado 3 e o rival 2 alimentam **T-077** diretamente e nao estao no texto dela: quem a
  executar deve testar `|D4| = (p-2)(p-3)(p-4)(p-5)` (T-053 linha 96) como origem do fator
  `(p-4)(p-5)` da familia B antes de esgotar os rotulos por orbita.
- O achado 2 corrige a premissa de **T-076** sem mudar a pergunta dela.
