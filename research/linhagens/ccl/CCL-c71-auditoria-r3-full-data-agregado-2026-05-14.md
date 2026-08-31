---
id: CCL-c71-auditoria-r3-full-data-agregado-2026-05-14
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.md`
> - **digest da origem:** `0d89829073da9bc7…`
> - **o original declara:** *"Status: `C71_PROMOVER_R3_PARCIAL_FULL_DATA_AGREGADO`"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c71_auditoria_r3_full_data_agregado.py

---
# C71 — Auditoria R3 Parcial com Controle Full-Data Agregado

## Autor

Guilherme Farias Lima

## Status

Auditoria de promocao restrita.

## Nivel de Rigor

**R3 parcial restrito com controle full-data agregado.**

Nao e R3 geral.

## Afirmacao Auditada

```txt
mask8 tem informacao operacional controlada positiva com controle aleatorio full-data agregado
em dois alphas e duas escalas.
```

## Escopo Aprovado

A afirmacao aprovada e:

```txt
Em N=200M e N=300M, para classes locais de gaps, usando todos os gaps e 20 seeds de controle
aleatorio agregado que preserva margens por (janela, spoke), mask8 apresenta
B_excesso_random>0 e B_excesso/q>0 em alpha=0.675 e alpha=0.70 nos horizontes 5 e 10.
```

## Afirmacoes Nao Aprovadas

C71 nao aprova:

- lei geral dos gaps;
- resultado assintotico;
- causalidade estrutural forte;
- previsao deterministica de primos;
- originalidade matematica sem verificacao externa;
- generalizacao para qualquer alpha ou escala.

## Entradas da Auditoria

- `C67`: `N=200M`, `alpha=0.675`;
- `C68`: `N=200M`, `alpha=0.70`;
- `C69`: `N=300M`, `alpha=0.675`;
- `C70`: `N=300M`, `alpha=0.70`;
- `C56`: metrica `B_excesso`;
- `C57`: protocolo padrao para assinaturas controladas.

## Validacao Computacional

- Script: `codigos/c71_auditoria_r3_full_data_agregado.py`
- JSON: `resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c71_auditoria_r3_full_data_agregado.py > /tmp/c71_auditoria_r3_full_data_agregado.json
```

- Status: `C71_PROMOVER_R3_PARCIAL_FULL_DATA_AGREGADO`

## Checks de Promocao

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

## Resultado Auditado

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

## Custo Total

Tempo total somado das quatro celulas:

```txt
989.73 segundos
```

aproximadamente `16.5` minutos.

## Decisao

Promover para:

```txt
R3 parcial restrito com controle full-data agregado.
```

Esta promocao substitui o escopo anterior de C63, que ainda dependia de desenho amostrado. A objecao
de amostragem foi removida para o escopo testado.

## Interpretacao

O resultado agora tem tres camadas:

1. `mask8` vence baseline `spoke_only`;
2. `mask8` vence controles negativos locais que preservam margens por `(janela, spoke)`;
3. a vitoria se mantem em full-data agregado, com 20 seeds, em dois alphas e duas escalas.

Isso fortalece a leitura T8/T9:

```txt
mask8 remove bits operacionais de incerteza sobre classes locais de gaps,
apos descontar controle negativo local, com custo medido por q_count.
```

## Red Team

**Possivel contraexemplo:** uma terceira escala, outro alpha, outro particionamento de janelas ou
controle alternativo independente pode reduzir o sinal.

**Risco de artefato:** baixo para a afirmacao restrita, pois a avaliacao e full-data no escopo e usa
20 seeds. Ainda ha risco para extrapolacao.

**Risco de benchmark injusto:** baixo dentro do escopo, pois baseline, assinatura e controle usam os
mesmos dados, janelas, classe de gap e suavizacao.

**Metrica mede o avanco real?** Parcial. Mede log-loss operacional fora da amostra, nao prova lei
matematica geral dos gaps.

**Conclusao:** promover apenas o escopo restrito com full-data agregado.

## Bloqueios Restantes

Ainda falta:

- terceira escala;
- controle alternativo independente;
- verificacao externa de literatura/originalidade;
- formalizacao teorica mais forte da origem do sinal;
- prova ou mecanismo geral para gaps.

## Proximo Passo

O proximo passo mais util e atualizar os documentos de sintese:

1. C72 atualizar C61/C59 com o novo status full-data agregado;
2. depois escolher entre terceira escala ou controle alternativo independente.
