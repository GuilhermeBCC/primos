---
id: STV-prova-monomios-t5-g1-g2-v1
tipo_documento: formal.prova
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g1_g2_v1.md`
> - **digest da origem:** `1c6b36cfa91d2db9…`
> - **o original declara:** *"Status: Prova formal para 9 dos 15 monomios do bloco `T5` (orbitas G1 e G2 do grupo"* · *"Nivel de Rigor: R3 para os 9 monomios de G1/G2; R1 (numerico) para a extensao aos 15."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `proposicao_demonstrada`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R3`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** demonstração com marcador de conclusão, mas SEM auditoria independente registrada nesta camada; rodar/conferir o(s) artefato(s) citado(s) no corpo: validacao_grupo_afim_15_monomios_t5.py, auditoria_monomios_t5_g1_g2.py

---
# Prova: cada monomio das orbitas G1 e G2 do bloco T5 vale exatamente T5(p)

## Autor

Guilherme Farias Lima

## Status

Prova formal para 9 dos 15 monomios do bloco `T5` (orbitas G1 e G2 do grupo
afim), com auditoria independente. A orbita G3 (6 monomios com fator `y-z`)
permanece pendente.

## Nivel de Rigor

R3 para os 9 monomios de G1/G2; R1 (numerico) para a extensao aos 15.

## Contexto e descoberta

`validacoes/validacao_grupo_afim_15_monomios_t5.py` mostrou que:

1. sob `G = S3 x {id, sigma}` com `sigma: t -> 1-t`, as 4 orbitas `S3` dos 15
   monomios `T5` colapsam em 3 orbitas G (tamanhos 3, 6, 6);
2. **descoberta numerica**: cada um dos 15 monomios tem soma restrita
   exatamente igual a `T5(p) = sum_(v!=0,1) chi(v)a_v^2 + p - 3`, verificado
   em 8 primos. A afirmacao antiga ("as orbitas somam 15T5") e consequencia,
   mas a igualdade individual e muito mais forte.

Esta nota prova a igualdade individual para as orbitas:

```txt
G1 (3 monomios), rep mask=255: x*x-1*y*y-1*z*z-1*x-y*x-z
G2 (6 monomios), rep mask=253: x*y*y-1*z*z-1*x-y*x-z
```

## Convencoes

`p == 1 mod 4`, `chi(0)=0`, `chi(-1)=1`. Dominio restrito: todos os noves
fatores `x, x-1, y, y-1, z, z-1, x-y, x-z, y-z` nao nulos.

```txt
a_v = - sum_t chi(t(t-1)(t-v)),   T5 = sum_{v != 0,1} chi(v) a_v^2 + p - 3.
```

## Lema T - Twists da familia de Legendre

Para `v != 0,1`:

```txt
(i)  a_{1-v} = a_v            [provado em teorias/prova_momentos_lineares_av_v1.md]
(ii) a_{1/v} = chi(v) a_v.
```

**Prova de (ii).** Na definicao de `a_{1/v}`, o termo `t=0` anula. Para
`t != 0`, substitua `t = 1/s` (bijecao dos nao nulos):

```txt
t(t-1)(t-1/v) = (1/s)((1-s)/s)((v-s)/(sv)) = (1-s)(v-s) / (s^3 v).
```

Logo `chi(t(t-1)(t-1/v)) = chi(s)chi((1-s)(v-s))chi(v)` (usando
`chi(s^3)=chi(s)` e `chi(1/v)=chi(v)`), e

```txt
chi(s)chi((1-s)(v-s)) = chi(-1)^2 chi(s(s-1)(s-v)) = chi(s(s-1)(s-v)).
```

Somando em `s`: `a_{1/v} = -chi(v) sum_s chi(s(s-1)(s-v)) = chi(v) a_v`. QED.

## Lema W - Troca de peso no segundo momento

```txt
sum_{v != 0,1} chi(v(v-1)) a_v^2 = sum_{v != 0,1} chi(v) a_v^2 = T5 - (p-3).
```

**Prova.** Substitua `v = 1/w`: `chi(v(v-1)) = chi((1-w)/w^2) = chi(1-w) =
chi(w-1)` e `a_v^2 = (chi(w)a_w)^2 = a_w^2` pelo Lema T(ii). A soma vira
`sum_w chi(w-1) a_w^2`. Substitua `w -> 1-w`: `chi(w-1) -> chi(-w) = chi(w)`
e `a_w` e invariante pelo Lema T(i). QED.

## Proposicao 1 - Orbita G2: S_253 = T5

```txt
S_253 = sum_{dominio restrito} chi(x y(y-1) z(z-1) (x-y)(x-z)) = T5(p).
```

**Prova.** Fixe `x != 0,1` (a restricao `x-1 != 0` vem do dominio; o fator
`chi(x)` anula `x=0`). Defina `f(w) = chi(w(w-1)(x-w))`; note que `f` anula
exatamente em `w in {0,1,x}`, entao as restricoes `y,z notin {0,1,x}` sao
automaticas e a unica restricao ativa e `y != z`:

```txt
sum_{y != z} f(y)f(z) = (sum_w f(w))^2 - sum_w f(w)^2.
```

Como `chi(x-w) = chi(-1)chi(w-x) = chi(w-x)`:

```txt
sum_w f(w) = sum_w chi(w(w-1)(w-x)) = -a_x,
sum_w f(w)^2 = #{w notin {0,1,x}} = p-3     [0,1,x distintos].
```

Logo a soma interna e `a_x^2 - (p-3)` e

```txt
S_253 = sum_{x != 0,1} chi(x)(a_x^2 - (p-3))
      = sum chi(x)a_x^2 - (p-3) sum_{x != 0,1} chi(x)
      = (T5 - (p-3)) - (p-3)(-1) = T5.
```

QED.

## Proposicao 2 - Orbita G1: S_255 = T5

```txt
S_255 = sum_{dominio restrito} chi(x(x-1) y(y-1) z(z-1) (x-y)(x-z)) = T5(p).
```

**Prova.** Mesmo desacoplamento; o peso em `x` agora e `chi(x(x-1))`:

```txt
S_255 = sum_{x != 0,1} chi(x(x-1))(a_x^2 - (p-3)).
```

Pelo Lema W, `sum chi(x(x-1))a_x^2 = T5 - (p-3)`. Pelo Lema 0
(`teorias/prova_momentos_lineares_av_v1.md`), `sum_{x != 0,1} chi(x(x-1)) =
J(chi,chi) = -1`. Logo `S_255 = (T5-(p-3)) + (p-3) = T5`. QED.

## Corolario - 9 dos 15 monomios

Os elementos de cada orbita G sao imagens dos representantes por permutacoes
de `(x,y,z)` e pela involucao `sigma`, que preservam o dominio restrito e o
valor `chi` de cada termo (fator `chi(-1)^k = 1`). Logo os 3 monomios de G1 e
os 6 de G2 valem `T5(p)` cada um.

Consequencia para o bloco: `soma dos 9 = 9 T5`; falta provar os 6 monomios da
orbita G3 (rep `mask=475`: `x*x-1*y-1*z*x-y*x-z*y-z`) para fechar `15 T5`.

## Rota proposta para G3

O representante contem os tres fatores de diferenca; fixando `(y,z)`, a soma
em `x` e `sum_x chi(x(x-1)(x-y)(x-z))`, uma soma quartica que vale `-1 -
a(E_{y,z})` para a curva eliptica `Y^2 = x(x-1)(x-y)(x-z)`, cujo traco e um
`a_lambda` torcido no cross-ratio `lambda(y,z)`. A soma dupla restante fibra
sobre `lambda` - mesma maquinaria dos elos `N_D` ja promovidos. Custo: medio.

## Auditoria

Arquivo: `validacoes/auditoria_monomios_t5_g1_g2.py`
Resultado: `resultados/auditoria_monomios_t5_g1_g2.txt`

Checa por primo: Lema T(ii) para todo `v`; Lema W; `S_253` e `S_255` por soma
direta tripla contra `T5(p)`; e os passos internos (`sum f = -a_x`,
`sum f^2 = p-3` para todo `x`).

## Red Team

- A prova usa `chi(-1)=1` em tres pontos (Lema T, `chi(x-w)=chi(w-x)`,
  corolario da orbita); escopo `p == 1 mod 4` e intrinseco.
- O passo `sum_w f(w)^2 = p-3` exige `0,1,x` distintos - por isso a soma
  externa exclui `x=0,1`; a exclusao e imposta pelo dominio, nao pela
  conveniencia.
- Precedencia: momentos `sum chi(v)a_v^2` sao objetos padrao (Ono, hipergeom.
  finita); a decomposicao monomial e o fato de cada monomio individual valer
  `T5` nao foram vistos na literatura fichada. Nao reivindicar sem busca.

## Referencias Internas

- `validacoes/validacao_grupo_afim_15_monomios_t5.py`
- `resultados/validacao_grupo_afim_15_monomios_t5.txt`
- `teorias/prova_momentos_lineares_av_v1.md`
- `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`
