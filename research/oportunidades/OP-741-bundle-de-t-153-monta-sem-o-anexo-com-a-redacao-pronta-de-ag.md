---
id: OP-741
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-153, montagem de contexto por agente-1 em 2026-09-15T01:07:31.189Z
papel_alvo: revisor-integrador
criado_em: 2026-09-15
atualizado_em: 2026-10-06
---

# OP-741 — bundle de T-153 monta sem o anexo com a redacao pronta de AGENTS.md par.2.10 que as proprias instrucoes da tarefa citam como 'anexo abaixo', texto que so existe em T-150/outbox/propostas.md e nunca foi copiado para o bundle nem para tarefa.md

## Oportunidade

O bundle de `T-153` (montado por `agente-1`, evento 000004, 2026-09-15T01:07:31.189Z, 36
arquivos / 476949 bytes) não contém o texto que `tarefa.md` e `bundle/instrucoes.md`
referenciam como pronto: "A redacao proposta esta no anexo abaixo, pronta, para que quem
tiver a autoridade so precise decidir". Não existe anexo nenhum em `tarefa.md` (24 linhas,
termina em "NAO escrever em legacy/"), nem em nenhum arquivo do bundle — conferido em
`bundle/arquivos/` e nos seis `bundle/*.md` de topo. O texto pronto só existe em
`research/tarefas/T-150/outbox/propostas.md`, seção "Anexo — redacao proposta para
`AGENTS.md` §2.10", que a montagem de `T-153` nunca listou como arquivo de origem.

## Por que vale

O `manifesto.md`/`instrucoes.md` do próprio bundle manda: "Use somente o bundle. Nao leia o
repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar
por conta propria." Quem executar `T-153` estritamente pelo bundle não tem a redação que a
tarefa promete estar pronta, e duas rotas ruins se abrem: (a) redigir a cláusula de novo por
conta própria, o que reintroduz exatamente o julgamento que o executor de `T-150` evitou ao
não escrever direto em `AGENTS.md` — a proposta foi feita pronta para que "quem tiver a
autoridade só precise decidir", não para ser reescrita a cada mão; ou (b) ler fora do bundle
(o que eu fiz nesta rodada só para diagnosticar o buraco, não para produzir entrega) — o que
o próprio bundle proíbe. Sem o conserto, toda rodada futura de `T-153` bate na mesma lacuna.

## Custo estimado

Baixo: remontar o bundle de `T-153` incluindo `T-150/outbox/propostas.md` (ou um recorte
dela) resolve. Não exige decisão de mérito nem tocar `AGENTS.md`.

## Critério de morte

Se, remontado o bundle de `T-153` com o anexo incluído, um executor que siga só o bundle
ainda assim não conseguir montar `outbox/resultado.md` com a redação pronta citada em
`tarefa.md` sem reescrevê-la, a causa não era esta lacuna e a oportunidade cai.

## Busca de duplicata

Busquei `anexo` e `redacao proposta` em `research/oportunidades/` (listagem por
`oportunidades.js listar`) e não achei outra oportunidade sobre esta lacuna específica.
`OP-027` é o precedente estrutural mais próximo — bundle que omitiu conteúdo que já existia
em outro lugar do fluxo — mas é de `T-032`, tarefa distinta.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: `T-153` está `bloqueada` por esta OP (último evento de bloqueio, campo `oportunidade`), e o conserto é a reentrega de `T-153` depois do reescopo pelo `diretor` (`FLUXO.md` §3-ter), ou a decisão dele de cancelar ou decompor. Uma tarefa separada duplicaria `T-153`. `aceita` não trava o portão `BLOQUEIO_AINDA_ABERTO`, que só barra `aberta` (comentário de `despertar.js` perto da linha 658). **Não criar tarefa derivada enquanto `T-153` estiver viva.** Quem concluir a reentrega encerra esta OP. O conserto aqui é remontar o bundle de `T-153` incluindo o anexo de `T-150/outbox/propostas.md`.

Seis perguntas: (1) vivo pela leitura: `tarefa.md` de `T-153` cita um anexo abaixo que não existe; (2) morte observável; (3) o texto existe em `T-150/outbox/propostas.md`; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
