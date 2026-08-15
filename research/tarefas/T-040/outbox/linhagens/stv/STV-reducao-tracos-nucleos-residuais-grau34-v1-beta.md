---
id: STV-reducao-tracos-nucleos-residuais-grau34-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/reducao_tracos_nucleos_residuais_grau34_v1_beta.md`
> - **digest da origem:** `d05502c6b5602d43…`
> - **o original declara:** *"Status: Reducao beta validada computacionalmente."* · *"Nivel de Rigor: R2 beta."*

---
# Reducao por Tracos dos Nucleos Residuais de Grau 3/4

## Autor

Guilherme Farias Lima

## Status

Reducao beta validada computacionalmente.

## Nivel de Rigor

R2 beta.

## Resumo

Esta nota isola o alvo formal dos quatro nucleos residuais ainda abertos:

```txt
x*1-ux*1-vx,
x*1-x*1-ux,
x*1-x*1-vx,
x*1-x*1-ux*1-vx.
```

Cada nucleo foi reduzido a uma soma completa em `x` (traco de curva
cubica/quartica) mais uma correcao de borda. A igualdade global com

```txt
A_x(p)=-6u_p-12
```

passou ate `p=149`.

## Hipotese

Se os quatro nucleos de grau 3/4 nao sao transportes fibra a fibra simples de
`kernel x`, entao a igualdade global deve vir de tracos completos cubicos ou
quarticos somados contra os termos externos.

## Reducao Interna

Para os tres nucleos cubicos:

```txt
K1 = x(1-ux)(1-vx),
K2 = x(1-x)(1-ux),
K3 = x(1-x)(1-vx),
```

a soma restrita em:

```txt
x notin {0,1,1/u,1/v}
```

e:

```txt
sum_restrita(Ki) = sum_completa(Ki) - borda_i.
```

As bordas sao:

```txt
borda_1 = chi((1-u)(1-v)),
borda_2 = chi(v(1-v)(u-v)),
borda_3 = chi(u(1-u)(u-v)).
```

Para o nucleo quartico:

```txt
K4 = x(1-x)(1-ux)(1-vx),
```

todos os pontos proibidos sao zeros do produto. Portanto:

```txt
sum_restrita(K4) = sum_completa(K4).
```

## Resultado Experimental Estrutural

Somando contra os termos externos de cada nucleo:

```txt
contribuicao_restrita = -6u_p - 12.
```

Nos tres nucleos cubicos, a contribuicao completa e sempre:

```txt
contribuicao_completa = -6u_p - 6,
```

e a contribuicao de borda e:

```txt
contribuicao_borda = 6.
```

No nucleo quartico:

```txt
contribuicao_completa = -6u_p - 12,
contribuicao_borda = 0.
```

Essa decomposicao foi observada em todos os 15 primos testados.

## Validacao Computacional

- Arquivo: `validacoes/reducao_tracos_nucleos_residuais_grau34.py`
- Resultado: `resultados/reducao_tracos_nucleos_residuais_grau34.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria checa:

- igualdade ponto a ponto `restrita = completa - borda`;
- total restrito igual a `-6u_p-12`;
- separacao `completa/borda` para cada nucleo.

## Red Team

- **Risco de tautologia:** a igualdade ponto a ponto `restrita=completa-borda`
  e definicional depois de identificar as bordas; o valor novo esta na
  decomposicao agregada `completa=-6u_p-6` e `borda=6`.
- **Risco remanescente:** ainda falta provar as somas completas cubicas e
  quarticas; esta nota apenas isola o alvo formal.
- **Rota simples refutada:** `teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md`
  mostrou que transporte anharmonico simples em `(u,v)` nao explica as fibras.

## Conclusao

Manter como R2 beta. O problema foi reduzido para provar os tracos completos:

```txt
sum_{u,v} outer_i(u,v) * sum_x chi(Ki(x;u,v)).
```

O alvo esperado e:

```txt
cubicos:  -6u_p - 6,
quartico: -6u_p - 12.
```

## Proximo Passo

Identificar os tracos completos cubicos com uma familia de Legendre em
parametro `u/v`, `u`, `v` ou razao cruzada equivalente, e tratar o quartico por
reduzida birracional ou por decomposicao em tracos cubicos.
