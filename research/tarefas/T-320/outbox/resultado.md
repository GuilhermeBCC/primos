---
id: RES-T-320
tipo_documento: operacao.resultado
estado_documental: rascunho
autoria: Guilherme Farias Lima
tarefa_id: T-320
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# RES-T-320 — Verificação independente de ω(C1000.9) ≤ 114: conferência estrutural própria, amostra nova de nós theta e cota de arredondamento da Cholesky

**Autoria.** A hipótese, a árvore "primeiro vértice" e o theta certificado são de **Guilherme Farias Lima**
(`arvore-c1000-2026-12-03.md`, do bundle). O agente `sub-cient-f` escreveu três instrumentos novos, mediu e documentou; nada
aqui é descoberta do agente, e nada aqui promove claim (`AGENTS.md` §2.1, §2.2, §2.5).

**Estado de execução: `passou`** para as três medições do critério de morte que cabem ao executor: (1), (2) e (3). **Rigor
alcançado: R1** (resultado computacional, `em_teste`). `passou` significa só que a execução satisfez o critério pré-registrado;
não é teorema, nem claim, nem "ω(C1000.9) ≤ 114 provado". **Não medidas por este executor:** a metade do critério (4) que é do
`revisor-critico` (furo lógico) e a que pede um clique de 115 vértices, e o critério (5) (teto publicado ≤ 114 anterior a
2026-12-05), que exige busca externa e na etapa 1 o bundle é o mundo. Ver §6.

## 1. O que foi declarado antes de rodar

`outbox/tabelas/declaracao-amostra.txt` fixa a semente (20261207), o PRNG (mulberry32), o embaralhamento (Fisher–Yates), a
população, a regra de sorteio em quatro partes (A a D) e o ambiente por nó. Foi escrito **antes** de `amostrar.js` rodar e antes
de o TSV ser aberto; o horário da declaração é `2026-12-07T12:40:12-03:00` (`date -Iseconds`, linha 3 do arquivo); `amostra.tsv` foi
gravado às 12:40:44 (`ls -l --time-style=full-iso`), 32 s depois. Entre os dois, só foram acrescentadas quatro anotações
`[juízo: parâmetro de projeto]` nas linhas dos parâmetros (mtime da declaração 12:40:18), para que o gancho de números sem fonte
do projeto aceitasse o texto; nenhum valor mudou.

**Ambiente.** Node v26.7.0 (rodapé de erro do próprio Node numa execução da sessão); CPU i5-13420H, 8 núcleos físicos e 12 lógicos, 24280 MB
de memória total (`Get-CimInstance Win32_Processor`, `Win32_OperatingSystem`). Os instrumentos rodaram sobre uma **cópia dos
bytes do bundle** (`bundle/arquivos/`, mesmos `sha256` do manifesto, conferidos com `sha256sum`: `C1000.9.clq`
`3c63c9b0…`, `rodada-alvo115.tsv` `d3437aac…`), numa pasta com a mesma topologia do lab (`dados/`, `experimentos/`,
`experimentos/arvore-c1000/`), porque `arvore-c1000-reexecutar.js` resolve dados e TSV por caminho relativo. Nenhum arquivo do
repositório fora do bundle foi lido na etapa 1.

## 2. Conferência estrutural própria (critério de morte 1)

**Instrumento.** `outbox/codigo/conferencia-propria.js`, escrito do zero: não faz `require` de nenhum arquivo do lab, o
executor **não abriu** `arvore-c1000-conferir.js` (nem o copiou), e o driver `arvore-c1000.js` só foi lido para ler o argumento
(§2 do relatório), não como fonte de ordem ou de nós. Recomputa de `C1000.9.clq`: o grafo, a ordem de degenerescência (retira
sempre o de menor grau no que resta; empate, menor índice), os 1000 nós de vértice (`a = 113`) e, para cada nó que o TSV diz ter
ramificado (`grande` ou `falhou`), todos os filhos (`S_w`, `a − 1 = 112`). Para cada nó exigido confere: linha presente, `|S|`
e `a` iguais aos recomputados e saída coerente (`livre`: `|S| ≤ a`; `dsatur`: coloração **própria** válida com `≤ a` cores,
conferida aresta por aresta; `theta`: λ numérico e `λ < a + 1`; `grande`/`falhou`: ramifica).

**Comando e saída** (`outbox/tabelas/conferencia-propria.saida.txt`):
`LAB=<pasta do lab> node research/tarefas/T-320/outbox/codigo/conferencia-propria.js > research/tarefas/T-320/outbox/tabelas/conferencia-propria.saida.txt`

- grafo: `n 1000`, `m` declarado `450079`, arestas únicas `450079`, laços `0`, assimetrias `0`;
- ordem: degenerescência `874`, permutação válida `true`;
- árvore: nós exigidos `75314`, linhas do TSV `75314`, sem linha `0`, outras falhas `0`, linhas do TSV fora da árvore `0`;
- por profundidade: `{"0":1000,"1":74314}` (nenhum filho ramifica);
- saídas `{"livre":10651,"dsatur":16137,"theta":48438,"grande":77,"falhou":11}`;
- coloração própria validada aresta por aresta nos `16137` nós `dsatur` (`guloso-grau` `14937`, `dsatur` `1200`);
- menor folga do theta (`a + 1 − λ` do TSV, 4 casas): `0.0001`, nó `340/535`, `|S| 724`, `a 112`;
- veredito do script: `CONFERIDO` (`6488 ms`).

**Comparação com `conferir.saida.txt`** (`outbox/codigo/comparar-com-conferir.js`, saída em
`outbox/tabelas/comparacao-com-conferir.saida.txt`): `campos divergentes: 0` nos nove campos comparados (nós exigidos, linhas,
chaves repetidas, saídas por tipo, 1200 nós de dsatur, menor folga, nó da menor folga, linhas fora da árvore, erros). **Não
divergem.** Duas conferências que concordam não são duas evidências do mesmo erro de mérito: ambas leem o mesmo TSV e o mesmo
argumento; o que a minha acrescenta é a independência de **código** (ordem, travessia, coloração).

**Controles do instrumento** (mesma saída):
- *negativos, sete mutações do TSV em memória* (apagar linha theta; λ acima de `a + 1`; `|S|` alterado em 1; theta trocado por
  `livre`; linha extra; nó ramificado trocado por saída; `dsatur` declarado acima de `a`): **7 de 7 reprovadas**;
- *cobertura*, 30 grafos aleatórios pequenos (n 28 a 40), com ω exato por busca: a mesma travessia, com oráculo exato no lugar do
  theta, **cobre com alvo ω + 1 e não cobre com alvo ω em 30 de 30** — isto testa o argumento do §2 (primeiro vértice, filhos
  `S_w`, `a − 1`) em instâncias onde a resposta é conhecida, não em C1000.9;
- *positivo de coloração*: `K_{3,3}` dá 2 cores válidas.

**Veredito (1):** a conferência estrutural própria **não achou** nó exigido sem saída coerente. O critério de morte (1) não
disparou.

**Limite.** A conferência estrutural confere o *rito* da árvore; que `λ_max(M) < a + 1` valha em cada nó theta é o objeto de §3 e
§4, e só por amostra.

## 3. Amostra nova de nós theta reexecutados (critério de morte 2)

**Sorteio.** `LAB=<pasta do lab> node research/tarefas/T-320/outbox/codigo/amostrar.js > research/tarefas/T-320/outbox/tabelas/amostra.tsv`
(`amostra.stderr.txt` traz os denominadores). População `P` = linhas `theta` menos os 41 já reexecutados: `48397`
(`48438 − 41`). Elegíveis por faixa de `m`: `0` em 1–200; `2516` em 201–300; `10014` em 301–400; `10141` em 401–500; `10213`
em 501–600; `10438` em 601–700. Resultado: **31 nós** (mínimo exigido 30), **9 com `|S| > 700`** (mínimo 5), os **5 de menor
folga** ainda não reexecutados (`82`, `732/641`, `588/839`, `564/164`, `789/65`, folga `0.0002` cada, que é o piso do TSV com 4
casas), `|S|` de 279 a 809.

**Parte D vazia, e por quê** `[medido]`. A regra pedia 3 nós entre as 96 primeiras linhas (a época do código denso). `P` não
tem nenhum: os theta dessas linhas são os 8 que já estavam nos 41. A coluna `ms/it` do TSV mostra a fronteira (nós das linhas
89 a 96: de 835 a 917 ms por iteração; nós das linhas 97 a 124: de 112 a 139 ms por iteração, por
`awk` sobre `rodada-alvo115.tsv`). Consequência: **o caminho `DENSO=1 REORT=2 JACOBI=1` não está na amostra nova**; está nos 8
reexecutados pelo lab, e, como extra, na §5 (cota aplicada aos mesmos 8).

**Reexecução com o script do lab.** `REORT=1 ITMAX=3000 xargs -P 11` sobre as 31 chaves, `node arvore-c1000-reexecutar.js
<chave>`, a partir da pasta `experimentos/` (cópia do bundle). Saída em `outbox/tabelas/reexecutar-original.saida.txt`, na ordem
da amostra. Tempo de parede `1m15.586s` para as 31 reexecuções (informativo, §5 do papel: a máquina foi dividida entre 11
processos; não é base de custo).

- `certificado true | Cholesky refeita true`: **31 de 31**;
- λ igual ao do TSV (4 casas) e iterações iguais ao TSV: **31 de 31** (`node` sobre a saída, conferido linha a linha).

**Reexecução com o meu instrumento** (`reexecutar-cota.js`, que reconstrói `S` pela minha ordem, constrói `B` do `.clq` e chama
`T.tetoTheta` com `iter 3000, r 40, K 140, limiar a + 1, checaCada 10`): `outbox/tabelas/cota-amostra.tsv`; mesmos 31 nós,
`certificado_theta true` 31 de 31, `cholesky_propria true` 31 de 31, λ e iterações iguais ao TSV 31 de 31
(`outbox/tabelas/cota-amostra.resumo.txt`). Isto é uma segunda reconstrução de `S` (a minha) que dá o mesmo λ e as mesmas
iterações que o script do lab, o que também confirma que a minha ordem de degenerescência e a do lab produzem os mesmos nós.

**Veredito (2):** nos 31 nós sorteados, o certificado **foi regenerado**, com o mesmo λ e as mesmas iterações do TSV e com a
Cholesky refeita. O critério de morte (2) não disparou.

**O que 31 de 48438 diz** `[juízo]`. A amostra é estratificada e carrega propositalmente os nós de menor folga e os maiores
(9 acima de 700), então não é uma amostra uniforme e não dá intervalo de confiança honesto sobre a população. Como ordem de
grandeza, e só como ela: a regra dos três (3 dividido por n) daria `0.0968` com n = 31, e `0.0417` com n = 72 (31 mais os 41 do
lab), para uma taxa de falha por nó numa amostra uniforme — o que não é este caso. O que ela não exclui é um punhado de nós
ruins entre 48438; só a reexecução completa (`~34 h` de outra rodada, segundo o relatório) fecharia isso, e por isso o §4 dá uma
cota que **não depende de amostra** para a parte do arredondamento.

## 4. Cota explícita do erro de arredondamento da Cholesky (critério de morte 3)

### 4.1 Enunciado e dedução

Notação: `u = 2^-53`; `γ_k = k·u / (1 − k·u)`; `M` a matriz **armazenada** (doubles) do nó, simétrica, `M_ii = 1`, `M_ab = 1`
nas arestas de `G[S]`; `t = (a + 1) − 1e-6·(a + 1)`, calculado em double como em `choleskyOk`; `A = t·I − M` exata; `Â` a
matriz calculada (`Â_ii = fl(t − 1)`, fora da diagonal `−M_ij`, exata); `E = Â − A` (diagonal, `|E_ii| = ε_f := |fl(t − 1) −
(t − 1)|`, que o script obtém por `TwoSum` e é no máximo `u·(t − 1)`).

**Lema 1 (já em `theta-escala.js`).** Se `M` é simétrica com diagonal 1 e arestas 1, então `ω(G[S]) ≤ λ_max(M)`: o indicador `x`
de um clique `K` dá `xᵀMx = |K|²` e `xᵀx = |K|`. (Dedução do próprio cabeçalho de `theta-escala.js`; reproduzida, não nova.)

**Lema 2 (cota de Cholesky).** Se a Cholesky de `Â` completa em ponto flutuante (todos os pivôs `> 0`), então o fator `L̂`
calculado satisfaz `L̂L̂ᵀ = Â + ΔA`.
- *(a priori)* com `|ΔA_ij| ≤ γ_{m+1}·(|L̂||L̂|ᵀ)_ij` (teorema de erro retroativo da Cholesky; Higham, *Accuracy and Stability of
  Numerical Algorithms*, Teorema 10.3 e variantes) `[hipótese — NÃO LIDO: enunciado de memória]`. Daí, com
  `Q = L̂L̂ᵀ`, `P = |L̂||L̂|ᵀ`: `P_ii = Q_ii` e, por Cauchy–Schwarz, `P_ij ≤ √(Q_ii Q_jj)`; logo `|ΔA| ≤ γ·s·sᵀ` com
  `s_i = √Q_ii`, e `‖ΔA‖₂ ≤ ‖|ΔA|‖₂ ≤ γ·‖s sᵀ‖₂ = γ·tr(Q)`. Como `tr(Q) = tr(Â) + tr(ΔA) ≤ tr(Â) + γ·tr(Q)`, vem
  `tr(Q) ≤ tr(Â)/(1 − γ)` e **`‖ΔA‖₂ ≤ γ_{m+1}/(1 − γ_{m+1}) · tr(Â)`**, desde que `γ_{m+1} < 1`. (A dedução desta passagem é minha e
  está aqui para conferência; o que eu não li é o teorema de erro retroativo que a antecede.) É a mesma ordem da cota de Rump
  (2006) para verificação de positividade `[hipótese — NÃO LIDO]`.
- *(a posteriori, sem o teorema)* defina `F := L̂L̂ᵀ − Â`, calculado **sem erro de arredondamento relevante** (produto exato por
  Dekker–Veltkamp e soma em dupla-dupla, §4.3). Então `‖F‖₂ ≤ max_i Σ_j |F_ij|` (norma ∞ de matriz simétrica) é uma cota medida,
  que não depende de nenhum teorema de erro: depende só de `L̂` ter sido de fato calculado e de eu avaliar `F` com precisão.

**Teorema (condicional ao Lema 2).** Se a Cholesky de `Â` completa e `β := ε_f + ‖ΔA‖₂ ≤ (a + 1) − t`, então
`λ_max(M) < a + 1` e, pelo Lema 1, `ω(G[S]) ≤ a`.
*Dedução.* `L̂` tem diagonal positiva, logo é inversível e `L̂L̂ᵀ ≻ 0`. Mas `L̂L̂ᵀ = A + E + ΔA`. Então `λ_min(A) > −‖E + ΔA‖₂ ≥
−β`. Como `λ_min(A) = t − λ_max(M)`, `λ_max(M) < t + β ≤ a + 1`. ∎ A margem `(a + 1) − t` é calculada em double e é **exata**
(Sterbenz: `t ≥ (a + 1)/2`); vale `1.13e-4` para `a = 112` e `1.14e-4` para `a = 113`, que é `δ = 1e-6·(a + 1)` a menos do
arredondamento de `t`.

**Hipóteses a conferir.** (i) `γ_{m+1} < 1`, em particular `(m + 1)·u < 0.1`; (ii) Cholesky completa; (iii) estrutura de `M`
(simétrica, diagonal 1, arestas 1). (i) vale em todas as 48438 linhas theta (`hipótese (m+1)u < 0,1 falha em 0`, saída de
`cota-apriori-todos.js`, `m` máximo `809`). (ii) e (iii) conferidos por nó, §4.2.

### 4.2 Aplicação numérica a cada nó reexecutado

Comando: `REORT=1 ITMAX=3000 LAB=<lab> xargs -P 11 node research/tarefas/T-320/outbox/codigo/reexecutar-cota.js <chave>` sobre as 31
chaves (`outbox/tabelas/cota-amostra.tsv`, uma linha por nó, 27 colunas; resumo por `resumir-cota.js` em
`outbox/tabelas/cota-amostra.resumo.txt`). Por nó o script publica `m`, `a`, `‖M‖_F`, `‖M‖_∞`, `max|M_ij|`, `tr(Â)`, o menor
pivô, `γ_{m+1}`, `ε_f`, a cota a priori, a cota a posteriori, a margem e as razões.

| quantidade | valor | fonte |
|---|---|---|
| nós | 31, `m` de 279 a 809 | `cota-amostra.resumo.txt` |
| `M` com estrutura correta (simétrica, diagonal 1, arestas 1) | 31 de 31 | idem |
| Cholesky própria completa | 31 de 31 | idem |
| hipótese `(m + 1)·u < 0.1` | 31 de 31 | idem |
| margem efetiva `(a + 1) − t` | mínima `1.130000e-4`, máxima `1.140000e-4` | idem |
| cota **a priori** máxima | `8.2209e-9`, no nó `131` (`m 809`, `a 113`) | idem |
| cota **a posteriori** máxima (`‖F‖_∞` mais `ε_f`) | `1.4758e-12`, no nó `916` | idem |
| menor razão margem/cota a priori | `1.387e+4`, no nó `131` | idem |
| menor razão margem/cota a posteriori | `7.725e+7`, no nó `916` | idem |
| nós com `cota < margem` nas duas, estrutura ok, Cholesky igual à de `theta-escala.js` | 31 de 31 | idem |

**Aplicação a toda a população theta, sem reexecutar** (`cota-apriori-todos.js`, `tabelas/cota-apriori-todos.saida.txt`): usa
só `m` e `a` de cada linha theta do TSV: `48438` linhas (`a 112`: `47819`; `a 113`: `619`), cota a priori máxima `8.2209e-9`,
menor razão margem/cota `1.387e+4` (nó `131`). **Esse resultado é condicional** a (ii): a cota a priori só vale para um nó cuja
Cholesky de fato completou, e a `M` certificada de cada nó não fica guardada (o relatório diz isso). Ela mostra que, **se**
cada Cholesky do TSV completou e `M` tinha a estrutura certa, o erro de arredondamento não é a margem que falta, com folga de
quatro ordens de grandeza para o pior `m`.

### 4.3 Controles do instrumento de cota

`outbox/tabelas/controles-cota.saida.txt` (`reexecutar-cota.js --controles`): (C1) o resíduo em dupla-dupla contra aritmética
exata em `BigInt` (m 14): diferença máxima `2.788e-16` em unidades de `1e-16`, isto é, da ordem de `1e-32` em valor absoluto;
(C2) `‖F‖_∞` medido `6.441e-16` contra a cota a priori `4.663e-14` na mesma matriz (medido abaixo da cota, como deve);
(C3) `M = J` (λ_max = 40): a Cholesky de `t·I − M` **falha** com `t = λ_max − 1e-3` e **passa** com `t = λ_max + 1e-3`;
(C4) `twoProd` com `p + e = x·y` exato em 2000 pares: 0 falhas (isto também verifica que o `*` e o `+` deste runtime se
comportam como IEEE sem FMA, `[juízo]` para o resto do arquivo); (C5) a checagem de estrutura rejeita matriz assimétrica e
aresta diferente de 1.

**Veredito (3):** em nenhum dos 31 nós reexecutados a cota de arredondamento fica **igual ou acima** da margem `δ`; a pior
razão margem/cota a priori é `1.387e+4`. O critério de morte (3) não disparou.

## 5. Extra: os 8 nós da época do código denso

Como a amostra nova não tem nós da época densa (§3), apliquei o mesmo instrumento aos 8 que o lab já reexecutou, só para a cota
(não conta como amostra nova): `DENSO=1 REORT=2 JACOBI=1 ITMAX=1500 xargs -P 8 node reexecutar-cota.js <chave>`, chaves `360`,
`227`, `489`, `705`, `839`, `259`, `328`, `619` (`outbox/tabelas/cota-denso.tsv`, resumo em `cota-denso.resumo.txt`).

- `certificado_theta true` 8 de 8, `cholesky_propria true` 8 de 8, estrutura de `M` correta 8 de 8, hipótese `(m + 1)·u < 0.1` 8 de 8;
- λ igual ao TSV 8 de 8 e iterações iguais ao TSV 8 de 8 (λ de `113.8939` a `113.9827`, iterações de `1130` a `1404`);
- `m` de 801 a 808; cota a priori máxima `8.2006e-9` (nó `489`); cota a posteriori máxima `1.5592e-12` (nó `705`); margem
  efetiva `1.140000e-4`; menor razão margem/cota a priori `1.390e+4`, a posteriori `7.311e+7`;
- tempo de parede `14m28.079s` (`time`), soma dos `ms` por nó dividida pela parede `7.52` núcleos efetivos para 8 processos
  pedidos; informativo.

**Estado da máquina nesta sessão** (papel §5): em algum momento da fase densa, `LoadPercentage` 76 e `FreePhysicalMemory`
11492 MB (`Get-CimInstance`, com 8 processos meus rodando). Na amostra principal, soma dos `ms` por nó dividida pela parede
(`88.919 s`) deu `5.53` núcleos efetivos para 11 processos pedidos (a cauda é dominada pelos nós de 809 vértices); o tempo
absoluto não é base de custo para outra tarefa.

## 6. O que não foi medido, e por quê

1. **Critério (5) (teto publicado ≤ 114 anterior a 2026-12-05).** Não medido. Exige busca externa; na etapa 1 o bundle é o
   mundo (sem rede, sem repositório fora do bundle). O que o bundle diz, por leitura, não por busca: `fronteira.md` tem a linha
   `C1000.9 | 1000 | 450079 | 68 | 115 | 122 | 47 | 4d 14h` e `literatura-krpan-povh-2026-11-24.md` diz que C1000.9 foi de 122
   para 115 em §9.2 — **são relatos do lab** `[relato: fronteira.md, literatura-krpan-povh-2026-11-24.md; [NÃO LIDO] o artigo
   original por este executor]`. A última busca registrada pelo relatório é de 2026-12-02, o que **não** cobre os três dias
   até 2026-12-05. Ausência de teto publicado menor **não** fica estabelecida por esta tarefa; o `revisor-critico` ou o
   `planejador` precisam de uma busca com denominador (motor, fontes varridas, controle positivo; `AGENTS.md` §2.10, §2.11).
2. **Critério (4), furo lógico no §2 do relatório (parte do `revisor-critico`).** Não é medição do executor. O que fiz de
   perto disso: reli o argumento ao escrever `conferencia-propria.js`, e o controle de cobertura (30 de 30) testa o encadeamento
   em instâncias com resposta conhecida. Não achei furo; isso **não** prova que não há, e `arvore-c1000-conferir.js` não é
   evidência independente do argumento, só do rito.
3. **"Um clique de 115 vértices em C1000.9"** (parte do critério 4). Não busquei: não há, no que li, nenhum procedimento que o
   encontre, e a árvore existe justamente para excluí-lo. Nenhuma das minhas medições o procurou.
4. **Reexecução completa dos 48438 nós theta.** Não feita: a tarefa proíbe uma nova rodada de cerca de 34 h. A cobertura é
   31 nós novos mais os 41 do lab (72), sobre 48438.
5. **Cholesky em aritmética intervalar ou racional.** Não feita. O que há é a cota a priori (de teorema `[NÃO LIDO]`) e a cota a
   posteriori com `F` avaliado em dupla-dupla. A diferença para uma prova rigorosa é: a avaliação de `F` em dupla-dupla tem erro
   da ordem de `1e-32`, que não somei à cota por ser incomparável com a margem `[juízo]`; a cota a posteriori aplicou apenas o fator
   de segurança `(1 + 1e-9)` mais `1e-25` ao final.
6. **Caminho DENSO na amostra nova.** Vazio por construção da população (§3).
8. **`rodada-alvo115.log`.** Está no bundle (`bundle/arquivos/fontes-t320/rodada-alvo115.log`, congelado antes de eu saber que o
   Git o ignora), mas o sidecar da cópia em `fontes-t320/` não tinha referência de recuperação válida, e removi essa cópia (e
   o sidecar) da raiz `fontes-t320/` depois do primeiro preflight. **Não usei o log para nenhuma medição**; a linha `FIM alvo
   115` que o relatório cita não foi conferida por mim contra o log. Isso reduz o que posso afirmar: o TSV tem 75314 linhas e a
   árvore exige 75314 nós, mas o *tempo de relógio* (33.9 h) e os `CONFIG` das retomadas ficam como `[relato: relatório]`.
7. **Se o `M` regenerado é o mesmo da rodada.** O TSV só guarda λ, iterações e tempo, não `M`. A igualdade de λ (4 casas) e de
   iterações (31 de 31) é forte, mas é evidência indireta; a prova de que o certificado vale é que a Cholesky do `M`
   **regenerado** completa, com a estrutura certa — não que ele seja bit a bit o da rodada.

## 7. Anomalias (`papel` §7)

- **Parte D vazia** (§3): a regra pré-registrada não tinha como saber que a época do código denso só tem nós theta já
  reexecutados. Registrada, não corrigida; o pré-registro continuou como foi escrito.
- **A cota a priori é quatro ordens de grandeza pior que a medida** (`8.2209e-9` contra `1.4758e-12` no pior nó): esperado, pois
  a primeira é de pior caso e a segunda é o resíduo efetivo. Não é anomalia, mas quem ler só a primeira subestima a folga.
- **Tempo por iteração do nó `131` (`m 809`, 1494 iterações) na reexecução: `48.6 ms`; no TSV: `117.5 ms`** (`72553 ms` da
  saída de `arvore-c1000-reexecutar.js` e `175549 ms` da coluna `ms` do TSV, ambos divididos por 1494). Mesmo código, mesmo
  λ e mesmas iterações, tempo `2.4×` menor: a rodada original dividiu a máquina por mais de uma sessão, o que é `[juízo]`
  (a carga da época não foi medida). Registrado como oportunidade `registro` em `propostas.md`.
- **`rodada-alvo115.log` não está em nenhum commit** (`.gitignore:24`, `*.log`): o relatório cita a linha `FIM alvo 115` desse
  log, e eu não pude congelá-lo em `fontes-t320/` (o preflight exige `git show <commit>:<caminho>` em `fonte_referencia`). Ver
  §6 item 8 e a proposta de oportunidade `defeito` em `propostas.md`.

## 8. A estrutura abstrata se aplica a outra frente?

**Sim, com custo baixo e risco de falsa analogia.** Estrutura: *certificado numérico de desigualdade de ponto flutuante (λ_max <
limiar) com margem δ fixa, auditado por (a) cota a priori de erro retroativo e (b) resíduo exato a posteriori.* Frentes
candidatas: qualquer linha do projeto que declare "teto certificado por Cholesky/LDLᵀ" ou "positividade verificada em double"
(o lab de clique em outros grafos DIMACS; a linha de Lovász–theta em outras instâncias). Custo de testar: o par
`reexecutar-cota.js`/`cota-apriori-todos.js` roda sobre qualquer TSV com `m`, `a` e o `M` regenerável. Risco: a cota a priori
usa `tr(Â)`, que cresce com `m·a`; instâncias com `m ~ 10^5` ou `a` grande podem tornar a cota comparável à margem, e a hipótese
`γ_{m+1} < 1` falha antes disso. É hipótese de transferência, não prova.

## 9. Como reproduzir

Nota de versao: os seis .js de `outbox/codigo/` foram envolvidos em `function main()` com `module.exports = { main }` e `if (require.main === module)` depois das execucoes, porque a porta de entrega (`CODIGO_SEM_INTERFACE`) o exige. Reexecutei `amostrar.js`, `conferencia-propria.js`, `comparar-com-conferir.js`, `resumir-cota.js`, `cota-apriori-todos.js` e `reexecutar-cota.js --controles`: as saidas sao identicas (`cmp`/`diff`) as publicadas; `reexecutar-cota.js` sobre um no (`807/397`) deu as mesmas 12 primeiras colunas do TSV publicado; a sequencia de 31 nos e a de 8 nos densos nao foi repetida depois do envelope.

Pasta `LAB` = a do lab (`research/labs/clique-maximo-espacos`) ou uma cópia dos bytes do bundle com a mesma topologia.
1. `node outbox/codigo/amostrar.js > outbox/tabelas/amostra.tsv` (semente em `declaracao-amostra.txt`);
2. `node outbox/codigo/conferencia-propria.js > outbox/tabelas/conferencia-propria.saida.txt`;
3. `node outbox/codigo/comparar-com-conferir.js <saida 2> <conferir.saida.txt>`;
4. `REORT=1 ITMAX=3000 node arvore-c1000-reexecutar.js <chave>` (a partir de `experimentos/`) para cada chave de `amostra.tsv`;
5. `REORT=1 ITMAX=3000 node outbox/codigo/reexecutar-cota.js --cabecalho <chave>...` e `node outbox/codigo/resumir-cota.js <tsv>`;
6. `node outbox/codigo/reexecutar-cota.js --controles`; `node outbox/codigo/cota-apriori-todos.js`.
