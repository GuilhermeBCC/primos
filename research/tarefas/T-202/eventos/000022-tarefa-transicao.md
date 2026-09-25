---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-25T12:43:45.459Z
atualizado_em: 2026-09-25T12:43:45.459Z
id: 0caa827d-391e-4bc8-ba29-fda40c8407d6
evento_id: 0caa827d-391e-4bc8-ba29-fda40c8407d6
tarefa_id: T-202
sequencia: 22
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-25T12:43:45.459Z
hash_anterior: 77c083b75bc39767fc6df221d1e9911e51aac5c169e2b288dc68bf91401dbace
hash: c774c9fa6e051b5634618317f4e961ed24379f93b071d26cb99608bd707a8367
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal de linguagem em outbox/resultado.md:12: o titulo afirma que a guarda aceita 'exatamente' a forma que nomearSubator cunha, mas a propria outbox/resultado.md:164 declara que nao ha bijecao. Reproduzido com T202_USE_COPY=1 node -r ./research/tarefas/T-202/outbox/codigo/usar-copia.js -e <sonda>: ehNomeDeSubator('Sub-agente-1-a')=true, enquanto nomearSubator(...,'agente-1') gera apenas 'sub-agente-1-a'. A frase do titulo excede a medicao; corrija a afirmacao na outbox preservando codigo, logs e historico. Sugestao nao vinculante: nomear somente que todo nome cunhado no dominio declarado passa e ator comum continua recusado.
ator: codex-ator-c
outbox_sha256: 993512d9f5f4e6c291b3c9b84b7c8cefe87f48fed00a31ba518a90e2b20324c5
outbox_markdown_sha256: propostas.md=8ed38a52be5b36f5794aaae672e59c1142dda61a88c34b0f2ed5d00b9e06c3bb;resultado.md=02acf1a398f4397ab10d9f4ae2c2f96b5f5fa4addefaa4507ad0021a59d3c016
outbox_codigo_sha256: contrato-nomes.js=1fdad01dcee49e3f0c866f083de7cbd12e7e253b27ac80511b1efc26408375a5;despertar.js=b0f3d3abedd65353cfcbc3d41f0ecedf2eef8e393ec191c76f3ee607e927053a;propriedade-dominio.js=641f504a6250f0cbfb3b6f61d79ed4951673871777e10cf70dda307c921d4a2f;usar-copia.js=b9f162c4dce406c6140f80b18bbc929db163df92f503867bf9ef6b0149c592b4
---

# Evento 000022 — tarefa.transicao

## Motivo

Defeito formal de linguagem em outbox/resultado.md:12: o titulo afirma que a guarda aceita 'exatamente' a forma que nomearSubator cunha, mas a propria outbox/resultado.md:164 declara que nao ha bijecao. Reproduzido com T202_USE_COPY=1 node -r ./research/tarefas/T-202/outbox/codigo/usar-copia.js -e <sonda>: ehNomeDeSubator('Sub-agente-1-a')=true, enquanto nomearSubator(...,'agente-1') gera apenas 'sub-agente-1-a'. A frase do titulo excede a medicao; corrija a afirmacao na outbox preservando codigo, logs e historico. Sugestao nao vinculante: nomear somente que todo nome cunhado no dominio declarado passa e ator comum continua recusado.
