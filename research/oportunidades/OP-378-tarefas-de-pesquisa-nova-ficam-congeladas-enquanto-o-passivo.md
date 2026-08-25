---
id: OP-378
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: diretriz do dono em 2026-08-24 e 2026-08-25; primeira aplicacao T-078
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-378 — tarefas de pesquisa nova ficam congeladas enquanto o passivo operacional e as OPs nao relacionadas a novidade permanecem abertos

## Oportunidade

Aplicar como restricao de despacho a diretriz do Guilherme: tarefas cujo objetivo exige
medicao de hipotese cientifica nova permanecem sem execucao enquanto houver passivo
operacional e OPs de defeito ou registro ainda priorizados.

## Por que vale

O dispatcher serviu `T-078`, em `contexto_pronto`, antes dos bloqueios de plataforma e das
tarefas em conformidade marcadas como muro. Lendo o bundle de `T-078`, seu objetivo e testar
se uma particao de orbitas e determinada pela classe de conjugacao do estabilizador: trata-se
de hipotese nova, nao de conserto ou absorcao de passivo. Executa-la agora contraria a ordem
explicita e consome uma rodada que deveria reduzir o estoque operacional.

## Custo estimado

Baixo para registrar e bloquear cada candidata servida. A decisao definitiva sobre
cancelar, reescopar ou retomar pertence ao diretor; nao exige executar experimento.

## Critério de morte

A restricao deixa de se aplicar quando o Guilherme retirar o congelamento, ou quando o
dispatcher medir fila sem tarefa operacional, defeito ou registro priorizado. Se `T-078`
for demonstrada como mero conserto reprodutivo de medicao ja existente, e nao hipotese nova,
este bloqueio especifico falha e a tarefa pode voltar a `contexto_pendente` pelo diretor.

## Busca de duplicata

Executado `rg -n -i "congel.*pesquisa|pesquisa nova.*congel|prioridade.*nao.*pesquisa|fora
do escopo.*pesquisa" research/oportunidades --glob '*.md'`. Nenhuma oportunidade anterior
cobre a diretriz; os dois resultados retornados continham apenas a palavra "congelado" em
caminhos de artefatos e nao tratavam de prioridade ou pausa de pesquisa.

## Encerramento — 2026-08-25: o dono retirou o congelamento

**Pelo caminho que o próprio critério de morte declara**, e não por interpretação: *"a
restrição deixa de se aplicar quando o Guilherme retirar o congelamento"*. Ele retirou, em
ordem direta nesta data. Nada aqui julga se a diretriz estava certa — ela valeu enquanto
esteve em vigor, e as decisões tomadas sob ela permanecem válidas quando ocorreram.

**Como a revogação atua, e por que não houve mudança de código.** O congelamento nunca foi um
literal em ferramenta: `despertar.js:270` e `propor.js:108` implementam o mesmo
`congelamentoPesquisaAtivo()`, que lê **este arquivo** e devolve verdadeiro enquanto ele
declarar `estado: aberta`. A oportunidade *é* a chave. Sair de `aberta` desliga as duas portas
no mesmo ato — a de despacho e a de admissão em `propor.js confirmar`, que foi acrescentada
depois porque a primeira implementação só filtrava o despacho e deixava o estoque crescer.

**O que a revogação religa, nomeadamente:**

- o despacho de tarefa cujo objetivo é medição de hipótese nova;
- `propor.js confirmar` volta a admitir proposta de classe `pesquisa` (inclusive proposta
  antiga sem `classe`, que conserva o default histórico `pesquisa`);
- os labs sem tarefa viva voltam a gerar trabalho — estavam recusados com
  *"não geram pesquisa nova enquanto OP-378 estiver aberta"*;
- a curadoria de oportunidade com `destino: lab` volta à fila do curador.

**As 13 tarefas congeladas foram devolvidas a `contexto_pendente`** no mesmo ato: `T-074`,
`T-076`, `T-078`, `T-081`, `T-082`, `T-089`, `T-092`, `T-100`, `T-104`, `T-105`, `T-107`,
`T-108` e `T-109`. `bloqueada` só tem duas arestas de saída (`contexto_pendente` e
`cancelada`), e cancelar seria decisão de mérito que esta revogação não autoriza — quem quiser
matar alguma delas decide pelo mérito dela, não por esta ordem.

`T-110` e `T-111` citam `OP-378` em evento mas terminaram `cancelada` por decisão própria do
diretor: **não foram ressuscitadas.** Cancelamento tem motivo próprio registrado, e desfazê-lo
por tabela seria usar esta revogação para reabrir o que ela não fechou.

**O que NÃO volta atrás:** o passivo continua onde estava. A revogação libera o despacho de
pesquisa; ela não declara a dívida paga nem rebaixa a prioridade de nenhuma `OP` de `defeito`
ou `registro`. Se a intenção for priorizar dívida de novo, isso é diretriz nova e oportunidade
nova — reabrir esta seria reescrever uma decisão datada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
