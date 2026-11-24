---
id: PROP-T-288
tipo_documento: investigacao.proposta_trabalho
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-23
atualizado_em: 2026-11-23
decidido_por: critico-t288
decididas: 6
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila até ser
> confirmado: propor é barato de propósito; admitir é de outro ator.

Três blocos: (A) notas datadas prontas para o `revisor-integrador` aplicar, com lugar exato (texto vem de `RES-T-288`, seções 3 a 7); (B) propostas de tarefa; (C) oportunidades. Nenhum arquivo de dossiê, lab ou `fontes-legadas/` foi tocado por esta tarefa. O padrão de nota é o de `T-233` e `T-287`: bloco visível, marcado como nota datada, entre `## Limitações` e `## Proveniência e reprodução` quando o alvo é dossiê; sem tocar enunciado, `estado_epistemico`, `rigor` nem `legado_*`.

## A. Notas datadas prontas

### A1. Lab `p007-lei-parabolica-r3` — `research/labs/p007-lei-parabolica-r3/lab.md`

**Lugar exato.** Nova seção `## Resultado intermediário (T-288, OP-981, 2026-11-23)` inserida **entre** `## Critério de encerramento` e `## Técnicas descartadas`. Não alterar o critério (a). Atualizar `atualizado_em` e acrescentar entrada em `lab.log.md` com o motivo "T-288 entrega a prova do passo 2 e a média do passo 1; forma continua condicional a H1".

**Texto.**

> ## Resultado intermediário (T-288, OP-981, 2026-11-23)
>
> `T-288` levou pela barra a hipótese de `OP-981` (nota `forma-fechada-ruido-2026-11-23.md`). Estado em `RES-T-288`: o critério (a) **não está cumprido**, porque a forma é **condicional** a uma hipótese explícita H1.
>
> - **Provado** (Teorema A de `RES-T-288`, seção 3): para todo `i ≥ 2` fixo, `Σ_{p≤N^(1/i)} ln p · g(N/p^i) = c_i N^(1/i) + o(N^(1/i))`, com `c_i = −ζ(1/i)(Σ_j θ_j^(1/i) − 1)`; só usa o teorema dos números primos e a fórmula de Mellin de ζ. Em `i = 2` é o termo `−ζ(1/2)(Σ√θ_j − 1)`. A soma das parcelas `i ≥ 3` é `O(N^(1/3) ln N)`.
> - **Provado** (Proposição B, seção 4.2): a média sobre `n` da parcela `i = 1`, `(1/X) Σ_{X≤n<2X} S_1(mn)/√(mn)`, tende a `(k−1)/2`.
> - **Hipótese H1** (aberta): `S_1(N)/√N → (k−1)/2` para cada `N`. Suficiente: `Σ_{p≤√N} ln p · ψ(aN/p) = o(√N)` para `a ∈ {θ_j, 1}` (soma exponencial sobre primos em `p ≤ √N`; a literatura lida cobre `p > √N`, não este lado).
> - **Numérico** (código independente, `RES-T-288` seção 6): 18 casos, `N` de `1e8` a `7,9e15`; com a previsão corrigida (limite mais parcelas `i ≥ 3`), `|C/pred − 1| ≤ 0,29 %` em `N ≥ 1e13` e `≤ 0,05 %` em `N ≈ 7,9e15`. Isso apoia a forma; não prova H1.
> - **Precedência:** a constante não foi achada publicada, em oito consultas de buscador e um corpo lido parcialmente. **Não** é negativo (`RES-T-288` seção 5).
>
> A forma continua hipótese do Guilherme Farias Lima até H1 passar pela barra.

### A2. Nota da pesquisa — `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md`

**Lugar exato.** Ao fim da seção `## Buracos`, nota datada `Atualização T-288 (2026-11-23)`. Não reescrever o corpo (registro datado se clarifica por nota, AGENTS §2.4). Entrada no `.log.md` da nota.

**Texto.**

> **Atualização T-288 (2026-11-23).** (1) O passo 2 deixa de ser "esboço": está provado, com constantes, no Teorema A de `RES-T-288`. (2) O passo 1 ganha a média sobre `n` (Proposição B); o pontual continua H1. (3) A tabela de erros desta nota usa `⌊N/q⌋` em ponto flutuante; a reconferência de `T-288` usa correção de inteiro exata e o resultado coincide dentro do ruído descrito. (4) O parágrafo "Precedência" fica como está (rasa); a leitura mais funda de `T-288` está em `RES-T-288` seção 5 e também não estabelece ausência.

*Observação ao integrador:* o item (3) afirma coincidência "dentro do ruído descrito" por **leitura** das duas saídas; não comparei linha a linha no código. Se quiser manter só o que foi medido, reduza o item (3) a "`T-288` refez a medição com código próprio (`RES-T-288` seção 6)".

### A3. Dossiê `C-091` — `research/evidencias/brain/C-091/evidencia.md`

**Lugar exato.** Seção nova `## Nota datada 2026-11-23 — fonte analítica da constante (T-288)` entre `## Limitações` e `## Proveniência e reprodução`; atualizar `atualizado_em` para 2026-11-23; entrada em `evidencia.log.md`. Não tocar enunciado, `estado_epistemico`, `rigor`, `originalidade`, `legado_*`.

**Texto.**

> `T-288`, origem `OP-981`. Não toca o enunciado de C-091 nem seu estado: registra só de onde pode vir a constante e o que está e não está provado.
>
> - A forma `C_inf(θ) = (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1)`, em `k = 2`, `θ = 1/2`, dá `1/2 − ζ(1/2)(√2 − 1) = 1/2 + (1 − √2) ζ(1/2) = 1/2 + η(1/2)`, que é a primeira igualdade do enunciado deste dossiê. Observação: a segunda igualdade do enunciado, lida literalmente (`= (1−√2)ζ(1/2)`), omite o `1/2`: `(1−√2)ζ(1/2) = 0,60490`, o `c_2` da tabela A, e não `1,1048986`. Ver a oportunidade de defeito abaixo.
> - A parcela `i = 2` do ruído (`p² ≤ N`) está **provada** (Teorema A de `RES-T-288`); a parcela `i = 1` depende da hipótese H1 (equidistribuição de `N/p` módulo `m` sobre primos `p ≤ √N`), **aberta**. Logo a "fonte analítica" da constante `1,1048986` é **condicional a H1**; este dossiê continua sem prova completa da constante.
> - Numérico independente em `N` até `7,9e15`: `C(N) = 1,10585` (N = 7943282347242822) contra `1,10490` (limite) e `1,10625` (limite mais parcelas `i ≥ 3`); o erro da previsão corrigida é `−0,04 %` nessa escala (`RES-T-288` seção 6.1). Isso melhora a confirmação numérica de `~4 %` registrada acima, que vinha de `n ≤ 3M`.

*Observação ao integrador:* a última linha cita `~4 %` do próprio dossiê (lab legado), e o `−0,04 %` é o `rel` de `binom 1/2` em `N = 7,9e15` (tabela A de `tabelas/ruido-kummer-componentes.saida.txt`). Conferir antes de aplicar.

### A4. Lab `generalizacao-ruido-central` — `research/labs/generalizacao-ruido-central/lab.md`

**Lugar exato.** Nota datada logo depois do parágrafo do `## Critério de encerramento` (o que termina em "não há trabalho…"), título `Nota datada 2026-11-23 (T-288): a soma telescópica não é C_k`. Entrada em `lab.log.md`. Não alterar o desfecho `absorvida` sem decisão do revisor.

**Texto.**

> A fórmula `C_k = Σ_{j=2..k} C(1/j) √(j/k)` deste critério **não vale**. Comando: `node research/tarefas/T-288/outbox/codigo/telescopagem.js research/tarefas/T-288/outbox/tabelas/ruido-kummer-componentes.saida.txt`. Em `N ≈ 7,9e15`, com `C(θ)` pela forma candidata: `k = 3`, forma `2,06905`, soma telescópica `1,97730` (`−4,43 %`), medido `2,07148`; `k = 4`: `−7,21 %`, medido `2,96383`; `k = 6`: `−10,68 %`, medido `4,62132`; `k = 7`: `−11,88 %`, medido `5,40697`. A identidade `M_k(n) = ∏ binom((i+1)n, n)` é exata, mas cada `binom(jn, n)` soma o ruído só até `p ≤ √(jn)`, enquanto o multinomial usa `p ≤ √(kn)`. A forma candidata dá `C_k = (k−1)/2 − ζ(1/2)(√k − 1)` direto e concorda com a medida a `≤ 0,12 %` em `N ≈ 7,9e15` (condicional a H1; `RES-T-288`). Os valores empíricos `N = 10.000` do lab (`C_3 ≈ 2,19` etc.) ficam acima da previsão, como em todas as escalas pequenas medidas por `T-288`.

*Observação ao integrador:* "ficam acima da previsão, como em todas as escalas pequenas" é **leitura** (a tabela A mostra `rel` negativo em `N ≈ 1e8`, ou seja, `C` **abaixo** de `pred` nessas escalas contra `lim` acima). Se aplicar, trocar por "ficam acima do limite `C_k`, como o `relLim` positivo da tabela A" e conferir. A causa do defeito (primos em `(√(jn), √(kn)]`) também é leitura, não medida em separado.

## B. Propostas de tarefa

### tarefa: H1 em média quadrática (quase todo N), passo 1 de OP-981
- decidido_por: critico-t288
- objetivo: provar `(1/X) Σ_{X≤n<2X} |S_1(mn)/√(mn) − (k−1)/2|² → 0` para pesos inteiros fixos, e medir a variância empírica contra `X`.
- morte: abandona se, após duas tentativas de prova por pares `(p, q)` com `n` em janela `X < pq`, o termo cruzado `Σ_{p≠q} ln p ln q · Cov(G({n/p}), G({n/q}))` não for limitado por `o(X)`, e se a variância empírica em `X` de `1e8` a `1e14` não decrescer em escala log-log.
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-P007-LEI-PARABOLICA-R3
- porque: a Proposição B de `RES-T-288` fecha só o primeiro momento; a variância é o passo mais barato entre B e H1.

### tarefa: H1 pontual por soma exponencial sobre primos em p ≤ √N
- decidido_por: critico-t288
- objetivo: decidir se `Σ_{p≤y} ln p · e(h x/p) = o(y)`, `x ≍ y²`, segue de Granville–Ramaré (Teorema 9') ou Ma–Wu (Proposição 3.1) lidos no corpo, ou de Vaughan com somas bilineares.
- morte: abandona se os dois artigos, lidos no corpo, só cobrem `p > √N` e a estimativa bilinear por Weyl–van der Corput não tiver economia de potência no caso crítico `M ≈ N' ≈ √y`, depois de uma tentativa com expoentes de pares.
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-P007-LEI-PARABOLICA-R3
- porque: é o que faltou em `RES-T-288` seção 4.3; os dois artigos não foram abertos no corpo.

### tarefa: precedência local e externa da forma `C_inf(θ)`
- decidido_por: critico-t288
- objetivo: rodar o Portão de Precedência (`portao-precedencia.js buscar`) sobre o repositório com termos `C_inf`, `ζ(1/2)`, `ruído de Kummer`, `v_p` e `√θ`, e ler no corpo Du–Lagarias–Yangjit (arXiv 2112.14422) e Ma–Wu.
- morte: encerra com o zero registrado (consultas, raízes, controles) se nenhuma fonte tiver a constante; muda de rumo para citação se alguma tiver.
- classe: pesquisa
- papel: agente-cientifico
- porque: `RES-T-288` não rodou o Portão local (falha da minha etapa 0) e leu o corpo de uma só fonte.

## C. Oportunidades

### oportunidade: enunciado de C-091 escreve (1−√2)ζ(1/2) = 1,1048986, mas esse produto vale 0,60490
- decidido_por: critico-t288
- tipo: defeito
- classe: nao-classificada
- porque: o texto do dossiê (leitura de `research/evidencias/brain/C-091/evidencia.md`, linha `> Evidência`/`C = ½+η(½) = (1−√2)ζ(½) = 1.1048986`) encadeia três igualdades; a segunda perde o `½`. O valor numérico `1,1048986` está certo (`½ + η(½)`); só a expressão intermediária está errada. Conferência: `c_2` de `binom 1/2` na tabela A é `0,60490`. Registro histórico não se reescreve; cabe nota datada.

### oportunidade: soma telescópica do lab generalizacao-ruido-central erra C_k em 4 % a 12 %
- decidido_por: critico-t288
- tipo: defeito
- classe: conclusao-alem-da-amostra
- porque: o critério de encerramento do lab afirma `C_k = Σ C(1/j)√(j/k)`; `telescopagem.js` dá `−4,43 %` (k = 3) a `−11,88 %` (k = 7) contra a medida. Sem correção, o lab "absorvida" repousa numa fórmula refutável por um comando de um segundo.

### oportunidade: tabelas de saída sem id sob outbox não entram no bundle de montagem
- decidido_por: critico-t288
- tipo: registro
- porque: `T-288`, como `T-287`, teve de declarar `forma-fechada-ruido*.saida.txt` por sha256 em `Exclusões`, e o executor regenerou os números. Se isso é regra desejada, vale registro; se não, o `sidecar` poderia ser congelável.

## Decisão de critico-t288 em 2026-11-23

- **criada** `T-289` — H1 em média quadrática (quase todo N), passo 1 de OP-981
- **criada** `T-290` — H1 pontual por soma exponencial sobre primos em p ≤ √N
- **criada** `T-291` — precedência local e externa da forma `C_inf(θ)`
- **encaminhada** 4 (enunciado de C-091 escreve (1−√2)ζ(1/2) = 1,1048986, mas esse produto vale 0,60490): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 5 (soma telescópica do lab generalizacao-ruido-central erra C_k em 4 % a 12 %): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
- **recusada** 6 (tabelas de saída sem id sob outbox não entram no bundle de montagem): nao selecionada pelo revisor
