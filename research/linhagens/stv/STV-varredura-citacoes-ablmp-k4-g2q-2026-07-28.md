---
id: STV-varredura-citacoes-ablmp-k4-g2q-2026-07-28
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md`
> - **digest da origem:** `9ddcbfc4180f5d9f…`
> - **o original declara:** *"Status: Varredura bibliografica parcial com red team de notacao."* · *"Nivel de Rigor: R1 bibliografico/documental."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Varredura de citacoes e fontes derivadas de ABLMP para `K_4(G_2(q))`

## Autor

Guilherme Farias Lima

## Status

Varredura bibliografica parcial com red team de notacao.

## Nivel de Rigor

R1 bibliografico/documental.

## Objetivo

Buscar trabalhos derivados ou adjacentes a:

```txt
Atanasov, Budden, Lambert, Murphy, Penland.
On Certain Induced Subgraphs of Paley Graphs.
```

que estendam a enumeracao:

```txt
K_3(G_2(q))
```

para:

```txt
K_4(G_2(q)).
```

Na notacao ABLMP, `G_2(q)` e o subgrafo induzido do grafo de Paley nos quadrados
nao nulos. Esse e o objeto equivalente a `K_5(P_q)` pela relacao:

```txt
K_5(P_q)=q/5 K_4(G_2(q)).
```

## Fontes consultadas

### 1. Pagina de Mark Budden

URL:

```txt
https://agora.cs.wcu.edu/~mbudden/
```

Resultado: a pagina lista o artigo ABLMP:

```txt
On Certain Induced Subgraphs of Paley Graphs, Acta Universitatis Apulensis 40
(2014), 51-65.
```

Tambem lista trabalhos adjacentes como `Enumeration of Triangles in Quartic
Residue Graphs`, `Dirichlet Character Difference Graphs` e `Character
Difference Digraphs over Finite Fields`.

Nenhum item localizado nesta pagina indicou explicitamente uma formula para:

```txt
K_4(G_2(q))
```

na notacao ABLMP.

### 2. ResearchGate: Bhowmik-Barman

URL:

```txt
https://www.researchgate.net/publication/347441764_On_a_Paley_graph-type_graph_on_mathbbZ_n
```

Resultado: a pagina cita ABLMP nas referencias e tambem registra
Dawsey-McCarthy 2021 como fonte para complete subgraphs de ordem `3` e `4` em
grafos de Paley generalizados.

Essa fonte e relevante como mapa de citacoes, mas nao fornece nesta busca uma
formula para `K_4(G_2(q))` no sentido ABLMP.

### 3. Gallo-Videla 2023

URL:

```txt
https://www.researchgate.net/publication/369090602_Number_of_cliques_of_Paley-type_graphs_over_finite_commutative_local_rings
```

Resultado: a fonte reduz contagens de cliques em aneis locais a contagens em
grafos de Paley generalizados `Γ(k,q)` e afirma usar numeros conhecidos de
cliques para:

```txt
k = 2,3,4
ell = 3,4.
```

Ela cita formulas conhecidas para:

```txt
K_ell(Γ(2,q)), ell=3,4
K_ell(Γ(k,q)), ell=3,4
```

Mas aqui `Γ(2,q)` e o grafo de Paley completo em `F_q`, nao o subgrafo induzido
nos quadrados nao nulos de ABLMP.

### 4. MaRDI: Brouwer-Martin 2022

URL:

```txt
https://portal.mardi4nfdi.de/wiki/Publication%3A2123305
```

Resultado: a pagina de `Triple intersection numbers for the Paley graphs`
registra recomendações/citacoes relacionadas, incluindo ABLMP, e descreve o tema
como strongly regular graph, finite field, quadratic residue e triple
intersection number.

Isso permanece adjacente a intersecoes de vizinhos em Paley, mas nao fornece
formula para `K_4(G_2(q))` nesta varredura.

## Red Team de Notacao

Ha uma colisao perigosa:

```txt
ABLMP:       G_2(q) = subgrafo induzido nos quadrados nao nulos.
Dawsey-McCarthy/Gallo-Videla: Γ(2,q) ou G_2(q) = grafo de Paley completo em F_q.
```

Portanto:

```txt
K_4(Γ(2,q))
```

em Dawsey-McCarthy/Gallo-Videla e uma formula para `K_4(P_q)`, nao para:

```txt
K_4(G_2(q) induzido nos quadrados).
```

Essa distincao impede usar as formulas de complete subgraphs de ordem `4` em
grafos de Paley generalizados como precedencia direta para a formula local de
`K_5(P_q)`.

## Conclusao permitida

```txt
A varredura localizou fontes adjacentes e uma colisao de notacao relevante, mas
nao localizou uma formula fechada externa para K_4(G_2(q)) no sentido ABLMP.
```

## Conclusao proibida

```txt
Dawsey-McCarthy ou Gallo-Videla resolvem diretamente K_4(G_2(q)) no sentido
ABLMP.
```

## Proximo passo

Se a busca de precedencia continuar, priorizar:

1. citacoes formais de ABLMP em bases bibliograficas;
2. artigos sobre `K_n(G_k(q))` que definam claramente se `G_k(q)` e grafo
   generalizado em todo `F_q` ou subgrafo induzido em potencias;
3. termos sem notacao ambigua:

```txt
4-cliques in the subgraph induced by nonzero squares
complete subgraphs in the square-induced Paley subgraph
cliques in the induced subgraph on quadratic residues
```

## Referencias web usadas

1. `https://agora.cs.wcu.edu/~mbudden/`
2. `https://www.researchgate.net/publication/347441764_On_a_Paley_graph-type_graph_on_mathbbZ_n`
3. `https://www.researchgate.net/publication/369090602_Number_of_cliques_of_Paley-type_graphs_over_finite_commutative_local_rings`
4. `https://portal.mardi4nfdi.de/wiki/Publication%3A2123305`
