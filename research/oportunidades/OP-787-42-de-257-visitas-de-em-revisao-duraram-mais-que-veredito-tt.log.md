---
id: research.historico.oportunidades-op-787-42-de-257-visitas-de-em-revisao-duraram-mais-que-veredito-tt
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-787-42-de-257-visitas-de-em-revisao-duraram-mais-que-veredito-tt.md
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# Histórico — OP-787-42-de-257-visitas-de-em-revisao-duraram-mais-que-veredito-tt.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-25 | sistema | T-208 (proposta 1 do executor, confirmada por agente-2) | criacao | achado em T-208 (proposta 1 do executor, confirmada por agente-2): 42 de 257 visitas de em_revisao duraram mais que VEREDITO_TTL_MS (3600000 ms), 36 delas abertas por despertar; com a lease nascendo na abertura (T-208), a marca expira no meio dessas visitas | fd1284f32848 |
| 2 | 2026-09-25 | revisor-critico | T-208 | correcao | corpo preenchido por agente-2 ao encaminhar a proposta do executor de T-208 (propor.js confirmar --aceitar 1,2): numeros copiados da proposta, com o script que os gera; busca de duplicata com os comandos rodados | c71c3b71c7a8 |
| 3 | 2026-10-01 | planejador | triagem por planejador-g1, ordem do dono 2026-10-01 | reclassificacao | triada por planejador-g1; aceita sem tarefa: medicao barata com artefato pronto e limiar declarado; mais viva depois de T-209 | f8dc6d400fe5 |
| 4 | 2026-10-05 | revisor-integrador | T-219 | correcao | evidencia nova anexada por agente-2 (revisor-integrador de T-219): lease de veredito de em_revisao de T-219 expirou no meio da visita e o fechamento por agente-4 foi aceito sem token, como DESPERTAR.md sec. 2 permite; instancia do que esta OP mede, registrada aqui e nao em OP nova (protocolo de oportunidades sec. 7) | 5e9c934a52cd |
