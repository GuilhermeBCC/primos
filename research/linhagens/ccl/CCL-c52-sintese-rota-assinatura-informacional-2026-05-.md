---
id: CCL-c52-sintese-rota-assinatura-informacional-2026-05-
tipo_documento: sintese.nota_tecnica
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.md`
> - **digest da origem:** `f3484f194e0e9358…`
> - **o original declara:** *"Status: `C52_SINTESE_ROTA_ASSINATURA_INFORMACIONAL_OK`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c52_sintese_rota_assinatura_informacional.py

---
# C52: Sintese da rota da assinatura informacional

## Autor

Guilherme Farias Lima

## Status

Sintese Tecnica / Resultado Experimental Consolidado

## Nivel de Rigor

R2 forte; candidato a R3 parcial apos reproducao com controle negativo em outro alpha, outra escala
ou avaliacao full-data.

## Objetivo Central Consolidado

Estabelecer a assinatura parcial de hiperplanos primoriais como uma estatistica informacional legitima
para classes locais de gaps de primos.

Em forma operacional:

> As assinaturas parciais de hiperplanos, especialmente `mask8`, reduzem incerteza preditiva sobre
> classes de gaps alem do que e explicado por `spoke` e marginais simples. A escolha do horizonte
> temporal e parametro operacional de custo-beneficio, nao o mecanismo central.

## Hipotese Consolidada

Se a geometria modular dos hiperplanos carrega informacao local sobre gaps, entao uma assinatura
parcial como `mask8` deve:

1. melhorar log-loss fora da amostra contra `spoke_only`;
2. manter vantagem sob folds temporais e escalas diferentes;
3. sobreviver a controles negativos que preservam marginais;
4. ter seu ganho separavel da vantagem puramente estatistica de usar mais treino.

## Validacao Computacional

- Script: `codigos/c52_sintese_rota_assinatura_informacional.py`
- Entradas: resultados `C32..C44-C46`, `C50`, `C51`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c52_sintese_rota_assinatura_informacional.py > /tmp/c52_sintese_rota_assinatura_informacional.json
```

- Resultado salvo:
  `resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.json`
- Status: `C52_SINTESE_ROTA_ASSINATURA_INFORMACIONAL_OK`

Checks:

| Check | Status |
|---|---|
| todos os arquivos carregados | passou |
| checks obrigatorios verdadeiros | passou |
| ground truth de primos passou quando disponivel | passou |
| C50 controle negativo OK | passou |
| C51 decomposicao OK | passou |
| C42 inconclusivo esperado | passou |

## Evidencia Acumulada

| Bloco | Papel | Estado |
|---|---|---|
| C32 | predicao OOS inicial com `dead_count`, `pair_mask4`, `mask8` | OK |
| C33 | sensibilidade a suavizacao `lambda` | OK |
| C34 | folds alternativos | OK |
| C35 | reproducao em `N=200M` | OK |
| C36 | generalizacao temporal frente/reverso | OK |
| C37 | degradacao por distancia temporal | OK |
| C38 | treino fixo vs deslizante | OK |
| C39 | decomposicao prior local vs contadores locais | OK |
| C40 | horizonte de memoria temporal | OK |
| C41 | candidatos `5` e `10` em `N=300M` | OK |
| C42 | sensibilidade a alpha, regra uniforme falha | inconclusivo esperado |
| C43 | mapa alpha `0.40/0.50/0.60` | OK |
| C44-C46 | fronteira fina e desenhos deslocados | OK |
| C50 | controle negativo `mask8` embaralhada/pareada | OK |
| C51 | decomposicao informacao vs massa estatistica | OK |

## Resultado Central

### 1. `mask8` carrega informacao real

No C51, usando controle primario shuffle pareado por `spoke`:

| horizonte | excesso informacional de `mask8` |
|---:|---:|
| 5 | 1.563403 bits |
| 10 | 1.565478 bits |

Esse excesso e definido como:

```txt
I_excesso(k) = G_real(k) - E[G_ctrl(k)]
```

onde `G_real` e o ganho de `mask8` real contra `spoke_only`, e `G_ctrl` e o ganho da `mask8`
embaralhada pareada por `spoke`.

Interpretacao: o ganho de `mask8` nao e reproduzido por cardinalidade de estados nem pela marginal
`mask8 | spoke`.

### 2. Horizonte `10` e majoritariamente massa estatistica

Na decomposicao amostrada do C51:

| componente | valor |
|---|---:|
| `H_real = L_real(5) - L_real(10)` | 0.045089 |
| `H_massa = E[L_ctrl(5) - L_ctrl(10)]` | 0.043014 |
| `H_residuo = H_real - H_massa` | 0.002075 |
| parcela explicada por massa | 95.40% |
| parcela residual | 4.60% |

Interpretacao: a vantagem de `10` sobre `5` mede principalmente mais dados de treino. A escolha
`5` vs `10` deve ser tratada como decisao operacional.

### 3. A fronteira em alpha e sensivel ao recorte temporal

No C44-C46 full-data, em `alpha=0.675`:

| desenho | delta loss 5-10 | 5 vence loss |
|---|---:|---:|
| `20..29` | 0.000517 | 4/10 |
| `18..27` | -0.001291 | 6/10 |
| `15..24` | -0.002792 | 9/10 |

Interpretacao: nao ha uma fronteira universal unica para `5` vs `10`. O ponto de troca depende do
recorte temporal/local.

## Conclusao Defensavel Atual

A conclusao mais forte sustentada pelos dados e:

> `mask8`, como assinatura parcial dos hiperplanos de divisibilidade, e uma estatistica informativa
> para classes locais de gaps de primos. Seu ganho preditivo fora da amostra nao e explicado por
> `spoke`, por marginais simples ou por embaralhamento pareado da assinatura. A escolha do horizonte
> temporal e principalmente uma troca entre massa estatistica, custo e estabilidade local.

## O Que Foi Rebaixado

A interpretacao de que a fronteira `5` vs `10` revelaria uma estrutura profunda deve ser rebaixada.
Ela e util operacionalmente, mas nao e o centro da teoria.

Forma correta:

```txt
estrutura informacional = assinatura parcial dos hiperplanos
parametro operacional = horizonte de treino
```

## O Que Ainda Nao Foi Provado

- Nao ha prova de uma lei geral dos gaps.
- Nao ha afirmacao de causalidade estrutural forte.
- C50 ainda e amostrado, nao full-data.
- O controle negativo ainda nao foi repetido em `alpha=0.70`.
- O resultado ainda nao foi reproduzido com controle negativo em outra escala.

## Red Team

**Possivel contraexemplo:** uma versao full-data do controle negativo poderia reduzir o excesso
informacional estimado no C50/C51.

**Risco de artefato:** baixo para a existencia de sinal em `mask8` contra controles; medio para a
magnitude exata em bits por causa da amostragem no C50.

**Risco de benchmark injusto:** presente na comparacao `5` vs `10`, ja que `10` usa mais treino. A
decomposicao C51 mostra que esse risco e real e domina a vantagem de horizonte.

**Metrica mede o avanco real?** Parcial. Log-loss mede predicao operacional de classes de gap. A ponte
teorica com T8/T9 deve ser usada para converter isso em reducao de entropia por assinatura.

**Conclusao do Red Team:** manter a rota como R2 forte. Nao promover a R3 geral sem reproducao ou
controle full-data.

## Maturidade

Status atual:

```txt
R2 forte / candidato a R3 parcial
```

Para promover a R3 parcial, escolher pelo menos um caminho:

1. repetir C50 em `alpha=0.70`;
2. executar controle negativo full-data com `numpy`/compilador;
3. reproduzir o controle negativo em escala maior ou escala alternativa;
4. conectar C51 a T8/T9 em uma metrica formal de bits removidos por assinatura.

## Proxima Rota Recomendada

C55 parece o proximo passo mais produtivo teoricamente:

```txt
conectar I_excesso(C51) com T8/T9,
separando bits removidos pela assinatura
de bits ganhos por massa estatistica de treino.
```

Isso transforma a contribuicao experimental em uma linguagem teorica mais limpa.

Alternativa operacional:

```txt
C53: repetir C50 em alpha=0.70.
```

Essa alternativa fortalece a reproducao, mas gera menos sintese conceitual imediata.
