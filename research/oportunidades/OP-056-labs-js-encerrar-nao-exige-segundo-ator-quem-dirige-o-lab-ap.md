---
id: OP-056
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: revisao do sistema de papeis, 2026-08-14
papel_alvo: curador
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-056 — labs.js encerrar nao exige segundo ator: quem dirige o lab aprova o proprio encerramento

## Oportunidade

`diretor.md` diz "**proponha** encerrar o lab" (verbo de proposta), mas `labs.js encerrar`
só exige `--desfecho` e aceita o mesmo ator que dirige o lab — a única transição destrutiva
do sistema sem separação de atores, no fluxo onde quem propõe nunca confirma
(`SEPARACAO_VIOLADA`, `QUORUM_INSUFICIENTE` em `PAPEIS.md` §9).

## Por que vale

Encerrar lab com desfecho `abandonada` descarta uma linha de pesquisa inteira, e hoje isso
passa sem segundo olhar — auto-aprovação exatamente onde o custo do erro é uma frente
científica. E o confirmador natural existe e está ocioso: o `curador` tem **zero eventos**
em todo o repositório (a revisão de T-024 registrou "intenção de curadoria que nenhum
papel executa"), e o portfólio de labs já é o eixo dele. Confirmar encerramento seria o
primeiro ato real do papel — ou a evidência de que ele deve ser removido da norma.

## Custo estimado

Pequeno na ferramenta: `labs.js encerrar` passa a exigir `--ator` distinto do diretor
registrado do lab. A atribuição do ato ao `curador` é mudança de norma (`curador.md`), que
é decisão do dono — a tarefa derivada implementa a guarda e propõe o texto.

## Critério de morte

Rodar `labs.js encerrar` com o mesmo ator registrado como diretor do lab: se a transição
for aceita, a tarefa derivada falhou.

## Busca de duplicata

Buscado "encerrar", "curador", "labs.js" em `research/oportunidades/`: OP-017 (rota de
escrita da preparar-linhagem), OP-035/OP-037 (portas do despertar em tarefa) tratam de
outras transições. Nenhuma OP viva sobre encerramento de lab ou sobre o papel `curador`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
