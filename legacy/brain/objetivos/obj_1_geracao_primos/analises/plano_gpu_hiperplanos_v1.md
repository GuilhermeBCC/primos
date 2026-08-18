# Plano GPU de Hiperplanos para Bater o Primesieve

## Autor

Guilherme Farias Lima

## Status

Hipótese de engenharia com validação R1 de corretude. Não é ainda benchmark
nem prova de superioridade sobre `primesieve`.

## Nível de Rigor

R1.

## Contexto Lido

Arquivos analisados:

- `obj_1_geracao_primos/README.md`
- `codigos/spokebit/SpokeBitElevationFracV3.c`
- `codigos/wavebit/WaveBitCayleyFusionV2.c`
- `codigos/cayley/ElevationFracCayleyFusionV2.c`
- `resultados/benchmarks/bench_resultados_2T.md`
- `resultados/benchmarks/bench_resultados_optimized.md`
- `pesquisas/coordenadas_primoriais/resultados/teoremas_hiperplano_odometro_v1.md`
- `pesquisas/coordenadas_primoriais/resultados/teorema_rotacao_hiperplanos_v1.md`
- `pesquisas/coordenadas_primoriais/resultados/sintese_contadores_primoriais_v1.md`
- `pesquisas/coordenadas_primoriais/codigos/c4_motor_cascata_viabilidade.js`

O `README.md` do objetivo foi lido e preservado sem modificação.

## Diagnóstico

Os motores CPU atuais já exploram:

- roda grande (`W=510510`, `phi(W)=92160`);
- segmentação L1 (`SEG_BITS=2^18`, 32 KB);
- bucket sieve para primos grandes;
- unroll no hot loop;
- paralelismo OpenMP;
- fusão Cayley/CRT para reduzir custo de inicialização.

Isso aproxima a arquitetura do território do `primesieve`: o gargalo deixa de
ser a fórmula matemática e passa a ser o custo de escrever bits de compostos
na memória.

A descoberta dos hiperplanos:

```text
t = -r * W^-1 (mod q)
```

é matematicamente correta, mas é isomorfa ao crivo com roda: para cada primo
`q` e spoke `r`, ainda é necessário marcar a progressão aritmética
`t = t0 + kq`. Portanto, a descoberta não elimina o trabalho total. Ela muda
a forma de paralelizar o trabalho.

## Hipótese

Se a marcação de progressões de hiperplanos for movida para GPU em janelas
grandes, então o motor pode superar `primesieve` porque a GPU executa milhares
de progressões independentes em paralelo e reduz a pressão de controle do
hot loop CPU.

## Predição

Ao executar o motor GPU em janelas `u32` de odômetro:

- a corretude deve reproduzir `pi(10^6)=78498` e `pi(10^7)=664579`;
- o throughput de marcação para primos médios/grandes deve superar o motor CPU
  local em strikes/s;
- o ganho só aparecerá se o bitmap ficar na GPU até a redução de `popcount`;
- se o bitmap voltar para CPU por janela, o ganho deve desaparecer.

## Critério de Sucesso

A hipótese será apoiada se, em comparação best-of-5:

1. o motor GPU retorna contagens corretas para os ground truths obrigatórios;
2. em `10^9`, o tempo total incluindo transferências fica abaixo do melhor
   motor CPU local;
3. em `10^10` ou maior, o tempo total fica abaixo de `primesieve` na mesma
   máquina;
4. a contagem final é feita no mesmo pipeline, sem omitir popcount ou
   transferência.

## Critério de Fracasso

A hipótese será enfraquecida ou abandonada se:

- atomics em memória global forem o gargalo dominante;
- o custo de montar `Strike[]` no host superar 20% do tempo total;
- a GPU vencer apenas em kernel isolado, mas perder no tempo end-to-end;
- a arquitetura exigir copiar bitmap inteiro para CPU a cada janela;
- `10^9` não superar o melhor motor CPU local após separar primos pequenos e
  médios.

## Red Team

**Possível contraexemplo:** o `primesieve` já minimiza tráfego em cache com
roda mod 30 e marcação altamente especializada. Uma GPU pode ter mais ALUs,
mas atomics aleatórios podem desperdiçar a vantagem.

**Risco de artefato:** alto se medirmos apenas o kernel de marcação sem
limpeza, popcount e transferência.

**Risco de benchmark injusto:** alto se `primesieve` contar primos e o motor
GPU apenas marcar compostos.

**Métrica mede avanço real?** Apenas tempo end-to-end com contagem correta.

**Conclusão:** pivot GPU é plausível, mas precisa ser tratado como R1/R2 até
existir benchmark completo.

## Arquitetura Proposta

### Fase 0 — Ground Truth e Validação

Arquivo criado:

```text
validacoes/validar_hiperplano_gpu_v1.py
```

Ele valida a fórmula de hiperplanos contra valores tabelados:

```text
pi(10^6) = 78498
pi(10^7) = 664579
```

### Fase 1 — Kernel de Strikes Médios/Grandes

Arquivo criado:

```text
codigos/webgpu_hiperplanos/hiperplano_sieve_v1.wgsl
```

O host precomputa:

```text
Strike = {spoke_idx, start_t_local, q}
```

com:

```text
start_t >= ceil((q*q - r)/W)
start_t == -r * W^-1 (mod q)
```

O shader marca:

```text
start_t, start_t + q, start_t + 2q, ...
```

em `atomic<u32>` words.

### Fase 2 — Primos Pequenos por Tile Denso

Não usar o kernel de atomics para primos pequenos. Para `q` pequeno, muitos
threads escrevem nas mesmas words. O caminho certo é gerar padrões densos por
tile e aplicar operações de bloco.

Estratégia:

- escolher `Q_dense`, por exemplo `q <= 1024` ou `q <= 4096`;
- gerar máscara densa de uma janela para esses `q`;
- copiar/aplicar o padrão por tile;
- deixar o kernel de atomics apenas para `q > Q_dense`.

### Fase 3 — Redução de Popcount na GPU

O bitmap deve permanecer na GPU. Um segundo shader reduz:

```text
primos_na_janela = bits_vivos - popcount(mask)
```

por spoke e por bloco. A CPU recebe apenas acumulados.

## Transferência das Descobertas Recentes

### Hiperplanos

Usar a fórmula de rotação como endereçamento do strike:

```text
t0 = -r * invW mod q
```

Isso remove simulação escalar de divisibilidade e transforma cada `q` em uma
progressão independente.

### Assinatura Parcial

A pesquisa de coordenadas primoriais mostrou que cortes parciais `Q` carregam
informação operacional. No motor GPU isso vira `Q_dense`: um corte para decidir
quais hiperplanos entram como padrão denso e quais entram como strikes.

### Uniformidade Tensorial

A uniformidade das classes CRT sugere que o balanceamento por spoke tende a
ser regular. Isso favorece distribuir workgroups por spoke ou por faixas de
spokes sem grandes hot spots, mas precisa ser medido.

## Limites da Proposta

1. WebGPU/WGSL portátil usa `u32`; escalas maiores exigem segmentação por
   odômetro local.
2. Atomic OR global pode ser lento em GPUs integradas ou quando `q` é pequeno.
3. O custo de gerar e ordenar `Strike[]` pode anular o ganho se feito a cada
   janela.
4. A arquitetura só compete com `primesieve` se a redução de popcount também
   ficar na GPU.

## Pacote Mínimo de Avanço

Para promover para R2:

1. harness WebGPU funcional;
2. validação `pi(10^6)` e `pi(10^7)` dentro do output;
3. medição end-to-end em pelo menos `10^8` e `10^9`;
4. comparação com motor CPU local e `primesieve`;
5. relatório com ambiente, GPU, navegador/runtime, flags e tempos best-of-5.

## Próximo Passo

Implementar o harness WebGPU com três passes:

1. `clear_mask`;
2. `hiperplano_sieve_v1`;
3. `popcount_reduce`.

Depois medir a matriz:

| Escala | Meta |
|---:|---|
| `10^8` | provar corretude e custo end-to-end |
| `10^9` | vencer CPU local ou abandonar atomics puros |
| `10^10` | primeira comparação séria contra `primesieve` |

## Conclusão

O caminho para bater `primesieve` não é repetir o crivo CPU em outra sintaxe.
O ganho possível está em usar os hiperplanos como uma representação de
renderização booleana: padrões densos para primos pequenos, strikes paralelos
para primos médios/grandes e redução de popcount dentro da GPU.

Até existir benchmark end-to-end, a proposta permanece hipótese R1. A
descoberta matemática justifica o desenho do motor, mas a vitória sobre
`primesieve` depende de tráfego de memória, atomics e custo de transferência.
