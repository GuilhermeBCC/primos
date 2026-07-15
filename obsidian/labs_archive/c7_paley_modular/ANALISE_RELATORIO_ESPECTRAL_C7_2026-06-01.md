# Analise do Relatorio Espectral C7

## Autor

Guilherme Farias Lima

## Status

Resultado experimental parcial / auditoria de consistencia

## Nivel de Rigor

R1

## Resumo

Esta nota audita o relatorio colado sobre diagnostico espectral e decodificacao
geometrica de `c7(P_p)` contra os scripts atuais do laboratorio
`c7_paley_modular`. A parte de SVD orbital geral foi majoritariamente
reproduzida, mas a secao de invariantes candidatos contem inconsistencias
materiais com a saida atual de `c7_compute_and_test_invariants.py`.

## Validacoes Executadas

Comandos executados em 2026-06-01:

```txt
python obsidian/labs/c7_paley_modular/c7_svd_rank_analysis.py
python obsidian/labs/c7_paley_modular/c7_geometric_svd_analysis.py
python obsidian/labs/c7_paley_modular/c7_compute_and_test_invariants.py
```

O dataset carregado pelos scripts contem 30 primos:

```txt
29, 37, 41, 53, 61, 73, 89, 97, 101, 109,
113, 137, 149, 157, 173, 181, 193, 197, 229, 233,
241, 257, 269, 277, 281, 293, 313, 317, 337, 349
```

Isso contradiz a linguagem do relatorio, que fala em 29 primos em varios
pontos. Alguns scripts tambem imprimem "29 primes" apesar de carregarem 30.

## Pontos Reproduzidos

### SVD residual geral

`c7_svd_rank_analysis.py` reproduziu a estrutura central:

```txt
N=24: orbitas residuais = 10930, rank fisico >1e-3 = 1
N=28: orbitas residuais = 11860, rank fisico >1e-3 = 5
N=29: orbitas residuais = 11860, rank fisico >1e-3 = 6
```

Logo, a afirmacao empirica "rank cresce como N-23" esta reproduzida para os
prefixos testados. A interpretacao correta e limitada: isso indica que o
residuo, apos a base de 23 termos, ainda preenche todos os graus de liberdade
disponiveis nesses prefixos. Nao prova que a estrutura aritmetica final tenha
dimensao alta; tambem e compativel com modelo incompleto, ma escolha de base ou
falta de invariantes.

### Classificacao geometrica

`c7_geometric_svd_analysis.py` reproduziu as contagens principais:

```txt
poly: 56
GL2: 2084
Rankin: 200
GSp4/genus2: 5844
mixed: 3884
unknown: 140
```

O relatorio omite a classe `unknown=140`. Essa omissao deve ser corrigida antes
de qualquer versao final.

### Subespaco Rankin

Para a classe Rankin:

```txt
N=28: rank >1e-3 = 3, rank >1e-4 = 4
N=29: rank >1e-3 = 3, rank >1e-4 = 4
```

Esse e o melhor sinal estrutural do relatorio, mas ainda nao deve ser promovido
a resultado forte. A quarta direcao esta perto do limiar, e ha apenas dois
prefixos adjacentes depois de N=24. O status adequado e "promissor", nao
"decodificado".

## Pontos Nao Reproduzidos

### Candidato que reduz rank Rankin

O relatorio afirma que `T_mixed*p` reduz o rank Rankin de 4 para 3. A saida
atual do script contradiz isso:

```txt
T_mixed*p -> Rank 4
```

Os candidatos que aparecem como sucesso na execucao atual sao:

```txt
T_sym3_pure   -> rank 4 para 3
T_sym3_pure*p -> rank 4 para 3
```

Portanto, a conclusao ativa deve ser alterada para:

```txt
familia Sym3_pure: candidata promissora
T_mixed*p: nao validado na versao atual
```

### Reducao do residuo de c5(Gamma)

O relatorio cita baseline max residual `0.1672`. A saida atual mostra:

```txt
baseline max residual = 0.0175
```

Top candidatos atuais por reducao de residuo:

```txt
T_sym3*u            max resid 0.0036, melhoria 79.48%
T_sym3_2d*u         max resid 0.0045, melhoria 74.43%
T_sym3_pure*u       max resid 0.0049, melhoria 72.05%
T_sym3_pure_all*u   max resid 0.0081, melhoria 53.62%
T_sym3_all*u        max resid 0.0122, melhoria 29.93%
```

Isso invalida a lista de ranking do relatorio colado como descricao da execucao
atual.

### Espectro Rankin inconsistente entre scripts

`c7_geometric_svd_analysis.py` e `c7_compute_and_test_invariants.py` reportam
espectros Rankin diferentes. Exemplo:

```txt
c7_geometric_svd_analysis.py: s2 ~ 0.10609, s3 ~ 0.02176, s4 ~ 0.00036
c7_compute_and_test_invariants.py: s2 ~ 0.04013, s3 ~ 0.01322, s4 ~ 0.0001299
```

Antes de interpretar geometricamente os vetores singulares, e necessario
explicar essa diferenca: conjunto de orbitas, normalizacao, prefixo N,
projecao/base ou threshold podem nao estar identicos.

## Avaliacao Critica

**O que funciona:** a expansao orbital e o SVD mostram que a base atual de 23
termos nao captura o residuo C7. A separacao por classes geometricas tambem
localiza uma classe Rankin pequena com sinal mais estavel que GL2 e GSp4.

**Ponto fragil:** a secao de candidatos de peso 4 esta inconsistente com os
scripts atuais. Em particular, `T_mixed*p` nao e o melhor candidato reproduzido.

**Isso invalida tudo?** Nao. Invalida a conclusao especifica sobre o candidato
dominante e enfraquece a interpretacao final do relatorio. A parte espectral
continua util como diagnostico R1/R2.

**Correcao possivel:** congelar a versao do dataset, corrigir N=29 versus N=30,
unificar normalizacao entre scripts e repetir a avaliacao dos candidatos em
prefixos `N=24..30`, reportando sensibilidade a thresholds `1e-3`, `1e-4` e
`1e-5`.

## Status da Hipotese

Hipotese avaliada:

```txt
O residuo de C7 contem uma componente de peso 4 detectavel por SVD orbital e
parcialmente explicavel por invariantes Sym3/Rankin/Siegel.
```

Classificacao atual:

```txt
Status: Promissor, mas inconclusivo.
Nivel: R1 tendendo a R2 apenas para a direcao Rankin/Sym3_pure.
```

## Proximo Teste

1. Corrigir os scripts para imprimir sempre o N real.
2. Salvar no output: lista de primos, hash do JSON orbital e parametros de
   threshold.
3. Reexecutar `c7_compute_and_test_invariants.py` em N=28, N=29 e N=30.
4. Separar treino e holdout: ajustar candidatos em um prefixo e medir reducao
   nos novos primos.
5. Nao aplicar LLL global antes de ter mais linhas que features e antes de os
   candidatos sobreviverem ao holdout.

## Conclusao

O relatorio deve ser mantido como diagnostico exploratorio, nao como validacao
final. As partes de rank geral e classificacao orbital sao reproduziveis com
pequenas correcoes. A parte de invariantes candidatos precisa ser revisada:
na execucao atual, a evidencia aponta para `T_sym3_pure` e `T_sym3_pure*p`, nao
para `T_mixed*p`.
