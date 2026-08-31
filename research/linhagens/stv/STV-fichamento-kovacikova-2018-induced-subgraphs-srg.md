---
id: STV-fichamento-kovacikova-2018-induced-subgraphs-srg
tipo_documento: evidencia.fonte_secundaria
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md`
> - **digest da origem:** `a06e771050a77d03…`
> - **o original declara:** *"Status: fichamento R1 bibliografico. Nao prova originalidade. Nao promove claim."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento de referência/compilação — agrega afirmações de terceiros; este rótulo não resume o conteúdo, cada sub-afirmação tem o próprio nível de verificação

---
# Fichamento - Kovacikova 2018, Induced Subgraphs in Strongly Regular Graphs

Autor intelectual da frente: Guilherme Farias Lima.

Status: fichamento R1 bibliografico. Nao prova originalidade. Nao promove claim.

Data: 2026-07-23.

## Referencia

Kristina Kovacikova, "Induced Subgraphs in Strongly Regular Graphs", arXiv:1812.05353.

URL: `https://arxiv.org/abs/1812.05353`

Arquivos locais:

- `referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.pdf`
- `referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt`

## Objetivo da leitura

Verificar se a tese contem precedencia direta para a formula do lab:

```txt
c_3(Gamma), Gamma=N(0) cap N(1) em P_p,
K_5(P_p)=p(p-1)c_3(Gamma)/40.
```

Tambem verificar se as tabelas de subgrafos induzidos de ordem 5 em SRG explicam ou antecipam a necessidade de parametros alem de `(n,k,lambda,mu)`.

## Resultado Curto

Nao foi encontrada ocorrencia de `Paley` no texto extraido.

Nao foi encontrada formula direta para:

```txt
K_5(P_p)
c_3(Gamma)
S_512/3072
T_5(p)
triangulos em N(a) cap N(b) para Paley
```

A referencia e, contudo, relevante como precedencia estrutural: ela mostra que contagens de subgrafos pequenos em SRG podem exigir parametros adicionais alem dos parametros SRG, e que para SRG geral a camada de ordem 5 tem graus de liberdade.

## Pontos Relevantes

### Definicao de SRG e camada baixa

Kovacikova usa a notacao `srg(n,k,lambda,mu)`:

- cada par adjacente tem exatamente `lambda` vizinhos comuns;
- cada par nao-adjacente tem exatamente `mu` vizinhos comuns.

Isso corresponde a camada baixa:

```txt
|N(a) cap N(b)|
```

Para Paley `P_p`, essa camada fixa apenas o tamanho de `Gamma`, nao as arestas ou triangulos internos de `Gamma`.

### Algoritmo por equacoes lineares

A tese desenvolve um algoritmo que produz relacoes lineares entre numeros de subgrafos induzidos de ordem `o` e `o-1` em SRG.

Esse ponto e relevante para o lab porque a expansao de 512 masks tambem funciona como uma contabilidade sistematica de subestruturas locais, embora em linguagem aritmetica de caracteres.

### Ordem 5 em SRG geral

Para SRG arbitrario, a tese registra:

```txt
o = 4: 17 equacoes, 11 variaveis, rank 10, 1 variavel livre.
o = 5: 60 equacoes, 34 variaveis, rank 31, 3 variaveis livres.
```

Consequencia para o lab:

Contagens de ordem 5 em SRG geral nao sao determinadas apenas por `(n,k,lambda,mu)`. Isso e compatível com o fato de `c_3(Gamma)` precisar de um termo aritmetico novo `T_5(p)`, alem dos parametros de baixa ordem.

### Teorema/Proposicao relevante

Kovacikova registra que, assumindo conhecidos os numeros de todos os subgrafos induzidos de ordem 4 em um SRG, o numero `P_G` de qualquer grafo de ordem 5 e determinado por `k,lambda,mu` e tres novos parametros:

```txt
P2 = numero de copias induzidas de K1,4,
P3 = numero de copias induzidas de K1,4 com uma aresta extra,
P4 = numero de copias induzidas de K2,3.
```

Isso nao e uma formula para `K_5(P_p)`, mas mostra que a camada 5 tem graus de liberdade especificos.

### Caso triangle-free nao se aplica diretamente

Em SRG sem triangulos, Kovacikova obtem resultados mais fortes:

```txt
para grafos G de ate 5 vertices, P_G e determinado por k e mu.
```

Esse caso nao se aplica a grafos de Paley `P_p` para `p == 1 mod 4`, pois Paley contem triangulos em geral.

## Relacao com a Formula do Lab

A formula do lab conta:

```txt
triangulos em Gamma = N(0) cap N(1)
```

Isto equivale a uma contagem de 5 vertices contendo uma aresta fixa:

```txt
{0,1} + {x,y,z}, com x,y,z em Gamma e formando triangulo.
```

Kovacikova trabalha principalmente com numeros globais de subgrafos induzidos em SRG, nao com a avaliacao aritmetica local de Paley sobre uma aresta fixa. Mesmo assim, a tese fornece um red team importante: nao se deve esperar que `K_5(P_p)` seja dedutivel somente dos parametros SRG.

## Red Team

**Risco de falso precedente:** alto se as formulas de ordem 5 no apendice forem citadas como formula para `K_5(P_p)`.

**Motivo:** as formulas sao para classes de subgrafos induzidos em SRG geral ou triangle-free, com parametros livres; nao sao a normalizacao local do lab.

**Risco de falsa refutacao:** medio. O fato de SRG geral exigir tres parametros livres nao contradiz a formula do lab, porque Paley possui estrutura aritmetica adicional que pode especializar esses parametros para expressoes envolvendo `u` e `T_5`.

**Conclusao:** manter Kovacikova como referencia estrutural, nao como precedencia direta.

## Anomalia Bibliografica

A tese mostra que a ordem 5 em SRG geral tem graus de liberdade, mas a busca textual nao menciona Paley. Isso sugere que a formula do lab pode viver na intersecao entre duas literaturas que nao conversam diretamente:

```txt
subgrafos induzidos em SRG
caracteres/ciclotomia/Paley aritmetico
```

## Proximos Passos

1. Localizar Cameron-Goethals-Seidel 1978, citado como referencia de subconstituintes fortemente regulares.
2. Traduzir `c_3(Gamma)` para uma combinacao de contagens induzidas globais de ordem 5, se possivel.
3. Verificar se os tres parametros livres de Kovacikova podem ser especializados em Paley por `u` e `T_5`.

