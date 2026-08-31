---
id: CCL-c72-sintese-publicavel-r3-full-data-agregado-2026-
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md`
> - **digest da origem:** `4a432683491b6430…`
> - **o original declara:** nada sobre status ou rigor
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c67_controle_aleatorio_agregado_200m_alpha0675.py, c68_controle_aleatorio_agregado_200m_alpha070.py, c69_controle_aleatorio_agregado_300m_alpha0675.py, c70_controle_aleatorio_agregado_300m_alpha070.py, c71_auditoria_r3_full_data_agregado.py

---
# Informacao operacional controlada em uma assinatura parcial de hiperplanos primoriais

## Autor

Guilherme Farias Lima

## Status

Sintese publicavel curta atualizada pela C72.

Resultado: **R3 parcial restrito com controle full-data agregado**.

Nao e R3 geral.

## Resumo

Este trabalho avalia se uma assinatura parcial de hiperplanos primoriais, chamada `mask8`, contem
informacao operacional sobre classes locais de gaps de primos alem do que e explicado pela roda
classica (`spoke`) e por marginais preservadas.

Depois da auditoria C71, a afirmacao validada passa a ser:

```txt
Em N=200M e N=300M, para classes locais de gaps, usando todos os gaps e 20 seeds de controle aleatorio agregado que preserva margens por (janela, spoke), mask8 apresenta B_excesso_random>0 e B_excesso/q>0 em alpha=0.675 e alpha=0.70 nos horizontes 5 e 10.
```

Essa atualizacao substitui a limitacao anterior de C59, que ainda dependia de desenho amostrado em
`N=300M`. A objecao de amostragem foi removida dentro do escopo testado por C67-C70.

## Contexto

A teoria de coordenadas primoriais descreve divisibilidade por primos `q` como hiperplanos modulares.
Ao truncar a familia de hiperplanos ate um corte `Q`, obtemos uma assinatura parcial da estrutura
local de divisibilidade.

Para a roda `W=30`, a assinatura `mask8` indica quais dos 8 spokes estao mortos por hiperplanos ativos
no odometro. Essa assinatura refina estatisticas mais simples como `dead_count`.

## Metrica

O teste usa log-loss fora da amostra. Para baseline `spoke_only`, assinatura real `A=mask8` e controle
negativo `A*`, a metrica operacional controlada e:

```txt
B_excesso = E[L_A*] - L_A
```

O custo da assinatura e:

```txt
q_count = numero de primos q ativos
```

e a eficiencia operacional controlada e:

```txt
B_excesso/q_count.
```

Na C71, o controle principal e o controle aleatorio full-data agregado que preserva margens por
`(janela, spoke)` e usa 20 seeds por celula.

## Desenho Experimental Atualizado

| parametro | valor |
|---|---:|
| escalas | `N=200M`, `N=300M` |
| ground truth | `pi(200M)=11078937`, `pi(300M)=16252325` |
| roda | `W=30` |
| alvo | classes locais de gaps |
| baseline | `spoke_only` |
| assinatura | `mask8` |
| controle primario | controle aleatorio agregado preservando `(janela, spoke)` |
| seeds por controle | 20 |
| amostragem | nenhuma |
| alphas | `0.675`, `0.70` |
| horizontes | 5 e 10 janelas |

## Resultado Principal Full-Data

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

Em todas as oito linhas, `B_excesso_random_mean` e positivo, `B_excesso/q` e positivo, e a assinatura
real vence o maximo das seeds do controle.

## Contribuicao Validada

A contribuicao validada agora e:

```txt
mask8 e uma assinatura parcial de hiperplanos com informacao operacional controlada positiva,
em dois alphas e duas escalas, usando controle aleatorio full-data agregado.
```

Em termos de T8/T9:

- `B_excesso` e o analogo operacional controlado dos bits removidos pela assinatura;
- `B_excesso/q_count` e o analogo operacional controlado dos bits removidos por hiperplano ativo.

## Reprodutibilidade

Arquivos principais acrescentados ao pacote:

- `codigos/c67_controle_aleatorio_agregado_200m_alpha0675.py`
- `codigos/c68_controle_aleatorio_agregado_200m_alpha070.py`
- `codigos/c69_controle_aleatorio_agregado_300m_alpha0675.py`
- `codigos/c70_controle_aleatorio_agregado_300m_alpha070.py`
- `codigos/c71_auditoria_r3_full_data_agregado.py`

Resultados principais:

- `resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.json`
- `resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.json`
- `resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.json`
- `resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.json`
- `resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.json`

Auditoria:

```txt
C71_PROMOVER_R3_PARCIAL_FULL_DATA_AGREGADO
```

## Limitacoes

Esta sintese nao estabelece:

- lei geral dos gaps;
- resultado assintotico;
- causalidade estrutural forte;
- previsao deterministica de primos;
- originalidade matematica sem verificacao externa;
- generalizacao para qualquer alpha, escala, particionamento temporal ou assinatura.

## Red Team

**Possivel contraexemplo:** uma terceira escala, outro alpha, outro particionamento de janelas ou
controle alternativo independente pode reduzir o sinal.

**Risco de artefato:** baixo para a afirmacao restrita, pois a avaliacao e full-data no escopo e usa
20 seeds. Ainda ha risco para extrapolacao.

**Metrica mede o avanco real?** Parcial. Mede log-loss operacional fora da amostra, nao prova lei
matematica geral dos gaps.

## Proximos Passos

A rota recomendada apos C72 e:

1. **C73:** controle alternativo independente para testar se o sinal depende do tipo de controle;
2. **C74:** terceira escala ou desenho deslocado maior para testar extrapolacao.
