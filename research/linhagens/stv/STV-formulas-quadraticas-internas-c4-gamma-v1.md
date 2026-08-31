---
id: STV-formulas-quadraticas-internas-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quadraticas_internas_c4_gamma_v1.md`
> - **digest da origem:** `05794a267aafa44d…`
> - **o original declara:** *"Status: Proposicao local para as classes Q4/Q5/Q6/Q7."* · *"Nivel de Rigor: R2 computacional/formal local."*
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_formulas_quadraticas_internas_c4_gamma.py

---
# Formulas Quadraticas com Arestas Internas de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local para as classes Q4/Q5/Q6/Q7.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Derivar formulas fechadas para as quatro classes quadraticas que envolvem
arestas internas na expansao:

```txt
M4(p)=24*2^14*c_4(Gamma_e)
     = sum_{D4} prod_f (1+chi(f)),
```

com:

```txt
D4 = {(x1,x2,x3,x4) : xi notin {0,1}, xi != xj}.
```

Esta nota nao usa `W_3`, `3F2`, newforms, regressao ou orbitas `X_k`.

## Classes Tratadas

Da classificacao S1-241:

```txt
Q4: anchor_edge_incident A_1^0 E_12
Q5: anchor_edge_disjoint A_1^0 E_23
Q6: edge_edge_adjacent   E_12 E_13
Q7: edge_edge_disjoint   E_12 E_34
```

onde:

```txt
A_i^0=x_i,
E_ij=x_i-x_j.
```

## Hipotese

Se as bordas `0,1` e diagonais sao removidas corretamente, entao as quatro
classes internas colapsam nos mesmos dois polinomios ja vistos em Q1/Q2/Q3:

```txt
Q4(p)=Q6(p)=-(p-3)(p-4)(p-5),
Q5(p)=Q7(p)=2(p-4)(p-5).
```

## Identidades Locais

Escreva:

```txt
U = F_p \ {0,1}.
```

Para `x in U`:

```txt
sum_{y in U, y != x} chi(x-y) = -chi(x)-chi(x-1).
```

Isto vem de `sum_y chi(x-y)=0`, retirando `y=0,1`; o termo `y=x` contribui
zero.

Tambem usamos:

```txt
sum_{x in U} chi(x) = -1,
sum_{x in U} chi(x-1) = -1,
sum_{x in U} chi(x(x-1)) = -1.
```

Como `p == 1 mod 4`, `chi(a-b)=chi(b-a)`.

## Derivacao de Q4

Para `Q4=A_1^0 E_12`, fixe `x1=x`. As escolhas de `x3,x4` dao fator
`(p-4)(p-5)`. A soma interna em `x2` e:

```txt
sum_{x2 in U, x2 != x} chi(x)chi(x-x2)
= chi(x)(-chi(x)-chi(x-1)).
```

Somando em `x`:

```txt
sum_x [-chi(x)^2 - chi(x)chi(x-1)]
= -(p-2) - (-1)
= -(p-3).
```

Logo:

```txt
Q4=-(p-3)(p-4)(p-5).
```

## Derivacao de Q5

Para `Q5=A_1^0 E_23`, fixe `x2,x3`. A variavel `x4` da fator `(p-5)`. A soma
em `x1 in U\{x2,x3}` e:

```txt
sum chi(x1) = -1 - chi(x2) - chi(x3).
```

Entao a base tridimensional e:

```txt
sum_{x2 != x3} chi(x2-x3)(-1-chi(x2)-chi(x3)).
```

Os tres componentes sao:

```txt
sum_{x2 != x3} chi(x2-x3)       = 2,
sum_{x2 != x3} chi(x2-x3)chi(x2)= -(p-3),
sum_{x2 != x3} chi(x2-x3)chi(x3)= -(p-3).
```

Portanto:

```txt
Q5=(p-5)(-2+2(p-3))=2(p-4)(p-5).
```

## Derivacao de Q6

Para `Q6=E_12 E_13`, fixe `x1=x`. A variavel `x4` da fator `(p-5)`. A soma
em pares ordenados distintos `x2,x3 in U\{x}` e:

```txt
T(x)=sum_{x2 != x3} chi(x-x2)chi(x-x3).
```

Pelo quadrado da soma menos a diagonal:

```txt
T(x)=(-chi(x)-chi(x-1))^2-(p-3)
    =5-p+2chi(x)chi(x-1).
```

Somando em `x`:

```txt
sum_x T(x) = (p-2)(5-p)+2(-1)=-(p-3)(p-4).
```

Logo:

```txt
Q6=-(p-3)(p-4)(p-5).
```

## Derivacao de Q7

Para `Q7=E_12 E_34`, fixe o par ordenado `x1,x2` e some sobre pares ordenados
`x3,x4` disjuntos de `x1,x2`. Para `F={x1,x2}`:

```txt
S(F)=sum_{x3 != x4 in U\F} chi(x3-x4).
```

Removendo de `U` as duas bordas `F`, obtem-se:

```txt
S(F)=2
   +2(chi(x1)+chi(x1-1)+chi(x2)+chi(x2-1))
   +2chi(x1-x2).
```

Multiplicando por `chi(x1-x2)` e somando em `x1 != x2`:

```txt
Q7 = 2*2
   + 2*(-4(p-3))
   + 2*(p-2)(p-3)
   = 2(p-4)(p-5).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_quadraticas_internas_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_quadraticas_internas_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** esquecer que `x3,x4` em Q7 devem evitar tambem
`x1,x2`, gerando produto independente falso.

**Risco de artefato:** baixo para grau 2, pois a auditoria enumera diretamente
`D4` e tambem confere identidades de fibra.

**Metrica mede o avanco real?** Sim para fechar todas as sete classes
quadraticas; nao para `W_3`.

**Explicacao alternativa:** o colapso em dois polinomios mostra que grau 2
ainda pode ser inteiramente borda/polinomial. Isso nao prova que grau 3 ou 4
tambem seja polinomial.

**Conclusao:** o bloco quadratico inteiro de `M4` esta reduzido a dois
polinomios por classes de incidencia.

## Limitacoes

1. Nao classifica termos cubicos ou superiores.
2. Nao valida `W_3`.
3. Nao mapeia termos para `X_k`.
4. Nao separa ainda a contribuicao quadratica agregada no valor final de `M4`.

## Proximo Passo

Consolidar o bloco quadratico total:

```txt
4Q1+12Q2+12Q3+24Q4+24Q5+12Q6+3Q7
```

e auditar a contribuicao agregada contra a expansao de grau 2.
