---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-29T16:36:13.867Z
atualizado_em: 2026-10-29T16:36:13.867Z
id: 44a03f4f-446e-429e-9986-53bdbc1363d3
evento_id: 44a03f4f-446e-429e-9986-53bdbc1363d3
tarefa_id: T-279
sequencia: 9
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-29T16:36:13.867Z
hash_anterior: 66889b0633ccaf800cd2e48976d1e4b56baf980b6ff8a28a5e6f165144d78de9
hash: 24f02fa31dbab6db5adc9c0ed95bbb608efb491c972a18dc66d0885207098691
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix (§1 item 7 linguagem, §3 formal). outbox/resultado.md@62739b0a1701: (a) L83 chama 10/19 (0.526) de 'limite superior', e L81 conclui que 'o custo ... e menor, nao maior' (0.385<0.5<0.793). Refutacao: medida_t279.json (G=26, X=10, 7 sem retorno): superior = 17/26 = 0.654 (7 no pior caso), inferior 10/26 = 0.385; intervalo [0.385;0.654] atravessa 0.5, logo 0.526 nao e limite superior e 'menor, nao maior' nao se sustenta (RC-T-279 achado 1, que reproduzi por 'grep' em resultado.md L81/L83 e conta sobre o json). (b) L84 marca '12 de 26' como 'nao versionado, nao-verificada' mas e derivavel de medida_t279.json campo casos_bloqueante (critico_abriu==devolvedor); citar o campo/comando. Sugestao nao vinculante: apresentar X/G como intervalo condicional ao tratamento dos 7 sem retorno e a comparacao com 0.793 como nao ordenavel contra 0.5; meça de novo antes de aplicar. Preservar pre-registro, script e json (sha conferidos: todos os 6 digests de §6 conferem por sha256sum LF); so o texto do resultado muda. Menores RC-T-279 achados 2-4 tambem a incorporar no texto (quantidades nao comparaveis em magnitude).
ator: integrador-T279-s1
outbox_sha256: 25c3384a1e7657f20d5fbbeaead286bf29f532e01f8d97bdb8aa1d30c11370b6
outbox_markdown_sha256: propostas.log.md=c50df1baa3ddf807d19f360f5fa6e0d70d5ed8868a4f46774fc5f7bd532f18ea;propostas.md=f340bba558c4bc704b17fc2b2456034474401fcd15f3cc410c4846b5cdaf99c0;resultado.log.md=345f76472b8fc4d02249485010e457e3ae4b80c047e84f74d5c3e045632461a0;resultado.md=62739b0a17018b8d2ac24ead1996ddb091582ce0a1688107f57569ad0f5f0617
outbox_codigo_sha256: medir_t279.js=3352955cd74f7dd315cff1baf1c7d814e1e6d0b0582c16d0728f990f946f8525
---

# Evento 000009 — tarefa.transicao

## Motivo

return_for_formal_fix (§1 item 7 linguagem, §3 formal). outbox/resultado.md@62739b0a1701: (a) L83 chama 10/19 (0.526) de 'limite superior', e L81 conclui que 'o custo ... e menor, nao maior' (0.385<0.5<0.793). Refutacao: medida_t279.json (G=26, X=10, 7 sem retorno): superior = 17/26 = 0.654 (7 no pior caso), inferior 10/26 = 0.385; intervalo [0.385;0.654] atravessa 0.5, logo 0.526 nao e limite superior e 'menor, nao maior' nao se sustenta (RC-T-279 achado 1, que reproduzi por 'grep' em resultado.md L81/L83 e conta sobre o json). (b) L84 marca '12 de 26' como 'nao versionado, nao-verificada' mas e derivavel de medida_t279.json campo casos_bloqueante (critico_abriu==devolvedor); citar o campo/comando. Sugestao nao vinculante: apresentar X/G como intervalo condicional ao tratamento dos 7 sem retorno e a comparacao com 0.793 como nao ordenavel contra 0.5; meça de novo antes de aplicar. Preservar pre-registro, script e json (sha conferidos: todos os 6 digests de §6 conferem por sha256sum LF); so o texto do resultado muda. Menores RC-T-279 achados 2-4 tambem a incorporar no texto (quantidades nao comparaveis em magnitude).
