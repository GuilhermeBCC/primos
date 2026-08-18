# Levantamento Teórico: SpokeBit V8 vs Nova Arquitetura de Domínios

Este documento estabelece o confronto direto entre a atual campeã absoluta de benchmarks (SpokeBit V8) e a proposição teórica da Nova Arquitetura baseada em Cascata Primorial e Purificação CRT O(1).

O embate clássico: **A perfeição do Silício e Microarquitetura (V8)** contra **A perfeição da Matemática Assintótica (Nova Arquitetura)**.

---

## 1. Complexidade e Classe Assintótica

### SpokeBit V8 (Crivo de Eratóstenes Otimizado)
- **Motor:** Tractor Sieve / Bucket Sieve / Múltiplos.
- **Classe Assintótica:** $\Theta(N \log \log N)$
- **Comportamento Limite:** Aumentando o limite $N$, o número de primos (fatores "riscadores") cresce, o que intensifica o trabalho sobreposto. Muitos compostos recebem *múltiplos crosses* (são marcados diversas vezes por diferentes tratores). O trabalho por número aumenta até o infinito.

### Nova Arquitetura (Cascata + CRT O(1))
- **Motor:** Expansão Top-Down Modular + Teste de Resíduos.
- **Classe Assintótica:** $\Theta(N / \ln\ln N)$
- **Comportamento Limite:** Aumentando $N$, a Cascata "sufoca" os números inviáveis logo nas primeiras expansões matemáticas. O volume real de candidatos decresce. Cada candidato viável passa por verificações O(1) de custo fixo e rigorosamente não-sobrepostas. O trabalho por número tende a zero.

**Vencedor Matemático:** Nova Arquitetura (Separação Assintótica massiva de $(\ln\ln N)^2$).

---

## 2. Realidade de Hardware (Pipeline e Cache)

Enquanto a Nova Arquitetura domina o quadro-negro da matemática pura, o SpokeBit V8 é um "Monstro de Microarquitetura" programado para explorar as particularidades físicas dos transistores.

### SpokeBit V8 (Vantagens Físicas Absolutas)
- **Zero Branches:** O *inner-loop* do trator (`k += P; bmp[k>>6] |= ...`) não contém nem um único `if`. As CPUs de arquitetura preditiva voam em pipelines sem desvios lógicos.
- **Cache L1 Seqüencial:** O bitmap é lido de forma contínua em blocos de 32 KB e com a memória alinhada, o que explora ao máximo os prefetchers e mantém a latência no estrato de ~1 ciclo de clock.
- **Zero Divisões:** Em nenhum momento no *loop* interior ele faz operação modular (`%`) ou divisão.

### Nova Arquitetura (Gargalos de Hardware Potenciais)
- **Penalty de Predição (Branching):** O teste de pureza exige blocos lógicos como `if (T1[r] == 0) { ... }`. A taxa com que compostos surgem é estatisticamente "ruidosa", causando *branch mispredictions* imprevisíveis que geram descartes da CPU (*pipeline flushes*), penalizando entre 15 e 20 ciclos cada erro.
- **Cache Aleatório (Random Access L2):** A consulta ao oráculo `T1[r]` acessa um array de 210~221 KB (que mora primariamente no Cache L2). O acesso de memória não será contínuo/suave, causando *Cache Misses* na L1 de até ~15 ciclos constantes.
- **O Fantasma do Módulo:** A fórmula purificadora demanda achar o resíduo (`s % M`). Divisão na CPU custa absurdos ~30 ciclos. Teremos que substituí-la forçosamente por módulos iterativos (`r += passo; if (r >= M) r -= M`).

**Vencedor em Hardware (Silício):** SpokeBit V8. 

---

## 3. O Confronto Prático de Volumes ("Operações Brutas")

Para a Nova Arquitetura ganhar do "Monstro de Hardware", ela é forçada a realizar **um volume dramaticamente menor de trabalho geral** para anular o peso da latência da L2 e dos *branches*.

**O Cenário de 1 Terabyte:**
- **SpokeBit V8:** Todos os $\approx 31.000$ primos intrusos disparam milhares de tratores riscando o mesmo array 32 KB dezenas de vezes sobre posições colidentes.
- **Nova Arquitetura:** A Cascata atua e não emite 85% do espaço bruto. Nos candidatos restantes, o Teste CRT faz o lookup de $1$ ciclo para anular 96% dos falsos-primos e invoca a Camada 2 apenas para o resquício (< 4%). 
- Em vez de dezenas de *crosses* de tratores por composto em memória contínua, temos 2 ou 3 *lookups* rígidos de memória esparsa. 

---

## 4. O "Crossover Point" (Ponto de Inflexão)

O limiar numérico onde as regras começam a virar o jogo:

1. **Até $100$ Bilhões ($10^{11}$):** O SpokeBit V8 deve obliterar. A latência de L2 e branch misses são imperdoáveis para $N$ curtos e médios contra processamento puro SIMD da L1.
2. **100 B a 2 Terabytes ($10^{12}$):** Zona de guerra intensa. O trabalho redundante do V8 começa a estressar o custo de gestão dos grandes *Buckets*, enquanto o limite assintótico da Cascata da Nova Arquitetura começa a inclinar a balança a seu favor. O vencedor dependerá do quão engenhosa será a implementação C do Oráculo CRT (Ex: transformá-lo num código Branchless e Vetorial).
3. **Escalas Extremas ($> 10$ Terabytes):** As leis de Eratóstenes entram em colapso. O *Heap Memory* estoura as tampas do hardware e as contínuas intersecções atrasam violentamente os ciclos vitais. A Nova Arquitetura se sobressairá em absoluto pois é projetada justamente para dominar o *espaço cego* da reta infinita.

## Conclusão para Implementação

Para competir nas Ligas Práticas contra o SpokeBit V8 na escala de Terabytes, não podemos programar a Nova Arquitetura num *loop* ingênuo. Será vital aplicar regras de hardware ao modelo teórico:
- Transformar `T1` numa tabela condensada (*Packed Masks*).
- Trocar `if(T1[r] == 0)` por **Branchless Bitwise AND** para que a CPU jamais tenha o pipeline corrompido.
- Agregar e escalar o *Módulo Incremental* com instruções SIMD (AVX2/AVX512), consultando candidatos em fileiras de 8 por vez para dominar o throughput de memória da L2.
