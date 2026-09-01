---
id: OP-118
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-050 / RC-T-050
papel_alvo: agente-cientifico
criado_em: 2026-08-16
atualizado_em: 2026-08-31
---

# OP-118 — nulo entra como controle sem que ninguem meca o poder dele contra os candidatos que deveria testar

## Oportunidade

Um modelo nulo e reportado como controle — e contado no rigor declarado — sem que nada
compare a distribuicao que ele produz contra os candidatos que ele deveria ser capaz de
rejeitar. Quando o poder e zero, o numero sai bonito e o teste nao testou nada.

## Por que vale

**Medido em T-050, e a medida cabe em duas linhas.**

O nulo de emparelhamento de T-050 permuta a coluna `count` entre estratos e reaplica o gate,
200 vezes. O resultado foi reportado como controle medido (`resultado.md` §0: "dois controles
pre-registrados medidos") e lido como corroboracao ("o nulo confirma o diagnostico por via
independente", §6.1).

Conferido em `RC-T-050`: a probabilidade de fechamento sob o nulo e **1 para cada um dos 13
fechamentos observados**.

- 11 deles tem coeficientes identicamente zero — a entrega reconhece que permutar `count`
  nao os move;
- os **2 restantes** fecham sse `N ≡ 0 mod 4` (de `92 = 4·23` dividindo `N·23·151`), e
  **57 de 57** counts das quatro tabelas do gate sao divisiveis por 4. Logo fecham sob
  qualquer permutacao tambem. Esta parte a entrega nao calculou.

Toda a variancia observada (`sigma = 0,140`, `min 13`, `max 14`) vem de candidatos que nao
fecham no dado real. O teste nao tinha como produzir outra resposta.

**A forma, que e o que importa fora desta tarefa:** o criterio de sucesso pre-registrado
exigia que o candidato "feche com frequencia baixa sob o nulo". Para o conjunto de
candidatos realizado, essa conjuncao era insatisfazivel por construcao. Um pre-registro pode
conter uma condicao que nenhum resultado possivel satisfaria, e nada no fluxo percebe —
porque ninguem compara o nulo com os candidatos, so se reporta a media e o desvio.

O que se perde ao nao fazer: nulos continuam entrando na contagem de controles que sustenta
o rigor declarado, e a distincao entre "o controle nao rejeitou" e "o controle nao podia
rejeitar" fica invisivel para o revisor que nao refizer a conta a mao.

## Custo estimado

Baixo. Nao exige nulo novo: exige uma linha a mais na saida de quem ja roda um. Para cada
candidato que fecha no dado real, reportar em que fracao das permutacoes ele fecha. Fracao
igual a 1 e a bandeira. O caso de T-050 sai da CSV que a tarefa ja produziu.

## Critério de morte

Varrer as entregas do acervo que reportam modelo nulo e medir, em cada uma, a fracao de
permutacoes em que os candidatos observados fecham. Se em todas as outras a fracao for
estritamente menor que 1, o poder-zero foi especifico do gate de T-050 — cujos candidatos
eram identidades formais, um caso degenerado — e nao ha forma que se repita. O conserto
generico nao se paga, e basta a nota em T-050.

## Busca de duplicata

Buscado `nulo`, `controle`, `permuta` e `poder` em `research/oportunidades/`. As
oportunidades vizinhas do acervo tratam de montagem de bundle (OP-043, OP-095, OP-101,
OP-104, OP-113), de rota de parecer (OP-100, OP-108, OP-111, OP-112) e de conclusao alem da
amostra em entrega especifica (OP-097). Nenhuma trata do poder de um modelo nulo. Sem
duplicata. Relacionada, mas distinta: [[research/oportunidades/OP-097-entrega-de-t-012-afirma-na-linha-60-e-nega-na-linha-70-que-3.md]] mede afirmacao alem da amostra no texto;
esta mede um instrumento que nao podia contrariar o texto.

## Decisão

**Recusada pelo planejador em 2026-08-31.** Evidência específica e reconferida em RC-T-050, critério de morte nomeado e conserto de uma linha na saída do nulo — passa nas seis perguntas. Recuso só por falta de vaga: fila de tarefas no teto (22/12), sem folga para abrir exceção nesta rodada. Recomendo reabrir quando houver vaga.
