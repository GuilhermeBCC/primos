---
id: STV-transcricao-parnami-agrawal-rajwade-1982-aij-jacob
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md`
> - **digest da origem:** `5ad937c72050d256…`
> - **o original declara:** *"Status: Transcricao seletiva + validacao local R1. Precedente metodologico forte para converter contagens ciclotomicas locais em Jacobi sums, mas sem precedente direto encontrado para `K_5`, `c_3(Gamma)` ou `T_5`."*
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
# Transcricao Seletiva - Parnami-Agrawal-Rajwade 1982, `A_ij` e Jacobi Sums

## Autor da Frente

Guilherme Farias Lima

## Status

Transcricao seletiva + validacao local R1. Precedente metodologico forte para converter contagens ciclotomicas locais em Jacobi sums, mas sem precedente direto encontrado para `K_5`, `c_3(Gamma)` ou `T_5`.

## Referencia

J. C. Parnami, M. K. Agrawal, A. R. Rajwade, "Jacobi sums and cyclotomic numbers for a finite field", Acta Arithmetica 41.1 (1982), 1-13.

Arquivo local:

```txt
referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf
```

Paginas consultadas:

```txt
referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_01.png
referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_02.png
referencias/parnami_agrawal_rajwade_1982_scan_pages/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers_page_03.png
```

## Definicoes Transcritas/Parafraseadas

O artigo toma `l` primo impar, `p == 1 mod l`, `q=p^a`, `q=ln+1`, e `F_q` o corpo finito com `q` elementos. Escolhe um gerador `gamma` de `F_q^*` e define um caracter multiplicativo `chi` por:

```txt
chi(gamma) = zeta = exp(2*pi*i/l),
chi(0) = 0.
```

Para indices modulo `l`, define `A_ij` como a cardinalidade de:

```txt
X_ij = {v in F_q : chi(v)=zeta^i, chi(v+1)=zeta^j}.
```

Essa e a convencao `v+1`. Para comparar com o lab, que frequentemente usa fatores `v` e `v-1`, e necessario aplicar a mudanca de variavel ou inversao de sinal antes de identificar indices.

## Simetrias dos `A_ij`

A introducao registra simetrias que reduzem a matriz `(A_ij)`. Na notacao modulo `l`, a orbita de equivalencias usada na validacao foi:

```txt
A_ij = A_ji
     = A_{i-j,-j}
     = A_{j-i,-i}
     = A_{-i,j-i}
     = A_{-j,i-j}.
```

## Relacoes de Soma

O artigo tambem lista relacoes lineares entre os `A_ij`. A relacao de linha transcrita e:

```txt
sum_j A_ij =
  n-1, se i=0,
  n,   se i=1,2,...,(l-1)/2.
```

O texto explica o exemplo `i=0` pela condicao `chi(v)=1`, `chi(v+1) != 0`, dando `(q-1)/l - 1 = n-1`.

## Jacobi Sums `J(i,j)`

Na pagina 2, os autores introduzem:

```txt
J(i,j) = sum_{v in F_q} chi^i(v) chi^j(v+1),
0 <= i,j <= l-1.
```

Logo em seguida, mostram que:

```txt
sum_i sum_j J(i,j) = l^2 A_00.
```

De modo analogo, registram a transformada:

```txt
sum_i sum_j zeta^(-(a*i+b*j)) J(i,j) = l^2 A_ab.
```

Assim, determinar os `J(i,j)` e suficiente para recuperar todos os `A_ij`.

## Propriedades dos `J(i,j)`

Nas paginas 2-3, o artigo lista propriedades formais:

```txt
J(i,j) = J(j,i) = J(-i-j,j) = J(j,-i-j) = J(i,-i-j) = J(-i-j,i).
```

Tambem registra valores especiais:

```txt
J(0,j) = -1,  se j != 0 mod l,
J(0,0) = q-2.
```

E usa automorfismos de `Q(zeta)` para reduzir o numero de Jacobi sums independentes.

## Relevancia para `c_3(Gamma)` e `S_512`

A definicao de `A_ij` e diretamente paralela aos indicadores do lab:

```txt
Gamma = {v : chi_2(v)=1, chi_2(v-1)=1}.
```

Mas Parnami usa `v+1`, e o artigo trata `l` primo impar. Portanto, esta referencia e precedente metodologico para:

1. representar contagens por classes de caracteres;
2. usar simetrias de indices;
3. recuperar contagens `A_ij` a partir de Jacobi sums.

Ela ainda nao e precedente direto para a formula:

```txt
c_3(Gamma) = S_512/3072
```

nem para o termo `T_5`, porque a formula do lab envolve produtos em tres variaveis e um momento torcido da familia de Legendre.

## Validacao Computacional

Foi criada a validacao:

```txt
validacoes/validacao_parnami_aij_jacobi.py
resultados/validacao_parnami_aij_jacobi.txt
```

Ela testa `l=3,5,7` em varios primos `p == 1 mod l`, computando `A_ij` por contagem direta e `J(i,j)` por soma de caracteres, depois recuperando `A_ab` pela transformada finita.

Resultado esperado: `PASSOU`.

## Red Team

**Risco de falso precedente:** alto se a referencia for usada para afirmar que `K_5/T_5` ja aparece na literatura. Ate aqui, ela fornece linguagem e metodo, nao a formula do lab.

**Risco de sinal/orientacao:** medio. A convencao do artigo e `v+1`; o lab usa `v-1` em varios lugares. Qualquer comparacao deve registrar a mudanca de variavel.

**Conclusao:** manter como precedente metodologico forte para `A_ij`/Jacobi sums, mas nao como precedencia direta da formula normalizada de `c_3(Gamma)`.
