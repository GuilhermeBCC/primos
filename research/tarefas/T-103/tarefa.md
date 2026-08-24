---
id: T-103
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-103
estado_operacional: montando_contexto
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: se varrerPareceres nao consumir meta.ator hoje, ou se o conserto exigir migrar pareceres antigos ou mudar o schema alem de exigir e gravar ator, a tarefa falha e nao propoe patch
criado_em: 2026-08-24T19:35:42.194Z
atualizado_em: 2026-08-24T19:36:40.559Z
---

# T-103 — exigir e registrar ator ao criar parecer critico

## Objetivo

fazer revisao-critica.js recusar criacao sem ator e persistir o ator informado no front matter do parecer

## Instrucoes

Origem OP-108 e ordem do dono de resolver os consertos mais faceis. Produzir em outbox resultado.md, proposta-patch.md e teste-regressao.md. O patch minimo deve exigir --ator na rota criar, gravar ator no front matter, documentar a flag no uso e acrescentar regressao que recusa ausencia e confirma round-trip do ator. Nao retroagir pareceres antigos, nao editar legacy/, nao alterar severidade ou semantica dos pareceres.
