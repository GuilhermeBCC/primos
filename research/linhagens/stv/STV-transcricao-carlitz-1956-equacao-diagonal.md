---
id: STV-transcricao-carlitz-1956-equacao-diagonal
tipo_documento: evidencia.fonte_secundaria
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md`
> - **digest da origem:** `9466288421b3b41e…`
> - **o original declara:** *"Status: Transcricao seletiva + validacao local R1. Precedente historico para contagens diagonais em corpos finitos via caracteres e somas de Gauss/Jacobi-Kummer. Nao foi encontrado precedente direto para `K_5`, `c_3(Gamma)`, `S_512/3072` ou `T_5`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento de referência/compilação — agrega afirmações de terceiros; este rótulo não resume o conteúdo, cada sub-afirmação tem o próprio nível de verificação

---
# Transcricao Seletiva - Carlitz 1956, Equacao Diagonal em Corpo Finito

## Autor da Frente

Guilherme Farias Lima

## Status

Transcricao seletiva + validacao local R1. Precedente historico para contagens diagonais em corpos finitos via caracteres e somas de Gauss/Jacobi-Kummer. Nao foi encontrado precedente direto para `K_5`, `c_3(Gamma)`, `S_512/3072` ou `T_5`.

## Referencia

L. Carlitz, "The number of solutions of a particular equation in a finite field", Publicationes Mathematicae Debrecen 4 (1956), 379-383.

Arquivo local:

```txt
referencias/carlitz_1956_number_solutions_particular_equation_finite_field.pdf
```

Paginas consultadas:

```txt
referencias/carlitz_1956_scan_pages/carlitz_1956_page_01.png
referencias/carlitz_1956_scan_pages/carlitz_1956_page_02.png
referencias/carlitz_1956_scan_pages/carlitz_1956_page_03.png
referencias/carlitz_1956_scan_pages/carlitz_1956_page_04.png
referencias/carlitz_1956_scan_pages/carlitz_1956_page_05.png
```

## Problema

Carlitz considera `q=p^n`, `m | q+1`, e a equacao diagonal em `GF(q^2)`:

```txt
alpha_1 xi_1^m + ... + alpha_s xi_s^m = alpha,
```

com `alpha_i, alpha in GF(q^2)` e `alpha_i != 0`.

Se `gamma` e gerador de `GF(q^2)^*`, define classes:

```txt
A_i = {gamma^(mj+i) : j=0,...,(q^2-1)/m - 1},  i=0,...,m-1.
```

Se `s_i` e o numero de coeficientes `alpha_k` pertencentes a `A_i`, entao:

```txt
s_0 + ... + s_{m-1} = s.
```

## Teorema 1

Para `alpha in A_k`, Carlitz da a formula:

```txt
q^2 N(alpha) =
q^(2s)
+ q^(s+1)(m-1)^(s_k)(-1)^(s-s_k)
- q^s(q+1)/m * sum_{j=0}^{m-1} (m-1)^(s_j)(-1)^(s-s_j).
```

Para `alpha=0`, a formula e:

```txt
q^2 N(0) =
q^(2s)
+ q^s(q^2-1)/m * sum_{j=0}^{m-1} (m-1)^(s_j)(-1)^(s-s_j).
```

## Ferramenta de Prova

Carlitz introduz um caracter multiplicativo `chi` de `GF(q^2)^*` com `chi^m = chi_0`, define uma soma de Gauss:

```txt
tau(chi) = sum_alpha chi(alpha)e(alpha),
```

e usa um lema de Stickelberger:

```txt
tau(chi) = q chi(theta)  (p > 2),
tau(chi) = q             (p = 2),
```

sob a normalizacao adequada de `theta in GF(q^2)`.

Depois reduz a soma:

```txt
S(alpha) = sum_xi e(alpha xi^m)
```

a dois valores, dependendo da classe de `alpha`:

```txt
S(alpha) = q(m-1), se alpha in A_0,
S(alpha) = -q,     caso contrario.
```

Essa dicotomia de classe e a parte metodologicamente relevante para o lab: contagens globais podem ser colapsadas por classes multiplicativas e ortogonalidade aditiva.

## Relevancia para a Frente

Carlitz 1956 e precedente para:

1. contar solucoes em corpos finitos por decomposicao em cosets multiplicativos;
2. usar caracteres aditivos para impor uma equacao;
3. reduzir somas por valores de Gauss/Jacobi-Kummer;
4. obter formulas fechadas que dependem apenas das classes dos coeficientes.

Mas o artigo nao trata:

```txt
grafos de Paley,
K_5,
c_3(Gamma),
triangulos em vizinhanca comum,
T_5,
momentos de Legendre,
produtos de nove indicadores quadraticos.
```

Assim, a referencia nao deve ser citada como precedencia direta da formula normalizada do lab.

## Validacao Computacional

Foi criada a validacao:

```txt
validacoes/validacao_carlitz_1956_equacao_diagonal.py
resultados/validacao_carlitz_1956_equacao_diagonal.txt
```

Ela implementa `GF(p^2)` para primos pequenos e compara contagem direta da equacao diagonal com as formulas do Teorema 1 para varios `m | p+1`.

Resultado esperado: `PASSOU`.

## Red Team

**Risco de falso precedente:** medio. O artigo e antigo e usa ferramentas semelhantes, mas o problema e uma equacao diagonal em `GF(q^2)`, nao contagem de cliques em Paley.

**Risco de analogia vaga:** alto se a dicotomia `S(alpha)` for confundida com o fechamento `S_512`; sao somas diferentes.

**Conclusao:** manter como precedente metodologico e historico, nao como evidencia de que `K_5/T_5` ja era conhecido.
