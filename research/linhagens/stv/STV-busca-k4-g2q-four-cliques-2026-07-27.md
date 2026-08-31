---
id: STV-busca-k4-g2q-four-cliques-2026-07-27
tipo_documento: avaliacao.auditoria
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md`
> - **digest da origem:** `5417ccf52e7a9b3e…`
> - **o original declara:** *"Status: Busca bibliografica parcial, com equivalencia estrutural localizada."* · *"Nivel de Rigor: R1 bibliografico/computacional."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_k4_g2q_equivalencia_k5.py

---
# Busca `K_4(G_2(q))` e four cliques em subgrafo de residuos quadraticos

## Autor

Guilherme Farias Lima

## Status

Busca bibliografica parcial, com equivalencia estrutural localizada.

## Nivel de Rigor

R1 bibliografico/computacional.

## Objetivo

Verificar se a literatura formula o mesmo objeto que a cadeia local:

```txt
S_512 -> c_3(Gamma) -> K_5(P_p)
```

em linguagem alternativa:

```txt
K_4(G_2(q))
```

onde `G_2(q)` e o subgrafo induzido do grafo de Paley nos quadrados nao nulos.

## Fonte localizada

Fonte web consultada:

```txt
Atanasov, Budden, Huyck, Wage.
On certain induced subgraphs of Paley graphs.
URL: https://studylib.net/doc/10526088/on-certain-induced-subgraphs-of-paley-graphs
```

A fonte define `G_k(q)` como subgrafo induzido do grafo de Paley `G(q)` nos
residuos `k`-esimos. Para `k=2`, `G_2(q)` e o subgrafo induzido nos quadrados
nao nulos.

## Equivalencia estrutural

A fonte registra a relacao geral:

```txt
K_{n+1}(G) = q/(n+1) K_n(G_2)
```

para o grafo de Paley `G=G(q)`.

Especializando `n=4`:

```txt
K_5(P_q) = q/5 K_4(G_2(q)).
```

Portanto:

```txt
K_4(G_2(q)) = 5K_5(P_q)/q.
```

Essa equivalencia e relevante para precedencia porque uma formula historica
para `K_4(G_2(q))` seria imediatamente uma formula para `K_5(P_q)`.

## Comparacao com a normalizacao local

Do lab:

```txt
K_5(P_p)=p(p-1)S_512/122880.
```

Logo a equivalencia acima implica:

```txt
K_4(G_2(p)) = 5(p-1)S_512/122880
            = (p-1)S_512/24576.
```

Como:

```txt
S_512 = 3072c_3(Gamma),
```

tambem:

```txt
K_4(G_2(p)) = (p-1)c_3(Gamma)/8.
```

## O que a fonte resolve

1. Ela fornece uma precedencia estrutural para a reducao:

```txt
K_5(P_q) <-> K_4(G_2(q)).
```

2. Ela confirma que buscar `K_4(G_2(q))` e uma rota correta de precedencia
   alternativa.

## O que a fonte nao resolve

1. A fonte consultada nao forneceu, nesta busca, uma formula fechada explicita
   para `K_4(G_2(q))`.
2. A fonte nao menciona `S_512`, `c_3(Gamma)` ou `T5(p)`.
3. A equivalencia estrutural nao prova que a formula local ja estava na
   literatura.

Conclusao permitida:

```txt
Ha precedencia estrutural para reduzir `K_5(P_q)` a `K_4(G_2(q))`.
```

Conclusao proibida:

```txt
A formula `S_512/c_3/T5` foi encontrada na literatura.
```

## Validacao local

- Arquivo: `validacoes/auditoria_k4_g2q_equivalencia_k5.py`
- Resultado: `resultados/auditoria_k4_g2q_equivalencia_k5.txt`
- Status esperado: `PASSOU`

A validacao conta diretamente `K_4(G_2(p))` e compara com:

```txt
5K_5(P_p)/p
```

e com:

```txt
(p-1)S_512/24576.
```

## Proximo passo

Buscar uma fonte externa que conte `K_4(G_2(q))` explicitamente, usando termos:

```txt
four cliques in G_2(q)
4-cliques induced subgraph Paley nonzero squares
K_4(G_2(q))
complete subgraphs of G_2(q)
```

Se uma formula for localizada, comparar normalizacao, orientacao e parametros
aritmeticos contra `u_p` e `T5(p)`.
