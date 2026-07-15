# C61 — Consolidado Atual da Pesquisa de Coordenadas Primoriais

## Autor

Guilherme Farias Lima

## Status

Consolidado tecnico da pesquisa ate C60.

## Nivel de Rigor

**R3 parcial restrito fortalecido** para a afirmacao operacional sobre `mask8`.

Nao e R3 geral, pois ainda faltam controle full-data, validacao ampla em mais escalas/alphas e
enquadramento externo de originalidade.

## Objetivo Central Atual

O objetivo central mais promissor da frente e:

```txt
Estabelecer assinaturas parciais de hiperplanos primoriais como estatisticas informacionais
controladas para classes locais de gaps de primos.
```

Em linguagem operacional, a pergunta principal deixou de ser "qual horizonte 5 ou 10 vence?" e passou
a ser:

```txt
Quanto de incerteza sobre classes locais de gaps e removida por uma assinatura parcial de hiperplanos,
apos descontar controles negativos e massa estatistica?
```

## Afirmacao Mais Forte Sustentada

A afirmacao mais forte sustentada ate aqui e:

```txt
mask8 tem informacao operacional controlada positiva em N=300M para alpha=0.675 e alpha=0.70,
e reproduz o sinal em segunda escala N=200M para alpha=0.70, sempre no desenho amostrado com
20 seeds e controle pareado por spoke.
```

Forma curta:

```txt
mask8 e uma assinatura parcial de hiperplanos com B_excesso>0 e B_excesso/q>0,
contra controles negativos preservando spoke, em mais de um alpha e mais de uma escala.
```

## Espinha Teorica Consolidada

### 1. Coordenadas primoriais

Os inteiros sao descritos por uma decomposicao em base primorial mista:

```txt
N = seed + c1*2 + c2*6 + c3*30 + ...
```

Essa decomposicao separa dois papeis:

- `spoke`: endereco residual fixo na roda;
- odometro: coordenada que conta deslocamentos/voltas dentro da roda.

### 2. Hiperplanos de divisibilidade

Para cada primo `q`, a condicao `q | N` vira uma condicao modular linear nos coeficientes primoriais.
Isso da a linguagem geometrica da teoria:

```txt
divisibilidade por q = hiperplano modular
```

### 3. Assinatura parcial

Truncando os hiperplanos ate um corte `Q`, obtemos uma assinatura parcial. Na roda `W=30`, a
assinatura `mask8` indica quais dos 8 spokes estao mortos por hiperplanos ativos no odometro.

### 4. Entropia e custo

T8/T9 foram traduzidos para a metrica operacional:

```txt
B_excesso = E[L_controle] - L_assinatura
B_excesso/q_count = B_excesso dividido pelo numero de primos q ativos
```

Assim, a teoria passa a medir nao apenas se a assinatura melhora a predicao, mas se ela melhora alem
do que e explicado por marginais preservadas.

## Linha Experimental Consolidada

| Bloco | Papel | Estado |
|---|---|---|
| C10-C14 | assinaturas, residuos e controles espectrais iniciais | exploratorio |
| C21-C31 | bits por hiperplano, custo-beneficio, estabilidade | R2 |
| C32-C34 | predicao OOS com `dead_count`, `pair_mask4`, `mask8` | R2 forte |
| C35-C40 | escala 200M, generalizacao temporal e memoria local | R2 forte |
| C41-C46 | horizonte 5 vs 10 e fronteira em alpha no 300M | R2 forte |
| C50 | controle negativo com `mask8` embaralhada/pareada | passou |
| C51 | separacao entre ganho real e massa estatistica | passou |
| C55 | ponte `I_excesso` com T8/T9 | passou |
| C56 | definicao formal de informacao operacional controlada | passou |
| C57 | protocolo padrao para assinaturas controladas | passou |
| C58 | auditoria e promocao para R3 parcial restrito | passou |
| C59 | sintese publicavel curta | criado |
| C60 | segunda escala em N=200M, alpha=0.70 | passou |
| C61 | consolidado atual | passou |

## Evidencia Numerica Principal

### N=300M, dois alphas

| escala | alpha | horizonte | q_count | `B_excesso` | `B_excesso/q` | vence controle maximo |
|---:|---:|---:|---:|---:|---:|---|
| 300M | 0.675 | 5 | 1400 | 1.563403 | 0.001116717 | sim |
| 300M | 0.675 | 10 | 1400 | 1.565478 | 0.001118199 | sim |
| 300M | 0.70 | 5 | 1449 | 1.580180 | 0.001090531 | sim |
| 300M | 0.70 | 10 | 1449 | 1.582122 | 0.001091871 | sim |

### Segunda escala

| escala | alpha | horizonte | q_count | `B_excesso` | `B_excesso/q` | vence controle maximo |
|---:|---:|---:|---:|---:|---:|---|
| 200M | 0.70 | 5 | 1217 | 1.610638 | 0.001323450 | sim |
| 200M | 0.70 | 10 | 1217 | 1.611887 | 0.001324476 | sim |

## Descobertas Novas Desde C52

### D1. A promocao R3 parcial restrita foi justificada

C58 confirmou que C50+C53+C56+C57 sustentam uma promocao restrita:

```txt
Em N=300M, mask8 tem B_excesso>0 e B_excesso/q>0 em alpha=0.675 e alpha=0.70,
vencendo controles globais e pareados por spoke.
```

Isso nao transforma o resultado em lei geral dos gaps, mas muda o estado da frente: ja nao e apenas
R2 forte; ha um R3 parcial restrito bem delimitado.

### D2. A segunda escala fortaleceu o resultado

C60 reproduziu o sinal em `N=200M`, `alpha=0.70`.

O resultado em 200M nao apenas manteve `B_excesso > 0`; tambem manteve `B_excesso/q > 0` e venceu o
controle pareado por `spoke` nos dois horizontes.

### D3. Horizonte 10 nao e o mecanismo central

A decomposicao se manteve:

| escala | alpha | `H_real` | `H_massa` | `H_residuo` | massa |
|---:|---:|---:|---:|---:|---:|
| 300M | 0.675 | 0.045089 | 0.043014 | 0.002075 | 95.40% |
| 300M | 0.70 | 0.044814 | 0.042872 | 0.001942 | 95.67% |
| 200M | 0.70 | 0.042451 | 0.041202 | 0.001249 | 97.06% |

A vantagem do horizonte `10` e quase toda reproduzida pelo controle negativo. Portanto o horizonte e
parametro operacional de massa estatistica, nao descoberta estrutural principal.

### D4. A fronteira alpha/horizonte e local

C41-C46 mostraram que a transicao entre horizonte `5` e `10` depende do recorte temporal e do alpha.
A interpretacao correta e:

```txt
alpha/horizonte = parametro operacional local
mask8/B_excesso = sinal informacional central
```

### D5. O custo-beneficio por hiperplano e pequeno, mas positivo

`B_excesso/q_count` fica na ordem de `0.001` bit por primo ativo. Isso combina com a teoria: cada
hiperplano individual e fraco, mas a assinatura agregada acumula muitos sinais pequenos.

## O Que Foi Rebaixado

A pesquisa rebaixou ou abandonou leituras mais fortes:

- fronteira universal `5` vs `10`;
- horizonte `10` como mecanismo estrutural principal;
- leitura espectral fraca antes de controlar hiperplanos;
- conclusao baseada apenas em ganho bruto sem controle negativo;
- qualquer afirmacao de predicao deterministica de primos.

## O Que Ainda Nao Esta Provado

Nao esta provado:

- lei geral dos gaps;
- resultado full-data;
- resultado assintotico;
- causalidade estrutural forte;
- originalidade matematica frente a literatura externa;
- vantagem estrutural universal de qualquer horizonte;
- previsao deterministica do proximo primo.

## Red Team Consolidado

**Possivel contraexemplo:** um controle full-data ou um controle que preserve marginais locais mais
finas pode reduzir a magnitude de `B_excesso`.

**Risco de artefato:** baixo para a existencia do sinal no desenho testado; medio para a magnitude
exata, pois a avaliacao supervisionada ainda e amostrada.

**Risco de benchmark injusto:** controlado para `mask8` por C57; real para horizonte `5` vs `10`, e
por isso a decomposicao `H_massa/H_residuo` e obrigatoria.

**Explicacao alternativa:** `mask8` pode estar capturando uma estatistica local de densidade dos gaps
que ainda nao foi expressa em forma matematica fechada.

**Conclusao:** manter `R3 parcial restrito fortalecido`. Nao promover para R3 geral.

## Rota Recomendada

### Proximo passo mais util

```txt
C62: repetir a segunda escala em alpha=0.675.
```

Motivo: isso espelha exatamente a dupla de alphas de C58 em uma segunda escala. Se passar, o resultado
fica mais simetrico:

```txt
N=300M: alpha=0.675 e 0.70
N=200M: alpha=0.675 e 0.70
```

### Depois

1. **C63:** auditoria formal atualizando o R3 parcial para incluir segunda escala.
2. **C64:** controle full-data quando houver ambiente vetorizado/compilado.
3. **C65:** controle negativo mais fino, preservando marginais locais adicionais.
4. **C66:** buscar/registrar referencias externas para enquadrar originalidade e precedencia.

## Validacao do Consolidado

- Script: `codigos/c61_consolidado_pesquisa_atual.py`
- JSON: `resultados/c61_consolidado_pesquisa_atual_2026-05-14.json`
- Status: `C61_CONSOLIDADO_PESQUISA_ATUAL_OK`

Checks:

| check | status |
|---|---|
| C50 controle negativo OK | passou |
| C53 alpha 0.70 OK | passou |
| C56 metrica validada | passou |
| C57 protocolo validado | passou |
| C58 R3 parcial promovido | passou |
| C60 segunda escala OK | passou |
| todo `B_excesso` positivo | passou |
| todo `B_excesso/q` positivo | passou |
| todos vencem controle maximo | passou |
| full-data ausente | verdadeiro |

## Conclusao

A frente tem agora um resultado central defensavel:

```txt
As coordenadas primoriais geram assinaturas parciais de hiperplanos; a assinatura mask8 possui
informacao operacional controlada positiva sobre classes locais de gaps, apos descontar controles
negativos preservando spoke, com reproducao em dois alphas no 300M e em segunda escala no 200M.
```

O caminho mais promissor para contribuicao geral nao e insistir no horizonte, mas fortalecer a ponte:

```txt
hiperplanos primoriais -> assinatura parcial -> bits operacionais removidos -> custo por hiperplano.
```
