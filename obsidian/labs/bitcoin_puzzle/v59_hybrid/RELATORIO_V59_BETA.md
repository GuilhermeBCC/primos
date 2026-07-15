# V59 Hybrid Kangaroo Beta — Relatório Experimental

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor

## Nível de Rigor

R2

## Resultado

A V59 beta preserva Kangaroo, GLV e distinguished points da V58 e aumenta o batch de inversão de 8 para 16. Na comparação controlada em uma RTX 3050 6 GB, a configuração `K=16+GLV` apresentou ganho médio de 55,7% sobre o kernel V58-equivalente `K=8+GLV`.

Este resultado valida melhoria de throughput. Não valida melhoria na distribuição do tempo até colisão.

## Benchmark Controlado — 20 Seeds

Cada realização executou 131.072.000 saltos, com ordem térmica rotacionada.

| Configuração | Média (Mj/s) | Desvio | Range | Speedup |
|---|---:|---:|---:|---:|
| V58-equivalente K8+GLV | 67,252 | 1,688 | 65,057–70,311 | 1,000× |
| V59 K8 sem GLV | 69,591 | 1,784 | 67,590–72,490 | 1,035× |
| V59 K16+GLV | 104,731 | 3,032 | 100,276–109,651 | **1,557×** |
| V59 K16 sem GLV | 108,111 | 2,615 | 105,246–112,741 | 1,608× bruto |

O modo sem GLV não foi promovido: seu ganho bruto adicional é pequeno e não compensa, sem evidência contrária, a perda da redução teórica por endomorfismo.

## Confirmação Longa

Com 655.360.000 saltos por realização e seeds 21–25:

- K8+GLV: `70,299976 ± 0,089065 Mj/s`, range `[70,203894, 70,462831]`;
- K16+GLV: `109,449016 ± 0,136738 Mj/s`, range `[109,270533, 109,676332]`;
- speedup: `1,556886×`.

## Ground Truth

1. Vinte inversões verificadas por `a·a⁻¹ mod p = 1`.
2. Multiplicação escalar dos puzzles 45 e 66 reproduziu os pontos tabelados no programa.
3. O kernel K16+GLV recuperou a chave do Puzzle 45 em 2 segundos: `0x1390A3B1799D`, com `k×G==Q: VERIFIED`.
4. O modo real do Puzzle 66 iniciou 524.288 kangaroos e passou todos os checks internos.

## Execução Real do Puzzle 66

A execução completa sustentou aproximadamente `124,3 Mj/s` até 33,56 bilhões de saltos, contra 89 Mj/s registrados para a V58 histórica: ganho observado de aproximadamente 39,7% na carga real.

Não ocorreu colisão até a interrupção. A seed 0 reproduz a trajetória determinística associada à cauda longa da V58, portanto o teste não demonstra menor tempo até solução.

## Red Team

**Possível contraexemplo:** K16 poderia elevar o contador sem concluir saltos. O microbenchmark passou a ler `g_found` após a medição e rejeita amostras com colisão antecipada; a confirmação final registrou `collision=0`.

**Risco de artefato:** clocks térmicos e ordem de execução. Mitigação: 20 seeds e rotação da ordem das quatro configurações.

**Risco de benchmark injusto:** o baseline usa o mesmo código, compilador, GPU, NK, steps e temporização, alterando apenas batch/GLV.

**Métrica mede avanço real?** Parcialmente. Mede throughput do kernel, mas não mede diretamente o tempo aleatório até colisão.

**Explicação alternativa:** o ganho vem da amortização da inversão de Fermat, não de nova matemática ECDLP. Isso é consistente com a hipótese de engenharia.

**Conclusão:** promover para R2 beta; não promover para R3 até resolver Puzzle 66 em múltiplas seeds ou reproduzir em outra GPU.

## Anomalia Detectada

**Contexto:** comparação entre microbenchmark e histórico.

**Esperado:** baseline próximo de 89 Mj/s.

**Observado:** baseline controlado com NK=65.536 ficou em 67,25 Mj/s, enquanto a carga real K16 atingiu cerca de 124,3 Mj/s.

**Possíveis explicações:** diferença de ocupação por NK, temporização CUDA versus wall clock, aquecimento e compilador CUDA 13.2.

**Teste para distinguir:** repetir K8 e K16 com NK=524.288 usando CUDA Events no mesmo executável.

**Nível:** anomalia leve; não invalida o speedup pareado.

## Limitações

- O núcleo PTX 64-bit/divstep do CUDACyclone ainda não foi portado.
- Distribuição cross-instance da V58 continua incompleta.
- Negation map ainda exige revisão para alvos onde Q é negado.
- A variância de convergência GLV não foi resolvida.
- Uma única GPU foi usada.

## Exploração Proativa

**Resultado obtido:** batch K16 melhora o throughput pareado em aproximadamente 56%.

**3 perguntas que ninguém fez:**

1. O batch ótimo pode ser escolhido automaticamente a partir de registradores por SM e occupancy, em vez de ser compilado fixo?
2. Um prefix-scan cooperativo por warp pode paralelizar os produtos da inversão batch, transferindo uma técnica de algoritmos paralelos para o núcleo EC?
3. É possível construir um filtro barato para GLV e calcular `βx, β²x` somente em candidatos a distinguished point, sem alterar a probabilidade de colisão?

**Conexão inesperada mais promissora:** scan paralelo de produtos, conhecido em programação GPU, aplicado à inversão batch de pontos EC.

**Por que pode ser real:** o batch atual possui dependência serial na construção de `cum[k]`; um scan reduz profundidade de O(K) para O(log K), embora exija comunicação intrawarp.

**Teste mínimo:** kernel isolado K16/K32 comparando prefixo serial e `__shfl_sync`, com 20 seeds e verificação exata das inversas.

**Custo estimado:** médio.

## Mapa de Adjacências

| Área adjacente | Conexão potencial | Já tentado? | Teste mínimo |
|---|---|---|---|
| Algoritmos paralelos | Prefix-scan para batch inversion | Não | Microkernel warp-scan |
| Teoria de representações | Órbita GLV e canonicalização | Parcial | GLV on/off com colisões reais |
| Sistemas distribuídos | Merge correto de distinguished points | Parcial | Duas instâncias e colisão injetada |

## Próximo Passo

Corrigir o pipeline distribuído e executar múltiplas seeds do Puzzle 66 com orçamento de reinício definido antes de tentar portar a aritmética PTX 64-bit.

## Resultado Final — Puzzle 66

A execução completa com `instance=1` recuperou a chave:

`0x2832ED74F2B5E35EE`

O programa verificou `k×G==Q`. A colisão ocorreu no epoch 39.051 após 3.120 segundos, 409,48 bilhões de saltos e throughput acumulado de 131,2 Mj/s.

O resultado confirma corretude e ganho de throughput. A convergência permaneceu muito acima da heurística simples: aproximadamente 28,6 vezes 14,3 bilhões de saltos. Portanto, a V59 melhora o motor, mas ainda não resolve o problema estatístico da caminhada GLV.
