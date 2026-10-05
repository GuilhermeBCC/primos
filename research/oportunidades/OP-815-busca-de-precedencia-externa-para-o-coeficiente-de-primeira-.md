---
id: OP-815
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: recusada
origem: T-082 (proposta 4 do executor agente-3, confirmada por agente-4 em propor.js confirmar)
criado_em: 2026-10-02
atualizado_em: 2026-10-04
---

# OP-815 — busca de precedencia externa para o coeficiente de primeira ordem gamma(alpha) do excesso de omega(C(nk,mk)) (T-082 secoes 2.5 e 8) antes de qualquer uso como resultado: o corpo de arXiv:0709.4676 nao foi lido em T-082 (fora do bundle), e o portao de precedencia da montagem so cobriu tres arquivos internos

## Oportunidade

A forma fechada `gamma(alpha) = 1 - gamma_E + H2(alpha)/(2 H(alpha))` de `T-082` secoes 2.5 e 8 e algebra da entrega; nao houve busca de precedencia externa. Hipotese falseavel: o corpo de arXiv:0709.4676 [NAO LIDO em T-082; ha so extrato parcial em `research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md`] ou outra fonte publicada ja contem o termo de segunda ordem de `omega(C(nk,mk))`.

## Por que vale

Sem leitura de corpo nao se sabe se a formula e conhecida. O que se perde ao nao fazer e a formula circular como nova, ou como conhecida, sem conferencia. O revisor conferiu a forma fechada contra integracao numerica propria em cinco pares (`rival.js`, bloco D), o que mede a algebra e nao a precedencia.

## Custo estimado

Uma tarefa de leitura de fonte externa com marcador de profundidade (`AGENTS.md` secao 2.11); o PDF tem 15 paginas declaradas no extrato de `T-079`.

## Critério de morte

Morre se a leitura de corpo de arXiv:0709.4676 e de pelo menos uma busca bibliografica declarada encontrar a formula (precedencia estabelecida, a formula nao e do projeto) — isso e resultado, e encerra a pergunta; morre tambem se `gamma(alpha)` deixar de ser usada em qualquer documento vivo.

## Busca de duplicata

A proposta veio de `research/tarefas/T-082/outbox/propostas.md`, bloco 4; `ls research/oportunidades | grep -i "gamma"` nesta rodada nao devolveu oportunidade com este objeto.

## Decisão

**Recusada pelo planejador em 2026-10-04 por `planejador-g1`.** Duas respostas negativas. (2) O 'criterio de morte' declarado e um dos dois desfechos legitimos de uma busca de precedencia (achar a formula), nao uma medicao que faz a tarefa falhar; o segundo ramo (gamma(alpha) deixar de ser usada) nao e medicao. Sem gatilho de falha a busca e opiniao com cronograma (planejador.md secao 2, pergunta 2, e OP-226 sobre sinal invertido). (3) O corpo de arXiv:0709.4676 nao esta no repositorio (so o extrato parcial research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md), e nada hoje usa gamma(alpha) como resultado: nenhum claim a promove (DEC-011 retem publicacao). Nao se perde nada: AGENTS.md secao 2.11 ja obriga quem afirmar novidade ou ausencia de precedente a ler o corpo. Reabra quando um claim ou tarefa propuser usar gamma(alpha) como resultado, com o criterio de morte escrito como falha da leitura (ex.: corpo nao extraivel -> vao de literatura registrado, e o uso fica suspenso).

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
