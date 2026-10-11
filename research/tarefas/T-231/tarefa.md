---
id: T-231
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-231
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: a tarefa falha se, depois dela, a contagem de arquivos sob fontes-t225/ ou no destino escolhido sem front matter/sidecar/research-meta, e de .md sem .log.md, for maior que zero, ou se um arquivo sem cabecalho plantado de controle sob o destino nao fizer npm run research:preflight falhar (fonte: script de contagem da outbox)
criado_em: 2026-10-09T22:49:47.352Z
atualizado_em: 2026-10-11T17:29:39.580Z
---

# T-231 — OP-881: dar cabecalho, historico e lugar conforme as fontes externas de fontes-t225/

## Objetivo

levar os 50 arquivos de fontes-t225/ a conformidade com AGENTS.md 2.6 e 2.8 (front matter ou sidecar .meta.md ou research-meta, e .log.md para cada .md), no lugar que research/governanca/FONTES-E-ESCRITA.md e o precedente research/evidencias/externas/PREC-C093-* indicarem, sem quebrar a regenerabilidade da pergunta 10 de RC-T-225 nem os caminhos citados pelo bundle congelado de T-225

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-09 ('pode seguir' sobre a lista de pendencias da T-225); urgente. Autoriza excecao a DEC-012 para esta tarefa de plataforma. Origem: OP-881 (ler inteira). Nao apagar texto integral sem antes ter copia conforme com o mesmo sha256. Se a correcao exigir mudar validar.js para varrer a nova raiz, isso e parte desta tarefa e o codigo vai na outbox para o integrador aplicar. NAO escrever em fontes-legadas/.
