---
id: CCL-c56-informacao-operacional-controlada-v1-2026-05-1
tipo_documento: investigacao.proposta
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c56_informacao_operacional_controlada_v1_2026-05-14.md`
> - **digest da origem:** `950cb83f8abda5de…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c56_validar_informacao_operacional_controlada.py

---
# C56: Informacao Operacional Controlada da Assinatura

## Autor

Guilherme Farias Lima

## Status

Proposicao formal para a metrica operacional; resultado experimental para `mask8`.

## Nivel de Rigor

R3 para as identidades algebricas da definicao.

R2 para a aplicacao experimental em gaps primoriais, pois depende do controle amostrado C50.

## Resumo

Este documento formaliza a quantidade introduzida em C55:

```txt
B_excesso = B_raw - B_ctrl
```

como **informacao operacional controlada da assinatura**.

A ideia e separar:

1. bits operacionais removidos pela assinatura real;
2. ganho esperado por uma assinatura-controle com mesmas marginais preservadas;
3. ganho por massa estatistica de treino.

## Problema

T8/T9 medem bits removidos por assinaturas via entropia/informacao mutua. Nos experimentos OOS
C32-C55, a metrica operacional e log-loss. Para conectar as duas linguagens sem superinterpretar o
resultado, precisamos de uma definicao que:

- use log-loss fora da amostra;
- desconte controles negativos;
- separe assinatura de massa estatistica;
- permita medir eficiencia por custo da assinatura.

## Definicoes

Considere:

- alvo discreto `Y`;
- baseline estrutural `S`, por exemplo `spoke`;
- assinatura real `A`, por exemplo `mask8`;
- familia de controles negativos `A*`, por exemplo `mask8` embaralhada pareada por `spoke`;
- custo `C(A)`, por exemplo `q_count`, numero de primos `q` ativos;
- desenho de treino/teste `D`;
- modelo probabilistico que produz log-loss medio fora da amostra.

Defina:

```txt
L_S(D)      = log-loss do baseline S
L_A(D)      = log-loss da assinatura real A
L_A*(D)     = log-loss de um controle A*
E[L_A*(D)]  = media sobre controles/seeds
```

### Definicao 1 -- Ganho bruto operacional

```txt
B_raw(A;D) = L_S(D) - L_A(D)
```

Ele mede quantos bits por exemplo o modelo com assinatura real ganha contra o baseline.

### Definicao 2 -- Ganho esperado do controle

```txt
B_ctrl(A;D) = L_S(D) - E[L_A*(D)]
```

Ele mede quanto ganho seria obtido por uma assinatura que preserva marginais especificadas, mas perde
a associacao real com o alvo.

### Definicao 3 -- Informacao operacional controlada

```txt
B_excesso(A;D) = B_raw(A;D) - B_ctrl(A;D)
```

Equivalente:

```txt
B_excesso(A;D) = E[L_A*(D)] - L_A(D)
```

Esta e a quantidade que C55 conecta a T8 como analogo operacional controlado dos bits removidos pela
assinatura.

### Definicao 4 -- Eficiencia operacional controlada

```txt
E_controlada(A;D) = B_excesso(A;D) / C(A)
```

Esta e a quantidade que C55 conecta a T9 como analogo operacional de bits removidos por hiperplano
ou por primo `q` ativo.

## Proposicao 1 -- Identidade de controle

Para qualquer baseline `S`, assinatura `A`, controle `A*` e desenho `D`:

```txt
B_excesso(A;D) = E[L_A*(D)] - L_A(D)
```

## Demonstracao

Pelas definicoes:

```txt
B_raw(A;D)  = L_S(D) - L_A(D)
B_ctrl(A;D) = L_S(D) - E[L_A*(D)]
```

Logo:

```txt
B_excesso(A;D)
= B_raw(A;D) - B_ctrl(A;D)
= [L_S(D) - L_A(D)] - [L_S(D) - E[L_A*(D)]]
= E[L_A*(D)] - L_A(D)
```

Portanto a informacao operacional controlada e exatamente a vantagem da assinatura real contra o
controle negativo medio. `□`

## Proposicao 2 -- Criterio operacional de sinal informativo

Se:

```txt
B_excesso(A;D) > 0
```

entao, no desenho `D`, a assinatura real `A` tem menor log-loss medio fora da amostra do que o
controle negativo medio `A*`.

Se alem disso:

```txt
L_A(D) < min_seed L_A*(D)
```

entao a assinatura real supera todos os controles testados.

## Demonstracao

Pela Proposicao 1:

```txt
B_excesso(A;D) = E[L_A*(D)] - L_A(D)
```

Se `B_excesso(A;D)>0`, entao:

```txt
E[L_A*(D)] > L_A(D)
```

ou seja, a assinatura real tem log-loss menor que o controle medio.

A segunda afirmacao segue diretamente da desigualdade:

```txt
L_A(D) < min_seed L_A*(D)
```

pois nesse caso a assinatura real vence todos os controles individuais testados. `□`

## Proposicao 3 -- Separacao de assinatura e massa estatistica

Para dois horizontes de treino `k1` e `k2`, defina:

```txt
H_real = L_A(k1) - L_A(k2)
H_massa = E[L_A*(k1) - L_A*(k2)]
H_residuo = H_real - H_massa
```

Entao:

```txt
H_real = H_massa + H_residuo
```

e `H_massa` mede a parte da vantagem de horizonte reproduzida pelo controle negativo.

## Demonstracao

A identidade segue da definicao:

```txt
H_residuo = H_real - H_massa
```

rearranjando:

```txt
H_real = H_massa + H_residuo.
```

A interpretacao operacional e: se o controle negativo preserva marginais/custos mas quebra a associacao
real da assinatura com o alvo, entao a diferenca de horizontes que ele ainda reproduz nao deve ser
atribuida diretamente a informacao estrutural da assinatura. `□`

## Relacao com T8

T8 usa:

```txt
I(Y;X) = H(Y) - H(Y|X)
```

Em log-loss fora da amostra, a reducao operacional correspondente e:

```txt
L_base - L_modelo.
```

C56 recomenda que, ao usar assinaturas com muitos estados, a quantidade reportada nao seja apenas:

```txt
L_spoke - L_mask8
```

mas sim:

```txt
B_excesso = E[L_controle] - L_mask8.
```

Assim, a afirmacao "a assinatura remove bits" fica condicionada ao controle escolhido.

## Relacao com T9

T9 mede:

```txt
bits removidos / hiperplanos usados.
```

Em C56:

```txt
E_controlada = B_excesso / C(A).
```

Para assinaturas primoriais ate `Q`, o custo natural usado em C55 foi:

```txt
C(A) = q_count = |{q <= Q : q primo, q nao divide W}|.
```

## Validacao Computacional

- Arquivo: `codigos/c56_validar_informacao_operacional_controlada.py`
- Entrada: `resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c56_validar_informacao_operacional_controlada.py > /tmp/c56_validar_informacao_operacional_controlada.json
```

- Resultado salvo:
  `resultados/c56_validacao_informacao_operacional_controlada_2026-05-14.json`
- Status: `C56_INFO_OPERACIONAL_CONTROLADA_OK`

Checks:

| Check | Status |
|---|---|
| C55 OK | passou |
| identidade `B_excesso = B_raw - B_ctrl` | passou |
| identidade `B_excesso/q_count` | passou |
| `B_excesso > 0` nos dois horizontes | passou |
| `B_excesso/q_count > 0` nos dois horizontes | passou |
| decomposicao `H_real = H_massa + H_residuo` | passou |

## Aplicacao Experimental em mask8

Para `alpha=0.675`, `q_count=1400`:

| horizonte | `B_excesso` | `B_excesso/q_count` |
|---:|---:|---:|
| 5 | 1.563403 | 0.001116717 |
| 10 | 1.565478 | 0.001118199 |

Separacao de horizonte:

| componente | valor |
|---|---:|
| `H_real` | 0.045089 |
| `H_massa` | 0.043014 |
| `H_residuo` | 0.002075 |
| massa estatistica | 95.40% |
| residuo | 4.60% |

## Interpretacao

A definicao C56 permite dizer de forma mais precisa:

> A assinatura `mask8` remove cerca de `1.56` bits operacionais de incerteza alem do controle pareado
> por `spoke`, no desenho amostrado C50/C55.

E evita dizer:

> Todo ganho de horizonte `10` e informacao estrutural da assinatura.

pois C51/C55 mostram que a maior parte do ganho de horizonte e reproduzida pelo controle.

## Red Team

**Possivel contraexemplo:** se um controle negativo mais forte reproduzir o ganho de `mask8`, entao
`B_excesso` caira ou podera ficar nao positivo.

**Risco de artefato:** a definicao algebrica e robusta; a aplicacao depende da escolha do controle e
do desenho experimental.

**Risco de benchmark injusto:** mitigado, mas nao eliminado. O controle deve preservar marginais e
custos relevantes para a comparacao.

**Metrica mede o avanco real?** Parcial. Mede vantagem operacional OOS contra controles, nao prova
lei geral sobre gaps.

**Conclusao:** C56 formaliza a metrica correta para a rota atual. A descoberta experimental continua
R2 ate reproducao em `alpha=0.70`, outra escala ou full-data.

## Limitacoes

- A positividade de `B_excesso` depende do controle escolhido.
- O controle usado ate aqui e shuffle pareado por `spoke`, nao uma prova contra todos os artefatos.
- O valor numerico vem de C50 amostrado.
- A metrica e operacional; nao e informacao mutua exata.

## Proximo Passo

C57 deve definir o protocolo padrao para futuras assinaturas:

```txt
1. escolher baseline;
2. escolher controle negativo que preserve marginais relevantes;
3. medir B_raw;
4. medir B_ctrl em 20 seeds;
5. reportar B_excesso e B_excesso/custo;
6. separar ganho de horizonte em H_massa e H_residuo.
```

Depois, C53 pode repetir a aplicacao em `alpha=0.70`.
