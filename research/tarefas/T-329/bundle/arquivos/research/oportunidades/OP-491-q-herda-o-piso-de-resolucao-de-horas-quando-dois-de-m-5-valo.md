---
id: OP-491
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-118
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-491 — Q herda o piso de resolucao de horas() quando dois de m<=5 valores caem nele: RES-T-118 secao 7.1 mede p25=0,1000 em S12, S13 e S14, e RES-T-107 secao 4 ja media a nao-invariancia para m<=4

## Oportunidade

`Q = P75/P25` NAO e "insensivel ao minimo": com quantil tipo 7 sobre `m` pontos o quartil
inferior pousa na posicao `h = (m-1)/4`, entao para `m <= 5` basta o **segundo** menor valor
estar no piso de resolucao de `horas()` (`0,1 h`) para que `p25` valha exatamente `0,1000` e
`Q` seja literalmente `P75` dividido pelo piso — a mesma divisao que `A` fazia, deslocada do
minimo para o quartil.

## Por que vale

**Medido em `RES-T-118` secao 7.1**, sobre a cadeia congelada de T-114: `S12` (`p25 = 0,1000`,
`Q = 88,0000`, 2 de 5 no piso), `S13` (`0,1000`, `79,2500`, 2 de 4) e `S14` (`0,1000`,
`48,0000`, 2 de 3). Confere em 12 de 12 grades da intersecao.

O ganho concreto e duplo:

1. **a premissa contraria esta escrita no `objetivo` de `T-118`** (*"`Q = P75/P25`
   (`RES-T-107` secao 1.3, insensivel ao minimo)"*) e no remedio proposto por `RES-T-116`
   secao 7.1. Quem ler `RES-T-118` precisa saber que a premissa da propria tarefa e falsa em
   parte do dominio: as 3 grades sao 3 das 12 que sustentam o veredito, e a leitura limpa do
   mesmo dado e **9 de 14**, nao `12 de 14`;
2. **o criterio para escolher a proxima estatistica nao e "razao de quantis"** e sim *"quantas
   observacoes no piso o estimador tolera"*. Para `A = max/min` basta **uma**; para `Q` com
   `m <= 5` bastam **duas**; para `P90/P10` bastariam mais. Trocar de estatistica move o
   limiar, nao remove o piso.

**Precedente que o achado NAO cita, e que quem pegar esta oportunidade tem de ler primeiro:**
`RES-T-107` secao 4 — congelada no bundle de T-118 — ja mediu a nao-invariancia de `Q` por
perturbacao do minimo e ja publicou a mesma aritmetica de indice (`h = (m-1) * 0,25`), em tres
regimes: `m >= 5` exatamente invariante, `m = 4` move 23% e converge, `m = 2` *"nao ha robustez
a ter"* e a guarda de `RES-T-106` secao 1.4 e o que protege. O **incremento real** de
`RES-T-118` sobre isso e estreito e e o caso que `RES-T-107` nao cobre: em `m = 5` o indice e
`h = 1` **exatamente**, logo `p25` E o segundo menor valor, e dois valores no piso contaminam
mesmo no regime que `RES-T-107` declarou exatamente invariante.

O que se perde ao nao fazer: a proxima tarefa da linhagem propoe mais uma estatistica "imune ao
minimo" e reproduz o mesmo defeito uma terceira vez, agora com dois precedentes ignorados em
vez de um.

## Custo estimado

**Baixo.** Nenhuma medicao nova: os numeros estao em `RES-T-118` secao 7.1, em `RES-T-107`
secao 4 e na saida bruta `T-118/outbox/tabelas/medicao.txt`, e o replay e determinista
(0,3 s). O caro e a reconciliacao textual entre as tres entregas.

## Critério de morte

Se, ao cruzar `RES-T-107` secao 4 com `RES-T-118` secao 7.1, o caso `m = 5` com dois valores no
piso ja estiver coberto pelo regime 1 de `RES-T-107` — isto e, se `RES-T-107` ja disser que
`h = 1` faz `p25` coincidir com a segunda observacao —, entao `RES-T-118` secao 7.1 nao tem
incremento, e a tarefa derivada **falha** por medir um achado que ja estava publicado.

## Busca de duplicata

Buscado em `research/oportunidades/` por `piso`, `resolucao`, `quantil`, `P25` e `insensivel`.
Relacionada e NAO duplicata: `T-120` (criada nesta revisao a partir da proposta 1 do executor
de T-118) ataca a **causa** — a resolucao de `horas()` a 1 casa — e nao a caracterizacao do
estimador. `OP-493` cobre a descontinuidade `p25 = 0` contra `p25 = 0,1`, que e a fronteira,
nao o herdar.

## Decisão

**Aceita em 2026-09-01, bloqueada.** Achado correto e confirmado: reconferi que `T-107`
(concluida), `T-116` (concluida) e `T-118` (falhou) estao todas em estado terminal, e a
"reconciliacao textual entre as tres entregas" que o custo estimado pede exigiria editar o
`objetivo` de `T-118` e as secoes citadas de `RES-T-107`/`RES-T-116`/`RES-T-118` — outboxes de
tarefas terminais, imutaveis por construcao (precedente `OP-278`/`OP-396`/`OP-397`). Nao e
decisao de quem executa fila de oportunidades. Fica para o `agente-cientifico` (papel_alvo ja
declarado) da proxima tarefa da linhagem citar as duas fontes ao escolher a proxima estatistica,
respeitando o criterio "quantas observacoes no piso o estimador tolera" que a propria
oportunidade formula.
