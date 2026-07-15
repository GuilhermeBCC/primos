# Mapa de Possibilidades para Superar o `primesieve`

## Autor

Guilherme Farias Lima

## Status

Mapa de hipóteses. Nenhuma possibilidade abaixo deve ser tratada como
descoberta até passar por validação de trabalho e corretude.

## Nível de Rigor

R0/R1. Este documento define hipóteses testáveis.

## Ponto Central

O `primesieve` é muito difícil de bater porque seu núcleo já faz quase o
mínimo prático para um crivo de Eratóstenes segmentado:

```text
para cada primo p <= sqrt(N):
    riscar ~N/p múltiplos
```

O custo estrutural é:

```text
N * sum_{p<=sqrt(N)} 1/p ~= N log log N
```

Logo, existem apenas quatro formas reais de ganhar:

1. diminuir quantos `p` participam;
2. diminuir quantos múltiplos cada `p` risca;
3. riscar cada composto menos vezes;
4. mudar a representação da saída para não materializar tudo.

Ganhos de cache, GPU, SIMD, unroll e roda maior são constantes. Podem vencer
em uma máquina, mas não mudam a classe.

---

## Possibilidade 1 — Eliminação Única por Menor Hiperplano

### Alteração

Em vez de permitir que um composto seja atingido por vários primos divisores,
atribuir cada composto ao seu **menor fator primo externo à roda**.

Hoje, Eratóstenes faz:

```text
30 = riscado por 2, 3, 5
210 = riscado por 2, 3, 5, 7
n = riscado por todos os p | n, p <= sqrt(n)
```

A hipótese faria:

```text
n = riscado somente por lpf(n)
```

onde `lpf(n)` é o menor fator primo.

### Como isso reduziria interações

O número de interações deixaria de contar incidências `(p,n)` e passaria a
contar compostos únicos.

Modelo:

```text
Eratóstenes:  sum_p N/p ~= N log log N
Único dono:   #compostos ~= N - pi(N) ~= N
```

Ainda é `O(N)`, mas remove o fator `log log N`. Isso já supera
assintoticamente o `primesieve`.

### Problema

Descobrir `lpf(n)` sem já fazer um crivo completo pode custar o mesmo.

### Teste mínimo

Criar um medidor:

```text
work_unique_owner(N) = custo_de_atribuir_dono + writes_unicos
```

e comparar contra:

```text
N log log N
```

### Critério de sucesso

```text
work_unique_owner(N) / (N log log N) -> 0
```

em pelo menos 5 escalas.

### Critério de morte

Se a atribuição de dono exigir testar divisibilidade por vários `p` para cada
`n`, ela vira trial division disfarçada e deve ser abandonada.

---

## Possibilidade 2 — Roda Dinâmica que Remove Camadas por Construção

### Alteração

Não usar uma roda fixa `W=30`, `210` ou `510510`. Crescer a roda:

```text
W_k = p_1 p_2 ... p_k
```

e manter apenas os sobreviventes da camada anterior.

### Como isso reduziria interações

No crivo fixo, cada primo novo percorre uma faixa enorme de candidatos.
Na roda dinâmica, múltiplos dos primos anteriores já não existem na estrutura.

Interpretação:

```text
interações por camada ~= sobreviventes_da_roda
```

não `N/p` sobre o domínio completo.

### Onde pode ganhar

Se a expansão de roda for feita por cópia/transformação estruturada, o custo
por camada pode ficar próximo do tamanho do conjunto vivo, que é:

```text
N * prod_{p<=B}(1 - 1/p) ~= N / log B
```

### Problema

Pritchard já explora rodas dinâmicas. O risco é redescobrir um algoritmo
conhecido com constantes piores.

### Teste mínimo

Implementar apenas o modelo de trabalho:

```text
work_dynamic_wheel(N, k) = custo_expandir_roda + custo_filtrar_nova_camada
```

e comparar com Pritchard/Atkin, não apenas com Eratóstenes.

### Critério de sucesso

Mostrar redução clara contra `N log log N` sem memória explosiva.

### Critério de morte

Se a roda precisar materializar `W_k` grande demais, a memória vira o gargalo
e a hipótese morre para geração prática.

---

## Possibilidade 3 — Atkin-Bernstein Primorial

### Alteração

Abandonar a marcação por múltiplos e usar representação por formas
quadráticas, como Atkin-Bernstein, mas reinterpretada por classes CRT e
hiperplanos.

Atkin troca:

```text
n múltiplo de p
```

por condições do tipo:

```text
n = ax^2 + by^2
```

com toggles por classes residuais.

### Como isso reduziria interações

Atkin-Bernstein tem alvo conhecido:

```text
O(N / log log N)
```

em vez de:

```text
O(N log log N)
```

Essa é a rota assintótica mais concreta.

### Onde as descobertas entram

Os hiperplanos podem servir para:

1. reduzir classes residuais impossíveis antes do toggle;
2. organizar as formas quadráticas em blocos CRT;
3. evitar trabalho em regiões já mortas por primoriais;
4. criar uma versão segmentada com assinatura parcial.

### Problema

Se apenas reimplementarmos Atkin, não é descoberta nova. A contribuição precisa
ser uma redução de constantes ou uma prova/estrutura nova baseada em CRT.

### Teste mínimo

Implementar um `atkin_primorial_work_model.py` que conte:

```text
toggles_quadraticos
culls_squarefree
classes_CRT_descartadas
```

e compare com Eratóstenes por work, não por tempo.

### Critério de sucesso

`work/(N/log log N)` limitado e corretude contra `pi(N)`.

### Critério de morte

Se o squarefree culling custar linear alto e dominar o toggle, a vantagem
assintótica teórica pode não virar motor prático.

---

## Possibilidade 4 — Assinatura Parcial para Saltar Blocos Inteiros

### Alteração

Usar `dead_Q`, `load_Q`, `mask8` ou outra assinatura parcial para identificar
blocos onde todos os candidatos já estão mortos, evitando entrar no hot loop.

### Como isso reduziria interações

O `primesieve` entra em todo segmento e aplica os primos necessários.
Se a assinatura parcial provar que um sub-bloco inteiro é composto, o motor
pula o sub-bloco:

```text
interações = interações_em_blocos_vivos
```

em vez de:

```text
interações = interações_em_todos_os_blocos
```

### Problema

Para intervalos grandes, blocos totalmente mortos podem ser raros se o bloco
for grande demais. Se o bloco for pequeno demais, o overhead da assinatura
domina.

### Teste mínimo

Para vários tamanhos de bloco `B` e cortes `Q`, medir:

```text
skip_rate = blocos_totalmente_mortos / blocos_totais
overhead_assinatura
economia_liquida = strikes_evitatados - overhead
```

### Critério de sucesso

Economia líquida positiva crescendo com `N`.

### Critério de morte

Se `skip_rate` cair para zero quando `N` cresce, é só otimização local, não
ganho assintótico.

---

## Possibilidade 5 — Compressão da Saída

### Alteração

Não tentar emitir todos os primos como lista imediata. Emitir uma estrutura
compacta que certifica os sobreviventes por bloco:

```text
bloco + assinatura + exceções
```

### Como isso reduziria interações

Se a tarefa aceita uma representação comprimida, o limite inferior muda.
Listar primos exige:

```text
Ω(N/log N)
```

mas representar blocos certificados pode custar menos em alguns regimes.

### Problema

Isso muda o problema. Não é comparação justa com `primesieve` se ele está
emitindo lista/contagem exata e o novo motor emite certificado comprimido.

### Teste mínimo

Definir formalmente:

```text
decode(bloco_certificado) -> primos do bloco
```

e medir custo de codificação + decodificação.

### Critério de sucesso

Codificação sublinear por bloco com decodificação correta e mais barata que
recrivar.

### Critério de morte

Se decodificar custa o mesmo que crivar, não há ganho real.

---

## Possibilidade 6 — Contagem Primeiro, Geração Sob Demanda

### Alteração

Separar:

```text
contar pi(N)
```

de:

```text
gerar todos os primos <= N
```

Para contagem, usar métodos combinatórios/analíticos; para geração, emitir
apenas intervalos solicitados.

### Como isso reduziria interações

Se o usuário só precisa de `pi(N)`, não há necessidade de listar todos os
primos. Algoritmos de contagem podem ser sublineares em relação a `N`.

### Problema

Isso não bate `primesieve` no mesmo problema; troca geração por contagem.

### Teste mínimo

Criar interface com dois modos:

```text
count(N)
generate_interval(A, B)
```

e não comparar `count(N)` contra `primesieve` gerando lista.

### Critério de sucesso

Vencer em contagem com problema corretamente declarado.

### Critério de morte

Se o objetivo oficial continua sendo gerar todos os primos, essa frente é
auxiliar, não substituta.

---

## Possibilidade 7 — Hiperplanos com Inclusion-Exclusion Agrupada

### Alteração

Em vez de riscar hiperplanos um a um, agrupar interseções:

```text
H_p ∪ H_q ∪ H_r
```

por inclusão-exclusão local, removendo muitos compostos por operação de bloco.

### Como isso reduziria interações

O crivo comum marca cada hiperplano separadamente. Um bloco pré-computado de
uniões de hiperplanos poderia aplicar várias eliminações em uma operação.

### Problema

Pré-computar uniões de muitos hiperplanos cresce exponencialmente. Com poucos
hiperplanos, é roda maior, isto é, ganho constante.

### Teste mínimo

Medir para grupos de tamanho `g`:

```text
custo_precompute(g)
strikes_evitados(g)
memoria(g)
```

### Critério de sucesso

Existe `g(N)` crescente lentamente tal que:

```text
custo_total < N log log N
```

### Critério de morte

Se `g` precisa ficar constante para caber em memória, o ganho é apenas
constante.

---

## Tabela Resumo

| Possibilidade | Reduz interações? | Muda assintótica? | Maior risco |
|---|---:|---:|---|
| Menor hiperplano por composto | Sim | Talvez `N log log N -> N` | achar o dono custa caro |
| Roda dinâmica | Sim | Possível | memória/constantes; Pritchard |
| Atkin-Bernstein primorial | Sim | Sim, alvo `N/log log N` | virar reimplementação |
| Assinatura parcial pula blocos | Talvez | Incerto | skip rate cai |
| Saída comprimida | Sim, se aceitar novo formato | muda o problema | comparação injusta |
| Contagem primeiro | Sim | sim para `pi(N)` | não gera lista |
| Inclusion-exclusion agrupada | Talvez | só se grupo crescer | explosão de memória |

## Priorização

1. **Atkin-Bernstein primorial:** melhor chance de classe assintótica já
   conhecida e defensável.
2. **Menor hiperplano por composto:** melhor chance de contribuição original,
   mas alto risco.
3. **Roda dinâmica:** importante, mas precisa diferenciar de Pritchard.
4. **Assinatura parcial pula blocos:** útil como otimização se mostrar skip
   rate estável.

## Próximo Experimento Recomendado

Criar um validador de trabalho independente de hardware:

```text
validar_possibilidades_assintoticas_v1.py
```

Ele deve medir, para `N = 10^5, 10^6, 10^7, 10^8`:

1. work de hiperplanos fixos;
2. work de eliminação única ideal;
3. work estimado de Atkin-style toggles;
4. work de blocos puláveis por assinatura parcial.

O objetivo não é ganhar tempo ainda. É responder:

```text
qual hipótese realmente reduz interações?
```

Sem essa resposta, qualquer implementação rápida pode ser apenas engenharia.
