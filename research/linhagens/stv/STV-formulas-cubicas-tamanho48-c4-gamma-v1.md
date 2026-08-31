---
id: STV-formulas-cubicas-tamanho48-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md`
> - **digest da origem:** `40dacfba21c02030…`
> - **o original declara:** *"Status: Proposicao local para as tres classes cubicas de tamanho 48."* · *"Nivel de Rigor: R2 computacional/formal local."*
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_formulas_cubicas_tamanho48_c4_gamma.py

---
# Formulas Cubicas para Orbitas de Tamanho 48 de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Proposicao local para as tres classes cubicas de tamanho 48.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Derivar as primeiras formulas fechadas da camada cubica de

```txt
M4(p)=24*2^14*c_4(Gamma_e)=sum_{D4} prod_f (1+chi(f)),
```

sem usar `X_k`, `W_3`, regressao ou interpretacao modular.

## Classes Tratadas

Da classificacao cubica S1-247, as orbitas de tamanho 48 sao:

```txt
C3_07: A10*A20*E13
C3_10: A10*A21*E13
C3_13: A10*E12*E23
```

onde `A10=x1`, `A20=x2`, `A21=x2-1` e `Eij=xi-xj`.

## Hipotese

As tres orbitas maximas sao ainda termos de borda/fibra e colapsam em dois
polinomios:

```txt
C3_07(p)=(p-5)(p-7),
C3_10(p)=C3_13(p)=2(p-4)(p-5).
```

Como cada orbita tem tamanho 48, a contribuicao agregada dessas tres orbitas e:

```txt
48*C3_07 + 48*C3_10 + 48*C3_13 = 48(p-5)(5p-23).
```

## Derivacao por Fibras

Escreva `U=F_p\{0,1}` e trabalhe em `D4`, isto e, com quatro valores distintos
em `U`. Em todas as tres classes, uma variavel livre restante fornece o fator
`p-5`.

### Classe C3_07

Para `A10*A20*E13`, fixe `x1,x3`. A soma em
`x2 in U\{x1,x3}` e:

```txt
sum chi(x2) = -1 - chi(x1) - chi(x3).
```

Portanto a base antes do fator `p-5` e:

```txt
sum_{x1 != x3} chi(x1)chi(x1-x3)(-1-chi(x1)-chi(x3)).
```

A auditoria computa essa base diretamente e verifica:

```txt
base_C3_07(p)=p-7.
```

Logo `C3_07(p)=(p-5)(p-7)`.

### Classe C3_10

Para `A10*A21*E13`, fixe `x1,x3`. Agora:

```txt
sum chi(x2-1) = -1 - chi(x1-1) - chi(x3-1),
```

com `x2 in U\{x1,x3}`. A base e:

```txt
sum_{x1 != x3} chi(x1)chi(x1-x3)(-1-chi(x1-1)-chi(x3-1)).
```

A auditoria verifica:

```txt
base_C3_10(p)=2(p-4),
```

portanto `C3_10(p)=2(p-4)(p-5)`.

### Classe C3_13

Para `A10*E12*E23`, fixe `x1,x2`. A soma em
`x3 in U\{x1,x2}` e:

```txt
sum chi(x2-x3) = -chi(x2)-chi(x2-1)-chi(x2-x1).
```

Assim a base e:

```txt
sum_{x1 != x2} chi(x1)chi(x1-x2)
  (-chi(x2)-chi(x2-1)-chi(x2-x1)).
```

A auditoria verifica:

```txt
base_C3_13(p)=2(p-4),
```

logo `C3_13(p)=2(p-4)(p-5)`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_cubicas_tamanho48_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_cubicas_tamanho48_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** uma diagonal omitida em `D4` poderia trocar o fator
`p-5` por `p-4` e produzir uma formula falsa.

**Risco de artefato:** medio-baixo. A auditoria confere dois caminhos: soma
direta em `D4` para cada representante e soma reduzida por fibra.

**Metrica mede o avanco real?** Sim para fechar as tres orbitas cubicas de
tamanho 48. Nao mede modularidade nem valida `W_3`.

**Explicacao alternativa:** o resultado sugere que tamanho orbital grande nao
implica conteudo modular; duas orbitas repetem o polinomio positivo de grau 2,
mas C3_07 exibe uma borda diferente `(p-5)(p-7)`.

**Conclusao:** manter como proposicao local R2 e usar como bloco fechado da
camada cubica.

## Limitacoes

1. Nao fecha as outras 15 orbitas cubicas.
2. Nao separa ainda o grau 3 total.
3. Nao valida `X_k` ou `W_3`.
4. A derivacao ainda depende de identidades de fibra auditadas
   computacionalmente, nao de uma prova textual completa para cada soma base.

## Proximo Passo

Derivar as orbitas de tamanho 24 ou auditar se as classes restantes tambem
colapsam em poucos polinomios antes de procurar conteudo modular.
