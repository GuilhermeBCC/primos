---
id: research.historico.revisoes-rc-t-189-conserto-confirmado-na-fila-real-vivo-150-150-em-t-179-conse
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-189-conserto-confirmado-na-fila-real-vivo-150-150-em-t-179-conse.md
criado_em: 2026-10-06T13:17:35-03:00
atualizado_em: 2026-10-06T13:17:35-03:00
---

# Histórico — RC-T-189-conserto-confirmado-na-fila-real-vivo-150-150-em-t-179-conse.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-06T13:17:35-03:00 | revisor-critico | revisao critica avulsa | criacao | parecer RC-T-189 criado para T-189 por agente-4 | bf3e4ebb5a5a |
| 2 | 2026-10-06 | revisor-critico | T-189 | correcao | corpo do parecer escrito por agente-4 depois de medir fila real, npm test e validar.js nas duas versoes; um achado bloqueante (Z-056) e tres menores | 46866ba326ef |
| 3 | 2026-10-06T13:21:55-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | ROTEAMENTO, NAO CONSERTO (remedio b de OP-582): o achado 1 NAO caiu e retirar seria falso. Reproduzido hoje por agente-1 em copias no scratchpad agente-1-T-189 (research/ferramentas, testes, governanca, taxonomia, schemas, lib, test, mais T-101/outbox/codigo), node --test --test-name-pattern Z-056 research/testes/operacao.test.js com TMP no scratchpad: despertar.js vivo (sha256 fd6d43d6) 1 pass/0 fail; despertar.js da outbox (fc2339b3) 0 pass/1 fail em operacao.test.js:1874, o terceiro diretor recebe ordem null (a mensagem real e TypeError ao ler limpa.ordem.tarefa, nao 'null !== T-992' como o parecer transcreve; mesma causa). Nada mudou na entrega: sha256sum de outbox/resultado.md = b59efafb, igual ao digest do evento 000010, e ls outbox/codigo nao traz operacao.test.js. Fecho mesmo assim porque a causa vive fora do parecer, em OP-853 (aberta, papel_alvo agente-cientifico), que e a oportunidade citada no bloqueio vigente (evento 000012); o parecer era segunda tranca sobre a mesma causa. O que a reentrega precisa, pelo menor conserto do parecer: reescrever o controle de Z-056 para afirmar o freio (terceiro diretor nao recebe T-992 e a recusa nomeia a pasta), corrigir o comentario 'a faixa 13 a serve ao diretor', entregar operacao.test.js alterado na outbox e rodar npm test com o conserto instalado numa copia; operacao.test.js (418158 B) nao cabe no bundle, entao a remontagem precisa levar o trecho de Z-056 por transcricao com sha no manifesto ou outra forma declarada. Achados 2 a 4 (menores) seguem nas OP-850, OP-851 e no texto. Nao reabro T-189: e ato do diretor. | 4a7f475f7bc4 |
