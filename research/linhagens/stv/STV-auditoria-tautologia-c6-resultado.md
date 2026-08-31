---
id: STV-auditoria-tautologia-c6-resultado
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/validacoes/auditoria_tautologia_c6_resultado.md`
> - **digest da origem:** `42c878b67768c539…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: detector_tautologia_polinomial.js, Node.js

---
# Auditoria de Tautologia do dataset W₃ (c₆) — status_global: PASSOU

> **Data:** 2026-07-20
> **Executor:** Fable 5 (contribuição de auditoria; revisão pendente de Guilherme)
> **Código:** `validacoes/detector_tautologia_polinomial.js`
> **Saída:** `resultados/detector_tautologia_w3.txt`
> **Motivo:** auditoria de contaminação cruzada após redescoberta da retratação c₇
> (`labs_archive/c7_paley_modular`, 2026-06-06).

## 1. Por que esta auditoria existe

O lab arquivado `c7_paley_modular` declarou **R3 completo** em 2026-06-01 uma "fórmula
exata" para $c_5(\Gamma)$ com **erro absoluto zero em 35 primos**, incluindo **5 predições
cegas out-of-sample** e redução LLL em inteiros exatos. Em 2026-06-06 a auditoria
independente retratou o resultado para R0: a órbita `0_rep0x0_sz1` **não** armazenava
$c_5(\Gamma)$, e sim $T[0] = (p-2)(p-3)(p-4)(p-5)(p-6)$; as órbitas $O_{256}$ e $O_{11}$
também eram **polinômios puros em $p$**. A "fórmula" era uma identidade polinomial válida
para todo $p$ — sem traços de Frobenius, sem símbolos de Legendre, sem conteúdo aritmético.

**Risco de contaminação:** o pipeline do c₆ (WHT → órbitas → resíduo → identificação
geométrica) é **o mesmo** do c₇, e a entrada "c₆ Modular & W₃ Identificado" do
`LOG.md` foi escrita em **06/jun — o mesmo dia da retratação do c₇**. Era obrigatório
verificar se o W₃ sofre do mesmo defeito.

## 2. Método

Um invariante é **tautológico** se um polinômio de grau ≤ 6 em $p$ o reproduz com resíduo
relativo < 1e-9. O detector inclui **auto-teste com ground truth (§30)**: as três
quantidades comprovadamente tautológicas do c₇ devem ser sinalizadas antes de qualquer
leitura do dataset alvo.

## 3. Resultado

**Auto-teste (ground truth c₇) — o detector funciona:**

| quantidade | grau | resíduo relativo | detectado? |
|---|:---:|---:|:---:|
| $O_{256}$ | 4 | 5.62e-16 | ✅ |
| $O_{11}$ | 3 | 3.37e-16 | ✅ |
| $T[0]$ | 5 | 2.16e-15 | ✅ |

**Dataset W₃ (`w3_invariants_34primes.json`, 34 primos, p=97..461):**

| campo | grau | resíduo relativo | veredito |
|---|:---:|---:|---|
| `u` ($=a^2-b^2$, Gaussiano) | 2 | 9.40e-01 | 🟢 aritmético real |
| `T5` (2º momento de Frobenius) | 4 | 9.83e-01 | 🟢 aritmético real |
| `I1` | 2 | 1.00e+00 | 🟢 aritmético real |
| `I2` | 1 | 1.00e+00 | 🟢 aritmético real |
| `I3` | 4 | 1.00e+00 | 🟢 aritmético real |

`status_global: PASSOU` — **5 campos aritméticos, 0 tautológicos.**

## 4. Conclusão

**A linha c₆/W₃ NÃO está contaminada pelo defeito do c₇.** Os invariantes têm conteúdo
aritmético genuíno: resíduo relativo ≈ 1.0 significa que o melhor ajuste polinomial em $p$
não explica praticamente nada da variação (`u` e `T5` alternam sinal com $p$, como esperado
de quantidades genuinamente aritméticas — comportamento impossível para um polinômio).

Isto é **evidência positiva** para a escada de Paley: as fundações do ataque a c₆ são reais.
Não valida $W_3(p)$ nem a hipótese modular de nível 20 — apenas descarta a classe de erro
que destruiu o c₇.

## 5. Consequências operacionais

1. **Gate obrigatório:** rodar este detector sobre qualquer dataset **antes** de LLL,
   regressão ou busca orbital que pretenda identificar invariantes modulares.
2. **Pré-filtro herdado do c₇:** das 12208 órbitas do banco (35 primos), **1062 são
   polinômios puros** e **11146 têm informação aritmética**. As 1062 devem ser excluídas
   a priori — é exatamente delas que a fórmula falsa do c₇ foi construída.
   Banco: `exploratorio_c6/codigo/exp16_wht5_results.json` (7,7 MB).
3. **O teste que nenhum protocolo estatístico substitui:** avaliar a fórmula candidata em
   $p$ **não-primo**. Se ela continuar valendo, não há aritmética dentro dela.

## 6. Reprodução (§30, §43)

```
node validacoes/detector_tautologia_polinomial.js
```
Executado em 2026-07-20 (Node.js, Windows 11). Auto-teste PASSOU; todos os números deste
documento são regeneráveis a partir do script. Saída bruta em
`resultados/detector_tautologia_w3.txt`.
