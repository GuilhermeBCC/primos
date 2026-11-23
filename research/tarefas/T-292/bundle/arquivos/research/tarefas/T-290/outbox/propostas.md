---
id: PROP-T-290
tipo_documento: investigacao.proposta_trabalho
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-23
atualizado_em: 2026-11-23
decidido_por: critico-t290
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila até ser confirmado.

Nenhum arquivo de lab, dossiê ou `fontes-legadas/` foi tocado. Blocos: (A) notas datadas prontas com lugar exato; (B) propostas de tarefa; (C) oportunidades. Os textos vêm de `RES-T-290` seções 1 a 5. Os lugares exatos foram lidos nas cópias congeladas do bundle (`research/tarefas/T-290/bundle/arquivos/…`); o integrador deve reconferir os números de linha no arquivo vivo.

## A. Notas datadas prontas

### A1. Lab `p007-lei-parabolica-r3` — `research/labs/p007-lei-parabolica-r3/lab.md`

**Lugar exato.** Ao fim da seção `## Resultado intermediário (T-288, OP-981, 2026-11-23)`, **depois** do parágrafo "A forma continua hipótese do Guilherme Farias Lima até H1 passar pela barra…" e **antes** de `## Técnicas descartadas`. Nova subseção `### Atualização T-290 (2026-11-23): H1 por citação`. Não alterar o critério de encerramento nem o texto de T-288. Atualizar `atualizado_em` e acrescentar entrada em `lab.log.md` com o motivo "T-290 cobre H1* por citação de Liu–Wu–Yang Prop. 4.1; forma deixa de ser condicional a H1 e passa a depender da citação".

**Texto.**

> Resultado de `T-290` (`RES-T-290`). A hipótese H1* de `T-288`, `Σ_{p≤√N} ln p · ψ(aN/p) = o(√N)` para `a ∈ {θ_j, 1}`, está **coberta por citação**: Proposição 4.1, eq. (4.3), de K. Liu, J. Wu e Z. Yang, *A variant of the prime number theorem* (arXiv 2105.10844 v1) — `Σ_{d∼D} Λ(d) ψ(x/(d+δ)) ≪ (x²D⁷)^(1/12) x^ε` para `x^(6/13) ≤ D ≤ x^(2/3)`, aqui com `δ = 0` — mais o limite trivial para `d ≤ 2x^(6/13)`. Resulta `Σ_{p≤√N} ln p ψ(aN/p) = O(N^(6/13+ε))`, e portanto `C(N) → (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1)` (Teorema D de `RES-T-290`), com erro do passo 1 `O(N^(−1/26+ε))`. Profundidade: [LIDO — §§3–5 de LWY, enunciado e prova; o termo tipo I vem de Ma–Wu eq. (5.16), **não lido**; preprint v1, sem verificação de versão publicada]. Numérico independente (`RES-T-290` §6): `rms R(x)` tem razão `0,929`–`1,086` ao modelo de somas independentes em `x` de `1e8` a `8e15`, expoente `−0,230`; nenhuma família de `x` aritmeticamente especial desvia. **O critério (a) deste lab passa a depender só da citação**; o parecer de `RC-T-290` decide se ele está cumprido. Precedência da constante: `T-291`.

### A2. Nota da pesquisa — `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md`

**Lugar exato.** Ao fim do arquivo, depois do bloco `**Atualização T-288 (2026-11-23).**` (seção `## Buracos`). Nota datada `Atualização T-290 (2026-11-23)`. Não reescrever o corpo. Entrada no `.log.md` da nota.

**Texto.**

> **Atualização T-290 (2026-11-23).** O buraco do passo 1 (H1 pontual) deixa de ser aberto: `RES-T-290` o fecha por citação (Liu–Wu–Yang, arXiv 2105.10844 v1, Proposição 4.1 com `δ = 0`), com expoente `6/13`. O que fica aberto é a verificação independente dessa citação (termo tipo I de Ma–Wu eq. (5.16), não lido) e a precedência da constante (`T-291`).

### A3. Resultado `RES-T-288` — ponteiro

**Lugar exato.** Nenhuma edição em `RES-T-288` (entrega concluída, imutável). Apenas citar `RES-T-290` na nota A1.

### A4. Dossiê `C-091` — `research/evidencias/brain/C-091/evidencia.md`

**Lugar exato.** Na seção `## Nota datada 2026-11-23 — fonte analítica da constante (T-288)`, **acrescentar** um segundo marcador no fim, sem tocar enunciado, `estado_epistemico`, `rigor`, `originalidade`, `legado_*`. Entrada em `evidencia.log.md`.

**Texto.**

> `T-290`: o item "a parcela `i = 1` depende de H1, aberta" fica atualizado: H1* foi coberta por citação (`RES-T-290`, Liu–Wu–Yang arXiv 2105.10844 v1, Prop. 4.1). A constante `1,1048986` de `θ = 1/2` passa a ter fonte analítica **condicionada a essa citação** e ao Teorema A de `RES-T-288`. Este dossiê continua sem promoção a claim; o rigor segue o que o dossiê declara.

## B. Propostas de tarefa

### tarefa: verificação independente da Proposição 4.1 de Liu–Wu–Yang e do termo tipo I de Ma–Wu (5.16)
- decidido_por: critico-t290
- objetivo: ler no corpo Ma–Wu (Period. Math. Hung. 83, 2021, eq. (5.16)) e refazer a prova de `Σ_{d∼D} Λ(d) ψ(x/d) ≪ (x²D⁷)^(1/12) x^ε` em `x^(6/13) ≤ D ≤ x^(1/2)`, incluindo termos tipo I e II, sem tomar a Proposição 3.1 de LWY como caixa-preta; conferir se existe versão publicada ou corrigida de LWY.
- morte: abandona se, depois de uma tentativa de reprodução do termo tipo I a partir do par `(1/2,1/2)` e da identidade de Vaughan, o expoente `(x³D²)^(1/9)` não se confirmar, ou se o texto de Ma–Wu não puder ser obtido (então é vão de literatura, registrar).
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-P007-LEI-PARABOLICA-R3
- porque: `RES-T-290` fecha H1* por citação de preprint v1 com um termo não lido; a barra pede que a prova mais frágil seja refeita por quem não a citou.

### tarefa: melhorar o expoente `6/13` do corte trivial em `H1*` (opcional)
- decidido_por: critico-t290
- objetivo: com os pares livres `(κ,λ)`, `(κ',λ')` de (4.2), estender a cota não trivial a `D < x^(6/13)` e obter um expoente final menor que `6/13`; verificar numericamente contra `rms R(x)`.
- morte: abandona se o ótimo dos pares clássicos em `D ∈ [x^(1/3), x^(6/13)]` não ficar abaixo de `x^(6/13)`.
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-P007-LEI-PARABOLICA-R3
- porque: informa a taxa de convergência de `C(N)`; não é necessário para a forma fechada.

## C. Oportunidades

### oportunidade: `T-289` (média quadrática de H1) perde a função de fechar a forma fechada
- decidido_por: (a decidir pelo revisor)
- tipo: registro
- porque: lendo `RES-T-290` §4, o Teorema D fecha o passo 1 por citação; `T-289` continua tendo mérito como prova independente da citação, mas não é mais necessária para a forma. Decisão (reprioridade ou cancelamento) é do diretor, não minha.

### oportunidade: anomalia pequena de `4,11σ` em `h1star-adversarial.js`, K = 10, X = 1e10
- decidido_por: (a decidir pelo revisor)
- tipo: pesquisa
- porque: `RES-T-290` §6.3: `max|R(cL)|` com 60 valores consecutivos de `c` ficou a `4,11σ` do modelo iid; o diagnóstico com 1500 valores espalhados não mostra viés. Origem do pico (correlação entre `c` consecutivos) não identificada.

## Decisão de critico-t290 em 2026-11-23

- **criada** `T-292` — verificação independente da Proposição 4.1 de Liu–Wu–Yang e do termo tipo I de Ma–Wu (5.16)
- **recusada** 2 (melhorar o expoente `6/13` do corte trivial em `H1*` (opcional)): nao selecionada pelo revisor
