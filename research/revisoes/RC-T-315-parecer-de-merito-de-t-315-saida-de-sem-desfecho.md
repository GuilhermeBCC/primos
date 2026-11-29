---
id: RC-T-315
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-315
ator: sub-orq-o
severidade: menor
estado: aberta
origem: revisor-critico T-315
criado_em: 2026-11-29T18:52:14-03:00
atualizado_em: 2026-11-29T18:52:14-03:00
---

# RC-T-315 — Parecer de merito de T-315: saida de sem_desfecho

## Contrato e execução

Prometido: aresta unica `sem_desfecho -> encerrada` por `oportunidades.js`, so `revisor-integrador`, com `--artefato` e `--motivo`, sem aresta para `aberta`/`aceita`, norma coerente, teste vermelho antes do conserto.

Medido por mim:
- teste novo contra `oportunidades.js` de `8c5c1460` (via `OPORTUNIDADES_JS_SOB_TESTE`, copia temporaria removida): falha nos casos 1 e 3 com `aresta sem_desfecho -> encerrada nao existe`;
- mesmo teste contra o vivo (`node --test research/testes/oportunidades-saida-sem-desfecho.test.js`): tests 3, pass 3, fail 0;
- `npm test`: tests 577, pass 569, fail 0, skipped 8;
- `node research/ferramentas/catraca-normativa.js conferir`: PASSOU, 29 ancoras; `git diff 8c5c1460 HEAD --stat -- AGENTS.md`: vazio.

Nao ha lacuna entre contrato e execucao.

## Achados

1. `menor`: o caso 3b do teste novo aceita a regex `/unica aresta para 'sem_desfecho' sai de 'em_tarefa'|tarefa/`; a alternativa `tarefa` casa quase qualquer erro. Menor conserto: tirar a alternativa. O estado seguir `sem_desfecho` continua assertado e a recusa de `aceitar` (caso 3a) tem regex exata, entao nada de essencial fica sem trava.
2. `menor`: o diff de `operacao.test.js` entre `8c5c1460` e HEAD inclui edicao dos casos B e D do teste T-177 (DEC-014), que nao e de T-315 e entrou por autocommit de outra sessao; nao altera a conclusao.
3. `menor`: `--papel` segue rotulo nao autenticado; a entrega declara isso e ja valia para `encerrar`.

## Explicação rival

A mudanca real e uma palavra em `ORIGENS_QUE_ENCERRAM` mais um marcador no historico; papel, artefato (min 3), motivo (min 20) e portao de parecer bloqueante ficam antes ou depois da checagem de origem e valem sem alteracao (lido em `oportunidades.js` linhas 395-440). Nao ha explicacao mais barata para o resultado; o teste vermelho ja separa o efeito.

## O que não caiu

- Criterio de morte: teste falha contra a versao antiga (sim); saida so por `revisor-integrador` com artefato e motivo (caso 2 e `operacao.test.js`); nenhuma aresta nova para `aberta`/`aceita` (`aceitarOportunidade` intocada, caso 3a; `marcarSemDesfecho` so sai de `em_tarefa`); AGENTS.md e ancoras intactos; nenhum outro chamador de `encerrarOportunidade`/`ORIGENS_QUE_ENCERRAM` fora de `oportunidades.js` (grep em `research/ferramentas`: zero linhas, sem controle positivo alem das proprias definicoes dentro do arquivo).
- Os dois testes antigos mantem as asserções que importam: `recusada` segue recusada; o de FLUXO ganha asserção positiva (`tem **uma** saída`) mais a negativa da frase antiga e de "reversível".
- FLUXO §7, papel do integrador e DEC-006 estao coerentes entre si e com o codigo, e nao tocam §2.5/§2.12.

## Oportunidades

Nenhuma nova.
