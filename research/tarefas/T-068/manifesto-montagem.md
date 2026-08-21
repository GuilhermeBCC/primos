---
id: montagem:T-068:9dd1e43c-50fd-40ab-89b8-211d2ec88814
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-21
atualizado_em: 2026-08-21
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-068
papel: agente-cientifico
tarefa_sha256: f39c96c6cf4fb6bca143102859c3e80cea59a626e634d2fc38c413e17531ff0c
outbox: [resultado.md, fatoracao-literal.py, fatoracao-literal.csv, progresso.csv]
outbox_opcional: [propostas.md]
---

# Plano de contexto — T-068

## Instrucoes

Proposta pelo executor de `T-067` (`PROP-T-067`, terceira proposta), confirmada por `agente-2`
em 2026-08-19. Montagem por `agente-2` em 2026-08-21. **Leia a secao 12 antes de aceitar o
bundle: o `porque` congelado na sua `tarefa.md` foi escrito antes de `RC-T-067` existir, e
`RC-T-067` e bloqueante contra a passagem que ele cita.**

### 1. Objetivo unico e verificavel

Decidir se a diferenca exata

```
mu_13(13^4) - (4/2 - 1/2 - 1/12) - 14/(12*(13^4+1))
```

e zero quando `v_13(C(n,k))` vem da **divisao sucessiva do proprio inteiro `C(n,k)`**, com cada
`C(n,k)` montado por **recorrencia aditiva exata de Pascal**, sobre os `407 879 641`
coeficientes com `n < 28561`.

Uma decisao (`zero` / `nao zero`), mais a **curva de custo medida com progresso por linha**.
A curva nao e subproduto: o braco 2 do criterio de morte a nomeia como o resultado.

**A montagem conferiu a aritmetica do proprio objetivo** — porque objetivo com constante errada
faz o executor medir outra coisa, e nenhum portao pega isso depois:

| item | conferido | bate com |
|---|---|---|
| `28561 = 13^4` | sim | — |
| `407 879 641 = 28561 * 28562 / 2` (todos os `(n,k)` com `n <= 28560`) | sim | `pares_nk` de `RES-T-065`, linha `13,4` |
| `4/2 - 1/2 - 1/12 = 17/12` | sim | coluna `termo_linear` de `RES-T-065`, linha `13,4` |
| `14/(12*(13^4+1)) = 14/342744 = 7/171372` | sim | colunas `erro_observado` e `epsilon_rota21`, linha `13,4` |
| `17/12 + 7/171372 = 242784/171372 = 20232/14281` | sim | coluna `mu_contada`, linha `13,4` |
| `20232 * 28561 = 577 846 152` e `14281 * 28561 = 407 879 641` | sim | coluna `T_contado`, linha `13,4` |

**O objetivo esta aritmeticamente correto e consistente com o valor ja publicado.** Nao ha nada
a consertar no enunciado. O que segue e sobre o que ele *nao* diz.

### 2. Portao de precedencia — o VALOR ja esta publicado duas vezes; a ROTA nunca foi rodada

Varredura por **constante e termo tecnico exato**, e tambem **por forma** (`OP-247` mede que o
portao que so olha simbolo perde colisao de forma) e **por grafia LaTeX** (`OP-093`).

| busca | onde | achado |
|---|---|---|
| `577846152` e `577 846 152` | `legacy/`, `research/` | 6 arquivos, todos derivados de `T-065`/`T-067` |
| `20232/14281` | idem | 5 arquivos, mesma linhagem |
| `407879641`, `407 879 641`, `28561` | idem | idem, mais falsos positivos em `modpolys/phi_*.txt` do lab de Schoof, sem relacao |
| forma `m/2 - 1/2`, `(p+1)/((p-1)`, `p^m+1` | idem | `20_Rota`, `21_Rota`, `24_Rota`, `paper_kummercarries.tex`, `RC-T-063/065/067`, `OP-160`, `OP-172` |
| `Kummer`, `Legendre`, `valora`, `Pascal`, `binomial` | `REGISTRY.md`, `STATE.md` | so `C-093`, `C-091`, `C-094` |
| `R-01` a `R-13` lidos integralmente (13 linhas), unicode + ASCII + LaTeX | `RETRACTIONS.md` | **nenhuma retratacao alcanca esta linha** |

**Resultado do portao, e ele muda o rotulo da tarefa.** O tema toca **claim confirmado e ja
atribuido**: `REGISTRY.md:209` marca `C-093` como `sub-R3`, com a auditoria `P-012` dizendo
*"itens 1-2 = Teorema de Kummer (1852), 3-4 = Legendre [conhecidos]"* e `REGISTRY.md:70`
dizendo *"nao promover sem forma fechada"*. Pelo papel do montador secao 2, **esta tarefa e
"validacao numerica de `C-093` por rota independente", nao descoberta**, e o bundle diz isso
aqui, explicitamente.

**E mais estreito do que isso.** O proprio ponto `p=13, m=4` ja tem valor publicado, duas vezes,
por duas rotas diferentes, ambas com `diferenca exata = 0`:

| fonte | estado da tarefa | rota | `T` | `mu` | `diferenca` | tempo |
|---|---|---|---:|---|---:|---:|
| `RES-T-065` secao 5.1 | **concluida** | `primario_enumeracao` (carries enumerados) | 577 846 152 | `20232/14281` | **0** | 70,235 s |
| `RES-T-067` CSV linha `13,4` | `contexto_pendente` | nivel B (`V(n)-V(k)-V(n-k)`) | 577 846 152 | `20232/14281` | **0** | 0,828 s (12 proc) |

E `RC-T-067` reproduziu 14 valores desta familia em **codigo independente**, sem tocar no
artefato da entrega, todos batendo.

**O que NAO existe, e e a unica coisa que esta tarefa acrescenta:** o valor obtido pela rota que
**toca o inteiro** `C(n,k)`. `RES-T-065` secao 5.3 publica a coluna `T_por_fatoracao_real` e a
tabela dela **para em `13, 3`** — o teto `m <= 3` para `p=13` esta declarado ali como **limite de
tempo**, nao de metodo. `RES-T-067` tentou o ponto e **interrompeu apos ~5 490 s (1,52 h) sem
concluir**, sem medicao parcial.

**Voce nao esta medindo se o numero e esse. Voce esta medindo se uma terceira implementacao,
que passa pelo inteiro grande, chega no mesmo numero.** Escreva o resultado nesses termos.

### 3. Portao anti-tautologia — o rotulo que ja enganou um executor deste projeto

`OP-193` (aberta) mede que o rotulo *"coluna por fatoracao real"* de `RES-T-065` secao 5.3
admite **duas** implementacoes com conteudo epistemico oposto. O executor de `T-067` escreveu a
segunda achando que era a primeira, e so o controle positivo pegou. A tabela e de `RES-T-067`
secao 3, congelada:

| nivel | como obtem `v_b(C(n,k))` | toca o inteiro? | custo |
|---|---|:--:|---|
| **A — fatoracao literal** | monta `C(n,k)` por recorrencia **aditiva** de Pascal e divide o inteiro por `b` ate o resto ser nao nulo | **sim** | `O(N^3)` bits |
| B — valoracao por coeficiente | `V(n) - V(k) - V(n-k)`, `V` = cumsum de `v_b(j)` | nao | `O(N^2)` int64 |
| C — reducao | `(n+1)V(n) - 2 sum_{k<=n} V(k)` | nao | `O(N)` |

**A tarefa pede o nivel A e so o nivel A.** O objetivo da secao 1 o descreve palavra por palavra
(*"divisao sucessiva do proprio inteiro `C(n,k)`, montado por recorrencia aditiva de Pascal"*).
Se a sua implementacao nunca formar o inteiro grande, ela nao e o nivel A, e a medicao nao
responde a tarefa. O portao da secao 8 existe para voce descobrir isso **antes** de gastar horas.

### 4. Ponteiros estruturais — leitura da montagem, NAO veredito

**4.1** O nivel A e **sequencial em `n`**: a linha `n` de Pascal sai da linha `n-1` por soma. O
que **nao** e sequencial e a extracao de `v_13` das `n+1` entradas de uma linha ja montada, que
e o custo dominante (uma divisao de inteiro grande por entrada). `RES-T-067` secao 10.3 registra
que o paralelismo por linha *"e real e daria no maximo 12x nesta maquina"* e que **nunca foi
medido** — o nivel A rodou sempre em 1 thread nas duas entregas anteriores. Isto e registro de
fato medido por terceiros, nao prescricao de implementacao: a escolha e sua e entra no seu
metodo.

**4.2** As duas entregas anteriores mediram o **mesmo** ponto `p=11, m=4` pelo nivel A, com
implementacoes diferentes: `870,1 s` (`RES-T-065` secao 5.3) e `954,2 s` (`RES-T-067` secao 7.1,
rodada A+B). Razao `1,097`. **Este e o seu ponto de calibracao**: uma terceira implementacao que
caia fora dessa banda por ordem de grandeza esta medindo outra coisa.

**4.3** `p=13, m=3` tem tres tempos publicados que **nao** se contradizem, porque sao metodos
diferentes: `0,356 s` (enumeracao de carries, `RES-T-065` CSV), `2,2 s` (nivel A, `RES-T-065`
secao 5.3) e `4,648 s` (nivel A, `RES-T-067` CSV). Nao leia a diferenca `2,2` vs `4,648` como
defeito: sao duas implementacoes do nivel A, fator `2,1`.

### 5. Escopo — o que esta autorizado

**Autorizado:** escrever e rodar `outbox/fatoracao-literal.py`; medir `p=13, m=4` pelo nivel A;
rodar os portoes da secao 8 e o controle positivo da secao 9; escrever `outbox/resultado.md`,
`outbox/fatoracao-literal.csv`, `outbox/progresso.csv` e, se houver, `outbox/propostas.md`.

**Fora de escopo:** qualquer outro par `(p,m)` alem dos portoes nomeados na secao 8; consertar as
quatro passagens de `RES-T-067` (isso e a `T-067` reescopada, de outro executor, e a outbox dela
**nao** deve ser tocada por voce); promover, mover ou reclassificar `C-093`; escrever em
`legacy/`.

**A fronteira do metodo, e ela nao muda com o seu resultado:** a igualdade testada e a composicao
de dois teoremas provados (Kummer 1852 e Legendre), com a derivacao simbolica em
`paper_kummercarries.tex` linhas 325-360 e em `21_Rota` linhas 26-28. Zero em mais um ponto testa
**implementacao e faixa**, nao uma questao matematica aberta. `RES-T-067` secao 13 ja diz isso e
`RC-T-067` concorda; nada nesta entrega pode mudar isso.

### 6. Orcamento medido — para voce decidir onde parar, nao para decidir por voce

Todas as linhas abaixo sao **medidas**, com fonte por linha. Nivel A, `coef/s` = coeficientes de
fato fatorados por segundo.

| fonte | `p` | `m` | `N` | coeficientes | seg | coef/s |
|---|---:|---:|---:|---:|---:|---:|
| `RES-T-065` 5.3 | 7 | 4 | 2 401 | 2 883 601 | 3,6 | 8,01e5 |
| `RES-T-065` 5.3 | 13 | 3 | 2 197 | 2 414 503 | 2,2 | 1,10e6 |
| `RES-T-065` 5.3 | 11 | 4 | 14 641 | 107 186 761 | 870,1 | 1,232e5 |
| `RES-T-067` 10.1 | 7 | 4 | 2 401 | 2 883 601 | 4,51 | 6,401e5 |
| `RES-T-067` 10.1 | 13 | 3 | 2 197 | 2 414 503 | 4,65 | 5,195e5 |
| `RES-T-067` 10.1 | 17 | 3 | 4 913 | 12 071 241 | 48,64 | 2,482e5 |
| `RES-T-067` 10.1 | 19 | 3 | 6 859 | 23 526 370 | 83,54 | 2,816e5 |
| `RES-T-067` 10.1 | 23 | 3 | 12 167 | 74 024 028 | 303,40 | 2,440e5 |
| `RES-T-067` 7.1 | 11 | 4 | 14 641 | 107 186 761 | 954,2 | 1,123e5 |
| `RES-T-067` 10.1 | 7 | 5 | 16 807 | 141 246 028 | 1 749,46 | 8,074e4 |

**Aviso que vem da propria fonte:** `RES-T-067` secao 14 declara que as linhas com `N >= 4913`
rodaram com **ate 3 processos simultaneos** na mesma maquina de 12 nucleos. **Essas taxas sao
piso, nao medicao isolada.** As linhas de `RES-T-065` nao carregam essa declaracao.

**O alvo, e a faixa que a montagem calcula a partir da tabela acima** (`407 879 641`
coeficientes). Isto e leitura da montagem, declarada como tal, e **nao** e veredito:

| ancora | taxa | tempo serial | horas |
|---|---:|---:|---:|
| taxa de `RES-T-065` em `N=14641` | 1,232e5 | 3 311 s | 0,92 |
| taxa de `RES-T-067` em `N=14641` | 1,123e5 | 3 632 s | 1,01 |
| taxa do ultimo ponto medido (`N=16807`) — **piso de `RES-T-067` 10.3** | 8,074e4 | 5 052 s | 1,40 |
| extrapolando pelo expoente da propria serie de `RES-T-067` (`N^-1,06` entre `N=2401` e `N=16807`) | 4,60e4 | 8 862 s | 2,46 |
| se a taxa caisse com o quadrado do numero de bits do inteiro | 3,24e4 | 12 589 s | 3,50 |

**Limite inferior observado, que vale mais que qualquer extrapolacao:** `RES-T-067` secao 10.4
rodou este ponto em processo dedicado single-thread e **interrompeu apos ~5 490 s (1,52 h) sem
concluir**. Logo o custo e **> 1,52 h**, medido.

**Quanto o teto de 6 h aguenta.** Para estourar `21 600 s` a taxa teria de cair abaixo de
`18 883 coef/s`, isto e, cair por fator `6,52` enquanto `N` cresce por fator `1,95` — expoente
`2,80`. A serie medida de `RES-T-067` da expoente `1,06`. **O teto so quebra se a taxa piorar
para algo em torno de `N^-2,8` ou pior**, que nenhum ponto medido sugere. Voce nao precisa
acreditar nisso: a secao 8 manda voce medir a taxa em pontos baratos primeiro e decidir com
numero seu.

### 7. O criterio de morte, e a leitura que voce tem de pre-registrar ANTES de rodar

O criterio esta congelado na sua `tarefa.md` e **nao pode ser reescrito por voce nem por mim**:

> falha se a diferenca exata for nao nula, e nesse caso o resultado e `T` pelas duas rotas e o
> tamanho da diferenca; falha tambem se a rodada exceder **6 horas de CPU** sem completar, e
> nesse caso o resultado e a fracao de linhas de Pascal concluidas e a taxa medida

**Braco 1** e inequivoco: `Fraction` contra `Fraction`, tolerancia zero.

**Braco 2 tem duas leituras, e a montagem nao escolhe por voce.** *"6 horas de CPU"* admite:

- **(a) tempo de parede de um processo single-thread**, onde CPU e parede coincidem — que e como
  as duas entregas anteriores rodaram o nivel A;
- **(b) soma do tempo de CPU sobre todos os processos**, que e o que `time` reporta como
  `user+sys`.

As duas divergem por um fator da ordem do numero de processos. Na faixa central da secao 6
(`~2,5 h` de trabalho serial) **as duas leituras concordam** e as duas passam. Elas dao vereditos
**opostos** se o trabalho serial ficar perto de `5 h`: em 12 processos, a leitura (b) estoura o
teto por causa do overhead de paralelismo exatamente na rodada que a leitura (a) aprova em
`~25 min` de parede. **A unica alavanca medida para caber no orcamento (secao 4.1) e a que
empurra a metrica (b) para cima.**

**O que voce faz:** declare no `resultado.md`, **antes de qualquer numero medido**, qual das duas
leituras voce adota e por que — como `RES-T-067` secao 12.1 fez com as duas leituras do braco 2
daquela tarefa. Registre **os dois relogios** (parede e CPU somada, por rodada) no
`progresso.csv` e no `resultado.md`, para que quem revisar possa aplicar a outra leitura sem
pedir rodada nova. Criterio escrito depois de ver o resultado nao e criterio. Registrado como
achado desta montagem na secao 12.

### 8. Portoes de ground truth — rode ANTES de gastar hora

Cada portao aborta a rodada se falhar, e a saida verbatim vai colada no `resultado.md`.

1. **Portao de nivel.** Prove, no proprio output, que a sua implementacao e o nivel A: imprima,
   para um `(n,k)` fixo com `v_13(C(n,k)) >= 2`, o **inteiro `C(n,k)` completo** e a sequencia de
   restos da divisao sucessiva. Se o seu codigo nao consegue imprimir o inteiro, ele nunca o
   formou, e nao e nivel A (secao 3, `OP-193`).
2. **Portao de recorrencia.** Confira a linha de Pascal contra `math.comb` para `n <= 200`, todas
   as entradas. Recorrencia aditiva com erro de indice da a linha certa em quase toda parte.
3. **Portao `13, 2`.** `14 365` coeficientes, `T = 6 084`, `mu = 36/85`, diferenca `0`.
4. **Portao `13, 3`.** `2 414 503` coeficientes, `T = 2 214 576`, `mu = 144/157`, diferenca `0`.
   **Meca a taxa aqui** — e o seu primeiro ponto de curva.
5. **Portao `11, 4`.** `107 186 761` coeficientes, `T = 150 070 250`, diferenca `0`. E o ponto de
   calibracao da secao 4.2: a sua taxa tem de cair na banda `870,1 s` a `954,2 s`, ou explique.
   Este e o ultimo portao barato antes do alvo, e ele custa ~15 min.
6. **Portao da forma fechada.** Derive `(p+1)/((p-1)(p^m+1))` no seu codigo a partir de
   `mu_p(p^m) = 2 T_p(p^m) / (p^m (p^m+1))`, em `Fraction`, e confira contra a derivacao de
   `paper_kummercarries.tex` linhas 345-360. **Nao copie o `7/171372` daqui.** Copiar o alvo do
   bundle e o cruzamento que `OP-149` mede: nao pode falhar por erro de modelo.
7. **Portao de regressao do legado.** As 23 linhas de `Observed_Cumulative` de
   `outputs/csv/kummer_cumulative_valuation.csv` (`p` em `{2,3,5}`), reproduzidas.

### 9. Controle positivo obrigatorio (papel do montador secao 4), e ele tem armadilha medida

Sem controle positivo, uma implementacao que degenerou para o nivel B da `diferenca 0` e ninguem
percebe — **foi exatamente o que aconteceu em `T-067`**, e so o controle o pegou.

**Exigido:** `>= 3` bases **compostas** com `m >= 2`, com `v_b` obtido pela **mesma funcao de
fatoracao literal** do nivel A. Elas tem de **REJEITAR** (diferenca nao nula). `RES-T-067`
secao 6.1 mediu `12 de 12` linhas com `m >= 2` rejeitando pelo nivel A, e `0 de 12` pelo nivel B.

**Tres armadilhas ja medidas neste projeto, e o output tem de mostrar que voce escapou das tres:**

- **`OP-181`** — gate de base composta que obtem `v_b` por carries (ou por `min` sobre fatores)
  perde o poder do controle em base prima, e nada no output acusa. `v_b` tem de sair da divisao
  sucessiva do inteiro pela **base composta**, nao dos fatores dela.
- **`OP-118`** — nulo entra como controle sem que ninguem confira se ele **podia** rejeitar.
  Declare o poder por linha.
- **`RC-T-067` Achado 2 (`menor`, aberto)** — `T-067` publicou *"12 de 17 rejeitaram"* incluindo
  cinco linhas `m=1` em potencia de primo, onde os dois lados sao identicamente zero e a linha e
  **estruturalmente incapaz** de rejeitar. **Imprima o denominador sobre as linhas elegiveis
  (`m >= 2`) e liste as inelegiveis a parte.** Nao repita o `12/17`.

### 10. Metodo — armadilhas ja medidas neste projeto

- **`OP-171`** — comparar em `float` uma lei que e exatamente zero produz desvio de ate `2,2e-16`
  por cancelamento catastrofico. **Compare `Fraction` com `Fraction`, sempre.** `float` so pode
  aparecer em coluna de diagnostico, nunca no lado da comparacao.
- **`OP-152`** — nenhum caminho de falha pode devolver valor do codominio. `v_13 = 0` e valor
  legitimo. Entrada invalida levanta excecao; divergencia entra em contador nomeado que aparece
  no output.
- **`OP-147`** — varredura por lista de grafias perdeu 40% das ocorrencias numa medicao deste
  projeto. As fontes do seu bundle sao curtas: **leia-as inteiras**, e declare por arquivo qual
  metodo usou (criterio de aceitacao 8).
- **`OP-180`** — a frase de resumo do Achado 1 de `RC-T-063` diz que a coluna aritmetica da
  `False` em **toda** base composta, e a tabela verbatim do mesmo parecer mostra `True` em 3 das
  10 bases. **Leia a tabela, nao o resumo**, antes de desenhar o controle da secao 9.
- **Memoria.** A linha `n = 28560` de Pascal tem `28 561` entradas de ate ~`8 600` digitos
  (~`3,6 KB`). Uma linha inteira e ~`100 MB`; duas linhas vivas, ~`200 MB`. Isto e leitura da
  montagem a partir do tamanho dos inteiros, **nao** medicao: confira antes de alocar.
- **Simetria.** `C(n,k) = C(n,n-k)`. Se voce usar isso para halvar o trabalho, **diga no
  resultado**, porque muda a contagem de "coeficientes de fato fatorados" e a comparacao de taxa
  com as tabelas da secao 6 deixa de ser de frente.

### 11. Progresso por linha — obrigatorio, e e o conserto do defeito que criou esta tarefa

`RES-T-067` secao 10.4 e secao 13: o script so imprimia o ponto quando ele terminava, entao a
rodada interrompida de `p=13, m=4` **nao deixou nem fracao concluida nem taxa** — e o proprio
executor classificou isso como defeito dele. O braco 2 do seu criterio de morte pede
literalmente *"a fracao de linhas de Pascal concluidas e a taxa medida"*: **sem progresso
incremental, o braco 2 do seu criterio de morte e insatisfazivel.**

`outbox/progresso.csv` e **entrega obrigatoria**, com uma linha por checkpoint, gravada e
**descarregada em disco** (`flush`) durante a rodada, com pelo menos:

```
n_concluido,fracao_de_linhas,coeficientes_acumulados,segundos_parede,segundos_cpu_somados,coef_por_segundo_janela
```

Se a rodada morrer, `progresso.csv` e a entrega. Se ela completar, `progresso.csv` e a curva.

### 12. Limites conhecidos desta montagem — leia antes de aceitar

**12.1 — O `porque` da sua `tarefa.md` esta desatualizado, e nao posso reescreve-lo.** Ele diz
que `T-067` *"deixou o alvo do proprio titulo sem lastro aritmetico"*. Essa frase e do texto de
`RES-T-067` secoes 1/9/13/15.1, e **`RC-T-067` Achado 1, severidade `bloqueante`, estado
`aberta`, reprova exatamente essas quatro passagens**: em base prima o portao 4 (`339 897`
coeficientes) e o lockstep (`107 186 761` coeficientes) medem `A == B` sem uma divergencia, e os
cinco pares medidos pelas duas colunas dao `T` identico. `T-067` esta em `contexto_pendente`
**para** reescrever essas quatro passagens.

**A leitura operativa, e adote-a:** o que falta em `p=13, m=4` e um **caminho de implementacao
independente**, nao o valor — e essa frase e do proprio `RC-T-067`, na secao *"Menor conserto"*.
A tarefa continua valendo inteira sob essa leitura. O que muda e como voce escreve o resultado:
nao escreva que esta dando lastro aritmetico a um numero que nao tinha. **Escreva que esta
fechando o unico caminho de implementacao que faltava.**

O `porque` tambem contem dois erros menores de citacao, medidos aqui: (i) `T-067` mediu
`p=13, m=4` pelo **nivel B**, e a secao **6.2** e o controle positivo em base composta, nao a
medicao; (ii) a previsao de *"~2,1 h"* e anterior a secao 10.4 da mesma entrega, que ja media
**> 1,52 h sem concluir** e um piso de `1,40 h` com a taxa ainda caindo.

**12.2 — Fonte critica congelada em estado mutavel, e isto e achado novo desta montagem.**
`RES-T-067` esta na `outbox/` de uma tarefa em `contexto_pendente`, cujo evento de reescopo diz
literalmente que *"a outbox atual ja existe e NAO deve ser apagada na remontagem — ela e o alvo
das edicoes"*. `montar-contexto.js` resolve `.md` do lado `research/` pelo `id` do frontmatter e
**nao consulta o `estado_operacional` da tarefa de origem**: congelei um documento que vai mudar.
O digest na secao `Arquivos` registra **qual** versao voce recebeu (`eeb9117625c6...`), e a
mitigacao esta completa no bundle: `RC-T-067` esta congelado ao lado, integral, e a secao 12.1
nomeia as quatro passagens. **Voce recebe mais do que a `T-067` corrigida daria.** Registrado
como oportunidade nova nesta rodada.

**12.3 — `OP-174` (aberta) reproduz pela terceira vez, e agora custa mais.** Medi nesta
montagem, chamando `parseMarkdownFile` direto:

| arquivo | `id` devolvido | congelavel? |
|---|---|---|
| `research/tarefas/T-067/outbox/coluna-aritmetica.py` | **nulo** | nao |
| `research/tarefas/T-067/outbox/coluna-aritmetica.csv` | **nulo** | nao |
| `research/tarefas/T-065/outbox/contagem-carries.py` | **nulo** | nao |
| `research/tarefas/T-067/outbox/resultado.md` | `RES-T-067` | sim |

Os dois `.py` implementam a **mesma funcao** que voce vai implementar. Voce e a **terceira**
reimplementacao consecutiva desta linhagem, e a comparacao de taxa da secao 4.2 e por isso
evidencia indireta, **nao** diff. `RES-T-067` secao 13 ja registra *"Diff contra o codigo de
`T-065` — impossivel"*. Nao e culpa sua e nao ha o que voce faca: esta declarado para que a sua
taxa nao seja lida como comparavel de frente com as das tabelas da secao 6.

**12.4 — As linhas do CSV de `p=13` das duas entregas anteriores estao transcritas aqui**, porque
os CSVs nao entraram pelo limite 12.3. Transcricao verbatim.

`research/tarefas/T-065/outbox/contagem-carries.csv` — cabecalho
`p,m,metodo,linhas_pm,pares_nk,T_contado,mu_contada,termo_linear,erro_observado,epsilon_rota21,diferenca_exata,diferenca_e_zero,erro_float,epsilon_float,diferenca_float,segundos`:

```
13,2,primario_enumeracao,169,14365,6084,36/85,5/12,7/1020,7/1020,0,True,0.006862745098039216,0.006862745098039216,0.000e+00,0.001
13,3,primario_enumeracao,2197,2414503,2214576,144/157,11/12,1/1884,1/1884,0,True,0.0005307855626326964,0.0005307855626326964,0.000e+00,0.356
13,4,primario_enumeracao,28561,407879641,577846152,20232/14281,17/12,7/171372,7/171372,0,True,4.0846812781551245e-05,4.0846812781551245e-05,0.000e+00,70.235
```

`research/tarefas/T-067/outbox/coluna-aritmetica.csv` — cabecalho
`p,m,N,coeficientes,T_medido,T_fechada,mu_medido,mu_fechada,diferenca_exata,bate,segundos,coef_por_segundo,nivel,conferido_por_nivel_A,controle_positivo`:

```
13,2,169,14365,6084,6084,36/85,36/85,0,sim,0.007,2.094e+06,A (literal),sim,nao
13,3,2197,2414503,2214576,2214576,144/157,144/157,0,sim,4.648,5.195e+05,A (literal),sim,nao
13,4,28561,407879641,577846152,577846152,20232/14281,20232/14281,0,sim,0.828,4.927e+08,B (12 proc),nao,nao
```

**Aviso sobre a linha `13,4` acima:** `RC-T-067` Achado 3 (`menor`, aberto) mede que o CSV de
`T-067` **omite** a medicao de nivel A mais cara da entrega e que a coluna
`conferido_por_nivel_A` da linha `11,4` diz `nao` quando a secao 7.1 mostra que foi conferida uma
a uma. Trate esse CSV como parcialmente inconsistente com a prosa da propria entrega.

**12.5 — Entidade nascida em `research/` nao esta no ledger de migracao, e isso e esperado.**
`RES-T-065`, `RES-T-067`, `RC-T-063`, `RC-T-065`, `RC-T-067` e as oportunidades congeladas
**nao aparecem** em `research/migracao/propriedade.md`. Elas nunca existiram em `legacy/`, entao
nao ha dual-write contra o que proteger e a regra de "ausencia resolve para legado" do papel do
montador secao 1 nao as alcanca — ela e sobre entidade **migravel**. O resolvedor as aceita pelo
`id` do frontmatter. Leitura conservadora, e a mesma das montagens de `T-063`, `T-065` e `T-067`.

**12.6 — `propriedade.md` foi retirado da tabela `Arquivos`** (188.232 B de ledger de migracao
que esta medicao nao usa) e esta declarado em `Exclusoes`. As duas tabelas **concordam**, ao
contrario do manifesto de `T-063` que `OP-175` mede.

**12.7 — `bundle/papel.md` e um ponteiro de 312 B** (`OP-143`, aberta). O papel
`agente-cientifico` integral (7.484 B) chega em
`bundle/arquivos/research/governanca/papeis/agente-cientifico.md` e em `contexto.md`. **Leia o
integral, nao o ponteiro.**

**12.8 — `tarefa_sha256` vai divergir do `tarefa.md` vivo** assim que a transicao para
`contexto_pronto` gravar o evento que reescreve `atualizado_em` (`OP-328`, `recusada`, ou seja,
conhecida e aceita). O digest desta montagem e `f39c96c6cf4f...`. Nao leia a divergencia como
corrupcao do bundle.

**12.9 — Corpus.** Fontes congeladas muito abaixo do teto de 1.000.000 B. **Nada foi truncado.**

### 13. Proibido

- promover, mover, reclassificar ou retratar `C-093` ou qualquer claim — a barra e `AGENTS.md`
  secao 2.5 e quem a atravessa e o `revisor-integrador`;
- escrever qualquer byte em `legacy/`;
- escrever fora de `research/tarefas/T-068/outbox/`, ou nome fora da allowlist;
- tocar a `outbox/` de `T-067` ou de `T-065`;
- transicionar a propria tarefa para `falhou` ou `concluida` — julgar a propria entrega e de
  outro ator; entregue em `resultado_entregue`;
- truncar em silencio: se algo nao coube, o `resultado.md` diz o que ficou de fora e por que.

### 14. Criterios de aceitacao

1. Os **7 portoes** da secao 8 rodados, com saida verbatim colada no `resultado.md`. Portao que
   falhar aborta a rodada e vira o resultado.
2. **Prova de nivel A** (portao 1) presente: o inteiro `C(n,k)` impresso e a sequencia de restos.
3. O **controle positivo** da secao 9 rodado, com `>= 3` bases compostas `m >= 2` pelo nivel A,
   **poder declarado sobre linhas elegiveis** e as tres armadilhas endereçadas explicitamente.
4. A **leitura do braco 2** (secao 7) declarada **antes** de qualquer numero medido, com os dois
   relogios registrados.
5. `outbox/progresso.csv` entregue, com flush durante a rodada (secao 11).
6. O **veredito do criterio de morte** nos dois bracos, com a diferenca exata em `Fraction`.
7. Uma secao **"O que NAO foi medido"**, explicita.
8. **Metodo de busca por arquivo** declarado (secao 10, `OP-147`).
9. O resultado escrito sob a leitura da secao 12.1: *caminho de implementacao independente*, nao
   *lastro aritmetico ausente*. Se voce discordar dessa leitura, **diga por que no resultado** —
   discordar e legitimo, silenciar nao.
10. Ambiente e reproducao completos: versao, `cpu_count`, concorrencia real declarada por linha,
    linha de comando exata de cada rodada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa; linha 209 e a celula de C-093 e linha 70 o "nao promover sem forma fechada" |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa; 13 linhas lidas integralmente no portao de precedencia, nenhuma alcanca esta linha |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel; a secao de estado_operacional diz por que voce nao transiciona a falhou |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | O SEU PAPEL, integral (limite 12.7: bundle/papel.md e ponteiro de 312 B) |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | efe2bff40086d9312a1d738f4ad499511d849bc53113ee449210d07e53a26aea | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 6107f18ff7e9f251bfda77aab1bdd6710c756fa4625070c65fc77d3ae940ab92 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LEG-ROTA-20-VALORACAO-ACUMULADA | legacy/labs_archive/relacao_primo_quadrado_avancado/20_Rota_Teorema_Valoracao_Acumulada_Kummer.md | d5fa7cc47d12a1a02f4168fb5a8458ff6ffdf05a06b67a6e33938ea1891da0ed | ALVO: linha 25 enuncia "Seja p um numero primo e m >= 0"; secao 3 e a prova; secao 4 declara a faixa empirica {2,3,5} que OP-182 mede como desatualizada |
| LEG-ROTA-21-ESCALA-ASINTOTICA | legacy/labs_archive/relacao_primo_quadrado_avancado/21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md | a47dc92d2317ce8ce3ea3a5d1ea09b1465d7f5740afc3d3007ab8e9965fea749 | ALVO: a diferenca exata que voce mede sai daqui; linha 26 o termo linear, linha 28 a lei de erro, linha 66 o "exatamente zero" que OP-171 mede na rota float |
| LEG-PAPER-KUMMERCARRIES | legacy/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.tex | 73230c90e7a0b50d0a652b549ce022805ae3e3e80fe05cbbc9078e74bb7cf9ac | a DERIVACAO SIMBOLICA da forma fechada, linhas 325-360 — o portao 6 manda derivar dali e nao copiar a constante; linhas 207, 240, 289 e 311 declaram "validada computacionalmente para multiplos primos e potencias" SEM nomear faixa |
| LEG-EXP-16-KUMMER-CUMULATIVE-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py | 65574255062677798446531f2b30747fa6a0bfc7eafe2ce340feb041866e6481 | o script que a celula de C-093 nomeia como artefato; linhas 50-51 fixam primes = [2, 3, 5] e os tetos de m |
| LEG-OUT-CSV-KUMMER-CUMULATIVE-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_cumulative_valuation.csv | 256c17cac9be1bc59b910b6c4f976382e19e63d809537daafeee458b2dc0c3a8 | portao 7: as 23 linhas de Observed_Cumulative em p de {2,3,5}, regressao independente do legado |
| RES-T-065 | research/tarefas/T-065/outbox/resultado.md | 7c121e394c6601e8e4e8069581d42c16a9926b089e7085a37d5436dba44007ee | secao 5.1 publica T=577 846 152 para p=13 m=4; secao 5.3 define a coluna por fatoracao real palavra por palavra e para em 13,3 por LIMITE DE TEMPO; secao 3 os tetos; secao 9 o ambiente. Tarefa CONCLUIDA |
| RES-T-067 | research/tarefas/T-067/outbox/resultado.md | eeb9117625c6c100cbe4d5cbef32dadd11ac06e4b95d14dfcb5821625572166b | secao 3 a tabela dos tres niveis; 6.1 o controle positivo; 6.3 o mecanismo; 7.1 o lockstep; 10.1/10.3/10.4 a curva, o teto e a rodada interrompida; 14 o ambiente. FONTE MUTAVEL: ver limite 12.2 — quatro passagens sob correcao por RC-T-067 |
| RC-T-067 | research/revisoes/RC-T-067-as-duas-colunas-dao-t-identico-em-todo-primo-medido-5-pontos.md | 41d397a38a5fdca205379964d2947e6617fd5e1f12dd1bf9570afde0922bab4e | PARECER BLOQUEANTE ABERTO contra RES-T-067, integral. Achado 1 e a leitura operativa da secao 12.1; Achado 2 e a armadilha do denominador do controle; Achado 3 e a inconsistencia do CSV. Leia junto com RES-T-067, nunca sozinho |
| RC-T-065 | research/revisoes/RC-T-065-o-braco-1-do-criterio-de-morte-era-infalsificavel-na-quantid.md | 8d496d6f31616f19741cade3340b6bff1fe40b737e0d58cde49b50627c4197ff | o parecer de merito sobre a entrega que publicou o valor de referencia; secao 3.4 os seis pontos de p=17,19,23 e a leitura do braco 2 |
| RC-T-063 | research/revisoes/RC-T-063-o-gate-de-tautologia-do-papel-secao-3-nao-foi-rodado-e-rodad.md | 28a1fc2778c5b95157beb78aa41068a5a04d8d28911662c470d25204317df700 | o gate de base composta verbatim, que e o desenho do controle positivo da secao 9. Leia a TABELA, nao o resumo do Achado 1 — OP-180 mede a divergencia entre os dois |
| OP-193 | research/oportunidades/OP-193-o-rotulo-coluna-por-fatoracao-real-cobre-duas-contas-com-con.md | 84d1f968aa6c4132a621ce6054d2efe0c21978c1ac0a68aea6395a34b9914f5e | secao 3: o rotulo que cobre duas contas com conteudo oposto, e por que o portao 1 existe |
| OP-174 | research/oportunidades/OP-174-montar-contexto-js-nao-congela-py-nem-csv-de-outbox-de-taref.md | d3388db776ba767deb4f4a276799c0f39117178dfd38afbdd92a8f4ec1d5375f | limite 12.3: por que o codigo das duas entregas anteriores nao esta neste bundle |
| OP-180 | research/oportunidades/OP-180-a-frase-de-resumo-do-achado-1-de-rc-t-063-diz-que-a-coluna-a.md | dbd7456ba7cf342db74a59b90aa7b1f7c6c1c0010720671633f8df51437346c8 | secao 10: o resumo de RC-T-063 diz False em toda base composta e a tabela mostra True em 3 das 10 |
| OP-181 | research/oportunidades/OP-181-gate-de-base-composta-que-calcula-v-b-como-min-sobre-fatores.md | 2dee9caa96ae6cc55c7a00036331befbf54fe44b6e0db99967fe4b3d9204afb2 | secao 9, primeira armadilha: v_b por carries ou por min sobre fatores perde o poder do controle |
| OP-118 | research/oportunidades/OP-118-nulo-entra-como-controle-sem-que-ninguem-meca-o-poder-dele-c.md | 6aadbdf81e5fd18240b41e77207fb911619fde7dab3c937d8e2e8d521578f0da | secao 9, segunda armadilha: nulo que entra como controle sem que ninguem confira se podia rejeitar |
| OP-149 | research/oportunidades/OP-149-manifesto-de-t-054-secao-8-nomeia-o-cross-check-legendre-x-c.md | dbef340552a5615f32ac7614d0981ce9dae3b17a2b9d112c5faa75edafd43f3f | portao 6: cross-check que e a mesma identidade computada duas vezes nao pode falhar por erro de modelo |
| OP-171 | research/oportunidades/OP-171-a-coluna-difference-do-csv-de-17-desvia-da-lei-exata-ate-2-2.md | 9ca813f77ea91d7d4cad7d63f5e318eb91b267fd3c65ee90bfd9db63bc3b7977 | secao 10: cancelamento catastrofico na rota float contra uma lei que e exatamente zero |
| OP-152 | research/oportunidades/OP-152-compute-ap-fast-de-m2-ec-psie-cpp-usa-0-como-sentinela-de-3-.md | fda49a21cdd3ae08c512d921118c9ebf8cd9e7853f4b42b61b1ab6e8f9bbad79 | secao 10: sentinela no codominio, e v_13 = 0 e valor legitimo |
| OP-172 | research/oportunidades/OP-172-o-poder-de-um-teste-de-decaimento-vive-no-extremo-barato-da-.md | 9532bbf97d314a33b16ea6e57043540fb4df7e1781b312b479253f3295223344 | o poder discriminante vive no m pequeno e cai com o primo; le junto com a tabela de orcamento da secao 6 |
| OP-160 | research/oportunidades/OP-160-rota-21-declara-validacao-empirica-num-script-que-nao-mede-n.md | b7070b101e9f05a6e0dfdcfb73c8195fab98aefeca787af7adc6957c8498d33f | Rota 21 declara validacao empirica num script que nao mede o que ela afirma; le junto com as linhas 207/240/289/311 do preprint |
| OP-147 | research/oportunidades/OP-147-varredura-por-lista-de-grafias-perdeu-2-de-5-ocorrencias-de-.md | addd2a7e0c730943c3984bc67597d9eec507d4e4952ed2a735b8a48b6dc3ac89 | criterio de aceitacao 8: varredura por lista de grafias perde ocorrencia; declare o metodo por arquivo |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-067/outbox/coluna-aritmetica.py | LIMITE DE FERRAMENTA, medido nesta montagem (12.3): parseMarkdownFile devolve id nulo para .py em research/, researchFrameworkSource nao resolve, e a referencia bloquearia a montagem. E a implementacao do nivel A cuja curva de custo esta na secao 6. OP-174, aberta |
| research/tarefas/T-067/outbox/coluna-aritmetica.csv | mesmo limite: id nulo para .csv em research/. As linhas de p=13 estao transcritas verbatim no limite 12.4 |
| research/tarefas/T-065/outbox/contagem-carries.py | mesmo limite. E a implementacao que produziu o valor de referencia 577 846 152 e a coluna T_por_fatoracao_real. Terceira ocorrencia de OP-174 nesta linhagem |
| research/tarefas/T-065/outbox/contagem-carries.csv | mesmo limite. As linhas de p=13 estao transcritas verbatim no limite 12.4 |
| research/migracao/propriedade.md | puxado pelo plano automatico como Wikilink de MAPEAMENTO-LEGADO.md e RETIRADO da tabela de Arquivos por esta montagem: 188.232 B de ledger de migracao que esta medicao nao usa, e nenhuma fonte cientifica deste bundle esta registrada nele (limite 12.5). As duas tabelas concordam, ao contrario do manifesto de T-063 que OP-175 mede |
| research/tarefas/T-063/outbox/resultado.md | a origem de T-065, nao desta tarefa: o que dela importa aqui esta medido em RC-T-063, congelado integral |
| research/tarefas/T-067/outbox/propostas.md | as tres propostas de T-067, ja decididas; a que criou esta tarefa esta transcrita na secao Instrucoes da propria tarefa.md e reproduzida no limite 12.1 |
| research/revisoes/RC-T-063.log.md, RC-T-065.log.md e RC-T-067.log.md | historico de arquivo append-only das revisoes: proveniencia de edicao, nao conteudo cientifico |
| legacy/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md | achado pela varredura por FORMA (OP-247) e excluido por redundancia medida: a linha 180 repete epsilon_p(m) = (p+1)/((p-1)(p^m+1)) e a 183 a mesma derivacao que paper_kummercarries.tex 325-360 desenvolve integralmente. O preprint .tex entrou; este nao acrescenta |
| legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/12, 13, 14, 15, 17 e 18 | medido em T-067 secao 3.3: os cinco fixam primes = [2, 3, 5] e nao acrescentam precedente fora de {2,3,5}; o p=7 de 12_kummer_single_carry ja foi julgado em RES-T-065 secao 6 |
| legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/plots/ e images/ | graficos PNG: binarios, montar-contexto.js recusa nao-UTF-8 (INVALID_TEXT). O que cada um plota esta legivel nas chamadas plt.savefig do script 16, congelado |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
