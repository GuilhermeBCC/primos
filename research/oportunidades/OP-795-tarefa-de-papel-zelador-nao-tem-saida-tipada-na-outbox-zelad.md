---
id: OP-795
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: Z-088 (zeladoria, agente-2, 2026-09-25); T-209
papel_alvo: diretor
criado_em: 2026-09-25
atualizado_em: 2026-12-10
---

# OP-795 — tarefa de papel zelador nao tem saida tipada na outbox: zelador.md nao declara outbox/... (grep -n outbox zelador.md so acha a linha 171, sobre T-176) e agente-cientifico.md 9.6 declara codigo/tabelas; montar-contexto.js plan deriva outbox_opcional do papel e grava [] em T-209, que pedia tabelas/instalacao-diff.txt; decidir se a norma do zelador ganha 9.6 ou se plan le as saidas da tarefa

## Oportunidade

Tarefa cujo `papel` e `zelador` recebe, no `montar-contexto.js plan`, `outbox_opcional: []`, porque `saidasDoPapel` (research/ferramentas/montar-contexto.js:513-522, lido) extrai caminhos `` `outbox/...` `` do arquivo do papel e `research/governanca/papeis/zelador.md` nao declara nenhum (`grep -n outbox research/governanca/papeis/zelador.md` devolve so a linha 171, que cita `research/tarefas/T-176/outbox/resultado.md`). Medido em T-209: `grep -n '^outbox' research/tarefas/T-209/manifesto-montagem.md` -> linha 14 `outbox_opcional: []`, e a tarefa pedia `outbox/tabelas/instalacao-diff.txt` (tarefa.md linha 34, por grep), que `validate-outbox` negou (OUTBOX_DENIED, relatado em Z-088).

## Por que vale

O mecanismo de ampliar existe: o montador pode escrever caminhos concretos em `outbox_opcional` do front matter do manifesto antes de `build` (OP-251, encerrada; teste `OP-249 OP-251 OP-344` em research/testes/operacao.test.js:2725, por grep), e agente-cientifico.md secao 9.6 (linhas 468-480, lido) diz isso ao executor cientifico. O zelador.md nao diz nada equivalente a quem executa tarefa de plataforma com papel zelador (T-156 e T-209, papel zelador por grep -n "^papel:" nas tarefa.md), e o default fica sem saida tipada. Custo de nao fazer: cada tarefa de instalacao embute o diff em resultado.md (T-209 fez isso, secao 6 segundo Z-088) ou esbarra em OUTBOX_DENIED.

## Custo estimado

Pequeno, mas exige decidir o desenho: (a) acrescentar a zelador.md uma secao analoga a 9.6 (norma de nivel 2, quorum de tres atores; nao cabe numa rodada de zelador, zelador.md secao 5) ou (b) fazer `plan` ler saidas declaradas no corpo da tarefa (muda a politica da allowlist: prosa da tarefa passaria a autorizar escrita; o precedente de `saidasDoPapel` exige crase justamente para separar politica de mencao, e T-209 nao usa crase).

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

## Busca de duplicata

`grep -lri "outbox_opcional|OUTBOX_DENIED" research/oportunidades/*.md`: OP-036, OP-249, OP-251, OP-344 (encerradas), OP-328 (recusada), OP-354 (encerrada). Nenhuma trata de tarefa com papel zelador.

## Decisão

**Aceita pelo planejador em 2026-10-01 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Recorrente e com efeito imediato: `T-209` bateu nisso (`grep -n '^outbox' research/tarefas/T-209/manifesto-montagem.md` -> `outbox_opcional: []`) e `T-210`, criada hoje com papel `zelador`, pede `outbox/tabelas/instalacao-diff.txt` — **quem montar `T-210` precisa escrever `tabelas/instalacao-diff.txt` em `outbox_opcional` do manifesto antes do `build`** (mecanismo de `OP-251`, encerrada), ou embutir o diff em `resultado.md` como `T-209` fez. A OP chegou **sem critério de morte** (pergunta 2) e com duas saídas (pergunta 5); o planejador nomeia a menor: a opção (a), uma seção em `zelador.md` declarando `outbox/codigo/` e `outbox/tabelas/` entre crases e remetendo ao mecanismo de `OP-251` — a opção (b) faz prosa de tarefa autorizar escrita, que é mudança de política da allowlist. **Critério de morte proposto**: *falha se, depois do conserto, `montar-contexto.js plan` sobre uma tarefa de papel `zelador` ainda gravar `outbox_opcional: []`; ou se uma menção sem crase no corpo de uma tarefa passar a autorizar caminho de outbox.* `zelador.md` é norma de nível 2 (não está em `ARQUIVOS_N3`, `catraca-normativa.js:64-71`).

Seis perguntas: (1) vivo, medido em `T-209`; (2) **ausente na OP**, proposto acima; (3) —; (4) sem duplicata para papel zelador; (5) nomeado pelo planejador: opção (a); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
