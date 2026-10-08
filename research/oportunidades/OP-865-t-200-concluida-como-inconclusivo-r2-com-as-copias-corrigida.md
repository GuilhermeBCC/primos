---
id: OP-865
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-200 (integracao por agente-1, 2026-10-08)
papel_alvo: diretor
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# OP-865 — T-200 concluida como inconclusivo R2 com as copias corrigidas (tarefas.js ff8090b9, montar-contexto.js f13d6d67, operacao.test.js 827cc9dc) so na outbox; o vivo segue com os defeitos de OP-721 e OP-639 (sha256sum: tarefas.js 0a58e4cc, montar-contexto.js c0b00150, REGRA_CRITERIO_MORTE linha 504 ainda manda o critico praticar falhou) e nenhuma tarefa carrega a instalacao pelo quorum de nivel 3, que depende de OP-861, OP-862 e OP-863

## Oportunidade

Instalar no vivo, num unico ato e pelo quorum de nivel 3 (tarefas.js esta em ARQUIVOS_ANCORADOS), as copias de T-200 que fecham OP-721 e OP-639; falseavel: enquanto `sha256sum research/ferramentas/tarefas.js` der `0a58e4cc...` e `grep -c 'revisor-critico praticar' research/ferramentas/montar-contexto.js` der 1, os defeitos seguem vivos.

## Por que vale

Medido por agente-1 em 2026-10-08, ao integrar T-200: `sha256sum` do vivo deu tarefas.js `0a58e4cc...`, montar-contexto.js `c0b00150...`, operacao.test.js `e1fb7624...` (iguais ao bundle congelado; `git status --porcelain -- research/ferramentas research/testes` vazio), e `grep -c 'revisor-critico praticar'` deu 1 no vivo e 0 na copia `research/tarefas/T-200/outbox/codigo/montar-contexto.js`. T-200 terminou `concluida` com a entrega classificada `inconclusivo` R2 (resultado secao 4), e as oportunidades de origem OP-721 e OP-639 saem por `sem_desfecho`, porque nada instalou o conserto. Sem portador, a copia validada em fixture fica na outbox e a familia de terminal sem quorum continua aberta no vivo. A instalacao precisa antes de OP-861 (chamadores de producao), OP-862 (dois passos por bloqueada) e OP-863 (ciclo-tarefa.md:22, norma de nivel 2, no mesmo ato).

## Custo estimado

Pequeno em linhas (tres arquivos ja prontos), caro em rito: tarefa propria com quorum de nivel 3, mais o texto de ciclo-tarefa.md pelo rito de nivel 2.

## Critério de morte

A tarefa derivada falha se, depois da instalacao, numa raiz temporaria, as sondas S1-S13 de `research/tarefas/T-200/outbox/codigo/sondas-t200.js` contra o vivo nao reproduzirem a tabela da secao 3 do resultado de T-200; ou se `npm test` tiver fail que a corrida de controle no mesmo commit nao tem.

## Busca de duplicata

`grep -l -i -E 'instal.{0,40}(copia|cópia).{0,20}T-200|T-200.{0,60}instal' research/oportunidades/OP-*.md research/tarefas/T-*/tarefa.md`: OP-861 e OP-863 (pre-condicoes da instalacao, nao a instalacao) e T-209 (concluida; so proibe instalar). OP-783 (aceita) tem a instalacao como premissa do criterio, mas cobre so o item (a)/(b) de briefing e cancelada, nao OP-721; fica aceita, ver integracao de T-200.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
