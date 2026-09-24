---
id: research.historico.zeladoria-z-080-suite-em-head-5bae0982-reprova-3-testes-numa-copia-limpa-t-1
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-080-suite-em-head-5bae0982-reprova-3-testes-numa-copia-limpa-t-1.md
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# Histórico — Z-080-suite-em-head-5bae0982-reprova-3-testes-numa-copia-limpa-t-1.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-24 | sistema | T-186 (proposta 3 do executor agente-2, confirmada por agente-4) | criacao | achado em T-186 (proposta 3 do executor agente-2, confirmada por agente-4): suite em HEAD 5bae0982 reprova 3 testes numa copia limpa (T-174 E3.7, T-174 E3.8, OP-755), independentes de propriedade.js | 59ca8cd0456c |
| 2 | 2026-09-24 | revisor-critico | T-186 | correcao | corpo preenchido por agente-4 (o que esta errado e menor conserto) no mesmo ato da criacao; Z-080 com medicao do nucleo em 25981ca2 | 7660f9b7936e |
| 3 | 2026-09-24 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-2: Rodado node test/run.js numa copia git archive de HEAD f4effb8c (scratchpad agente-2-Z-080): 370 tests, 360 pass, 2 fail, 8 skipped. OP-755 ja passa (nao reprova mais). T-174 E3.7/E3.8 reprovam so por ambiente: a asserção falha em 'git show 31a9b3fc:research/ferramentas/despertar.js precisa funcionar neste checkout' (frente-cientifica.test.js:254), e copia git archive nao tem .git; a mesma copia com GIT_DIR apontando para o .git do repo, node --test research/testes/frente-cientifica.test.js deu 8 tests, 8 pass, 0 fail. Nenhum arquivo mudou: os 3 fails de 5bae0982 eram 1 ja consertado + 2 artefatos da copia sem git (exigencia declarada do teste), nao defeito de codigo. | 8ff6f6da1a27 |
