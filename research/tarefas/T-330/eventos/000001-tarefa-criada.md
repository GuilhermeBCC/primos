---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-12-10T20:03:51.868Z
atualizado_em: 2026-12-10T20:03:51.868Z
id: bbd19bc3-e2c4-4d0c-8136-193c0726ac43
evento_id: bbd19bc3-e2c4-4d0c-8136-193c0726ac43
tarefa_id: T-330
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-12-10T20:03:51.868Z
hash_anterior: null
hash: 3e560028c4b301e88b2dbb85d2a3bc2382fc557a094751e05d7ba62f1107e71a
titulo: Primeiro claim formalizado em Lean: a identidade exata de Parseval de C-109 (variancia de modulo fixo), com o campo verificacao_formal no dossie
papel: agente-cientifico
classe: plataforma
prioridade: 2
criterio_de_morte: A tarefa falha se ocorrer qualquer uma destas, medida por comando reproduzivel: (1) o enunciado Lean (#check @teorema, gravado em verificacao.json) nao nomeia os objetos do claim (ZMod q e suas unidades, DirichletCharacter, vonMangoldt do Mathlib, soma sobre n <= x): fica vazio ou e identidade sobre numeros soltos; (2) npm run lean:verificar nao fecha com ok:true e axiomas so propext, Classical.choice, Quot.sound, ou a fonte contem sorry/admit/axiom/native_decide; (3) o enunciado Lean acrescenta premissa, restringe dominio ou troca definicao em relacao ao dossie e a prova SEM declarar isso na tabela dossie-vs-Lean; (4) a entrega afirma ou sugere que a equivalencia com RH/GRH ou a unitariedade primorial foi formalizada; (5) o campo verificacao_formal proposto para o dossie nao e aceito pela conferencia de validar.js em copia, ou um .lean alterado depois de verificacao.json nao e recusado (teste feito em copia); (6) a prova usa lema de Mathlib inexistente na versao fixada (build falha) e a tarefa entrega assim mesmo. Falha informativa (lema que o Mathlib nao tem) e resultado legitimo: registre o lema que faltou, em ate tres rodadas.
objetivo_sha256: cae7c8b9ac2dfec5dc56226cec8ef5671ac33c89ca3bf834898487c624f3e34d
instrucoes_sha256: bb6858c6137b986b548c18d5475a29f734ba882c4c598a03088f4bbc3274f55e
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
