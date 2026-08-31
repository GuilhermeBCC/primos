---
id: STV-consolidacao-precedencia-k5-c3-t5-2026-07-28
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md`
> - **digest da origem:** `c6213072fbf9c448…`
> - **o original declara:** *"Status: Consolidacao bibliografica conservadora."* · *"Nivel de Rigor: R2 documental no corpus auditado."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_k4_g2q_equivalencia_k5.py, auditoria_busca_formula_k4_g2q.py, auditoria_varredura_citacoes_ablmp_k4_g2q.py, auditoria_busca_termos_sem_notacao_k4_g2q.py

---
# Consolidacao Conservadora de Precedencia para `K_5/c_3/T5`

## Autor

Guilherme Farias Lima

## Status

Consolidacao bibliografica conservadora.

## Nivel de Rigor

R2 documental no corpus auditado.

Nao e R3/R4 de originalidade. Ausencia de precedente direto encontrado no
corpus auditado nao prova ausencia historica global.

## Objeto do Lab

A cadeia local validada e:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p),
```

```txt
c_3(Gamma)=S_512/3072,
```

```txt
K_5(P_p)=p(p-1)S_512/122880.
```

Com `Gamma` a vizinhanca comum da aresta `{0,1}` no grafo de Paley `P_p`.

## Conclusao Principal

Conclusao permitida:

```txt
No corpus auditado do lab, foi encontrada precedencia estrutural para reduzir
K_5(P_q) a K_4(G_2(q)), mas nao foi encontrada uma formula fechada externa
direta para S_512, c_3(Gamma), T5(p), K_4(G_2(q) induzido) ou K_5(P_q).
```

Conclusao proibida:

```txt
A formula e original.
```

Motivo: nao encontrar precedente direto em buscas parciais nao prova
originalidade.

## Precedencia Estrutural Encontrada

Fonte:

```txt
Atanasov, Budden, Lambert, Murphy, Penland.
On Certain Induced Subgraphs of Paley Graphs.
```

Resultado estrutural:

```txt
K_{n+1}(G(q)) = q/(n+1) K_n(G_2(q)).
```

Para `n=4`:

```txt
K_5(P_q)=q/5 K_4(G_2(q)).
```

No lab, isso foi auditado como:

```txt
K_4(G_2(p))=(p-1)S_512/24576.
```

Artefatos:

```txt
referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md
validacoes/auditoria_k4_g2q_equivalencia_k5.py
resultados/auditoria_k4_g2q_equivalencia_k5.txt
```

## Buscas Negativas Parciais

### 1. Formula externa para `K_4(G_2(q))`

Resultado: ABLMP enumera explicitamente `K_3(G_2(q))`, equivalente a
`K_4(G(q))`, mas nao `K_4(G_2(q))`, equivalente a `K_5(G(q))`.

Artefatos:

```txt
referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md
validacoes/auditoria_busca_formula_k4_g2q.py
resultados/auditoria_busca_formula_k4_g2q.txt
```

### 2. Citacoes e fontes derivadas

Resultado: nao foi localizada formula fechada externa para `K_4(G_2(q))`, mas
foi encontrada uma colisao critica de notacao.

Artefatos:

```txt
referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md
validacoes/auditoria_varredura_citacoes_ablmp_k4_g2q.py
resultados/auditoria_varredura_citacoes_ablmp_k4_g2q.txt
```

### 3. Termos sem notacao ambigua

Resultado: buscas por `4-cliques in the subgraph induced by nonzero squares`,
`complete subgraphs in the square-induced Paley subgraph` e formulacoes
textuais semelhantes nao localizaram formula fechada externa.

Artefatos:

```txt
referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md
validacoes/auditoria_busca_termos_sem_notacao_k4_g2q.py
resultados/auditoria_busca_termos_sem_notacao_k4_g2q.txt
```

## Precedencias Adjacentes

As fontes abaixo sao relevantes, mas nao constituem precedente direto para a
formula fechada local:

```txt
Dawsey-McCarthy: formulas para cliques pequenos em grafos de Paley
generalizados, com cuidado de notacao.
Evans-Pulham-Sheehan 1981: `K_4(P_q)` por aresta/subgrafos completos.
Katre-Rajwade 1985/1987: ciclotomia/Jacobi de ordens 5 e 4.
Dickson 1935: precedencia parcial para linguagem ciclotomica de ordem 5 e
ordem composta `e=20`.
Brouwer-Martin/Kovacikova/Pech/Reichard/CGS: adjacencias estruturais de
intersecoes/subgrafos de SRG.
```

## Red Team

**Risco de falso positivo:** alto se `K_4(P_q)` ou `K_4(Γ(2,q))` for confundido
com `K_4(G_2(q))` induzido nos quadrados nao nulos.

**Risco de falso negativo:** medio-alto. A formula pode existir em:

```txt
PDF sem OCR,
MathSciNet/Zentralblatt,
notacao ciclotomica,
momento hipergeometrico finito,
artigo que nao usa a palavra clique.
```

**Metrica mede o avanco real?** Parcial. A consolidacao organiza o corpus
auditado e reduz repeticao de buscas, mas nao substitui uma revisao
bibliografica completa.

**Conclusao:** manter a precedencia direta como nao encontrada no corpus
auditado; manter originalidade como nao provada.

## Decisao Operacional

Para o lab automatizado, a rota de precedencia grafica/textual esta com baixo
rendimento apos tres buscas negativas parciais e uma equivalencia estrutural
positiva.

Proximo passo tecnico recomendado:

```txt
Voltar para a frente matematica: definir metrica nao-T5 para a anomalia mod 7
ou preparar os gates de c_6/W_3 sem promover precedencia.
```

Se Guilherme quiser elevar a auditoria de precedencia:

```txt
fazer busca manual em MathSciNet/Zentralblatt e obter PDFs/OCR das fontes sem
texto integral.
```

## Referencias Internas Auditadas

```txt
resultados/auditoria_k4_g2q_equivalencia_k5.txt
resultados/auditoria_busca_formula_k4_g2q.txt
resultados/auditoria_varredura_citacoes_ablmp_k4_g2q.txt
resultados/auditoria_busca_termos_sem_notacao_k4_g2q.txt
resultados/auditoria_plano_precedencia_final_k5_c3_t5.txt
resultados/auditoria_s512_base_ciclotomica_ordem20.txt
resultados/auditoria_normalizacao_global_s512_k5_v2.txt
```
