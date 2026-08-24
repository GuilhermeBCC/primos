---
id: T-103
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-103
estado_operacional: contexto_pendente
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: se criar aceitar ator vazio ou a sentinela true produzida por --ator sem valor, se um ator valido nao sobreviver ao round-trip exato, ou se o conserto tocar parecer preexistente ou exigir migracao retroativa, a tarefa falha e nao propoe patch
criado_em: 2026-08-24T19:35:42.194Z
atualizado_em: 2026-08-24T20:54:46.660Z
---

# T-103 — exigir e registrar ator ao criar parecer critico

## Objetivo

fazer revisao-critica.js recusar criacao com ator ausente, vazio ou igual a sentinela true e persistir exatamente um ator valido no front matter do parecer

## Instrucoes

Origem OP-108, reescopada por OP-357, e ordem do dono de resolver os consertos mais faceis. Produzir em outbox resultado.md, proposta-patch.md e teste-regressao.md. O patch minimo deve exigir --ator na rota criar; rejeitar ator ausente, vazio e a sentinela booleana true (inclusive a forma "true" produzida pelo parser para --ator nu); gravar ator valido no front matter; documentar a flag no uso; e acrescentar regressao CLI que confirma que --ator nu termina sem criar parecer. Preservar o round-trip exato de um ator valido. Nao retroagir nem tocar pareceres antigos, nao editar legacy/, nao alterar schema, severidade ou semantica dos pareceres.
