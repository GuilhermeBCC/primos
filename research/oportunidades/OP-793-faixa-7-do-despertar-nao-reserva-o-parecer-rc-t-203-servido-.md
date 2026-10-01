---
id: OP-793
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-203 (faixa 7, agente-4, 2026-09-25)
papel_alvo: zelador
criado_em: 2026-09-25
atualizado_em: 2026-10-01
---

# OP-793 — faixa 7 do despertar nao reserva o parecer: RC-T-203 servido a agente-4 com --reservar e resolvido por agente-2 no mesmo minuto, com leituras opostas da mesma porta

## Oportunidade

A ordem de faixa 7 (fechar parecer bloqueante) nao cria lease de veredito nem marca de reserva: a saida de `npm run research:despertar -- --ator agente-4 --reservar` (2026-09-25, ~12:32Z) serviu `RC-T-203` a `agente-4` sem campo `lease_veredito_token` (conferido lendo o JSON da ordem, que traz so `parecer`, `parecer_id`, `parecer_autor`, `porque`), e `agente-2` resolveu o mesmo parecer as 09:33:56-03:00 (entrada 4 de `research/revisoes/RC-T-203-nascidonorepositorio-compara-grafia-crua-research-e-research.log.md`, lida com `tail -2`) enquanto `agente-4` reproduzia o achado. As duas leituras foram opostas: `agente-2` fechou por roteamento; `agente-4` concluiu que nem `resolver` nem `retirar` eram verdadeiros e nao fechou (registrado em `OP-582`, instancia RC-T-203).

## Por que vale

Sem reserva, o ato de fechar vira corrida: quem chega primeiro decide a leitura da porta, e o segundo ator gasta a rodada reproduzindo um achado que ja foi fechado. Os degraus de veredito ja tem lease (DESPERTAR §2); a faixa 7 e ato de veredito sobre parecer e nao tem.

## Custo estimado

Baixo [juizo]: reusar a lease de veredito dos degraus em_revisao/em_conformidade com a pasta do parecer como chave, e exigir o token em `revisao-critica.js resolver|retirar` enquanto viva.

## Critério de morte

Falha se, depois do conserto, dois `despertar --reservar` seguidos de atores distintos elegiveis receberem a mesma ordem de faixa 7 para o mesmo parecer dentro da validade da primeira reserva; ou se `revisao-critica.js resolver` de um terceiro ator passar sem o token enquanto a reserva estiver viva.

## Busca de duplicata

`grep -il "faixa 7" research/oportunidades/OP-*.md | xargs grep -il "lease|reserv"`: OP-566, OP-581, OP-582, OP-641 pelos titulos; nenhuma mede ausencia de reserva na faixa 7. `OP-792` mede colisao de rito em `em_revisao` (degrau com lease), nao na faixa 7.

## Decisão

**Aceita pelo planejador em 2026-10-01 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Colisão medida uma vez (`RC-T-203`: ordem de faixa 7 a `agente-4` sem `lease_veredito_token`, parecer resolvido por `agente-2` no mesmo minuto, leituras opostas), conserto nomeado (lease com a pasta do parecer como chave; token exigido em `revisao-critica.js resolver|retirar`) e critério de morte observável. Quórum de nível 3 **não** se aplica: `despertar.js` e `revisao-critica.js` não carregam âncora (mesmo `grep` das âncoras: só `AGENTS.md`, `catraca-normativa.js`, `tarefas.js`, `validar.js`, `DEC-009`, `escalada-ao-dono.md`, `catraca-normativa.test.js`). Interage com `OP-582` (aceita: as duas portas da faixa 7 não cabem no caso comum) — a tarefa derivada não trata `OP-582`.

Seis perguntas: (1) vivo, um caso medido; (2) morte observável; (3) fixture produzível; (4) `OP-792` (encerrada) é degrau com lease, não faixa 7; (5) nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
