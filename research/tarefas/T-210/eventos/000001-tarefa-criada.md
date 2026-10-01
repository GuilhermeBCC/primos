---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-01T23:51:44.308Z
atualizado_em: 2026-10-01T23:51:44.308Z
id: 2d97ca17-1d8f-4cb3-ac4e-a7adf2fe1a0a
evento_id: 2d97ca17-1d8f-4cb3-ac4e-a7adf2fe1a0a
tarefa_id: T-210
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-10-01T23:51:44.308Z
hash_anterior: null
hash: 6b38e8ce49b15fab53ca22e796df017993f4a1c69faa90e7872da6ba6941c24d
titulo: reentrega de cadeia anterior a fotografia outbox_codigo_sha256 e barrada por CODIGO_SEM_INTERFACE (T-092, T-066): derivar a referencia do blob git do ultimo resultado_entregue, em tarefas.js vivo (OP-773, OP-798)
papel: zelador
classe: plataforma
prioridade: 0
criterio_de_morte: falha se, depois da instalacao, numa fixture com repositorio git em que o ultimo `resultado_entregue` nao gravou `outbox_codigo_sha256`, `transitionTask(..., "resultado_entregue")` ainda devolver CODIGO_SEM_INTERFACE sem que nenhum `.js` de outbox/codigo tenha mudado desde o commit que acrescentou esse evento; ou se a mesma guarda deixar de recusar um `.js` sem interface que nao estava nesse commit, ou que estava e teve os bytes alterados, ou qualquer `.js` sem interface em raiz que nao e repositorio git; ou se a referencia derivada sem escrever para as cadeias vivas nao contiver varredura.js=c5fd49babeb55d22b550f33544f7b2e3556551c893e76a7bc012d36bef262719 (T-066) ou os sha256 de fracao_por_escala.js (c74b8dc3...) e patch_divergencia_ap.js (146ea243...) iguais aos do disco (T-092); ou se algum dos testes OP-716, OP-571, OP-482 de research/testes/operacao.test.js, `npm test`, `node research/ferramentas/catraca-normativa.js` ou `npm run research:preflight` falhar onde passava antes; ou se o diff do vivo tocar arquivo fora de tarefas.js e operacao.test.js.
objetivo_sha256: 6055e5b619ce7e7da4961c21a02a3ab732c69553db37da02a720726249ebabbb
instrucoes_sha256: ee7d7576760ea6e7309b82d9c421eb4cd733eb8d3ab58017087d25c56905eaaf
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
