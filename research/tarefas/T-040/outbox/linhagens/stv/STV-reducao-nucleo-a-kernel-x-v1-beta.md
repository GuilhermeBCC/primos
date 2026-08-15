---
id: STV-reducao-nucleo-a-kernel-x-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/reducao_nucleo_A_kernel_x_v1_beta.md`
> - **digest da origem:** `27bbfec0978f634f…`
> - **o original declara:** *"Status: Resultado experimental forte; prova candidata em aberto."* · *"Nivel de Rigor: R2 beta."*

---
# Reducao do Nucleo Residual `A` pelo Kernel `x`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental forte; prova candidata em aberto.

## Nivel de Rigor

R2 beta.

## Resumo

Um dos oito nucleos da classe residual comum `A(p)` e o kernel:

```txt
x.
```

Nesta reducao, a soma interna em `x` foi calculada explicitamente, restando uma
soma dupla em `u,v`. A validacao mostra que:

```txt
A(p) = -6u(p) - 12.
```

A decomposicao da soma dupla em quatro componentes revelou a forma:

```txt
S0  = sum c d e       = 2
Su  = sum a c d e     = 2
Sv  = sum b c d e     = 2
Suv = sum a b c d e   = 2u(p)
```

com:

```txt
a=chi(u), b=chi(v), c=chi(1-u), d=chi(1-v), e=chi(u-v).
```

Logo:

```txt
A = -(2S0 + 2Su + 2Sv + 3Suv)
  = -(4 + 4 + 4 + 6u)
  = -6u - 12.
```

## Derivacao Computacional

Para o kernel `x`, os termos externos sao:

```txt
chi(u v (1-u)(1-v)(u-v))
+ chi(v (1-u)(1-v)(u-v))
+ chi(u (1-u)(1-v)(u-v)).
```

Como a soma interna e:

```txt
sum_{x notin {0,1,1/u,1/v}} chi(x)
= -(1 + chi(u) + chi(v)),
```

obtem-se:

```txt
A = - sum_{u,v} c d e (ab+a+b)(1+a+b)
  = - sum_{u,v} c d e (2 + 2a + 2b + 3ab).
```

## Validacoes

### Reducao do kernel

- Arquivo: `validacoes/reducao_nucleo_A_kernel_x.py`
- Resultado: `resultados/reducao_nucleo_A_kernel_x.txt`
- Status: `PASSOU`

Checado para:

```txt
p=13,17,29,37,41,53,61,73,89,97,101,109,113,137,149
```

em todos:

```txt
direto = reduzido = soma dupla = -6u-12.
```

### Componentes da soma dupla

- Arquivo: `validacoes/componentes_soma_dupla_kernel_x.py`
- Resultado: `resultados/componentes_soma_dupla_kernel_x.txt`
- Status: `PASSOU_COMO_DECOMPOSICAO_AUXILIAR`

Fórmulas experimentais:

```txt
S0  = 2
Su  = 2
Sv  = 2
Suv = 2u
```

## Red Team

- Possivel contraexemplo: as formulas `S0=Su=Sv=2` e `Suv=2u` podem depender
  de simetrias nao explicitadas ou de bordas removidas.
- Controle executado: a reducao foi testada contra o kernel direto e contra
  `u(p)` em 15 primos.
- Risco remanescente: ainda falta prova formal das quatro somas duplas.
- Conclusao: R2 beta. O alvo formal agora esta bem definido.

## Proximo Passo

Provar as quatro identidades:

```txt
sum cde = 2,
sum acde = 2,
sum bcde = 2,
sum abcde = 2u.
```

A ultima deve ser comparada com a identidade R3 existente `J(p)=2u`; as tres
primeiras parecem ser identidades elementares de somas quadraticas com bordas.

