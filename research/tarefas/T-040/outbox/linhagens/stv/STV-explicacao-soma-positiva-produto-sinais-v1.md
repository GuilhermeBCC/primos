---
id: STV-explicacao-soma-positiva-produto-sinais-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/explicacao_soma_positiva_produto_sinais_v1.md`
> - **digest da origem:** `252f97fe15671ec6…`
> - **o original declara:** *"Status: Resultado experimental local."* · *"Nivel de Rigor: R2 computacional local."*

---
# Explicacao da Soma Positiva Total por Produto de Sinais

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Hipotese

O agregado sobrevivente apos o contraexemplo `p=61` nao e `e7+e8`, mas a soma de todos os graus positivos:

```txt
sum_{d>=1} e_d(s_1,...,s_14).
```

Como

```txt
sum_{d>=1} e_d = prod_i(1+s_i)-1,
```

o fechamento modulo `p-5` pode ser uma identidade elementar de sinais, nao um fenomeno modular.

## Predicao

Estratificando os pontos de `D4` por `(zeros, negativos)`:

- se `negativos > 0`, entao algum fator `1+s_i` e zero, logo a contribuicao e `-1`;
- se `negativos = 0`, entao todos os sinais nao nulos sao `+1`, e a contribuicao e `2^(14-zeros)-1`.

Essa regra deve reproduzir `all_positive_res=0` em `p=61,73,89`.

## Criterio de Sucesso

A validacao passa se a soma estratificada por essa regra reproduzir residuo zero modulo `p-5` em `p=61,73,89`.

## Criterio de Fracasso

A hipotese falha se a decomposicao por produto global nao reproduzir `all_positive_res=0` nos CSVs ja auditados.

## Validacao Computacional

- Arquivo: `validacoes/explicacao_soma_positiva_produto_sinais.py`
- Saida: `resultados/explicacao_soma_positiva_produto_sinais.txt`
- CSV: `resultados/explicacao_soma_positiva_produto_sinais.csv`

## Resultado

```txt
p=61: total=-10923024, total_res=0
p=73: total=-23319240, total_res=0
p=89: total=-53421480, total_res=0
```

Em todos os tres primos auditados, todos os padroes observados tinham:

```txt
zeros = 0
negativos > 0
```

Como o dominio `D4` remove `0`, `1` e diagonais, os 14 fatores nao zeram. Como ainda nao ha tuplas com todos os 14 sinais positivos nesses primos, cada ponto contribui:

```txt
prod_i(1+s_i)-1 = -1.
```

Logo:

```txt
sum_{d>=1} e_d = -|D4| = -(p-2)(p-3)(p-4)(p-5),
```

e o fechamento modulo `p-5` e tautologico nesses primos.

Conclusao: a soma positiva total nao e um novo sinal modular em `p=61,73,89`; e uma identidade elementar de dominio enquanto `c4(Gamma_e)=0`.

## Red Team

**Risco de artefato:** a etapa usa CSVs de padroes ja auditados; nao reenumera `D4`.

**Risco semantico:** explicar `sum_{d>=1} e_d` por produto de sinais pode ser tautologico. Isso e aceitavel aqui: o objetivo e justamente separar identidade elementar de qualquer claim modular.

**Conclusao permitida:** a soma positiva total e explicada pela avaliacao global `prod_i(1+s_i)-1` nos primos testados.

**Conclusao proibida:** promover formula modular, `X_k`, `W_3` ou originalidade.

## Proximo Passo

Testar a primeira escala com tuplas all-positive (`c4(Gamma_e)>0`, registrada anteriormente em `p=97`) por formula de incidencia/contagem existente, antes de qualquer nova interpretacao modular.
