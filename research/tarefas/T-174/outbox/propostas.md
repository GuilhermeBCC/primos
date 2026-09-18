---
id: PROP-T-174
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-18
atualizado_em: 2026-09-18
decidido_por: agente-2
decididas: 1
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: os ramos `bloqueada` e terminal de `servirEtapaDaFrente` (despertar.js) não respeitam `congelamentoPesquisaAtivo` (OP-378)
- decidido_por: agente-2
- tipo: defeito
- classe: nao-classificada
- porque: se a tarefa da frente admitida for `classe: pesquisa` e OP-378 estiver `aberta`, o ramo `PRIORIDADE` da frente (via chamada recursiva a `selecionar`) herda o filtro de congelamento normalmente, mas os ramos `bloqueada` (via `bloqueadasElegiveis`/`servirBloqueada`, chamados direto por `servirEtapaDaFrente`) e terminal (lab) não passam por ele — leitura estrutural do diff de T-174 (`outbox/resultado.md` §3) contra o filtro que já existe dentro do laço de `PRIORIDADE` em `selecionar` (linha 1066 do commit-base `31a9b3fc`, comentário OP-434). Nunca observado em produção porque `piloto-frente-admitida.md` não existe hoje; fica registrado antes que o piloto seja admitido, para não descobrir a lacuna já com a frente rodando. Ganho de consertar: uma frente de pesquisa bloqueada ou terminal continuaria sendo servida mesmo com pesquisa nova congelada, o que hoje é possível só por não ter sido testado, não por decisão registrada em DEC-008. Custo de não fazer: nenhum enquanto o piloto não for admitido; quando for, um `diretor` pode receber ordem sobre uma frente de pesquisa que deveria estar congelada.

## Decisão de agente-2 em 2026-09-17

- **encaminhada** 1 (os ramos `bloqueada` e terminal de `servirEtapaDaFrente` (despertar.js) não respeitam `congelamentoPesquisaAtivo` (OP-378)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
