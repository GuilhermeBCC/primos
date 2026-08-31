---
id: STV-formulas-quadraticas-ancoradas-c4-gamma-v1
tipo_documento: formal.derivacao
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md`
> - **digest da origem:** `af86c7b4ec4c244f…`
> - **o original declara:** *"Status: Proposicao local para as classes Q1/Q2/Q3."* · *"Nivel de Rigor: R2 computacional/formal local."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_formulas_quadraticas_ancoradas_c4_gamma.py

---
# Formulas Quadraticas Ancoradas de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local para as classes Q1/Q2/Q3.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Derivar formulas fechadas para as tres classes quadraticas apenas ancoradas da
expansao:

```txt
M4(p)=24*2^14*c_4(Gamma_e)
     = sum_{D4} prod_f (1+chi(f)),
```

no dominio ordenado:

```txt
D4 = {(x1,x2,x3,x4) : xi notin {0,1}, xi != xj}.
```

Esta nota nao usa `W_3`, `3F2`, newforms, regressao ou orbitas `X_k`.

## Classes Tratadas

Da classificacao S1-241:

```txt
Q1: anchor_same_vertex        A_1^0 A_1^1
Q2: anchor_distinct_same_side A_1^0 A_2^0
Q3: anchor_distinct_cross     A_1^0 A_2^1
```

onde:

```txt
A_i^0=x_i,
A_i^1=x_i-1.
```

## Hipotese

Se as classes Q1/Q2/Q3 dependem apenas das somas elementares de Legendre em
`U=F_p\{0,1}`, entao suas formulas devem ser polinomiais em `p`:

```txt
Q1(p)=-(p-3)(p-4)(p-5),
Q2(p)=-(p-3)(p-4)(p-5),
Q3(p)= 2(p-4)(p-5).
```

## Predicao

A enumeracao direta em `D4` deve bater exatamente com essas formulas em todos
os primos `p == 1 mod 4` testados. As multiplicidades globais continuam as de
S1-241:

```txt
Q1: 4,
Q2: 12,
Q3: 12.
```

## Derivacao

Defina:

```txt
U = F_p \ {0,1}.
```

Usamos tres identidades elementares:

```txt
sum_{x in U} chi(x) = -1,
sum_{x in U} chi(x-1) = -1,
sum_{x in U} chi(x(x-1)) = -1.
```

A terceira identidade segue da soma quadratica nao degenerada
`sum_x chi(x(x-1))=-1`; os termos `x=0,1` contribuem zero.

### Q1

Para o representante `A_1^0 A_1^1`, fixe `x1=x`. As escolhas ordenadas de
`x2,x3,x4` em `U\{x}` sao:

```txt
(p-3)(p-4)(p-5).
```

Logo:

```txt
Q1 = (p-3)(p-4)(p-5) sum_{x in U} chi(x(x-1))
   = -(p-3)(p-4)(p-5).
```

### Q2

Para o representante `A_1^0 A_2^0`, as escolhas ordenadas de `x3,x4` apos
fixar `x1 != x2` sao:

```txt
(p-4)(p-5).
```

A soma em `x1,x2` e:

```txt
sum_{x != y in U} chi(x)chi(y)
  = (sum_{x in U} chi(x))^2 - sum_{x in U} chi(x)^2
  = 1 - (p-2)
  = -(p-3).
```

Portanto:

```txt
Q2 = -(p-3)(p-4)(p-5).
```

### Q3

Para o representante `A_1^0 A_2^1`, novamente ha `(p-4)(p-5)` escolhas para
`x3,x4`. A soma em `x1,x2` e:

```txt
sum_{x != y in U} chi(x)chi(y-1)
  = (sum_{x in U} chi(x))(sum_{y in U} chi(y-1))
    - sum_{x in U} chi(x)chi(x-1)
  = 1 - (-1)
  = 2.
```

Logo:

```txt
Q3 = 2(p-4)(p-5).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_quadraticas_ancoradas_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_quadraticas_ancoradas_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** diagonal `x1=x2` removida incorretamente em Q2/Q3.

**Risco de artefato:** baixo para Q1/Q2/Q3, pois a derivacao usa apenas somas
elementares e a auditoria enumera `D4` diretamente.

**Metrica mede o avanco real?** Sim para fechar as tres classes ancoradas; nao
para `W_3`.

**Explicacao alternativa:** a igualdade Q1=Q2 e o colapso Q3 com classes
disjuntas de S1-241 ainda podem ser fenomenos de grau 2; isso nao autoriza
fundir as sete classes sem prova para Q4..Q7.

**Conclusao:** Q1/Q2/Q3 podem ser usadas como bloco fechado na expansao
quadratica de `M4`; classes com arestas internas permanecem pendentes.

## Limitacoes

1. Nao deriva Q4, Q5, Q6 ou Q7.
2. Nao classifica termos de grau maior que 2.
3. Nao valida `W_3`.
4. Nao mapeia termos para `X_k`.

## Proximo Passo

Derivar formulas para as classes com aresta interna `Q4/Q5/Q6/Q7`, comecando
por testar se:

```txt
Q4 = Q6 = Q1,
Q5 = Q7 = Q3
```

por uma identidade de translacao/fibra, sem assumir isso por coincidencia
numerica.
