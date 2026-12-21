---
id: research.historico.oportunidades-op-1096-escada-de-despertar-js-bloqueada-de-causa-viva-e-servida-ao-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1096-escada-de-despertar-js-bloqueada-de-causa-viva-e-servida-ao-.md
criado_em: 2026-12-20
atualizado_em: 2026-12-20
---

# Histórico — OP-1096-escada-de-despertar-js-bloqueada-de-causa-viva-e-servida-ao-.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-20 | sistema | Z-120 | criacao | achado em Z-120: escada de despertar.js: bloqueada de causa viva e servida ao diretor sem freio por visitas sem efeito (T-220 recebeu 11 ordens por OP-849; T-215 ficou sem ser servida) | e1e12f43b690 |
| 2 | 2026-12-20 | zelador | manual | correcao | preenchimento do corpo na promocao de Z-120: enunciado, evidencia de T-220 (9 linhas sub-wf1210 em tentativas.jsonl), relacao com OP-581/OP-632, criterio de morte | 88c29b931528 |
| 3 | 2026-12-20 | planejador | oportunidades.js aceitar | reclassificacao | Defeito de rastreabilidade/fluxo (classe 2) com evidencia regeneravel: despertar.js:1502 serve bloqueadas[0] de causa viva sem freio por visita sem efeito (grep -c sub-wf1210 research/tarefas/T-220/tentativas.jsonl = 9 linhas, todas bloqueada); atinge o proprio fluxo que esta travado servindo T-220 a todo diretor. Tem criterio de morte falseavel e conserto pequeno (filtro por atoresQueBateram + teste). Nao duplica OP-632 (aceita, desenho de varias faixas) nem OP-581 (sem_desfecho): fusao com OP-632 fica em aberto, decisao do desenho do freio, nao desta aceitacao. Planejador, 2026-12-20. | e4f159168045 |
| 4 | 2026-12-20 | planejador | tarefas.js create | reclassificacao | triada por sub-wf1220op-1; aceita pelo planejador e encaminhada para T-331; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 7da9569c7dc5 |
| 5 | 2026-12-20 | agente-cientifico | T-331 | reclassificacao | T-331, ator sub-wf1220op-2: criterio do freio. N = ATORES_ANTES_DE_ESCALAR (2), o mesmo das faixas 7 e 8: o terceiro ator inedito sem fato novo nao recebe a tarefa. Retorno: a assinatura do bloqueio (OP do ultimo bloqueio e estado, causas anteriores vivas, pareceres bloqueantes abertos) e gravada em tentativas.jsonl no campo bloqueio a cada visita a bloqueada; quando muda, ou a tarefa anda, a tarefa volta. Linhas antigas sem o campo nao contam (custo unico: dois atores a mais em T-220 antes do freio armar). Destino da tarefa retirada: continua bloqueada, fora da faixa, nomeada em recusadas; sem estado nem tarefa nova. Fusao com OP-632: NAO fundi; cobri so a faixa 13 de causa viva, e a faixa 7 de causa caida segue com contagem plana (achado lateral em outbox/propostas.md de T-331). Reproducao antes: 5 de 5 diretores ineditos receberam T-801 (research/tarefas/T-331/outbox/tabelas/corrida-antes.txt); depois: 2 recebem, 3o e 4o nao, 5o volta apos OP aberta->aceita (corrida-depois.txt). Criterio de morte nao disparou. | 7da9569c7dc5 |
| 6 | 2026-12-21 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-331/outbox/resultado.md — sub-wf1221-2: node research/tarefas/T-331/outbox/codigo/reproduzir-corrida.js -> diretor-r1 e r2 recebem T-801, r3 e r4 nao (recusadas nomeia), r5 apos OP aberta->aceita recebe; node --test research/testes/operacao.test.js -> 206 pass 0 fail; criterio de morte da OP nao disparou; artefato produzido por sub-wf1220op-2 | c24fd39055af |
