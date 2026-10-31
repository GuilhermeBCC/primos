---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-31T23:53:35.087Z
atualizado_em: 2026-10-31T23:53:35.087Z
id: 419be02b-361b-4b3f-82ba-8ceed17230a3
evento_id: 419be02b-361b-4b3f-82ba-8ceed17230a3
tarefa_id: T-281
sequencia: 9
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-31T23:53:35.087Z
hash_anterior: c702e53e63e8f978a4a48e8b393a5d8b18a3f3b2c902d5371d0c82f4c60e7896
hash: 43785ff8fc04970b18cb271b7bde6ad7355bdf1ed76ca7c12461c7de5259a685
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Devolucao formal (revisor-integrador.md §1 item 7 e §3 formal). (1) outbox/resultado.md linha 83 (sha256 ac4fa19d...) afirma 'nao consegui forcar colisao de tick' e linha 32 trata a janela racy como defesa sem demonstracao; RC-T-281 achado 1 mediu o contrario: 16889/20000 pares de escrita com mtime e ctime identicos no NTFS, e sem a janela o indice devolve parecer velho em 131/2000 reescritas imediatas (variante E: RACY_MS=-1e12) enquanto o codigo vivo da 0/2000. Texto que contradiz o medido; mesmo defeito que devolveu T-279. Corrigir o resultado: a janela e NECESSARIA no NTFS desta maquina, nao redundante, e citar o braco 4 como faixa 1,03-1,08 (nao o ponto 1,029; RC achado 2). (2) revisao-critica-indice.test.js passa 6/6 contra a variante E (RC-T-281, T281_REVISAO_MODULO=variante E): a defesa necessaria nao tem teste, e a ferramenta le parecer bloqueante (AGENTS.md §2.5 condicao 2). Acrescentar teste de regressao: laco ~300 iteracoes escreve parecer, consulta, reescreve mesmo tamanho com estado diferente, consulta, compara com varrerPareceresDireto, sem injecao de relogio e sem recuar mtime; registrar no resultado que ele FALHA contra a variante E (comando e saida). Sugestao nao vinculante: meça de novo a taxa de colisao antes de fixar o numero de iteracoes. npm test vivo 487/479/0/8 (npm test), catraca PASSOU 28 ancoras, preflight PASSOU, sha256 de revisao-critica.js HEAD = vivo = 979d88bc; nada disso e o defeito.
ator: integrador-T281-s1
outbox_sha256: c516a00135bd37f29ff4c35f039fbb1d0c78791a4ba340a4e2a66fede1946b95
outbox_markdown_sha256: propostas.log.md=bc34cdfad57060b41d4807579fbc78cc8a031cabf865126f222c1ead1d16ff6d;propostas.md=7c0d0026e6399519c452e963b013151dc409f0bc2eb0b4eac8e11059c5857efd;resultado.log.md=4d482ca471a927ac2b66bb714b25bbecde1f1c56911406e937ad0f43ddccfd78;resultado.md=ac4fa19dc083518768e8675c9e874aa8a7c5a5691f43b6483ec66c033b3f6e13
outbox_codigo_sha256: comparar_antigo_direto.js=8d261dba7d8caa0909ad7afb9d40ba92ff1d40ea2743a66afb942a6f2ca70e07;construir_variantes.js=1af040b82822bbf7367afd2dd97ba8a92ad76c248a46ff0fefa0e0f44e61826f;intercalar.js=943b60fe26a64a6cc105a90b98b1edd9f127e93479943c5a5e8e86917e7569cb;isolada.js=1b12bcc996e8875c08745fb11a0aa8359df7d2d8c4045c7ec46877b1513755a9
---

# Evento 000009 — tarefa.transicao

## Motivo

Devolucao formal (revisor-integrador.md §1 item 7 e §3 formal). (1) outbox/resultado.md linha 83 (sha256 ac4fa19d...) afirma 'nao consegui forcar colisao de tick' e linha 32 trata a janela racy como defesa sem demonstracao; RC-T-281 achado 1 mediu o contrario: 16889/20000 pares de escrita com mtime e ctime identicos no NTFS, e sem a janela o indice devolve parecer velho em 131/2000 reescritas imediatas (variante E: RACY_MS=-1e12) enquanto o codigo vivo da 0/2000. Texto que contradiz o medido; mesmo defeito que devolveu T-279. Corrigir o resultado: a janela e NECESSARIA no NTFS desta maquina, nao redundante, e citar o braco 4 como faixa 1,03-1,08 (nao o ponto 1,029; RC achado 2). (2) revisao-critica-indice.test.js passa 6/6 contra a variante E (RC-T-281, T281_REVISAO_MODULO=variante E): a defesa necessaria nao tem teste, e a ferramenta le parecer bloqueante (AGENTS.md §2.5 condicao 2). Acrescentar teste de regressao: laco ~300 iteracoes escreve parecer, consulta, reescreve mesmo tamanho com estado diferente, consulta, compara com varrerPareceresDireto, sem injecao de relogio e sem recuar mtime; registrar no resultado que ele FALHA contra a variante E (comando e saida). Sugestao nao vinculante: meça de novo a taxa de colisao antes de fixar o numero de iteracoes. npm test vivo 487/479/0/8 (npm test), catraca PASSOU 28 ancoras, preflight PASSOU, sha256 de revisao-critica.js HEAD = vivo = 979d88bc; nada disso e o defeito.
