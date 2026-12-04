---
id: research.avaliacoes.precedencia-candidatos-2026-12-02.nota
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-02
atualizado_em: 2026-12-02
---

# Busca de precedência para os candidatos nunca buscados (2026-12-02)

Pedido do Guilherme (2026-12-02): rodar a busca de precedência dos candidatos que, na varredura do projeto, nunca
tinham tido busca. São a família espectral da coprimalidade (C-100, C-101, C-105, C-072) e as contagens de Paley
(C-075, C-079, C-082).

Esta nota **não decide originalidade.** Pela §2.12 do `AGENTS.md`, isso é do dono. A nota registra o que foi achado
e com que profundidade de leitura. Também não edita dossiê: a atualização vai por oportunidade (§2.9).

## 1. C-100, C-101 e C-105: já são teorema de Zagier (2017)

**Fonte.** D. Zagier, Apêndice C, "Eigenvalues of the coprimality matrix", Teorema 1, em G. Mussardo, A. Giudici,
J. Viti, "The Coprime Quantum Chain", *J. Stat. Mech.* (2017) 033104, [arXiv:1701.02317](https://arxiv.org/abs/1701.02317).
`[LIDO — Apêndice C §1–§4 e eq. (97), texto completo extraído por pdftotext]`

O Teorema 1 tem três partes, e cada uma cobre um dossiê:

| dossiê | o que o dossiê afirma | onde está em Zagier |
|---|---|---|
| C-100 | λ₁(A_N)/N tende ao produto de Euler 0.67846226; autovetor principal multiplicativo, com w_p raiz positiva de w² + (p−1)w − (p−1) = 0 | Teorema 1(a), eq. (C1): λ₁ = ∏_p (p − 1 + √((p−1)(p+3)))/(2p) = 0.67846225243465570728; Teorema 1(c), eq. (C3): componentes (−p + 1 + √((p−1)(p+3)))/2, que é a mesma raiz positiva |
| C-101 | λ_S/N → ∏ por primo, sinal (−1)^\|S\|; traço → 0; energia → 6/π² | Teorema 1(b), eq. (C2): o espectro inteiro converge para {0} ∪ {λ_D : D livre de quadrados}, com o conjugado de Galois dando o sinal. A completude se prova por tr((N⁻¹C)²) → 1/ζ(2) = Σ λ_D² |
| C-105 | lacuna espectral Δ_N/N → C_spec − P_{2,3} = 0.60902335 | o segundo maior autovalor tabelado por Zagier é λ₆ = 0.0694389046956844; a diferença λ₁ − λ₆ dá a lacuna |

**Conferência numérica.**

- Comando: `node -e` desta sessão, com λ₆ = λ₁ · 2/(3+√5) · 1/(2+√3).
  - Saída: `lambda6=... 0.0694389046956844`, igual à tabela de Zagier.
  - A diferença saiu `gap=... 0.6090233477`, que bate com os 0.60902335 de C-105.
- O mesmo comando fez o produto de Euler até o primo 2750159 e deu `0.678462268076`.
  - É o valor de (C1) com a convergência lenta que o próprio Zagier aponta antes de acelerar o produto.

**O que o dossiê legado não tinha.** A nota de precedência de C-100 citava só Banerjee,
[arXiv:2506.10583](https://arxiv.org/abs/2506.10583), e não Zagier.

## 2. C-072 (generalização para Z[i]): não achado

- **Busca na web.** Uma busca estendida (`"Zagier constant" coprimality Gaussian integers number field`) não trouxe
  resultado.
- **Varredura no texto de Zagier.** `grep -c -i -E "gaussian|Z\[i\]|number field|ring of integers"`, rodado com GNU
  grep 3.0 sobre o texto extraído (3554 linhas), deu 0 acertos.
  - Controle positivo: `Zagier`, 8 acertos no mesmo arquivo.
- **Leitura.** `[juízo]` C-072 continua candidato aberto. Mas é a extensão natural de um teorema conhecido para outro
  anel, e a busca foi curta. Antes de qualquer reivindicação, falta procurar a matriz de coprimalidade em corpos de
  números.
- **E a constante do dossiê já está contestada.** OP-359 (aceita, bloqueada) mediu que o valor de C-072 está errado na
  sexta casa. O próprio produto que o claim enuncia dá outro número. Qualquer uso de C-072 espera essa correção.

## 3. C-075 (K5 em Paley por curvas de Legendre): não achado, mas a busca não era a primeira

**Correção do ponto de partida.** A varredura do projeto, feita antes nesta sessão, listou C-075 como nunca buscado.
Isso estava errado. A busca de duplicata (`git grep -l "C-075"` e `git grep -l -E "Zagier|1701\.02317"` em
`research/oportunidades` e `research/tarefas`, git 2.47.1) achou
`research/tarefas/T-041/outbox/linhagens/stv/STV-precedencia-c5-t5.md`. É uma busca de precedência legada, de 2026-06
a 2026-07, para a mesma fórmula.

- **O que ela leu:**
  - o corpo de Evans–Pulham–Sheehan 1981, fichado e validado em 12 primos;
  - Dawsey–McCarthy 2020;
  - Bhowmik–Barman;
  - Gallo–Videla 2025;
  - a trilha de números ciclotômicos.
- **O que ela concluiu.** Não achou fórmula direta para K₅(P_p), c₃(Γ) ou T₅. A literatura localizada para em ordens 3
  e 4. A trilha ciclotômica (Katre–Rajwade 1985) ficou como próxima leitura.
- **O que a busca de hoje acrescenta.** Pouco. É a mesma conclusão, agora com grep e controle positivo no texto das duas
  fontes de 2020 e 2022.

**A busca de hoje:**

- **Fontes abertas.**
  - Dawsey & McCarthy (2020), [arXiv:2006.14716](https://arxiv.org/abs/2006.14716).
    `[LIDO — introdução; corpo varrido por grep]`
  - Bhowmik & Barman (2022), [arXiv:2205.03928](https://arxiv.org/abs/2205.03928).
    `[LIDO — introdução; corpo varrido por grep]`
  - As duas tratam ordens 3 e 4. Citam a fórmula de K4 em Paley de Evans–Pulham–Sheehan e a de Atanasov et al. Para
    m geral, Bhowmik & Barman dão só assintótica, em grafos de Peisert.
- **Varredura nos dois textos.** `grep -c -i -E "K_?5|order 5|order five|5-clique|cliques of order 5|k5"` (GNU
  grep 3.0).
  - Bhowmik & Barman (1315 linhas): 0 acertos. Controle positivo `order 4|K_?4|k4`: 24 acertos.
  - Dawsey & McCarthy (1580 linhas): 20 acertos, todos de notação (índices de caracteres como `tk5` e a potência
    `k^5` no polinômio da contagem de ordem 4). Nenhum trata de clique de ordem 5. Controle positivo: 44 acertos.
- **Não lido hoje.** O corpo de Evans–Pulham–Sheehan não foi lido hoje `[NÃO LIDO — nesta busca]`; a busca legada o
  leu. O corpo de Atanasov et al. não foi lido `[NÃO LIDO]`. Três buscas na web não trouxeram fórmula de K5.
- **Leitura.** `[juízo]` Candidato aberto. A soma das duas buscas é mais forte que cada uma, mas ainda falta a trilha
  ciclotômica e o que saiu depois de Gallo–Videla 2025.

## 4. C-079 e C-082: busca direta não se aplica

C-079 (amplificação R_k) e C-082 (variância de extensão multiescala) são afirmações sobre objetos que o próprio lab
definiu. Não há o que buscar pelo nome. Uma busca útil teria de primeiro traduzir cada objeto para uma grandeza
padrão, e isso não foi feito.

## Registro

- Oportunidades abertas por esta nota:
  - OP-1048: precedência de Zagier nos dossiês C-100, C-101 e C-105;
  - OP-1049: C-072 em corpos de números;
  - OP-1050: C-075, o que falta além da busca legada.
- Relacionadas, já abertas antes: OP-359 (constante de C-072) e OP-407 (as identidades por primo de C-101 são as
  fórmulas de Viète).
- Texto extraído das fontes: scratchpad da sessão (efêmero). Os PDFs vêm das URLs acima.
