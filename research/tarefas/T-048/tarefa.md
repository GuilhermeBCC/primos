---
id: T-048
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-048
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: Rodar `labs.js encerrar` com o mesmo ator registrado como diretor do lab: se a transição for aceita, a tarefa derivada falhou.
criado_em: 2026-08-15T16:38:07.678Z
atualizado_em: 2026-08-25T18:09:51.994Z
---

# T-048 — labs.js encerrar nao exige segundo ator: quem dirige o lab aprova o proprio encerramento

## Objetivo

`diretor.md` diz "**proponha** encerrar o lab" (verbo de proposta), mas `labs.js encerrar` só exige `--desfecho` e aceita o mesmo ator que dirige o lab — a única transição destrutiva do sistema sem separação de atores, no fluxo onde quem propõe nunca confirma (`SEPARACAO_VIOLADA`, `QUORUM_INSUFICIENTE` em `PAPEIS.md` §9).

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-056-labs-js-encerrar-nao-exige-segundo-ator-quem-dirige-o-lab-ap.md (OP-056). Por que vale: Encerrar lab com desfecho `abandonada` descarta uma linha de pesquisa inteira, e hoje isso Custo estimado pela oportunidade: Pequeno na ferramenta: `labs.js encerrar` passa a exigir `--ator` distinto do diretor NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Rodar `labs.js encerrar` com o mesmo ator registrado como diretor do lab: se a transição for aceita, a tarefa derivada falhou. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
