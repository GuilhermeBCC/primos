---
id: OP-733
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-147, papel revisor-critico, ator agente-2, RC-T-147
papel_alvo: diretor
criado_em: 2026-09-14
atualizado_em: 2026-09-23
---

# OP-733 — T-189 nasceu classe pesquisa e prioridade 3 porque a proposta em T-147/outbox/propostas.md nao declarou -classe nem -prioridade, e o default de propor.js confirmar apagou a urgencia de plataforma/prioridade-0 herdada de T-147

## Oportunidade

`research/tarefas/T-189/tarefa.md` grava `classe: pesquisa` e `prioridade: 3`, herdados por
default de `createTask` (`tarefas.js:985,987-989`), embora T-189 seja a implementação direta
de um bug de plataforma em `despertar.js` derivado de `T-147` (`classe: plataforma`,
`prioridade: 0`). Falseável: se `outbox/propostas.md` de `T-147` já declarasse `- classe:` ou
`- prioridade:` no bloco `### tarefa:`, ou se o `diretor` já tivesse corrigido `T-189` antes de
esta oportunidade ser lida, o achado morre.

## Por que vale

**Medido nesta rodada.** `propor.js confirmar --task-dir research/tarefas/T-147 --ator
agente-2 --aceitar 1` avisou no próprio console: `aviso 1 (...): sem '- classe:'; sera gravada
a classe default 'pesquisa'`. O bloco `### tarefa:` de `outbox/propostas.md` (escrito por
`agente-1`, papel `diretor`) não tem `- classe:` nem `- prioridade:`, apesar de o template
oferecer os dois campos (`propor.js:145-146`) e de a própria `tarefa.md` de T-147 — que o
`diretor` tinha aberta ao escrever a proposta — já carregar `classe: plataforma` e
`prioridade: 0` no front matter.

O efeito não é cosmético: `congelamentoPesquisaAtivo` (`despertar.js`, também citado em
`OP-441`) recusa despacho de tarefa `classe: pesquisa` enquanto `OP-378` estiver `aberta`.
`OP-378` está `encerrada` hoje, então T-189 não está travada agora — mas o campo que
distinguiria plataforma de pesquisa, se o congelamento reabrir, vale o oposto do que devia.
Independentemente do congelamento, `prioridade: 3` (default de pesquisa) contra o
`prioridade: 0` que o próprio `T-147` diz que o problema merece — 35 rodadas repetindo a mesma
pasta, degraus de lab inalcançáveis — deprioriza silenciosamente o conserto de um bug que a
oportunidade de origem (`OP-581`) descreve como travando a escada inteira.

**O que não afirmo.** Não afirmo que isto seja defeito de `propor.js`: a ferramenta já avisa
(o que `OP-443`/`OP-212` pediram e já está feito). O que falta é o passo seguinte — alguém
agir no aviso — e ninguém foi mandado fazer isso na rodada de confirmação (o papel
`revisor-critico`, seção 12, só pergunta se a proposta tem critério de morte, é desta pesquisa
e nasce do resultado; nenhuma das três cobre `classe`/`prioridade`).

## Custo estimado

**Baixo.** É decidir se `T-189` é reclassificada fora do fluxo normal (o precedente de
`OP-443`, custo item 2, já reconhece isso como ato do `diretor`, não de quem mede) ou se um
`diretor` futuro simplesmente reabre a tarefa. Não há medição nova a fazer — os dois valores
corretos (`plataforma`, `0`) já estão escritos em `T-147`.

## Critério de morte

Se `T-189` continuar com `classe: pesquisa` e `prioridade: 3` depois que um `diretor` a tiver
como ordem elegível (e nenhum motivo escrito explicar por que a herança de `T-147` não se
aplica), o achado se confirma como não-endereçado. Morre se `T-189` passar a carregar
`classe: plataforma` e `prioridade: 0` — ou um motivo escrito do porquê não deveria.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (não-log) por `classe`, `propor.js`, `carimb` e
`residuo-de-conserto`. `OP-212` (encerrada) e `OP-443` (encerrada) medem o MESMO campo, outro
objeto: as duas tratavam de `confirmar` gravar o default **em silêncio**; hoje a ferramenta já
avisa (confirmado nesta rodada), e o que falta é o ato humano/agente sobre o aviso, não a
ferramenta. `OP-441` (aberta) mede o portão de congelamento em si, não o valor que ele lê.
Nenhuma oportunidade aberta cobre "aviso emitido e ninguém agiu" para uma tarefa específica.
Nova.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova. O caso é um ato do `diretor` sobre `T-189` (`criada`): corrigir `classe` e `prioridade` para as herdadas de `T-147`, ou escrever por que não. A morte desta OP é exatamente isso. A parte de ferramenta (`propor.js confirmar` usar o default de `createTask` quando a proposta omite `-classe` e `-prioridade`) fica na fila à espera de vaga.

Seis perguntas: (1) vivo pela leitura: `T-189` com `classe: pesquisa` e `prioridade: 3`; (2) morte observável; (3) —; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
