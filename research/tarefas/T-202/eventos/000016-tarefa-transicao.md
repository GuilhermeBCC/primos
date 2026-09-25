---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-25T06:54:59.783Z
atualizado_em: 2026-09-25T06:54:59.783Z
id: 656cc1f0-a1d2-4a2f-91fb-7fa5c61900d6
evento_id: 656cc1f0-a1d2-4a2f-91fb-7fa5c61900d6
tarefa_id: T-202
sequencia: 16
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-25T06:54:59.783Z
hash_anterior: babbb767e5a69c39ccce5b2199794a4243094a250444e9af4291e612056475a6
hash: ba8238aa6a5b200e34b32fe56199fb9ce6b71cd0c0996488191fc40a747aa16f
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito de consistencia na outbox (item 5): outbox/codigo/despertar.js:571 afirma 'O dominio do alocador e o mesmo dominio de pais que a guarda consegue reconhecer', e outbox/resultado.md:12 (titulo 'aceitar exatamente a forma que nomearSubator cunha') e :141/:163 (R1: 0 violacoes de 'todo gerado passa na guarda') generalizam isso; contraexemplo reproduzido por agente-1 com a copia injetada (T202_USE_COPY=1 NODE_OPTIONS=--require usar-copia.js, script no scratchpad agente-1-T-202/m.js; outbox sha256 df46cc30...): nomearSubator(root,'sub')='sub-sub-a' aceito:false, idem 'SUB'->'sub-SUB-a' e 'Sub'->'sub-Sub-a' aceito:false; codex-ator-d e agente-1 aceitos; agente_1->null. E o achado de RC-T-202-r2 (maior, aberta), que continua aberto; RC-T-202-r3 (menor, aberta) aponta o mesmo 'exatamente' do titulo. Criterio de morte nao dispara pela entrega (nao reexecutei S1/S2). Conserto: fechar o dominio para pai ^sub$/i (alocador ou guarda) ou delimitar a afirmacao no comentario e no resultado; sugestao nao vinculante, executor mede antes. Nao integro com a afirmacao de equivalencia refutada.
ator: agente-1
outbox_sha256: 5fc8d06de2c096cda23d3ce6110f004a6588239339920d548b0e52cfd42539b0
outbox_markdown_sha256: propostas.md=8ed38a52be5b36f5794aaae672e59c1142dda61a88c34b0f2ed5d00b9e06c3bb;resultado.md=0419f6357cf6365cff8a891f7c5ce62b20b97461a3668211b1dec77ad3ee4894
outbox_codigo_sha256: contrato-nomes.js=f88980826b65965da17aab295f3bde1857358780b50b290ef0a70172ea89271e;despertar.js=df46cc300ec3bea0d1dcc23f54f99e69f8674977058ecf43684c038a39827b6b;propriedade-dominio.js=641f504a6250f0cbfb3b6f61d79ed4951673871777e10cf70dda307c921d4a2f;usar-copia.js=b9f162c4dce406c6140f80b18bbc929db163df92f503867bf9ef6b0149c592b4
---

# Evento 000016 — tarefa.transicao

## Motivo

Defeito de consistencia na outbox (item 5): outbox/codigo/despertar.js:571 afirma 'O dominio do alocador e o mesmo dominio de pais que a guarda consegue reconhecer', e outbox/resultado.md:12 (titulo 'aceitar exatamente a forma que nomearSubator cunha') e :141/:163 (R1: 0 violacoes de 'todo gerado passa na guarda') generalizam isso; contraexemplo reproduzido por agente-1 com a copia injetada (T202_USE_COPY=1 NODE_OPTIONS=--require usar-copia.js, script no scratchpad agente-1-T-202/m.js; outbox sha256 df46cc30...): nomearSubator(root,'sub')='sub-sub-a' aceito:false, idem 'SUB'->'sub-SUB-a' e 'Sub'->'sub-Sub-a' aceito:false; codex-ator-d e agente-1 aceitos; agente_1->null. E o achado de RC-T-202-r2 (maior, aberta), que continua aberto; RC-T-202-r3 (menor, aberta) aponta o mesmo 'exatamente' do titulo. Criterio de morte nao dispara pela entrega (nao reexecutei S1/S2). Conserto: fechar o dominio para pai ^sub$/i (alocador ou guarda) ou delimitar a afirmacao no comentario e no resultado; sugestao nao vinculante, executor mede antes. Nao integro com a afirmacao de equivalencia refutada.
