---
id: RES-T-088
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-088
papel: agente-cientifico
ator: agente-3
estado_execucao: passou
motivo_estado: nenhuma das tres clausulas do criterio de morte disparou; os dois fontes contem a subtracao, os dois MAX_P diferem por 100x, e a rotina foi localizada por leitura em ambos
nivel_rigor: R2
criado_em: 2026-08-21
atualizado_em: 2026-08-31
---

# T-088 — resultado

## 0. Saída, em uma linha

**Estado de execução: `passou`. Nenhuma das três cláusulas do critério de morte disparou.**
Os dois fontes implementam a mesma **fórmula** de detrend — `S₂(X) − μ·π(X)`, com `μ` a média
global de `a_p/√p` sobre a faixa inteira do próprio programa — em **escalas diferentes por um
fator 100** (`MAX_P = 10⁹` contra `10⁷`). Logo `:40`/`:47` e `:67` de
`resultados_m2_ec_2026-05-16.md` **não** são erro de nome: as três atribuições são verdadeiras,
e o que o documento tem é duplicação real de papel, não troca de programa. O `0.894` é de
`m2_ec_fast.cpp`, e quem o fixa é a escala, não a prosa.

## 1. Hipótese, predição, critérios (papel §2) — escritos antes de abrir os fontes

- **Hipótese:** se `m2_ec_fast.cpp` e `m2_ec_detrended.cpp` fossem dois programas reais e não um
  erro de nome no documento, então **ambos** conteriam a subtração de `μ·π(X)` e os dois `MAX_P`
  seriam **diferentes**, porque o mecanismo que explica dois arquivos com o mesmo papel é serem
  runs de escalas distintas — e não o mesmo run citado com dois nomes.
- **Predição:** ao ler os dois fontes, espera-se localizar em cada um as três peças da rotina
  (definição de `μ` como média, subtração de `μ` do acumulado, produto `μ` × contagem de primos)
  e dois literais `MAX_P` distintos.
- **Critério de sucesso:** apoiada se as três peças aparecerem nos dois arquivos e os dois
  `MAX_P` diferirem.
- **Critério de morte:** o pré-registrado na proposta, três cláusulas, reproduzidas em
  `instrucoes.md` e conferidas uma a uma na §4.
- **Rigor pretendido:** `R2`. Não sobe a `R3` nesta rodada porque a conclusão é documental e por
  leitura: nenhum dos dois binários foi compilado ou executado, e a §7.2 nomeia o que só a
  execução decidiria.

## 2. O que rodei, e é a única fonte dos números abaixo

`outbox/codigo/medicao.js`, 1 execução, Node.js v26.7.0, sem flags. Lê apenas de
`bundle/arquivos/`; escreve apenas `outbox/tabelas/saida_medicao.txt`. Saída integral no
artefato — **todo número deste documento sai de lá**, e o texto abaixo nomeia o portão ou a
medição de onde vem.

```
node research/tarefas/T-088/outbox/codigo/medicao.js
```

**Não compilei e não executei `m2_ec_fast.cpp` nem `m2_ec_detrended.cpp`.** A cláusula 3 existe
justamente para o caso de leitura não bastar, e ela não disparou (§4.3).

## 3. Ground truth primeiro (papel §3) — os dois portões, no próprio output

**Portão 0 — identidade dos objetos.** Recomputei `sha256` dos dois fontes congelados e comparei
com o valor que `instrucoes.md` declara:

```
m2_ec_fast.cpp         13159 B  4a367ad3...d48e7e  CONFERE
m2_ec_detrended.cpp    12713 B  f2c17abe...376f210 CONFERE
portao 0: PASSOU
```

**Portão 1 — crivo próprio contra a tabela do papel §3.** O programa roda um crivo de
Eratóstenes próprio e só depois compara com a tabela. Nenhum valor de `π` foi copiado:

```
pi(1000000)  crivado = 78498    tabelado = 78498    CONFERE
pi(10000000) crivado = 664579   tabelado = 664579   CONFERE
portao 1: PASSOU
```

`π(10⁹) = 50 847 534` **não** foi crivado (custo). Onde ele aparece — §5 e §6 — entra rotulado
como **tabelado** no papel §3, e é assim que o output o imprime.

Os dois portões passaram; sem isso nenhum número desta entrega valeria.

## 4. As três cláusulas de morte, uma a uma

### 4.1 Cláusula 1 — "apenas um dos dois contém subtração de drift": **não dispara**

Não busquei por tema. A medição 2 do script procura as **três peças** que a conta
`S₂(X) − μ·π(X)` exige, e exige as três juntas: peça isolada não decide.

| peça | `m2_ec_fast.cpp` | `m2_ec_detrended.cpp` |
|---|---|---|
| (a) `μ` = soma / contagem de primos | `L218: double mu=S2/total_primes;` | `L131: double mu_total = sum_apsp / primes.size();` |
| (b) subtração de `μ` do acumulado | `L225: samples[i].s2d=samples[i].s2r - mu*(double)samples[i].pi_x;` | `L141`, `L143: S2d[i] = S2d[i-1] + ap[i]/sqrt((double)primes[i]) - mu_total;` |
| (c) produto `μ` × contagem | `L221`, `L225` | `L136: printf("  Drift em X=10M: μ × π(X) = %.1f\n", mu_total * primes.size());` |

`fontes com a rotina completa: 2 de 2`. **A cláusula não dispara**, e por isso a divergência de
`OP-309` **não** é erro de nome.

Que `L143` seja algebricamente `S₂(X) − μ·π(X)` é leitura minha, não saída de programa, e é
elementar: a recorrência subtrai `mu_total` uma vez por primo, e no índice `i` já foram `i+1`
primos, logo `S2d[i] = S2[i] − mu_total·(i+1)`, com `i+1 = π(p_i)` porque o vetor `primes` é
denso a partir de `p=2` (`L101-L103`). `L136` imprime esse mesmo produto sob o nome `μ × π(X)`,
que é a forma fechada da recorrência.

### 4.2 Cláusula 2 — "os dois `MAX_P` são iguais": **não dispara**

```
m2_ec_fast.cpp         L131  MAX_P = 1000000000  (10^9)   const i64 MAX_P=1000000000LL; // 10⁹
m2_ec_detrended.cpp    L 98  MAX_P = 10000000    (10^7)   const int MAX_P = 10000000;  // 10M
MAX_P iguais? NAO  (razao 100)
```

**A rival desta cláusula veio de `RES-T-061` e foi excluída por medição.** `RES-T-061` (linhas
322–325 do arquivo congelado) mede que `m2_ec_psiE.cpp:135` faz
`if (argc > 1) MAX_P = atoll(argv[1]);`, e conclui que *ler `MAX_P` no fonte dá o padrão, não a
escala da corrida*. Se isso valesse aqui, comparar os dois literais não decidiria nada. Medido:

```
m2_ec_fast.cpp         ocorrencias de argc/argv/getenv: 0   assinatura: L129: int main(){
m2_ec_detrended.cpp    ocorrencias de argc/argv/getenv: 0   assinatura: L91: int main(){
MAX_P sobrescritivel em algum dos dois? NAO
logo o literal e a escala da corrida? SIM
```

Nenhum dos dois lê `argv`, `argc` ou `getenv`, e as duas assinaturas de `main` são sem
parâmetros. O literal **é** a escala. Isto concorda com `RES-T-061` L325, que já registrava que
os outros dois artefatos daquela lista não leem `argv`.

O `MAX_P` de `L98` que `RES-T-061` L159 registra — `const int MAX_P = 10000000;`, `10^7` —
**confere** com o que medi aqui. Não há divergência com `T-061`.

### 4.3 Cláusula 3 — "algum fonte não é legível o bastante para localizar a rotina": **não dispara**

Medido nos dois: 6 `#include`, todos de biblioteca padrão, **0** cabeçalhos locais entre aspas,
`int main()` presente, **0** ocorrências de `fopen`/`ifstream`/`ofstream`/`freopen`. Nenhum dos
dois lê arquivo de dados externo, e a rotina de detrend foi localizada por linha em ambos (§4.1).
A pergunta coube em leitura, como a montagem previu.

## 5. A pergunta que a tarefa faz: `:40` e `:67` descrevem duas implementações reais?

**Sim, e nenhuma das duas linhas erra o nome do programa.** Os três fatos que sustentam:

1. os dois fontes contêm a rotina (§4.1);
2. os dois tetos diferem por 100× (§4.2);
3. a escala de cada fonte **casa com a contagem de primos que o corpus atribui a ele**:

| fonte | `MAX_P` | `π(MAX_P)` | linha do corpus que cita essa contagem |
|---|---:|---:|---|
| `m2_ec_fast.cpp` | `10⁹` | `50 847 534` (tabelado) | `05-16:47` "50.8M", `05-16:65` "50.8M primos, θ=0.894", `05-14:8` "50.8M primos até 10⁹", `05-14:55` "37 min, 50.8M primos" |
| `m2_ec_detrended.cpp` | `10⁷` | `664 579` (crivado, §3) | `05-14:54` "26s, 664K primos", `05-14:10` "θ_EC(detrended, 664K) … Run anterior (10M)" |

**Quem produziu o `0.894` é `m2_ec_fast.cpp`**, e o discriminador é aritmético, não retórico:
`50.8M` é `π(10⁹)`, que é o `MAX_P` desse fonte; a única linha do corpus que dá θ para a escala
de `664K` é `05-14:10`, e ela diz `0.96`, não `0.894`. Na data desta entrega, isso ainda não
fechava `OP-309`, porque o documento legado continuava sem a atribuição explícita. Em
2026-08-31, `RES-T-085` §5.1 incorporou este resultado como camada de correção sem reescrever a
fonte histórica, encerrando a pendência documental.

## 6. Anomalias (papel §7) — reportadas antes de interpretadas

### 6.1 `RES-T-085` §5.2 identifica `664579` como `π(10⁶)`, e `π(10⁶) = 78 498`

- **Esperado:** que o teste que `T-085` §5.2 propõe para separar "10M primos" de "664K primos"
  se apoiasse no valor tabelado correto.
- **Observado:** `RES-T-085` §5.2 escreve *"`664579` é π(10⁶), valor tabelado"* e conclui daí que
  *"664K primos" seria um run até `10⁶` e "10M primos" um run posterior até o `MAX_P = 10000000`*
  — isto é, **dois runs**. Meu crivo (§3, portão 1) devolve `π(10⁶) = 78 498` e
  `π(10⁷) = 664 579`. O output imprime a comparação explicitamente:
  `664579 == pi(10^6)? NAO` / `664579 == pi(10^7)? SIM`.
- **Por que é estranho:** com o valor certo, as duas escalas deixam de ser incompatíveis.
  `10M` é o **teto** `X = MAX_P = 10⁷` e `664K` é `π` **desse mesmo teto**. São a mesma execução
  descrita por duas grandezas diferentes — teto e contagem —, exatamente a distinção que o papel
  §6 exige de todo número ("absoluto × relativo, contagem × densidade"). `05-14:10` já traz as
  duas juntas na mesma linha: *"θ_EC(detrended, 664K) … Run anterior (10M)"*.
- **Teste que distingue engano documental de duas execuções:** o que rodei — comparar `664579`
  com `π(10⁶)` e `π(10⁷)` por crivo próprio. Distingue porque `664579 = π(10⁷)` é identidade
  aritmética, não interpretação.
- **Onde isso pertence:** `OP-310` foi criada sobre exatamente essas duas escalas. **Não abri
  oportunidade nova**; propus a correção em `outbox/propostas.md`, porque o achado era sobre
  `RES-T-085` e sobre `OP-310`, e não era desta tarefa consertá-los. Em 2026-08-31 a correção
  foi incorporada a `RES-T-085` §5.2 e `OP-310`/`OP-325` foram encerradas juntas. `OP-310` não
  estava no bundle: o que esta entrega afirma dela vem da citação em
  `RC-T-085` (`## Oportunidades`), que está congelada, e não de leitura do arquivo.

### 6.2 O detrend é a mesma fórmula, mas o que entra nele não é a mesma soma

- **Esperado:** que "o mesmo detrend" e "o mesmo número detrendado" fossem a mesma afirmação.
- **Observado:** a fórmula é a mesma (§4.1), e o **motor de `a_p` que a alimenta é diferente**:

| eixo | `m2_ec_fast.cpp` | `m2_ec_detrended.cpp` |
|---|---|---|
| motor de `a_p` | `L99: if(!cornacchia(p,s,t)&&!eisenstein_bf(p,s,t))return 0;` | `L81: if(!eisenstein(p,s,t))return 0;` |
| teto da busca de ponto na curva | `L103: for(i64 x=1;x<200;x++)` | `L68: for(long long x=1;x<p&&x<1000;x++)` |

- **Por que é estranho:** `μ` é a média de `a_p/√p` sobre **todos** os primos da faixa
  (`L218`, `L131`). Dois motores com taxas de falha diferentes produzem somas diferentes e
  portanto `μ` diferentes, sem que nada no output acuse. E `OP-288` já mede que `compute_ap` de
  `m2_ec_detrended.cpp:79-89` devolve `0` em cinco caminhos de falha, num codomínio onde `a_p=0`
  é também o valor certo do primo inerte — um ponto de busca não encontrado dentro do teto
  `x<200` (fast) ou `x<min(p,1000)` (detrended) entra na soma como se fosse resposta.
- **Consequência para a leitura, e ela é a fronteira desta entrega:** "os dois implementam o
  mesmo detrend" é verdade **da fórmula** e não é garantia **do número**. Comparar `0.894` com
  `0.96` como se fossem a mesma medida em duas escalas assume que os dois motores concordam, e
  isso não foi medido — nem por mim, nem por nenhuma fonte do bundle.
- **Teste que distingue:** rodar os dois `compute_ap` sobre a mesma faixa de primos e contar
  divergências. **Não rodei** — é execução, e a fronteira desta tarefa é leitura (§8).

### 6.3 `mu_split` é calculado, impresso, e não entra no detrend

`m2_ec_detrended.cpp:132` define `double mu_split = sum_apsp / count_nonzero;` e `L135` o
imprime; o detrend de `L141`/`L143` usa `mu_total`, não `mu_split`. `m2_ec_fast.cpp` não tem o
símbolo (`mu alternativo … fast: (nenhuma linha casa)`). É diferença entre os dois fontes que
**não** é diferença de detrend — registro para que quem diffar os dois não a leia como tal.

### 6.4 O qualificador "detrend com π(X) exato" não discrimina os dois

Lendo `resultados_m2_ec_2026-05-14.md:9`, a linha `θ_EC(detrended, 50M) | 0.894 | 0.686` traz a
nota *"Detrend com π(X) exato"*, que se lê como a propriedade que separa esse run do de `:10`.
Pela leitura dos fontes, **os dois** usam contagem exata de primos: `fast` guarda `pi_x` por
amostra (`L145`, `L169`, `L200`, `L225`) e `detrended` usa o índice `i+1` do vetor denso
(`L143`), que é `π(p_i)`. O que separa os dois runs é a escala e o motor de `a_p`, não a exatidão
de `π`. Anomalia de rótulo, não de código.

### 6.5 Propriedade compartilhada que nenhum dos dois documenta

Nos dois fontes `μ` é estimado sobre a faixa **inteira** (até `MAX_P`) e depois subtraído em cada
`X` amostrado, inclusive nos `X` muito menores que `MAX_P` (`L218`+`L225` em fast; `L131`+`L143`
em detrended). Isto é, o valor detrendado em `X` usa informação de primos **acima** de `X`. É
igual nos dois — não é diferença, e não afeta nenhuma cláusula —, mas é premissa que qualquer
leitura de `θ` herda, e não achei linha em nenhum dos dois documentos congelados que a declare.

## 7. Explicações rivais

**Rival 1 — `:67` seria rótulo herdado do nome do arquivo, sem implementação real.** Excluída:
`L131`, `L141` e `L143` de `m2_ec_detrended.cpp` são a implementação, e `L136` imprime o produto
`μ × π(X)` com esse nome. O rótulo tem lastro no código.

**Rival 2 — `:40` atribuiria a `m2_ec_fast.cpp` um detrend que ele não faz.** Excluída: `L225` é
literalmente `s2r - mu*pi_x`.

**Rival 3, e é a que sobrevive parcialmente — "mesma fórmula" seria suficiente para "mesmo
detrend".** Não excluída, e por isso está na §6.2 como anomalia e na §8 como limite: a fórmula é
idêntica, a entrada dela não foi comparada, e um teste de leitura não podia compará-la.

**Rival 4 — os dois `MAX_P` seriam iguais e a diferença estaria só na prosa.** Excluída pela
medição 1: `10⁹` contra `10⁷`, com a linha de cada um.

**Rival 5, herdada de `RES-T-061` — o literal `MAX_P` seria só o padrão, sobrescritível por
`argv`, e a comparação de literais não decidiria a escala.** Excluída por medição: `0` ocorrências
de `argc`/`argv`/`getenv` nos dois fontes, `main()` sem parâmetros em ambos (§4.2). Esta rival não
é minha: veio de `RES-T-061` L322-325, que a mede em `m2_ec_psiE.cpp`, e teria invalidado a
cláusula 2 se eu não a tivesse rodado.

## 8. Limitações e o que ficou fora do escopo

- **Não compilei nem executei** nenhum dos dois programas. Toda afirmação sobre o que eles
  *fazem* é leitura de fonte congelado, com a linha citada; nenhuma é medição de execução.
- **Não comparei os `a_p` produzidos pelos dois motores** (§6.2). É a pergunta que este resultado
  abre e não fecha.
- **Não toquei `θ_EC`, GRH, nem o estado de `C-013`.** A cerca do bundle é explícita: `R-09`
  retrata *"Σa_p/√p é soma correta para M₂ EC"* e os dois fontes computam essa soma; `C-013` está
  com `⚠️` em `REGISTRY.md:101` e `OP-294` mede que o registro discorda de si sobre ele. Minha
  pergunta é documental — *que rotina cada fonte implementa* — e sobrevive a `R-09` sem depender
  dele. **Nada aqui promove claim**, e o `0.894` é citado apenas como string que aparece em linha
  de documento, nunca como valor validado.
- **Não remedi o cruzamento escala × quantidade de `T-085` e não rearbitrei a lista de `:64-68`**
  (`OP-151`), como a fronteira do bundle manda.
- `π(10⁹)` entra tabelado, não crivado (§3).
- `OP-310` e `LOG_PESQUISA.md` não estão no bundle; o que digo dos dois vem de citação congelada
  (`RC-T-085` e `RES-T-085` §5.2), e está marcado como tal na §6.1.
- **Na data desta entrega, `OP-309` ainda não era fechada por ela** (§5), embora sua primeira
  cláusula de morte — "apenas um dos dois contém subtração" — já tivesse sido medida e não
  disparasse. A camada de correção foi incorporada a `RES-T-085` §5.1 em 2026-08-31.

## 9. Propostas

Três, em `outbox/propostas.md`: a correção de `RES-T-085` §5.2 / `OP-310` (§6.1), a comparação
dos dois motores de `a_p` (§6.2), e o registro do rótulo de `05-14:9` (§6.4). Não julgo nenhuma
delas.

## 10. Proveniência

| artefato | o que é |
|---|---|
| `outbox/codigo/medicao.js` | o programa; lê só `bundle/arquivos/`, escreve só a tabela |
| `outbox/tabelas/saida_medicao.txt` | saída integral da única execução, com os dois portões |

**Abri e li**, tudo de `bundle/arquivos/`: os dois `.cpp` (integrais, `sha256` conferido §3), os
dois `resultados_m2_ec_*.md` (integrais), `RES-T-085` §5, `RC-T-085` (seção `## Oportunidades` e
o menor conserto), `RES-T-061` (as linhas de `MAX_P`: 159, 248, 322-325), `OP-309` (integral),
`OP-288` (`## Oportunidade`), e o papel `agente-cientifico` (integral).

**Não abri, e o que digo delas vem de citação já congelada em `instrucoes.md`, não de leitura
minha:** `REGISTRY.md`, `RETRACTIONS.md`, `STATE.md`, `OP-294`, `OP-151`. Toda afirmação sobre
`R-09`, `C-013` e `C-108` nesta entrega é repasse dessa citação — está na §8 como cerca, e não
sustenta nenhuma conclusão minha. `OP-310` e `LOG_PESQUISA.md` não estão no bundle (§6.1).

## 11. Absorção posterior das correções documentais

Em 2026-08-31, sem nova execução científica, os resultados regeneráveis já publicados nas
§§3–6 foram transportados para `RES-T-085` §§5.1–5.2. Essa camada explicita que `0.894`
pertence a `m2_ec_fast.cpp` e que `10M`/`664K` são teto e contagem da mesma execução de
`m2_ec_detrended.cpp`. O transporte encerra conjuntamente `OP-309`, `OP-310` e `OP-325`; não
altera o output, os fontes, a fonte legada nem o veredito de T-088.
