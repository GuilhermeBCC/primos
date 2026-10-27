---
id: OP-949
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-273 (integrador-T273-s1; RC-T-273 achado 1)
papel_alvo: agente-cientifico
criado_em: 2026-10-27
atualizado_em: 2026-10-27
---

# OP-949 — claim-ttl-ms sem teto na aresta contexto_pronto-executando e no ramo reivindicada: lease de 277778 h aceita

## Oportunidade

`transitionTask` em `research/ferramentas/tarefas.js` aceita `--claim-ttl-ms` sem teto na aresta `contexto_pronto -> executando` (que deveria usar `EXECUCAO_CLAIM_TTL_MS`, 4 h) e no ramo `reivindicada` (`options.claimTtlMs ?? ...`), de modo que o ator que assina a transicao escolhe a duracao da lease.

## Por que vale

RC-T-273 achado 1 mediu `--claim-ttl-ms 1e12` -> lease de ~277777 h aceita (adversarial do critico-T273-s1, em tmpdir). Nao e regressao (o ramo `reivindicada` ja era assim), mas e furo do orcamento de 4 h que a aresta de T-273 declara impor: quem retem a tarefa escolhe o prazo. Sem teto, o orcamento e conselho.

## Custo estimado

Uma linha (clamp `Math.min(claimTtlMs, EXECUCAO_CLAIM_TTL_MS)` na aresta; decidir se o ramo `reivindicada` tambem ganha teto) mais um teste. Arquivo e nivel 3 em `catraca-normativa.js`: exige rito inteiro e quorum de 3 linhagens.

## Critério de morte

Morre se um teste chamando `transitionTask(..., 'executando', {claimTtlMs: 1e12})` pela aresta e pelo ramo `reivindicada` ja produzir lease com `expiresAt` dentro do teto vigente, ou se a ausencia de teto for decisao documentada em `FLUXO.md`.

## Busca de duplicata

`node research/ferramentas/busca-literal.js buscar --termo claimTtlMs --termo claim-ttl-ms --em research/oportunidades` (motor: ripgrep embutido do Claude Code; 1907 arquivos, 0 ilegiveis): 1 hit, OP-446 linha 27, que so cita o codigo `options.claimTtlMs ?? 300_000` e trata de TTL curto, outro assunto. Sem duplicata. O proprio hit reencontrou `claimTtlMs`, que serve de controle.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
