---
id: STV-auditoria-acesso-dickson-1935-t-d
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md`
> - **digest da origem:** `659696d4c6f6d656…`
> - **o original declara:** *"Status: auditoria bibliografica R1. Nao e transcricao."*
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
# Auditoria de Acesso - Dickson 1935 Artigos `T` e `D`

Autor intelectual da frente: Guilherme Farias Lima.

Status: auditoria bibliografica R1. Nao e transcricao.

Data: 2026-07-26.

## Objetivo

Tentar obter texto acessivel dos artigos principais de Dickson citados como:

```txt
T = Cyclotomy and Trinomial Congruences
D = Cyclotomy, Higher Congruences, and Waring's Problem
```

para procurar precedencia direta ou parcial convertivel para:

```txt
K_5(P_p), c_3(Gamma), S_512, T5(p).
```

## Resultado

Nao foi localizado texto aberto integral dos artigos `T` e `D` nesta busca.

Foram confirmados metadados primarios e citacoes secundarias, mas o conteudo
necessario para transcricao seletiva permanece indisponivel no lab.

## Fontes Confirmadas

### T - `Cyclotomy and Trinomial Congruences`

```txt
L. E. Dickson,
Cyclotomy and Trinomial Congruences,
Transactions of the American Mathematical Society 37(3), 1935, 363-380.
JSTOR: https://www.jstor.org/stable/1989714
DOI JSTOR: https://doi.org/10.2307/1989714
DOI AMS citado: 10.1090/S0002-9947-1935-1501791-3
```

A pagina de volume do JSTOR confirma o artigo nas paginas `363-380`.

### D - `Cyclotomy, Higher Congruences, and Waring's Problem`

```txt
L. E. Dickson,
Cyclotomy, Higher Congruences, and Waring's Problem,
American Journal of Mathematics 57(2), 1935, 391-424.
JSTOR: https://www.jstor.org/stable/2371217
DOI: https://doi.org/10.2307/2371217
```

A pagina de volume do JSTOR confirma o artigo nas paginas `391-424`.

### D-II

```txt
L. E. Dickson,
Cyclotomy, Higher Conguences, and Waring's Problem II,
American Journal of Mathematics 57(3), 1935, 463-474.
JSTOR: https://www.jstor.org/stable/2371178
DOI: https://doi.org/10.2307/2371178
```

## Fontes Secundarias Relevantes

Uma preprint recente sobre matrizes ciclotomicas cita:

```txt
[Dic35a] Cyclotomy and trinomial congruences. Trans. Amer. Math. Soc. 37(3):363-380.
[Dic35b] Cyclotomy, higher congruences, and Waring's problem. Amer. J. Math. 57(2):391-424.
[Dic35c] Cyclotomy when e is composite. Trans. Amer. Math. Soc. 38(2):187-200.
```

EUDML, em `Cyclotomic numbers of order 2l, l an odd prime`, confirma as
referencias:

```txt
Dickson, Cyclotomy, higher congruences, and Waring's problem, Amer. J. Math. 57 (1935), 391-424.
Dickson, Cyclotomy and trinomial congruences, Trans. Amer. Math. Soc. 37 (1935), 363-380.
```

A bibliografia da National Academies para Leonard E. Dickson tambem lista os
itens 265-267:

```txt
265. Cyclotomy and trinomial congruences, Trans. Am. Math. Soc. 37 (1935), 363-80.
266. Cyclotomy, higher congruences, and Waring's problem, Am. J. Math. 57 (1935), 391-424.
267. Cyclotomy, higher congruences, and Waring's problem, II., Am. J. Math. 57 (1935), 463-74.
```

## Decisao

Classificacao:

```txt
texto_T_disponivel_no_lab: nao
texto_D_disponivel_no_lab: nao
metadados_T_D_confirmados: sim
precedencia_direta_para_K5_c3: nao avaliada
precedencia_parcial_ciclotomica: sim, por cadeia historica confirmada
```

## Bloqueio

Sem texto integral ou imagens legiveis dos artigos `T` e `D`, nao e rigoroso
afirmar:

```txt
Dickson contem precedente direto.
```

Tambem nao e rigoroso afirmar:

```txt
Dickson nao contem precedente direto.
```

A conclusao permitida e apenas:

```txt
Dickson 1935 e fonte primaria confirmada para ciclotomia classica usada por
Katre-Rajwade, mas os artigos principais ainda nao foram auditados
textualmente no lab.
```

## Proximo Passo Tecnico

Duas rotas estao abertas:

1. Obter acesso autorizado aos PDFs/textos de JSTOR/AMS/HathiTrust e fazer
   transcricao seletiva.
2. Enquanto o texto nao vem, criar um teste algébrico local em `p == 1 mod 20`
   para verificar se `S_512` pode ser ajustado por constantes ciclotomicas de
   ordem `20`. Isso nao resolve precedencia, mas mede plausibilidade de
   equivalencia de base.

## Fontes Web Consultadas

- JSTOR TAMS 37(3): `https://www.jstor.org/stable/i308209`.
- JSTOR AJM 57(2): `https://www.jstor.org/stable/i316340`.
- JSTOR AJM 57(3): `https://www.jstor.org/stable/i316341`.
- ResearchGate/preprint `Cyclotomic Matrices and Power Difference Sets`,
  bibliografia com `Dic35a-Dic35c`.
- EUDML `Cyclotomic numbers of order 2l, l an odd prime`:
  `https://eudml.org/doc/206672`.
- National Academies Press, bibliografia de Leonard E. Dickson:
  `https://www.nationalacademies.org/read/4560/chapter/7`.
