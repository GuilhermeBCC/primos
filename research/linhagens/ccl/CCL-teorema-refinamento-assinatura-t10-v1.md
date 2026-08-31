---
id: CCL-teorema-refinamento-assinatura-t10-v1
tipo_documento: formal.prova
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_refinamento_assinatura_t10_v1.md`
> - **digest da origem:** `86331a139efdbbf3…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `afirmacao_condicional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: c29_gaps_mask8_curva.py

---
# T10 -- Teorema de Refinamento da Assinatura Parcial

## Autor

Guilherme Farias Lima

## Status

Teorema formal para a desigualdade de informacao; resultado experimental para a magnitude do ganho.

## Nivel de Rigor

R3 para a desigualdade formal.

R2 para a interpretacao experimental em gaps primoriais.

---

## 1. Resumo

Este documento formaliza a relacao entre:

```text
mask8      = assinatura binaria dos 8 spokes mortos no odometro
dead_count = popcount(mask8)
```

Como `dead_count` e uma funcao deterministica de `mask8`, a assinatura `mask8` e um refinamento de `dead_count`.

Consequentemente, para qualquer alvo aleatorio `Y`, vale:

```text
I(Y; mask8) >= I(Y; dead_count)
```

e, condicionando ou incluindo o spoke:

```text
I(Y; spoke, mask8) >= I(Y; spoke, dead_count)
```

No contexto de C29, `Y` e o gap primo seguinte.

---

## 2. Definicoes

Considere um espaco amostral finito de inteiros coprimos a `W=30`.

Para cada odometro `t`, defina:

```text
M(t) = mask8(t)
```

onde `M(t)` e uma mascara binaria de 8 bits indicando quais spokes estao mortos por algum hiperplano ativo ate `Q`.

Defina tambem:

```text
D(t) = popcount(M(t))
```

Logo:

```text
D = f(M)
```

para a funcao deterministica `f = popcount`.

Seja:

```text
S = spoke do primo atual
G = gap ate o proximo primo
```

---

## 3. Teorema

### Teorema T10 -- Refinamento da Assinatura Parcial

Se `D = f(M)` para uma funcao deterministica `f`, entao para qualquer alvo discreto `Y`:

```text
I(Y; M) >= I(Y; D)
```

Mais geralmente, para qualquer variavel auxiliar `S`:

```text
I(Y; S, M) >= I(Y; S, D)
```

Aplicado aos gaps:

```text
I(G; mask8) >= I(G; dead_count)
I(G; spoke, mask8) >= I(G; spoke, dead_count)
```

---

## 4. Demonstracao

Como `D = f(M)`, conhecer `M` determina `D`.

Assim, a particao induzida por `M` refina a particao induzida por `D`. Condicionar em uma variavel mais informativa nao aumenta a entropia condicional:

```text
H(Y | M) <= H(Y | D)
```

Pela definicao de informacao mutua:

```text
I(Y; M) = H(Y) - H(Y | M)
I(Y; D) = H(Y) - H(Y | D)
```

Como `H(Y | M) <= H(Y | D)`, segue:

```text
I(Y; M) >= I(Y; D)
```

Para a versao com variavel auxiliar `S`, considere as variaveis compostas:

```text
A = (S, M)
B = (S, D)
```

Como `D = f(M)`, tambem temos:

```text
B = g(A)
```

para `g(S, M) = (S, f(M))`.

Pelo mesmo argumento:

```text
H(Y | S, M) <= H(Y | S, D)
```

portanto:

```text
I(Y; S, M) >= I(Y; S, D)
```

Isso conclui a demonstracao.

---

## 5. Validacao Computacional

Arquivo:

```text
codigos/c29_gaps_mask8_curva.py
```

Comando:

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c29_gaps_mask8_curva.py
```

Resultado:

```text
C29_GAPS_MASK8_CURVA_OK
```

Escalas:

```text
N = 10M, 50M, 100M
alpha = 0.03, 0.07, 0.14, 0.28, 0.50, 0.70
```

Ground truth:

| N | pi(N) | Status |
|---:|---:|---|
| 10.000.000 | 664.579 | passou |
| 50.000.000 | 3.001.134 | passou |
| 100.000.000 | 5.761.455 | passou |

Resultado experimental:

```text
spoke_mask8 >= spoke_dead_count em 18 de 18 cortes.
mask8 >= dead_count em 18 de 18 cortes.
```

Ganho medio:

| Numerador | Denominador | ganho medio | min | max |
|---|---|---:|---:|---:|
| `spoke_mask8` | `spoke_dead_count` | 1.9367x | 1.7506x | 2.0928x |
| `mask8` | `dead_count` | 7.3736x | 6.1897x | 9.3531x |

---

## 6. Red Team

**Contraexemplo simples:** a desigualdade formal nao tem contraexemplo se `D=f(M)` e as entropias forem bem definidas. O que pode falhar e a interpretacao de que o ganho e util operacionalmente.

**Risco de artefato:** baixo para a desigualdade. Medio para a magnitude experimental, pois variaveis com mais estados tendem a aumentar MI.

**Risco de benchmark injusto:** presente. `mask8` tem ate 256 estados; `dead_count` tem ate 9 estados. A comparacao operacional deve normalizar por custo/complexidade.

**Metrica mede o avanco real?** Parcial. MI mede informacao estatistica, nao predicao operacional de gaps.

**Explicacao alternativa:** o ganho pode ser apenas recuperacao de informacao descartada por `popcount`, nao uma nova lei de distribuicao de gaps.

**Conclusao:** a desigualdade formal pode ser tratada como R3. A utilidade de `mask8` para gaps permanece R2 ate teste de custo-beneficio por estados e janelas locais.

---

## 7. Limitacoes

Este teorema nao afirma que `mask8` e a melhor assinatura possivel.

Tambem nao afirma que o ganho de MI produz algoritmo preditivo eficiente.

O teorema apenas estabelece que substituir `mask8` por `dead_count` nunca aumenta a informacao sobre qualquer alvo, porque `dead_count` e uma compressao deterministica de `mask8`.

---

## 8. Proximo Teste

```text
C30 -- custo-beneficio por estado:
comparar ganho_MI / numero_de_estados_distintos
para dead_count, mask8 e possiveis assinaturas intermediarias.
```

Tambem recomendado:

```text
C31 -- estabilidade por janelas locais:
medir se mask8 vence dead_count na maioria das janelas,
reportando media +- sigma, min e max.
```
