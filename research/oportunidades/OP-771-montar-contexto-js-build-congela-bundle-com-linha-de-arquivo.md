---
id: OP-771
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: sem_desfecho
origem: T-186 (proposta 2 do executor agente-2, confirmada por agente-4)
papel_alvo: agente-cientifico
criado_em: 2026-09-24
atualizado_em: 2026-10-08
---

# OP-771 — montar-contexto.js build congela bundle com linha de Arquivos fora de research/ (test/run.js em T-186) movida em silencio para Referencias nao resolvidas, sem falhar

## Oportunidade

Falseavel: `montar-contexto.js build` termina sem erro quando uma linha declarada em `## Arquivos` de `manifesto-montagem.md` nao resolve (entidade fora do manifesto de propriedade e caminho fora de `research/`), e a fonte some do bundle indo so para `Referencias nao resolvidas`. Medido em T-186 (lendo `research/tarefas/T-186/bundle/prova-contexto.md`, linhas da tabela de exclusoes e de `## Referencias nao resolvidas`): `test/run.js` / `test.run` ficou fora de `bundle/arquivos/` com motivo "propriedade nao resolvida", e o evento 000004 registra o congelamento com `totalBytes 884543`.

## Por que vale

O papel `agente-cientifico` (secao 0.5, segundo o executor em `RES-T-186` secao 7) diz que referencia nao resolvida bloqueia a montagem; a ferramenta nao aplica isso para caminho fora de `research/`. Em T-186 o custo foi nulo (o runner so foi executado, nunca lido), mas o mesmo caminho deixaria fora do bundle, sem falha, uma fonte que o executor precisasse ler. Antecedente da mesma familia: `OP-141` (encerrada), em que o build retornava OK com as 21 ferramentas como referencia nao resolvida.

## Custo estimado

Baixo a medio: decidir se `build` falha com referencia nao resolvida declarada em `## Arquivos`, ou se caminhos da raiz do projeto fora de `research/` (ex.: `test/`, `lib/`) passam a ser congelaveis; um teste de regressao.

## Critério de morte

Falha se, reproduzindo uma montagem com uma linha `## Arquivos` apontando para `test/run.js`, o `build` atual ja recusar (exit != 0) — ai o que T-186 viu foi outra coisa.

## Busca de duplicata

`grep -li "nao resolvid" research/oportunidades/OP-*.md | xargs grep -li build` achou OP-113, OP-120, OP-141, OP-197, OP-372, OP-414; OP-141 e a mais proxima (mesma anatomia, conserto em `metadata.js` para ferramentas com `// research-meta`) e esta encerrada; nenhuma cobre caminho fora de `research/`. OP-753 (plan ignora caminho em crase) e vizinha, nao duplicata.

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`.** Encaminhada para `T-203`.

Agrupada com `OP-609`. Seis perguntas: (1) vivo por leitura, mesma linha 358; (2) morte observável, inclusive o ramo que a derruba se o build já recusar; (3) código existe; (4) sem duplicata — `OP-141` é da mesma anatomia e está encerrada, `OP-753` é vizinha (plan); (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
