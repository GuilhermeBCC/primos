---
id: RES-T-226
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-226
ator: cientifico-T226-s1
bundle_id: bundle:9ce23d17-303d-4719-911e-49370974ef0b
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# RES-T-226 — K_crit(97) e a série K_crit(B) contra j(P_k) publicado

**Estado de execução: `passou`.** Rigor alcançado: **R1** (leitura de literatura com trechos
conferidos verbatim, mais uma razão calculada sobre tabela publicada). `passou` quer dizer só que o
critério de morte pré-registrado não disparou: uma das três fontes, lida no corpo, publica j(P_25).
Não quer dizer que algum claim foi confirmado ou retratado — nada aqui promove nem retrata.

**Ramo do critério de morte que se aplica: j(P_25) − 1 = 257 → a hipótese aberta do lab
("K_crit(97) = 257, falta prova de UNSAT") perde precedência.** O valor está publicado em Ziller
2019, Tabela 2 (ref. [29] de openai/math 021a), e é corroborado por Ziller–Morack 2017, Tabela 1.

A hipótese do lab é de Guilherme Farias Lima. A pergunta desta tarefa veio da proposta 1 de T-225.

## 0. Predição — declarada como não cega

A montagem (etapa 0) foi feita pelo mesmo ator e leu o texto integral das fontes antes de congelar
o bundle; a linha `25 97 113 258 258` foi vista na montagem. Logo **não houve predição cega**: a
predição "Ziller publica h(25) = 258, e Hajdu–Saradha e Costello–Watts não publicam o valor" foi
escrita depois de ver os dados e **não serve de teste**. O que protege o resultado é que ele é
leitura de tabela, conferida verbatim por script (§6), e não inferência.

## 1. Profundidade de leitura (AGENTS.md §2.11)

| fonte | o que foi lido | marcador |
|---|---|---|
| Ziller 2019, arXiv:1903.11973v2 (ref. [29] de 021a) | texto integral na montagem (709 linhas); no bundle: blocos verbatim (resumo, definições 1.1–1.3, §3 e Tabela 2, referências) + varredura do integral | `[LIDO — extrato: blocos verbatim + varredura do integral]` |
| Hajdu–Saradha, **pré-print** do repositório da Univ. de Debrecen | texto integral do pré-print na montagem (775 linhas); no bundle: blocos (resumo, introdução, Teorema 1.2, Tabela 1, referências) + varredura. **O artigo publicado (Math. Comp. 81, 2012) NÃO foi lido** (ams.org HTTP 403) | `[LIDO — extrato do pré-print]` |
| Costello–Watts, **arXiv:1208.5342v2** (2012) | texto integral na montagem (724 linhas); no bundle: blocos (introdução, uso de Hagedorn, referências) + varredura. **O publicado (Math. Comp. 84, 2015, título "An upper bound on Jacobsthal's function") NÃO foi lido** (HTTP 403); identidade pré-print = publicado não conferida | `[LIDO — extrato do arXiv 2012]` |
| Ziller–Morack 2017, arXiv:1611.03310v2 (fora das três) | texto integral na montagem (1546 linhas); no bundle: definições de j, j\*, h e Tabela 1 | `[LIDO — extrato]` |
| Hagedorn 2009, Math. Comp. 78 (fonte primária de h(k), k < 50, citada pelas três) | **não lido** (HTTP 403) — vão de literatura | — |

Contagem de linhas: campo `extracao_linhas_texto_integral` do front matter de cada extrato,
gerado por `fontes-externas/extrato226.js`.

## 2. O valor publicado

**Ziller 2019** `[LIDO — ZIL-1903-11973v2-extrato, linhas 539–562 e 544 do integral]`. A Tabela 2
lista `k pk qk h(k) H(k) Ω(k) ncov`, e a linha de k = 25 é, verbatim:

    544| 25 97 113 258 258

A legenda da tabela define as colunas: "the primorial Jacobsthal function h(k) according to
deﬁnition 1.2" (integral l.520), e a Definição 1.2 é `h(k) = j(pk#)` (integral l.67). Então
**j(P_25) = h(25) = 258**, e também **H(25) = 258** (máximo sobre quaisquer 25 primos). O texto
da §3 confirma: "H(k) = h(k) holds for k = 25, 26, 28, 29, 31, 32 only." (integral l.512–513).

**Notação.** Ziller chama de h(k) o valor no primorial e de H(k) o máximo. openai/math 021a usa h(k)
para o máximo (`021a.excerto.txt` l.109–114: "j(P24) = 234 < 236 = h(24)"). O critério de morte pede
"j(P_25) ou h(25)"; nas duas leituras o valor é o mesmo, 258, porque H(25) = h(25) na Tabela 2.

**Corroboração, fora das três fontes: Ziller–Morack 2017** `[LIDO — ZIM-1611-03310v2-extrato,
linha 1323 do integral]`: `1323| 25 97 258 128 4` (colunas `n pn h(n) ω(n) nseq`). O artigo dá
h(n) = 2·ω(n) + 2 (integral l.147); 2·128 + 2 = 258, e `razao-k2.js` confere essa identidade nas 49
linhas parseadas da tabela, com zero erros (`tabelas/razao-k2.txt`).

**As outras duas fontes não imprimem o valor de k = 25 no texto.** Isto é afirmação de ausência e se
apoia só na varredura da montagem (seção 5 de cada extrato), com motor `RegExp` do Node v26.7.0, por
linha, sem flag `i`:

| fonte (texto lido) | denominador | `258` isolado | `257` isolado | linha `25 97` | `h(25)`/`j(P25)` | controle positivo |
|---|---|--:|--:|--:|--:|---|
| Hajdu–Saradha, pré-print | 775 linhas | 0 | 0 | 0 | 0 | `234` achado (l.89, Teorema 1.2) |
| Costello–Watts, arXiv v2 | 724 linhas | 0 | 0 | 0 | 0 | `742` achado (l.44 e l.568) |

O que isso sustenta: **o texto extraído desses dois pré-prints não contém nenhuma linha com 258,
257, `25 97` ou `h(25)`**. Hajdu–Saradha param em r = 24 por construção: "Table 1. The values of H(r)
… for 1 ≤ r ≤ 24" (integral l.102–103). Costello–Watts usam os valores de Hagedorn para k ≤ 49
(integral l.514) e os mostram só em figura; figura não é extraída por `pdftotext`, então a ausência
vale para o texto, não para os gráficos. Nada aqui se afirma sobre os artigos **publicados**, que não
foram lidos.

**De onde vem o 258.** Hajdu–Saradha dizem "Recently, Hagedorn [2] has computed the exact values of
h(r) for r < 50" (integral l.73–75); Costello–Watts, que esses valores "are known only for k ≤ 49,
with the computation of h(49) by Hagedorn taking 3 months on" (integral l.17). A primeira publicação
de h(25) é, portanto, provavelmente Hagedorn 2009 — **não lido**; isso fica como vão (proposta 2).

## 3. A ponte K_crit(97) = j(P_25) − 1 — exata, não analogia

Definição do lab `[LIDO — Bacias Compostas Induzidas por CRT.md, §2, l.60 e l.72]`: escolhe-se uma
fase φ_p ∈ {0, …, p−1} para **cada** primo p ≤ B, e a janela de tamanho K está coberta quando
`C(t) \ge 1, \quad \forall t \in {0,1,\dots,K-1}.`; o inteiro X vem de `X \equiv -\phi_p \pmod p.`

Demonstração em poucas linhas:

1. (cobertura ⟹ sequência) Se as fases cobrem {0, …, K−1}, então para cada t existe p ≤ B com
   t ≡ φ_p (mod p), e X + t ≡ −φ_p + φ_p ≡ 0 (mod p). Logo X, X+1, …, X+K−1 têm todos fator comum com
   P = ∏_{p ≤ B} p: são K inteiros consecutivos sem coprimo a P.
2. (sequência ⟹ cobertura) Se a+1, …, a+K não têm coprimo a P, cada a+1+t tem um primo p ≤ B que o
   divide; tome φ_p ≡ −(a+1) (mod p). Então t ≡ φ_p (mod p) sempre que p | a+1+t, e as fases cobrem a
   janela. Um primo que não divide nenhum termo recebe essa mesma fase sem prejuízo.
3. Logo K_crit(B) = maior K com cobertura = maior comprimento de sequência sem coprimo a P = j(P) − 1,
   pela definição de Ziller–Morack: "In other words, (j(n) − 1) is the greatest length … of a sequence
   of consecutive integers which are not coprime to n." `[LIDO — ZIM-1611-03310v2-extrato, l.38–39]`.
4. Os primos ≤ 97 são exatamente p_1, …, p_25: a linha de k = 25 da Tabela 2 de Ziller tem p_k = 97
   (l.544), e `razao-k2.js` confere que p_n é o n-ésimo primo em todas as linhas parseadas.

Então **K_crit(97) = j(P_25) − 1 = 258 − 1 = 257**, com o 258 de Ziller Tabela 2.

## 4. Decisão do critério de morte (o do front matter de `tarefa.md`, pós-reescopo OP-882)

| ramo | condição | se aplica? |
|---|---|---|
| falha | nenhuma das três, lida no corpo, publica j(P_25) ou h(25) | **não**: Ziller publica (l.544) |
| perde precedência | j(P_25) − 1 = 257 | **sim**: 258 − 1 = 257 |
| defeito do CP-SAT | j(P_25) − 1 < 257 | não |
| compatível e não fechado | j(P_25) − 1 > 257 | não |

Consequências, todas **condicionais à correção das tabelas publicadas** (cálculo computacional
exaustivo, não certificado formal; o algoritmo não foi auditado aqui):

- **"K_crit(97) = 257" deixa de ser hipótese aberta do lab:** o valor está publicado desde, pelo
  menos, Ziller–Morack (arXiv v2 de 31 May 2017, integral l.1) e Ziller 2019; provavelmente desde
  Hagedorn 2009 (não lido). A frase do lab "A hipótese K_crit(97) = 257 permanece plausível, mas exige
  uma prova de UNSAT para K=258" (Bacias l.613) perde precedência.
- **O CP-SAT do lab fica coerente com a literatura:** K = 257 SAT (Bacias l.604) reproduz, de forma
  independente, a existência de uma cobertura de comprimento j(P_25) − 1; o K = 258 TIMEOUT (l.605) é o
  que se espera de uma instância **insatisfazível**, segundo a tabela publicada. Não há conflito; o
  ramo de defeito não se aplica.
- O próprio lab já não reivindicava valor exato: "Entretanto, este trabalho não reivindica prova de
  valores exatos da função de Jacobsthal." (Bacias l.653). A perda de precedência atinge a hipótese
  aberta e os itens de trabalho futuro ("Prova UNSAT para K=258", "Comparar com literatura: Jacobsthal
  exatos" — primos_gaps/RESUMO.md l.52–53 e l.59), não um claim de originalidade.
- **T-225, célula 021 × O1-d:** a classe "complementada" foi dada porque "os valores para k = 25 =
  π(97) não estão no excerto" (T-225 resultado.md l.110). Com o corpo da ref. [29] lido, a classe pela
  regra pré-registrada de T-225 seria **perde-precedência** (citação no manuscrito conta como
  literatura). T-225 está concluída; isso vai como proposta 4, não como edição.

## 5. O ajuste K_crit ≈ 0.43·π(B)²

Fonte da razão: `node research/tarefas/T-226/outbox/codigo/razao-k2.js` → `tabelas/razao-k2.txt`,
sobre Ziller–Morack Tabela 1 (49 linhas, n = 6..54; n = 2..5 têm a linha embaralhada pelo
`pdftotext` e o parser as descarta) cruzada com Ziller Tabela 2 (24 linhas, k = 20..43): 0 erros de
consistência (p_n é o n-ésimo primo; h = 2ω + 2; as duas tabelas concordam na faixa comum).

| grandeza (de `tabelas/razao-k2.txt`) | valor |
|---|---|
| (h(25) − 1)/25² = K_crit(97)/π(97)² | 0.4112 |
| 0.43·25² | 268.75 (diferença para 257: 11.75) |
| (h(k) − 1)/k², máximo na faixa | 0.5833 (k = 6) |
| (h(k) − 1)/k², mínimo na faixa | 0.2939 (k = 54) |
| k com h(k) − 1 > 0.43·k² | 11 de 49 (k = 6..15 e 20) |

Leitura:

- **Na escala publicada, 0.43 não é constante:** a razão cai de 0.5833 a 0.2939 entre k = 6 e k = 54.
  O ajuste "K_crit ≈ 0.43·π(B)²" descreve a vizinhança k ≈ 10–25 e erra o próprio ponto medido
  pelo lab (257 contra 268.75). Classificação: **contradito como lei de escala** na faixa k ≤ 54 da
  literatura; compatível só como aproximação local.
- **A atribuição "(Iwaniec 1978)" não se sustenta como está nos RESUMOs.** As fontes citam Iwaniec
  como cota superior **com log**: "h(k) ≤ C (k log k)2" (Costello–Watts, integral l.28) e "h(r) ≪ r2 log r"
  (Hajdu–Saradha, integral l.63–66, citando Iwaniec [5], Acta Arith. 19 (1971), integral l.746 — referência diferente da de
  Costello–Watts [4], Demonstratio Math. 11 (1978), integral l.655). A forma "h(k) ≤ C k2" aparece em Costello–Watts como
  **pergunta** de Jacobsthal (integral l.21–23), não como teorema. Cota superior também não é ajuste de
  constante: "validado analiticamente" (complexidade_np_bacias_crt/RESUMO.md l.22) e "Analítico ✅"
  (primos_gaps/RESUMO.md l.22) não têm suporte nestas fontes. Nada aqui diz se a cota quadrática foi
  provada depois (o enunciado de 021a está fora do escopo desta tarefa; T-225 tratou dele).
- Esta parte toca **T-227** (OP-877, rebaixar o 0.43 a ajuste em faixa finita), viva com outro ator. A
  tabela acima vai como insumo (proposta 3), sem julgar aquela tarefa.

## 6. Controles

- **Leitura verbatim:** `node research/tarefas/T-226/outbox/codigo/verifica-trechos.js` →
  `tabelas/verifica-trechos.txt`: **30 trechos, 0 ausentes; controles negativos achados 0/4**
  (trechos falsos plausíveis, como `25 97 113 257 257` e `K_crit(97) = 258`, que o verificador tem de
  reprovar). Motor: `String.prototype.indexOf`, sensível a caixa, sobre os arquivos de
  `bundle/arquivos/`.
- **Consistência das tabelas:** `razao-k2.js`, 0 erros (§5).
- **Ausência nos pré-prints:** varreduras da montagem com controle positivo (§2).
- **Precedência no projeto:** `montagem/portao-precedencia.md` (191 arquivos): zero hits para estas
  consultas — `Ziller`, `Hajdu`, `Saradha`, `Costello`, `Morack`, `h(25)`, `j(P_25)` —, com os três
  controles reencontrados. É "zero hits para estas consultas", não prova de que o projeto nunca leu
  essas fontes.

## 7. Anomalias e limitações

- **Notação colidente:** h(k) é j(P_k) em Ziller, Ziller–Morack, Hajdu–Saradha e Costello–Watts, mas
  é o máximo sobre k primos em openai/math 021a. Para k = 25 os dois coincidem (258); para k = 24 não
  coincidem (234 contra 236). Quem citar "h(k)" do 021a junto com as tabelas precisa traduzir.
- **Pré-print × publicado:** os dois artigos de Math. Comp. foram lidos em pré-print; o valor de k = 25
  não depende deles (vem de Ziller), mas a afirmação "não publicam h(25)" vale só para o texto dos
  pré-prints.
- **Fonte primária não lida:** Hagedorn 2009 (HTTP 403). Prioridade histórica de h(25) fica aberta.
- **Cálculo, não certificado:** as tabelas são resultado de busca computacional exaustiva publicada;
  esta tarefa não reproduz o algoritmo nem obtém certificado de UNSAT para K = 258.
- **Parser:** n = 2..5 da Tabela 1 de Ziller–Morack não foram parseados (linhas embaralhadas no
  `pdftotext`); não afetam k = 25 nem a faixa da razão relevante para o 0.43.

## 8. Propostas

Em `outbox/propostas.md` (4, todas oportunidades, para o revisor decidir):
1. defeito, passivo-científico: textos do lab tratam K_crit(97) = 257 como hipótese aberta;
2. pesquisa: vão de literatura (Hagedorn 2009 e os publicados de Math. Comp.);
3. defeito, conclusão-além-da-amostra: "0.43·π(B)² (Iwaniec 1978)" contra a tabela publicada
   (insumo para T-227);
4. registro: célula 021 × O1-d de T-225 passa a perde-precedência.

## 9. Transferência

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.** Estrutura: uma "constante
crítica" medida por solver SAT/annealing sobre um problema de cobertura por classes residuais é,
por definição, uma função clássica tabelada (aqui, j(P_k) − 1). Frentes candidatas: qualquer K_crit(B)
do projeto para outros B (o RESUMO pede "Escalar B: B=500, B=1000" — B = 251 já está na Tabela 1 de
Ziller–Morack, k = 54; B maiores só têm cotas, como as de Costello–Watts). Custo: uma consulta de
tabela por B antes de rodar solver. Risco de falsa analogia: a frente C de C-020 ("K_crit(R) = 5,
K_crit(N) = 4" em resultados_np_cm_transition l.46–47) usa "K_crit" para **outra** grandeza
(número de primos ressonantes), e o próprio arquivo diz que ela não é a de Jacobsthal (l.72–73).
