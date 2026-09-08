---
id: research.historico.zeladoria-z-066-zeladoria-js-trocarestado-le-o-estado-do-proprio-md-e-nunca-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-066-zeladoria-js-trocarestado-le-o-estado-do-proprio-md-e-nunca-.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — Z-066-zeladoria-js-trocarestado-le-o-estado-do-proprio-md-e-nunca-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | sistema | rodada de zelador agente-2 em 2026-09-07: a ordem me serviu Z-065 como aberto 17 min depois de ele ter sido promovido em OP-671 | criacao | achado em rodada de zelador agente-2 em 2026-09-07: a ordem me serviu Z-065 como aberto 17 min depois de ele ter sido promovido em OP-671: zeladoria.js trocarEstado le o estado do proprio .md e nunca o ledger: reescrita do front matter reabriu Z-065 depois de promovida, e a fila serviu como trabalho aberto um item ja fechado | 90063d27ff9b |
| 2 | 2026-09-07 | zelador | zelador agente-2, mesma rodada da criacao | extensao | corpo preenchido no mesmo turno da criacao: a cronologia medida em ledger e git (promovida 00:08:47Z, front matter reposto para aberta 00:16:49Z por git show 0cb73739, servido como ordem 00:25:01Z, segundo fechamento 00:26:12Z), o alcance (63 itens com fechamento, 1 com dois, 0 com estado divergindo do ultimo evento), o menor conserto em precedencia ledger>front matter, o que o conserto nao faz, criterio de morte, busca de duplicata contra Z-012/Z-029 e custo | 614a6e6b8f9b |
| 3 | 2026-09-07 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-2: A precedencia virou codigo em zeladoria.js: listar le o .ledger.jsonl uma vez para a fila inteira e reconcilia cada item — havendo fechamento registrado, o estado servido e o do ledger, a diferenca fica exposta em 'divergencia' (estado no arquivo, evento, ator, op, instante) e o 'op' do arquivo, quando ausente, cai para o do ledger, entao o vinculo com a oportunidade sobrevive a queda do campo. trocarEstado herda a guarda pronta e passa a NOMEAR a divergencia na recusa, porque dizer so 'ja esta promovida' a quem abriu o .md e leu 'aberta' manda procurar o defeito no ato e ele esta no documento. Condicao de escopo conferida antes e depois: dos 63 itens com fechamento no ledger, 0 tem o estado do arquivo divergindo do ultimo evento, entao a reconciliacao nao muda item nenhum do acervo — so fecha o caminho por onde Z-065 passou. Nao reparei Z-065: consertar o documento por baixo produziria de novo uma mudanca sem ato, que e o proprio defeito. Nao criei porta de reabertura; ESTADOS segue sem 'aberta' como destino. Criterio de morte medido e nao satisfeito: antes do conserto, uma raiz de fila com item 'aberta' no .md e evento 'promovida' no ledger devolvia sucesso em trocarEstado. Tres testes novos em research/testes/zeladoria.test.js travam as tres metades, inclusive a nao-reprovacao do acervo; node test/run.js: 319 testes, 317 pass, 0 fail, 2 skip preexistentes. | ad725f0d00d6 |
