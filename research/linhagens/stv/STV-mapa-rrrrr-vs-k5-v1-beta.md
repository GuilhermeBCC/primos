---
id: STV-mapa-rrrrr-vs-k5-v1-beta
tipo_documento: sintese.nota_tecnica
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_rrrrr_vs_k5_v1_beta.md`
> - **digest da origem:** `e055722ab124dba2…`
> - **o original declara:** *"Status: Resultado experimental / nota tecnica beta."* · *"Nivel de Rigor: R1."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validacao_rrrrr_vs_k5.py

---
# Mapa estrutural beta - palavras RRRRR versus K_5(P_p)

Autor intelectual da frente: Guilherme Farias Lima.

## Status

Resultado experimental / nota tecnica beta.

## Nivel de Rigor

R1.

## Resumo

Esta nota separa dois objetos que podem ser confundidos na busca bibliografica:

1. palavras consecutivas de residuos quadraticos de comprimento 5;
2. `5`-cliques no grafo de Paley `P_p`.

A referencia Buchaev-Tsfasman 2026 cobre o primeiro objeto. A formula do lab para `c_3(Gamma)` e `K_5(P_p)` cobre o segundo.

## Definicoes

Seja `chi` o simbolo de Legendre modulo um primo `p == 1 mod 4`.

### Palavra consecutiva RRRRR

Conta valores `a` tais que:

```txt
chi(a) = chi(a+1) = chi(a+2) = chi(a+3) = chi(a+4) = 1,
```

com `a,a+1,...,a+4` no intervalo usado para a palavra de residuos em `F_p^*`.

Este e um problema de uma variavel e cinco fatores lineares em progressao aritmetica fixa.

### K_5(P_p)

Conta subconjuntos nao ordenados `{v_1,...,v_5}` tais que:

```txt
chi(v_i - v_j) = 1
```

para todo par `i != j`.

Depois de fixar uma aresta por translacao e escala, o problema usado no lab e:

```txt
Gamma = {x in F_p : chi(x)=1 e chi(x-1)=1}
c_3(Gamma) = numero de triangulos em Gamma.
```

Nesse modelo, as variaveis livres `x,y,z` satisfazem:

```txt
chi(x), chi(x-1), chi(y), chi(y-1), chi(z), chi(z-1),
chi(x-y), chi(x-z), chi(y-z) = 1.
```

Este e um problema de tres variaveis e nove fatores de diferencas.

## Predicao

Se os objetos fossem equivalentes, as contagens pequenas teriam alguma igualdade natural apos normalizacao simples. Espera-se observar diferencas porque:

- `RRRRR` fixa as posicoes relativas como `{0,1,2,3,4}`;
- `K_5(P_p)` soma sobre todas as configuracoes de cinco pontos com todas as diferencas quadraticas;
- `c_3(Gamma)` fixa a aresta `{0,1}` e conta triangulos na vizinhanca comum.

## Validacao Computacional

- Arquivo: `validacoes/validacao_rrrrr_vs_k5.py`
- Resultado: `resultados/validacao_rrrrr_vs_k5.txt`
- Comando:

```txt
python validacoes/validacao_rrrrr_vs_k5.py
```

Saida resumida:

```txt
p | N_RRRRR_consecutivo | K5(P_p) | c3(Gamma)
13 | 0 | 0 | 0
17 | 0 | 0 | 0
29 | 0 | 0 | 0
37 | 0 | 0 | 0
41 | 0 | 205 | 5
53 | 0 | 1378 | 20
61 | 2 | 1830 | 20
73 | 0 | 5256 | 40
```

Status: `PASSOU`.

O teste tambem rechecou a normalizacao:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/40
```

sem falhas nos primos testados.

## Red Team

**Contraexemplo simples:** `p=41` tem `N_RRRRR=0`, mas `K_5(P_p)=205` e `c_3(Gamma)=5`.

**Risco de artefato:** baixo para a distincao estrutural, pois as duas contagens usam definicoes diretas e a normalizacao `K_5/c_3` ja foi red-teamada em arquivo separado.

**Limite:** o teste nao valida as formulas de Buchaev-Tsfasman 2026 nem a formula fechada `S_512`; ele apenas separa objetos.

**Conclusao:** Buchaev-Tsfasman 2026 deve ser citado como estado da arte adjacente em padroes consecutivos de comprimento 5, nao como precedencia direta para `K_5(P_p)`.

## Proximo Passo

Buscar precedencia por configuracoes de cinco pontos arbitrarios com diferencas par-a-par quadraticas, usando termos:

```txt
five points pairwise square differences
complete graph quadratic residue difference
Paley graph 5-cliques
cyclotomic numbers five pairwise differences
```
