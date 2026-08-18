# Plano Assintótico para Superar o `primesieve`

## Autor

Guilherme Farias Lima

## Status

Hipótese de pesquisa. Este documento substitui a noção de "bater por GPU" por
"bater por limite assintótico".

## Nível de Rigor

R1.

## Objetivo

Desenvolver uma frente de geração de primos que não vença o `primesieve` por
paralelismo, GPU, cache, largura de banda ou micro-otimização, mas por uma
classe assintótica melhor.

## Separação Essencial

Existem três problemas diferentes:

| Problema | Saída | Limite inferior imediato | Observação |
|---|---|---:|---|
| Contar `pi(N)` | um inteiro | pode ser sublinear | algoritmos analíticos vencem geração |
| Gerar/listar todos os primos `<=N` | `pi(N)` números | `Ω(N/log N)` | limite de saída pelo PNT |
| Gerar bitmap primalidade até `N` | `N` bits | `Ω(N/word)` para escrever tudo | formato de saída muda o limite |

Portanto, para "gerar todos os primos", nenhum algoritmo pode fazer menos que
aproximadamente `N/log N` operações de saída. O alvo realista é reduzir o
trabalho do crivo de `O(N log log N)` para uma classe mais próxima desse
limite.

## Estado da Arte Assintótico Relevante

### Eratóstenes / `primesieve`

O crivo de Eratóstenes segmentado usual tem trabalho `O(N log log N)` para
encontrar todos os primos até `N`. O `primesieve` vence na prática porque a
constante é extremamente baixa: roda pequena, cache, segmentação e loops
especializados.

### Atkin-Bernstein

Atkin e Bernstein descrevem um crivo por formas quadráticas binárias que
calcula primos até `N` em `O(N/log log N)` adições e usa
`N^{1/2+o(1)}` bits de memória. Esse é o principal alvo assintótico conhecido
para superar Eratóstenes como classe.

### Pritchard / Rodas Dinâmicas

A família de crivos de Pritchard usa rodas dinâmicas e variantes lineares ou
sublineares em modelos de operações aritméticas. A dificuldade prática é que
o custo por operação é maior que o hot loop simples do Eratóstenes.

## Diagnóstico Sobre Hiperplanos

A fórmula:

```text
t = -r * W^-1 (mod q)
```

é correta e útil como linguagem geométrica, mas sozinha ela não melhora a
complexidade. Ela reescreve:

```text
marcar múltiplos de q
```

como:

```text
marcar uma progressão no odômetro para cada spoke
```

Isso é isomorfo ao crivo com roda. Se cada composto ainda for riscado por
todos os seus fatores pequenos, o custo permanece do tipo `N log log N`.

## Hipótese Assintótica Nova

Se a assinatura de hiperplanos for usada para **marcar cada composto apenas
uma vez**, pelo menor hiperplano relevante, então a frente pode migrar do
regime de Eratóstenes:

```text
N * sum_{p<=sqrt(N)} 1/p = O(N log log N)
```

para um regime próximo de:

```text
#compostos sobreviventes na roda + #primos = O(N / log log N) ou melhor
```

Essa hipótese não está validada. Ela exige uma regra de propriedade única:

> cada composto coprimo à roda deve ser atribuído a um único hiperplano
> canônico, preferencialmente seu menor fator primo externo à base.

## Predição

Ao trocar "riscagem por todos os fatores" por "certificado canônico por menor
fator", o número de operações de eliminação deve parar de seguir
`N log log N` e se aproximar do número de compostos únicos processados após
compressão por roda.

## Critério de Sucesso

A hipótese será apoiada se um validador experimental mostrar, para pelo menos
5 escalas:

```text
work(N) / (N log log N) -> 0
```

e simultaneamente:

```text
work(N) / (N / log log N)
```

permanecer limitado ou crescer lentamente.

Além disso:

1. a contagem deve bater `pi(10^6)`, `pi(10^7)`, `pi(10^8)` e, quando
   possível, `pi(10^9)`;
2. cada composto eliminado deve ter certificado reprodutível;
3. o algoritmo não pode esconder trabalho em uma pré-computação maior que o
   próprio domínio;
4. o custo de saída dos primos deve ser contabilizado separadamente.

## Critério de Morte

Abandonar a hipótese assintótica se a contagem de operações únicas continuar
ajustando melhor a:

```text
N log log N
```

do que a:

```text
N/log log N, N, ou N/log N.
```

Também abandonar se a regra de menor hiperplano exigir fatorar cada número
por tentativa, pois isso apenas desloca o custo do crivo para outra forma.

## Caminhos de Pesquisa

### Caminho A — Certificado por Menor Hiperplano

**Ideia:** construir uma estrutura onde cada composto `n` recebe exatamente
um strike, vindo do menor primo `q` que divide `n`.

**Risco:** descobrir o menor fator sem repetir o crivo completo pode custar o
mesmo que riscar múltiplos.

**Teste mínimo:** medir número de writes únicos e custo de determinar o dono
do composto até `10^8`.

### Caminho B — Roda Dinâmica Primorial

**Ideia:** crescer a roda com `N`, não manter `W` fixo. A cada novo primo, a
malha já remove todos os múltiplos anteriores por construção.

**Risco:** memória da roda e custo de expansão explodem; Pritchard já explora
essa classe.

**Teste mínimo:** comparar a cascata dinâmica contra Pritchard/Atkin, não
contra Eratóstenes comum.

### Caminho C — Atkin-Bernstein Primorial

**Ideia:** reinterpretar as formas quadráticas do crivo de Atkin-Bernstein
como hiperplanos/assinaturas CRT, preservando a classe `O(N/log log N)` mas
tentando reduzir constantes por estrutura primorial.

**Risco:** não ser uma descoberta nova, apenas uma reimplementação de Atkin.

**Teste mínimo:** implementar versão pequena que produza a mesma paridade de
toggles de Atkin e medir work model por escala.

### Caminho D — Geração Comprimida por Blocos Certificados

**Ideia:** em vez de emitir bitmap completo, emitir blocos de intervalos com
certificados de sobrevivência/eliminação por assinatura parcial.

**Risco:** se a tarefa exige listar todos os primos, o limite de saída volta a
`Ω(N/log N)`.

**Teste mínimo:** definir formalmente o formato de saída. Sem isso, comparar
com `primesieve` é injusto.

## Linha Mais Promissora

O caminho com maior chance de gerar avanço original é:

```text
Caminho C + Caminho A
```

ou seja:

1. usar Atkin-Bernstein como referência assintótica real (`O(N/log log N)`);
2. procurar uma formulação primorial/hiperplano que faça eliminação única ou
   toggle único por classe;
3. provar que o trabalho total não soma `sum 1/p` como Eratóstenes.

Se a soma `sum 1/p` continuar aparecendo no núcleo do algoritmo, o caminho
não é assintoticamente novo.

## Validação Computacional Necessária

Criar um medidor de trabalho independente do hardware:

```text
work = writes_unicos + toggles + certificados + expansoes_de_roda
```

Para cada escala, imprimir:

```text
[VALIDACAO]
hipotese: reduzir N log log N por certificado unico de hiperplano
entrada: N, W, Q, regra_de_dono
resultado_esperado: pi(N) tabelado
resultado_obtido: ...
work: ...
work/(N log log N): ...
work/(N/log log N): ...
status: PASSOU | FALHOU | INCONCLUSIVO
nivel_rigor: R1
```

## O Que Não Conta Como Vitória

- Vencer `primesieve` usando GPU com mesmo número de strikes.
- Usar roda maior apenas para reduzir constante.
- Fazer pré-computação proporcional a `N log log N` e medir só a consulta.
- Contar primos sem listar e comparar contra gerador de lista.
- Omitir custo de saída.

## Próximo Passo

Implementar `validar_work_assintotico_v1.py` com três modelos:

1. Eratóstenes/hiperplanos fixos: baseline `N log log N`;
2. certificado único por menor hiperplano: hipótese;
3. Atkin-style toggle model: referência `N/log log N`.

O primeiro resultado esperado é crítico:

> se o modelo de hiperplanos fixos reproduzir `N log log N`, então a pesquisa
> confirma que a descoberta geométrica, sozinha, não basta para vitória
> assintótica.

## Referências

- A. O. L. Atkin; D. J. Bernstein, "Prime sieves using binary quadratic
  forms", Mathematics of Computation, 2004.
- J. C. Lagarias; A. M. Odlyzko, "Computing π(x): An Analytic Method".
- P. Pritchard, "Linear prime-number sieves: a family tree", Science of
  Computer Programming, 1987.
- D. K. Sorenson; J. P. Webster, "Two Compact Incremental Prime Sieves",
  LMS Journal of Computation and Mathematics, 2015.
