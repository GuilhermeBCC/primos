---
id: T-302
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-302
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: Morre se a unica forma de passar com um claim nativo for afrouxar a exigencia de que todo claim legado do REGISTRY esteja no grafo, ou aceitar claim extra nao nativo; ou se a falha vier de defeito em projetar.js ou brain.js que o teste esta certo em pegar (registrar e parar).
criado_em: 2026-11-27T00:20:42.774Z
atualizado_em: 2026-11-27T00:50:32.902Z
---

# T-302 — Consertar test/brain-file-backend.test.js para distinguir claim nativo (so_research) do REGISTRY legado (OP-1011)

## Objetivo

O teste 'grafo e projetado do REGISTRY sem banco ou arquivo estatico' (test/brain-file-backend.test.js, por volta da linha 63) exige body.claims.length == registry.claims.length e stats derivadas do REGISTRY; com um claim nativo (claim-nativo.md, aparece em graph.json como so_research) ele falha 81 != 80, como medido pelo integrador-t301 em 2026-11-26. Medir por comando como projetar.js e brain.js marcam o claim nativo no grafo (campo/origem so_research) e quais asserts do teste (contagem de claims, retractions, claims_confirmed, outros) mudam com um nativo; entregar o menor diff do TESTE que (a) continue exigindo que todo claim legado do REGISTRY esteja no grafo, um a um; (b) exija que todo claim extra no grafo seja nativo (origem so_research e pasta em research/evidencias/brain sem legado_id); (c) nao afrouxe nada mais. Testar em copia temporaria fora do repositorio com e sem um dossie nativo ficticio (por exemplo a copia do C-113 desfeito em C:/Users/guilh/AppData/Local/Temp/claude/0a824a9529cd4241/872ed86d-6b7d-4e5c-88e1-210d20e5c593/scratchpad/int301/C-113-desfeito, se existir; senao, um dossie minimo que passe a guarda d), mostrando: sem nativo passa; com nativo valido passa; com claim extra NAO nativo falha; com claim legado faltando falha. Varrer test/ e research/testes/ por outros asserts que contem claims contra o REGISTRY e incluir no mesmo conserto.

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-26: 'Sim, consertar e recriar'. Origem: OP-1011 (aberta por integrador-t301). Nao mudar projetar.js, brain.js, validar.js nem guardas-superficie.js salvo se a medicao mostrar que o defeito e deles; nesse caso entregar o diff e o porque. O diff fica na outbox; quem aplica e o revisor-integrador. Nao criar C-113 nesta tarefa: o integrador o recria pelo rito claim-nativo.md depois de aceitar e instalar, como ato separado. Nunca grep com -i e -F juntos; sem git commit; escrever com Write/Edit, nunca heredoc ou node -e com barras; nao matar processo node alheio; contas longas em background.
