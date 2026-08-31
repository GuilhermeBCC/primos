---
id: STV-transcricao-dickson-1935-composite-e20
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md`
> - **digest da origem:** `1b5958dae1f9e853…`
> - **o original declara:** *"Status: transcricao/fichamento seletivo R1. Nao e leitura completa dos artigos"*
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
# Transcricao Seletiva - Dickson 1935, `Cyclotomy When e Is Composite`, Caso `e=20`

Autor intelectual da frente: Guilherme Farias Lima.

Status: transcricao/fichamento seletivo R1. Nao e leitura completa dos artigos
principais `T` e `D` citados por Dickson.

Data: 2026-07-26.

## Fonte

Referencia:

```txt
L. E. Dickson,
Cyclotomy When e Is Composite,
Transactions of the American Mathematical Society 38(2), 1935, 187-200.
DOI/JSTOR: https://doi.org/10.2307/1989680
```

Texto acessivel consultado:

```txt
https://paperzz.com/doc/8891513/cyclotomy-when-e-is-composite
```

Metadado JSTOR do volume:

```txt
https://www.jstor.org/stable/i308211
```

## Motivo

Apos Katre-Rajwade 1985, o maior risco bibliografico nao e apenas a ciclotomia
quintica `e=5`, mas tambem a ordem composta:

```txt
e=20 = lcm(4,5).
```

Essa ordem toca simultaneamente:

```txt
p == 1 mod 4
```

e:

```txt
p == 1 mod 5.
```

Logo, poderia esconder uma ponte entre residuos quadraticos/quarticos e
quinticos que pareca mais proxima de `K_5/c_3(Gamma)` do que a ordem `5`
pura.

## Conteudo Relevante Extraido

Dickson apresenta `Cyclotomy When e Is Composite` como sequencia de dois
trabalhos anteriores:

```txt
T = Transactions of the American Mathematical Society 37 (1935), 363-380
D = American Journal of Mathematics 57 (1935)
```

O artigo busca os `e^2` constantes ciclotomicos `(k,h)` quando `e` divide
`p-1=ef`.

Para `phi(e)=8`, Dickson trata brevemente:

```txt
e = 15, 16, 20, 24, 30.
```

## Caso `e=20`

No trecho `Case e = 20`, Dickson afirma que os `R(m,n)` sao conjugados de:

```txt
R(1,j), j = 1..5, 8, 9,
R(2,2), R(2,4), R(2,8), R(4,4), R(5,5).
```

O texto tambem registra relacoes derivadas dos trabalhos anteriores `T`,
incluindo:

```txt
R(1,8) = +/- beta^(-2m) R(2,8)
R(1,9) = +/- beta^(2m) R(1,1)
```

e:

```txt
R(2,7) = r R(1,2)
R(3,6) = r R(1,6)
```

com `r = beta^(5M)`.

O ponto mais importante para a auditoria e que Dickson declara que as
fatoracoes em ideais primos produzem apenas informacoes de que certos
quocientes sao unidades:

```txt
R(1,3)/R(1,1),
R(1,8)/R(1,2),
R(2,2)/R(1,2).
```

Assim, o caso `e=20` aparece como uma discussao estrutural de somas
ciclotomicas/Jacobi, nao como uma tabela completa imediatamente transcrita
de constantes `(k,h)`.

## Comparacao com `K_5/c_3(Gamma)`

### Pontos de contato

1. `e=20` combina as ordens `4` e `5`, portanto toca o dominio `p == 1 mod 20`.
2. A frente do lab usa parametro quartico `u_p` e termo vertical `T5(p)`.
3. Uma formula historica em ordem composta poderia, em principio, conter
   componentes comparaveis a expansoes por caracteres.

### Pontos que impedem precedencia direta nesta leitura

1. O trecho acessivel nao menciona `K_5(P_p)`.
2. Nao menciona `c_3(Gamma)`.
3. Nao menciona triangulos na vizinhanca comum de uma aresta.
4. Nao apresenta `S_512`.
5. Nao apresenta o termo vertical `T5(p)` como momento de Legendre.
6. O caso `e=20` esta formulado em termos de `R(m,n)`, unidades e constantes
   ciclotomicos, nao em linguagem combinatoria de cliques de Paley.

## Decisao de Precedencia

Classificacao atual:

```txt
precedencia_direta_para_K5_c3: nao encontrada nesta transcricao parcial
precedencia_parcial_ciclotomica_ordem20: sim
risco_residual: medio
```

O risco residual permanece porque:

1. esta leitura foi parcial;
2. os artigos principais `T` e `D` ainda nao foram transcritos localmente;
3. `e=20` e a ordem composta mais natural para comparar camadas `4` e `5`.

## Proximo Passo

Obter texto/PDF de:

```txt
Cyclotomy and Trinomial Congruences
Cyclotomy, Higher Congruences, and Waring's Problem
```

e procurar especificamente por:

```txt
R(1,j), R(2,j), R(4,j), R(5,5),
cyclotomic constants (k,h),
order 5,
order 10,
order 20,
quadratic residues,
complete subgraphs,
pairwise square differences.
```

## Limite

Esta nota nao prova ausencia de precedente em Dickson. Ela apenas classifica o
texto acessivel de `Cyclotomy When e Is Composite` como adjacencia ciclotomica
de ordem composta, sem formula direta para `K_5/c_3(Gamma)`.
