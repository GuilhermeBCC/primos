---
id: OP-378
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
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

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
