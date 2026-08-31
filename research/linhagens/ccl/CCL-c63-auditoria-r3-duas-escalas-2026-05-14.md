---
id: CCL-c63-auditoria-r3-duas-escalas-2026-05-14
tipo_documento: avaliacao.auditoria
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c63_auditoria_r3_duas_escalas_2026-05-14.md`
> - **digest da origem:** `77db1808ffb203d4…`
> - **o original declara:** *"Status: `C63_PROMOVER_R3_PARCIAL_DUAS_ESCALAS`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c63_auditoria_r3_duas_escalas.py

---
# C63 — Auditoria R3 Parcial para Dois Alphas e Duas Escalas

## Autor

Guilherme Farias Lima

## Status

Auditoria de promocao restrita.

## Nivel de Rigor

**R3 parcial restrito fortalecido: dois alphas e duas escalas.**

Nao e R3 geral.

## Afirmacao Auditada

```txt
mask8 tem informacao operacional controlada positiva em dois alphas e duas escalas.
```

## Escopo Aprovado

A afirmacao aprovada e:

```txt
Em N=200M e N=300M, para classes locais de gaps e no desenho amostrado com 20 seeds,
mask8 apresenta B_excesso>0 e B_excesso/q>0 em alpha=0.675 e alpha=0.70,
vencendo controles negativos globais e pareados por spoke nos horizontes 5 e 10.
```

## Afirmacoes Nao Aprovadas

C63 nao aprova:

- lei geral dos gaps;
- resultado full-data;
- resultado assintotico;
- causalidade estrutural forte;
- vantagem estrutural do horizonte `10`;
- previsao deterministica de primos;
- originalidade matematica sem verificacao externa.

## Entradas da Auditoria

- `C50`: `N=300M`, `alpha=0.675`;
- `C53`: `N=300M`, `alpha=0.70`;
- `C60`: `N=200M`, `alpha=0.70`;
- `C62`: `N=200M`, `alpha=0.675`;
- `C56`: definicao de informacao operacional controlada;
- `C57`: protocolo padrao para assinaturas controladas.

## Validacao Computacional

- Script: `codigos/c63_auditoria_r3_duas_escalas.py`
- JSON: `resultados/c63_auditoria_r3_duas_escalas_2026-05-14.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c63_auditoria_r3_duas_escalas.py > /tmp/c63_auditoria_r3_duas_escalas.json
```

- Status: `C63_PROMOVER_R3_PARCIAL_DUAS_ESCALAS`

## Checks de Promocao

| check | status |
|---|---|
| duas escalas distintas | passou |
| dois alphas distintos | passou |
| quatro celulas escala-alpha | passou |
| horizontes 5 e 10 em todas as celulas | passou |
| ground truth passou em todos os testes | passou |
| 20 seeds em todos os testes | passou |
| controle pareado vencido em todos os casos | passou |
| `B_excesso > 0` em todos os casos | passou |
| `B_excesso/q > 0` em todos os casos | passou |
| decomposicao de massa presente | passou |
| horizonte majoritariamente massa em todos os casos | passou |
| metrica C56 validada | passou |
| protocolo C57 validado | passou |

## Resultado Auditado

| escala | alpha | horizonte | q_count | `B_excesso` | `B_excesso/q` | vence controle maximo |
|---:|---:|---:|---:|---:|---:|---|
| 200M | 0.675 | 5 | 1178 | 1.593019 | 0.001352308 | sim |
| 200M | 0.675 | 10 | 1178 | 1.593070 | 0.001352352 | sim |
| 200M | 0.70 | 5 | 1217 | 1.610638 | 0.001323450 | sim |
| 200M | 0.70 | 10 | 1217 | 1.611887 | 0.001324476 | sim |
| 300M | 0.675 | 5 | 1400 | 1.563403 | 0.001116717 | sim |
| 300M | 0.675 | 10 | 1400 | 1.565478 | 0.001118199 | sim |
| 300M | 0.70 | 5 | 1449 | 1.580180 | 0.001090531 | sim |
| 300M | 0.70 | 10 | 1449 | 1.582122 | 0.001091871 | sim |

## Decomposicao de Horizonte

| escala | alpha | `H_real` | `H_massa` | `H_residuo` | massa |
|---:|---:|---:|---:|---:|---:|
| 200M | 0.675 | 0.041413 | 0.041362 | 0.000051 | 99.88% |
| 200M | 0.70 | 0.042451 | 0.041202 | 0.001249 | 97.06% |
| 300M | 0.675 | 0.045089 | 0.043014 | 0.002075 | 95.40% |
| 300M | 0.70 | 0.044814 | 0.042872 | 0.001942 | 95.67% |

A decomposicao confirma novamente que a vantagem do horizonte `10` sobre `5` e quase toda explicada
por massa estatistica. Portanto, o horizonte permanece parametro operacional, nao mecanismo central.

## Decisao

Promover o escopo para:

```txt
R3 parcial restrito fortalecido: dois alphas e duas escalas.
```

Esta promocao substitui o escopo anterior de C58, que cobria dois alphas apenas em `N=300M`.

## Red Team

**Possivel contraexemplo:** controle full-data ou controle que preserve marginais locais mais finas
pode reduzir a magnitude de `B_excesso`.

**Risco de artefato:** baixo para a positividade dentro do desenho testado, pois todos os casos vencem
o maximo dos controles. Medio para a magnitude exata, porque a avaliacao supervisionada ainda e
amostrada.

**Risco de benchmark injusto:** controlado para a assinatura, pois baseline, assinatura e controles
usam as mesmas janelas, amostras, alvo e suavizacao.

**Metrica mede o avanco real?** Parcial. Mede informacao operacional controlada em log-loss fora da
amostra; nao prova lei matematica geral dos gaps.

**Explicacao alternativa:** `mask8` pode estar capturando estatistica local de densidade dos gaps que
ainda precisa ser expressa teoricamente de forma mais fechada.

**Conclusao:** promover apenas o escopo restrito; manter bloqueios para R3 geral.

## Bloqueios Para Afirmacao Mais Forte

Ainda falta:

- controle full-data;
- controle negativo preservando marginais locais mais finas;
- terceira escala ou escala maior;
- verificacao externa de literatura/originalidade;
- ponte formal mais forte entre assinatura parcial e teoria geral dos gaps.

## Proximo Passo

O proximo passo mais prudente e um controle mais forte, nao apenas mais uma repeticao:

```txt
C64: controle negativo preservando marginais locais adicionais ou viabilizacao full-data.
```

Se o objetivo for comunicacao, atualizar C59/C61 com o novo escopo promovido por C63.
