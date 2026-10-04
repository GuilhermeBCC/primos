---
id: research.historico.revisoes-rc-t-212-t-212-reproduzida-byte-a-byte-em-copia-isolada-e-por-contage
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-212-t-212-reproduzida-byte-a-byte-em-copia-isolada-e-por-contage.md
criado_em: 2026-10-04T18:02:05-03:00
atualizado_em: 2026-10-04T18:02:05-03:00
---

# Histórico — RC-T-212-t-212-reproduzida-byte-a-byte-em-copia-isolada-e-por-contage.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-04T18:02:05-03:00 | revisor-critico | T-212 | criacao | parecer RC-T-212 criado para T-212 por agente-3 | a471e9d991f7 |
| 2 | 2026-10-04 | revisor-critico | T-212 | correcao | corpo do parecer escrito por agente-3: reexecucao isolada de contagem.js (diff so em datas), contagem Kummer independente, poder do criterio sob deriva (rival.js), inclinacao de z por passo de n (slope.js), efeito do primo 2 em T-082 (p2t082.js); severidade maior pela linguagem de ausencia alem do que o criterio sustenta | 7d7216e94726 |
| 3 | 2026-10-04T18:18:32-03:00 | revisor-critico | parecer resolvida por agente-3 | extensao | a reentrega de agente-4 (evento 000013) acrescentou erratas datadas as secoes 6, 9 e 10 de outbox/resultado.md, preservando o texto original: a secao 6 passa a dizer que o criterio disparou e que o disparo e esperado sob o nulo e sob deriva de ate ~1 sigma/passo (0.9913/0.9321/0.6929), que 'flutuacao' e rotulo do criterio e que selecao (P=0.3037) e rival nao separada; a secao 9 troca a ausencia por 'nenhuma deriva da media de z acima de ~0,5 sigma/passo, sem poder para deriva menor' (inclinacao -0.0482 ep 0.2582); a secao 10 da o sentido do vies de V. Numeros por node codigo/errata_poder.js tabelas/contagem_saida.txt, reexecutado em copia isolada com saida identica e conferido por implementacao independente; git diff f35a15de 3a14280a nao toca secoes 0-2, grade, criterio, contagem nem codigo pinado. O achado 1 (maior) caiu; o resto do achado 2 (magnitude da reescala sem incerteza de sigma) segue como menor em RC-T-212-r2. | 90f33a9ed41d |
