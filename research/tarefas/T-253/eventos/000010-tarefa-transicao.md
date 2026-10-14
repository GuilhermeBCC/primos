---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-14T03:59:03.619Z
atualizado_em: 2026-10-14T03:59:03.619Z
id: 6776aedd-6d6a-47b3-98af-efc733ef17fe
evento_id: 6776aedd-6d6a-47b3-98af-efc733ef17fe
tarefa_id: T-253
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-14T03:59:03.619Z
hash_anterior: fde33377cd49eadfb8299180445d1d8e7a7b1334a492f2cbae86b5ba5d4ed59a
hash: 99a8f0751a27fcfc6807f07c14027501953c66f346f1669a5f9c16d9919a01f1
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal de linguagem (item 7) em research/tarefas/T-253/outbox/resultado.md, vivo (nao e do bundle). (a) linhas 62 e 92: 'O defeito de semente nao tem sinal fixo no p95' e 'o erro do p95 tem sinal variavel conforme a escala' afirmam como fato o que RC-T-253 achado 2 mostra ser leitura de 3 pontos com as mesmas 40 sementes LEG (10^9 vem de T-252, nao rerrodado); so a direcao do desvio diferir entre escalas se sustenta. (b) linhas 50, 58, 78 e titulo (linha 12): 'predicao refutada' / 'fora do IC FIX' / 'p95 correlacionado estava ACIMA' comparam o IC de M=1000 com p95 de M=40; RC-T-253 achado 1 mostra que o IC LEG (stats_prim_7/8.txt) contem ou quase contem o p95 FIX (a 10^8 contem), logo nao ha evidencia de vies do p95 LEG. Exigido: dizer na secao 4/6 que a refutacao e da predicao como escrita, nao evidencia de vies; reescrever as frases de (a) como 'a direcao do desvio diferiu entre escalas'. Preservar pre-registro, criterio de morte e numeros (reproduzidos pelo critico). Sugestao nao vinculante de redacao: o executor mede de novo antes de aplicar. Achado 3 (ancora interna) e 4 (FIX x MT a 10^6) sem conserto exigido; registrar 3 em Limites.
ator: integrador-T253-s1
outbox_sha256: 12b114d03924f2985ad1d0935f63313d307249eabca202660d805e2a2b9ad58a
outbox_markdown_sha256: propostas.md=62b63c3b11ff69e1668f5b2c7de65046f7cf0ab1e72305a135222264d620484f;resultado.md=e6bc89053f5acaba4d2b7e2b9ae4adf44d35cef0f635787d40f97c9c2beae22b
outbox_codigo_sha256: compara-t253.js=0f90f1195b61d492ba0f0c1caf6c67d30d5b38719c6ebe15c2b6363d8068c59e
---

# Evento 000010 — tarefa.transicao

## Motivo

Defeito formal de linguagem (item 7) em research/tarefas/T-253/outbox/resultado.md, vivo (nao e do bundle). (a) linhas 62 e 92: 'O defeito de semente nao tem sinal fixo no p95' e 'o erro do p95 tem sinal variavel conforme a escala' afirmam como fato o que RC-T-253 achado 2 mostra ser leitura de 3 pontos com as mesmas 40 sementes LEG (10^9 vem de T-252, nao rerrodado); so a direcao do desvio diferir entre escalas se sustenta. (b) linhas 50, 58, 78 e titulo (linha 12): 'predicao refutada' / 'fora do IC FIX' / 'p95 correlacionado estava ACIMA' comparam o IC de M=1000 com p95 de M=40; RC-T-253 achado 1 mostra que o IC LEG (stats_prim_7/8.txt) contem ou quase contem o p95 FIX (a 10^8 contem), logo nao ha evidencia de vies do p95 LEG. Exigido: dizer na secao 4/6 que a refutacao e da predicao como escrita, nao evidencia de vies; reescrever as frases de (a) como 'a direcao do desvio diferiu entre escalas'. Preservar pre-registro, criterio de morte e numeros (reproduzidos pelo critico). Sugestao nao vinculante de redacao: o executor mede de novo antes de aplicar. Achado 3 (ancora interna) e 4 (FIX x MT a 10^6) sem conserto exigido; registrar 3 em Limites.
