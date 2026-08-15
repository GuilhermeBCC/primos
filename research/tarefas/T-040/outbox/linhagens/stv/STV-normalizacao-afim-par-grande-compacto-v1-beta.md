---
id: STV-normalizacao-afim-par-grande-compacto-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/normalizacao_afim_par_grande_compacto_v1_beta.md`
> - **digest da origem:** `58712e1ce358f4cf…`
> - **o original declara:** *"Status: Resultado experimental beta."* · *"Nivel de Rigor: R1."* · *"Status: `PASSOU`"*

---
# Normalizacao Afim do Par Residual Grande Compacto

## Autor

Guilherme Farias Lima

## Status

Resultado experimental beta.

## Nivel de Rigor

R1.

## Resumo

A forma compacta do par residual grande `00bb+00ff`,

```txt
F(B) = K5(B) * (sum_brooms chi(T) - 2 sum_wedges chi(W)),
```

foi testada contra a normalizacao afim que fixa dois vertices em `0,1`.
Como `F` e simetrica em 5 vertices e invariante por transformacoes afins em
`p == 1 mod 4`, a soma nao ordenada sobre 5-conjuntos deve satisfazer:

```txt
120 * S_unordered(p) = p(p-1) * R_affine_ordered(p),
```

onde `R_affine_ordered` soma `F(0,1,x,y,z)` sobre triplas ordenadas distintas
`x,y,z notin {0,1}`.

## Hipotese

Se a compressao `K5*(sum_brooms - 2*sum_wedges)` representa corretamente o par
residual grande e preserva simetria afim, entao a normalizacao por dois pontos
fixos deve fechar exatamente pelo fator `120/(p(p-1))`.

## Predicao

Para primos `p == 1 mod 4`, espera-se:

```txt
120*S_unordered - p(p-1)*R_affine_ordered = 0.
```

Como as validacoes anteriores indicam cancelamento do par residual grande nas
escalas pequenas, tambem se espera `S_unordered=0` e `R_affine_ordered=0` nos
primos testados.

## Validacao Computacional

- Arquivo: `validacoes/normalizacao_afim_par_grande_compacto.py`
- Resultado: `resultados/normalizacao_afim_par_grande_compacto.txt`
- Entrada: `p=13,17,29,37`
- Status: `PASSOU`

Resultado observado:

```txt
p= 13 unordered=     0 affine_ordered=      0 rel=    0 ok=True
p= 17 unordered=     0 affine_ordered=      0 rel=    0 ok=True
p= 29 unordered=     0 affine_ordered=      0 rel=    0 ok=True
p= 37 unordered=     0 affine_ordered=      0 rel=    0 ok=True
```

## Red Team

- Possivel contraexemplo: erro de fator por mistura entre subconjuntos nao
  ordenados, pares afins ordenados e triplas ordenadas.
- Risco de artefato: baixo para o fator, pois a relacao e uma contagem de
  orbitas afins; medio para o cancelamento, pois ainda foi testado em escala
  pequena.
- Explicacao alternativa: a soma pode zerar por simetria global sem admitir uma
  reducao univariada do tipo Legendre.
- Conclusao: manter como R1 beta. A normalizacao esta auditada, mas o par
  grande ainda nao esta provado.

## Limitacoes

Esta nota nao reduz a soma em `x,y,z`, nao identifica razao cruzada efetiva e
nao fornece prova formal do cancelamento de `00bb+00ff`. Ela apenas fixa o
fator correto para a proxima parametrizacao.

## Proximo Passo

Expandir `F(0,1,x,y,z)` em coordenadas afins, agrupar por invariantes
projetivos e testar se alguma troca de variaveis reduz a soma a uma familia
univariada, como ocorreu no par residual pequeno.

