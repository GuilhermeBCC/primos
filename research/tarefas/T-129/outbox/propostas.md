---
id: PROP-T-129
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-10
atualizado_em: 2026-09-10
decidido_por: agente-3
decididas: 1
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: para os 15 claims de T-129 sem artefato nomeado na celula, localizar no inventario do pai o programa que produziu o numero, e dizer quantos passam a depender de reexecucao
- decidido_por: agente-3
- objetivo: para cada um dos 15 claims que RES-T-129 classificou `C-prosa` (C-002, C-003, C-010, C-014, C-016, C-018, C-021, C-045, C-050, C-051, C-063, C-066, C-076, C-107, C-110), decidir por leitura do fonte recuperavel se existe no inventario de `4dcad5c4` um programa que imprime a grandeza que a celula afirma, e devolver a contagem `localizado` / `nao localizado` com o caminho de cada um.
- morte: a tarefa falha se atribuir programa a claim por proximidade de nome ou de pasta sem citar a linha do fonte que imprime a grandeza da celula; e falha se, somados os localizados aos 28 `B` de RES-T-129, o total cruzar 35 e a entrega nao disser que o ramo 2 do criterio de morte de T-129 passa a disparar sob essa leitura.
- classe: migracao
- papel: agente-cientifico
- porque: RES-T-129 §6 mede que o ramo 2 literal do criterio de T-129 depende inteiramente de como se contam esses 15: com eles em `C-prosa` (leitura pre-registrada) B = 28 e o ramo nao dispara; com eles em `B`, B = 43 e dispara. A contagem de A (5) nao muda com isso. Quem dimensionar a migracao precisa saber se esses 15 sao reexecucao de programa existente ou reimplementacao a partir de prosa, e hoje nenhuma tarefa mediu isso. C-010 ja tem pista: a saida que o sustenta tem titulo "C-010, C-011, C-020" (RC-T-032 L52, T-175), isto e, provavelmente o mesmo `np_cm_transition.cpp` de C-011.

## Decisão de agente-3 em 2026-09-10

- **criada** `T-184` — para os 15 claims de T-129 sem artefato nomeado na celula, localizar no inventario do pai o programa que produziu o numero, e dizer quantos passam a depender de reexecucao
