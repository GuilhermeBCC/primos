---
id: T-227.nota-datada
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-227
ator: cientifico-T227-s1
bundle_id: bundle:0b0c7116-e2f5-4677-9898-9b38a89a3cfe
criado_em: 2026-10-09
atualizado_em: 2026-10-10
---

# Nota datada de T-227 — texto pronto e onde aplicar

> Produzida na outbox. **Quem aplica é o `revisor-integrador`, depois da barra §2.5**
> (`FONTES-E-ESCRITA.md` §2: superfície `legado` = "sem reescrita; apenas overlay/relacao"). Nenhuma
> cópia vai para `fontes-legadas/`. As três aplicações são acréscimo (`tipo_mudanca: extensao`): não
> mudam corpo verbatim, `estado_epistemico`, `rigor`, `legado_status` nem a classificação proposta.
> Na aplicação, troque `RC-T-227` pelo id real do parecer de mérito, se for outro.

Todo número abaixo vem de `research/tarefas/T-227/outbox/codigo/verifica-t227.js` (saída em
`tabelas/verifica-t227.txt`), que lê só o bundle congelado. Todo trecho entre aspas foi conferido
verbatim por linha pelo mesmo script (seção B, 0 falhas).

## 1. `research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md`

**Entidade:** PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO (fase `validada`; origem autoritativa
`fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md`, linhas 22 e 37).

**Onde inserir:** novo bloco de citação, depois do bloco "**Classificação proposta — pendente de
confirmação do revisor.**" (que termina no item `verificação pendente`) e antes da linha `---` que abre
o corpo verbatim. Uma linha `>` vazia separa os blocos. O corpo verbatim não se toca.

**Texto:**

```markdown
>
> **Nota datada 2026-10-09 — `K_crit ≈ 0.43 × π(B)²` é ajuste em faixa finita, não escala validada
> analiticamente** (`T-227`, origem `OP-877`, parecer `RC-T-227`). O corpo abaixo continua verbatim e o
> registro histórico não se reescreve: esta nota só diz como ler as linhas 22 e 37 do original.
>
> - **O que o original afirma.** Linha 22: `**K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅`;
>   linha 37: `**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)`. Não há
>   qualificador de faixa (B = 97, faixa, finito, ajuste, intervalo) nessas linhas nem a ±3 linhas delas.
> - **De onde o número vem.** O registro de pesquisa da frente (`LOG_PESQUISA.md` l.5, só no histórico
>   git, `329f324e^`) diz que os dados foram coletados *"para os limites até B=97"*, e a linha 46 do
>   original pede escalar B para 500 e 1000 como próximo passo. A **origem exata do 0,43 não foi
>   reconstruída**: o LOG (l.6) a atribui à "Consolidação dos dados dos CSVs", que T-227 não leu. Os
>   pares `(n = π(B), K_crit)` que estão no bundle congelado de T-227 são os 10 da tabela
>   `tab:validation` do draft (`artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex`,
>   l.59-68), com B de 13 a 97. Neles a razão `K_crit/π(B)²` vai de 0,5833 (B = 13) a 0,4112 (B = 97),
>   **não monótona** (sobe em B = 19 e em B = 31), e o ajuste por mínimos quadrados `K = c·n²` dá
>   `c = 0,4246`; nenhum deles dá 0,4300 com quatro casas (o mais próximo é B = 71, razão 0,4325, que arredondada a duas casas dá 0,43; o valor em B = 97 é 0,4112). O próprio draft diz, na l.76, que a razão *"has not stabilized to
>   a constant"*. Logo `0.43` não é um limite: em B = 97 ele prevê `0.43 · 25² = 268,75`, e a tabela do
>   draft (l.68) dá `K_crit = 257` (com `j(97#) = 258` citado da OEIS, legenda l.71).
> - **"Validado analiticamente (Iwaniec 1978)" não se apoia no que Iwaniec 1978 provou, segundo 021a.**
>   O corpo de Iwaniec 1978 **não foi lido**; o que segue é atribuição do manuscrito openai/math 021a
>   [LIDO — excerto: §1–§2 + referências + janelas]: Iwaniec 1978 (*On the problem of Jacobsthal*,
>   ref. [15]) estabeleceu `h(k) ≪ k² log² k` (021a l.84-85), e o trabalho de Iwaniec sobre o crivo
>   linear dá ordem `k² log² k` quando os primos são os k primeiros (l.77-78, ref. [14]). Pela leitura de
>   021a, nenhum dos dois é cota quadrática, e menos ainda a constante 0,43.
> - **O que 021 muda — condicional à correção do manuscrito.** Estado de verificação declarado pelas
>   fontes: comparator Lean cobre o enunciado (`lean-docs/021.md` l.9); catálogo `scope: "Partial
>   progress."` e `review: status: unchecked`. O Teorema 1.1 dá `h(k) ≤ C·k²/(log log 3k)²`. Duas
>   leituras da linha 22 (`RC-T-225` A4):
>   (i) como **lei assintótica com a constante 0,43**, é contradita: `K_crit = j(P_k) − 1 ≤ h(k) − 1`,
>   logo `K_crit/π(B)² → 0` e nenhuma constante positiva vale no limite;
>   (ii) como **cota superior de ordem π(B)²**, é confirmada: o manuscrito se apresenta como *"an
>   affirmative answer"* à pergunta de Jacobsthal `h(k) ≪ k²` (l.61).
> - **Leitura que vale a partir desta nota.** `K_crit ≈ 0.43 × π(B)²` é ajuste em dados com B ≤ 97,
>   sem pretensão assintótica; a origem exata do 0,43 não foi reconstruída. "Validado analiticamente"
>   não se sustenta pela fonte que o original cita: segundo 021a §1–§2 [LIDO — excerto], a cota de
>   Iwaniec 1978 é `k² log² k`, e é o Teorema 1.1 de 021a que *"reaches the quadratic scale asked for
>   by"* Jacobsthal (l.87). Esta nota **não** afirma que não existia cota quadrática publicada antes de
>   021: o escopo Lean de 021 (`lean-docs/021.md` l.9) diz que *"The earlier quadratic bound is also
>   retained as a separate statement"*, e nada no que T-227 leu diz a que trabalho esse enunciado
>   anterior se refere. Extrapolar o ajuste para fora da faixa (B = 500, 1000, 5000) não tem base.
>
> Números: `research/tarefas/T-227/outbox/codigo/verifica-t227.js`. Trechos conferidos verbatim pelo
> mesmo script. Profundidade de leitura: 021a por excerto, nunca texto completo; corpo de Iwaniec 1978
> não lido.
```

**Entrada de histórico** (acrescentar em `PSQ-complexidade-np-bacias-crt-resumo.log.md`, que hoje tem
2 entradas; `digest_depois` = 12 primeiros hex do SHA-256 do alvo **depois** de inserir, LF):

```markdown
| 3 | 2026-10-09 | revisor-integrador | T-227 (OP-877, RC-T-227) | extensao | as linhas 22 e 37 do original apresentam K_crit ~ 0.43 pi(B)^2 como escala validada analiticamente (Iwaniec 1978) sem faixa; os dados foram coletados ate B=97 (LOG_PESQUISA l.5), os 10 pares do draft no bundle de T-227 dao razao nao constante (0,5833 a 0,4112, nenhum igual a 0,4300 com quatro casas, o mais proximo B=71 com 0,4325; origem do 0,43 nao reconstruida) e, segundo openai/math 021a (excerto; corpo de Iwaniec 1978 nao lido), Iwaniec 1978 da k^2 log^2 k; nota datada rebaixa a leitura a ajuste em dados com B <= 97, sem afirmar ausencia de cota quadratica anterior a 021 e registra as duas leituras de 021 (assintotica contradita, cota superior confirmada); corpo verbatim e classificacao proposta intocados | <calcular> |
```

## 2. `research/linhagens/psq/PSQ-primos-gaps-resumo.md`

**Entidade:** PSQ-PRIMOS-GAPS-RESUMO (fase `validada`; origem autoritativa
`fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md`, linha 22).

**Onde inserir:** mesmo ponto do §1: depois do bloco "Classificação proposta", antes da linha `---`.

**Texto:**

```markdown
>
> **Nota datada 2026-10-09 — `K_crit ≈ 0.43 × π(B)²` é ajuste em faixa finita, não resultado
> analítico** (`T-227`, origem `OP-877`, parecer `RC-T-227`). O corpo abaixo continua verbatim; esta nota
> só diz como ler a linha 22 do original.
>
> - **O que o original afirma.** Linha 22: `**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅`, sem qualificador de faixa na linha nem a ±3 linhas dela. A linha 66 diz que esta
>   frente *"Compartilha a escala quadrática K_crit e o solver CP-SAT"* com `complexidade_np_bacias_crt`,
>   e a linha 59 registra que *"Falta comparação formal com valores conhecidos de Jacobsthal"*.
> - **Mesma nota que `PSQ-complexidade-np-bacias-crt-resumo`, à qual esta remete.** Em resumo: o 0,43
>   é ajuste em dados com B ≤ 97 (`LOG_PESQUISA.md` l.5 da frente C, no histórico git), de origem exata
>   não reconstruída; os 10 pares do draft da Frente C que estão no bundle congelado de T-227 (tabela
>   `tab:validation`, B de 13 a 97) dão razões `K_crit/π(B)²` de 0,4112 a 0,5833, não monótonas,
>   mínimos quadrados `c = 0,4246`. Segundo openai/math 021a (l.84-85) [LIDO — excerto: §1–§2 +
>   referências + janelas; corpo de Iwaniec 1978 não lido], Iwaniec 1978 deu `h(k) ≪ k² log² k`, não
>   cota quadrática; e 021a, se correto (Lean comparator cobre o enunciado; `review: status:
>   unchecked`), dá `h(k) ≤ C·k²/(log log 3k)²`: contradiz o 0,43 como lei assintótica e confirma a
>   escala como cota superior de ordem π(B)² (`RC-T-225` A4).
> - **Leitura que vale a partir desta nota.** "Analítico ✅" não se sustenta pela fonte citada; a linha 22
>   é ajuste em dados com B ≤ 97, sem pretensão assintótica. Esta nota não afirma ausência de cota
>   quadrática anterior a 021 (ver a nota irmã sobre `lean-docs/021.md` l.9).
>
> Números: `research/tarefas/T-227/outbox/codigo/verifica-t227.js`.
```

**Entrada de histórico** (acrescentar em `PSQ-primos-gaps-resumo.log.md`, hoje com 2 entradas):

```markdown
| 3 | 2026-10-09 | revisor-integrador | T-227 (OP-877, RC-T-227) | extensao | a linha 22 do original da K_crit ~ 0.43 pi(B)^2 como resultado analitico (Iwaniec 1978) sem faixa; segundo openai/math 021a (excerto; corpo de Iwaniec 1978 nao lido) Iwaniec 1978 da k^2 log^2 k, e os dados foram coletados ate B=97 (LOG_PESQUISA l.5) com origem do 0,43 nao reconstruida; nota datada rebaixa a leitura a ajuste em dados com B <= 97, remete a nota irma em PSQ-complexidade-np-bacias-crt-resumo e registra as duas leituras de 021; corpo verbatim e classificacao proposta intocados | <calcular> |
```

## 3. `research/evidencias/brain/C-020/evidencia.md` (overlay da célula `REGISTRY.md:116`)

**Entidade:** C-020 (fase `preparada`; origem autoritativa `fontes-legadas/brain/REGISTRY.md`, linha 116).

**Onde inserir:** nova seção de nível 2, depois do fim da seção `## Classificação nesta fase` (o
parágrafo que começa por "**O que esta classificação não afirma.**") e antes de `## Limitações`.
`atualizado_em` do front matter passa a `2026-10-09`; nenhum outro campo muda.

**Texto:**

```markdown
## Nota datada 2026-10-09 — a escala da Frente C citada nesta célula (T-227)

`T-227`, origem `OP-877`, parecer `RC-T-227`. Não toca o claim C-020 (a Lei do Ressonador), nem
`estado_epistemico`, `rigor` ou `legado_status`: só diz como ler o componente da Frente C que a
célula do legado cita, *"Frente C (K_crit ≈ 0.43·π(B)² no Jacobsthal boundary, SAT→UNSAT)"*
(`REGISTRY.md:116`, repetido acima em *Evidência registrada no legado*).

- **É ajuste em faixa finita.** Os dados da Frente C foram coletados *"para os limites até B=97"*
  (`LOG_PESQUISA.md` l.5, só no histórico git, `329f324e^`); a origem exata do 0,43 não foi
  reconstruída. Os pares `(n = π(B), K_crit)` que estão no bundle congelado de T-227 são os 10 da
  tabela `tab:validation` do draft
  (`artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex`,
  l.59-68), com B de 13 a 97: a razão `K_crit/π(B)²` vai de 0,5833 a 0,4112, não é monótona, e o
  ajuste por mínimos quadrados `K = c·n²` dá `c = 0,4246`. O draft diz que a razão *"has not
  stabilized to a constant"* (l.76). Nem a célula nem os dois RESUMO que carregam o 0,43 declaram
  essa faixa.
- **Fora da faixa, o ajuste não vale.** A saída que esta célula cita aplica a fórmula em B = 5000:
  *"K_crit ≈ 0.43·π(B)² daria ~192K para B=5000"* (`resultados_np_cm_transition_2026-05-15.md:72`;
  `0,43 · 669² = 192.451`, com `π(5000) = 669`). É extrapolação para B cerca de 52 vezes maior que o maior B medido (5000/97 = 51,5), e a
  mesma saída diz que as duas grandezas *"São medidas de complexidade diferentes"* (l.74).
- **openai/math 021, se correto.** [LIDO — excerto: §1–§2 + referências + janelas de 021a]. Lean
  comparator cobre o enunciado (`lean-docs/021.md` l.9); catálogo `review: status: unchecked`.
  Teorema 1.1: `h(k) ≤ C·k²/(log log 3k)²`. Como `K_crit = j(P_k) − 1 ≤ h(k) − 1`, o 0,43 como lei
  assintótica é contradito (`K_crit/π(B)² → 0`); como cota superior de ordem π(B)², a escala
  quadrática é confirmada (`RC-T-225` A4). Quanto à "validação analítica" que os RESUMO atribuem a
  Iwaniec 1978: o corpo de Iwaniec 1978 não foi lido; 021a atribui a ele `h(k) ≪ k² log² k`
  (l.84-85), não cota quadrática. Esta nota não afirma ausência de cota quadrática anterior a 021:
  `lean-docs/021.md` l.9 menciona *"The earlier quadratic bound"*, sem dizer de que trabalho.

Números: `research/tarefas/T-227/outbox/codigo/verifica-t227.js` (saída em
`research/tarefas/T-227/outbox/tabelas/verifica-t227.txt`).
```

**Entrada de histórico** (acrescentar em `research/evidencias/brain/C-020/evidencia.log.md`, que
hoje tem 4 entradas):

```markdown
| 5 | 2026-10-09 | revisor-integrador | T-227 (OP-877, RC-T-227) | extensao | a celula do legado (REGISTRY:116) cita a Frente C como K_crit ~ 0.43 pi(B)^2 sem faixa, e a saida np_cm a extrapola para B=5000; os dados da Frente C vao ate B=97 (LOG_PESQUISA l.5), os 10 pares do draft no bundle de T-227 dao razao nao constante e a origem do 0,43 nao foi reconstruida; corpo de Iwaniec 1978 nao lido e openai/math 021 (se correto) torna K_crit/pi(B)^2 -> 0; secao nova registra a leitura como ajuste em faixa finita e as duas leituras de 021; claim C-020, estado, tipo, rigor e legado_* intocados | <calcular> |
```

## 4. O que esta nota não faz

- Não edita `fontes-legadas/` nem `REGISTRY.md`: a célula 116 e os dois RESUMO continuam como estão.
- Não muda nenhum campo epistemológico. Se o revisor entender que "Validado analiticamente ✅" exige
  mais que anotação, isso está em `propostas.md`, e decide a barra §2.5.
- Não mede `K_crit(97)` nem `j(P_25)`: isso é `T-226`. A relação `K_crit = j(P_k) − 1` usada acima é
  a que o draft declara (l.23: *"at the critical boundary $K_{crit} = j(P_n\#) - 1$"*) e a que
  `RES-T-225` usou na célula O1-b.
