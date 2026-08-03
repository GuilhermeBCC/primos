# V59 Hybrid Kangaroo — Hipótese de Engenharia

## Autor

Guilherme Farias Lima

## Status

Hipótese experimental

## Nível de Rigor

R1 — teste exploratório

## Hipótese

Se o motor Kangaroo V58 preservar a busca `O(sqrt(R))`, mas reduzir o custo por salto com decisões aprendidas do CUDACyclone — batch configurável, GLV opcional, temporização CUDA precisa e menor overhead de controle — então o throughput sustentado aumentará sem perda de corretude.

## Predição

Em uma RTX 3050 6 GB, ao executar o mesmo kernel e a mesma carga sintética por pelo menos 20 realizações independentes, alguma configuração V59 deverá superar o baseline V58 em pelo menos 25% na média de saltos por segundo.

## Critério de Sucesso

1. Ground truth: multiplicação escalar e reconstrução corretas nos casos conhecidos dos puzzles 45 e 66.
2. Sanity check: zero falhas em pelo menos 20 seeds por configuração.
3. Performance: média V59 pelo menos 25% superior à média V58 sob a mesma GPU, duração e carga.
4. Reportar média, desvio-padrão, mínimo e máximo.

## Critério de Fracasso

A hipótese será enfraquecida se nenhuma configuração alcançar ganho de 10%, se ocorrer qualquer falha de corretude ou se o ganho desaparecer ao aumentar a duração do benchmark.

## Critério de Morte da Hipótese

**Hipótese:** otimizações transferidas do CUDACyclone melhoram o núcleo Kangaroo.

**Critério de morte:** abandonar uma variante se falhar ground truth, produzir resultado dependente da seed ou ficar abaixo de 1,10x do baseline em 20 realizações.

**Número máximo de tentativas antes de pivotar:** 4 configurações principais.

**Sinal mínimo para continuar:** ganho médio de 10% sem regressão de corretude.

**Custo estimado de continuar:** médio.

## Configurações Planejadas

- V58-equivalente: `BATCH_K=8`, GLV ligado.
- V59-A: `BATCH_K=8`, GLV desligado.
- V59-B: `BATCH_K=16`, GLV desligado.
- V59-C: `BATCH_K=16`, GLV ligado.

## Red Team Planejado

- Verificar se o contador mede saltos efetivamente concluídos.
- Impedir que inicialização, I/O ou arquivo de vitória contaminem a medição.
- Usar 20 seeds e ordem intercalada das configurações.
- Repetir a melhor configuração em duração maior.
- Não comparar `keys/s` do CUDACyclone com `jumps/s` do Kangaroo.

## Limitação Inicial

Esta etapa testa engenharia de throughput, não demonstra redução da complexidade assintótica nem viabilidade prática do Puzzle 135.
