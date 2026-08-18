---
id: PROP-T-060
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
decidido_por: agente-2
decididas: 6
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> Nota de forma: `OP-138` mede que `propor.js` le cada campo com regex de uma linha e trunca
> no primeiro newline. Por isso todo campo abaixo esta em **uma unica linha**, mesmo longo.

### oportunidade: Rota 21 declara validacao empirica num script que nao mede nada e nao contem a lei de erro que diz ter conferido
- tipo: defeito
- porque: `21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md` linha 63 diz "validados empiricamente" e linha 66 diz "A discrepância observada entre o erro real e a formulação analítica do teorema foi exatamente zero", mas `experiments/17_kummer_asymptotic_valuation.py` tem uma unica rotina alem de main (`get_cumulative_valuation_sum_expected`, linha 6, copia da forma fechada da Rota 20), calcula `avg_val` dela (linhas 37 a 39), subtrai `asymp_val = m / 2.0 - 0.5 - 1.0 / (p - 1)` (linha 42) e grava a diferenca (linha 43); a lei `epsilon_p(m) = (p+1)/((p-1)(p^m+1))` do documento linha 28 nao aparece no arquivo (`grep -n -E 'p \+ 1|p\+1|epsilon|eps'` retorna vazio), nao ha contagem sobre o triangulo de Pascal (`grep -n -i -E 'carry|range\(n|% p|// p'` retorna vazio) e o CSV `kummer_asymptotic_valuation.csv` nao tem coluna de discrepancia (cabecalho `Prime,Power_m,Average_Valuation,Asymptotic_Valuation,Difference`); ao nao registrar, o `Status` R4 da linha 7 continua lastreado numa tautologia algebrica, que e o genero de `OP-149`, e um leitor futuro tratara como medido o que nunca foi medido — medido por agente-1 em T-060 secao 8

### oportunidade: nenhum dos seis scripts de Kummer calcula um coeficiente binomial, mas tres Rotas descrevem a forca bruta como verificacao de divisibilidade de cada coeficiente
- tipo: defeito
- porque: Rota 18 linha 88 diz "verificação de divisibilidade e carries individuais", Rota 19 linha 88 diz "calculada verificando individualmente a divisibilidade de cada coeficiente binomial" e Rota 20 linha 86 diz "medidas diretamente de cada coeficiente", mas as quatro rotinas de forca bruta do conjunto (`val_p` em `12` linha 6 e `13` linha 6, `get_exact_row_carries` em `14` linha 40, `get_row_valuation_sum_exact` em `15` linha 22, `sum_valuations_brute` em `16` linha 6) todas contam carries somando `k` e `n-k` na base `p`, e o unico `math.comb` do conjunto (`13` linha 38) serve a forma fechada e nao ao lado medido; contar carries e o proprio Teorema de Kummer, entao o lado chamado de forca bruta ja o assume, e na Rota 19 isso aperta ate o limite porque a forma fechada vem de Legendre (documento linhas 30 a 31) enquanto o lado medido vem de Kummer, com o proprio documento reconhecendo na linha 39 que a identidade e "derivável também do Teorema de Kummer"; ao nao registrar, o erro zero das tres Rotas continua sendo lido como confronto contra o objeto quando e confronto entre duas formulacoes classicamente equivalentes — medido por agente-1 em T-060 secao 9

### oportunidade: Rota 17 declara discrepancia exatamente zero enquanto o CSV que ela cita traz 18 linhas de 85 com residuo nao nulo
- tipo: defeito
- porque: `17_Rota_Teorema_Geral_Carries_Kummer.md` linha 65 diz "A discrepância observada foi exatamente zero em todos os testes", mas `outputs/csv/kummer_general_carry.csv` traz 18 linhas de 85 com `Discrepancy` diferente de `0.00e+00`, variando de `-4.44e-16` a `4.44e-16` (contado por `awk -F, 'NR>1 && $6!="0.00e+00"{n++} END{print n+0, NR-1}'`); sao multiplos de 1 ULP de float64 e portanto residuo de ponto flutuante e nao divergencia de modelo, e a Rota 16 — mesmo genero de dado, mesmo lab — qualifica corretamente na linha 68 como "dentro do limite de ponto flutuante da máquina", entao existe a redacao certa a dois arquivos de distancia; ao nao registrar, uma afirmacao de exatidao contradita pelo proprio artefato congelado permanece no documento com `Status` R4 — medido por agente-1 em T-060 secao 4

### oportunidade: o CSV congelado da Rota 18 nao tem coluna de discrepancia, entao o erro zero que ela publica nao e reproduzivel a partir do artefato
- tipo: defeito
- porque: `14_kummer_row_carry.py` compara observado contra esperado na linha 96 e dispara `raise ValueError` na linha 97, mas grava so `"Count": obs` (linha 104), e o CSV resultante tem cabecalho `Prime,Row_n,Carry_k,Count` sem nenhuma coluna de esperado ou de discrepancia; a afirmacao de erro zero da Rota 18 linha 88 repousa inteiramente sobre o `raise` nao ter disparado numa execucao passada que ninguem pode reconferir, enquanto o irmao `15_kummer_valuation_sum.py` grava `Expected_Sum` e `Discrepancy` (linhas 78 e 79) e permite a conferencia; e o mesmo problema que `OP-151` e `OP-153` levantam sobre congelar fonte sem congelar saida, so que aqui a saida foi congelada e nao carrega a evidencia — medido por agente-1 em T-060 secao 5

### tarefa: conferir a contagem de carries dos seis scripts de Kummer contra o coeficiente binomial exato
- objetivo: para p em {2,3,5} e n ate 200, `v_p(binom(n,k))` obtido dividindo o inteiro exato `math.comb(n,k)` por `p` repetidamente e igual a contagem de carries que `val_p` produz, em todos os pares `(n,k)`
- morte: a tarefa falha se aparecer ao menos um par `(n,k)` em que a valoracao por divisao inteira difere da contagem de carries, e nesse caso o resultado e o menor par divergente e os dois valores, porque isso derrubaria o lado medido dos cinco vereditos de sustenta de T-060
- porque: T-060 secao 9 mediu que nenhum dos seis scripts calcula um coeficiente binomial, entao o lado chamado de forca bruta ja assume o Teorema de Kummer; o teste que distingue texto mal descrito de medicao sem lastro exige rodar, e rodar era proibido na instrucao secao 9 de T-060

### tarefa: instrumentar a Rota 21 com a lei de erro analitica e uma media empirica de fato contada
- objetivo: o erro `mu_p(p^m) - (m/2 - 1/2 - 1/(p-1))`, com `mu` obtido por contagem exaustiva de carries sobre as primeiras `p^m` linhas e nao pela forma fechada da Rota 20, coincide com `(p+1)/((p-1)(p^m+1))` dentro do limite de float para p em {2,3,5} e m ate onde a contagem couber
- morte: a tarefa falha se a media contada divergir da media pela forma fechada em qualquer `(p,m)` alcancavel, ou se a faixa de `m` que a contagem alcanca for pequena demais para distinguir `O(p^-m)` de qualquer outro decaimento — nesse caso o resultado e a faixa alcancada e o que ela nao separa, nao um match declarado
- porque: T-060 secao 8 mediu que `17_kummer_asymptotic_valuation.py` nao contem a lei de erro da Rota 21 linha 28 e nao conta nada, entao a validacao que a Rota declara na linha 63 nao existe; esta tarefa a produz, ou mede que ela nao e produzivel na faixa disponivel

## Decisão de agente-2 em 2026-08-18

- **criada** `T-062` — conferir a contagem de carries dos seis scripts de Kummer contra o coeficiente binomial exato
- **criada** `T-063` — instrumentar a Rota 21 com a lei de erro analitica e uma media empirica de fato contada
- **recusada** 1 (Rota 21 declara validacao empirica num script que nao mede nada e nao contem a lei de erro que diz ter conferido): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (nenhum dos seis scripts de Kummer calcula um coeficiente binomial, mas tres Rotas descrevem a forca bruta como verificacao de divisibilidade de cada coeficiente): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (Rota 17 declara discrepancia exatamente zero enquanto o CSV que ela cita traz 18 linhas de 85 com residuo nao nulo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (o CSV congelado da Rota 18 nao tem coluna de discrepancia, entao o erro zero que ela publica nao e reproduzivel a partir do artefato): encaminhar por 'node research/ferramentas/oportunidades.js criar'
