---
id: OP-935
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-262
papel_alvo: diretor
criado_em: 2026-10-14
atualizado_em: 2026-12-10
---

# OP-935 — Tarefa em reivindicada com lease de 5 min expirada nao tem aresta de readquirir; executor sem token e travado

## Oportunidade

Se a claim lease de 5 min (`CLAIM_TTL_MS`, `research/ferramentas/tarefas.js`) vence entre `reivindicada` e `executando`, então `transition --status executando` falha com `[CLAIM_LEASE_REQUIRED]` e a tarefa não tem aresta de saída (`reivindicada -> reivindicada` dá `[INVALID_TRANSITION]`); a saída documentada é `bloqueada` (exige OP) e reabertura do diretor, ou seja, o erro de um passo custa uma volta de governança.

Ocorrência em T-262 (2026-10-14): o executor filtrou a saída do `transition ... --status reivindicada` com `grep`, perdendo o `claimLease.token`, e passou da janela de 5 min (lease `expira_em` 12:55:47Z, `lease/lease.md`). Tentativas: `executando` com e sem `--claim-token` (CLAIM_LEASE_REQUIRED), `reivindicada` de novo (INVALID_TRANSITION), `bloqueada` com esta OP, `contexto_pendente` (BLOQUEIO_AINDA_ABERTO). Reproduzível por: `node research/ferramentas/tarefas.js transition --root research/tarefas --id <T> --status executando --ator <ator>` com lease vencida.

Caminho que funcionou depois da reabertura pelo diretor: refazer `contexto_pendente -> montando_contexto -> contexto_pronto -> reivindicada`, **capturar o token da saída inteira** (campo `claimLease.token`, saída redirecionada a arquivo e não filtrada) e chamar `transition --status executando --owner <ator> --claim-token <token>` imediatamente, como em T-263 e T-264. A lease de execução passou então a 4 h (`EXECUCAO_CLAIM_TTL_MS`; `lease.md` com `expira_em` 21:23:50Z, lido após o degrau).

Proposta derivada (decisão do planejador/diretor, não minha): um comando de readquirir para `reivindicada` com lease vencida e o mesmo ator (ou `reivindicada -> executando` que renove a claim), ou `transition --status reivindicada` imprimindo o token em linha própria, de modo que filtrar a saída não o perca.

## Por que vale

Todo executor que perde o token ou demora no pré-registro (o pré-registro com sha256 deve ser escrito entre a reivindicação e a execução) cai neste beco. Em T-262 custou um bloqueio, uma OP e uma reabertura pelo diretor, mais a repetição de 5 degraus. Sem correção, o rito que exige pré-registro antes de rodar compete com o TTL de 5 min.

## Custo estimado

Pequeno: uma aresta guardada em `transitionTask` (ator igual ao dono vigente, lease vencida, estado `reivindicada`), análoga a `montando_contexto -> montando_contexto` (OP-523/OP-524, `NEXT.montando_contexto.add`). O que encarece: `tarefas.js` é ferramenta do fluxo (rito de tarefa e parecer; a pipeline não altera as próprias ferramentas sem revisor) e a guarda de separação precisa ficar intacta.

## Critério de morte

A tarefa derivada falha se, com a aresta implementada, (a) um ator diferente do dono da lease vencida conseguir retomar a claim, ou (b) a retomada dentro do TTL (lease viva) for aceita. Teste: lease vencida + mesmo ator, passa; lease viva ou outro ator, `SEPARACAO_VIOLADA`/`LEASE_BUSY`.

## Busca de duplicata

Motor: `node research/ferramentas/busca-literal.js buscar --termo CLAIM_LEASE_REQUIRED --termo readquirir --em research/oportunidades --controle CLAIM_LEASE_REQUIRED::<este arquivo> --controle "lease de 5 min::<OP-937>"` (rg-harness, ripgrep 14.1.1 embutido; sem `-i`/`-F`). Denominador: 1891 arquivos varridos, 0 ilegíveis, 0 linhas divergentes; 18 hits (9 por termo). Controles positivos: os dois reencontrados nos arquivos nomeados (a saída traz `controle_positivo: null` no cabeçalho agregado; os hits em OP-935 e OP-937 provam a leitura). Resultado, lendo os arquivos citados: **OP-937** (sobreposição parcial: mesma lease de 5 min vencendo durante o pré-registro, observada em T-258; este registro acrescenta o caminho de saída e a falta de aresta). **OP-426** e **OP-446** (claim lease de 300 s expira no meio de tarefa e adquirida só na entrada de `reivindicada`) e **OP-029** (executor que morre; menciona `lease.js acquire` para readquirir) tratam o TTL e a retomada por outros ângulos e não foram abertos em profundidade aqui; quem triar deve confirmar se alguma já cobre a aresta. Ausência de duplicata exata é afirmação sobre estas consultas e esta raiz, não sobre o repositório.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
