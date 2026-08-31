---
id: CCL-c72-consolidado-full-data-agregado-2026-05-14
tipo_documento: sintese.relatorio_final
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c72_consolidado_full_data_agregado_2026-05-14.md`
> - **digest da origem:** `cb6714cd8182d577…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c72_atualizar_sinteses_full_data.py

---
# C72 — Consolidado Atualizado com Controle Full-Data Agregado

## Autor

Guilherme Farias Lima

## Status

Atualizacao de C61/C59 apos C71.

## Nivel de Rigor

**R3 parcial restrito com controle full-data agregado.**

Nao e R3 geral.

## Objetivo Central Atual

O objetivo central mais promissor da frente permanece:

```txt
Estabelecer assinaturas parciais de hiperplanos primoriais como estatisticas informacionais
controladas para classes locais de gaps de primos.
```

A formulacao operacional atual e:

```txt
Medir quantos bits operacionais de incerteza sobre classes locais de gaps sao removidos por uma
assinatura parcial, apos descontar controles negativos locais e massa estatistica.
```

## Atualizacao Principal Sobre C61

C61 dizia que ainda faltava controle full-data. C67-C70 executaram esse bloco e C71 auditou a
promocao. Portanto, o novo status remove a objecao de amostragem para o escopo testado.

## Afirmacao Mais Forte Sustentada

```txt
Em N=200M e N=300M, para classes locais de gaps, usando todos os gaps e 20 seeds de controle aleatorio agregado que preserva margens por (janela, spoke), mask8 apresenta B_excesso_random>0 e B_excesso/q>0 em alpha=0.675 e alpha=0.70 nos horizontes 5 e 10.
```

Forma curta:

```txt
mask8 tem informacao operacional controlada positiva com controle full-data agregado,
em dois alphas, duas escalas e dois horizontes.
```

## Linha Experimental Consolidada

| Bloco | Papel | Estado |
|---|---|---|
| C10-C14 | assinaturas, residuos e controles espectrais iniciais | exploratorio |
| C21-C31 | bits por hiperplano, custo-beneficio, estabilidade | R2 |
| C32-C40 | predicao OOS, escala 200M, memoria temporal | R2 forte |
| C41-C46 | horizonte 5 vs 10 e fronteira em alpha no 300M | R2 forte |
| C50-C53 | controles negativos e aplicacao do protocolo C57 | passou |
| C55-C57 | ponte T8/T9, definicao formal e protocolo padrao | passou |
| C58-C63 | R3 parcial restrito em desenho amostrado e duas escalas | passou |
| C64 | controle local mais forte preservando `(janela, spoke)` | passou |
| C65-C66 | viabilizacao e auditoria do controle full-data agregado | passou/inconclusivo tecnico |
| C67-C70 | controle aleatorio full-data agregado em quatro celulas | passou |
| C71 | auditoria formal full-data agregado | passou |
| C72 | atualizacao das sinteses C61/C59 | passou |

## Checks de Promocao C71

| check | status |
|---|---|
| duas escalas distintas | passou |
| dois alphas distintos | passou |
| quatro celulas escala-alpha | passou |
| horizontes 5 e 10 em todas as celulas | passou |
| ground truth passou em todos os testes | passou |
| full-data usado em todas as celulas | passou |
| 20 seeds em todas as celulas | passou |
| `B_excesso_random > 0` em todos os casos | passou |
| real vence maximo das seeds em todos os casos | passou |
| `B_excesso/q > 0` em todos os casos | passou |
| metrica C56 validada | passou |
| protocolo C57 validado | passou |

## Evidencia Numerica Full-Data

| escala | alpha | horizonte | `B_excesso_random_mean` | std | min | max | `B_excesso/q` medio |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 200M | 0.675 | 5 | 1.592599 | 0.000077 | 1.592460 | 1.592712 | 0.001351952 |
| 200M | 0.675 | 10 | 1.580715 | 0.000058 | 1.580637 | 1.580840 | 0.001341863 |
| 200M | 0.70 | 5 | 1.610055 | 0.000089 | 1.609858 | 1.610255 | 0.001322970 |
| 200M | 0.70 | 10 | 1.599070 | 0.000081 | 1.598953 | 1.599301 | 0.001313944 |
| 300M | 0.675 | 5 | 1.563024 | 0.000091 | 1.562890 | 1.563209 | 0.001116446 |
| 300M | 0.675 | 10 | 1.556894 | 0.000083 | 1.556736 | 1.557094 | 0.001112067 |
| 300M | 0.70 | 5 | 1.578207 | 0.000105 | 1.577956 | 1.578358 | 0.001089170 |
| 300M | 0.70 | 10 | 1.571438 | 0.000083 | 1.571305 | 1.571601 | 0.001084498 |

## Interpretacao Atual

O resultado tem tres camadas de suporte:

1. `mask8` vence baseline `spoke_only`;
2. `mask8` vence controles negativos locais preservando margens;
3. `mask8` mantem o sinal em full-data agregado com 20 seeds, dois alphas e duas escalas.

Isso fortalece a leitura T8/T9:

```txt
assinatura parcial -> bits operacionais removidos -> custo por hiperplano ativo.
```

## O Que Mudou Desde C61

| ponto | C61 | C72 |
|---|---|---|
| full-data | ausente | presente em C67-C70 |
| escalas | 300M e segunda escala parcial | 200M e 300M nos dois alphas |
| alphas | 0.675/0.70 no 300M, 0.70 no 200M | 0.675/0.70 no 200M e 300M |
| status | R3 parcial restrito fortalecido | R3 parcial restrito com controle full-data agregado |
| fragilidade dominante | amostragem e controle full-data ausente | extrapolacao e dependencia do tipo de controle |

## O Que Continua Nao Provado

Nao esta provado:

- lei geral dos gaps;
- resultado assintotico;
- causalidade estrutural forte;
- originalidade matematica frente a literatura externa;
- vantagem universal de uma configuracao de alpha/horizonte;
- previsao deterministica do proximo primo.

## Red Team Consolidado Atualizado

**Possivel contraexemplo:** uma terceira escala, outro alpha, outro particionamento temporal ou outro
controle negativo local pode reduzir `B_excesso`.

**Risco de artefato:** baixo para o escopo C71; medio para extrapolacao alem de `N=200M/300M`,
`alpha=0.675/0.70` e roda `W=30`.

**Risco de benchmark injusto:** baixo dentro do protocolo C57/C71, pois baseline, assinatura e
controle compartilham dados, janelas, suavizacao e alvo. O risco restante e escolha de controle.

**Explicacao alternativa:** `mask8` pode estar capturando uma estatistica local de densidade ou
mistura de classes ainda nao expressa em forma teorica fechada.

**Conclusao:** manter promocao restrita; nao promover para R3 geral.

## Decisao de Rota

Depois de C71, ha dois caminhos naturais:

| rota | ganho | risco que ataca | prioridade |
|---|---|---|---|
| terceira escala | reproducibilidade externa ao par 200M/300M | extrapolacao em escala | segunda |
| controle alternativo independente | robustez da interpretacao informacional | dependencia do tipo de controle | primeira |

Recomendacao:

```txt
C73: executar controle alternativo independente antes da terceira escala.
```

Motivo: C71 ja removeu a objecao de amostragem em duas escalas. A fragilidade mais perigosa agora
nao e falta de mais uma escala, mas a possibilidade de o sinal depender do desenho especifico do
controle agregado.

## Proximo Passo

**C73:** definir e executar um controle alternativo independente. Candidatos:

1. controle por permutacao dentro de buckets `(janela, spoke, gap_prior_bin)`;
2. controle por modelo marginal local que preserve contagens por janela e spoke, mas gere `mask8`
   por reamostragem estratificada independente;
3. controle cruzado usando assinatura deslocada temporalmente para preservar estrutura marginal e
   quebrar alinhamento local com o gap.

O criterio de sucesso e manter `B_excesso > 0` e `B_excesso/q > 0` em pelo menos um par
`N/alpha` ja auditado por C71, sem colapso frente ao novo controle.

## Validacao da Atualizacao

- Script: `codigos/c72_atualizar_sinteses_full_data.py`
- JSON: `resultados/c72_atualizacao_c61_c59_full_data_2026-05-14.json`
- Sintese publicavel atualizada: `resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md`
- Consolidado atualizado: `resultados/c72_consolidado_full_data_agregado_2026-05-14.md`
- Status: `C72_SINTESES_ATUALIZADAS_FULL_DATA_AGREGADO`
