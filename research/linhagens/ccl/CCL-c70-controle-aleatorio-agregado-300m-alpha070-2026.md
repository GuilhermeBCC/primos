---
id: CCL-c70-controle-aleatorio-agregado-300m-alpha070-2026
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md`
> - **digest da origem:** `a298596234dc4378…`
> - **o original declara:** *"Status: `C70_CONTROLE_ALEATORIO_AGREGADO_300M_ALPHA070_OK`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c70_controle_aleatorio_agregado_300m_alpha070.py

---
# C70 — Controle Aleatorio Full-Data Agregado em `N=300M`, `alpha=0.70`

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental / Controle Full-Data Agregado.

## Nivel de Rigor

R2 forte tecnico para uma celula full-data (`N=300M`, `alpha=0.70`) com 20 seeds.

Com C67-C70, completa o bloco full-data agregado nas quatro celulas escala-alpha.

## Objetivo

Completar o bloco full-data agregado:

```txt
N=200M, alpha=0.675
N=200M, alpha=0.70
N=300M, alpha=0.675
N=300M, alpha=0.70
```

## Configuracao

| parametro | valor |
|---|---:|
| limite | `N=300M` |
| ground truth | `pi(300M)=16252325` |
| gaps usados | `16252314` |
| alpha | `0.70` |
| q_count | `1449` |
| janelas | `30` |
| tamanho da janela | `10M` |
| janelas de teste | `20..29` |
| horizontes | `5`, `10` |
| seeds | `20` |
| amostragem | nenhuma |
| controle | shuffle agregado exato por `(janela, spoke)` |

O controle preserva:

```txt
mask8 | janela, spoke
classe_de_gap | janela, spoke
```

## Validacao Computacional

- Arquivo: `codigos/c70_controle_aleatorio_agregado_300m_alpha070.py`
- Resultado JSON: `resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c70_controle_aleatorio_agregado_300m_alpha070.py > /tmp/c70_controle_aleatorio_agregado_300m_alpha070.json
```

- Status: `C70_CONTROLE_ALEATORIO_AGREGADO_300M_ALPHA070_OK`

Checks:

| check | status |
|---|---|
| `pi_300m_reference_ok` | passou |
| `alpha_is_070` | passou |
| full-data usado | passou |
| 20 seeds | passou |
| `B_excesso_random > 0` nos dois horizontes | passou |
| assinatura real vence maximo das seeds nos dois horizontes | passou |

## Resultado Principal

| horizonte | `B_excesso_esperado` | `B_excesso_random_mean` | std | min | max | `B_excesso/q` medio |
|---:|---:|---:|---:|---:|---:|---:|
| 5 | 1.566094 | 1.578207 | 0.000105 | 1.577956 | 1.578358 | 0.001089170 |
| 10 | 1.563979 | 1.571438 | 0.000083 | 1.571305 | 1.571601 | 0.001084498 |

## Custo Computacional

| etapa | segundos |
|---|---:|
| crivo | 12.86 |
| avaliacao alpha/seeds | 265.56 |
| total | 278.42 |

## Bloco Full-Data Completo

| escala | alpha | horizonte | `B_excesso_random_mean` | `B_excesso/q` medio |
|---:|---:|---:|---:|---:|
| 200M | 0.675 | 5 | 1.592599 | 0.001351952 |
| 200M | 0.675 | 10 | 1.580715 | 0.001341863 |
| 200M | 0.70 | 5 | 1.610055 | 0.001322970 |
| 200M | 0.70 | 10 | 1.599070 | 0.001313944 |
| 300M | 0.675 | 5 | 1.563024 | 0.001116446 |
| 300M | 0.675 | 10 | 1.556894 | 0.001112067 |
| 300M | 0.70 | 5 | 1.578207 | 0.001089170 |
| 300M | 0.70 | 10 | 1.571438 | 0.001084498 |

Todas as quatro celulas mantiveram `B_excesso_random > 0` com margem alta.

## Interpretacao

C70 completa a remocao operacional do bloqueio full-data para o escopo C63:

```txt
dois alphas x duas escalas x 20 seeds x full-data agregado
```

O resultado ainda nao e uma lei geral dos gaps nem uma prova assintotica, mas agora a objecao
"o resultado depende de amostragem" foi removida para o escopo testado.

## Limitacoes

- Ainda nao ha terceira escala.
- Nao ha verificacao externa de originalidade.
- Nao ha prova matematica geral dos gaps.
- O controle e agregado, embora preserve margens exatas por `(janela, spoke)`.

## Proximo Passo

C71 deve auditar formalmente C67-C70 e atualizar o status do R3 parcial:

```txt
R3 parcial restrito com controle full-data agregado em dois alphas e duas escalas.
```

Depois, atualizar C61/C59 para refletir que o bloqueio full-data foi removido no escopo testado.
