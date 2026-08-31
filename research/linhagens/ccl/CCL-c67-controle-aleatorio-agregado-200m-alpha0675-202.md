---
id: CCL-c67-controle-aleatorio-agregado-200m-alpha0675-202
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md`
> - **digest da origem:** `9a3ff99e3dded027…`
> - **o original declara:** *"Status: `C67_CONTROLE_ALEATORIO_AGREGADO_200M_ALPHA0675_OK`"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c67_controle_aleatorio_agregado_200m_alpha0675.py

---
# C67 — Controle Aleatorio Full-Data Agregado em `N=200M`, `alpha=0.675`

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental / Controle Full-Data Agregado.

## Nivel de Rigor

R2 forte tecnico para uma celula full-data (`N=200M`, `alpha=0.675`) com 20 seeds.

Ainda nao promove R3 geral, pois falta repetir o controle aleatorio agregado nas demais celulas
(`N=200M, alpha=0.70` e `N=300M`).

## Objetivo

Aplicar em `N=200M` o controle aleatorio agregado implementado em C66, comecando por `alpha=0.675`
para medir custo, estabilidade e sinal.

## Hipotese

Se o sinal de `mask8` sobreviver ao controle aleatorio full-data agregado, entao as 20 seeds devem
manter:

```txt
B_excesso_random > 0
```

nos horizontes `5` e `10`.

## Configuracao

| parametro | valor |
|---|---:|
| limite | `N=200M` |
| ground truth | `pi(200M)=11078937` |
| gaps usados | `11078926` |
| alpha | `0.675` |
| Q | `9546` |
| q_count | `1178` |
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

- Arquivo: `codigos/c67_controle_aleatorio_agregado_200m_alpha0675.py`
- Resultado JSON: `resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c67_controle_aleatorio_agregado_200m_alpha0675.py > /tmp/c67_controle_aleatorio_agregado_200m_alpha0675.json
```

- Status: `C67_CONTROLE_ALEATORIO_AGREGADO_200M_ALPHA0675_OK`

Checks:

| check | status |
|---|---|
| `pi_200m_reference_ok` | passou |
| `alpha_is_0675` | passou |
| full-data usado | passou |
| 20 seeds | passou |
| `B_excesso_random > 0` nos dois horizontes | passou |
| assinatura real vence maximo das seeds nos dois horizontes | passou |

## Resultado Principal

| horizonte | `B_excesso_esperado` | `B_excesso_random_mean` | std | min | max | `B_excesso/q` medio |
|---:|---:|---:|---:|---:|---:|---:|
| 5 | 1.580670 | 1.592599 | 0.000077 | 1.592460 | 1.592712 | 0.001351952 |
| 10 | 1.573171 | 1.580715 | 0.000058 | 1.580637 | 1.580840 | 0.001341863 |

## Custo Computacional

| etapa | segundos |
|---|---:|
| crivo | 8.60 |
| avaliacao alpha/seeds | 208.49 |
| total | 217.09 |

O custo observado mostra que o controle aleatorio agregado em `N=200M` e viavel em Python puro. O
proximo alpha deve ter custo semelhante, e `N=300M` deve ser mais caro, mas nao parece bloqueado.

## Interpretacao

C67 removeu o bloqueio operacional para a primeira celula full-data com seeds:

```txt
N=200M, alpha=0.675, 20 seeds, full-data agregado.
```

O sinal de `mask8` sobreviveu:

```txt
menor B_excesso_random observado = 1.580637 bits
```

Logo, o resultado nao depende apenas do controle esperado de C65 nem da amostragem de C64 nessa
celula.

## Red Team

**Possivel contraexemplo:** `alpha=0.70` ou `N=300M` podem ter comportamento diferente.

**Risco de artefato:** menor para esta celula, pois usa full-data e 20 seeds. Ainda ha risco ao
extrapolar para outras celulas.

**Risco de benchmark injusto:** baixo no desenho da celula, pois o controle preserva margens locais
exatas.

**Metrica mede o avanco real?** Parcial. Mede informacao operacional controlada full-data para uma
celula, nao prova geral dos gaps.

**Conclusao:** celula full-data validada; continuar para outras celulas.

## Proximo Passo

C68 deve repetir o controle aleatorio agregado em:

```txt
N=200M, alpha=0.70
```

Se passar, o proximo bloco sera `N=300M` para `alpha=0.675` e `0.70`.
