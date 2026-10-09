---
id: RES-T-225
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-225
ator: cientifico-T225-s1
bundle_id: bundle:efdcf614-e4a6-4a33-96ba-8ae0425bf73e
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# RES-T-225 — Release openai/math (2026-10), famílias 003, 007, 011, 012, 021 e 026, contra as afirmações do projeto sob os objetivos 1, 5 e 6

**Estado de execução: `passou`** — o critério de morte pré-registrado não disparou (§6). Rigor
alcançado: **R1** (leitura de literatura com trechos conferidos verbatim; nada foi medido).
`passou` não quer dizer que algum manuscrito esteja correto: **toda classificação abaixo é
condicional à correção do manuscrito**, e esta tarefa não julga isso (instruções §4, §8).

A hipótese testada é de Guilherme Farias Lima (via `OP-876`): se as famílias valem, ao menos uma
afirmação canônica do projeto sob os objetivos 1, 5 ou 6 deixa de estar de pé.

**Predição** (escrita depois de ler os excertos de 003a e 021a, então não serve de teste): 003
supera textos do Obj 6 só na faixa σ > 7/8; 021 contradiz a escala `0.43·π(B)²` como lei
assintótica; 007, 011 e 012 não tocam nada.

## 1. O que foi lido, e com que profundidade

Fonte: commit `fd4aeeb2` de `openai/math`, congelado no bundle `efdcf614`. O texto integral
não coube no teto do bundle, então a leitura é de **excerto mecânico**: título e resumo, §1 e §2
inteiras, bibliografia inteira e janelas de ±6 linhas em torno de uma lista fixa de termos
(regra em `fontes-t225/README.md`, fixada antes da etapa 1). `003c` e `026a` foram lidos
inteiros. Nenhuma afirmação abaixo é sobre o texto completo, exceto quando diz "bibliografia"
(congelada inteira) ou trata de `003c` ou `026a`.

| família | manuscrito no bundle | profundidade |
|---|---|---|
| 003 | `003a` (7/8), `003c` (Landau–Siegel) | 003a: [LIDO — excerto: §1–§2 + referências + janelas]; 003c: [LIDO — texto completo]. `003b` (11/12) fora por orçamento: só o resumo do `CONTENTS` |
| 007 | `007a` | [LIDO — excerto: §1–§2 + referências + janelas] |
| 011 | `011b` (PD(1)), `011c` (μ(p−1)=1) | [LIDO — excerto: §1–§2 + referências + janelas]; `011a` fora por orçamento: só o resumo |
| 012 | `012a` | [LIDO — excerto: §1–§2 + referências + janelas] |
| 021 | `021a` | [LIDO — excerto: §1–§2 + referências + janelas] |
| 026 | `026a` | [LIDO — texto completo] |

Seis de seis famílias com corpo lido (critério: no máximo duas sem corpo).

Toda citação abaixo foi conferida verbatim por `outbox/codigo/verifica-trechos.js`: 46 trechos,
0 ausentes, controle negativo (trecho fabricado) com 0 ocorrências e controle positivo
(`Jacobsthal` em 021a) com 13 (saída em `tabelas/verifica-trechos.txt`; motor: `node v26.7.0`,
`String.prototype.includes` por linha, sem normalização). Números de linha são os do arquivo
congelado em `bundle/arquivos/`.

## 2. Por família: enunciado principal, Lean, revisão externa

O que vale para todas: o `README` do release diz que os resultados estão em estágios diferentes
de verificação e que *"Some of the unformalized results could have issues."* (`README-openai-math.md:9`).
O extrato do catálogo Lean traz `scope: "Partial progress."` (l.2) e `review: status: unchecked`
(l.25–26). Os excertos não têm nenhuma linha com `acknowledg`, `referee`, `peer` ou `review`
(`grep -n -i -E` nos oito excertos congelados; o mesmo comando acha `review` no `formalization-extrato.yaml`).
**Revisão externa: nenhuma declarada, para nenhuma família.**

Sobre o Lean: o bundle traz o **enunciado-alvo** de cada formalização (`comparator/*.lean`, com
`sorry`, que é o formato de desafio do comparador) e o escopo declarado (`lean-docs/NNN.md`). Os
arquivos de prova não estão no bundle. Então "Lean cobre" quer dizer que **o enunciado formal
declarado coincide com o teorema principal**. Se a prova existe e passa, não é verificável aqui.

| família | enunciado principal (manuscrito) | Lean | revisão externa |
|---|---|---|---|
| 003 | Teorema 1.1 (`003a:102-104`): toda *L* de Hecke de ordem finita sobre ℚ(√−3) e toda *L* de Dirichlet, incluindo ζ, *"has no zero in ℜs > 7/8"*, com o polo principal em s = 1 permitido. O próprio texto diz que não prova RH (`003a:109`). Corolário 1.2 (`003a:285`): menor não-resíduo n(p) ≤ C(log p)^A e raiz quadrada determinística em tempo polinomial. `003c`, Teorema 1 (`003c:27`): (1−β) log q ≥ c para zeros reais de *L* reais primitivas | **sim**: `QuasiRiemannHypothesis.lean` (ζ, 7/8) e `DirichletSevenEighths.lean` coincidem com o Teorema 1.1. Ambos estão em `main_results` do catálogo, assim como `HeckeSevenEighths` e `SiegelZeros`. O Corolário 1.2 não tem enunciado Lean no bundle | não |
| 007 | Teorema 1.1 (`007a:66-71`): Σ λ(a₁n+b₁)λ(a₂n+b₂) ≪ X/(log X)^c para formas afins não proporcionais fixas, com c absoluto; para h fixo, *"this resolves the ordinary two-point Chowla"* (`007a:77`) | **sim** no enunciado: `liouville_log_saving` em `OrdinaryTwoPointCorrelations.lean`. Não aparece em `main_results` do extrato do catálogo | não |
| 011 | `011b`, Teorema 1.1 (`011b:82-86`): os logaritmos normalizados dos fatores primos de p−1 (com multiplicidade) convergem, em toda distribuição finita, para PD(1). O texto diz que resolve a conjectura de Ford–Konyagin–Luca (`011b:92`). `011c`, Teorema 1.1 (`011c:17`): infinitos p com p−1 livre de quadrados e Ω(p−1) par | **não**: sem `lean/docs/011.md` (HTTP 404 na montagem) e sem enunciado comparador | não |
| 012 | Teorema 1.1 (`012a:55-58`): densidade de {P⁺(n) ≤ n^a, P⁺(n+1) ≤ n^b} → ρ(1/a)ρ(1/b). Corolário 1.2: P⁺(n) < P⁺(n+1) com densidade 1/2 | **sim** no enunciado: `joint_law` e `increasing_order` em `JointDickman.lean`. Fora de `main_results` | não |
| 021 | Teorema 1.1 (`021a:64-67`, ilegível no `pdftotext`; legível no escopo Lean `lean-docs/021.md:9`): h(k) ≤ C·k²/(log log 3k)² para todo k ≥ 1, onde h(k) − 1 é o maior intervalo coberto pelas classes de no máximo k primos (`021a:54-55`) | **sim**: `JacobsthalImproved.lean` (k²/(log log 3k)²) e `Jacobsthal.lean` (C·k²). Só o quadrático está em `main_results` | não |
| 026 | Teorema 1.1 (`026a:47-50`): para todo C > 0, #{n ≤ N : p₍ₙ₊₁₎ − pₙ > C log pₙ} ≥ c(C)·N para N ≥ N₀(C). Corolário 1.2: os índices em que pₙ/n cresce têm densidade inferior positiva (Erdős–Prachar) | **sim** no enunciado: `large_gaps_and_ratio_density` em `PrimeGaps.lean` traz as duas partes. Mas o `lean-docs/026.md` descreve só o corolário, e o teorema não está em `main_results`: **divergência entre as duas fontes Lean**, registrada e não resolvida | não |

## 3. Tabela família × afirmação

A matriz completa (6 famílias × 23 afirmações = 138 células) está em
`tabelas/familia-x-afirmacao.csv`, gerada por `codigo/tabela.js`. Contagem: superada 5,
contradita 3, complementada 7, intocada 123 (`tabelas/tabela-contagem.txt`). Perde-precedência: 0.

A lista das 23 afirmações e a fonte de cada uma estão em `codigo/tabela.js`. Ela inclui a lista
mínima das instruções §3 e não acrescenta nada. A varredura do `REGISTRY.md` inteiro achou, além
da lista, só C-044 (Obj 5, já é O5-b) e C-050/C-051 (já são O1-g) sob os temas dos seis
manuscritos.

Células não-intocadas (o trecho do manuscrito vai entre aspas e com no máximo 15 palavras; o
restante é referência por linha):

| família | afirmação (obj.) | trecho do manuscrito | trecho da afirmação do projeto | classe | escopo |
|---|---|---|---|---|---|
| 003 | O6-a — README, Objetivo 6 (6) | `003a:102` *"has no zero in ℜs > 7/8."*; `003a:109`: não prova RH [LIDO — excerto §1, Teorema 1.1] | `brain-README.md:83`: *impede um "Falso Zero" na reta não-crítica ($\sigma > 1/2$)*… *Isto é um framework **condicional*** | **superada** | só na faixa σ > 7/8. O projeto trata a exclusão como condicional; o manuscrito a declara incondicional nessa faixa, por método que não usa CRT. A faixa (1/2, 7/8] fica intocada |
| 003 | O6-b — `paper_primorial_dilation.md` (6) | idem | `:14` *é geometricamente proibida pela estrutura matricial do Teorema do Resto Chinês (CRT).* (zero com σ > 1/2; resumo: "Teorema Condicional") | **superada** | idem. A implicação condicional continua de pé; o que muda é que a conclusão na faixa σ > 7/8 deixa de depender da hipótese |
| 003 | O6-c — `artigo_final_primorial_dilation.md` (6) | idem | `:230` *é satisfeita $\forall N$ **se e só se** $\sigma \leq 1/2$.* | **superada** | idem, faixa σ > 7/8 |
| 003 | O6-f — artigo 05 (6) | idem | `main.tex:99` *no non-trivial zero $\rho_0$ can exist with $\text{Re}(\rho_0) > 1/2$.* (condicional em C_k = O(k)) | **superada** | idem. A hipótese C_k = O(k) já está retratada (R-04, `REGISTRY:224`), o que não é objeto desta tarefa |
| 003 | O6-i — `teoria_rh/RESUMO.md` (6) | `003a:93`: as regiões clássicas *"approach the line ℜs = 1"*; `003a:102`, semiplano fixo | `:62` *provar que CRT/IE restringe variância mais que Vinogradov-Korobov* | **superada** | o termo de comparação do próximo passo (região do tipo Vinogradov–Korobov) é superado por um semiplano fixo, se 003 estiver correto |
| 003 | O6-e — C-109/C-110/C-111 (6) | `003a:102` | `REGISTRY:157` C-111: *Redução condicional BTT* (x^{2/3}) | complementada | C-111 (condicional) é mais forte que o que 7/8 dá. Isso é consequência clássica, não enunciada no excerto. C-109 e C-110 ficam intocados |
| 003 | O6-i2 — análise do gap de circularidade (6) | `003a:102` | `:8` *Pode a estrutura CRT/primorial provar que Var(ψ(X)) = o(X^σ) para σ > 1/2?* | complementada | a pergunta é sobre o método (CRT); 7/8 vem de outro método |
| 003 | O6-j — artigo 10, margem de Nicolas (6) | `003a:102` | `README.md:150`: um zero em σ > 1/2 dominaria o resíduo | complementada | o cenário fica restrito a (1/2, 7/8] |
| 021 | O1-b — C-020, componente Frente C (1*) | `021a:87`: o Teorema 1.1 *"improves this bound"*; `lean-docs/021.md:9` h(k) ≤ Ck²/(log log 3k)² | `REGISTRY:116` *Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT)* | **contradita** | só como lei assintótica: K_crit = j(P_k) − 1 ≤ h(k) − 1 ≪ k²/(log log 3k)², então K_crit/π(B)² → 0 e nenhuma constante 0.43 vale no limite. Como ajuste em faixa finita de B, fica intocada. O claim C-020 propriamente (Ressonador NP×CM) fica intocado |
| 021 | O1-e — `complexidade_np_bacias_crt/RESUMO.md` (1*) | `021a:77-79`: Iwaniec dá ordem k² log² k; `:84-85`; `:87` | `:22` *K_crit ≈ 0.43 × π(B)²* — escala quadrática — *Validado analiticamente ✅*; `:37` *empiricamente alinhado com Iwaniec (1978)* | **contradita** | a "escala quadrática validada analiticamente" é contradita como lei assintótica. O manuscrito atribui a Iwaniec a cota k² log² k, não 0.43·k², e declara melhorá-la (para a atribuição a Iwaniec: superada) |
| 021 | O1-f — `primos_gaps/RESUMO.md` (1*) | idem | `:22` *Escala quadrática*: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) — *Analítico ✅* | **contradita** | mesma afirmação de O1-e. O item `:53` ("comparar com Jacobsthal exatos e Ford–Green–Konyagin") é complementado pela bibliografia de 021a (`:107-131`) |
| 021 | O1-c — `conexao_cramer_crt.md` (1*) | `021a:64-67` | `:38` *gap_real / Jacobsthal ≈ 12.5×* | complementada | o denominador ganha cota provada; a razão medida não muda |
| 021 | O1-d — Bacias CRT (1*) | `021a:109-121`: Hajdu–Saradha (j(P24) = 234 < 236 = h(24)), Ziller até 43 fatores | `:613` *A hipótese K_crit(97) = 257 permanece plausível*; `:653` não reivindica valores exatos | complementada | os valores para k = 25 = π(97) não estão no excerto. A classe pode subir para perde-precedência: ver proposta 1 |
| 026 | O1-g — C-050 (1*) | `026a:47-50` (Teorema 1.1); `:83-85` (Gallagher, Poisson condicional) [LIDO — texto completo] | `REGISTRY:175` *Bacias compostas seguem Poisson × S₂* | complementada | C-050 é empírico; 026 prova incondicionalmente a positividade da cauda > C log p. C-051, R-02 e R-07 ficam intocados |
| 026 | O1-h — lab informacao-crivo-gaps (1*) | idem | `ICG-N-001`: baseline Poisson de Gallagher (condicional) | complementada | o objeto B_excesso fica intocado |

**Intocadas, em bloco (123 células)** — o raciocínio por linha está no CSV:
- **007 × tudo.** Nenhuma afirmação do projeto sobre correlações de Liouville ou Chowla. A
  varredura de presença nas 28 fontes do projeto no bundle deu zero hits para `Liouville` e
  `Chowla`. O lab mertens trata do produto de Mertens, e não de λ ou μ (`lab.md:20`). A linha F10
  de `17_fatos.md:78` (|M(x)|/√x ≈ 0.23 até 2×10⁶) é empírica e não trata de correlação de dois
  pontos.
- **011 e 012 × tudo, em especial Obj 5.** Zero hits para `Poisson-Dirichlet`, `Dickman`,
  `maior fator primo`, `largest prime factor`, `Erdős-Pomerance`, `totiente` e `PD(1)` nas 28
  fontes (`tabelas/portao-bundle-2.json`). Os textos do Obj 5 (`brain-README.md:74-78`, C-044,
  `ICG-B-005`) tratam de entropia, termodinâmica e da escala 1/ln x, não da lei dos fatores
  primos. Sobre o limite desse zero, ver §5.
- **003 × Obj 1 e Obj 5; 003 × O6-d, O6-g, O6-h, O6-k.** A equivalência RH ⟺ entropia tensorial
  (O6-d), os dados de ψ (O6-g), a EH restrita condicional (O6-h) e o lab mertens (O6-k: Lamzouri
  é condicional em RH+LI, e 7/8 não dá RH) ficam sem relação lógica com o enunciado de 7/8.
- **021 × Obj 5 e Obj 6; 026 × Obj 5 e Obj 6;** e O1-a (desempenho de crivo) × todas as famílias.

## 4. Atribuição a objetivos (declarada, porque o critério de morte depende dela)

- **Obj 6:** O6-a está no texto do próprio Objetivo 6. O6-b é o preprint que esse texto nomeia
  (`paper_primorial_dilation.md`). O6-c, O6-f, O6-i e O6-i2 são a frente "Teoria RH" e a ponte
  CRT→RH.
- **Obj 1 (marcado 1\*):** nenhuma das afirmações O1-b…O1-h está no texto do Objetivo 1 do
  README (`:50-54`, desempenho de crivo). O `REGISTRY` as arquiva em F-03 e F-06, não em O-01.
  A atribuição ao Obj 1 vem de `OP-876` (o Jacobsthal do primorial é o maior buraco entre os
  resíduos coprimos da roda) e é **contestável**.
- **Robustez:** o critério não depende do Obj 1. Sem as afirmações 1\*, restam 5 células
  superadas sob o Obj 6.

## 5. Ausências afirmadas e o limite de cada uma

- **"Nenhuma afirmação do projeto sobre PD(1), Dickman, Liouville ou Chowla"**:
  - motor: `node research/ferramentas/portao-precedencia.js buscar`;
  - denominador: as 28 fontes do projeto congeladas no bundle (`fontes-legadas/`, `artigos/`,
    `research/evidencias/`, `research/labs/`, `fontes-t225/git/`), e só elas;
  - controles positivos reencontrados: `Poisson` em `REGISTRY.md`, `entropia` em
    `brain-README.md`, `Mertens` em `ICG-B-005`, `Jacobsthal` em `REGISTRY.md`
    (`tabelas/portao-bundle-2.json`).

  **Limite.** Os controles provam que o instrumento lia aqueles arquivos. Não provam que as
  grafias dos termos ausentes seriam achadas, porque nenhum termo ausente tem caso conhecido no
  corpus. É "zero hits para estas consultas nestas 28 fontes", não "o projeto não tem".

  Na montagem, a mesma busca sobre 405 arquivos também deu zero para esses termos (instruções
  §7). Lá o zero de `Liouville` também não tem controle da mesma palavra
  (`fontes-t225/portao/COMANDOS.md`).
- **Revisão externa:** a ausência vale sobre os excertos e sobre o que o release declara (§2). Não
  vale sobre o que possa existir fora do repositório `openai/math`.

## 6. Critério de morte, aplicado como escrito

- **Ramo 1:** a tarefa falharia se nenhuma afirmação canônica sob os Obj 1, 5 ou 6 fosse
  classificada como superada, contradita ou perde-precedência. **Não disparou.** A tabela tem 8
  células nessas classes: 5 no Obj 6 e 3 no Obj 1\* (`tabelas/tabela-contagem.txt`).
- **Ramo 2:** falharia com mais de duas das seis famílias sem corpo lido. **Não disparou:** 0 de 6
  famílias ficaram sem corpo lido. "Corpo lido" aqui é excerto §1–§2 + referências + janelas, ou
  texto inteiro (instruções §5), e nunca o texto completo dos quatro manuscritos excertados.
- **Estado: `passou`.**

**Ressalva que o revisor deve pesar.** As 5 células do Obj 6 são *superada* na faixa σ > 7/8, não
em σ > 1/2. A classe aplicada é a das instruções §4 ("trata como aberto ou condicional algo que o
manuscrito declara provar"). Uma leitura mais estrita, que exija que o manuscrito cubra a
afirmação inteira, mudaria essas 5 para *complementada*. Nesse caso o critério dependeria só das
3 contradições do Obj 1\*, cuja atribuição a objetivo é contestável (§4). Com as duas leituras
estritas juntas, o critério de morte dispararia.

## 7. Anomalias e limitações

- **Divergência nas fontes Lean de 026** (§2): o enunciado comparador inclui o Teorema 1.1, mas o
  doc Lean descreve só o corolário. Isso não foi resolvido: o bundle não tem os arquivos de prova.
- **Divergência entre catálogo e docs Lean.** `formalization-extrato.yaml` lista em `main_results`
  só 5 declarações das 10 nomeadas nos `lean-docs` (007, 012, 026 e `JacobsthalImproved` ficam
  fora). Qual dos dois está atrasado não é decidível aqui.
- **Corolário 1.2 de 003** (menor não-resíduo, raiz quadrada determinística) toca possivelmente
  um assunto do projeto fora dos objetivos 1, 5 e 6. Na montagem foi visto no disco
  `research/evidencias/n-menor-nao-residuo.js`, cujo conteúdo não foi lido e não está no bundle.
  Isso é falha de alcance da montagem, declarada aqui e na proposta 4.
- **Excertos.** Linhas omitidas dos quatro manuscritos excertados podem conter, por exemplo,
  cotas explícitas para j(P_k) com k = 25. As omissões estão marcadas em cada excerto, e os
  integrais estão em `fontes-t225/openai-math/integral/` para a pergunta 10 do revisor.
- **Montagem e execução pelo mesmo ator** (`cientifico-T225-s1`): a seleção está em
  `prova-contexto.md` e no manifesto, inclusive as exclusões por orçamento (`003b`, `011a`, a
  saída da consulta 3 do portão).
- **A classificação é juízo, não medição.** O que se mede aqui é só que os trechos existem
  (`verifica-trechos.js`).

## 8. Propostas

Estão em `outbox/propostas.md` (via `propor.js`):
1. **Tarefa:** conferir K_crit(97) e K_crit(B) contra j(P_k) publicado. Tem critério de morte.
2. **Oportunidade (registro):** rebaixar "K_crit ≈ 0.43·π(B)², validado analiticamente" a ajuste
   em faixa finita.
3. **Oportunidade (registro):** anotar nos textos do Obj 6 a faixa σ > 7/8 e a troca do termo de
   comparação (Vinogradov–Korobov).
4. **Oportunidade (pesquisa):** Corolário 1.2 de 003 contra o que o projeto tem sobre o menor
   não-resíduo.
5. **Oportunidade (defeito):** `portao-precedencia.js` normaliza "σ > 1/2" para "sigma 1 2",
   descartando o comparador.

Nenhuma retratação é proposta: as implicações condicionais do Obj 6 continuam válidas como
implicações. O que se propõe é rebaixar (2) e anotar (3).

## 9. A estrutura abstrata se aplica a outra frente?

**Sim.** A estrutura é: um texto do projeto apresenta como "validado" ou "estado da arte" algo que
é (a) condicional, ou (b) um ajuste de constante em faixa finita, e a literatura nova muda o
status assintótico. Frentes candidatas:
- as constantes ajustadas do projeto que carregam o rótulo "analítico" ou "validado
  analiticamente" (o mesmo padrão de O1-e e O1-f);
- C-081 (ω₀/ln p ≈ 1.17), já marcado como não regenerável.

Custo: uma varredura do `REGISTRY` por esses rótulos e a leitura das fontes citadas. Risco de
falsa analogia: um ajuste em faixa finita que nunca se declarou assintótico não é contradito por
cota assintótica, e confundir as duas coisas seria o erro inverso.
