---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-14T22:24:10.712Z
atualizado_em: 2026-10-14T22:24:10.712Z
id: baa1430c-cee8-4014-ab64-c243fb7f5f28
evento_id: baa1430c-cee8-4014-ab64-c243fb7f5f28
tarefa_id: T-266
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-14T22:24:10.712Z
hash_anterior: 23817577080478955d19edf83691d7447de604de83552de78d795e9640ef5c58
hash: a71cfe2e24bf9c3d324865ea5906526f2f150b9ed043876040c35ef6a68e6cb1
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal de linguagem (item 7), em bundle-livre: research/tarefas/T-266/outbox/resultado.md linha 66 (§6.1, vivo@3ba73d083407). (a) 'Esperado: uma associacao suave' apresenta como expectativa registrada algo que o pre-registro nao tem: grep -c suave tabelas/preregistro.txt = 0 (e 1 so no resultado.md); a unica predicao previa era sobre R, z e estratos. (b) 'Quebra nitida de f+ em x=0.5' excede a resolucao medida: as 10 faixas tem largura 0.1 e a fronteira coincide com a borda das faixas 4/5, logo o dado mostra ausencia de vies em x<0.5 e presenca em x>=0.5 nessa resolucao, nao a localizacao exata; faixas 7 e 9 (0.8996, 0.5462) mostram que nao e degrau unico. Sugestao NAO vinculante: 'esperava-se, sem registro previo,' e 'entre as faixas 4 e 5 (resolucao 0.1)'; meca de novo antes de aplicar. Tambem registre em §6.2 que a relacao modulo-sinal condicional em x nao foi medida (RC-T-266 achado 3; ja ha ressalva parcial, torne-a explicita). NAO tocar tabelas/preregistro.txt, codigo/ nem congelamento.txt. Conformidade restante OK e conferida por mim: hashes LF preregistro 27bb1d66, roda-t266.sh 6f4a43ce, perm-t266.cpp 22f3a44e batem com congelamento.txt (tr -d CR | sha256sum). Achado 4 do parecer resolvido, nao e defeito: a versao c8529e63 do .cpp esta preservada em git, commit 6cd7794c (git show 6cd7794c:research/tarefas/T-266/outbox/codigo/perm-t266.cpp | tr -d CR | sha256sum = c8529e63...), e diff contra 55e9abe1 (22f3a44e) mostra so as linhas 148-149 viram uma, como a errata diz. Criterio de morte, R=1.660196 e conclusao nao sao questionados; nao consome tentativa cientifica.
ator: integrador-T266-s1
outbox_sha256: 4c252e0fded2037a012e14d79b003b26676773d4a588b8fb17b1f1ac33a21efa
outbox_markdown_sha256: propostas.md=c85e9f754e0cf2e5fc10a1e13aa4714c496fae6b6079bcf3e0aa4ed4142b6b0b;resultado.md=3ba73d083407e7f12e67650c452275f4d3b0b417119b931f4cfa7cf376441673
---

# Evento 000010 — tarefa.transicao

## Motivo

Defeito formal de linguagem (item 7), em bundle-livre: research/tarefas/T-266/outbox/resultado.md linha 66 (§6.1, vivo@3ba73d083407). (a) 'Esperado: uma associacao suave' apresenta como expectativa registrada algo que o pre-registro nao tem: grep -c suave tabelas/preregistro.txt = 0 (e 1 so no resultado.md); a unica predicao previa era sobre R, z e estratos. (b) 'Quebra nitida de f+ em x=0.5' excede a resolucao medida: as 10 faixas tem largura 0.1 e a fronteira coincide com a borda das faixas 4/5, logo o dado mostra ausencia de vies em x<0.5 e presenca em x>=0.5 nessa resolucao, nao a localizacao exata; faixas 7 e 9 (0.8996, 0.5462) mostram que nao e degrau unico. Sugestao NAO vinculante: 'esperava-se, sem registro previo,' e 'entre as faixas 4 e 5 (resolucao 0.1)'; meca de novo antes de aplicar. Tambem registre em §6.2 que a relacao modulo-sinal condicional em x nao foi medida (RC-T-266 achado 3; ja ha ressalva parcial, torne-a explicita). NAO tocar tabelas/preregistro.txt, codigo/ nem congelamento.txt. Conformidade restante OK e conferida por mim: hashes LF preregistro 27bb1d66, roda-t266.sh 6f4a43ce, perm-t266.cpp 22f3a44e batem com congelamento.txt (tr -d CR | sha256sum). Achado 4 do parecer resolvido, nao e defeito: a versao c8529e63 do .cpp esta preservada em git, commit 6cd7794c (git show 6cd7794c:research/tarefas/T-266/outbox/codigo/perm-t266.cpp | tr -d CR | sha256sum = c8529e63...), e diff contra 55e9abe1 (22f3a44e) mostra so as linhas 148-149 viram uma, como a errata diz. Criterio de morte, R=1.660196 e conclusao nao sao questionados; nao consome tentativa cientifica.
