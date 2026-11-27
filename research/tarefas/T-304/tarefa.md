---
id: T-304
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-304
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: Morre se alguma das mudancas so passar acusando o C-113 ou algum dos 76 dossies legados, ou se exigir tocar validar.js; nesse caso entregar as outras e registrar a que caiu.
criado_em: 2026-11-27T16:19:39.632Z
atualizado_em: 2026-11-27T16:52:24.628Z
---

# T-304 — Endurecer o rito de claim nativo: guarda cruza atores, teste usa parser, projecoes mostram o nativo, schema dos campos (OP-1008, Z-106, OP-1005/Z-105, OP-1006)

## Objetivo

Fechar, numa entrega, os defeitos do rito de claim nativo achados depois da criacao do C-113 (primeiro nativo, research/evidencias/brain/C-113): (1) OP-1008: a guarda (d) de research/ferramentas/guardas-superficie.js passa a exigir que o ator: do parecer em parecer_merito seja igual a ator_critico, e que o ator do evento conformidade_evento seja distinto de ator_executor e ator_critico; com testes em research/testes/claims-nativos.test.js e sem acusar o C-113 nem os 76 legados; (2) Z-106: test/brain-file-backend.test.js troca a regex de front matter por parseMarkdownFile de research/ferramentas/metadata.js, com teste do ataque A1 de RC-T-302 (legado_id com recuo); (3) OP-1005/Z-105: projetar.js nao imprime null para claim so_research em renderIndex/renderHtml (mostrar enunciado ou rotulo do dossie); (4) OP-1006: os campos de proveniencia do nativo (origem_claim, tarefa_origem, parecer_merito, conformidade_evento, ator_executor, ator_critico, ator_criacao, rascunho_sha256) entram em research/schemas/evidencia.schema.md (condicional a origem_claim: nativa); (5) projetar-espinha.js passa a listar o nativo para planejador e diretor, se a medicao mostrar que e seguro, ou registra por que nao. Medir antes de mudar; cada mudanca com teste; ensaio em copia fora do repositorio com o C-113 real e com fixtures de ataque.

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-27: 'Vamos atacar o que sobrou em aberto'. Antecedentes: T-300 (rito), T-302 (teste), RC-T-300-r2, RC-T-302. Nao tocar validar.js (nivel 3, OP-1004 fica fora), AGENTS, README, MANIFESTO, OBJETIVOS. O protocolo research/governanca/protocolos/claim-nativo.md pode receber acrescimo coerente com as mudancas (so acrescenta). Diffs ficam na outbox; quem aplica e o revisor-integrador, no mesmo ato. Declarar a outbox completa na montagem (OP-1010). Nao mudar o C-113. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; nao matar node alheio; contas longas em background.
