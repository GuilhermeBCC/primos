---
id: OP-985
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-292
criado_em: 2026-11-23
atualizado_em: 2026-11-27
---

# OP-985 — Vao de literatura: corpos de Ma-Wu (Period. Math. Hung. 83, 2021) e de LWY publicado (Indag. Math. 33, 2022) nao obtidos; so o dono, por acesso institucional, os abre

## Oportunidade

Se alguém com acesso institucional abrir Ma–Wu (Period. Math. Hung. 83 (2021) 39–48, eq. (5.16)) e o enunciado publicado da Prop. 4.1 de Liu–Wu–Yang (Indag. Math. 33 (2022) 388–396), a derivação do termo tipo I de `RES-T-292` §4.2 e o enunciado v1 podem ser comparados com a fonte que LWY cita.

## Por que vale

A prova própria de `RES-T-292` coincide com (4.10) de LWY, mas nunca foi comparada com (5.16) nem com a versão publicada. Sem isso a nota fica com "versão publicada não lida" para sempre. Custo de registrar: nulo; perder o vão é perder o único ponto onde a derivação seria confrontada com a fonte primária.

## Custo estimado

Minutos de quem tem acesso (biblioteca ou instituição); para o agente, inacessível: HTTP 403 e paywall, e a tentativa por rota de contorno foi negada pelo sistema e não deve ser repetida.

## Critério de morte

Abandona se, com os dois PDFs abertos, o enunciado publicado da 4.1 for igual ao v1 na faixa D ≤ √x e (5.16) bater com `RES-T-292` §4.2 (então o vão fecha sem tarefa); muda de rumo se divergir.

## Busca de duplicata

`grep -rlE "Ma[–-]Wu|35/71|Periodica Mathematica|Period. Math" research/oportunidades` (GNU grep 3.0, 1968 arquivos .md; controle positivo: `grep -rlE "OP-981"` devolveu 5): zero. `OP-974` e `OP-981` citam a nota, não o vão. Registro `OP-985` é de `RES-T-292` §3 e `RC-T-292`.

## Andamento 2026-11-23 — arXiv 2205.08773 (indicado pelo dono) [relato: link do dono em chat]

[LIDO — §§2–3 e referências, texto extraído por `pdftotext -layout`; PDF v2, sha256 `aa7d5ab1…7ea9ff8`]
**Não é** Ma–Wu, Period. Math. Hung. 83 (2021) 39–48. É Jing Ma e Ronghui Wu, *On a sum involving
general arithmetic functions and the integral part function* (v1 2022-05-18, v2 2023-03-01), que cita o
Ma–Wu procurado como referência [11]. Serve como apoio, e não fecha a OP:

- Proposição 3.1, eq. (3.3)/(3.4): cota de tipo I para Σ_{D<mn≤2D} g(m)/m · ψ(x/(mn+δ)), com prova
  curta e aberta (Vaaler e par de expoentes). É uma fonte aberta para o termo de tipo I que a T-292 refez
  e que a T-293 precisa conferir.
- Lema 2.2: diz ser "direct corollary of [6, Proposition 3.1]", e [6] é o LWY **publicado** (Indag.
  Math. 33 (2022) 388–396). Isso mostra que a forma bilinear de tipo II sobreviveu à publicação, segundo
  os autores. A Prop. 4.1 publicada continua não lida.

Busca do Ma–Wu no arXiv: API `export.arxiv.org`, cinco consultas (título com "Mangoldt", autor com
"Mangoldt", `all:Mangoldt AND "integral part"`). Controle positivo: `id_list=2105.10844` devolveu o LWY.
Nenhuma entrada é o Ma–Wu 2021. Ressalva: as consultas por autor nunca deram um acerto positivo, então
isso **não** prova que o artigo não está no arXiv.

## Andamento 2026-11-23 — arXiv 2505.01645 (indicado pelo dono) [relato: link do dono em chat]

[LIDO — HTML v1 do arXiv, §§1–3 e referências, por subagente de leitura; referências conferidas por `pdftotext -layout` no PDF, sha256 `a4b6cb69bca4e109…`]
**Não é** Ma–Wu. É Liuying Wu, *Note on a sum involving the divisor function* (v1 2025-05-03). Trata
Σ d([x/n^c]) e não tem cota para Σ Λ(d)ψ(x/d). Serve só como mapa: cita Ma–Wu [8] (35/71, primeira
quebra da barreira 1/2 para S_Λ) e Liu–Wu–Yang [7] (9/19), e ainda **W. Zhang, On a variant of the
prime number theorem, J. Number Theory 257 (2024) 163–185** (92/195). O Zhang é uma terceira fonte
provável para a cota de Λ·ψ e ainda não foi procurado.

## Andamento 2026-11-23 — Zhang 2024 (arXiv 2303.12347) e LWY arXiv 2109.01382

Achados a partir da referência [12] de arXiv 2505.01645. Lidos por subagente de leitura no HTML do arXiv;
o arquiteto não reabriu o texto.

- **W. Zhang, *On a variant of the prime number theorem*, arXiv 2303.12347 (v1 a v4), journal ref
  "J. Number Theory 257 (2024)".** [LIDO — HTML v1 inteiro; HTML v4 até o caractere 39958 de 60607, sem a
  bibliografia da v4]. O Lema 2.6 enuncia a mesma cota da Prop. 4.1 de LWY,
  Σ_{d∼D} Λ(d)ψ(x/(d+δ)) ≪ (x²D⁷)^(1/12) x^ε para x^(6/13) ≤ D ≤ x^(2/3) e δ ∉ −ℕ fixo, **citada,
  não provada**: "can be seen by (4.3) of Proposition 4.1 in [12]". Na §3 ela é usada em D ≤ x^(1/2+ϖ),
  faixa que contém a nossa. Valor: um artigo com revisão por pares, publicado, usa a cota na nossa faixa.
  Isso é evidência secundária e não substitui a verificação da prova.
- **Defeito de citação em Zhang v1:** o [12] da v1 é LWY arXiv 2109.01382, que **não tem** Prop. 4.1
  (lido inteiro, abaixo). A fonte real é a de 2105.10844. Na v4 o número mudou para [14], e a bibliografia
  da v4 não foi lida.
- **K. Liu, J. Wu, Z.-S. Yang, *On some sums involving the integral part function*, arXiv 2109.01382 v1.**
  [LIDO — HTML inteiro]. Não tem Prop. 4.1 nem eq. (5.16). A Prop. 3.1 trata outra soma,
  Σ_{D<dℓ≤2D} Λ(d)ψ(x/(dℓ+δ)). Serve como **método aberto**: o tipo I é provado no próprio artigo,
  pela identidade de Vaughan com pares de expoentes (1/6,4/6) e (1/2,1/2), sem delegar a Ma–Wu. É um
  modelo para a T-293 fechar o tipo I por conta própria.

Estado do vão: o corpo de Ma–Wu (5.16) segue não lido. A cota de que o lab precisa tem agora três
apoios: LWY v1, com o enunciado lido; Zhang JNT 2024, com o uso lido; e a prova própria excedente da
T-292, conferida pelo crítico. Falta só fechar o tipo I por fonte lida ou por prova escrita completa (T-293).

## Andamento 2026-11-23 — T-293: Vaaler e Fouvry–Iwaniec também não abrem

[relato: `RES-T-293` §4 e `propostas.md` C1 (executor `cientista-t293`); o 403 foi reproduzido pelo `integrador-t293` (`curl -s -o /dev/null -w "%{http_code}" -m 20` na URL de `ams.org` do artigo de Vaaler, Bull. AMS 12 (1985): `403`; controle positivo, o mesmo comando em `arxiv.org/abs/2105.10844`: `200`)]

- `T-293` tentou abrir Vaaler (Bull. AMS 1985) em `ams.org`: HTTP 403 a `curl` e ao `WebFetch`. Nenhuma rota de contorno foi tentada.
- A busca de Fouvry–Iwaniec (J. Number Theory 33 (1989) 311–333, Lema 1), pelo título completo, autores, ano e páginas, devolveu só referências, o registro MaRDI `Q1262889` e o zbMATH `Zbl 0687.10028`, sem texto.
- Graham–Kolesnik (livro, Teoremas A.6 e 2.2) não foi obtido.
- O vão é o mesmo (acesso institucional) e agora cobre **três** fontes além de Ma–Wu e do LWY publicado: o original de Vaaler, o de Fouvry–Iwaniec e o livro de Graham–Kolesnik, isto é, a leitura "no original" dos três lemas de `RES-T-292` §4.6. `T-293` fechou Perron e substituiu Fouvry–Iwaniec por prova própria (`α = β = 1`), mas a leitura de Vaaler e de van der Corput no original continua pendente aqui (`RC-T-293`, achado 1). A proposta B1 do executor (tarefa de leitura por quem tem acesso) foi recusada como tarefa pelo crítico e absorvida por esta oportunidade.

## Andamento 2026-11-23 — T-294: Vaaler e Graham–Kolesnik lidos no original

[relato: `RES-T-294` §§3–6 (executor `cientista-t294`), parecer `RC-T-294` (`critico-t294`); fontes fornecidas pelo dono em chat em 2026-11-23, `sha256` conferido contra os sidecars `.meta.md`: `vaaler-1985-bull-ams.pdf` `e606ccef…cd4c1a`; `graham-kolesnik-1991-p6.png` a `p9.png`]

- **Vaaler, Bull. AMS 12 (1985), Teorema 18** `[LIDO — p. 192 e 206–212, incluindo a p. 209 lida pelo crítico; as demais págs. não]`: confere com a forma de `RES-T-292`/`RES-T-293`. O vão de leitura de Vaaler **fecha**.
- **Graham–Kolesnik (1991), págs. 6–9** `[LIDO — págs. 6 a 9]`: Teoremas 2.1 e 2.2 com prova; posição de `α` e hipótese "extremos inteiros" lidas no original. O vão de leitura de van der Corput **fecha** para o Teorema 2.2. A constante `C = 10` é derivação do executor, conferida pelo crítico, e não do livro.
- **Continua aberto neste vão:** Graham–Kolesnik Teorema A.6 (apêndice; não fornecido, não lido); capítulo 1 do livro (convenção de `≪`); Ma–Wu (5.16); LWY publicado. Fouvry–Iwaniec: **substituído** pelo Lema C (`T-293`), não lido.
- O vão "acesso institucional" que `T-293` registrou ficou **resolvido para Vaaler e para as págs. 6–9 do livro** pela entrega do dono, que não passou por `ams.org`.

## Decisão

**Aceita pelo planejador em 2026-11-27.** Não pronta para encerrar: o vão segue aberto.

- **Critério:** pergunta 3 (artefato existe ou é produzível?) e a barra de oportunidade registrada: o vão é real e ainda vale **por outro motivo** que o original: a rota LWY é a única candidata a método independente de Sander/Karatsuba, e o `C-113` declara (linhas 82 e 97) que ela segue condicional a preprint v1 com Ma–Wu e LWY publicado não lidos. Fechar o vão é pré-condição para essa rota subir de "não conta" para "método alternativo".
- **Escopo remanescente:** Ma–Wu (Period. Math. Hung. 83, eq. (5.16)), LWY publicado (Indag. Math. 33), Graham–Kolesnik A.6 e Vaughan 1980. Vaaler e G–K págs. 6–9 já estão fechados (`T-294`, `RC-T-294`).
- **Fato e comando:** `grep -n -E "Ma–Wu|OP-985" research/evidencias/brain/C-113/evidencia.md` acha as linhas 97 (e `OP-985` citada) com os itens abertos; li o Andamento de `T-294` desta OP que lista o que continua aberto.
- **Dependência:** quem tem acesso institucional (o dono) abre os PDFs; sem isso a execução do agente é impossível (HTTP 403, tentativa por contorno negada).
