---
id: PROP-T-298
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
decidido_por: critico-t298
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

Três blocos: (A) notas datadas prontas para o `revisor-integrador` aplicar, com o lugar exato (texto de `RES-T-298`); (B) propostas de tarefa; (C) oportunidades. Nada foi escrito em dossiê, lab, nota de pesquisa, `OP-981`, `OP-993`, `fontes-externas/`, `fontes-legadas/`, `README.md` nem `OBJETIVOS.md`. **Todas as notas estão condicionadas ao parecer do crítico sobre a dedução do §5 de `RES-T-298`**: se o crítico derrubar a uniformidade em `σ`, as notas A1 a A5 devem ser trocadas por "H1\* segue hipótese; Sander Teorema 3 lido, dedução não sustentada: `<motivo>`".

## A. Notas datadas prontas

### A1. Lab `p007-lei-parabolica-r3` — `research/labs/p007-lei-parabolica-r3/lab.md`

**Lugar exato.** Subseção nova logo **depois** do último item da subseção `### Atualização T-291 (2026-11-24): precedência local e externa da forma; …` (o item que começa por `- **Estado.** C_inf(1/2) inteira e a forma geral seguem **hipótese do Guilherme Farias Lima**…`) e **antes** de `## Técnicas descartadas`. Atualizar `atualizado_em`; entrada em `lab.log.md` com o motivo "T-298 lê Sander (Crelle 430, Teorema 3) e dá a H1\* uma dedução proposta a partir de teorema publicado; H1\* segue hipótese até o crítico".

**Texto.**

> ### Atualização T-298 (2026-11-24): Sander (Crelle 430, Teorema 3) cobre H1\* por dedução proposta; H1\* segue hipótese
>
> Nota datada, a ser aplicada pelo `revisor-integrador` como entregue em `RES-T-298`; o corpo acima não é reescrito. **Nenhum grau de certeza sobe a claim.**
>
> - **Fonte.** Sander, J. reine angew. Math. 430 (1992) 1–20, Teorema 3 (p. 14) `[LIDO — texto completo pp. 1–16 pela imagem das páginas; pp. 17–20 pelo texto extraído; sha256 d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6]`. Para `2 ≤ P ≤ x^(1/J)`: `D(σ; P, x) = σ_1⋯σ_J π(P) + O((P^(1 − cA(P,x)) + P^((J+2)/2 + ε) x^(−1/2)) (log x)^(4J))`, com `A(X,Y) = (log X / log Y)²` (definida na §2, p. 2, e não na §3) e `c > 0` **não explícito**. Sem hipótese de classe sobre `x`; o próprio autor a reafirma com `n` inteiro em Mathematika 39, Lema 1, p. 26.
> - **Dedução (do executor, `RES-T-298` §5, não revista).** Com `J = 1`, `P = ⌊√N⌋`, `x = ⌊θN⌋`, `A(P,x) → 1/4` e o erro é `O(N^(1/2 − δ))`, `δ > 0` não efetivo, portanto `o(π(P))`. A identidade `Σ_{p≤t} ψ(x/p) = −∫_0^1 E(σ; t) dσ` (`E = D − σπ`) e a soma de Abel com peso `ln p` dão `Σ_{p≤√N} ln p · ψ(x/p) = O(N^(1/2 − δ)) = o(√N)`, isto é, **H1\***. Depende de a cota ser **uniforme em `σ`**, o que o enunciado não diz e foi lido das eqs. (33)–(38).
> - **O que muda e o que não muda.** Se a dedução sobreviver ao crítico, o passo 1 deixa de depender da Proposição 4.1 de LWY (preprint v1); a cadeia `T-290`, `T-292` a `T-296` passa a ser rota independente com expoente explícito, não caminho único. O `δ` de Sander **não é efetivo**, e o termo explícito `x^(1/4)(ln x)^4` só cai abaixo de `π(P)` para `ln x > 86.41` (`tabelas/sander-discrepancia.tsv`): nas escalas do projeto a cota é vazia e a tabela numérica não a testa (`√π·KS` de 0.6712 a 1.3596; `S1/√N` de 8.796e-3 a -5.097e-5 em módulo, mesma tabela).
> - **`η(1/2)`.** Mathematika 39, Teorema 1 `[LIDO — pp. 1–4 pela imagem]`, `a = 2`, `d = 0`: `log s_2 = C_2 √n + o(√n)`, `C_2 = (√2/2 − 1) ζ(1/2)`; com `N = 2n`, `ln(maior quadrado) = √2·C_2·√N = η(1/2)√N` (`sander-conversao.js`: 0.6048986434, diferença -1.11e-16). Confere com C-091. **O `1/2` (parte livre de quadrados) não está em Sander**; Sárközy 1985 segue não lido.
> - **Estado.** H1\* continua **hipótese** (a barra de `AGENTS.md` §2.5 não é substituída por esta nota). A forma geral e `C_inf(1/2)` inteira seguem hipótese do Guilherme Farias Lima. Crédito externo: J. W. Sander (Teorema 3 e Lema 1) e A. Sárközy (1985, via Sander).

### A2. Nota da pesquisa — `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md`

**Lugar exato.** No **fim** do arquivo, depois do parágrafo `**Atualização T-291 (2026-11-24).**` (última linha em 2026-11-24). Não reescrever o corpo nem a seção `## Precedência`. **Não mexer em `OP-986`.** Entrada no `.log.md`.

**Texto.**

> **Atualização T-298 (2026-11-24).** Nota datada aplicada pelo `revisor-integrador`; o corpo e as notas anteriores não foram reescritos. Base: `RES-T-298`, parecer `<RC-T-298>`. **Nenhum grau de certeza muda.** A "pista de H1 aberta, não afirmada" da nota de `T-291` (Sander, J. reine angew. Math. 430, Teorema 3) foi **lida no corpo**: o teorema não impõe classe sobre `x`, define `A(P,x) = (log P / log x)²` na §2 (p. 2) e, com `J = 1`, `P = ⌊√N⌋`, `x = ⌊θN⌋`, o erro é `o(π(P))` (potência `N^(−c/8)`, `c` não explícito). Dele, por dedução do executor (`RES-T-298` §5: identidade de camadas em `σ` mais soma de Abel com peso `ln p`), sai `Σ_{p≤√N} ln p · ψ(x/p) = O(N^(1/2 − δ))`, ou seja **H1\* com `δ` não efetivo**. A dedução depende da uniformidade do `O(·)` em `σ`, que o enunciado não afirma e foi lida da prova (eqs. (33)–(38)); fontes citadas por Sander e não lidas: Karatsuba [8], Titchmarsh 4.2 e 4.8, Vaughan. A parcela `η(1/2)·√N` de `C_inf(1/2)` confere com Mathematika 39, Teorema 1 (`[LIDO — pp. 1–4]`); o `1/2` não está ali. **H1\* segue hipótese** até o parecer sobre a dedução; a forma segue hipótese do Guilherme Farias Lima. Se a dedução for aceita, `T-289` perde a razão de existir.

### A3. Dossiê `C-091` — `research/evidencias/brain/C-091/evidencia.md` (arquivo **CRLF**: inserir com `\r\n`)

**Lugar exato.** Depois do bloco `Atualização T-291 (2026-11-24)…` e dos seus itens, **antes** de `## Proveniência e reprodução`. Não tocar o enunciado, `estado_epistemico`, `rigor`, `originalidade` nem `legado_*`. Entrada no `.log.md`.

**Texto** (inserir com fim de linha CRLF).

> Atualização `T-298` (2026-11-24), base `RES-T-298`, parecer `<RC-T-298>`. Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor`, `originalidade` nem `legado_*`.
>
> - **Parcela `η(1/2)` conferida na fonte.** Sander, Mathematika 39 (1992), Teorema 1 `[LIDO — pp. 1–4 pela imagem]`, com `a = 2`, `d = 0`: `log s_2(n,0) = C_2 √n + O(√n/(log n)^ε)`, `C_2 = (√2/2 − 1) ζ(1/2)`; `N = 2n` e o maior quadrado `s²` dão `ln(maior quadrado) = η(1/2)√N` (`node research/tarefas/T-298/outbox/codigo/sander-conversao.js`). O `1/2` de `C = 1/2 + η(1/2)` **não** está em Sander (Teoremas 1 e 2 tratam só da maior potência `a`-ésima).
> - **H1\* e a "condição" de `T-290`.** Sander, Crelle 430 (1992), Teorema 3 `[LIDO — pp. 1–16]`, mais a dedução de `RES-T-298` §5 (do executor, **sem parecer ainda**), dá `Σ_{p≤√N} ln p · ψ(x/p) = O(N^(1/2 − δ))` para `x = ⌊θN⌋` com `θ` fixo. **A condição "condicional à Proposição 4.1 de LWY" fica sem promoção até o parecer**; se a dedução for aceita, passa a "H1\* por Sander, `δ` não efetivo; LWY como rota independente de expoente explícito".

### A4. `OP-981` — `research/oportunidades/OP-981-levar-pela-barra-a-forma-fechada-candidata-do-ruido-de-kumme.md`

**Lugar exato.** Seção nova `## Andamento 2026-11-24 — T-298: Sander (Crelle 430, Teorema 3) lido no corpo` **depois** de `## Andamento 2026-11-24 — T-291: precedência da constante` e **antes** de `## Decisão`.

**Texto.**

> `T-298` leu Sander, J. reine angew. Math. 430, Teorema 3 `[LIDO — pp. 1–16 pela imagem; sha256 d50c8b71…]` e Mathematika 39, Teorema 1 `[LIDO — pp. 1–4]`. O teorema não restringe `x`; `A(P,x) = (log P/log x)²`; com `J = 1`, `P = ⌊√N⌋`, `x = ⌊θN⌋` o erro é `o(π(P))`. A dedução de H1\* (`RES-T-298` §5) é do executor e **não foi revista**; depende da uniformidade em `σ`, lida da prova. Se aceita pelo crítico, o passo 1 deixa de ser condicional à Proposição 4.1 de LWY; `T-289` perde a razão de existir; LWY e a cadeia `T-292` a `T-296` ficam como rota independente. **Continua aberto:** parecer sobre o §5; Karatsuba [8] não lido; `δ` não efetivo. Nada promovido.

### A5. `OP-993` — `research/oportunidades/OP-993-ler-sander-1992-mathematika-39-teorema-1-j-reine-angew-math-.md`

**Lugar exato.** Seção nova `## Andamento 2026-11-24 — T-298` **antes** de `## Decisão`.

**Texto.**

> `T-298` (`RES-T-298`) executou o critério de morte à letra: nenhuma das duas cláusulas disparou (o Teorema 3 não exige classe sobre `x`; o erro é `o(π(P))` com `J = 1`, `P = ⌊√N⌋`). A soma parcial fecha por dedução do executor; **vira citação (H1\* por Sander) sujeita ao parecer do crítico** sobre a uniformidade em `σ`. Correção ao texto desta OP: `A(X,Y) = (log X / log Y)²` está na §2 (p. 2), não na §3. O Teorema 1 de Mathematika 39 confere com a parcela `η(1/2)` de C-091 (0.6048986434); o `1/2` não é de Sander. Cópias abertas obtidas em `repo.uni-hannover.de` (handles `123456789/3179` e `123456789/2684`); `core.ac.uk` devolveu desafio Cloudflare e não foi contornado.

## B. Propostas de tarefa

### tarefa: auditar a uniformidade em σ do Teorema 3 de Sander e o Lema 1 de Karatsuba
- decidido_por: critico-t298
- objetivo: decidir, lendo Crelle 430 eqs. (33)–(38) e Karatsuba [8] (Proc. Steklov 112, 1971), se o O(·) do Teorema 3 é uniforme em σ em (0,1]^J e em x ≥ P com constantes dependentes só de J e ε, e se γ pequeno absorve P^(5/6)Δ^(−4).
- morte: abandona se alguma eq. de (33)–(38) fizer R depender de A, B, ou se o Lema 1 exigir condição sobre x não satisfeita por x = ⌊θN⌋; vira citação se Sander ou o crítico confirmarem a uniformidade no texto.
- classe: pesquisa
- papel: agente-cientifico
- lab: research/labs/p007-lei-parabolica-r3
- porque: é a única hipótese de leitura em que a dedução de H1* se apoia (RES-T-298 §1 item 5 e §10 item 1).

### tarefa: aplicar o Lema 8 de Sander à faixa √n < m ≤ n^(2/3) do Apêndice A de Du–Lagarias
- decidido_por: critico-t298
- objetivo: dizer se Σ_{√n<m≤n^(2/3)} Λ(m) B_1({n/m}) é o(n^(1/2)) pelo Teorema 2 e Lema 8 de Sander com J = 1 e N = n^(2/3), e com que expoente.
- morte: abandona se a faixa exigir cota efetiva que o c não explícito de Sander não dá, ou se a série de Fourier de B_1 exigir H crescente além do que (★) de RES-T-298 §5 comporta.
- classe: pesquisa
- papel: agente-cientifico
- lab: research/labs/p007-lei-parabolica-r3
- porque: transferência estrutural declarada em RES-T-298 §11, hipótese e não prova; Du–Lagarias atribuíram a faixa a Ma–Wu, que não foi lido.

## C. Oportunidades

### oportunidade: T-289 (média quadrática) pode ter perdido a razão de existir
- decidido_por: critico-t298
- tipo: registro
- porque: se a dedução de RES-T-298 §5 passar pelo crítico, o pontual H1* está dado e a variância de S_1 deixa de ser a lacuna entre a Proposição B e H1; priorizar ou arquivar T-289 é decisão do planejador. Ganho: não gastar uma tarefa; perda ao não registrar: T-289 rodar sobre premissa superada.

### oportunidade: OP-993 cita a §3 para A(P,x)
- decidido_por: critico-t298
- tipo: registro
- porque: a definição está na §2, p. 2; a §3 é Vaughan. Erro pequeno, já propagado ao texto da tarefa T-298; RES-T-298 corrige.

## Decisão de critico-t298 em 2026-11-24

- **recusada** 1 (auditar a uniformidade em σ do Teorema 3 de Sander e o Lema 1 de Karatsuba): recusada por '--aceitar nenhuma'
- **recusada** 2 (aplicar o Lema 8 de Sander à faixa √n < m ≤ n^(2/3) do Apêndice A de Du–Lagarias): recusada por '--aceitar nenhuma'
- **recusada** 3 (T-289 (média quadrática) pode ter perdido a razão de existir): recusada por '--aceitar nenhuma'
- **recusada** 4 (OP-993 cita a §3 para A(P,x)): recusada por '--aceitar nenhuma'
