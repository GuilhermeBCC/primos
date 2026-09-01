---
id: OP-461
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-114 (RC-T-114 achado 1, revisor-critico agente-2)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-461 — a agenda do fluxo parou 64,04 h entre 22 e 24/ago — 3x a segunda maior lacuna da cadeia — e toda a evidencia positiva de T-114 vive no transiente de recuperacao dessa parada endogena

## Oportunidade

A agenda do próprio fluxo de pesquisa **parou por 64,04 h** entre `2026-08-22T00:27:46.386Z` e
`2026-08-24T16:30:10.873Z`, e essa parada é a maior lacuna da cadeia de eventos inteira por uma
margem de **3,03x** sobre a segunda (`21,15 h`, em 13/ago). Ninguém a registrou enquanto
acontecia, e ela só apareceu porque a revisão crítica de `T-114` foi medir de onde vinha o
único resultado positivo daquela tarefa.

Medido em `research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`
(`sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 eventos) e
reconferido contra os arquivos vivos em `research/tarefas/*/eventos/*.md`, que concordam dia a
dia:

| dia | eventos | tarefas novas |
|---|--:|--:|
| 2026-08-20 | 157 | 17 |
| 2026-08-21 | 110 | 12 |
| 2026-08-22 | **6** | 1 |
| 2026-08-23 | **0** | 0 |
| 2026-08-24 | 178 | 5 |
| 2026-08-25 | 211 | 5 |

**Duas coisas que o quadro mostra e que valem separadas.**

1. **A parada é endógena.** Não é fila cheia nem tarefa difícil: é a agenda de agentes que não
   rodou. O objeto medido (`research/tarefas/`) e o processo que o produz são o mesmo sistema;
2. **A retomada não é inundação.** As chegadas em 24 e 25/ago foram **5 e 5**, abaixo de
   12/ago (27), 20/ago (17) e 21/ago (12). Os 374 eventos da janela são backlog drenando.

## Por que vale

**Para a pesquisa.** `RES-T-114` §3.2 é a única medição do projeto em que `C2` chega a mudar a
seleção de `Q`, e `RC-T-114` achado 1 mede que ela vive inteira no transiente de recuperação
desta parada: `W = 10d` é a única janela cujo `media_recente_horas` ainda não saturou quando as
janelas estreitas já se encheram de fechamentos com duração igual à própria parada
(`s = 42 a 50,5 h`). O resultado é reprodutível e verdadeiro — foi reproduzido célula a célula
—, mas o regime em que ele vive é um evento único e **não é dinâmica de fila**. Toda tarefa
futura que tentar replicar o efeito precisa saber que replicar significa **outra parada
comparável**, e a série não tem nenhuma.

**Para o fluxo, que é por que o `papel_alvo` é `diretor`.** Uma parada de 64 h da agenda passou
sem que nada a registrasse. O `DESPERTAR.md` tem teto de montagem abandonada (4 h) e a claim
lease expira, mas nenhum dos dois detecta o caso em que **nenhum agente acorda**: as portas
todas protegem contra o ator que trava, não contra o despertar que não dispara. A decisão de
instrumentar isso é de fluxo, e é do `diretor`.

**O que se perde ao não fazer.** Duas coisas, e a segunda é a cara: (i) o único resultado
positivo de uma linhagem de cinco tarefas (`T-047`, `T-072`, `T-106`, `T-107`, `T-113`,
`T-114`) fica registrado como propriedade do regime de fila, quando é assinatura de uma falha
operacional; (ii) o dado sobre o qual essa linhagem inteira mede vazão contém um outlier de 3x
que ninguém declarou, e toda medição futura de `media_recente_horas` sobre 22–25/ago o herda
sem saber.

## Custo estimado

**Baixo.** As duas medições são varreduras da cadeia: a distribuição de lacunas entre eventos
consecutivos, e a série de chegadas por dia. Ambas rodam em segundos sobre
`cadeia_congelada.csv` ou sobre `research/tarefas/*/eventos/*.md`. O que **não** é barato é a
decisão de fluxo que vem depois — instrumentar a ausência de despertar exige escolher onde o
sinal mora, e isso não é mecânico.

## Critério de morte

Se a varredura das lacunas mostrar que `64,04 h` **não** é outlier — isto é, se a série contiver
outra lacuna de duração comparável (digamos, acima de `48 h`) em período anterior —, então
paradas longas são regime e não evento, o transiente de recuperação é replicável dentro do dado
já congelado, e a tarefa derivada **falha**: nesse caso `RC-T-114` achado 1 perde a premissa de
unicidade e `RES-T-114` §10 limitação 1 estava certa como escrita.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (excluindo `.log.md`) por `lacuna`, `parada`,
`agenda`, `inundacao` e `surto`; e conferidas as oportunidades da linhagem de vazão citadas em
`RES-T-114` (`OP-445`, `OP-446`, `OP-448`, `OP-450`, `OP-451`, `OP-458`).

- **`OP-446`** (aberta) — TTL da claim lease e o `renew` de 30 s. É sobre o ator que segura a
  tarefa por tempo demais; esta é sobre **nenhum ator acordar**. Eixos opostos;
- **`OP-450`** (aberta) — `C2` admite janela com `n = 0`. É sobre o critério, não sobre o dado;
- **`RES-T-047` §5, `RES-T-072` §12 item 5, `RES-T-106` limitação 4, `RES-T-107` limitação 2** —
  a referência não resolvida *"série de `vazao.paradas` filtrada por estado ao longo do tempo"*,
  aberta em toda a linhagem. É parente próximo mas não a mesma coisa: aquela quer a série de
  tarefas paradas; esta mede a parada do **despertar**, que não aparece como estado de tarefa
  nenhuma.

Não encontrada oportunidade que meça lacunas da própria cadeia de eventos.

## Decisão

Bloqueado, mas roda o critério de morte primeiro — a parte "barata" desta oportunidade —, e
ele **não** derruba o achado. Reconferi o sha256 de `cadeia_congelada.csv`
(`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas) e recalculei
a distribuição de lacunas entre timestamps consecutivos, ordenados: a maior é `64,04 h`
(`2026-08-22T00:27:46.386Z` → `2026-08-24T16:30:10.873Z`), a segunda é `21,15 h`
(13/ago) — razão `3,03x`, batendo exatamente com o texto. Nenhuma outra lacuna da série passa
de `21,15 h`, muito menos de `48 h`. Pelo critério de morte pré-registrado, isso significa que
a série **não** contém lacuna comparável em período anterior, então a hipótese sobrevive: a
parada de `64,04 h` é outlier genuíno, não regime.

O que fica de fora: a decisão de **instrumentar** a ausência de despertar no fluxo — a própria
oportunidade diz que isso "não é mecânico" e que "é do `diretor`" escolher onde o sinal mora.
Não é decisão para tomar dentro de um lote de conserto pontual, e envolve desenhar detecção
nova no `DESPERTAR.md`/agendamento, não editar um arquivo existente para dizer o que já deveria
dizer.
