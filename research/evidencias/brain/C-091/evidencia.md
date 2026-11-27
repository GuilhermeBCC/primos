---
id: EVD-A-BRAIN-C-091
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-11-27
alvo: "[[research/evidencias/brain/C-091/evidencia.md#^A-BRAIN-C-091]]"
tipo_enunciado: identidade
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: nao_avaliada
modo_sustentacao:
  - argumento_teorico
  - evidencia_computacional
legado_id: C-091
legado_status: CONFIRMED
legado_claim_sha256: d71ea8cca40543f4abe6bd0cfd821d4cee8e846658671b8e8b13e4e7411a00fa
legado_evidencia_sha256: c596e03ab12fcf1c3ccd04e0990107c24d7ab62f938346347caa67042248ba96
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-091

> [!afirmacao] A-BRAIN-C-091 — identidade
> Fatoração Bipartida do Coeficiente Binomial Central $\binom{2n}{n} = A_n B_n$; ruído exato $C = \tfrac12+\eta(\tfrac12) = (1-\sqrt2)\zeta(\tfrac12) = 1.1048986$
> Evidência: [[research/evidencias/brain/C-091/evidencia.md]]
^A-BRAIN-C-091

## Estado legado

- Status: CONFIRMED
- Escopo: F-08
- Data: 30/mai

## Evidência registrada no legado

`06_central_binomial_factorization.py`. Constante **exata (analítica)**. ⚠️ Numérica $\ln A_n/\sqrt{2n}\approx 1.14$ (n≤3M) converge **devagar** — extrapolação 1/ln bracketa 1.1049 (lab `p007_lei_parabolica_r3`); confirmação numérica só a ~4%. Reconciliado com P-007 (mesma quantidade)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Nota datada 2026-11-23 — fonte analítica da constante (T-288)

`T-288`, origem `OP-981`, parecer `RC-T-288` (sem bloqueante). Não toca o enunciado de C-091, nem
`estado_epistemico`, `rigor` ou `legado_*`: registra só de onde pode vir a constante e o que está e
não está provado. O defeito de escrita do enunciado (abaixo) fica com `OP-982`.

- A forma `C_inf(θ) = (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1)`, em `k = 2`, `θ = 1/2`, dá `1/2 − ζ(1/2)(√2 − 1) = 1/2 + η(1/2)`, que é a primeira igualdade do enunciado deste dossiê. A segunda igualdade do enunciado, lida literalmente (`= (1−√2)ζ(1/2)`), omite o `1/2`: `(1−√2)ζ(1/2) = 0,60490`, o `c_2` de `binom 1/2` na tabela A de `T-288` (`tabelas/ruido-kummer-componentes.saida.txt`), e não `1,1048986`; o valor `1,1048986 = 1/2 + 0,60490` está certo (`telescopagem.js`, linha k = 2: forma `1,10490`). Ver `OP-982`.
- A parcela `i = 2` do ruído (`p² ≤ N`) está **provada** (Teorema A de `RES-T-288`); a parcela `i = 1` depende da hipótese H1 (`S_1(N)/√N → (k−1)/2`, para a qual basta equidistribuição de `N/p` módulo `m` sobre primos `p ≤ √N`, **aberta**). Logo a "fonte analítica" da constante `1,1048986` é **condicional a H1**. Lendo o dossiê, ele não traz derivação da constante; esta nota não a completa.
- Numérico independente em `N` até `7,9e15`: `C(N) = 1,10585` (`N = 7943282347242822`) contra `1,10490` (limite) e `1,10625` (limite mais parcelas `i ≥ 3`, estas heurísticas); o erro contra a previsão corrigida é `−0,04 %` e contra o limite `+0,09 %` nessa escala (`node research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js`, tabela A, linha `binom 1/2`). Isso melhora a confirmação numérica de `~4 %` registrada acima (nesse dossiê, de `n ≤ 3M`). O critério de `|C/pred − 1| ≤ 0,3 %` de `T-288` é descritivo, não pré-registrado (`RC-T-288`, achado 1).
- Profundidade da literatura: precedência da constante **não** estabelecida (`RES-T-288` seção 5; `T-291`).

Atualização `T-290` (2026-11-23), origem `OP-981`, parecer `RC-T-290` (sem bloqueante). Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor` nem `legado_*`.

- O item acima "a parcela `i = 1` depende de H1, aberta" muda de grau, não de mérito: `RES-T-290` cobre H1* por citação da Proposição 4.1, eq. (4.3), de Liu–Wu–Yang (arXiv 2105.10844 v1), com expoente final `6/13`. A fonte analítica da constante `1,1048986` de `θ = 1/2` passa a ser **condicional à Proposição 4.1 de LWY** (preprint v1, termo tipo I delegado a Ma–Wu eq. (5.16), não lido) **e** ao Teorema A de `RES-T-288`: vale incondicionalmente **se** essa proposição estiver certa. H1 segue hipótese até a verificação, que é a `T-292`.
- Conferência numérica compatível, não independente do crivo do executor, até `x = 8e15` (`RES-T-290` §6); a anomalia de `4,11σ` foi explicada por medida em `RC-T-290`. O comando que o integrador rodou foi `node research/tarefas/T-290/outbox/codigo/expoentes-prop41.js` (saída igual à guardada em `tabelas/`).
- Este dossiê continua sem promoção a claim; o rigor segue o que o dossiê declara.

Atualização `T-293` (2026-11-23), parecer `RC-T-293` (sem bloqueante). Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor` nem `legado_*`.

- A condição "condicional à Proposição 4.1 de LWY" da nota de `T-290` segue **sem promoção**. `RES-T-293` fechou a separação por Perron (custo `2F ≈ 1,2·ln x`, erro `≪ x^(−1/2+ε)`, cláusula 1 do critério de morte não disparada) e substituiu a contagem de Fouvry–Iwaniec por prova direta **só para `α = β = 1`**, que é o que a derivação usa. **Pendência de Perron e de Fouvry–Iwaniec fechada; a leitura de Vaaler e de van der Corput no original continua aberta** (`OP-985`): nenhum original foi lido (HTTP 403 em Vaaler, reproduzido pelo integrador; Graham–Kolesnik é livro), os enunciados vêm de fontes secundárias e a cláusula 2 do critério de morte não pôde disparar sem leitura. A fonte analítica da constante `1,1048986` de `θ = 1/2` depende dessa derivação e do Teorema A de `RES-T-288`. Dossiê continua sem promoção a claim; o rigor segue o que o dossiê declara.


Atualização `T-294` (2026-11-23), parecer `RC-T-294` (sem bloqueante). Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor` nem `legado_*`.

- A condição "condicional à Proposição 4.1 de LWY" segue **sem promoção**. `RES-T-294` leu **no original** Vaaler (Teorema 18; `[LIDO — p. 192 e 206–212]`) e Graham–Kolesnik (Teoremas 2.1 e 2.2; `[LIDO — págs. 6–9]`): o enunciado de Vaaler confere com o usado; a posição de `α` no teste da segunda derivada está fechada, e a constante é absoluta **pela derivação do executor** (`C = 10`, refeita pelo crítico), com a convenção `≪` do capítulo 1 **não lida**. O texto de `RES-T-292` §4.2 (tipo I) e §4.3 (tipo II, `N` real) tem dois deslizes de aplicação, extremos não inteiros e `λ₂ = 0,25`, com conserto escrito (`⌊·⌋`, identidade; `0,249625`) **sem mudar** `11/24` nem `3/7`; as somas satisfazem o teorema. **Pendência de leitura de Vaaler e de van der Corput (Teorema 2.2) fechada; continuam abertos** o Teorema A.6 do livro (não lido), Ma–Wu e o LWY publicado (`OP-985`), e a identidade de Vaughan com a classificação em tipos I e II (leitura; `T-295`). A fonte analítica da constante `1,1048986` de `θ = 1/2` depende dessa derivação e do Teorema A de `RES-T-288`. Dossiê continua sem promoção a claim; o rigor segue o que o dossiê declara.

Atualização `T-296` (2026-11-23), base `RES-T-296`, parecer `RC-T-296` (menor, sem bloqueante). Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor` nem `legado_*`.

- A condição "condicional à Proposição 4.1 de LWY" segue **sem promoção**. `T-295` (encerrada `falhou` por critério de morte, por redação da tarefa) reproduzira a identidade de Vaughan da prova própria de `RES-T-292` §4.1; `RC-T-295` achado 2 apontou que as cotas `|c(r)| ≤ log r` e `|β(e)| ≤ log e` e o rearranjo por coeficiente não tinham comando. `RES-T-296` os conferiu por **enumeração exata** (`D` de `27` a `3000` todos e mais cinco valores até `10^6`; `6739839` valores de `n`; `0` violações; cinco controles por mutação falham, de valor e não de domínio) e por **prova curta de uma a cinco linhas**, do executor e refeita linha a linha pelo `revisor-critico` em `RC-T-296`, sem achado de mérito. A cota `|c(r)| ≤ log r` é justa em `r` primo `≤ V`, não em primo acima de `V` (`RC-T-296` achado 1). O critério de morte não disparou (estado de execução `passou`).
- **Seguem sem comando ou sem leitura no original:** a comparação com Vaughan 1980 (fórmula (3)); as cotas de soma de `RES-T-292` §§4.2–4.3 e os expoentes `11/24` e `3/7` (dadas as cotas); o Teorema A.6 de Graham–Kolesnik; Ma–Wu e o LWY publicado (`OP-985`). Nada aqui é teorema; H1\* segue **hipótese**.

Atualização `T-291` (2026-11-24), base `RES-T-291`, parecer `RC-T-291` (maior, sem bloqueante). Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor`, `originalidade` nem `legado_*`.

- **Parcela `η(1/2)`: conhecida, com crédito.** Teorema de Sárközy (J. Number Theory 20, 1985), enunciado por Sander (Mathematika 39, 1992, §1 e Teorema 1, pp. 25–26) `[LIDO pelo crítico — §1 e Teorema 1]`: o maior quadrado que divide `C(2n,n)` é `s(n)²` com `ln s(n) ∼ (√2/2 − 1)ζ(1/2)√n`, isto é, `ln(maior quadrado) = η(1/2)·√N`, `N = 2n`. Sárközy no original **não foi lido**. Para essa parcela o dossiê deixa de ser "sem fonte analítica"; a conferência numérica própria (`node research/tarefas/T-291/outbox/codigo/sarkozy-conferencia.js`, erro `0,39 %` em `N ≈ 1,6e14`, limiar pré-registrado de `1,0 %` não cumprido em `N ≈ 1,4e12`) é R1 e não é a base da identificação.
- **Não achado (não é "inédito"):** o `1/2` (`S_sf/√N`, medido `0,49992`), a soma `C = 1/2 + η(1/2) = 1,1048986…` inteira, a forma geral `C_inf(θ)` e os multinomiais; Portão local sobre `26 949` arquivos com controles e leituras externas com profundidade declarada, em `RES-T-291`. Isso **não** é originalidade (campo `originalidade` mantido `nao_avaliada`; só decisão humana a altera, `revisor-integrador.md` §9). Não lidos: Sárközy 1985, Granville–Ramaré 1996, Broughan 2002, Ma–Wu, Sander J. Number Theory 46 (multinomiais).
- **Pista aberta, não afirmada (`OP-993`):** Sander, J. reine angew. Math. 430 (1992), Teorema 3, como possível fonte de H1 (só o enunciado foi lido, pelo crítico).

Atualização `T-298` (2026-11-24), base `RES-T-298`, parecer `RC-T-298` (maior, sem bloqueante). Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor`, `originalidade` nem `legado_*`.

- **Parcela `η(1/2)` conferida na fonte.** Sander, Mathematika 39 (1992), Teorema 1 `[LIDO — pp. 1–4 pela imagem; pp. 25–26 conferidas pelo crítico]`, com `a = 2`, `d = 0`: `log s_2(n,0) = C_2 √n + O(√n/(log n)^ε)`, `C_2 = (√2/2 − 1) ζ(1/2)`; `N = 2n` e o maior quadrado `s²` dão `ln(maior quadrado) = η(1/2)√N` (`node research/tarefas/T-298/outbox/codigo/sander-conversao.js`). O `1/2` de `C = 1/2 + η(1/2)` **não consta** nos Teoremas 1 e 2 (`[LIDO — pp. 1–4]`) nem em busca no texto extraído das pp. 5–12 (GNU grep 3.0, 1 arquivo, controle positivo `q_a`); as pp. 5–12 não foram lidas linha a linha, e o texto extraído perde as fórmulas.
- **H1\* e a "condição" de `T-290`.** Sander, Crelle 430 (1992), Teorema 3 `[LIDO — pp. 1–16; Lemas 1–8 e Teorema 2 tomados como publicados, Karatsuba [8] não lido]`, mais a dedução de `RES-T-298` §5, **sustentada no mérito (`RC-T-298`)**, dá `Σ_{p≤√N} ln p · ψ(x/p) = O(N^(1/2 − δ))` para `x ≥ θ₀N`, `δ > 0` não efetivo, cota qualitativa sem constante explícita. A condição "condicional à Proposição 4.1 de LWY" passa a "H1\* por Sander, `δ` não efetivo, com dedução revista; LWY como rota independente de expoente explícito". **Sem promoção**: H1\* segue hipótese até a barra de `AGENTS.md` §2.5.

Atualização `T-306` (2026-11-27), origem `OP-1000` e `OP-982`, base `RES-T-306`, parecer `RC-T-306` (maior, sem bloqueante), integrador `integrador-t306`. Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor`, `originalidade` nem `legado_*`.

- **(a) Reconciliação com `P-007`, agora provada por definição.** `ln A_n = Σ_{p≤√(2n)} v_p ln p` é a definição do script `06_central_binomial_factorization.py` (`sha256` 9d157ebe2a55e96a5b6ea133bb67350f47368957e4efbbf874b3d826f5777e46, conferido por git antes da exclusão de `legacy/`: `git show 329f324e^:legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/06_central_binomial_factorization.py | sha256sum`; `RC-T-306` achado 1). Com `N = 2n`, é igual a `√N · C(N)` do `C-113` em `θ = (1/2, 1/2)`, por Legendre, com diferença exatamente 0 (`research/tarefas/T-306/outbox/prova.md`); medida 0 em 11 escalas, `n = 1e3` a `4e15` (`node research/tarefas/T-306/outbox/codigo/t306-medicao.js`, saída `sha256` 62343d09183b7547405fdd6225569fbf7cef21471ff1aac016c52fadf7c023dc, reexecutada pelo integrador). Logo `ln A_n/√(2n)` deste dossiê é o `C(N)` de `P-007`, e a condicionalidade da constante (H1*, Sander) vale para ele; o limite `C(N) → C_inf` continua **não provado** aqui.
- **(b) `OP-982`: defeito de escrita confirmado por comando.** A linha 29 deste dossiê escreve `(1−√2)ζ(1/2) = 1.1048986`; o produto vale `0.6048986` e `1.1048986 = 1/2 + (1−√2)ζ(1/2)` (`node research/tarefas/T-306/outbox/codigo/t306-op982.js`, saída `sha256` e52bb253c5e8d44db7ab4a64d5f353623412db60d3ebdd7e4b63963e7e870f04, reexecutada pelo integrador; `zeta(1/2)` por duas rotas). Frase de correção proposta: `C = 1/2 + η(1/2) = 1/2 + (1−√2)ζ(1/2) = 1.1048986`. A correção do enunciado só vale no `REGISTRY` legado (fase `preparada`, `research/migracao/propriedade.md` linha 181, autoritativo `fontes-legadas/brain/REGISTRY.md`) e **não se aplica nesta fase**: a linha 29 permanece como está.
- **(c) O "~1,14" é janela, não ponto.** O lab diz `N = 1e4 .. 3e6` (`research/labs/p007-lei-parabolica-r3/lab.md`, linha 183); este dossiê escreve "n≤3M", e `N = 2n`. `ln A_n/√(2n)` tem média 1,14112 e mediana 1,13963 em 1500 valores de `n` com `N = 1e4 .. 3e6` (passo 997; `RC-T-306` achado 2, script `crit1.js` do crítico, `sha256` 919d3e572ac149a9fcb2f123008bb58e87f11fa7014e2f2fd5412f307625e681, saída `sha256` db69c32f02906501ce8fa131426b063fbc74a5742d862d2c5e83ff8bd4ea1dc2, reexecutada pelo integrador com `sha256` igual). O script fica **fora do repositório**: não é regenerável a partir dele, e não está provado que essa foi a estatística do lab. A nota `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md` linha 87 atribui o "~1,14" ao termo `N^(−1/6)`. O comentário de `RES-T-306` §6.1 ("origem não-verificada") é substituído por este item.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.
