---
id: OP-446
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-107
papel_alvo: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-446 — claim lease de 300 s adquirida so na entrada de reivindicada e exigida em resultado_entregue: execucao mais longa que 5 minutos so entrega readquirindo por lease.js, saida que nem DESPERTAR.md nem o papel documentam

## Oportunidade

A claim lease do executor vive 300 s, e adquirida em UM unico ponto — a entrada de
`reivindicada` — e e exigida de novo em `resultado_entregue`; logo qualquer execucao que
passe de 5 minutos nao consegue entregar sem sair do fluxo documentado.

## Por que vale

Medido em 2026-08-26 executando `T-107`. `research/ferramentas/tarefas.js`, funcao
`transitionTask`, adquire a claim lease em um unico ponto —
`if (status === "reivindicada") claimed = await acquireLease(path.join(directory, "lease"), { ttlMs: options.claimTtlMs ?? 300_000 })`
— e depois exige o token dessa mesma lease em DOIS pontos,
`const claimLease = status === "executando" || status === "resultado_entregue" ? requireClaimLease(directory, options.claimToken) : null`,
sendo que `requireClaimLease` recusa lease expirada
(`if (!lease || isExpired(lease) || !token || lease.token !== token) throw taskError("CLAIM_LEASE_REQUIRED", ...)`).

O CLI de `tarefas.js` expoe `create|transition|recover|show|verify` e **nenhum** subcomando de
renovacao; `NEXT` e linear, entao nao ha volta de `executando` para `reivindicada` para
readquirir.

Reproduzido: a lease de `T-107` foi criada em `2026-08-26T10:03:24.979Z` com
`expira_em: 2026-08-26T10:08:24.979Z`, a execucao levou mais que isso, e
`transition --status resultado_entregue --claim-token <token>` respondeu
`[CLAIM_LEASE_REQUIRED]`.

A saida existe e esta fora do fluxo documentado:
`node research/ferramentas/lease.js acquire --lease research/tarefas/T-NNN/lease --owner <ator> --ttl-ms N`,
que reaproveita a expirada via `reapExpired` e devolve token novo — foi o que o executor fez, e
esta declarado em vez de escondido.

O ganho concreto: `research/governanca/DESPERTAR.md` secao 5 diz "o `--claim-token` veio na
ordem, ou esta em `pasta/lease/lease.md`" e nao menciona expiracao;
`research/governanca/papeis/agente-cientifico.md` nao menciona lease em nenhum ponto. Um
executor que siga o papel a letra e cuja tarefa demore mais de 5 minutos bate num erro cuja
saida nao esta escrita em lugar nenhum, e as saidas plausiveis que ele inventaria — reabrir a
tarefa, editar `lease.md` a mao, entregar sem transicionar — sao todas piores que a certa.

O que se perde ao nao fazer: o TTL de 300 s e adequado a uma transicao e inadequado a uma
execucao cientifica, e o descompasso vai continuar produzindo agente parado na porta com a
entrega pronta na outbox.

## Custo estimado

Baixo. Ha dois consertos possiveis e ambos sao locais: um subcomando de renovacao em
`research/ferramentas/tarefas.js`, ou um TTL separado para a fase de execucao. A parte cara e
escolher entre os dois — a lease existe para detectar executor morto, e alongar o TTL enfraquece
exatamente essa deteccao, enquanto renovar exige decidir quem tem direito de renovar.

## Criterio de morte

Se, com o conserto aplicado, uma execucao que ultrapasse o TTL ainda precisar chamar
`research/ferramentas/lease.js` diretamente para transicionar `executando -> resultado_entregue`,
o conserto nao alcancou o caso medido e a tarefa derivada falhou. Se o conserto se limitar a
documentar a saida por `lease.js` sem mudar o codigo, tambem falhou: a medicao e sobre um TTL
inadequado a fase, nao sobre ausencia de documentacao.

## Busca de duplicata

Buscadas as oportunidades citadas na linhagem de `T-107` — `OP-138`, `OP-174`, `OP-179`,
`OP-212`, `OP-251`, `OP-336`, `OP-373`, `OP-394`, `OP-443` —, todas sobre montagem, allowlist e
truncamento de proposta. Nenhuma mede o ciclo de vida da claim lease. Nao foi encontrada
duplicata.

## Decisao

**Encerrada em 2026-08-26, absorvida no mesmo conserto de `OP-426`.** A fase de execução não
herda mais os 300 segundos da reivindicação: `executando` renova atomicamente o token vigente
por 4 horas, e `resultado_entregue` continua exigindo esse mesmo token. O protocolo também
nomeia `lease.js renew` para trabalhos que legitimamente ultrapassem quatro horas.

A regressão compartilhada verifica a renovação real no disco e preserva o token, portanto o
conserto não transforma renovação em nova aquisição nem afrouxa a identidade do executor.
