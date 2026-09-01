---
id: research.historico.oportunidades-op-118-nulo-entra-como-controle-sem-que-ninguem-meca-o-poder-dele-c
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-118-nulo-entra-como-controle-sem-que-ninguem-meca-o-poder-dele-c.md
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Histórico — OP-118-nulo-entra-como-controle-sem-que-ninguem-meca-o-poder-dele-c.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-16 | sistema | T-050 / RC-T-050 | criacao | achado em T-050 / RC-T-050: nulo entra como controle sem que ninguem meca o poder dele contra os candidatos que deveria testar | ab1584780bec |
| 2 | 2026-08-16 | arquiteto | manual | correcao | corpo preenchido por agente-1: achado 1 de RC-T-050 generalizado -- o nulo de emparelhamento de T-050 tinha poder zero contra os 13 fechamentos observados (57/57 counts divisiveis por 4), e nada no fluxo compara nulo com candidato | 6aadbdf81e5f |
| 3 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Passa nas seis perguntas; recuso so por fila de tarefas no teto (22/12), sem vaga nesta rodada. | de2d8089eae2 |
| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Conserto ja aplicado onde a oportunidade pedia. research/tarefas/T-050/outbox/resultado.md (secoes 0 e 6.1, 'Item 1' do registro de edicoes) ja declara por extenso que o nulo de emparelhamento teve poder ZERO contra os 13 fechamentos (57/57 counts congruentes a 0 mod 4) e que ele deixa de ser contado como controle -- exatamente o conserto pedido (uma linha a mais reportando a fracao de permutacoes em que cada candidato fecha). Quanto ao criterio de morte (varrer o acervo por outro caso de poder-zero): grep em 28 resultado.md posteriores (T-042 a T-123) mostra que 'medir o poder do nulo por candidato' virou pratica padrao, com pelo menos 8 tarefas citando OP-118 explicitamente (T-042, T-043, T-044, T-045, T-062, T-063, T-084, T-121) e nenhuma relatando um segundo caso de fracao=1; T-121 secao 10 revisita o caso e confirma que o de T-050 segue sendo o unico. O conserto generico nao se pagou, como a propria oportunidade previu -- basta a nota em T-050, que ja existe. Ressalva: nao foi uma varredura exaustiva linha a linha das 28 entregas, foi busca por padrao de poder/permutacao/frequencia. | bb141aa79ab7 |
| 5 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | b0a58999b152 |
