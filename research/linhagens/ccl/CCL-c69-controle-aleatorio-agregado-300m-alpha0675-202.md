---
id: CCL-c69-controle-aleatorio-agregado-300m-alpha0675-202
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md`
> - **digest da origem:** `65174d66323ff7e4…`
> - **o original declara:** *"Status: `C69_CONTROLE_ALEATORIO_AGREGADO_300M_ALPHA0675_OK`"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c69_controle_aleatorio_agregado_300m_alpha0675.py

---
# C69 — Controle Aleatorio Full-Data Agregado em `N=300M`, `alpha=0.675`

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental / Controle Full-Data Agregado.

## Nivel de Rigor

R2 forte tecnico para uma celula full-data (`N=300M`, `alpha=0.675`) com 20 seeds.

## Objetivo

Iniciar o bloco full-data agregado em `N=300M`, aplicando o mesmo controle aleatorio de C67/C68.

## Configuracao

| parametro | valor |
|---|---:|
| limite | `N=300M` |
| ground truth | `pi(300M)=16252325` |
| gaps usados | `16252314` |
| alpha | `0.675` |
| q_count | `1400` |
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

- Arquivo: `codigos/c69_controle_aleatorio_agregado_300m_alpha0675.py`
- Resultado JSON: `resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c69_controle_aleatorio_agregado_300m_alpha0675.py > /tmp/c69_controle_aleatorio_agregado_300m_alpha0675.json
```

- Status: `C69_CONTROLE_ALEATORIO_AGREGADO_300M_ALPHA0675_OK`

Checks:

| check | status |
|---|---|
| `pi_300m_reference_ok` | passou |
| `alpha_is_0675` | passou |
| full-data usado | passou |
| 20 seeds | passou |
| `B_excesso_random > 0` nos dois horizontes | passou |
| assinatura real vence maximo das seeds nos dois horizontes | passou |

## Resultado Principal

| horizonte | `B_excesso_esperado` | `B_excesso_random_mean` | std | min | max | `B_excesso/q` medio |
|---:|---:|---:|---:|---:|---:|---:|
| 5 | 1.550848 | 1.563024 | 0.000091 | 1.562890 | 1.563209 | 0.001116446 |
| 10 | 1.549368 | 1.556894 | 0.000083 | 1.556736 | 1.557094 | 0.001112067 |

## Custo Computacional

| etapa | segundos |
|---|---:|
| crivo | 12.87 |
| avaliacao alpha/seeds | 263.82 |
| total | 276.69 |

O custo em `N=300M` ficou cerca de 27% maior que em `N=200M`, ainda viavel em Python puro.

## Comparacao Com Bloco `N=200M`

| escala | alpha | horizonte | `B_excesso_random_mean` | `B_excesso/q` medio |
|---:|---:|---:|---:|---:|
| 200M | 0.675 | 5 | 1.592599 | 0.001351952 |
| 200M | 0.675 | 10 | 1.580715 | 0.001341863 |
| 300M | 0.675 | 5 | 1.563024 | 0.001116446 |
| 300M | 0.675 | 10 | 1.556894 | 0.001112067 |

O sinal permanece positivo em `N=300M`, mas `B_excesso/q` e menor que em `N=200M`, coerente com a
queda de eficiencia marginal por hiperplano em escala/corte maior.

## Interpretacao

C69 mostra que o controle aleatorio full-data agregado escala para `N=300M` em pelo menos uma celula:

```txt
N=300M, alpha=0.675, 20 seeds, full-data agregado.
```

O menor `B_excesso_random` observado foi:

```txt
1.556736 bits
```

Logo, a assinatura `mask8` vence com margem alta tambem na escala maior.

## Limitacoes

- Ainda falta `N=300M`, `alpha=0.70`.
- Nao estabelece resultado assintotico.
- Nao verifica originalidade externa.
- Nao prova lei geral dos gaps.

## Proximo Passo

C70 deve completar o bloco `N=300M`:

```txt
N=300M, alpha=0.70
```

Se passar, teremos controle aleatorio full-data agregado nas quatro celulas:

```txt
N=200M, alpha=0.675
N=200M, alpha=0.70
N=300M, alpha=0.675
N=300M, alpha=0.70
```
