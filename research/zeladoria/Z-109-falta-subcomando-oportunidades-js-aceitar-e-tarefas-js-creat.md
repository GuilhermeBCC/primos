---
id: Z-109
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: oportunidades.js
origem: RC-T-307 (achados 1 e 2)
ator_fechamento: integrador-t309
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# Z-109 — Falta subcomando oportunidades.js aceitar e tarefas.js create nao grava vinculo OP->tarefa: OP aberta resolvida nao tem saida por ferramenta e tarefa feita a mao nunca move a OP

## O que esta errado

Dois elos faltam entre a norma e as ferramentas (`RC-T-307` achados 1 e 2). (a) `research/ferramentas/oportunidades.js` tem os subcomandos `criar|fila|listar|encerrar|sem-desfecho|aferir|gravar-medicao` (mensagem de uso, saida de `node research/ferramentas/oportunidades.js` sem argumentos, 2026-11-27) e nenhum escreve `estado: aceita`: `grep -n -E "aceitar" research/ferramentas/oportunidades.js` devolve zero linhas (GNU grep 3.0; controle positivo: `grep -n "sem-desfecho"` no mesmo arquivo acha o subcomando). `aceita` so nasce por edicao manual do front matter. (b) `research/ferramentas/tarefas.js` so le `--oportunidade` em `transition` para `bloqueada`/`falhou`; `createTask` nao o le (`RC-T-307` achado 2 [relato: linhas citadas pelo critico, nao reconferidas por mim; reconferir com `grep -n "oportunidade" research/ferramentas/tarefas.js`]), de modo que tarefa criada fora da triagem do `planejador` nunca move a OP para `em_tarefa`. Efeito medido pelo critico: 114 de 317 OPs encerradas por `oportunidades.js encerrar` nao tem rastro de aceitacao (estimativa por regex, nao contagem exata).

## O menor conserto

(a) `oportunidades.js aceitar --id OP-NNN --motivo "<criterio>" --papel planejador`, que recusa se a OP nao estiver `aberta`, escreve `estado` e a linha de historico no mesmo ato (molde: `sem-desfecho`, `DEC-006`). (b) `tarefas.js create --oportunidade OP-NNN`, que grava o campo no evento `tarefa-criada` e move `aberta`/`aceita` para `em_tarefa` com rastro. (a) e a que importa para a leitura C da OP-1018 (T-307); (b) pode ser tarefa propria, porque `DEC-006` §6d/§6e marcou o acoplamento `tarefas.js` -> `research/oportunidades/` como decisao aberta.

## Nota de 2026-11-27 (revisor-integrador, T-308)

A parte (a) foi instalada pela T-308: `oportunidades.js aceitar` existe, com teste em `research/testes/operacao.test.js`, e `protocolos/oportunidades.md` §5 e `papeis/planejador.md` o descrevem. A parte (b) (`tarefas.js create --oportunidade`) segue **aberta** e e decisao do dono (`DEC-006` §6d/§6e); esta Z-109 **nao** esta resolvida e continua `estado: aberta`.

## Nota de 2026-11-27 (revisor-integrador, T-309)

A parte (b) foi instalada pela T-309, por decisão do dono em 2026-11-27 (texto literal em `research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md`, nota datada ao fim da §6): `tarefas.js create --oportunidade OP-NNN --ator X` grava o vínculo no evento `tarefa.criada` e move a OP `aberta`/`aceita` para `em_tarefa` com rastro, por função compartilhada com `planejar.js` (`research/ferramentas/marcar-em-tarefa.js`). Com as partes (a) e (b) instaladas não resta nada do "menor conserto" acima. As arestas que a T-309 deixou abertas, e que não eram deste item, viraram `OP-1021` (`planejar.js --criar` sem o vínculo), `OP-1022` (papel `planejador` fixo, sem `--papel`) e `OP-1023` (sem comando de reparo), mais `Z-110` (EOL de `git archive` em cópia de teste). O gancho de saída (`DEC-006` §6d) e a faixa `falhou`/`cancelada` (§6b) seguem abertos e não eram desta Z-109.
