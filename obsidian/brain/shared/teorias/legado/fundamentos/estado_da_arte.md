# Estado da arte

Atualizado em 28 de marco de 2026.

## 1. Panorama geral

O estado da arte sobre numeros primos hoje pode ser resumido assim:

- sabemos muito sobre o comportamento medio dos primos;
- sabemos construir algoritmos excelentes para testar primalidade;
- sabemos encontrar primos gigantes com computacao distribuida;
- ainda nao resolvemos varias conjecturas centrais sobre a distribuicao fina.

Em outras palavras: a teoria assintotica e forte, a pratica computacional e
muito madura, mas a fronteira conceitual ainda tem varios problemas abertos.

## 2. Estado da arte computacional

### Maior primo conhecido

Em 28 de marco de 2026, o maior primo conhecido segue sendo

`2^136279841 - 1`,

um primo de Mersenne com `41.024.320` digitos decimais, registrado em
**outubro de 2024**.

O que isso mostra:

- records ainda sao dominados por familias especiais;
- computacao distribuida continua essencial;
- testes especializados valem muito mais que testes gerais nesse contexto.

### Como records sao encontrados

O fluxo tipico combina:

1. busca em formas especiais;
2. hardware distribuido;
3. teste de primalidade dedicado;
4. verificacao independente antes do anuncio final.

## 3. Estado da arte teorico

### Primalidade em tempo polinomial

Desde **2002**, com AKS, sabe-se que o problema de decidir se um numero e primo
pertence a `P` sem depender de hipoteses nao provadas.

Isso foi um marco conceitual enorme, mesmo que os melhores metodos praticos
continuem sendo outros.

### Lacunas entre primos

Um avancao decisivo veio em **2013**, quando Yitang Zhang provou que existem
infinitos pares de primos com distancia limitada por uma constante finita.

Depois disso, trabalhos de Maynard, Tao e do projeto Polymath reduziram o melhor
limite incondicional conhecido para **246**.

Interpretacao correta:

- ainda nao sabemos provar que existem infinitos pares de primos gemeos;
- mas sabemos que existe algum limite finito `H <= 246` que ocorre
  infinitamente muitas vezes como diferenca entre primos consecutivos.

### Padroes longos dentro dos primos

Tambem ja se sabe que os primos contem progressoes aritmeticas de comprimento
arbitrariamente grande. Esse resultado mudou a visao moderna de que, apesar da
raridade dos primos, eles ainda preservam estrutura combinatoria profunda.

## 4. Problemas em aberto

Os principais problemas ainda vivos na fronteira sao:

- **Hipotese de Riemann**: descreve com enorme precisao a oscilacao do erro na
  contagem de primos;
- **Conjectura dos Primos Gemeos**: existem infinitos pares `p, p + 2`?
- **Conjectura de Goldbach**: todo inteiro par maior que `2` e soma de dois
  primos?
- **Bateman-Horn**: modelo heuristico muito poderoso para prever quantas vezes
  polinomios assumem valores primos.

Em termos de importancia, a Hipotese de Riemann continua sendo a referencia
maior porque organiza boa parte da teoria analitica dos primos.

## 5. Leitura curta do momento atual

Se fosse resumir o estado da arte em uma frase:

> Ja dominamos muito bem a verificacao computacional e o comportamento medio dos
> primos, mas ainda nao dominamos completamente os padroes finos da sua
> distribuicao.

Para este projeto, isso e particularmente relevante porque a curva `total_inf`
fica do lado "bem compreendido" da teoria: ela depende de um produto classico
sobre primos e de uma aproximacao assintotica robusta, ligada a resultados do
tipo Mertens e Teorema dos Numeros Primos.
