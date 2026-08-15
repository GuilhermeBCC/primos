---
id: STV-irregularidade-gamma-kovacikova-v1-beta
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/irregularidade_gamma_kovacikova_v1_beta.md`
> - **digest da origem:** `f02054a479762896…`
> - **o original declara:** *"Status: Inconclusivo."* · *"Nivel de Rigor: R1."* · *"Status: `INCONCLUSIVO`"*

---
# Irregularidade de Gamma versus Coordenadas de Kovacikova - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Inconclusivo.

## Nivel de Rigor

R1.

## Resumo

Depois que o red team refutou a rota direta "`Gamma=N(0) cap N(1)` e fortemente regular", a proxima pergunta natural era se a falha de regularidade forte podia ser medida por invariantes simples e explicada pelos mesmos termos aritmeticos `p,u,T5`, ou pela direcao transversal dos parametros livres de Kovacikova.

Esta nota registra o primeiro teste. Foram medidos:

```txt
variancia numeradora dos graus internos de Gamma
variancia numeradora de vizinhos comuns em pares adjacentes de Gamma
variancia numeradora de vizinhos comuns em pares nao-adjacentes de Gamma
suporte das tres distribuicoes acima
coordenada transversal K14 + 6*K14_plus_edge - 2*K23
```

Nenhuma dessas metricas fechou exatamente na base `p,u,T5` fora da amostra.

## Hipotese Testada

Se a obstrucao que faz `Gamma` nao ser SRG for a mesma informacao aritmetica capturada por `u` e `T5`, entao uma metrica simples de irregularidade de `Gamma` deve ajustar exatamente em uma base pequena:

```txt
1, p, p^2, p^3, p^4, p^5,
u, p*u, p^2*u,
T5, p*T5, p^2*T5.
```

Tambem foi testada a coordenada transversal:

```txt
transversal_K = K14 + 6*K14_plus_edge - 2*K23.
```

Ela e transversal ao plano de combinacoes lineares que ja separou `u` e `T5`.

## Validacao Computacional

- Arquivo: `validacoes/validacao_irregularidade_gamma_vs_kovacikova.py`
- Resultado: `resultados/validacao_irregularidade_gamma_vs_kovacikova.txt`
- Entrada: 23 primos `p == 1 mod 4`, de `13` a `241`
- Metodo: contagem direta de `Gamma`, graus internos, vizinhos comuns e parametros induzidos de Kovacikova; ajuste racional treinado nos 12 primeiros primos e validado nos 11 restantes.
- Status: `INCONCLUSIVO`

## Resultado

Todas as metricas testadas falharam no teste fora da amostra:

```txt
degree_var_numer: falhou
edge_common_var_numer: falhou
nonedge_common_var_numer: falhou
degree_support: falhou
edge_common_support: falhou
nonedge_common_support: falhou
transversal_K: falhou
```

Portanto, a falha de regularidade forte de `Gamma` nao foi explicada por esta primeira bateria de metricas simples.

## Red Team

**Contraexemplo simples:** ja em `p=37`, `Gamma` nao e regular, mas a variancia de graus nao fecha na base aritmetica testada.

**Risco de artefato:** baixo para a conclusao negativa local. As metricas sao contagens inteiras diretas. O risco principal e a escolha da metrica, nao a implementacao.

**Explicacao alternativa:** a obstrucao de `Gamma` pode nao ser uma estatistica agregada simples. Pode estar em uma distribuicao completa, em uma soma ponderada por caracteres, ou em uma coordenada de associacao ainda nao identificada.

**Conclusao:** nao promover a rota "irregularidade simples de Gamma explica `u/T5`". Manter a busca por uma metrica canonicamente derivada.

## Limitacoes

1. O teste usa apenas agregados grosseiros; distribuicoes completas nao foram comparadas por transformadas.
2. A coordenada transversal `K14+6E-2B` pode conter parte polinomial de grau maior ou outro invariante nao incluido na base.
3. O teste nao prova que `Gamma` nao tem uma estatistica aritmetica explicativa; apenas refuta esta bateria simples.

## Proximo Passo

1. Comparar as distribuicoes completas de graus/vizinhos comuns por transformada de momentos, nao apenas variancias.
2. Testar uma base ampliada que inclua a direcao transversal residual como variavel independente, em vez de tentar explicá-la por `p,u,T5`.
3. Procurar dupla contagem para `T5_linear = E + 2A + 4B`, pois essa rota sobreviveu melhor que a rota de irregularidade agregada de `Gamma`.
