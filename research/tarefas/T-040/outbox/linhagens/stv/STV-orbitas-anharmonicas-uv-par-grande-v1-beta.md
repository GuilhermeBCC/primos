---
id: STV-orbitas-anharmonicas-uv-par-grande-v1-beta
tipo_documento: formal.contraexemplo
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/orbitas_anharmonicas_uv_par_grande_v1_beta.md`
> - **digest da origem:** `c610bfec0ec0c2f7…`
> - **o original declara:** *"Status: Resultado experimental negativo."* · *"Nivel de Rigor: R1."* · *"Status: `REFUTOU_CLASSE_ANHARMONICA_SIMPLES`"*

---
# Classes Anharmonicas em `uv` do Par Residual Grande

## Autor

Guilherme Farias Lima

## Status

Resultado experimental negativo.

## Nivel de Rigor

R1.

## Resumo

Apos a falha do cancelamento por orbitas `S_3` simples em `(u,v)`, foi testado
um agrupamento maior pela classe anharmonica da razao cruzada:

```txt
lambda = cr(0,1;u,v) = u(1-v)/(v(1-u)).
```

Esse agrupamento reduz drasticamente o numero de blocos, mas ainda nao zera
localmente.

## Hipotese

Se o cancelamento global do par residual grande dependesse apenas da classe
projetiva de `0,1,u,v`, entao a soma das fibras deveria zerar em cada classe
anharmonica de `lambda`.

## Validacao Computacional

- Arquivo: `validacoes/orbitas_anharmonicas_uv_par_grande.py`
- Resultado: `resultados/orbitas_anharmonicas_uv_par_grande.txt`
- Status: `REFUTOU_CLASSE_ANHARMONICA_SIMPLES`

Resumo:

```txt
p= 13 classes=3 total=0 nonzero_classes=3 max_abs_class=960
p= 17 classes=3 total=0 nonzero_classes=3 max_abs_class=2112
p= 29 classes=5 total=0 nonzero_classes=5 max_abs_class=1920
p= 37 classes=7 total=0 nonzero_classes=5 max_abs_class=4800
```

## Anomalia Detectada

**Contexto:** agrupamento por classe anharmonica de `cr(0,1;u,v)`.

**O que era esperado:** a classe anharmonica poderia ser a unidade local de
cancelamento, como no par pequeno a razao cruzada foi decisiva.

**O que foi observado:** a soma total zera, mas as classes anharmonicas
permanecem nao nulas.

**Por que isso e estranho:** a reducao para poucas classes e forte, mas o
cancelamento ainda exige interacao entre classes.

**Possiveis explicacoes:**

1. A variavel correta envolve os cinco pontos originais, nao apenas `0,1,u,v`;
2. O cancelamento vem de uma identidade de soma dupla em `u,v`;
3. A ordem correta e somar primeiro em `x` por nucleo e so depois buscar uma
   transformacao de Legendre.

**Teste para distinguir:** decompor a contribuicao total pelos 15 nucleos em
`x` e verificar quais nucleos ja zeram, quais cancelam em pares e quais exigem
soma dupla.

## Red Team

- A rota "fibra `(u,v)` -> classe anharmonica simples -> zero local" foi
  refutada.
- O resultado nao refuta uma prova por troca de ordem da soma nem por uma
  razao cruzada de cinco pontos.

## Proximo Passo

Analisar os 15 nucleos em `x` separadamente. A pergunta testavel e:

```txt
quais nucleos contribuem para a soma total, e quais cancelam antes da soma em
u,v?
```

