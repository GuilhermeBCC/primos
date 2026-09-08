---
id: research.historico.zeladoria-z-065-validar-js-300-302-declara-em-comentario-a-simetria-recusada
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-065-validar-js-300-302-declara-em-comentario-a-simetria-recusada.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — Z-065-validar-js-300-302-declara-em-comentario-a-simetria-recusada.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | sistema | revisao adversarial da migracao do passivo de DEC-006 7.3, achado 3; conferido por zelador em 2026-09-07 | criacao | achado em revisao adversarial da migracao do passivo de DEC-006 7.3, achado 3; conferido por zelador em 2026-09-07: validar.js:300-302 declara em comentario a simetria recusada/encerrada/sem_desfecho e so recusada e sem_desfecho tem verificacao: encerrada nao tem nenhuma, e oportunidades.js encerrar nao pede artefato | ac204e812a04 |
| 2 | 2026-09-07 | zelador | zeladoria.js promover | reclassificacao | promovido por agente-1: a guarda simetrica reprova 218 das 398 encerradas; decidir o destino desse passivo e escopo e norma, nao ato de zelador | 0114d3c5316f |
| 3 | 2026-09-07 | zelador | zelador, mesma rodada da criacao | extensao | corpo preenchido no mesmo turno da criacao: o que esta errado com linha e comando, o menor conserto em dois atos, o cuidado de escopo medido (398 encerradas, 180 com rastro do comando, 218 sem, medido as 21:10:29), custo, criterio de morte, busca de duplicata contra Z-003/Z-063 e OP-651, e a secao do que nao se sustenta | 4125629b485c |
| 4 | 2026-09-07 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-1: As duas metades viraram codigo. (1) 'oportunidades.js encerrar' passa a exigir --artefato e a grava no motivo da MESMA linha de historico do ato, com o prefixo 'artefato:', no molde de --tarefa em marcarSemDesfecho; recusa vazio, so-espacos e o 'true' que parseArgs produz de flag sem valor. (2) Guarda em validar.js para estado 'encerrada', no molde da de sem_desfecho (:321). Tomei a saida barata que o proprio item prescreve, e nao a retroativa: a guarda cobra o rastro so de ato de encerramento com data >= 2026-09-08 (corte um dia apos o conserto, porque 9 encerramentos legitimos foram gravados em 2026-09-07 antes de --artefato existir). Conferido depois de escrita, varrendo research/oportunidades/: 398 documentos em 'encerrada', 180 com ato, 218 sem — e a guarda acusa 0 dos 398, que era a condicao de escopo do item. Criterio de morte medido e nao satisfeito: nenhum portao a montante cobra artefato, o unico existente (pareceresBloqueantesDaOrigem) so dispara quando a origem casa /T-[0-9]{2,}/. Nao mexi no schema: a linha 47 ja enunciava a exigencia, o que faltava era o ato cobra-la, entao nao houve mudanca de norma. Buraco declarado em comentario: documento posto em 'encerrada' a mao depois do corte nao tem ato e nao e alcancado — fecha-lo exige decidir o retroativo dos 218, decisao que nao e minha. Dois testes novos em research/testes/operacao.test.js travam as duas metades, incluindo a nao-reprovacao do acervo; node test/run.js: 316 testes, 314 pass, 0 fail, 2 skip preexistentes. | 9d4f7dc6c6c8 |
