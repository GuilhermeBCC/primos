---
id: STV-busca-formula-k4-g2q-2026-07-27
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md`
> - **digest da origem:** `269858799020f15b…`
> - **o original declara:** *"Status: Busca bibliografica parcial negativa."* · *"Nivel de Rigor: R1 bibliografico/documental."*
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
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Busca de formula fechada externa para `K_4(G_2(q))`

## Autor

Guilherme Farias Lima

## Status

Busca bibliografica parcial negativa.

## Nivel de Rigor

R1 bibliografico/documental.

## Objetivo

Depois de localizar a equivalencia estrutural:

```txt
K_5(P_q)=q/5 K_4(G_2(q)),
```

o objetivo desta busca foi verificar se uma fonte externa ja fornece uma
formula fechada para:

```txt
K_4(G_2(q)).
```

## Fonte primaria consultada nesta sessao

```txt
Atanasov, Budden, Lambert, Murphy, Penland.
On Certain Induced Subgraphs of Paley Graphs.
URL: https://studylib.net/doc/10526088/on-certain-induced-subgraphs-of-paley-graphs
```

## Resultado da leitura seletiva

A fonte define:

```txt
G_2(q) = subgrafo induzido de G(q) nos quadrados nao nulos.
```

Ela tambem prova a equivalencia geral:

```txt
K_{n+1}(G(q)) = q/(n+1) K_n(G_2(q)).
```

Isso confirma a rota:

```txt
K_5(G(q)) <-> K_4(G_2(q)).
```

Mas a enumeracao explicita da fonte para subgrafos completos vai ate:

```txt
K_3(G_2(q)).
```

Pela equivalencia, isso implica uma formula para:

```txt
K_4(G(q)).
```

nao para:

```txt
K_4(G_2(q)).
```

## Diferenca critica

Objeto externo encontrado:

```txt
K_3(G_2(q))  <->  K_4(G(q)).
```

Objeto que precisariamos para precedencia direta da formula local:

```txt
K_4(G_2(q))  <->  K_5(G(q)).
```

Portanto, a fonte e precedencia estrutural/metodologica, mas nao fornece a
formula fechada externa procurada.

## Evidencia textual relevante

A fonte declara que seus esforcos nas secoes 3 e 4 focam na enumeracao precisa
de triangulos `K_3` em `G_2(q)` e no subgrafo complementar. Ela tambem apresenta
o Corolario 6 como enumeracao de `K_4(G(q))`, derivada da formula para
`K_3(G_2(q))`.

Isso e consistente com:

```txt
K_4(G(q)) = q/4 K_3(G_2(q)).
```

e nao com uma formula para:

```txt
K_5(G(q)) = q/5 K_4(G_2(q)).
```

## Busca web adicional

Termos testados:

```txt
"K_4(G_2(q))"
"K4(G2" Paley
"complete subgraphs" "G_2(q)"
"K_n(G_k(q))" "G_2(q)"
"On certain induced subgraphs of Paley graphs" "K_4"
"Atanasov" "Budden" "Huyck" "Wage" "K_4"
```

Resultado: nao foi localizada nesta sessao uma formula fechada externa para
`K_4(G_2(q))`.

## Conclusao permitida

```txt
Atanasov-Budden-Lambert-Murphy-Penland fornece precedencia estrutural para
reduzir K_{n+1}(G(q)) a K_n(G_2(q)) e fornece formula para K_3(G_2(q)), logo
para K_4(G(q)).
```

## Conclusao proibida

```txt
A formula fechada de K_4(G_2(q)) foi encontrada externamente.
```

## Proximo passo

Expandir a busca para fontes que citam Atanasov-Budden-Lambert-Murphy-Penland
ou trabalhos sobre `K_n(G_k(q))`, procurando explicitamente `n=4,k=2`.

Prioridade de termos:

```txt
"K_4(G_2(q))"
"4-cliques in G_2(q)"
"complete subgraphs of G_2(q)"
"K_n(G_k(q))"
"Paley graph induced on squares" "4-cliques"
```
