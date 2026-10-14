---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-14T01:58:51.870Z
atualizado_em: 2026-10-14T01:58:51.870Z
id: 52259967-9097-4348-9ea7-1e814d1d518e
evento_id: 52259967-9097-4348-9ea7-1e814d1d518e
tarefa_id: T-249
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-14T01:58:51.870Z
hash_anterior: 404f3bbeb93ac7500a2b2dd7c3d32ae947795c623c706a1cddf2b96d2856ec58
hash: f22674e9d297471ce3481b02e3baba3f4812db3a8d526ac23d5f90226be9fcb6
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal em research/tarefas/T-249/outbox/resultado.md secao 3, paragrafo 'Leitura:' (linha 61 do arquivo vivo; confira a coordenada na copia da outbox): (a) numero errado por 10x: diz 'a diferenca guarda vs v2 e 1,4e-6 a 10^7 e 1,6e-6 a 10^8, ~0,001-0,004 sd do nulo'. Recalculo (node -e): mu(guarda)-mu(v2) a 10^7 = -0,00072766-(-0,00074189) = 1,423e-5, que e 1,423e-5/1,0032e-3 = 0,014 sd do nulo; a 10^8 = 0,00013291-0,00013127 = 1,64e-6, que e 1,64e-6/3,6541e-4 = 0,0045 sd. Corrigir para 1,4e-5 (10^7) e 1,6e-6 (10^8), 0,014 e 0,0045 sd; mesmo erro em 'v2 - guarda ~1,6e-6' so vale a 10^8 e a frase seguinte deve declarar a escala. AGENTS.md 2.4. (b) a frase de mecanismo '(o residuo ... e o mesmo tamanho do componente corn: com a guarda ativa, cornacchia_v2 so muda a_p onde a guarda ja descartava o candidato certo)' nao tem comando: rotule como leitura/hipotese de mecanismo ou cite o comando que a mede. AGENTS.md 2.10. (c) escopo (RC-T-249 achado 3, ressalva): declarar que a conclusao vale a 10^7 e 10^8 e nao a 10^9, e que 'dentro do nulo' mede guarda~v2 contra um nulo condicionado em v2, nao independente da correcao. Sugestao nao vinculante: o executor mede de novo antes de aplicar. Nao mexer em tabelas, stats nem pre-registro. Origem OP-925 permanece em_tarefa.
ator: integrador-T249-s1
outbox_sha256: 4e5231aaa7cbc59f1f0a4c68fd8faf2d970222d43ea0284b6a19c62ea8b8d165
outbox_markdown_sha256: resultado.md=cfbaf5cb9f4f99d97397058f15530713ad2e1bd5e1e9ddf65bc85d4dcc142015
outbox_codigo_sha256: gera-copias.js=9cade4a7ddda08a69900838ef2cd68d401795f1b513916176a11a5cde8362961;stats.js=49e63bf7a1845c37b3c113ae074bb39191b4a10116f79c7d6d96af8d7a45d237
---

# Evento 000010 — tarefa.transicao

## Motivo

Defeito formal em research/tarefas/T-249/outbox/resultado.md secao 3, paragrafo 'Leitura:' (linha 61 do arquivo vivo; confira a coordenada na copia da outbox): (a) numero errado por 10x: diz 'a diferenca guarda vs v2 e 1,4e-6 a 10^7 e 1,6e-6 a 10^8, ~0,001-0,004 sd do nulo'. Recalculo (node -e): mu(guarda)-mu(v2) a 10^7 = -0,00072766-(-0,00074189) = 1,423e-5, que e 1,423e-5/1,0032e-3 = 0,014 sd do nulo; a 10^8 = 0,00013291-0,00013127 = 1,64e-6, que e 1,64e-6/3,6541e-4 = 0,0045 sd. Corrigir para 1,4e-5 (10^7) e 1,6e-6 (10^8), 0,014 e 0,0045 sd; mesmo erro em 'v2 - guarda ~1,6e-6' so vale a 10^8 e a frase seguinte deve declarar a escala. AGENTS.md 2.4. (b) a frase de mecanismo '(o residuo ... e o mesmo tamanho do componente corn: com a guarda ativa, cornacchia_v2 so muda a_p onde a guarda ja descartava o candidato certo)' nao tem comando: rotule como leitura/hipotese de mecanismo ou cite o comando que a mede. AGENTS.md 2.10. (c) escopo (RC-T-249 achado 3, ressalva): declarar que a conclusao vale a 10^7 e 10^8 e nao a 10^9, e que 'dentro do nulo' mede guarda~v2 contra um nulo condicionado em v2, nao independente da correcao. Sugestao nao vinculante: o executor mede de novo antes de aplicar. Nao mexer em tabelas, stats nem pre-registro. Origem OP-925 permanece em_tarefa.
