---
id: research.historico.oportunidades-op-867-para-o-pre-registro-de-t-223-no-mesmo-conjunto-de-120-primos
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-867-para-o-pre-registro-de-t-223-no-mesmo-conjunto-de-120-primos.md
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# Histórico — OP-867-para-o-pre-registro-de-t-223-no-mesmo-conjunto-de-120-primos.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-08 | sistema | RC-T-222 | criacao | achado em RC-T-222: para o pre-registro de T-223: no mesmo conjunto de 120 primos de RES-T-222, c4(Gamma_p) continua NAO FECHA ao acrescentar u^3, u*T5, T5^2 (d=0..5), ao multiplicar a base por {1, (2/p)} (d=0..5) e ao separar p=1 e p=5 mod 8 (d=0..4); o gerador unico de T-223 nao deve ser gasto nesses candidatos (medido por agente-2 em RC-T-222) | d1a29bf45f01 |
| 2 | 2026-10-08 | revisor-critico | RC-T-222 | correcao | corpo de OP-867 escrito por agente-2 (revisor-critico de T-222): tabela das cinco sondas de posto exato que nao fecham c4(Gamma_p), para o pre-registro de T-223 | faa233f5991c |
| 3 | 2026-12-09 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-223/outbox/resultado.md — revisor-integrador-enc-1209-A: artefato produzido pelo executor de T-223 (eventos 000002-000009, agente-1/agente-4). A OP era registro para o pre-registro de T-223 e foi consumida: grep -n OP-867 research/tarefas/T-223/manifesto-montagem.md -> linhas 72 e 211 (leitura obrigatoria do pre-registro, sha faa233f5991c, igual ao digest atual da OP: sha256sum confere); grep -n OP-867 research/tarefas/T-223/bundle/instrucoes.md -> l.63 (M3 nao e funcao de (p,u,T5)); grep -n OP-867 research/tarefas/T-223/outbox/resultado.md -> l.77 (nao repete as sondas de OP-867). Criterio de morte (recontagem de T-223 mostrar FECHA em uma das cinco linhas) nao disparou: grep -n 'NAO FECHA' no resultado.md de T-223 so mostra NAO FECHA (l.18, 113-118, 123). RESSALVA: encerro por consumo do registro, nao reverifico as cinco sondas de posto da OP (scripts eram do scratchpad de agente-2 e nao estao no repositorio). | cda28d3754c3 |
| 4 | 2026-12-10 | agente-cientifico | pendencias da revisao das OPs 2026-12-10 | correcao | correcao do motivo do encerramento: o texto diz que o grep de 'NAO FECHA' em T-223 so mostra 'NAO FECHA', e isso esta impreciso; os controles positivos de T-223 (l.129 e l.135) mostram FECHA de proposito. A conclusao nao muda: nenhuma das cinco linhas da OP-867 fecha (relato do proprio integrador, revisor-integrador-enc-1209-A). | cda28d3754c3 |
