---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-31T22:32:24.400Z
atualizado_em: 2026-10-31T22:32:24.400Z
id: f8edcb86-035c-4588-9b5e-3e66cacaea85
evento_id: f8edcb86-035c-4588-9b5e-3e66cacaea85
tarefa_id: T-282
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-10-31T22:32:24.400Z
hash_anterior: null
hash: b5478e4719a3becfff2009492594a0df3ef9df8d534face70b9dbb72e7d677c8
titulo: Refutacao de ETH publicada pela Anthropic (formal-math, eth/) contra a Nota 2 do Objetivo 7
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: Morre se o paper (corpo lido, nao abstract) nao enunciar implicacao para Clique e se `MainTheorem` nao cobrir k-CNF com k>3 no Lean; nesse caso nada muda na Nota 2.  REFORMULADO pelo planejador em 2026-10-31 (texto original acima, verbatim). Razao, pela pergunta 1 do papel: o original e uma conjuncao (sem implicacao para Clique E sem cobertura de k>3), e a propria oportunidade registra [LIDO - README completo, por curl em 2026-10-29, relato do arquiteto em "Oportunidade"] que o README declara `MainTheorem` como algoritmo de contagem para k-CNF; se isso for verdade o segundo termo e falso e a conjuncao nunca dispara, isto e, a tarefa nasceria sem morte possivel no dominio declarado. PRE-REGISTRO: a tarefa FALHA (resultado valido: "nada muda na Nota 2") se o corpo do paper, lido nas secoes que enunciam consequencias para problemas de grafo e no Apendice E, NAO enunciar a implicacao para Clique (ou para Independent Set, Vertex Cover ou Dominating Set com a reducao explicita para Clique) como teorema, corolario ou proposicao numerada, com a reducao e o expoente declarados. Cobertura de k>3 no Lean e medida descritiva do resultado, nao gatilho. Se o corpo do `paper.pdf` nao puder ser lido (PDF nao extraivel, download falho, copia que nao confere com o sha256 do sidecar), a tarefa NAO conta isso como morte nem conclui nada sobre ausencia: entrega o que leu, declara a profundidade por afirmacao (`[LIDO - ...]`, AGENTS.md 2.11) e registra o vao de literatura pelo protocolo de oportunidades. Reforco: afirmacao de ausencia ("o paper nao trata Clique") so vale com o corpo lido e com motor, denominador e controle positivo (AGENTS.md 2.10); abstract nao sustenta nenhuma.
objetivo_sha256: a0230fcb489a8504b426d002c44bf838beadd852a96a5e51e73b57268bc9fcf2
instrucoes_sha256: 3df90274d8124cb239f77df05291b069b32d95e0086033822b673a1352602916
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
