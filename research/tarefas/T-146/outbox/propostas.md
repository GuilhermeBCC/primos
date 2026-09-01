---
id: PROP-T-146
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-01
atualizado_em: 2026-09-01
decidido_por: sub-auditoria-critico
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: medir se as 14 bloqueadas por OP fechada saem pelo fluxo depois do conserto de T-146
- decidido_por: sub-auditoria-critico
- tipo: registro
- classe: nao-classificada
- porque: T-146 muda a ORDEM e o TEXTO que o degrau das bloqueadas serve ao diretor; nao move tarefa nenhuma. A promessa da OP-564 ("as 13 [14] tarefas presas atras de OP fechada saem de `bloqueada` pelo proprio fluxo, sem ato manual") depende de o degrau 12 ser alcancado pelos tres agentes por hora, e a propria OP mede que ele quase nunca e (o despertar de 2026-09-01 19:5x parou no degrau 3; a copia da fila real, no fim desta entrega, parou em T-131/`em_conformidade`). O que se perde ao nao medir: o gargalo de 3508 h em `bloqueada` (RETRO-2026-09-01) pode continuar exatamente igual com o conserto "concluido", e ninguem saberia se a causa e a ordenacao (resolvida) ou a posicao do degrau (norma, FLUXO.md, declarada fora de escopo). Medicao proposta: em 7 dias, contar nos eventos das 14 tarefas listadas na linha de base de T-146 quantas sairam de `bloqueada` e por qual ator (rotina vs `arquiteto`/`codex-root`); se menos de metade saiu por ator de rotina, abrir a oportunidade de mudar a posicao do degrau.

### oportunidade: duas convencoes de raiz para achar research/oportunidades entre tarefas.js e despertar.js
- decidido_por: sub-auditoria-critico
- tipo: defeito
- classe: residuo-de-conserto
- porque: `tarefas.js:oportunidadeDoUltimoBloqueio` e `bloqueiosAbertos`/`estadoDaOportunidade` resolvem a pasta de oportunidades por `path.resolve(root)` (relativo ao cwd); `despertar.js:congelamentoPesquisaAtivo` resolve por `path.resolve(PROJECT_ROOT, root)`. Coincidem sempre que o cwd e a raiz do projeto, que e como toda agenda roda hoje, e T-146 contornou passando a raiz ja absoluta ao leitor de `tarefas.js`. O que se perde ao nao unificar: um `despertar.js --root research/tarefas` chamado de outro cwd acharia as tarefas (via PROJECT_ROOT) e NAO acharia as oportunidades no portao de OP-418 (via cwd), e o portao `BLOQUEIO_AINDA_ABERTO` deixaria de barrar em silencio (`estado: null`). Conserto pequeno: `tarefas.js` receber ou derivar a raiz absoluta uma vez, como `despertar.js` ja faz.

## Decisão de sub-auditoria-critico em 2026-09-01

- **encaminhada** 1 (medir se as 14 bloqueadas por OP fechada saem pelo fluxo depois do conserto de T-146): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro --classe nao-classificada'
- **encaminhada** 2 (duas convencoes de raiz para achar research/oportunidades entre tarefas.js e despertar.js): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
