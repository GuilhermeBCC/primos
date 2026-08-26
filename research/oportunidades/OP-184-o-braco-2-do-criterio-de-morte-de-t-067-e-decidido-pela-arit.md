---
id: OP-184
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-067 (agente-2, montador-contexto)
papel_alvo: planejador
criado_em: 2026-08-18
atualizado_em: 2026-08-26
---

# OP-184 — o braco 2 do criterio de morte de T-067 e decidido pela aritmetica antes de a tarefa rodar: o ponto mais barato que o satisfaz custa 156 h no piso da taxa medida em T-065, e nada na criacao da tarefa conferiu isso

## Oportunidade

O braco 2 do criterio de morte de `T-067` — *"falha se a faixa aritmetica alcancada nao superar
`m=4` em nenhum primo novo"* — nao pode ser satisfeito com o metodo que a tarefa nomeia, e isso e
decidivel por aritmetica sobre numeros ja publicados, sem rodar nada.

## Por que vale

**Medido nesta montagem**, a partir dos pares (coeficientes, segundos) que `RES-T-065` secoes 5.3
e 9 publicam. As tres taxas da coluna por fatoracao real, recomputadas:

| ponto | coeficientes | tempo | taxa |
|---|---:|---:|---:|
| `p=7, m=4` | 2 883 601 | 3,6 s | 8,01e+05 /s |
| `p=13, m=3` | 2 414 503 | 2,2 s | 1,10e+06 /s |
| `p=11, m=4` | 107 186 761 | 870,1 s | 1,23e+05 /s |

A taxa **cai** com o tamanho do inteiro, entao `1,23e5 /s` — a do ponto mais caro ja rodado — e
**piso**, nao previsao. O numero de coeficientes de um ponto e `N(N+1)/2` com `N = p^m`, calculado
em inteiros exatos:

| `p` | `m` | coeficientes | tempo a 1,23e5 /s |
|---|---:|---:|---:|
| 13 | 4 | 407 879 641 | 3 316 s (0,92 h) |
| 17 | 4 | 3 487 920 481 | 28 357 s (7,9 h) |
| 19 | 4 | 8 491 846 681 | 69 039 s (19,2 h) |
| 13 | 5 | 68 929 431 571 | 560 402 s (**156 h**) |

A justificativa que o proprio criterio carrega — *"`T-065` ja tem `m=4` em `p=7` e `p=11` por
fatoracao real e repetir a mesma altura em primo maior nao acrescenta faixa"* — forca a leitura de
que `m=4` em `p=13`, `17` ou `19` **nao** conta. Sob essa leitura o braco 2 exige `m >= 5` em
primo novo, cujo ponto mais barato e `p=13, m=5`: **156 h no piso**. Sob a leitura frouxa
(`m=4` onde ele nao existia), o unico ponto alcancavel e `p=13, m=4`, e os outros dois primos que
o titulo da tarefa nomeia continuam fora.

**O que se perde ao nao fazer.** Um criterio de morte que a aritmetica ja decidiu nao discrimina:
ele nao mede a hipotese, mede o orcamento. O papel do montador secao 4 exige criterio
**pre-registrado**, e este esta — mas pre-registrar um criterio impossivel produz uma tarefa cujo
veredito e conhecido antes da execucao. `T-067` sobrevive a isso porque o proprio criterio nomeia
o resultado do braco 2 (*"a curva de custo medida e o teto que ela impoe"*), o que e uma saida
honesta. O defeito e de **processo**, e por isso vai para o `planejador`: nada entre a proposta e
a criacao da tarefa conferiu o custo do ponto que o criterio exige, embora as tres taxas
necessarias estivessem publicadas no documento que originou a proposta.

## Custo estimado

Baixo, e a medicao ja esta acima. O conserto e de **procedimento**: quando a proposta nomeia uma
faixa, quem cria a tarefa multiplica a contagem do ponto pela taxa publicada antes de escrever o
criterio. Ordem de grandeza: paragrafo de norma no papel `planejador`, ou um portao em
`planejar.js` que exija orcamento declarado quando o criterio de morte nomeia faixa.

## Critério de morte

A tarefa derivada **falha** se:

1. a recomputacao das tres taxas a partir de `RES-T-065` nao reproduzir `8,01e5`, `1,10e6` e
   `1,23e5` — o que significaria que a base desta medicao esta errada;
2. `68 929 431 571` nao for `N(N+1)/2` para `N = 13^5 = 371 293`;
3. o executor de `T-067` alcancar `m >= 5` em primo novo dentro de uma rodada — o que provaria
   que a extrapolacao linear na taxa esta errada por mais de uma ordem de grandeza, e o achado
   morre por medicao melhor.

## Busca de duplicata

| busca | achado |
|---|---|
| `criterio de morte` em `research/oportunidades/` | nenhuma trata de criterio impossivel por custo |
| `OP-172` lida integralmente | mede que o poder discriminante vive no `m` pequeno e cai com o primo — **adjacente**: ela e sobre poder estatistico do ponto, esta e sobre viabilidade de CPU do ponto. Nao e duplicata, e as duas se somam |
| `orcamento`, `custo`, `CPU` em oportunidades abertas | `OP-118` (nulo sem poder medido) e a mais proxima em forma — controle que nao podia rejeitar —, mas o objeto e outro |
| `RC-T-065` | nomeia o braco 2 como *"o que de fato tem poder"*, sem medir o custo dele. Este documento mede |

## Decisão

**Encerrada em 2026-08-26 por migração de fila**, por regra do dono: a fila de oportunidades
passa a ser só ciência, e ferramenta do próprio fluxo, norma, processo e texto vão para a fila
de zeladoria.

O achado **não** foi descartado — está em [[research/zeladoria/Z-004-criterio-de-morte-que-nomeia-faixa-e-decidido-pela-aritmetic.md]], com o que está errado e o menor conserto já
escritos, e sai de lá por `resolver` ou `promover`. O mérito desta oportunidade não foi
julgado aqui: o que mudou foi a fila que a atende.

O corte aplicado é "ferramenta do próprio fluxo", não "é código": `m2_ec_fast.c`,
`hecke_ap.js` e os scripts de Kummer são instrumento científico e continuam na fila de
oportunidades. Medido: por extensão migrariam 53 das 238 abertas, e a leitura mostrou que a
maioria era ciência.
