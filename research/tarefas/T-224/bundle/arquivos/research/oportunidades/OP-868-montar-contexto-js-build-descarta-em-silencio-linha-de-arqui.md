---
id: OP-868
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aberta
origem: T-223 propostas.md item 1, confirmada por agente-4; reproducao: funcoes splitRow/normalize/table extraidas de copia de research/ferramentas/montar-contexto.js (linhas 81-99, cells.length === headers.length) e aplicadas a copia de T-223/manifesto-montagem.md: 63 linhas de tabela, 62 registros, c4_gamma.csv ausente
papel_alvo: agente-cientifico
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# OP-868 — montar-contexto.js build descarta em silencio linha de ## Arquivos com '|' na finalidade: table() so aceita linha com o mesmo numero de celulas do cabecalho; em T-223 a linha T-222.c4_gamma.csv (7 celulas contra 5) sumiu, 63 linhas declaradas e 62 aceitas, exit 0 e unresolvedReferences vazio (reproduzido por agente-4 em copia da ferramenta)

## Oportunidade

`montar-contexto.js` deixa de congelar um bundle menor que o manifesto declarado sem aviso: toda linha de `## Arquivos` (e das demais tabelas lidas por `table()`) com numero de celulas diferente do cabecalho vira erro ou referencia nao resolvida, em vez de ser descartada.

## Por que vale

Lendo `research/ferramentas/montar-contexto.js` l.91-99, `table()` so empurra o registro quando `cells.length === headers.length`; o resto some. Em T-223 a linha `T-222.c4_gamma.csv` trazia `|S|` sem escape na finalidade (7 celulas contra 5) e a entrada principal da tarefa nao foi congelada; o build saiu com exit 0. Reproduzido por agente-4 (comando: `node pipe.js montar-contexto.copia.js manifesto-copia.md` no scratchpad da rodada, que extrai `splitRow`/`normalize`/`table` da copia da ferramenta e as aplica a copia de `T-223/manifesto-montagem.md`): 63 linhas de tabela, 62 registros aceitos, `c4_gamma.csv` ausente. Em T-223 o dano foi contido porque o executor notou e havia copia equivalente congelada (`c4cpp_primos.csv`, conferida 120/120 contra `c4_gamma.csv` em 8 colunas por agente-4); sem isso, a garantia bundle congelado = manifesto declarado cai em silencio.

## Custo estimado

Pequeno: uma guarda em `table()` (contar celulas e recusar, ou exigir `|`), mais teste com linha malformada. Toca ferramenta do fluxo, entao passa por tarefa e parecer.

## Critério de morte

Uma linha de `## Arquivos` com celulas a mais ou a menos continua sendo descartada com exit 0 e sem entrada em `unresolvedReferences` depois do conserto.

## Busca de duplicata

Buscado em `research/oportunidades/` por `montar-contexto` combinado com `pipe|colunas|cells.length|descarta` (grep -lE, GNU grep 3.0): acertos OP-028, OP-113, OP-142, OP-153, OP-394, OP-095, OP-175, OP-273, OP-377 e outros de montagem; pelos titulos nenhum trata linha descartada por contagem de celulas. OP-078 (historico.js) e OP-829 (preparar-linhagem.js) sao o mesmo padrao de corte no `|` em OUTRAS ferramentas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
