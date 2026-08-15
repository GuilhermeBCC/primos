---
id: STV-expansao-afim-par-grande-compacto-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/expansao_afim_par_grande_compacto_v1_beta.md`
> - **digest da origem:** `ffb9d16087446a1b…`
> - **o original declara:** *"Status: Resultado experimental beta."* · *"Nivel de Rigor: R1."* · *"Status: `PASSOU`"*

---
# Expansao Afim do Par Residual Grande Compacto

## Autor

Guilherme Farias Lima

## Status

Resultado experimental beta.

## Nivel de Rigor

R1.

## Resumo

A forma compacta do par residual grande,

```txt
F(B)=K5(B)*(sum_brooms chi(T) - 2 sum_wedges chi(W)),
```

foi normalizada em coordenadas afins fixando dois vertices em `0,1`.
Para `B=(0,1,x,y,z)`, a expressao se expande em caracteres quadraticos dos
nove fatores:

```txt
x, y, z, 1-x, 1-y, 1-z, x-y, x-z, y-z.
```

Como `p == 1 mod 4`, a aresta fixa `(0,1)` contribui `chi(-1)=1` e desaparece
da expressao.

## Hipotese

Se a compressao por brooms e wedges esta correta, entao `F(0,1,x,y,z)` deve ser
reescrita exatamente como uma soma finita de suportes de fatores lineares
afins. Essa expansao deve concordar ponto a ponto com a avaliacao direta da
forma compacta.

## Predicao

A expansao por suportes deve:

1. recuperar os `60` termos de brooms com coeficiente `+1`;
2. recuperar os `30` termos de wedges com coeficiente `-2`;
3. coincidir com a avaliacao direta para toda tripla ordenada distinta
   `(x,y,z)`;
4. preservar o cancelamento da soma afim nas escalas pequenas.

## Validacao Computacional

- Arquivo: `validacoes/expansao_afim_par_grande_compacto.py`
- Resultado: `resultados/expansao_afim_par_grande_compacto.txt`
- Entrada: `p=13,17,29,37`
- Status: `PASSOU`

Resumo da expansao:

```txt
brooms=60 wedges=30
suportes_nao_nulos=90
classes_s3=21
graus={5: 36, 6: 24, 7: 24, 8: 6}
coeficientes={-2: 30, 1: 60}
```

A validacao ponto a ponto passou:

```txt
p= 13 match=True affine_sum=0 ok=True
p= 17 match=True affine_sum=0 ok=True
p= 29 match=True affine_sum=0 ok=True
p= 37 match=True affine_sum=0 ok=True
```

## Estrutura Encontrada

A expansao ainda tem `90` termos, mas eles se organizam em `21` classes sob
permutacao das variaveis `x,y,z`. Isso reduz o proximo problema de uma lista de
monomios soltos para classes afins simetricas.

Distribuicao por grau:

- grau 5: `36` suportes;
- grau 6: `24` suportes;
- grau 7: `24` suportes;
- grau 8: `6` suportes.

## Red Team

- Possivel contraexemplo: erro de sinal vindo de fatores como `0-x`, `x-y` ou
  da aresta fixa `(0,1)`.
- Controle executado: a expansao foi comparada ponto a ponto contra a forma
  compacta original em todas as triplas ordenadas nas escalas testadas.
- Risco remanescente: a organizacao em 21 classes `S_3` ainda nao prova
  cancelamento; ela pode apenas tornar visivel uma simetria global.
- Conclusao: manter R1 beta.

## Limitacoes

Esta nota nao fornece ainda uma variavel de razao cruzada, nao reduz a soma a
uma familia univariada e nao prova `00bb+00ff=0`. O ganho e estrutural:
substitui a expressao compacta por uma expansao afim auditada.

## Proximo Passo

Agrupar as 21 classes por invariantes projetivos. O teste minimo e aplicar uma
mudanca de variaveis como:

```txt
u = y/x,  v = z/x
```

ou uma coordenada de razao cruzada derivada de `(0,1,x,y,z)`, e verificar se as
classes se separam em somas univariadas ou em blocos com cancelamento por
Legendre.

