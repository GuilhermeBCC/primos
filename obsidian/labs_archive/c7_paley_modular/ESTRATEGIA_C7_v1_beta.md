# Estrategia C7 v1 beta

## Autor

Guilherme Farias Lima

## Status

Hipotese estrategica / plano experimental

## Nivel de Rigor

R1

## Resumo

A frente C7 deve ser tratada como uma busca por formula exata de `c5(Gamma)`,
nao diretamente de `c7(P_p)`, usando duas trilhas acopladas:

1. trilha orbital Walsh-Hadamard para identificar blocos estruturais;
2. trilha escalar com 134+ primos para validar quais invariantes sobrevivem a
   holdout, LOOCV e extensao de escala.

O plano original de classificar 12.208 orbitas e aplicar SVD/PCA e correto como
direcao, mas precisa ser recalibrado: a matriz orbital atual tem apenas 16
primos e uma base polinomial de rank 14, deixando so 2 graus de liberdade. A
dimensao orbital `2` observada nao deve ser interpretada como dimensao exata do
espaco aritmetico.

## Diagnostico do Bloqueio

**Bloqueio:** os modelos atuais reduzem bem o residuo, mas ainda nao produzem
formula exata nem base aritmetica robusta para o termo residual.

**Tipo:** matematico, computacional e estatistico.

**O que ja foi tentado:**

- Symmetric cube 1-parametro e 2-parametros;
- triple Rankin-Selberg `T1/T2`;
- traces de genus 2 com prefixos simples e completos;
- invariantes torcidos `invH`, `Tq2`, `P1_sq*u`, `ABC*u`;
- selecao stepwise sobre chaves numericas do JSON.

**Por que falhou parcialmente:** varios termos bons em 56 primos morreram com
82 ou 134 primos. O efeito dominante ainda pode estar misturado com termos
polinomiais mal condicionados, invariantes redundantes, ou orbitas que ainda nao
foram classificadas por geometria.

## Validacao Executada Nesta Sessao

Arquivos lidos/executados:

- `obsidian/brain/.research/STATE.md`
- `obsidian/brain/REGISTRY.md`
- `obsidian/brain/.research/RETRACTIONS.md`
- `obsidian/brain/fronteiras/F-09_algebra_aritmetica_cliques.md`
- `obsidian/labs/c7_paley_modular/README.md`
- `obsidian/labs/c7_paley_modular/c7_paley_modular_report.md`
- `obsidian/labs/c7_paley_modular/analyze_c7_modularity.py`
- `obsidian/labs/c7_paley_modular/c7_rank_analysis.py`
- `obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/LOG.md`
- `obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/exp16_wht5_final.js`

Resultados reproduzidos:

```txt
[VALIDACAO]
hipotese: a base atual de C7 ainda deixa residuo nao explicado por invariantes conhecidos.
arquivo_teorico: obsidian/labs/c7_paley_modular/README.md
arquivo_teste: obsidian/labs/c7_paley_modular/c7_rank_analysis.py
entrada: c7_full_analysis.json, 134 primos, p=113..1997
resultado_esperado: residuo positivo apos modelo parsimonioso
resultado_obtido: baseline 23 termos max residual 198234.35, growth p^0.3264; stepwise reduz ate ~133979.5, mas com termos suspeitos/redundantes apos passo 7.
status: INCONCLUSIVO
nivel_rigor: R1
observacoes: selecao stepwise melhora ajuste numerico, mas nao prova estrutura aritmetica.
```

```txt
[VALIDACAO]
hipotese: a SVD/PCA orbital atual mede rank aritmetico de W5.
arquivo_teorico: obsidian/labs/c7_paley_modular/README.md
arquivo_teste: obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/exp16_wht5_final.js
entrada: exp16_wht5_results.json, 12.208 orbitas, 16 primos p=29..181
resultado_esperado: rank residual confiavel
resultado_obtido: base polinomial deg<=5,u<=2 tem rank 14 em 16 pontos; DOF=2; rank residual=2.
status: INCONCLUSIVO
nivel_rigor: R1
observacoes: DOF=2 torna o rank observado insuficiente para conclusao matematica.
```

## Estrategia Recomendada

### Fase 0: Higiene e alvo correto

Separar claramente os alvos:

- `c5(Gamma)`: objeto combinatorio natural da decomposicao WHT;
- `c7(P_p) = p(p-1)c5(Gamma)/42`: escala global;
- `W5(p)`: residuo apos subtrair partes polinomiais, c5, W3 e momentos
  verticais conhecidos.

Critério de sucesso desta fase:

- um script unico imprime `p`, `u`, `c5Gamma`, `c7Paley`, checagem
  `42*c7 == p*(p-1)*c5Gamma`, e todos os invariantes usados no modelo.

### Fase 1: Recalcular matriz orbital com mais primos

O SVD orbital so deve ser refeito quando houver pelo menos 40 primos, idealmente
64, porque a base polinomial e modular precisa consumir muitas dimensoes.

Procedimento:

1. ampliar `exp16_wht5_results.json` de 16 para 40+ primos;
2. usar sempre `c5(Gamma)` como alvo orbital;
3. projetar fora uma base fixa, nao escolhida por stepwise;
4. calcular rank com tolerancias relativas multiplas (`1e-8`, `1e-10`,
   `1e-12`);
5. repetir em prefixos de primos: 24, 32, 40, 48, 56.

Critério de sucesso:

- rank residual estavel em pelo menos 3 tamanhos de amostra e 3 tolerancias.

Critério de fracasso:

- rank cresce com o numero de primos ou muda com tolerancia; nesse caso a SVD
  ainda esta medindo subamostragem/condicionamento.

### Fase 2: Classificacao orbital antes de inventar invariantes

Nao classificar orbitas por regressao direta contra `c7`. Classificar por
assinatura estrutural:

- grafo dos 5 vertices com arestas internas selecionadas;
- fatores de ancoragem `v_i`, `v_i-1`, `v_i+1`;
- numero de fatores por variavel apos fixar 4 variaveis;
- genero esperado da curva hipereliptica resultante;
- degeneracoes e repeticoes de raizes.

Categorias propostas:

- `poly`: curvas degeneradas, somas de Jacobi, ou termos eliminaveis por
  `sum chi = 0`;
- `GL2`: uma familia Legendre efetiva;
- `Sym2/Rankin`: quadrados ou pares de traces;
- `Genus2/GSp4`: soma sobre quinta variavel com cinco ou seis raizes distintas;
- `mixed`: produtos de familias independentes;
- `residual_unknown`: orbitas sem identificacao.

Critério de sucesso:

- as 50 orbitas residuais de maior norma recebem uma etiqueta geometrica
  verificavel.

### Fase 3: Invariantes candidatos guiados pelas orbitas

Prioridade dos candidatos, em ordem:

1. **Momentos torcidos locais derivados das top orbitas**, nao uma familia
   generica de constantes. Exemplo: se a orbita fixa fatores
   `(v-1)(v+1)`, testar `sum chi(v^2-1)*P(a_p(v))`.
2. **Genus-2 com prefixo exatamente induzido pela orbita**, nao prefixo
   ad hoc. Para cada top orbita, derivar a curva e o peso antes de computar.
3. **Sym3 puro com subtracao correta**, isto e `a_p^3 - 2p a_p`, mas apenas
   quando a orbita realmente produz Sym3.
4. **Produtos Rankin-Selberg normalizados**, testando `T/p`, `T/sqrt(p)`,
   e projecao contra termos ja existentes para evitar duplicacao.

Critério de sucesso:

- candidato melhora holdout em 134 primos e permanece positivo ao estender para
  uma segunda faixa de primos.

Critério de morte:

- melhora apenas train, piora LOOCV, ou desaparece ao passar de uma faixa para
  outra.

### Fase 4: Ajuste racional somente no final

LLL deve ser a ultima etapa. Antes disso, exigir:

- rank residual estavel;
- familia de invariantes derivada das orbitas;
- coeficientes estaveis por bootstrap/prefixos;
- residuo inteiro pequeno e sem padrao modular obvio.

Critério de sucesso:

- residuo zero em todos os primos de treino e tambem em primos fora do treino.

Critério de fracasso:

- LLL encontra coeficientes com residuo zero no treino mas falha em holdout; isso
  e interpolacao.

## Red Team

**Hipotese avaliada:** C7 e explicado por peso 4 via Sym3/GSp4 apos decomposicao
das 12.208 orbitas.

**Possivel contraexemplo:** o LOG mostra que Sym3, triple products e genus-2
prefixos simples ja falharam ou foram instaveis em amostras maiores.

**Risco de artefato:** alto se a SVD usar 16 primos e base de rank 14.

**Risco de benchmark injusto:** medio; stepwise sobre muitas chaves com 134
pontos pode escolher redundancias numericas.

**Metrica mede o avanco real?** Parcial. Max residual e LOOCV ajudam, mas a
formula exata exige holdout e coeficientes racionais estaveis.

**Explicacao alternativa:** o residuo pode ser combinacao de orbitas de peso 2/3
ainda mal projetadas, nao necessariamente peso 4 novo.

**Conclusao:** manter beta; executar ampliacao orbital e classificacao geometrica
antes de promover qualquer invariante.

## Proximo Teste Minimo

Criar um script `c7_orbit_residual_audit.py` ou equivalente que:

1. leia `exp16_wht5_results.json`;
2. projete orbitas contra uma base fixa;
3. liste top orbitas por norma residual;
4. decodifique o bitmask de cada orbita em fatores de caracteres;
5. gere uma tabela `orbit_key, size, residual_norm, factors, geometric_tag`.

Esse teste e mais importante que ampliar o pool de invariantes, porque diz qual
geometria realmente aparece nas orbitas dominantes.

## Transferencia de Descoberta

**Descoberta original:** o pipeline orbital de C6 reduziu 996 orbitas a poucas
direcoes residuais interpretaveis.

**Frente de origem:** C6 Paley modular.

**Estrutura abstrata:** WHT -> orbitas S_k -> projecao de bases conhecidas ->
residuo -> identificacao geometrica.

**Frentes candidatas:** C7 agora; C8 futuramente apenas depois que C7 tiver
classificacao automatizada.

**Adaptação necessária:** para C7, a amostra orbital precisa crescer; com 16
primos o rank residual nao e confiavel.

**Teste minimo em outra frente:** aplicar auditoria de top orbitas em C7 e
verificar se as orbitas dominantes compartilham a mesma assinatura geometrica.

**Critério de sucesso:** top orbitas colapsam em poucas classes geometrico-
aritmeticas.

**Critério de fracasso:** top orbitas sao heterogeneas e sem assinatura comum.

**Risco de falsa analogia:** medio; C7 tem 12.208 orbitas, muito acima das 996
de C6, e pode exigir uma base maior de motivos.

## Especulacoes R0 nao pedidas

### R0-1: Hasse-Weil zeta de um arranjo, nao curvas isoladas

Se as orbitas dominantes misturam degeneracoes de varias curvas, entao o termo
correto pode ser traco de cohomologia de um arranjo hiperplane/hipereliptico,
porque cada orbita individual e apenas uma carta local.

Teste: agrupar orbitas por divisor discriminante comum e medir se os residuos
somados reduzem rank.

Risco de ser conhecido: alto.

### R0-2: Quatro anomalias mod 7 como filtro de congruencia

Se as anomalias `c7 mod 7 = 6` ocorrem somente em `p = 1 mod 28`, entao pode
haver um termo de congruencia modulo 7 invisivel na regressao real.

Teste: estender ate o proximo bloco de primos `p = 1 mod 28` e modelar
separadamente `c7 mod 7`.

Risco de ser conhecido: medio.

### R0-3: Rank residual por orbitas pode exigir base modular antes da base polinomial

Se a projecao polinomial consome quase todo o espaco em 16 primos, entao o rank
observado pode mudar ao projetar primeiro `c5`, `invA/B/C`, `Tq2`.

Teste: comparar rank residual com ordens de projecao diferentes usando QR
incremental estavel.

Risco de ser conhecido: baixo.
