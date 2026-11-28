---
id: OP-1022
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-309
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# OP-1022 — create --oportunidade grava papel planejador fixo e 'Aceita pelo planejador' mesmo quando quem cria e outro, sem --papel nem portao de parecer

## Oportunidade

`tarefas.js create --oportunidade` grava `papel: planejador` fixo no `.log.md` da OP e a marca `Aceita pelo planejador em <data> por <ator>` no corpo mesmo quando quem cria a tarefa e o diretor, o dono ou outro, e nao tem `--papel` nem o portao de parecer bloqueante que `oportunidades.js aceitar` tem.

## Por que vale

O papel afirmado no rastro pode ser falso; o ator verdadeiro so aparece em `triada por <ator>` no motivo. `aceitar` (T-308) exige `--papel planejador` e motivo de 20 ou mais caracteres, e recusa com parecer bloqueante aberto; `create --oportunidade` nao exige nenhum. Fonte: `RC-T-309` achado 1 (critico `critico-t309`), `research/tarefas/T-309/outbox/resultado.md` §3 item 5 e item 7.

## Custo estimado

Pequeno no codigo (`--papel` e portao em `createTask`), mas muda o texto de marca de que terceiros dependem (`vinculosPorCarimbo` le o prefixo `Aceita pelo planejador em` e o rastro `Encaminhada para T-NNN`; comentario Z-060) e o teste do bloco 6 de T-309 que trava as duas rotas ao mesmo texto. E decisao de norma de nivel 2 (protocolo de oportunidades), com o rito inteiro.

## Critério de morte

Morre se `create --oportunidade` ja aceitar `--papel` e recusar com parecer bloqueante aberto (medir por teste numa copia, como em T-308 para `aceitar`).

## Busca de duplicata

Busca em 2026-11-27 sobre `research/oportunidades/` e `research/zeladoria/` (arquivos `.md`, sem `.log.md`), GNU grep 3.0, `grep -r -l -i -E` (nunca `-i` com `-F`), padroes sobre o assunto desta OP; denominador: 1021 arquivos OP-*.md (as tres desta rodada incluidas) e 110 itens de zeladoria, 0 ilegiveis nao verificado alem do exit 0. Controle positivo: `grep -r -l -i -E "sem_desfecho"` reencontra 58 OPs (sem os .log.md). Padroes: `papel planejador fixo`, `Aceita pelo planejador` (acha dezenas de OPs que apenas citam a marca no corpo, sem tratar do defeito), `--papel` + `create`. Nenhuma OP ou item de zeladoria trata do papel gravado por `create --oportunidade`. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
