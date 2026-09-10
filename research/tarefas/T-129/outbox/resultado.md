---
id: RES-T-129
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-129
ator: agente-1
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# RES-T-129 — quantos dos 69 dossiês têm evidência própria já produzida nesta camada

## 1. Pré-registro (escrito antes de classificar qualquer claim)

Escrito às 2026-09-10T23:10Z, depois de conferir o digest do bundle e antes de abrir o índice de
linhas além do cabeçalho (populacao, termos, denominador, hits por claim). A contagem de
arquivos com hit por claim (tabela `Hits por claim` do índice) foi vista; ela conta menções, não
decide nada, e nenhuma regra abaixo a usa.

**Hipótese (a de `RES-T-126` §4, adotada só como hipótese a testar):** se a maioria dos 69 não
tem medição própria atrás, então a contagem A abaixo fica em 34 ou menos, porque o mecanismo que
produziu `T-095` para `C-074` (uma tarefa que reimplementou a medição) foi excepcional.

**Predição:** A ≤ 34.

**Critério de sucesso / de morte da tarefa:** o `criterio_de_morte` da tarefa, lido ao pé da
letra na §1.5. Os dois desfechos são resultado.

**Rigor pretendido:** R1 — uma leitura, um índice mecânico, um leitor, sem método independente.

### 1.1 O que conta como "reexecutou ou reproduziu" (Instruções §2.1)

A pergunta é se existe, **em `research/`**, registro de uma execução cuja saída incide sobre o que
o claim afirma. Caso a caso:

| caso | conta como evidência própria? | por quê |
|---|---|---|
| (a) tarefa rodou o **mesmo** artefato citado e publicou a saída | **sim** | é a reexecução literal do objetivo |
| (b) tarefa **reimplementou** e reencontrou (ou mediu) o número ou a forma do claim | **sim** | o controle `C-074` exige: o script da célula dele (`c5_frobenius_verify.js`) nunca foi reexecutado, e a evidência própria é a reimplementação de `T-095`. Uma regra só com (a) reprova o controle |
| (a/b) com resultado **divergente** (a execução refutou ou corrigiu o número) | **sim**, marcado `diverge` | a pergunta é se o trabalho de execução já existe, não se o claim sobreviveu. Completar o dossiê a partir dela é redação |
| (c) só conferiu que o artefato **existe** ou é **recuperável** | **não** | é o que `RES-T-141` e `RES-T-173` fizeram; existir não é rodar |
| (d) **transcreveu** documento legado (linhagem, preparar-linhagem, citação de resultado legado) | **não** | registra o legado, não execução nesta camada |
| (e) parecer `RC-*` rodou algo e publicou comando e saída sobre a grandeza do claim | **sim**, marcado `RC` | execução nesta camada; conferência de existência em disco continua sendo (c) |
| (f) oportunidade registra comando executado e a saída, sobre a grandeza do claim | **sim**, marcado `OP` | idem; mais fraca, porque ninguém julgou. Marcada para o leitor poder tirar |
| (g) a execução cobre **parte** do claim (uma afirmação de várias, ou escala/domínio menor que o afirmado) | **não entra em A**; vai para `A-parcial` | a unidade é o claim (§1.4). Publicada à parte, nunca absorvida |
| a própria célula do `REGISTRY` diz "reproduzido", "revalidado", "verif. independente" | **não** | a célula é da era legada (`fontes-legadas/`), fora "desta camada" (§1.2) |
| demonstração que uma tarefa **leu e conferiu** sem executar nada | **não** | não é execução. Vai para a coluna de prova (§1.3) |

Estado da tarefa produtora: a execução conta se a saída existe na outbox, em qualquer estado. O
estado é declarado na tabela quando o caso depende dele. Se a linha do índice mostrar que a
execução foi invalidada por parecer posterior, o caso vai para `indecidível`.

### 1.2 "Desta camada" (Instruções §2.2)

`research/`, como a montagem leu. `artigos/` e `fontes-legadas/` ficam fora. Execução registrada
só em `artigos/` ou só no legado não conta. Consequência declarada: `C-109` cita artefatos de
`artigos/10_.../`; se existir execução deles só lá, ela não entra.

### 1.3 As categorias (Instruções §2.3) — três colunas mais indecidível

- **A — evidência própria já produzida nesta camada:** ao menos uma execução (a), (b), (e) ou (f)
  sobre a afirmação central do claim;
- **A-parcial:** só (g). Fora de A na contagem estrita;
- **B — depende de reexecutar artefato legado nunca rodado nesta camada:** a célula nomeia ao
  menos um artefato **executável** (programa ou binário) que existe ou é recuperável, e nenhuma
  execução própria foi encontrada;
- **C — não cabe em A nem em B**, com a subclasse declarada:
  - `C-prosa`: a célula não nomeia artefato executável (prosa, número, "compilação de testes") e o
    claim é computacional. Completar exige localizar ou reimplementar a medição — é execução, mas
    não é "reexecutar artefato legado" no sentido literal do ramo 2;
  - `C-irrecuperavel`: todo artefato executável citado é irrecuperável (`RES-T-141` §2.4 ou
    `censo.csv`). Reexecutar é impossível; só reimplementar;
  - `C-prova`: a evidência citada é demonstração ou documento, não programa. Completar exige
    conferir uma prova, não rodar nada;
  - `C-retratado`: claim com status `❌` no `REGISTRY`; a célula descreve a evidência da
    retratação. Entra em A se a retratação tiver execução própria nesta camada;
- **I — indecidível pelo bundle:** há linha no índice que sugere execução, e a linha sozinha não
  decide se foi execução, sobre qual grandeza ou em qual escala.

Quando um claim cita artefato executável **e** documento de prova, decide o executável (B), a
menos que a célula apresente o executável só como ilustração de uma prova. Declarado caso a caso.

### 1.4 A unidade é o claim (Instruções §2.4)

Um claim com 3 artefatos e 1 reproduzido está em A **se** a execução encontrada testa a
afirmação central do claim (o número, a forma ou a contagem que o enunciado afirma). Se testa só
uma afirmação secundária, ou só um subconjunto do escopo afirmado, está em `A-parcial`.

### 1.5 O critério de morte ao pé da letra (Instruções §2.5)

- **Ramo 1** dispara se **A ≥ 35**.
- **Ramo 2** dispara se **B ≥ 35** ("a maioria depender de reexecutar artefato legado nunca
  rodado nesta camada", com B como definido em §1.3).
- Os dois não podem disparar juntos. Se nenhum disparar, reporto isso literalmente, com a
  contagem que decide, e publico à parte — rotulada como leitura minha e não como o critério —
  a soma dos casos cuja conclusão exige execução nova (B + `C-prosa` + `C-irrecuperavel`).
- `A-parcial` e `I` **não** entram em A na leitura literal. Publico também A + `A-parcial` + I como
  teto, para que o leitor veja se a conclusão muda com a leitura mais generosa.

### 1.6 Procedimento

1. recontar a população a partir dos 69 dossiês congelados;
2. aplicar a regra a `C-074` (controle positivo) antes dos 69;
3. para cada claim, ler célula (ancorando na coluna de status) e dossiê congelados, e as linhas do
   índice que citam o ID ou o artefato; classificar;
4. para cada claim fora de A, tentar refutar o zero: ler dossiê e célula procurando prosa de
   reprodução que o índice não pegou;
5. se a regra puser todos na mesma categoria, conferir à mão dois casos que iriam para a outra.

Controles da §4 do papel (shuffle, jitter, binning, seeds, variação de constante) não se aplicam:
esta tarefa conta documentos por leitura; não mede dependência, não usa dado aleatório, não ajusta
constante.

---

## 2. Resumo e estado de execução

**Estado de execução: `passou`. Rigor alcançado: R1.** `passou` quer dizer só que a contagem foi
feita sob o pré-registro e que a hipótese dele se sustentou: previ A ≤ 34 e medi **A = 5**. Não
promove nada, não classifica claim nenhum no registro.

| categoria | n (de 69) |
|---|--:|
| **A** — evidência própria já produzida nesta camada | **5** |
| A-parcial — a execução cobre só parte do claim | 4 |
| I — indecidível pelo bundle | 1 |
| **B** — depende de reexecutar artefato legado nunca rodado nesta camada | **28** |
| C-prosa — célula sem programa nomeado, claim computacional | 15 |
| C-irrecuperavel — todo programa citado é irrecuperável | 6 |
| C-prova — a evidência é demonstração ou documento | 7 |
| C-retratado | 3 |
| **total** | **69** |

**Critério de morte, ao pé da letra: nenhum dos dois ramos dispara** (A = 5 < 35; B = 28 < 35).
O que vale sob qualquer leitura: **a estimativa de `T-126` não vale para os 69** — só 5 têm
evidência própria atrás. O que depende da leitura: o ramo 2 dispara se os 15 `C-prosa` forem
contados como B (B = 43). Detalhe na §7.

## 3. Digest do pré-registro, e duas erratas dele

O pré-registro da §1 são os primeiros **7.626 bytes** deste arquivo, normalizados para LF. O
`sha256` foi calculado às `2026-09-10T23:08:49Z`, antes de eu classificar qualquer claim:
`e7fbf4a1da9f1d4cbdb77ed704b99b69e7bcb867fcdfe4174707c65f5483ce4d`. Para conferir:

```bash
tr -d '\r' < research/tarefas/T-129/outbox/resultado.md | head -c 7626 | sha256sum
```

**Erratas de 2026-09-10, fora da faixa congelada** (os bytes da §1 não foram reescritos):

1. **A hora está errada.** A §1 diz *"Escrito às 2026-09-10T23:10Z"*. O digest foi tirado às
   `23:08:49Z`, então o texto existia antes disso. O `23:10Z` foi estimativa minha, sem relógio. A
   ordem que importa não muda: pré-registro antes da classificação.
2. **"Antes de abrir o índice além do cabeçalho" é menos do que eu tinha lido.** Antes do
   pré-registro eu já tinha lido: as linhas 1–300 do índice (até o começo da tabela `Excluídos por
   classe`), o `REGISTRY` congelado inteiro, o dossiê de `C-074`, `RES-T-126`, o dossiê de `C-001`,
   `instrucoes.md` e `tarefa.md`. O `REGISTRY` traz as células que depois classifiquei. Então o
   pré-registro **não** foi escrito sem ver as células: eu já sabia que muitas nomeiam scripts e
   que 23 não nomeiam arquivo (isso também está em `instrucoes.md` §1). Eu **não** tinha lido
   nenhuma linha do índice que registra execução — essas estão da linha 554 em diante.

## 4. Controle positivo — `C-074`, antes dos 69

A regra da §1.1 aplicada a `C-074`:

- **(a) não se aplica.** O artefato da célula, `c5_frobenius_verify.js`, **não foi reexecutado**
  nesta camada. O dossiê congelado diz *"o script citado não foi reexecutado por este dossiê"*. O
  `censo.csv` de `T-173` só o acha em cópia congelada de bundle (`so_copia_congelada=true`);
- **(b) se aplica.** `T-095` reimplementou a contagem de `c₄(P_p)` e recuperou a forma termo a
  termo (índice: `T-095/outbox/resultado.md` L196, L360). `T-075` conferiu a fórmula contra força
  bruta (`T-075/outbox/tabelas/saida_verificacao.txt` L14: `11/11`).

**Veredito do controle: A, pela via (b).** Uma regra só com (a) teria posto o controle fora de A.
Foi por isso que a §1.1 inclui (b). A regra não mudou depois deste controle.

## 5. Tabela por claim

Colunas: claim · categoria (via da §1.1, marca) · número de arquivos do índice de linhas com hit
(contagem mecânica do próprio índice, que não decide nada) · o que sustenta a categoria.

As citações `arquivo:Lnn` são do índice congelado. As 53 foram conferidas pelo programa da §6.
Prefixos encurtados: `T-NNN/` é `research/tarefas/T-NNN/`; `OP-NNN`, `RC-…` e `MED-…` são o arquivo
daquele id no índice; `lab-alfa/propostas.md` é
`research/labs/unificacao-fine-structure-alpha/outbox/propostas.md`. A versão sem encurtamento está
em `outbox/tabelas/por-claim.csv`. *"zero linhas de execução entre os hits"* quer dizer: li as
linhas daquele claim no índice e nenhuma registra execução. Não quer dizer que nenhuma tarefa rodou
nada (§9).

| claim | categoria | arq. no índice | o que sustenta |
|---|---|--:|---|
| C-001 | C-prova | 8 | prova_quarto_momento_2026-05-14.md (documento, existe em fontes-legadas); zero linhas de execução entre os hits do índice |
| C-002 | C-prosa | 3 | 'Programas CRT decorrelação'; zero linhas de execução entre os hits do índice |
| C-003 | C-prosa | 3 | 'R_k=1.9958 (gap 0.4% em k=8)'; zero linhas de execução entre os hits do índice |
| C-004 | C-retratado | 23 | a célula descreve a retratação ('Red team: β=1.38'); os pareceres RC-PSQ-* leem tabela legada; zero linhas de execução entre os hits do índice |
| C-010 | C-prosa | 17 | '664K primos, 0 falhas'; a saída que o sustenta tem título 'C-010, C-011, C-020' (RC-T-032 L52), logo a execução que falta é provavelmente a mesma de C-011; zero linhas de execução entre os hits do índice |
| C-011 | B | 34 | T-127/outbox/propostas.md:L37 ; T-175/outbox/resultado.md:L193 ; T-182/tarefa.md:L16 — np_cm_transition.cpp: 'nunca foi executado' (T-127 L37); T-175 só conferiu existência no git; T-182 existe para reexecutar e não tem outbox no índice |
| C-014 | C-prosa | 7 | '15.390/15.390, 3 curvas, p≤50K'; zero linhas de execução entre os hits do índice |
| C-015 | B | 9 | deep_generic.js, recuperável (tsv); zero linhas de execução entre os hits do índice |
| C-016 | C-prosa | 6 | '14.351/14.351 testes'; zero linhas de execução entre os hits do índice |
| C-017 | B | 7 | zeros_LE_v11.cpp, recuperável; zero linhas de execução entre os hits do índice |
| C-018 | C-prosa | 4 | '664K primos, match 3 casas'; T-043 §3.4 só registra colisão de nomenclatura; zero linhas de execução entre os hits do índice |
| C-019 | B | 12 | schoof_bigint.py, recuperável; zero linhas de execução entre os hits do índice |
| C-021 | C-prosa | 12 | tese com '4 pilares' e '8 Paley Ramanujan'; T-066 mediu consumidor, não o claim; zero linhas de execução entre os hits do índice |
| C-030 | C-irrecuperavel | 4 | test_simpson.exe irrecuperável (tsv); AUD-REGISTRY-79 L82 registra que o .cpp existia sob obsidian/ — fonte possível, não citada pela célula |
| C-031 | C-irrecuperavel | 3 | moeda.exe irrecuperável; AUD-REGISTRY-79 L169 aponta dois_lados_moeda.cpp como o artefato real — fonte possível, não citada pela célula |
| C-032 | B | 8 | T-107/outbox/resultado.md:L584 — dispersao_v2.cpp, recuperável; zero linhas de execução entre os hits do índice. T-107 L584 cita C-032 como claim confirmado sobre dispersão — a linha não registra execução sobre ele |
| C-033 | B | 8 | OP-177:L63 — conexao_teorica.cpp, recuperável do git; OP-177 L63 registra que compilá-lo e rodá-lo 'segue estruturalmente impossível' (ausente da árvore) |
| C-034 | C-retratado | 20 | R-08 cita dispersao_v2.cpp; zero linhas de execução entre os hits do índice |
| C-040 | B | 14 | termometro_m2.cpp, recuperável; zero linhas de execução entre os hits do índice (T-066 leu consumidores, não rodou) |
| C-041 | B | 23 | T-010/outbox/resultado.md:L32 ; RC-C-041:L25 — frente_a_nicolas.cpp, recuperável; T-010 e RC-C-041 leram o LIMIT do fonte (análise estática), não executaram |
| C-042 | B | 5 | formula_650_zeros.cpp, recuperável; zero linhas de execução entre os hits do índice |
| C-045 | C-prosa | 16 | 'Compilação de testes'; zero linhas de execução entre os hits do índice |
| C-046 | C-retratado | 26 | 'π-li dominado por zeros'; zero linhas de execução entre os hits do índice |
| C-050 | C-prosa | 16 | 'Artigo 799 linhas'; T-066 contou as linhas do artigo (798), o que confere o localizador e não o claim; zero linhas de execução entre os hits do índice |
| C-051 | C-prosa | 21 | 'Refuta GUE para gaps'; zero linhas de execução entre os hits do índice |
| C-060 | B | 4 | n1_ck_vs_bits.py, n5_padic.py, recuperáveis; zero linhas de execução entre os hits do índice |
| C-061 | B | 3 | n3_jacobian.py, recuperável; a célula não nomeia documento de prova, o script é o veículo da 'prova fechada'; zero linhas de execução entre os hits do índice |
| C-062 | B | 3 | schoof_256.py, recuperável (2 candidatos no pai, RC-T-141); zero linhas de execução entre os hits do índice |
| C-063 | C-prosa | 0 | '15 scripts Python'; zero arquivos no índice de linhas |
| C-064 | B | 4 | n6_prime_structure.py, n9_spectral.py, recuperáveis; zero linhas de execução entre os hits do índice |
| C-065 | B | 3 | v58_kangaroo_glv.cu, recuperável (3 candidatos no pai); zero linhas de execução entre os hits do índice |
| C-066 | C-prosa | 1 | '789 linhas CUDA, 5 bugs'; zero linhas de execução entre os hits do índice |
| C-067 | C-prova | 1 | 'Análise quantitativa + P-003 prova otimalidade'; zero linhas de execução entre os hits do índice |
| C-068 | B | 3 | validar_atkin_crt_claims_qpair64_r3_v1.py, recuperável; zero linhas de execução entre os hits do índice |
| C-069 | C-prova | 1 | 'prova por diferença quadrática + validação L=960/6720'; zero linhas de execução entre os hits do índice |
| C-070 | B | 6 | validar_atkin_crt_qpair64_rank_kernel_v1.py, recuperável; zero linhas de execução entre os hits do índice |
| C-071 | B | 2 | validar_atkin_crt_qpair64_base65_observada_v1.py, recuperável; zero linhas de execução entre os hits do índice |
| C-072 | A-parcial (via f, OP; diverge) | 14 | OP-359:L14 OP-359:L141 — OP-359 avaliou o produto de Euler que o claim enuncia (0,7262344 contra 0,726241); o limite espectral λ₁/N em Z[i] não foi remedido |
| C-073 | **A** (via f, OP) | 21 | OP-051:L65 OP-051:L66 ; OP-321:L84 — OP-051 registra 25_densidade_nula_3d.py, o artefato da célula, executado; a saída não está na linha, o efeito está (enunciado corrigido para O(N^-1.44), OP-321 L84) |
| C-075 | **A** (via b+e, RC) | 30 | T-095/outbox/saida-bruta.txt:L116 L117 ; T-095/outbox/codigo-contagem.js:L130 L143 ; RC-T-095:L167 — c₅ e T₅ recontados por implementação própria: C-075 reproduz 39/39 (p≤409); a célula legada fala em 147 primos p≤1997 — mesma forma, domínio menor, igual ao controle C-074 |
| C-076 | C-prosa | 14 | '95 primos, verificado exato vs BK'; a nota do dossiê é leitura do preprint ('não executado'); MED-C081 mede ω, não roda BacktrackGreedy; zero linhas de execução entre os hits do índice |
| C-077 | B | 3 | bbmc_decaimento.cpp, recuperável; zero linhas de execução entre os hits do índice |
| C-078 | A-parcial (via a) | 32 | T-052/outbox/resultado.md:L89 ; T-052/outbox/avaliacao.revisao_critica.md:L51 ; MED-C081:L72 — pattern_search.js, o artefato da célula, foi reexecutado; a saída publicada cobre só o bloco P7 (1 dos 7 padrões). Pela letra de (a) iria para A; pela §1.4 (a unidade é o claim) fica parcial |
| C-079 | B | 4 | dimensional_law.js, recuperável; zero linhas de execução entre os hits do índice (T-121 só no plano de montagem) |
| C-080 | B | 5 | clique_poly_update.js, recuperável; zero linhas de execução entre os hits do índice |
| C-081 | **A** (via a+b, diverge) | 82 | MED-C081:L93 L158 ; T-052/outbox/resultado.md:L85 L88 L123 L252 ; RC-T-052:L44 L63 — ω exato em 116 primos (omega-paley-exato.c) e reexecução de complexity_analysis.js: média 1,5512 contra o 1,17 do claim — a execução existe e refuta o número |
| C-082 | B | 14 | src/e2e_excess_multiscale.js, recuperável; zero linhas de execução entre os hits do índice |
| C-084 | C-prova | 4 | docs/ANALISE_TEORICA_SOMA_M1.md (documento recuperável); zero linhas de execução entre os hits do índice |
| C-085 | B | 2 | src/e2d_excess_huge_primes.js, recuperável; zero linhas de execução entre os hits do índice |
| C-086 | B | 3 | src/r3_10_sat_fwl.py, recuperável; zero linhas de execução entre os hits do índice |
| C-087 | B | 3 | generate_constructive.py, recuperável; zero linhas de execução entre os hits do índice |
| C-088 | B | 3 | perfect_hash.py, perfect_hash_m8.py, recuperáveis; zero linhas de execução entre os hits do índice |
| C-089 | B | 4 | fractal_wl_m8.py, recuperável; zero linhas de execução entre os hits do índice |
| C-090 | **A** (via b) | 26 | T-148/outbox/resultado.md:L857 L1062 ; lab-alfa/propostas.md:L390 L401 — reimplementação (T-148): picos em γₙ/2 com normalização x^-1/4, N até 1e9; generate_plots.py não foi rodado (ausente; T-148 L1062: 'só reconferido'). O estado de T-148 não está no bundle; há pareceres RC-T-148 r1..r6. OP-593 é parte interessada e não foi usada como medição |
| C-091 | B | 14 | 06_central_binomial_factorization.py, recuperável; zero linhas de execução entre os hits do índice (os labs p007 e ruído-central citam C-091 como âncora, não o remedem) |
| C-095 | C-irrecuperavel | 18 | proof_phase1_n8.py e proof_phase1_exhaustive.py irrecuperáveis; TEOREMA_COMPLETUDE.md é documento recuperável, mas o claim é contagem exaustiva |
| C-096 | C-irrecuperavel | 16 | test_srg.py irrecuperável; TEOREMA_COMPLETUDE.md §8 recuperável |
| C-097 | C-prova | 51 | TEOREMA_COMPLETUDE.md §6–7; T-011 leu as seções e não executou; algebraic_hierarchy.py irrecuperável e já fora da célula |
| C-098 | C-irrecuperavel | 15 | find_cubic_threshold.py e verify_fast.py irrecuperáveis |
| C-099 | C-irrecuperavel | 17 | verify_fast.py irrecuperável (geng é ferramenta publicada) |
| C-100 | A-parcial (via f, OP) | 16 | OP-407:L118 L180 ; OP-359:L73 L158 L161 — a constante C_spec foi recomputada (0,678462252435; o 0,67846226 publicado arredonda um produto truncado); λ₁(A_N)/N, o autovetor e os pesos não foram remedidos nas linhas; OP-359 L73 diz que 'o controle Z reproduziu' sem dizer o quê |
| C-101 | B | 14 | 22_coprime_spectral_structuring.py, recuperável; OP-407 analisa as identidades algebricamente (Viète), sem execução nas linhas |
| C-105 | A-parcial (via f, OP) | 6 | OP-407:L116 L117 — C_spec − P_{2,3} recomputado arredonda para os 0,60902335 publicados; o limite Δ_N/N do gap espectral não foi remedido |
| C-106 | I | 11 | T-043/outbox/resultado.md:L194 L359 — T-043 calculou a_p de y²=x³+7 até 1e6 e cita a 'sanidade CM de C-106' (a_p=0 nos inertes); a linha não diz se a sanidade foi medida e publicada, nem cobre 4p−a_p²=3b² nos split |
| C-107 | C-prosa | 6 | '455M primos em 389s'; zero linhas de execução entre os hits do índice |
| C-108 | **A** (via b) | 61 | T-033/outbox/resultado.md:L252 L285 L521 ; T-043/outbox/resultado.md:L231 L582 ; RC-T-043:L25 L28 ; MED-C108:L46 — E(X)=Σa_p²/p reconstruído por T-033 (4 escalas) e T-043 (9 escalas, programa no apêndice); a célula cita documento legado |
| C-109 | C-prova | 33 | T-042/outbox/resultado.md:L236 — theorem1_proof.md (artigos/, fora da camada) é o suporte; exp04_parseval_identity.js é validação numérica e 'não foi executado' (T-042 L236) |
| C-110 | C-prosa | 4 | números do red team em P-014 §3, sem programa nomeado; zero linhas de execução entre os hits do índice |
| C-111 | C-prova | 20 | prova formal sob hipóteses (P-014 §3–4); zero linhas de execução entre os hits do índice |
| C-074 (controle, fora dos 69) | A (via b) | 78 | T-095/outbox/resultado.md:L196 L360 ; T-075/outbox/tabelas/saida_verificacao.txt:L14 — T-095 reimplementou a contagem de c₄ em 39 primos e recuperou a forma termo a termo; o script da célula (c5_frobenius_verify.js) nunca foi reexecutado — só (b) classifica o controle |

## 6. Contagem, com o denominador, e o programa que a produz

Programa: `outbox/codigo/classificar.js` (node `v26.7.0`), rodado da raiz com
`node research/tarefas/T-129/outbox/codigo/classificar.js`. Ele faz cinco coisas:

1. reconta a população nos dossiês congelados;
2. confere que o índice e os dossiês trazem os mesmos 69;
3. confere as 53 citações contra o índice (`exit=1` se alguma faltar);
4. lê do `.tsv` de `T-141` o estado dos programas por trás de B;
5. conta e grava o CSV.

**A classificação é minha e está escrita dentro do programa.** O programa não decide nenhum claim.
Ele exporta `medir()`, que faz os passos 1–5 sem escrever nada, e `CLASSIFICACAO`. O `main` fica
sob `require.main === module`, como exige o portão `CODIGO_SEM_INTERFACE`. Esse portão barrou a
primeira tentativa de entrega; o conserto mexeu só na forma do programa, e o CSV saiu byte a byte
igual (mesmo `sha256`). Saída literal, `2026-09-10T23:27:52Z`:

```
dossies de claim congelados: 70; completos: C-074
populacao recontada nos dossies (incompleto e criado antes de 2026-09-01): 69
populacao do indice: 69 — identica: sim
citacoes de apoio conferidas no indice: 53, todas presentes
controle C-074: A (via b)
contagem (denominador 69):
  A                 5  C-073 C-075 C-081 C-090 C-108
  A-parcial         4  C-072 C-078 C-100 C-105
  I                 1  C-106
  B                28  C-011 C-015 C-017 C-019 C-032 C-033 C-040 C-041 C-042 C-060 C-061 C-062 C-064 C-065 C-068 C-070 C-071 C-077 C-079 C-080 C-082 C-085 C-086 C-087 C-088 C-089 C-091 C-101
  C-prosa          15  C-002 C-003 C-010 C-014 C-016 C-018 C-021 C-045 C-050 C-051 C-063 C-066 C-076 C-107 C-110
  C-irrecuperavel   6  C-030 C-031 C-095 C-096 C-098 C-099
  C-prova           7  C-001 C-067 C-069 C-084 C-097 C-109 C-111
  C-retratado       3  C-004 C-034 C-046
artefatos de codigo por tras de B (tsv de T-141): 31 tokens, todos recuperavel_do_pai; compartilhados entre claims B: nenhum
ramo 1 (A >= 35): nao dispara — A = 5
ramo 2 (B >= 35): nao dispara — B = 28
leitura do executor, fora do criterio: B + C-prosa + C-irrecuperavel = 49; teto A + A-parcial + I = 10
csv: research\tarefas\T-129\outbox\tabelas\por-claim.csv
exit=0
```

O que cada número é:

- **5, 4, 1, 28, 15, 6, 7, 3** são contagens de claims, cujo denominador é 69. A soma é 69;
- **31** é a contagem de tokens de código do `.tsv` de `T-141` citados por algum claim B. Os 31
  estão em `recuperavel_do_pai`, e nenhum é citado por dois claims B. Lendo como trabalho: a coluna
  B são **31 reexecuções separadas**, não uma. Uso o estado **por artefato** do `.tsv`, e não os
  agregados de `RES-T-141` que `OP-578` contesta;
- **dos 5 A**, um refuta o número do claim (`C-081`, `diverge`) e um se apoia só em linha de
  oportunidade (`C-073`, `OP`). Um depende de tarefa cujo estado não está no bundle (`C-090`,
  `T-148`). Um cobre domínio menor que o da célula legada (`C-075`: 39 primos contra 147) — o mesmo
  que o controle `C-074`, e por isso contado.

Artefatos desta entrega. Os `sha256` são sobre os bytes normalizados para LF, pela política
`* text=auto eol=lf`:

| arquivo | bytes (LF) | `sha256` (LF) |
|---|--:|---|
| `outbox/codigo/classificar.js` | 21.480 | `b3324faf373d61392078c58ca2b4607b3b44295263a26fc9e1c62604798444c3` |
| `outbox/tabelas/por-claim.csv` | 13.514 | `db38be179721450a4a65d19bbb7eaa5ffa5e368587a69f6b1431ab2c2febdf39` |

## 7. O critério de morte, ao pé da letra

| ramo | condição | contagem | veredito |
|---|---|--:|---|
| 1 | mais da metade dos 69 com evidência própria já produzida: A ≥ 35 | A = 5 | **não dispara** |
| 2 | a maioria depende de reexecutar artefato legado nunca rodado nesta camada: B ≥ 35 | B = 28 | **não dispara** |

**Nenhum ramo literal dispara.** Os dois ramos juntos cobrem 33 dos 69. Os outros 36 não cabem em
nenhum:

| categoria | n |
|---|--:|
| A-parcial | 4 |
| I | 1 |
| C-prosa | 15 |
| C-irrecuperavel | 6 |
| C-prova | 7 |
| C-retratado | 3 |

É o buraco que a Instrução §2.3 previa, agora medido. Os dois desfechos são resultado. O critério
não disparou; então não há transição terminal a sugerir ao revisor.

**O que não depende da leitura: a estimativa de `T-126` não vale para os 69.** A = 5. Mesmo o teto
generoso (A + A-parcial + I) dá 10, a 25 de cruzar 35. Nenhuma reclassificação de fronteira que eu
consiga defender chega perto disso.

**O que depende da leitura, e é o ponto mais frágil desta entrega:** o ramo 2 depende inteiramente
de onde ficam os 15 `C-prosa`. São claims computacionais cuja célula não nomeia programa.

- Na leitura pré-registrada (§1.3) eles não são "reexecutar artefato legado", no sentido literal.
  Aí B = 28 e o ramo 2 não dispara.
- Se o revisor os ler como B — o programa existiu, só não foi nomeado —, B = 43 e **o ramo 2
  dispara**.

Somando também os 6 irrecuperáveis, o trabalho que exige execução nova é **49 de 69**. Essa soma é
leitura minha, fora do critério. A proposta em `outbox/propostas.md` mede exatamente essa
fronteira.

## 8. Tentativas de refutar os zeros fora do instrumento

- **Li os 69 dossiês congelados inteiros.** 64 são o modelo da preparação: 4 seções, e a
  `Evidência registrada no legado` transcreve a célula. Os que têm prosa a mais são estes:
  - `C-076`: nota de investigação que diz, de si mesma, *"por leitura de fonte primária, não
    executado"*;
  - `C-081`: limitações que apontam `MED-C081`, que já está em A;
  - `C-097`: nota da divisão, feita por leitura do `TEOREMA_COMPLETUDE.md`;
  - `C-073` e `C-108`: só o enunciado ou a célula atualizados.

  Nenhum declara reprodução nesta camada para um claim fora de A.
- **As células que dizem "reproduzido"** são da era legada e não contam (§1.1): `C-030`
  (*"revalidado 16/mai"*), `C-100` e `C-101` (*"8 casas"*), `C-105` e `C-106` (*"verif.
  independente"*), e o próprio controle (*"Evans+1981 reproduzido"*).
- **Casos de fronteira conferidos à mão:**
  - `C-011`. `RC-PROP-LINGUAGEM-ASERCAO` L209 diz *"recompilei e rodei"*. A linha seguinte não está
    no índice. Mas `T-139/outbox/propostas.md` L21 diz o mesmo fato por inteiro: *"nomeei
    np_cm_transition.cpp na celula de C-020 e recompilei auditoria_r_crivo.cpp"*. O programa
    recompilado é o de `C-043`. E `T-127` L37 registra que `np_cm_transition.cpp` *"nunca foi
    executado"*. Continua **B**;
  - `C-041`. `T-010` e `RC-C-041` leram o `LIMIT` do fonte. Isso é análise estática, não execução.
    Continua **B**;
  - `C-032`. `T-107` L584 cita o claim, mas não registra execução sobre ele. Continua **B**;
  - `C-073`. A execução está no corpo de uma oportunidade, sem a saída na linha. Fica em **A**, com
    a marca `OP` para quem quiser tirar. Sem ela, A = 4;
  - `C-078`. Fica em **A-parcial**; pela letra de (a) iria para A;
  - `C-106`. Fica em **I**.
- **Não conferi à mão "dois casos da outra categoria"** da Instrução §4, porque a regra não pôs os
  69 numa categoria só. A conferência de fronteira acima faz esse papel.

## 9. Anomalias — reportadas antes de interpretar (papel §7)

1. **Nenhum dos 5 A veio de trabalho de migração.**
   - Esperado: se completar dossiê gerasse evidência, ao menos parte dos A viria desse fluxo.
   - Observado: 3 vieram de **contestação do próprio claim** — `C-081` (`OP-105`, retratação
     pendente), `C-108` (`OP-031` → `T-043`) e `C-073` (`OP-051`, dois expoentes). Os outros 2
     vieram de **pesquisa nova que passou pelo mesmo objeto**: `C-075` e o controle `C-074` por
     `T-095`, e `C-090` por `T-148`.
   - Por que é estranho: a evidência própria desta camada nasce de disputa, não de plano.
   - O que distinguiria acaso de padrão: a mesma contagem sobre outra população herdada (§11).
2. **Em A-parcial, o que foi remedido foi a aritmética da constante, não a afirmação.** `C-072`,
   `C-100` e `C-105` são limites espectrais. As oportunidades recomputaram o produto de Euler e
   pararam ali, sem remedir λ₁/N nem Δ_N/N. Mesmo assim acharam erro em dois dos três: `C-072` na
   6ª casa e `C-100` na 8ª, por truncamento.
3. **Uma reexecução de artefato legado está registrada no corpo de uma oportunidade (`OP-051`
   L65–L66), e não em outbox de tarefa.** Quem contar evidência própria só por outbox não a vê.
   Esta contagem só a viu porque o índice varreu `research/oportunidades/`.
4. **O critério de morte da própria tarefa só classifica 33 dos 69** (§7). Não reescrevo o critério
   (papel §10); registro o tamanho do buraco.

## 10. Limitações

- **R1:** uma leitura, um índice, um leitor, sem método independente. Toda fronteira entre
  categorias é juízo meu, e o CSV guarda a razão de cada uma.
- **O índice mostra só a linha do hit.** Uma reprodução que não nomeia nem o ID nem o artefato não
  aparece. Nem uma saída bruta que não os nomeia (por exemplo o `ps.out` de `T-052`), nem uma
  execução registrada num arquivo de classe excluída (plano de montagem, transcrição). "Zero linhas
  de execução" vale **para estes termos e estas raízes**.
- **O pré-registro não foi escrito às cegas quanto às células** (§3, errata 2). As regras da §1.1 e
  da §1.3 foram escritas conhecendo o formato das células. Não conheciam nenhuma linha de execução.
- **"Desta camada" = `research/`.** `exp04_parseval_identity.js` de `C-109` existe em `artigos/`.
  Se houver execução dele registrada só lá, ela não entra. `C-109` continuaria `C-prova`, porque o
  suporte é a prova escrita.
- **Cópia em bundle congelado:** uso a leitura de `RES-T-141` §7.4, em que a cópia não conta como
  existente. A leitura de `RES-T-173` §3 diria o contrário. Isso não muda categoria nenhuma: só
  `C-074` e `C-075` têm cópia apenas em bundle, e os dois estão em A pela via (b).
- **Tarefas vivas ou de estado desconhecido:** `T-148` (sustenta `C-090`), `T-182` e `T-175`
  (tocam `C-011`). Se a medição de `T-148` cair, `C-090` sai de A e A = 4. Nenhuma conclusão da §7
  muda.
- **Ambiguidade de caminho:** 20 dos 44 tokens recuperáveis de `RES-T-141` §4.4 têm 2 ou 3
  candidatos. O `.tsv` não marca quais, e B não distingue "reexecutar o arquivo certo" de
  "descobrir qual é".

## 11. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.**

- **A estrutura:** numa população de itens herdados, os que ganharam verificação própria são os
  que alguém contestou. Quem mede é a disputa, não o plano. Por isso a fração verificada mede o
  histórico de controvérsia tanto quanto o esforço de migração.
- **Frentes candidatas:**
  - as 13 retratações (`research/evidencias/brain/R-*`) e os documentos `preparada` das linhagens
    (`CES`, `ICG`, `PSQ`, `CTB`): contar quantos têm reexecução própria e se ela vem de parecer ou
    de plano;
  - as entregas de `research/entregas/`.
- **Custo real de testar:** uma rodada. O gerador do índice troca a população, e a classificação
  por leitura é o custo dominante. Aqui ela levou uma sessão para 69 itens.
- **Risco de falsa analogia, e ele é concreto:** a correlação pode ser de seleção. Os claims
  contestados aqui eram numéricos e baratos de recomputar (uma constante, uma razão), e isso por si
  só os torna mais verificáveis. Transferência gera hipótese, não prova.

## 12. O que eu não fiz

- não promovi, não retratei e não reclassifiquei claim nenhum;
- não editei dossiê nem célula, e não escrevi fora de `outbox/`;
- não rodei nenhum artefato científico. Os únicos programas executados leem só o bundle ou são
  ferramentas do fluxo:
  - `classificar.js`, que lê o bundle e grava na outbox;
  - `sha256sum` e `tr`, para os digests;
  - `propor.js iniciar`, que criou o modelo de propostas;
  - `tarefas.js transition`;
- não consultei fonte fora do bundle depois do aceite;
- não usei `OP-593` como medição: é afirmação de parte interessada, e `C-090` está em A pelas
  linhas de `T-148` e do lab.
