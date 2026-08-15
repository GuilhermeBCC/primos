---
id: STV-produto-global-primeiro-c4-nao-zero-v1
tipo_documento: avaliacao.veredito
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/produto_global_primeiro_c4_nao_zero_v1.md`
> - **digest da origem:** `ec6670e19647c757…`
> - **o original declara:** *"Status: Resultado experimental local."* · *"Nivel de Rigor: R2 computacional local."*

---
# Produto Global na Primeira Escala com `c4(Gamma_e)>0`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Hipotese

Se a soma positiva total `sum_{d>=1} e_d = prod_i(1+s_i)-1` fosse um agregado estavel, ela poderia continuar fechando modulo `p-5` quando aparecem tuplas all-positive.

## Predicao

Na primeira escala com `c4(Gamma_e)>0`, registrada em `p=97`, o numero de tuplas ordenadas all-positive e:

```txt
N_all_positive = 24*c4(Gamma_e).
```

Logo:

```txt
sum_{d>=1} e_d = 2^14*N_all_positive - |D4|.
```

Como `|D4|=(p-2)(p-3)(p-4)(p-5)`, a parte de dominio e sempre zero modulo `p-5`. A questao real e se `2^14*24*c4(Gamma_e)` tambem e divisivel por `p-5`.

## Criterio de Sucesso

A validacao classifica o agregado se calcula o residuo em `p=97` usando a tabela bruta auditada de `c4(Gamma_e)`.

## Validacao Computacional

- Arquivo: `validacoes/produto_global_primeiro_c4_nao_zero.py`
- Saida: `resultados/produto_global_primeiro_c4_nao_zero.txt`
- CSV: `resultados/produto_global_primeiro_c4_nao_zero.csv`

## Resultado

```txt
p=97
mod=92
c4_gamma_edge_01=70
N_all_positive=24*c4=1680
|D4|=76405080
domain_res=0
all_positive_term_res=8
product_res=8
closes_mod_p_minus_5=False
```

Conclusao: o produto global falha assim que aparece a primeira massa all-positive. O fechamento observado em `p=61,73,89` era efeito da faixa vazia `c4(Gamma_e)=0`.

## Red Team

**Risco de artefato:** esta etapa usa a tabela `tabela_bruta_c4_gamma_k6.csv`; nao reenumera `D4`.

**Risco semantico:** a relacao `N_all_positive=24*c4(Gamma_e)` depende de `D4` ser ordenado e `c4` contar 4-cliques nao ordenadas na vizinhanca comum da aresta `{0,1}`.

**Conclusao permitida:** dizer se o produto global sobrevive ou falha no primeiro caso nao vazio.

**Conclusao proibida:** qualquer promocao de `X_k`, `W_3`, modularidade ou originalidade.

## Proximo Passo

Registrar pivot: nem `e7+e8` nem a soma positiva total sao agregados estaveis para a proxima prova. Uma nova tentativa deve retornar a decomposicoes estruturais com criterio que sobreviva a `p=97`.
