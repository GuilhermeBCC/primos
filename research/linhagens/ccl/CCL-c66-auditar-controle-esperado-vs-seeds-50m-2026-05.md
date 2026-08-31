---
id: CCL-c66-auditar-controle-esperado-vs-seeds-50m-2026-05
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md`
> - **digest da origem:** `cf1afa48a8f5e5e5…`
> - **o original declara:** *"Status: `C66_INCONCLUSIVO`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c66_auditar_controle_esperado_vs_seeds_50m.py

---
# C66 — Auditoria do Controle Esperado Contra Seeds Full-Data Agregadas

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental / Auditoria Tecnica.

## Nivel de Rigor

R2 tecnico.

O teste implementa controle aleatorio full-data por agregados em escala menor (`N=50M`) e mostra
que o sinal de `mask8` permanece positivo contra 20 seeds. A hipotese de proximidade entre controle
esperado e controle aleatorio ficou inconclusiva/falhou no limiar escolhido.

## Objetivo

Auditar se o controle esperado local de C65:

```txt
E[controle | mask8, janela, spoke]
```

e proximo do controle aleatorio full-data por seeds que preserva exatamente as margens:

```txt
mask8 | janela, spoke
classe_de_gap | janela, spoke
```

## Hipotese

Se o controle esperado local for uma boa aproximacao operacional do controle aleatorio, entao
`B_excesso` calculado pelo controle esperado deve ficar proximo da media das 20 seeds.

## Criterio de Sucesso

Definido no script:

```txt
abs(B_excesso_esperado - media(B_excesso_random)) <= 0.02 bits
```

em todos os alphas e horizontes.

## Configuracao

| parametro | valor |
|---|---:|
| limite | `N=50M` |
| ground truth | `pi(50M)=3001134` |
| gaps usados | `3001123` |
| janelas | `20` |
| tamanho da janela | `2.5M` |
| alphas | `0.675`, `0.70` |
| horizontes | `5`, `10` |
| seeds | `20` |
| amostragem | nenhuma |
| controle aleatorio | shuffle agregado exato por `(janela, spoke)` |

## Validacao Computacional

- Arquivo: `codigos/c66_auditar_controle_esperado_vs_seeds_50m.py`
- Resultado JSON: `resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c66_auditar_controle_esperado_vs_seeds_50m.py > /tmp/c66_auditar_controle_esperado_vs_seeds_50m.json
```

- Status: `C66_INCONCLUSIVO`

Checks:

| check | status |
|---|---|
| `pi(50M)=3001134` | passou |
| dois alphas presentes | passou |
| `B_excesso_random > 0` em todos os horizontes | passou |
| controle esperado proximo da media random | falhou |

## Resultado Principal

| alpha | horizonte | `B_excesso_esperado` | `B_excesso_random_mean` | std | min | max | diferenca |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.675 | 5 | 1.577108 | 1.605878 | 0.000266 | 1.605489 | 1.606350 | -0.028769 |
| 0.675 | 10 | 1.574675 | 1.593809 | 0.000202 | 1.593416 | 1.594164 | -0.019134 |
| 0.70 | 5 | 1.595730 | 1.624261 | 0.000282 | 1.623768 | 1.624776 | -0.028532 |
| 0.70 | 10 | 1.594352 | 1.613167 | 0.000243 | 1.612792 | 1.613666 | -0.018816 |

## Interpretacao

### 1. O controle aleatorio full-data por agregados e viavel

C66 implementou seeds aleatorias full-data preservando margens exatas por `(janela, spoke)` em
Python puro. Isso remove mais uma parte do bloqueio tecnico.

### 2. O sinal de `mask8` sobreviveu ao controle aleatorio

Em todos os alphas e horizontes:

```txt
B_excesso_random > 0
```

A menor media observada foi aproximadamente:

```txt
1.593809 bits
```

Logo, em `N=50M`, o controle aleatorio full-data agregado nao elimina o sinal.

### 3. O controle esperado nao deve substituir automaticamente as seeds

O controle esperado ficou sistematicamente abaixo da media das seeds:

```txt
diferença entre -0.0188 e -0.0288 bits
```

No horizonte `10`, a diferenca ficou perto do limiar de `0.02` bits. No horizonte `5`, passou do
limiar. Portanto, C66 nao autoriza usar o controle esperado como substituto geral das 20 seeds.

## Red Team

**Possivel contraexemplo:** em `N=200M` ou `N=300M`, a diferenca entre esperado e seeds pode mudar.

**Risco de artefato:** baixo para a positividade do sinal em `N=50M`, pois 20 seeds foram usadas.
Medio para extrapolar a proximidade do controle esperado para escalas maiores.

**Risco de benchmark injusto:** reduzido, pois o controle aleatorio preserva margens exatas por
`(janela, spoke)`.

**Metrica mede o avanco real?** Parcial. Mede controle full-data em escala menor com janelas de
`2.5M`, nao reproduz exatamente as janelas de `10M` usadas em `N=200M/300M`.

**Conclusao:** controle aleatorio agregado aprovado tecnicamente; proximidade do esperado reprovada
no limiar definido.

## Decisao

C66 muda o bloqueio:

Antes:

```txt
nao temos caminho full-data sem numpy/compilador
```

Depois:

```txt
temos caminho full-data por agregados; falta escalar seeds para N=200M/300M
```

## Proximo Passo

C67 deve aplicar o controle aleatorio agregado em `N=200M`, pelo menos em um alpha primeiro
(`alpha=0.675`), para testar custo e estabilidade na escala do C65.

Se passar, repetir para:

```txt
N=200M, alpha=0.70
N=300M, alpha=0.675
N=300M, alpha=0.70
```
