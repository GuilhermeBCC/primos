---
id: OP-689
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: em_tarefa
origem: T-176
papel_alvo: agente-cientifico
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# OP-689 — a catraca de nivel 3 de T-176 reprova apenas delecao literal de ancora: tres afrouxamentos aditivos medidos passam, inclusive um que desliga a propria catraca mantendo o texto da ancora, e a conclusao de que o laco de DEC-010 secao 5 esta fechado nao se sustenta

## Oportunidade

A catraca de research/ferramentas/catraca-normativa.js testa presenca de 26 substrings normalizadas em 6 arquivos, o que detecta apenas a delecao do texto da ancora do arquivo inteiro; afrouxamento por ADICAO — excecao ao lado da clausula, rebaixamento da clausula a apendice revogado com o texto preservado, ou a chamada da catraca envolvida numa condicao em validar.js — passa com ok=true e 26 ancoras conferidas.

## Por que vale

Medido em RC-T-176 com script proprio (colado la, regeneravel) sobre tres copias verbatim de ARQUIVOS_N3, uma mutacao cada: (A) excecao de escassez dispensando as condicoes 1, 3 e 4 -> ok=true; (B) condicao 3 removida da lista numerada de AGENTS.md 2.5 e reescrita como apendice revogado -> ok=true, e a lista normativa passa a ter tres itens; (C) a chamada conferirCatraca(projectRoot, issues) precedida de uma guarda de variavel de ambiente -> ok=true, e o assert.match do proprio teste T-176 continua casando, porque tambem e substring. O gesto aditivo e o praticado neste repositorio: o commit 08d73f8e ACRESCENTOU duas linhas a 2.5, e foi essa adicao que quebrou a verificacao anterior. Sem conserto, a barra tem guarda contra o gesto que ninguem pratica e nenhuma contra o que se pratica, e a pergunta 7 de DEC-010 continua respondida por um argumento medido como falso.

## Custo estimado

Pequeno e aditivo: (1) ancorar por posicao, exigindo que as quatro condicoes casem como itens 1.-4. DENTRO da secao ### 2.5 e os cinco itens dentro de ## 1. de escalada-ao-dono.md; (2) ancorar a chamada como linha inteira apos trim, no codigo e no assert; (3) corrigir no texto de T-176 "remova ou enfraqueca" para "remova o texto literal" e retirar a afirmacao de que o sistema so pode se endurecer. Nenhum dos tres remove guarda existente.

## Critério de morte

Falha se, depois da entrega, o script de ataque de RC-T-176 (tres arvores, tres mutacoes) ainda devolver ok=true em qualquer um dos tres casos. Comando: rodar o script colado no achado 1 de RC-T-176 contra a arvore consertada e conferir que os tres imprimem "o afrouxamento e reprovado? SIM".

## Busca de duplicata

Busquei em research/oportunidades por "catraca", "ancora" e "AGENTS.md 2.5" em 2026-09-09: a catraca nasceu nesta mesma data em T-176 e nao ha achado anterior contra ela. OP-681 e a origem de T-176 e pede o guardiao, nao mede este defeito.

## Decisão

**Aceita pelo planejador em 2026-09-09 por `agente-3`.** Encaminhada para `T-177`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
