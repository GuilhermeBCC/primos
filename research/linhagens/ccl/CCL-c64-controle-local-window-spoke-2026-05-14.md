---
id: CCL-c64-controle-local-window-spoke-2026-05-14
tipo_documento: avaliacao.red_team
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c64_controle_local_window_spoke_2026-05-14.md`
> - **digest da origem:** `19834d709bd84f01…`
> - **o original declara:** *"Status: `C64_CONTROLE_LOCAL_WINDOW_SPOKE_OK`"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c64_controle_local_window_spoke.py

---
# C64 — Controle Negativo Local `shuffle_by_window_spoke`

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental / Red Team Estatistico.

## Nivel de Rigor

R3 parcial restrito fortalecido contra controle local amostrado.

Nao e full-data e nao e R3 geral.

## Hipotese

Se o ganho de `mask8` for explicado apenas por marginais locais de janela e `spoke`, entao um
controle que preserve `mask8 | janela, spoke` deve reproduzir o ganho da assinatura real.

Se o sinal da assinatura for mais forte que essas marginais locais, entao `mask8` real deve continuar
vencendo esse controle, com:

```txt
B_excesso > 0
B_excesso/q_count > 0
```

## Controle Testado

Controle novo:

```txt
shuffle_by_window_spoke
```

Ele embaralha `mask8` somente dentro de cada grupo:

```txt
(janela, spoke)
```

Assim, preserva a marginal local:

```txt
mask8 | janela, spoke
```

e quebra a associacao registro-a-registro entre `mask8` e classe de gap dentro de cada grupo.

Este controle e mais forte que `shuffle_by_spoke`, pois preserva tambem a variacao temporal/local da
assinatura por janela.

## Configuracao

| parametro | valor |
|---|---:|
| escalas | `N=200M`, `N=300M` |
| alphas | `0.675`, `0.70` |
| horizontes | `5`, `10` |
| seeds | `20` |
| amostra por janela | `30000` gaps |
| controle | `shuffle_by_window_spoke` |
| baseline | `spoke_only` |
| assinatura | `mask8` |

## Validacao Computacional

- Arquivo: `codigos/c64_controle_local_window_spoke.py`
- Resultado JSON: `resultados/c64_controle_local_window_spoke_2026-05-14.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c64_controle_local_window_spoke.py > /tmp/c64_controle_local_window_spoke.json
```

- Status: `C64_CONTROLE_LOCAL_WINDOW_SPOKE_OK`

Checks:

| check | status |
|---|---|
| quatro celulas escala-alpha presentes | passou |
| todas as celulas OK | passou |
| ground truth passou em todas as escalas | passou |
| 20 seeds em todas as celulas | passou |
| real vence maximo do controle local | passou |
| `B_excesso > 0` em todas as celulas | passou |
| `B_excesso/q > 0` em todas as celulas | passou |

## Resultado Principal

| escala | alpha | horizonte | q_count | `B_raw` | `B_ctrl_local` | `B_excesso_local` | `B_excesso/q` | vence controle maximo |
|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 200M | 0.675 | 5 | 1178 | 1.471965 | -0.119938 | 1.591903 | 0.001351361 | sim |
| 200M | 0.675 | 10 | 1178 | 1.512808 | -0.079081 | 1.591888 | 0.001351348 | sim |
| 200M | 0.70 | 5 | 1217 | 1.489941 | -0.119136 | 1.609078 | 0.001322167 | sim |
| 200M | 0.70 | 10 | 1217 | 1.531822 | -0.078413 | 1.610235 | 0.001323118 | sim |
| 300M | 0.675 | 5 | 1400 | 1.443462 | -0.118850 | 1.562312 | 0.001115937 | sim |
| 300M | 0.675 | 10 | 1400 | 1.487089 | -0.077661 | 1.564750 | 0.001117678 | sim |
| 300M | 0.70 | 5 | 1449 | 1.460602 | -0.118051 | 1.578654 | 0.001089478 | sim |
| 300M | 0.70 | 10 | 1449 | 1.503954 | -0.077092 | 1.581047 | 0.001091130 | sim |

## Decomposicao de Horizonte

| escala | alpha | `H_real` | `H_massa_local` | `H_residuo` | massa |
|---:|---:|---:|---:|---:|---:|
| 200M | 0.675 | 0.041413 | 0.041427 | -0.000015 | 100.04% |
| 200M | 0.70 | 0.042451 | 0.041294 | 0.001157 | 97.27% |
| 300M | 0.675 | 0.045089 | 0.042651 | 0.002438 | 94.59% |
| 300M | 0.70 | 0.044814 | 0.042421 | 0.002393 | 94.66% |

Mesmo com controle local, a vantagem do horizonte `10` continua sendo majoritariamente explicada por
massa estatistica de treino. O pequeno valor negativo em `200M`, `alpha=0.675` indica que, nesse caso,
o controle local reproduziu ligeiramente mais que a diferenca real de horizonte; isso reforca que o
horizonte nao deve ser interpretado como mecanismo estrutural.

## Interpretacao

C64 fortalece o resultado de C63:

```txt
O sinal de mask8 nao e explicado apenas pela marginal local mask8 | janela, spoke.
```

A assinatura real continua vencendo o maximo dos controles em todas as quatro celulas:

```txt
N=200M, alpha=0.675
N=200M, alpha=0.70
N=300M, alpha=0.675
N=300M, alpha=0.70
```

O resultado tambem mostra que a magnitude de `B_excesso` e estavel sob o controle mais forte: ela
permanece na faixa aproximada de `1.56` a `1.61` bits por exemplo.

## Red Team

**Possivel contraexemplo:** um controle full-data ou um controle preservando marginais ainda mais
finas pode reduzir a magnitude.

**Risco de artefato:** menor que em C63 para explicacao por marginais locais, pois `mask8 | janela,
spoke` foi preservado. Ainda existe risco medio para magnitude exata por ser amostrado.

**Risco de benchmark injusto:** baixo dentro do desenho, pois assinatura real e controle local usam
as mesmas janelas, amostras, alvo, suavizacao e horizontes.

**Metrica mede o avanco real?** Parcial. Mede log-loss fora da amostra contra controle negativo local,
nao prova matematica geral.

**Conclusao:** C64 reforca o R3 parcial restrito fortalecido; nao promove para R3 geral.

## Limitacoes

- Nao e full-data.
- Usa a mesma amostra deterministica por janela dos testes anteriores.
- Nao testa escala maior que `300M`.
- Nao verifica originalidade externa.
- Nao prova lei geral dos gaps.

## Proximo Passo

O proximo passo mais forte e um destes:

1. viabilizar full-data com ambiente vetorizado/compilado;
2. testar controle ainda mais fino, por exemplo preservando `(janela, spoke, gap_marginal_bucket)` se
   for definido sem vazamento do alvo;
3. atualizar C63/C61/C59 para incorporar o controle local como Red Team vencido.
