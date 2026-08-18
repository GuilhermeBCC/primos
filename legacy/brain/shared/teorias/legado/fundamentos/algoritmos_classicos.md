# Algoritmos

## Geracao de primos

Existem tres familias principais de tecnicas.

### 1. Divisao por tentativa

E a abordagem mais simples: para cada `n`, testa-se divisao por inteiros ate
`sqrt(n)`. O projeto hoje segue essa linha em `lib/tabela.js` e `public/app.js`.

Vantagens:

- codigo curto;
- facil de entender;
- suficiente para limites pequenos.

Limites:

- custo alto para `x` grande;
- recalcula muito trabalho ja conhecido.

### 2. Crivos

Para listar todos os primos ate `x`, o **Crivo de Eratostenes** e a referencia
classica. Em escala maior, entram versoes:

- segmentadas;
- com wheel factorization;
- paralelas;
- orientadas a cache.

Na pratica, quando o objetivo e listar muitos primos consecutivos, crivos quase
sempre vencem divisao por tentativa.

### 3. Busca em familias especiais

Para records, vale procurar em formas com testes especializados, por exemplo:

- `2^p - 1` para primos de Mersenne;
- formas de Fermat e repunits;
- outras familias com estrutura aritmetica favoravel.

## Testes de primalidade

Gerar candidatos e diferente de provar primalidade. O fluxo moderno costuma ter
duas etapas: filtragem rapida e prova final.

### Testes probabilisticos

Os mais usados em engenharia sao variantes de:

- **Miller-Rabin**;
- **Baillie-PSW**;
- filtros por pequenos primos antes dos testes principais.

Esses testes sao extremamente rapidos e, quando bem parametrizados, oferecem
risco de erro desprezivel para uso pratico, inclusive em criptografia.

### Testes deterministas gerais

O marco teorico e o algoritmo **AKS** (2002), que mostrou que primalidade esta
em tempo polinomial de forma incondicional.

Importancia:

- resolve um problema teorico historico;
- mostra que a decisao "n e primo?" pode ser feita em tempo polinomial sem
  hipoteses extras.

Limitacao pratica:

- AKS e importante do ponto de vista teorico;
- em software real, quase nunca e a melhor escolha.

### Provas praticas de primalidade

Quando se deseja um certificado forte de que o numero e primo, os metodos mais
usados sao:

- **ECPP** (Elliptic Curve Primality Proving);
- **APR-CL** em alguns cenarios;
- testes especializados para familias especiais, como **Lucas-Lehmer** para
  primos de Mersenne.

Estado pratico atual:

- para inteiros gerais muito grandes, ECPP e uma das referencias mais fortes;
- para formas especiais, testes dedicados costumam ser dramaticamente mais
  eficientes do que metodos gerais.

## O que seria "estado da arte" em software de primos

Hoje, um pipeline competitivo costuma combinar:

1. filtro modular por pequenos fatores;
2. geracao inteligente de candidatos;
3. um ou mais testes probabilisticos muito rapidos;
4. prova final com ECPP, APR-CL ou um teste especializado.

Isso vale tanto para pesquisa experimental quanto para aplicacoes praticas como:

- geracao de chaves RSA;
- busca por record primes;
- verificacao independente de resultados matematicos.

## Relacao com este projeto

O codigo atual usa divisao por tentativa, o que e coerente com o objetivo de
visualizacao e estudo. Se o projeto crescer para limites muito maiores, a troca
mais natural e:

1. substituir `gerarPrimosAte` por um crivo;
2. manter a logica de `gerarTabela`;
3. opcionalmente adicionar benchmarks comparando as abordagens.
