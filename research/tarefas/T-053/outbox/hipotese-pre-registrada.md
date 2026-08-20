---
id: T-053-hipotese
tipo_documento: operacao.hipotese
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-2
tarefa_id: T-053
papel: agente-cientifico
criado_em: 2026-08-20
---

# T-053 — hipotese pre-registrada

Escrita ANTES de rodar qualquer medicao desta tarefa. A familia de candidatos nao e minha:
esta pre-registrada em `bundle/instrucoes.md`, secao "A familia de candidatos".

- **Hipotese:** se a camada vertical de `c4(Gamma_e)` deixa residuo aritmetico numa resolucao
  mais fina que os estratos `(zeros, negs)`, entao alguma orbita `O` de subconjuntos dos 14
  fatores sob `G = S4 x C2` (ordem 48) tem soma de contribuicao `T_O(p) ≡ 0 mod (p-5)` nos
  quatro primos `p = 61, 73, 89, 97` **e** nao e identidade formal, porque a orbita separa
  quadruplas de `D4` que o invariante `(zeros, negs)` agrega.
- **Predicao:** ao aplicar o gate congelado de `S1-309` (`summarize_grouping`) com a
  contribuicao trocada de `e7+e8` por soma de orbita, espera-se >=1 orbita com residuo zero
  nos quatro primos que sobreviva ao teste anti-`R-13`.
- **Criterio de sucesso:** apoiada se >=1 candidato fecha nos quatro primos (com
  `primos_presentes = 4`), **e** nao e identidade formal em `Z[p]`, **e** o nulo de
  emparelhamento tem poder medido maior que zero e o candidato fecha com frequencia baixa
  sob ele.
- **Criterio de morte (verbatim de `tarefa.md`):** nenhuma orbita fechar nos quatro primos,
  ou toda orbita que fecha ter vetor de coeficientes identicamente zero — negativo limpo que
  encerra a linha vertical de `S1`.
- **Rigor pretendido:** R2 (computacional local, reprodutivel, controles pre-registrados
  medidos, incluindo a medicao do poder do nulo que `RC-T-050` achado 1 cobra).

## Duas predicoes estruturais, registradas antes de medir

Sao consequencias que derivo do codigo congelado, e as registro agora para que a conferencia
seja falseavel e nao retrospectiva:

1. **`zeros = 0` em todo `D4`, sempre.** Nenhum dos 14 fatores (`x_i`, `x_i - 1`, `x_i - x_j`)
   pode anular-se num dominio que exclui `0`, `1` e repeticoes. Predicao: o histograma de
   padroes de sinal vive inteiramente em `{-1,+1}^14`, logo tem no maximo `2^14 = 16384`
   padroes, e a coluna `zeros` do CSV congelado e constante zero.
2. **`W_S` e constante em cada orbita, nos sete primos usados.** `S4` permuta indices de
   `D4` (bijecao) e `swap_anchor` e a bijecao `x -> 1-x`, que nega cada fator; como os sete
   primos sao `≡ 1 mod 4`, vale `chi(-1) = +1` e a negacao nao muda o produto. Predicao:
   `T_O = |O| · W_S` para qualquer representante `S in O`. Se a medicao contrariar isso, e
   achado sobre o grupo pre-registrado — nao conserto silencioso.
