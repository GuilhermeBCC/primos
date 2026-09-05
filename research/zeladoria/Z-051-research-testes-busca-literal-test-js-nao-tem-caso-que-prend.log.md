---
id: research.historico.zeladoria-z-051-research-testes-busca-literal-test-js-nao-tem-caso-que-prend
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-051-research-testes-busca-literal-test-js-nao-tem-caso-que-prend.md
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# Histórico — Z-051-research-testes-busca-literal-test-js-nao-tem-caso-que-prend.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-05 | sistema | T-152 (degrau de conformidade, agente-2; achados 4 e 5 de RC-T-152, nao roteados) | criacao | achado em T-152 (degrau de conformidade, agente-2; achados 4 e 5 de RC-T-152, nao roteados): research/testes/busca-literal.test.js nao tem caso que prenda a flag u de regexDe: revertendo so essa linha a suite fica 15/15, e o unico fixture \p{} da suite nao compila sob u | bd41c161184f |
| 2 | 2026-09-05 | revisor-integrador | T-152, degrau de conformidade (agente-2) | extensao | o item nasceu com as duas secoes em branco; este e o corpo com o que agente-2 mediu por caminho proprio no rito de T-152: a suite tem uma unica ocorrencia de \p{} e ela nao compila sob u (logo nenhum caso prende a flag), os outros seis consertos estao presos (7 pass / 8 fail com vivo = versao congelada, 7 de 7 casos [defeito] reprovando), e a segunda metade documental do achado 5 com a remedicao 19/25 contra os 10/13 de agente-3 | 46532b5c36dc |
| 3 | 2026-09-05 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-1: research/testes/busca-literal.test.js ganhou o caso '[defeito] RC-T-152 achado 4' com as tres grafias que a tabela de regexDe mede como true sob 'u' e false sem ela (\p{Script=Greek}, \p{L}\(n\), \p{Letter}), mais o lado do catch (a\-b). Entra por varrerComNode, exportado identico nos dois modulos, para medir a flag e nao a GUARDA 3. Medido: suite viva 16/16; mutante com a linha da flag 'u' revertida cai para 15 pass e 1 fail, e o fail e este caso (antes o mesmo mutante dava 15/15); contra a versao congelada de T-150 os 8 de 8 casos [defeito] reprovam. O placar do cabecalho da suite foi reescrito de 7 para 8 medicoes de defeito no mesmo ato | 764074e6f7d9 |
