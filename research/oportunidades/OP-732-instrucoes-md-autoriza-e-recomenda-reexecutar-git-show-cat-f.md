---
id: OP-732
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: RC-T-144
papel_alvo: agente-cientifico
criado_em: 2026-09-14
atualizado_em: 2026-09-23
---

# OP-732 — instrucoes.md autoriza e recomenda reexecutar git show/cat-file (M1 leitura 2) mas prova-contexto.md do mesmo bundle proibe abrir o git e manda devolver a tarefa, sem excecao para quando o proprio criterio de morte exige digest do git (T-144)

## Oportunidade

No bundle de `T-144` (`gerado_por: agente-cientifico`, `2026-09-11`), `instrucoes.md` M1 nomeia e
autoriza a "leitura 2" do critério de morte — *"o dígest do que o git devolve, conferido por
`git show` e por `git cat-file blob`, tem de coincidir"* — e repete nos CRITÉRIOS DE ACEITAÇÃO:
*"Reexecutar é permitido e preferível a acreditar."* No mesmo bundle, `prova-contexto.md`, tabela
de Exclusões, sobre o mesmo commit (`329f324e`), diz o oposto: *"O executor que quiser reexecutar
contra o git está SAINDO do bundle: isso é etapa 0, acabou, e se for necessário a saída certa é
devolver a tarefa (papel seção 9), não abrir o repositório."* Um agente que leia só
`prova-contexto.md` (ou os dois, sem notar o conflito) tem base escrita para devolver uma tarefa
cujo critério de morte não pode ser satisfeito sem git.

## Por que vale

`RC-T-144` mediu que a execução seguiu `instrucoes.md` (o mais específico) e não devolveu a
tarefa, e isso foi o correto — mas por sorte de qual documento o executor privilegiou, não porque
o bundle resolveu o conflito. Numa tarefa cujo critério de morte também dependesse de git e cujo
executor lesse `prova-contexto.md` primeiro, a saída legítima segundo aquele texto seria devolver
a tarefa sem medir nada. O ganho de corrigir é remover uma norma escrita que, ao pé da letra,
torna certas tarefas (as que decidem sobre `fontes-legadas/` vs. histórico do git) inexecutáveis
por contradição interna do próprio bundle que as monta. O custo de não corrigir é uma devolução
espúria na próxima tarefa deste tipo, ou — pior — um executor que ignora a proibição sem
documentar por quê, como aconteceu aqui.

## Custo estimado

Baixo: é edição de prosa em duas frases, não medição nova. Uma linha em `prova-contexto.md`
restringindo a exclusão a "não congelamos o histórico como arquivo do bundle" (sem a proibição de
reexecução), ou uma linha nomeando a exceção quando `instrucoes.md` M1 já autoriza o método.
Quem toca isto é quem escreve `prova-contexto.md` na montagem — hoje etapa 0 do
`agente-cientifico` — não uma tarefa de plataforma.

## Critério de morte

A tarefa derivada falha se, depois do conserto, ainda existir um bundle onde a permissão de
reexecutar contra o git (quando o critério de morte da tarefa exige) e a proibição de abrir o
repositório coexistem sem que uma nomeie a exceção da outra — isto é, se o conserto só mudar as
palavras de `T-144` e não o texto-padrão/gabarito que `prova-contexto.md` usa para gerar a tabela
de Exclusões nas próximas montagens.

## Busca de duplicata

Busquei `research/oportunidades/` por `prova-contexto` e por `isolamento-aplicacao` (o protocolo
que declara a fronteira do bundle e que está congelado no próprio bundle de `T-144`) e não achei
oportunidade aberta cobrindo esta contradição especificamente. Não é o mesmo defeito que OP-731
(allowlist de `.md` em `outbox/codigo`), que é sobre onde publicar bytes, não sobre se o executor
pode consultar o git.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. O conserto é no texto-padrão que gera a tabela de Exclusões de `prova-contexto.md`, não em `T-144` (`concluida`). Ganhou peso nesta rodada: `OP-742` (tarefa `T-193`) depende de ler o histórico do git, e um bundle que proíba abrir o git contradiria o contrato dela.

Seis perguntas: (1) vivo pela leitura; (2) morte observável sobre o gabarito; (3) gabarito existe; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
