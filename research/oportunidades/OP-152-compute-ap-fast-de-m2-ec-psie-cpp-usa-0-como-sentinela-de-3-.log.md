---
id: research.historico.oportunidades-op-152-compute-ap-fast-de-m2-ec-psie-cpp-usa-0-como-sentinela-de-3-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-152-compute-ap-fast-de-m2-ec-psie-cpp-usa-0-como-sentinela-de-3-.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-152-compute-ap-fast-de-m2-ec-psie-cpp-usa-0-como-sentinela-de-3-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | RC-T-056 | criacao | achado em RC-T-056: compute_ap_fast de m2_ec_psiE.cpp usa 0 como sentinela de 3 caminhos de falha num codominio onde a_p=0 e o valor legitimo dos primos inertes, e nenhum contador de falha aparece na saida | 6b96fae3b90c |
| 2 | 2026-08-18 | arquiteto | manual | correcao | corpo do documento preenchido por agente-1 (oportunidade, criterio de morte e busca de duplicata) apos criacao pela ferramenta | fda49a21cdd3 |
| 3 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | fila de tarefas no teto (22/12); oportunidade forte, mas nao ha vaga para abrir excecao agora | aefbbb4bd33a |
| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Restaurado fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp (arquivo so existia congelado em bundles antigos; copia verificada por sha256 identico a T-045/T-056/T-061/T-084/etc) e aplicado o conserto: contador g_ap_fail_count incrementado nos 3 return-0 de falha (nao no do primo inerte), impresso como linha SENTINELA na saida. Compilado e rodado: em 1e6/1e7/1e8 a falha NAO e zero -- 8,4% dos primos em todas as tres escalas (6589/78496, 56108/664577, 486644/5761453), contradizendo a suposicao do texto original de que provavelmente nao disparava a 1e8. Resultado negativo medido, registrado no proprio codigo e aqui. | 223e11953a89 |
| 5 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | 5822b9e45c86 |
