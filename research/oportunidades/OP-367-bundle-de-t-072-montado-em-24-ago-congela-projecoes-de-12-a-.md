---
id: OP-367
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-072 / RES-T-072 secao 9.4, conferido em parecer de agente-3
papel_alvo: montador-contexto
criado_em: 2026-08-24
medido_em:
  - research/tarefas/T-072/bundle/prova-contexto.md@71a7f704bf3c
atualizado_em: 2026-09-01
---


# OP-367 — bundle de T-072 montado em 24/ago congela projecoes de 12 a 19/ago e omite as de 20 e 21/ago sem nenhuma linha de exclusao: fonte existente sai silenciosa

## Oportunidade

`prova-contexto.md` do bundle de T-072 tem tres tabelas — Fontes incorporadas, Exclusoes e
Referencias nao resolvidas — e `research/projecoes/retrospectiva-2026-08-20.md` e
`retrospectiva-2026-08-21.md` nao aparecem em nenhuma das tres, embora existissem no disco
no instante da montagem.

## Por que vale

Medido, com os comandos:

- `ls -l --time-style=full-iso research/projecoes/retrospectiva-2026-08-2*.md` →
  `retrospectiva-2026-08-20.md` (4872 B, mtime 2026-08-20 08:06:29 -0300) e
  `retrospectiva-2026-08-21.md` (5460 B, mtime 2026-08-21 15:19:30 -0300);
- `ls -l --time-style=full-iso research/tarefas/T-072/bundle/prova-contexto.md` →
  mtime **2026-08-24 18:55:06 -0300**, isto e, tres e quatro dias depois de as duas
  projecoes existirem;
- `sed -n '1,60p' research/tarefas/T-072/bundle/prova-contexto.md` → Fontes incorporadas
  lista `RETRO-2026-08-12` a `RETRO-2026-08-19` (sete arquivos, sem 17/ago); Exclusoes tem
  sete linhas e nenhuma sobre projecao; Referencias nao resolvidas tem duas linhas, e a
  unica sobre projecao e a de 17/ago, que **nao existe** no disco.

A omissao e diferente das que `OP-213` e `OP-251` medem — a proposta 4 de `PROP-T-072` as
nomeia como parentes, e nenhuma das duas cobre este caso: `OP-213` mede bundle que **nao
congela** ferramenta que o papel exige, e `OP-251` mede que a allowlist da outbox pode ser
ampliada e as instrucoes dizem que nao pode. Aqui nao ha registro nenhum, e as tres tabelas
juntas afirmam,
por construcao, que a serie de projecoes disponivel termina em 19/ago. O executor de T-072
validou o alarme contra uma serie que termina cinco dias antes do dia em que trabalhou, e
RES-T-072 secao 9.4 registra que ele so notou os dois arquivos por `ls` incidental.

O que se perde ao nao consertar: dois pontos medidos ficam invisiveis a toda tarefa montada
depois deles, e a diferenca entre "fonte nao existe", "fonte excluida por motivo" e "fonte
esquecida" fica ilegivel no unico documento que existe para torna-la legivel.

## Custo estimado

Baixo a medio. O montador ja enumera o diretorio para escolher fontes; falta a regra de que
arquivo do mesmo padrao de nome nao incorporado cai obrigatoriamente em Exclusoes com motivo.

## Critério de morte

Remontar o bundle de T-072 com a regra e conferir as tres tabelas. Se
`retrospectiva-2026-08-20.md` e `-21.md` continuarem ausentes das tres, a tarefa derivada
falhou. Se aparecerem em Exclusoes **sem motivo escrito**, tambem falhou — carimbo em branco
nao e registro.

## Busca de duplicata

`grep -rl "prova-contexto" research/oportunidades/` devolveu 10+ documentos; abertas
`OP-213` e `OP-251`, as duas que a proposta 4 de `PROP-T-072` nomeia como parentes, e lidos
os enunciados de `OP-095`, `OP-101` e `OP-104`, os outros tres que citam bundle no titulo.
Nenhum mede omissao **silenciosa** de fonte que existe no disco. Sem duplicata.

## Decisão

**Consertado.** O papel `montador-contexto` está aposentado desde 2026-08-25 (montagem virou
etapa 0 de `agente-cientifico`), então a norma entrou em
`research/governanca/papeis/agente-cientifico.md`, seção 0.3 "O que entra no bundle": fonte que
existe no disco no instante da montagem e não entra no bundle cai obrigatoriamente em
`Exclusões` com motivo escrito — inclusive em bloco, para uma série inteira, mas nunca em
silêncio. Citado o caso medido (bundle de `T-072` de 24/ago: `Fontes incorporadas` listava
`RETRO-2026-08-12`..`19` e nenhuma das três tabelas mencionava `retrospectiva-2026-08-20.md`
nem `-21.md`, já existentes havia 3-4 dias).

Não remontei o bundle de 24/ago (histórico, `AGENTS.md` §2.4 não reescreve). Achado colateral,
conferido: o próprio `T-072` já foi remontado depois (`manifesto-montagem.md` de 25/ago, para o
reescopo de `RC-T-072`/`OP-371`) e essa montagem nova **já** declara a exclusão corretamente —
`## Exclusões` tem a linha "séries e projeções do experimento original | o reescopo proíbe nova
medição e escolhe a saída textual e de severidade do parecer". Não foi efeito desta norma (é
anterior a ela), mas confirma que a prática de declarar em bloco, com motivo, já era viável e
passa a ser exigida por escrito.

**Fechada por cima de `RC-T-072`** (bloqueante, `--mesmo-com-parecer`): aquele parecer é sobre
outro defeito (`gargalo-espera-recente` confundir média com mediana), não relacionado à omissão
de fonte no bundle que esta oportunidade mede.
