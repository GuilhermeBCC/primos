---
id: STV-auditoria-precedencia-final-k5-c3-t5-plano
tipo_documento: investigacao.plano_estudo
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md`
> - **digest da origem:** `f5c7d89dcc904961…`
> - **o original declara:** *"Status: Plano de auditoria bibliografica. Nao e busca nova concluida. Nao prova"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `metodo`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Plano de Auditoria Final de Precedencia - `K_5`, `c_3(Gamma)`, `T5`

Autor intelectual da frente: Guilherme Farias Lima.

Data: 2026-07-26.

## Status

Plano de auditoria bibliografica. Nao e busca nova concluida. Nao prova
originalidade.

## Alvo

Verificar precedencia direta ou equivalente para:

```txt
c_3(Gamma)=S_512/3072
```

e:

```txt
K_5(P_p)=p(p-1)S_512/122880,
```

com:

```txt
S_512=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p).
```

## Conclusao Atual Permitida

```txt
Nao foi encontrada precedencia direta verificavel no corpus local auditado.
```

## Conclusao Proibida

```txt
A formula e original.
```

Ausencia de precedente encontrado nao prova originalidade.

## Fontes Com Resultado Negativo Direto

### Busca externa direta 2026-07-23

Arquivo:

```txt
referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md
```

Resultado: nao encontrou formula direta para `K_5(P_p)`, `c_3(Gamma)`,
`S_512/3072` ou `T5`.

### Evans-Pulham-Sheehan 1981

Arquivos:

```txt
referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md
referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md
```

Resultado: precedente direto para `K_4(P_p)` por aresta, isto e, arestas em
`Gamma=N(0) cap N(1)`. Nao fornece triangulos em `Gamma` nem `K_5(P_p)`.

### Buchaev-Tsfasman 2026

Arquivo:

```txt
referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md
```

Resultado: padroes consecutivos de comprimento `4/5`, nao cinco pontos
arbitrarios com todas as diferencas quadraticas.

### Camada estrutural SRG

Arquivos:

```txt
referencias/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md
referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md
referencias/AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md
```

Resultado: fornece linguagem de subconstituintes, `t`-vertex condition e graus
de liberdade em ordem `5`, mas nao formula Paley `K_5/c_3(Gamma)/T5`.

## Fontes Incompletas Que Ainda Podem Conter Equivalente

### Carlitz 1956

Arquivo:

```txt
referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md
```

Risco: formulas equivalentes podem aparecer como contagens por classes
multiplicativas/Jacobi-Kummer sem linguagem de Paley.

Acao pendente: OCR/transcricao completa das formulas e busca por configuracoes
multivariadas equivalentes.

### Parnami-Agrawal-Rajwade 1982

Arquivo:

```txt
referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md
```

Risco: numeros ciclotomicos `A_ij` e transformadas por Jacobi sums podem
codificar partes da configuracao local `Gamma`.

Acao pendente: mapear explicitamente se os `512` masks podem ser expressos em
notacao `A_ij/J(i,j)` de modo pesquisavel.

### Katre-Rajwade 1985

Arquivo base:

```txt
referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf
```

Risco: a solucao completa do problema ciclotomico para modulo primo pode
conter equivalente indireto para blocos de ordem `5`.

Acao pendente: transcricao seletiva das formulas de ordem `5` e busca por
combinacoes que reproduzam `c_3(Gamma)`.

### Katre-Rajwade 1987

Arquivo:

```txt
referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md
```

Risco: cobre `u_p`/Jacobsthal de ordem `4`, mas nao deve ser confundido com
precedencia do termo `T5`.

Acao pendente: usar como referencia de normalizacao de `u_p`, nao como
precedencia direta de `K_5`.

## Checklist de Busca Final

Antes de qualquer linguagem de novidade, completar:

1. Buscar nos textos locais por:

```txt
K_5, K5, five cliques, 5-cliques, complete subgraphs of order five,
triangles in common neighborhood, common neighborhood of an edge,
pairwise square differences, all pairwise differences squares,
cyclotomic numbers order 5, Jacobi sums order 5.
```

2. Fazer OCR/transcricao seletiva de:

```txt
Carlitz 1956,
Parnami-Agrawal-Rajwade 1982,
Katre-Rajwade 1985,
Katre-Rajwade 1987.
```

3. Procurar equivalentes sem a palavra `Paley`:

```txt
5-subsets with all pairwise differences squares,
quadratic residue difference sets,
cyclotomic numbers for complete graph patterns,
order five residue difference patterns.
```

4. Separar explicitamente:

```txt
clique number omega(P_p)
```

de:

```txt
numero de 5-cliques K_5(P_p).
```

5. Separar:

```txt
palavras consecutivas RRRRR
```

de:

```txt
cinco pontos arbitrarios com todas as diferencas quadraticas.
```

## Criterio de Decisao

### Se encontrar precedente direto

Registrar:

```txt
referencia,
formula,
normalizacao,
conversao para S_512/c_3(Gamma)/K_5,
diferenca especifica para o lab.
```

Rebaixar linguagem de novidade e tratar o resultado como redescoberta,
rederivacao ou nova normalizacao computacional, conforme o caso.

### Se encontrar precedente parcial

Registrar como adjacencia ou metodo conhecido. Nao chamar de precedencia direta
sem conversao formal.

### Se nao encontrar precedente apos completar o checklist

Conclusao permitida:

```txt
Nao encontramos precedente direto apos a auditoria X.
```

Conclusao ainda proibida:

```txt
Original.
```

Para usar linguagem de novidade, seria preciso revisão bibliografica externa
mais ampla e idealmente validação por especialista humano.

## Proxima Acao Tecnica

Criar uma transcricao seletiva de Katre-Rajwade 1985 para o caso de ordem `5`,
porque e a fonte incompleta com maior risco de conter uma formula equivalente
em notacao ciclotomica.
