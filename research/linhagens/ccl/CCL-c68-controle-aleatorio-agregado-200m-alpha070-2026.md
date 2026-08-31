---
id: CCL-c68-controle-aleatorio-agregado-200m-alpha070-2026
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md`
> - **digest da origem:** `ba05358ae4df42e6…`
> - **o original declara:** *"Status: `C68_CONTROLE_ALEATORIO_AGREGADO_200M_ALPHA070_OK`"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c68_controle_aleatorio_agregado_200m_alpha070.py

---
# C68 — Controle Aleatorio Full-Data Agregado em `N=200M`, `alpha=0.70`

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental / Controle Full-Data Agregado.

## Nivel de Rigor

R2 forte tecnico para uma celula full-data (`N=200M`, `alpha=0.70`) com 20 seeds.

Junto com C67, completa o bloco `N=200M` para os dois alphas.

## Objetivo

Repetir C67 mudando apenas:

```txt
alpha=0.675 -> alpha=0.70
```

para verificar se o controle aleatorio full-data agregado tambem preserva o sinal em `N=200M`,
`alpha=0.70`.

## Configuracao

| parametro | valor |
|---|---:|
| limite | `N=200M` |
| ground truth | `pi(200M)=11078937` |
| gaps usados | `11078926` |
| alpha | `0.70` |
| q_count | `1217` |
| janelas | `20` |
| tamanho da janela | `10M` |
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

- Arquivo: `codigos/c68_controle_aleatorio_agregado_200m_alpha070.py`
- Resultado JSON: `resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c68_controle_aleatorio_agregado_200m_alpha070.py > /tmp/c68_controle_aleatorio_agregado_200m_alpha070.json
```

- Status: `C68_CONTROLE_ALEATORIO_AGREGADO_200M_ALPHA070_OK`

Checks:

| check | status |
|---|---|
| `pi_200m_reference_ok` | passou |
| `alpha_is_070` | passou |
| full-data usado | passou |
| 20 seeds | passou |
| `B_excesso_random > 0` nos dois horizontes | passou |
| assinatura real vence maximo das seeds nos dois horizontes | passou |

## Resultado Principal

| horizonte | `B_excesso_esperado` | `B_excesso_random_mean` | std | min | max | `B_excesso/q` medio |
|---:|---:|---:|---:|---:|---:|---:|
| 5 | 1.598179 | 1.610055 | 0.000089 | 1.609858 | 1.610255 | 0.001322970 |
| 10 | 1.591597 | 1.599070 | 0.000081 | 1.598953 | 1.599301 | 0.001313944 |

## Custo Computacional

| etapa | segundos |
|---|---:|
| crivo | 8.52 |
| avaliacao alpha/seeds | 209.02 |
| total | 217.54 |

O custo foi praticamente igual ao de C67, confirmando que o bloco `N=200M` com dois alphas e 20 seeds
por alpha e operacionalmente viavel em Python puro.

## Comparacao Com C67

| alpha | horizonte | `B_excesso_random_mean` | `B_excesso/q` medio |
|---:|---:|---:|---:|
| 0.675 | 5 | 1.592599 | 0.001351952 |
| 0.675 | 10 | 1.580715 | 0.001341863 |
| 0.70 | 5 | 1.610055 | 0.001322970 |
| 0.70 | 10 | 1.599070 | 0.001313944 |

O ganho bruto cresce em `alpha=0.70`, enquanto o ganho por `q` cai levemente, coerente com custo
marginal crescente.

## Interpretacao

C68 completa o bloco full-data agregado de `N=200M`:

```txt
alpha=0.675 passou em C67
alpha=0.70 passou em C68
```

Em ambos, `mask8` vence o controle aleatorio agregado com 20 seeds e `B_excesso_random > 0` nos
horizontes `5` e `10`.

## Limitacoes

- Ainda falta repetir em `N=300M`.
- Nao estabelece resultado assintotico.
- Nao verifica originalidade externa.
- Nao prova lei geral dos gaps.

## Proximo Passo

C69 deve iniciar o bloco `N=300M`, primeiro com:

```txt
N=300M, alpha=0.675
```

Isso testara se o controle aleatorio full-data agregado escala para a maior escala ja usada no R3
parcial.
