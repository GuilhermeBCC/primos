# Motor GPU de Hiperplanos — Notas de Implementacao

## Autor

Guilherme Farias Lima

## Status

Protótipo R1. A corretude da projeção é validada por
`../../validacoes/validar_hiperplano_gpu_v1.py`. O kernel WGSL ainda precisa
de harness WebGPU e benchmark real.

## Decisão de Arquitetura

A fórmula dos hiperplanos não reduz a complexidade assintótica do crivo:
ela reescreve o mesmo trabalho como projeção no odômetro. A vantagem esperada
contra `primesieve` só pode vir de executar o hot path de marcação com custo
menor na GPU.

Por isso, o motor deve ser híbrido:

1. **Primos pequenos:** gerar padrões densos por tile e aplicar OR/AND de
   blocos. Não usar atomics por strike pequeno; isso causa contenção e tráfego
   repetido.
2. **Primos médios/grandes:** usar lista de `Strike` precomputada no host e
   lançar milhares de projeções paralelas.
3. **Contagem:** reduzir `popcount` na GPU por bloco e transferir apenas os
   acumulados, não o bitmap inteiro.

## Correções Necessárias ao Kernel Ingênuo

O kernel simples:

```wgsl
g = -s * W^-1 mod q
while (g < janela) mark(g), g += q
```

é incompleto por três motivos:

- precisa começar em `q*q`, senão cruza o próprio primo `q`;
- precisa operar em janela segmentada, com `segment_t0` conhecido no host;
- WGSL portátil não tem `u64`, então offsets absolutos devem ser quebrados em
  janelas `u32`.

O kernel `hiperplano_sieve_v1.wgsl` resolve isso movendo `start_t` para o
host. O shader só executa:

```text
mark(start_t + k*q)
```

dentro da janela local.

## Critério de Sucesso

Para considerar o pivot GPU promissor:

- corretude: `pi(10^6)` e `pi(10^7)` devem bater os valores tabelados;
- throughput: o kernel de marcação deve ultrapassar o melhor CPU local em
  strikes/s no mesmo domínio;
- transferência: o tempo de cópia CPU↔GPU deve ficar abaixo de 10% do tempo
  total para janelas grandes;
- comparação justa: usar mesma entrada, mesma contagem final e best-of-5
  contra `primesieve`.

## Critério de Morte

Abandonar o caminho WebGPU se qualquer item ocorrer após otimização básica:

- atomics reduzem o throughput para abaixo do motor CPU em `10^9`;
- custo de montagem dos `Strike` no host passa de 20% do tempo total;
- leitura de bitmap para CPU domina o tempo;
- o motor só vence quando omite contagem, validação ou custo de transferência.

## Próximo Passo Técnico

Criar harness WebGPU com três passes:

1. limpar bitmap da janela;
2. aplicar `hiperplano_sieve_v1.wgsl`;
3. reduzir popcount por spoke e por bloco.

Depois medir `10^8`, `10^9` e `10^10` contra os motores CPU já existentes.
