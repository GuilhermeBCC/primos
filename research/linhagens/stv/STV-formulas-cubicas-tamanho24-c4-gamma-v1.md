---
id: STV-formulas-cubicas-tamanho24-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md`
> - **digest da origem:** `f07e3cb6d02f3ce5…`
> - **o original declara:** *"Status: Proposicao local para as cinco classes cubicas de tamanho 24."* · *"Nivel de Rigor: R2 computacional/formal local."*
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_formulas_cubicas_tamanho24_c4_gamma.py

---
# Formulas Cubicas para Orbitas de Tamanho 24 de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local para as cinco classes cubicas de tamanho 24.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Derivar o proximo bloco da camada cubica de

```txt
M4(p)=24*2^14*c_4(Gamma_e)
```

apos o fechamento das tres orbitas de tamanho 48 em S1-248. Esta nota nao usa
`X_k`, `W_3`, regressao, `3F2` ou formas modulares.

## Classes Tratadas

Da classificacao S1-247:

```txt
C3_01: A10*A11*A20
C3_05: A10*A20*A31
C3_12: A10*E12*E13
C3_14: A10*E12*E34
C3_15: A10*E23*E24
```

## Hipotese

As cinco orbitas de tamanho 24 ainda sao orbitas de borda/fibra:

```txt
C3_01 = 2(p-4)(p-5),
C3_05 = C3_12 = C3_15 = (p-5)(p-7),
C3_14 = -6(p-5).
```

Como cada orbita tem tamanho 24, a contribuicao agregada e:

```txt
24(C3_01+C3_05+C3_12+C3_14+C3_15)
  = 24(5p^2-60p+175).
```

## Derivacao por Fibras

Escreva `U=F_p\{0,1}`. Para as classes com variaveis livres, a remocao das
diagonais fornece fatores `p-5` ou `(p-4)(p-5)`.

### C3_01

Para `A10*A11*A20`, fixe `x1,x2`; as variaveis restantes dao fator
`(p-4)(p-5)`. A base e:

```txt
sum_{x1 in U} chi(x1)chi(x1-1)
  sum_{x2 in U\{x1}} chi(x2).
```

A auditoria verifica que essa base vale `2`; logo:

```txt
C3_01=2(p-4)(p-5).
```

### C3_05

Para `A10*A20*A31`, fixe `x1,x2,x3`; a quarta variavel da fator `p-5`.
A base auditada e:

```txt
sum_{x1 != x2} chi(x1)chi(x2)
  (-1-chi(x1-1)-chi(x2-1)) = p-7.
```

Logo `C3_05=(p-5)(p-7)`.

### C3_12

Para `A10*E12*E13`, fixe `x1`; a quarta variavel da fator `p-5`. A soma sobre
`x2,x3 in U\{x1}` e o quadrado da soma local menos a diagonal:

```txt
chi(x1)[(-chi(x1)-chi(x1-1))^2-(p-3)].
```

A soma em `x1` vale `p-7`; portanto `C3_12=(p-5)(p-7)`.

### C3_14

Para `A10*E12*E34`, use a soma de arestas sobre `U\{x1,x2}`:

```txt
S({x1,x2}) = 2
 +2(chi(x1)+chi(x1-1)+chi(x2)+chi(x2-1))
 +2chi(x1-x2).
```

A soma reduzida

```txt
sum_{x1 != x2} chi(x1)chi(x1-x2)S({x1,x2})
```

vale `-6(p-5)`. Esta e a unica orbita de tamanho 24 deste bloco que tem grau
linear.

### C3_15

Para `A10*E23*E24`, fixe `x1,x2` e some em `x3,x4` usando quadrado menos
diagonal:

```txt
chi(x1)[(-chi(x2)-chi(x2-1)-chi(x2-x1))^2-(p-4)].
```

A auditoria verifica a soma reduzida como `(p-5)(p-7)`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_cubicas_tamanho24_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_cubicas_tamanho24_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** tratar C3_14 como produto independente de uma soma
em `x1,x2` e outra em `x3,x4` ignora que os quatro valores devem ser distintos.

**Risco de artefato:** medio-baixo. A auditoria confere soma direta em `D4` e
uma soma reduzida para cada representante.

**Metrica mede o avanco real?** Sim para fechar as cinco orbitas de tamanho 24.
Nao mede modularidade e nao valida `W_3`.

**Explicacao alternativa:** as cinco orbitas ainda sao explicadas por bordas e
diagonais; nenhuma exige conteudo hipergeometrico.

**Conclusao:** manter como proposicao local R2 e incorporar ao subtotal cubico
fechado.

## Limitacoes

1. As orbitas de tamanho 12, 8 e 4 continuam abertas.
2. O grau 3 total ainda nao esta fechado.
3. Nao ha evidencia positiva para `X_k` ou `W_3`.

## Proximo Passo

Tratar as orbitas de tamanho 12/8/4 ou consolidar o subtotal cubico ja fechado
pelos blocos de tamanho 48 e 24.
