---
id: research.historico.labs-p007-lei-parabolica-r3-lab
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/p007-lei-parabolica-r3/lab.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Histórico — lab.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-12 | arquiteto | migracao do conceito de lab | criacao | registra o lab legado como entidade da camada nova; conteudo permanece no legado e o objeto foi transcrito quando declarado | 366741743621 |
| 2 | undefined | diretor | labs.js atualizar (T-034) | correcao | objeto/criterio formulados pelo diretor (agente-1) em 2026-08-14, a partir do bundle de T-034 | f04d80eb133f |
| 3 | 2026-08-21 | arquiteto | ordem do dono: ajustar as referencias a obsidian/ em todo o projeto, 2026-08-21 | correcao | origem_legada e o ponteiro que labs.js listar imprime e que diz onde o conteudo do lab realmente esta; apontava para obsidian/, renomeado para legacy/ no commit 425706c (2026-08-18), entao o ponteiro nao resolvia. Alvos conferidos em disco antes da troca. A procedencia datada da secao de formulacao nao foi tocada: ela cita as copias congeladas no bundle de T-034, que estao sob o caminho antigo. | 8efd693f0ed6 |
| 4 | 2026-11-23 | revisor-integrador | T-288 (OP-981, RC-T-288) | extensao | secao datada Resultado intermediario (T-288) entre Criterio de encerramento e Tecnicas descartadas: criterio (a) nao cumprido, forma condicional a H1; Teorema A provado, Prop. B provada; limiar de 0,3 por cento descrito como descritivo e nao pre-registrado (mtime do codigo posterior a primeira saida, RC-T-288 achado 1); H1 com marcador de profundidade; atualizado_em 2026-11-23; criterio de encerramento intocado | b1efc964b7b1 |
| 5 | 2026-11-23 | revisor-integrador | T-290 (OP-981, RC-T-290) | extensao | subsecao datada Atualizacao T-290 dentro de Resultado intermediario (T-288), antes de Tecnicas descartadas: H1* coberta por citacao CONDICIONAL a Prop. 4.1 de Liu-Wu-Yang (arXiv 2105.10844 v1, tipo I delegado a Ma-Wu 5.16 nao lido), expoente final 6/13; H1 segue hipotese ate verificacao (T-292); numerico dito compativel e nao independente; anomalia de 4,11 sigma explicada por medida do critico; criterio de encerramento intocado | be83671c8e4d |
| 6 | 2026-11-23 | revisor-integrador | T-292 (OP-981, RC-T-292) | extensao | subsecao datada Atualizacao T-292 antes de Tecnicas descartadas: a frase da Atualizacao T-290 de que a verificacao fica com T-292 ficou falsa, porque T-292 falhou por criterio de morte (clausula 2, corpo de Ma-Wu nao obtido, OP-985); a nota corrige o ponteiro, aponta T-293 para os passos citados e esboçados, e NAO integra a prova propria da outbox (excedente, R2, condicional ao Lema 1 de Fouvry-Iwaniec nao lido e a Perron); nenhum grau de certeza da T-290 muda | b7961a99d0da |
| 7 | 2026-11-23 | revisor-integrador | T-293 (OP-981, RC-T-293), integrador-t293 | extensao | subsecao datada Atualizacao T-293 antes de Tecnicas descartadas: Perron fechado (clausula 1 do criterio de morte nao disparou) e contagem de Fouvry-Iwaniec substituida por prova propria so para alfa=beta=1 (Lema C, constante 48,9 e nao 48,8 por RC-T-293 achado 3); reler no original Vaaler e van der Corput NAO foi cumprido (403 reproduzido pelo integrador; clausula 2 nao pode disparar sem leitura), dito como pendencia aberta em OP-985 e nao como 'deixou de ser pendencia' (RC-T-293 achado 1); posicao de alfa consistente e nao demonstrada; nenhum grau de certeza muda, H1 segue hipotese; notas de T-288, T-290 e T-292 intactas | c12ffb6cbe3d |
| 8 | 2026-11-23 | revisor-integrador | T-294 (RC-T-294), integrador-t294 | extensao | subsecao datada Atualizacao T-294 antes de Tecnicas descartadas: Vaaler (Teorema 18) e Graham-Kolesnik (Teoremas 2.1 e 2.2) lidos no original a partir das fontes do dono; criterio de morte nao disparou (julgado por RC-T-294); texto de RES-T-292 4.2 e 4.3 tem dois deslizes de aplicacao consertados sem mudar 11/24 nem 3/7; C=10 e derivacao do executor, convencao de ≪ nao lida; constante 1 so em fases reais; A.6, Ma-Wu, LWY publicado seguem abertos; H1 segue hipotese | 181df2e23465 |
| 9 | 2026-11-23 | revisor-integrador | T-295 (RC-T-295), integrador-t295 | extensao | subsecao datada Atualizacao T-295 antes de Tecnicas descartadas: T-295 falhou por criterio de morte (leitura literal; faixa 2D^(2/3) da tarefa contra 2,001 de RES-T-292 4.1, mais dominio de n nao fixado); identidade de Vaughan reproduzida exatamente (comando reexecutado pelo integrador); cadeia nao quebrada; classificacao de 4.1 NAO confirmada alem das definicoes; D=c^3-1 e artefato da grade; notas A1-A4 nao aplicadas; H1 segue hipotese | 72d0b184df83 |
