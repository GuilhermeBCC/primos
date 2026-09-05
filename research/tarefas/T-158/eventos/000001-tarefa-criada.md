---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-05T22:24:54.511Z
atualizado_em: 2026-09-05T22:24:54.511Z
id: ab2f3f3b-6824-4cbf-986e-2b263dffed93
evento_id: ab2f3f3b-6824-4cbf-986e-2b263dffed93
tarefa_id: T-158
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-05T22:24:54.511Z
hash_anterior: null
hash: 45b16b422e2cf0393944b31c288c7152906fc3d48769a0b0c8bbc8b0b35f2341
titulo: nenhum portao executa o codigo que a outbox publica como regeneravel: CODIGO_SEM_INTERFACE confere forma…
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: Morre se for medido que a execucao ja e coberta por outro portao ou por rito obrigatorio — isto e, se existir hoje algum ponto do fluxo que rode o comando publicado e recuse `exit != 0`. Morre tambem se for medido que o custo de executar codigo de outbox dentro da transicao e proibitivo ou inseguro (por exemplo: entre os `outbox/codigo/*` ja congelados, uma fracao relevante nao roda de forma determinista, depende de rede, ou leva mais que o teto de tempo do portao) — nesse caso a resposta certa nao e o portao, e a medicao o mostra.  Acrescentados em 2026-09-05 pela decisão de sandbox (seção homônima, no fim), para a tarefa derivada herdar por campo e não só por prosa:  2. **Teto e determinismo, medidos antes de codificar.** Rodar os `39` `.js` elegíveis (item 3 da    decisão) sob o item 2 da decisão, duas vezes, `sha256` das saídas: se mais de `1` em `4`    estourar o teto ou divergir entre execuções, o teto ou o desenho voltam à decisão antes de    qualquer código no fluxo. 3. **O portão tem de reprovar o caso que motivou a OP.** Aplicado à entrega original de `T-141`    (`git show ccdf7533:research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js`, com um    `regenerar.json` escrito pelo testador a partir dos dois comandos que o `resultado.md` daquela    entrega publica), tem de falhar nas duas famílias: `exit=1` do programa e `.tsv` sem gerador.    Se passar, o portão não mede o que a OP mediu. 4. **O portão não escreve na árvore git.** Mesma listagem de `git status --porcelain    research/tarefas/<T>` antes e depois de uma execução sobre entrega válida (não "vazio": com o    autocommit do `Stop` global e agentes concorrentes, vazio é corrida, não propriedade).
objetivo_sha256: 31f46643157cfa863e00b794f0c7f4b650246893df9f3925a7358980df21759c
instrucoes_sha256: 8eff9b4d2ed87ebbaa3eb7a6cbc0bc8129372c6f25cab60cc4dbdf68a32f0ea7
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
