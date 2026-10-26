---
id: T-270
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-270
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 5
criterio_de_morte: morre se, lido o corpo da 378 (ao menos enunciado principal e secao de consequencias), nenhuma afirmacao do projeto sob os objetivos depender de dureza exponencial de SAT/ETH, e as seis familias usadas nao tiverem mudado — nesse caso o resultado e so o registro congelado
criado_em: 2026-10-26T21:54:06.759Z
atualizado_em: 2026-10-26T22:34:40.299Z
---

# T-270 — Atualizar o registro do openai/math para o commit 7ef5c0cc (2026-10-26): congelar fontes novas e mapear 378 (ETH falsa) e 032 (Lean) contra os objetivos

## Objetivo

congelar em fontes-t270/ (com sha256 e commit 7ef5c0cc5ca4) o CONTENTS.md, README.md, history.md e lean/formalization.yaml atuais do openai/math e o corpo das familias novas ou alteradas que tocam objetivos (378 ETH falsa; 032 Hodge CM com Lean; 079 so registro), conferir que as familias 003/007/011/012/021/026 usadas pelo projeto nao mudaram desde fd4aeeb2, e dizer, por objetivo de research/objetivos/OBJETIVOS.md, se alguma afirmacao do projeto (em especial a 'muralha NP' de PSQ-complexidade-np-bacias-crt-resumo, C-020 Frente C, CES-resultados-np-cm-transition) depende de dureza exponencial de SAT e fica superada, contradita ou sem precedencia

## Instrucoes

Origem: pedido do dono em 2026-10-26 ('Atualizar as informacoes do repositorio da OpenIA'); precedente T-225 (fontes-t225/, como-regenerar.md) e OP-876. Medido pelo arquiteto antes de criar (a reconferir): commits novos 1581d4cb (2026-10-12, so workflow) e 7ef5c0cc (2026-10-26); git diff fd4aeeb2..7ef5c0cc: CONTENTS.md com familias 032 (Lean adicionado), 079 (reescrita: local smoothing em toda dimensao, Kakeya), 378 nova (ETH falsa, #k-SAT em (n+m)^{O_k(1)} 2^{n/(log n)^{1/2+o(1)}}, com Lean), 721 manuscritos/373 familias; 0 linhas das familias 003/007/011/012/021/026 no diff do CONTENTS (controle: 079 = 2); sha256 do CONTENTS antigo = cc7c0b8a (igual ao fonte_sha256 de fontes-t225). Regras de fonte externa: AGENTS.md 2.11 (marcador de profundidade de leitura; ausencia so com corpo lido); baixar em diretorio vazio, nao executar nada baixado; licenca: mesma ressalva de OP-897 (nao redistribuir texto completo; so excertos curtos e metadados). Nao editar PSQ/artigos/objetivos: mapeamento vai no resultado; nota sobreposta, se houver, so pelo integrador via sobrepor-nota.js.
