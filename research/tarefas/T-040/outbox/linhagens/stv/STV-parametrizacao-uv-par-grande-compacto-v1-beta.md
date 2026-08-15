---
id: STV-parametrizacao-uv-par-grande-compacto-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/parametrizacao_uv_par_grande_compacto_v1_beta.md`
> - **digest da origem:** `525a7f7c15c583c6…`
> - **o original declara:** *"Status: Resultado experimental beta."* · *"Nivel de Rigor: R1."* · *"Status: `PASSOU`"*

---
# Parametrizacao `u=y/x`, `v=z/x` do Par Residual Grande

## Autor

Guilherme Farias Lima

## Status

Resultado experimental beta.

## Nivel de Rigor

R1.

## Resumo

A expansao afim do par residual grande foi reparametrizada por:

```txt
u = y/x,   v = z/x.
```

Com `B=(0,1,x,y,z)`, isto transforma os fatores afins em:

```txt
y   = xu
z   = xv
x-y = x(1-u)
x-z = x(1-v)
y-z = x(u-v)
```

e mantem como fatores lineares em `x`:

```txt
x, 1-x, 1-ux, 1-vx.
```

Assim, cada termo da expansao passa a ter a forma:

```txt
chi(outer(u,v)) * chi(kernel_x(x;u,v)).
```

## Hipotese

Se a rota projetiva do par grande for analoga ao par pequeno, entao a mudanca
`u=y/x`, `v=z/x` deve separar uma parte externa em `u,v` e uma familia pequena
de nucleos em `x`.

## Predicao

A reparametrizacao deve:

1. coincidir exatamente com a soma afim anterior;
2. preservar o cancelamento global;
3. revelar se o cancelamento ocorre fibra a fibra em `(u,v)` ou exige orbitas
   maiores.

## Validacao Computacional

- Arquivo: `validacoes/parametrizacao_uv_par_grande_compacto.py`
- Resultado: `resultados/parametrizacao_uv_par_grande_compacto.txt`
- Entrada: `p=13,17,29,37`
- Status: `PASSOU`

Resumo estrutural:

```txt
termos_uv=90
nucleos_x=15
```

Os 15 nucleos em `x` sao subconjuntos de:

```txt
x, 1-x, 1-ux, 1-vx.
```

Resultado por primo:

```txt
p= 13 uv_sum=0 direct=0 nonzero_fibers=  98 max_abs_fiber=  64 ok=True
p= 17 uv_sum=0 direct=0 nonzero_fibers= 210 max_abs_fiber=  80 ok=True
p= 29 uv_sum=0 direct=0 nonzero_fibers= 642 max_abs_fiber= 120 ok=True
p= 37 uv_sum=0 direct=0 nonzero_fibers=1046 max_abs_fiber= 288 ok=True
```

## Anomalia Detectada

**Contexto:** teste da possibilidade de cancelamento local por fibra `(u,v)`.

**O que era esperado:** se a rota fosse diretamente univariada, muitas fibras
`(u,v)` poderiam zerar individualmente.

**O que foi observado:** a soma total zera, mas a maioria das fibras e nao nula.
Para `p=37`, houve `1046` fibras nao nulas, com valor absoluto maximo `288`.

**Por que isso e estranho:** a reparametrizacao separa bem os nucleos em `x`,
mas nao produz cancelamento local simples.

**Possiveis explicacoes:**

1. O cancelamento ocorre apenas apos somar orbitas de `(u,v)`;
2. A variavel correta nao e simplesmente `(u,v)`, mas uma razao cruzada ou
   classe anharmonica;
3. Ha uma identidade de soma dupla que nao se decompoe fibra a fibra.

**Teste para distinguir:** agrupar os valores das fibras pela acao de
permutacao dos tres vertices moveis e por invariantes de razao cruzada.

**Nivel:** anomalia significativa para a estrategia de prova local.

## Red Team

- Possivel contraexemplo: erro de dominio por pontos proibidos `x=0,1,1/u,1/v`.
- Controle executado: a soma em `u,v,x` foi comparada contra a soma afim direta.
- Resultado do controle: `direct == uv_sum == 0` em todos os primos testados.
- Conclusao: a parametrizacao esta correta como mudanca de variaveis, mas a
  prova nao deve buscar cancelamento fibra a fibra em `(u,v)`.

## Limitacoes

Esta nota nao prova o cancelamento do par residual grande. Ela apenas identifica
uma forma intermediaria:

- `90` termos continuam presentes;
- os nucleos em `x` caem para `15`;
- o cancelamento e global, nao local em `(u,v)`.

## Proximo Passo

Agrupar as fibras `(u,v)` por simetrias projetivas. O teste minimo e calcular a
acao induzida pelas permutacoes de `x,y,z` sobre `(u,v)` e medir se as somas
por orbitas zeram ou reduzem a uma variavel de razao cruzada.

