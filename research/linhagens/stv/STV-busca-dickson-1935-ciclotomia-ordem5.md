---
id: STV-busca-dickson-1935-ciclotomia-ordem5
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md`
> - **digest da origem:** `8f94298c54c84281…`
> - **o original declara:** *"Status: busca bibliografica R1. Nao e transcricao completa."*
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
# Busca e Fichamento de Metadados - Dickson 1935 Ciclotomia

Autor intelectual da frente: Guilherme Farias Lima.

Status: busca bibliografica R1. Nao e transcricao completa.

Data: 2026-07-26.

## Objetivo

Auditar a proxima fonte historica indicada por Katre-Rajwade 1985 para
formulas classicas de numeros ciclotomicos de ordem `5`, separando:

```txt
ciclotomia de ordem 5
```

de:

```txt
contagem de 5-cliques K_5(P_p) e c_3(Gamma).
```

## Fontes Localizadas

### Dickson 1935 - TAMS

Referencia localizada:

```txt
L. E. Dickson,
Cyclotomy and Trinomial Congruences,
Transactions of the American Mathematical Society 37(3), 1935, 363-380.
JSTOR stable: https://www.jstor.org/stable/1989714
DOI JSTOR: https://doi.org/10.2307/1989714
DOI AMS citado em bibliografia moderna: 10.1090/S0002-9947-1935-1501791-3
```

Evidencia web: a pagina de volume do JSTOR para `Transactions of the American
Mathematical Society`, volume `37`, numero `3`, lista o artigo `Cyclotomy and
Trinomial Congruences`, paginas `363-380`, autor `L. E. Dickson`, com DOI
JSTOR `10.2307/1989714`.

### Dickson 1935 - AJM Parte I

Referencia localizada:

```txt
L. E. Dickson,
Cyclotomy, Higher Congruences, and Waring's Problem,
American Journal of Mathematics 57(2), 1935, 391-424.
JSTOR stable: https://www.jstor.org/stable/2371217
DOI: https://doi.org/10.2307/2371217
```

Evidencia web: a pagina de volume do JSTOR para `American Journal of
Mathematics`, volume `57`, numero `2`, lista o artigo nas paginas `391-424`.

### Dickson 1935 - AJM Parte II

Referencia localizada:

```txt
L. E. Dickson,
Cyclotomy, Higher Congruences, and Waring's Problem II,
American Journal of Mathematics 57(3), 1935, 463-474.
JSTOR stable: https://www.jstor.org/stable/2371178
DOI: https://doi.org/10.2307/2371178
```

Evidencia web: a pagina de volume do JSTOR para `American Journal of
Mathematics`, volume `57`, numero `3`, lista a Parte II nas paginas `463-474`.

### Dickson 1935 - Composite e

Referencia localizada:

```txt
L. E. Dickson,
Cyclotomy When e Is Composite,
Transactions of the American Mathematical Society 38(2), 1935, 187-200.
JSTOR stable: https://www.jstor.org/stable/1989680
DOI: https://doi.org/10.2307/1989680
```

Uso nesta frente: adjacencia, nao alvo principal. O alvo imediato segue sendo
ordem `5`, mas este artigo pode importar se aparecer conversao por ordem
composta, por exemplo `20`, ao comparar `p == 1 mod 4` e `p == 1 mod 5`.

## Confirmacao por Fontes Secundarias

Fontes secundarias recentes e catalogos confirmam a cadeia bibliografica:

```txt
[Dic35a] Cyclotomy and trinomial congruences. TAMS 37(3):363-380.
[Dic35b] Cyclotomy, higher congruences, and Waring's problem. AJM 57(2):391-424.
[Dic35c] Cyclotomy when e is composite. TAMS 38(2):187-200.
```

Uma bibliografia da National Academies para Leonard E. Dickson tambem lista:

```txt
Cyclotomy and trinomial congruences, Trans. Am. Math. Soc. 37 (1935), 363-380.
Cyclotomy, higher congruences, and Waring's problem, Am. J. Math. 57 (1935), 391-424.
Cyclotomy, higher congruences, and Waring's problem II, Am. J. Math. 57 (1935), 463-474.
Cyclotomy when e is composite, Trans. Am. Math. Soc. 38 (1935), 187-200.
```

## Relacao com Katre-Rajwade 1985

Katre-Rajwade 1985 cita Dickson para o caso `l=5` em `q=p`, com o sistema:

```txt
16p = x^2 + 50u^2 + 50v^2 + 125w^2
xw = v^2 - 4uv - u^2
x == 1 mod 5.
```

e exemplos de numeros ciclotomicos:

```txt
A_00 = (p - 14 + 3x)/25
A_01 = (4p - 16 - 3x + 50u + 25w)/100.
```

Portanto, Dickson 1935 e precedente historico forte para formulas de numeros
ciclotomicos de ordem `5`.

## Decisao de Precedencia para `K_5/c_3(Gamma)`

Classificacao atual:

```txt
precedencia_direta_para_K5_c3: nao verificada
precedencia_direta_encontrada: nao
precedencia_parcial_ciclotomica_ordem5: sim
risco_residual: medio-alto
```

Motivo:

1. Dickson e fonte historica primaria para ciclotomia de ordem `5`.
2. Katre-Rajwade 1985 usa explicitamente Dickson como base para o caso `l=5`.
3. Ainda nao ha PDF/transcricao local dos artigos de Dickson.
4. Nao ha evidencia, nos metadados, de que Dickson conte `K_5(P_p)`,
   triangulos em `Gamma`, vizinhanca comum de aresta, `S_512`, ou `T5(p)`.

## Obstrucao de Dominio

A ciclotomia quintica classica exige:

```txt
p == 1 mod 5.
```

A formula local do lab para Paley esta no escopo:

```txt
p == 1 mod 4.
```

Logo, qualquer precedente puramente quintico nao cobre automaticamente todos
os primos do escopo Paley. Para haver equivalencia direta, seria necessario:

1. restringir a comparacao a `p == 1 mod 20`; ou
2. mostrar que a formula de Dickson pode ser reinterpretada fora da ordem
   quintica; ou
3. mostrar que `T5(p)`/`S_512` e uma combinacao de invariantes ja presentes em
   Dickson e que se prolonga para todo `p == 1 mod 4`.

Nenhum desses passos foi feito nesta busca.

## Proximo Passo

Tentar obter PDF/texto dos artigos:

```txt
Cyclotomy and Trinomial Congruences
Cyclotomy, Higher Congruences, and Waring's Problem
```

e fazer transcricao seletiva procurando por:

```txt
A_ij,
order five,
quintic,
five terms,
solutions with pairwise square differences,
Paley,
quadratic residues,
complete subgraphs,
trinomial congruences tied to cyclotomic numbers.
```

## Fontes Web Consultadas

- JSTOR, `Transactions of the American Mathematical Society`, volume 37,
  numero 3, 1935: `https://www.jstor.org/stable/i308209`.
- JSTOR, `American Journal of Mathematics`, volume 57, numero 2, 1935:
  `https://www.jstor.org/stable/i316340`.
- JSTOR, `American Journal of Mathematics`, volume 57, numero 3, 1935:
  `https://www.jstor.org/stable/i316341`.
- JSTOR, `Transactions of the American Mathematical Society`, volume 38,
  numero 2, 1935: `https://www.jstor.org/stable/i308211`.
- National Academies Press, biografia/bibliografia de Leonard E. Dickson:
  `https://www.nationalacademies.org/read/4560/chapter/7`.
