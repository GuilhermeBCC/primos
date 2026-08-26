---
id: bundle:cf579b66-a197-4981-90f1-0e49250709d1:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:cf579b66-a197-4981-90f1-0e49250709d1
---

# Instrucoes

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

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
