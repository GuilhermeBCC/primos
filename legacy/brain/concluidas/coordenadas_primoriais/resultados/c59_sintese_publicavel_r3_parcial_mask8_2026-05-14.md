# Informacao operacional controlada em uma assinatura parcial de hiperplanos primoriais

## Autor

Guilherme Farias Lima

## Status

Sintese publicavel curta.

Resultado: **R3 parcial restrito**.

## Resumo

Este trabalho avalia se uma assinatura parcial de hiperplanos primoriais, chamada `mask8`, contem
informacao operacional sobre classes locais de gaps de primos alem do que e explicado pela roda
classica (`spoke`) e por marginais preservadas.

Em `N=300M`, usando classes discretas de gaps, janelas fora da amostra, controles negativos com
20 seeds e shuffle pareado por `spoke`, a assinatura `mask8` apresenta informacao operacional
controlada positiva em dois cortes:

```txt
alpha = 0.675
alpha = 0.70
```

A afirmacao validada e restrita:

> Em `N=300M`, para classes locais de gaps e no desenho amostrado com 20 seeds, `mask8` apresenta
> `B_excesso > 0` e `B_excesso/q > 0` em `alpha=0.675` e `alpha=0.70`, vencendo controles negativos
> globais e pareados por `spoke`.

Esta sintese nao afirma lei geral dos gaps, resultado assintotico, controle full-data ou causalidade
estrutural forte.

## Contexto

A teoria de coordenadas primoriais descreve divisibilidade por primos `q` como hiperplanos modulares.
Ao truncar a familia de hiperplanos ate um corte `Q`, obtemos uma assinatura parcial da estrutura
local de divisibilidade.

Para a roda `W=30`, a assinatura:

```txt
mask8
```

indica quais dos 8 spokes estao mortos por hiperplanos ativos no odometro. Essa assinatura refina
estatisticas mais simples como `dead_count`.

## Metrica

O teste usa log-loss fora da amostra. Para baseline `spoke_only`, assinatura real `A=mask8` e controle
negativo `A*`, definimos:

```txt
B_raw      = L_spoke - L_A
B_ctrl     = L_spoke - E[L_A*]
B_excesso  = B_raw - B_ctrl
           = E[L_A*] - L_A
```

O custo da assinatura e:

```txt
q_count = numero de primos q ativos
```

e a eficiencia operacional controlada e:

```txt
B_excesso/q_count.
```

O controle primario e o shuffle pareado por `spoke`, que preserva a marginal `mask8 | spoke` e quebra
a associacao entre a assinatura e a classe de gap.

## Desenho Experimental

| parametro | valor |
|---|---:|
| limite | `N=300M` |
| ground truth | `pi(300M)=16252325` |
| roda | `W=30` |
| alvo | classes locais de gaps |
| baseline | `spoke_only` |
| assinatura | `mask8` |
| controle primario | shuffle pareado por `spoke` |
| seeds por controle | 20 |
| amostra | 30000 gaps por janela |
| total amostrado | 900000 registros |
| janelas de teste | `20..29` |
| horizontes | 5 e 10 janelas |

## Resultado Principal

| alpha | horizonte | `q_count` | `B_excesso` | `B_excesso/q` | vence controle maximo |
|---:|---:|---:|---:|---:|---|
| 0.675 | 5 | 1400 | 1.563403 | 0.001116717 | sim |
| 0.675 | 10 | 1400 | 1.565478 | 0.001118199 | sim |
| 0.70 | 5 | 1449 | 1.580180 | 0.001090531 | sim |
| 0.70 | 10 | 1449 | 1.582122 | 0.001091871 | sim |

Em ambos os cortes, `B_excesso` e positivo nos dois horizontes. A assinatura real vence o maximo dos
controles testados.

## Separacao do Horizonte Temporal

A vantagem de usar horizonte 10 em vez de horizonte 5 foi decomposta em:

```txt
H_real    = L_A(5) - L_A(10)
H_massa   = E[L_A*(5) - L_A*(10)]
H_residuo = H_real - H_massa
```

| alpha | `H_real` | `H_massa` | `H_residuo` | massa |
|---:|---:|---:|---:|---:|
| 0.675 | 0.045089 | 0.043014 | 0.002075 | 95.40% |
| 0.70 | 0.044814 | 0.042872 | 0.001942 | 95.67% |

Isto mostra que a maior parte da vantagem do horizonte 10 e reproduzida pelo controle negativo. Logo,
o horizonte temporal deve ser interpretado como parametro operacional de massa estatistica, nao como
mecanismo estrutural central.

## Contribuicao

A contribuicao validada e:

```txt
mask8 e uma assinatura parcial de hiperplanos com informacao operacional controlada positiva
em dois cortes alpha, no desenho N=300M amostrado.
```

Em termos de T8/T9:

- `B_excesso` e o analogo operacional controlado dos bits removidos pela assinatura;
- `B_excesso/q_count` e o analogo operacional controlado dos bits removidos por hiperplano ativo.

## Reprodutibilidade

Arquivos principais:

- `codigos/c50_controle_negativo_mask8_300m.py`
- `codigos/c53_aplicar_c57_alpha070_300m.py`
- `codigos/c56_validar_informacao_operacional_controlada.py`
- `codigos/c57_protocolo_assinaturas_controladas.py`
- `codigos/c58_auditoria_r3_parcial_mask8.py`

Resultados:

- `resultados/c50_controle_negativo_mask8_300m_2026-05-14.json`
- `resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.json`
- `resultados/c56_validacao_informacao_operacional_controlada_2026-05-14.json`
- `resultados/c57_protocolo_assinaturas_controladas_2026-05-14.json`
- `resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.json`

Auditoria:

```txt
C58_PROMOVER_R3_PARCIAL_RESTRITO
```

## Limitacoes

Esta sintese nao estabelece:

- lei geral dos gaps;
- resultado assintotico;
- resultado full-data;
- causalidade estrutural forte;
- vantagem estrutural do horizonte 10;
- originalidade matematica sem verificacao externa.

O controle supervisionado foi amostrado devido a limitacoes do ambiente computacional. A promocao e
R3 parcial restrita, nao R3 geral.

## Proximos Passos

Para fortalecer o resultado:

1. executar controle negativo full-data;
2. reproduzir em outra escala;
3. testar metodo alternativo que confirme `B_excesso > 0`;
4. verificar literatura externa para enquadrar originalidade e precedentes.
