---
id: STV-prova-monomios-t5-g3-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g3_v1.md`
> - **digest da origem:** `7b8a5aaa6a2dd4be…`
> - **o original declara:** *"Status: Prova formal da orbita G3 dos monomios `T5`, com auditoria computacional"* · *"Nivel de Rigor: R3 para os 6 monomios da orbita G3."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `afirmacao_condicional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R3`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_monomios_t5_g3.py, validacao_grupo_afim_15_monomios_t5.py

---
# Prova: a orbita G3 do bloco T5 vale exatamente T5(p)

## Autor

Guilherme Farias Lima

## Status

Prova formal da orbita G3 dos monomios `T5`, com auditoria computacional
independente. Junto com `prova_monomios_t5_g1_g2_v1.md`, fecha os 15 monomios
do bloco `15T5`.

## Nivel de Rigor

R3 para os 6 monomios da orbita G3.

## Hipotese

Se `p == 1 mod 4`, entao cada monomio da orbita G3 do bloco `T5` tem soma
restrita igual a

```txt
T5(p) = sum_{v != 0,1} chi(v) a_v^2 + p - 3,
a_v = - sum_t chi(t(t-1)(t-v)).
```

## Predicao

Para o representante

```txt
S_475 = sum_D chi(x(x-1)(y-1)z(x-y)(x-z)(y-z)),
```

onde `D` e o dominio ordenado com todos os fatores
`x,x-1,y,y-1,z,z-1,x-y,x-z,y-z` nao nulos, deve valer

```txt
S_475 = T5(p).
```

Como a orbita G3 e gerada por permutacoes de `x,y,z` e pela involucao
simultanea `t -> 1-t`, o mesmo vale para os 6 monomios da orbita.

## Convencoes

`chi(0)=0`, `chi(-1)=1`, `p == 1 mod 4`.

## Lema 1 - Soma quartica em x

Para `y,z notin {0,1}` e `y != z`, defina

```txt
lambda = y(1-z)/(y-z).
```

Entao `lambda notin {0,1}` e

```txt
sum_x chi(x(x-1)(x-y)(x-z)) = -1 - chi(y-z) a_lambda.
```

**Prova.** Use a transformacao fracionaria

```txt
t = x(1-z)/(x-z).
```

Ela envia os quatro pontos de ramificacao `x = 0,1,y,z` para
`t = 0,1,lambda,infty`. A inversa e

```txt
x = zt/(t+z-1),
```

logo a imagem de `x in F_p` com `x != z` e `t != 1-z`. Uma conta direta da
mudanca de variaveis da:

```txt
x(x-1)(x-y)(x-z)
= - z^2 (z-1)^2 (z-y) / (t+z-1)^4 * t(t-1)(t-lambda).
```

Como `p == 1 mod 4`, `chi(-1)=1`, e todos os fatores quadrados desaparecem sob
`chi`, cada termo admissivel recebe o twist `chi(y-z)`. Portanto:

```txt
sum_x chi(x(x-1)(x-y)(x-z))
= chi(y-z) sum_{t != 1-z} chi(t(t-1)(t-lambda)).
```

O termo omitido satisfaz

```txt
chi((1-z)(-z)(1-z-lambda)) = chi(y-z),
```

de modo que

```txt
sum_x chi(x(x-1)(x-y)(x-z))
= chi(y-z) (sum_t chi(t(t-1)(t-lambda)) - chi(y-z)).
```

Pelo modelo de Legendre

```txt
E_lambda: Y^2 = t(t-1)(t-lambda)
```

temos `sum_t chi(t(t-1)(t-lambda)) = -a_lambda`. Assim:

```txt
sum_x chi(x(x-1)(x-y)(x-z))
  = -1 - chi(y-z)a_lambda.
```

A auditoria `validacoes/auditoria_monomios_t5_g3.py` verifica esta identidade
para todos os pares `(y,z)` dos primos testados.

## Lema 2 - Fibras do cross-ratio

Para `lambda != 0,1`, a equacao

```txt
lambda = y(1-z)/(y-z)
```

tem a parametrizacao

```txt
z = y(1-lambda)/(y-lambda),
```

com `y notin {0,1,lambda}`. Logo cada fibra tem exatamente `p-3` pontos, todos
com `y,z notin {0,1}` e `y != z`.

Nesta fibra:

```txt
chi((y-1)z(y-z)) = chi(1-lambda),
```

pois

```txt
z = y(1-lambda)/(y-lambda),
y-z = y(y-1)/(y-lambda),
```

e os fatores quadrados `y^2`, `(y-1)^2`, `(y-lambda)^-2` desaparecem sob
`chi`.

Tambem:

```txt
chi((y-1)z) = chi(1-lambda) chi(y(y-1)(y-lambda)).
```

Somando em `y` na fibra:

```txt
sum_y chi((y-1)z) = chi(1-lambda) sum_y chi(y(y-1)(y-lambda))
                  = - chi(1-lambda) a_lambda.
```

## Proposicao - S_475 = T5(p)

Pelo Lema 1:

```txt
S_475
= sum_{y,z} chi((y-1)z(y-z)) [-1 - chi(y-z)a_lambda]
= - sum_{y,z} chi((y-1)z(y-z))
  - sum_{y,z} chi((y-1)z) a_lambda.
```

Pelo Lema 2, o primeiro termo e

```txt
- sum_{lambda != 0,1} (p-3) chi(1-lambda)
= - (p-3)(-1)
= p-3.
```

O segundo termo e

```txt
- sum_{lambda != 0,1} a_lambda [-chi(1-lambda)a_lambda]
= sum_{lambda != 0,1} chi(1-lambda)a_lambda^2.
```

Como `chi(-1)=1`, `chi(1-lambda)=chi(lambda-1)`. Pelo Lema W de
`prova_monomios_t5_g1_g2_v1.md`,

```txt
sum_{lambda != 0,1} chi(lambda-1)a_lambda^2
= sum_{lambda != 0,1} chi(lambda)a_lambda^2
= T5(p) - (p-3).
```

Portanto:

```txt
S_475 = (p-3) + (T5(p)-(p-3)) = T5(p).
```

## Corolario - 6 monomios da orbita G3

Os seis monomios de G3 sao a orbita do representante `mask=475` sob
`S3 x {id, t -> 1-t}`. Permutacoes preservam o dominio restrito. A involucao
simultanea troca `t` por `1-t`; como `chi(-1)=1`, os sinais dos fatores
lineares nao alteram o valor do produto. Logo cada monomio de G3 vale `T5(p)`.

## Consequencia

`prova_monomios_t5_g1_g2_v1.md` prova 9 monomios. Esta nota prova os 6
restantes. Assim, os 15 monomios do bloco `T5` valem individualmente `T5(p)`,
e a contribuicao agregada e exatamente:

```txt
15 T5(p).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_monomios_t5_g3.py`
- Resultado: `resultados/auditoria_monomios_t5_g3.txt`
- Status: `PASSOU`
- Escopo: todos os pares `(y,z)` e soma tripla direta para 10 primos
  `p == 1 mod 4`, de `13` a `101`.

## Red Team

- **Contraexemplo simples:** a prova exige `p == 1 mod 4`; para `p == 3 mod 4`
  a involucao de orbita pode introduzir sinal.
- **Risco de artefato:** reduzido pela auditoria que checa separadamente a
  formula quartica, a parametrizacao da fibra, as duas somas fibradas e a soma
  direta tripla.
- **Explicacao alternativa:** a igualdade nao vem apenas da simetria G, pois
  G3 nao se conecta a G1/G2; ela vem da mesma familia de Legendre vista por
  uma fibra de cross-ratio.
- **Conclusao:** promover G3 a R3 no escopo `p == 1 mod 4`.

## Limitacoes

A prova fecha o bloco `15T5`, mas ainda nao fecha a contabilidade completa da
expansao `c3(Gamma)`: falta consolidar formalmente a soma dos 21 corretivos
com as reparametrizacoes ja validadas.

## Referencias Internas

- `teorias/prova_monomios_t5_g1_g2_v1.md`
- `validacoes/validacao_grupo_afim_15_monomios_t5.py`
- `resultados/validacao_grupo_afim_15_monomios_t5.txt`
- `teorias/prova_momentos_lineares_av_v1.md`
