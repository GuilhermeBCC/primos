---
id: STV-pivot-e7-produto-global-pos-p97-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/pivot_e7_produto_global_pos_p97_v1.md`
> - **digest da origem:** `06fe5d6ba6def363…`
> - **o original declara:** *"Status: Pivot experimental."* · *"Nivel de Rigor: R2 computacional local."*

---
# Pivot apos Falha de `e7+e8` e Produto Global

## Autor

Guilherme Farias Lima

## Status

Pivot experimental.

## Nivel de Rigor

R2 computacional local.

## Resumo

As duas rotas testadas apos o diagnostico do grau `7` nao sobrevivem aos holdouts maiores:

1. `e7+e8` falha em `p=61,73,89`.
2. `sum_{d>=1} e_d = prod_i(1+s_i)-1` fecha em `p=61,73,89` apenas porque `c4(Gamma_e)=0`, e falha em `p=97`, primeiro caso com `c4(Gamma_e)>0`.

Portanto, nenhuma das duas deve ser usada como alvo de prova, formula ou ponte para `X_k/W_3`.

## Evidencia

### Rota `e7+e8`

```txt
p=61: e7+e8_res=40 mod 56
p=73: e7+e8_res=40 mod 68
p=89: e7+e8_res=60 mod 84
```

Arquivos:

```txt
resultados/contra_auditoria_p61_e7_e8.txt
resultados/classificacao_excecoes_agregados_e7.txt
```

### Rota Produto Global

Em `p=61,73,89`:

```txt
sum_{d>=1}e_d = -|D4|
```

porque todos os padroes observados tinham `zeros=0` e `negs>0`.

Em `p=97`:

```txt
c4(Gamma_e)=70
N_all_positive=24*c4=1680
2^14*N_all_positive-|D4| = 8 mod 92
```

Arquivos:

```txt
resultados/explicacao_soma_positiva_produto_sinais.txt
resultados/produto_global_primeiro_c4_nao_zero.txt
```

## Pivotagem Necessaria

**Abordagem atual:** procurar fechamento modular em agregados de graus `e7+e8` ou em `sum_{d>=1}e_d`.

**Problema detectado:** `e7+e8` nao fecha em primos maiores; `sum_{d>=1}e_d` so fecha na faixa vazia `c4=0`.

**Evidencia:** contraexemplos `p=61,73,89` para `e7+e8`; contraexemplo `p=97` para produto global.

**Conclusao:** pivotar. Essas quantidades ficam marcadas como refutadas/tautologicas no estado atual.

**Novo caminho recomendado:** antes de nova busca de formula, definir um criterio estrutural que:

- sobreviva a `p=97`;
- nao seja apenas fator de dominio;
- nao dependa de `c4(Gamma_e)=0`;
- tenha interpretacao combinatoria independente de `X_k/W_3`.

## Gate para Proximas Tentativas

Qualquer novo agregado candidato deve ser testado no minimo em:

```txt
p = 61, 73, 89, 97
```

e deve declarar:

- valor modulo `p-5`;
- se usa ou remove explicitamente `|D4|`;
- dependencia de `c4(Gamma_e)`;
- status em `p=97`.

Se falhar em `p=97`, a rota deve ser marcada como `PIVOT` ou `R0`, nao como hipotese promissora.

## Red Team

**Contraexemplo simples:** `p=97` para qualquer agregado que so funcionava por `c4=0`.

**Risco de artefato:** parte da analise usa tabelas ja auditadas, nao reenumera todos os pontos para `p=97`; isso e suficiente para pivot operacional, mas nao para prova formal.

**Explicacao alternativa:** os fechamentos anteriores eram efeitos de dominio e faixa vazia, nao aritmetica nova.

**Conclusao:** manter `X_k/W_3` bloqueados e retornar a criterios estruturais mais fortes.

## Proximo Passo

Auditar candidatos simples que removem explicitamente contribuicoes triviais (`|D4|`, massa all-positive) e verificar se sobra algo nao tautologico em `p=97`.
