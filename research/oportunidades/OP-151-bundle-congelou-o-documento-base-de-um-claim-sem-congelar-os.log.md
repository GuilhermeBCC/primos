---
id: research.historico.oportunidades-op-151-bundle-congelou-o-documento-base-de-um-claim-sem-congelar-os
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-151-bundle-congelou-o-documento-base-de-um-claim-sem-congelar-os.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-151-bundle-congelou-o-documento-base-de-um-claim-sem-congelar-os.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-056 | criacao | achado em T-056: bundle congelou o documento base de um claim sem congelar os quatro arquivos que esse documento nomeia como produtores dos numeros | f423872493d9 |
| 2 | 2026-08-18 | arquiteto | manual | correcao | corpo do documento preenchido por agente-1 (oportunidade, criterio de morte e busca de duplicata) apos criacao pela ferramenta | dcf8dec0308b |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | cfe3ad37d9f9 |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | fila de tarefas no teto (22/12); oportunidade forte, mas nao ha vaga para abrir excecao agora | 8d5f3c3f8292 |
| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Instancia concreta ja resolvida por T-061 (seu manifesto ja cita OP-151 e conscientemente reune os 4 produtores no mesmo bundle). Confirmado hoje um problema mais profundo: apos a migracao de 2026-08-26, os 4 arquivos (m2_ec_fast.cpp, m2_ec_psiE.cpp, m2_ec_detrended.cpp, hecke_ap.js) tinham sumido de qualquer caminho live -- so sobreviviam congelados em bundles antigos, pois nunca foram declarados em propriedade.md. Restaurados para fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/ (sha256 verificado identico entre 9+ bundles historicos), voltando a ser resolviveis por montar-contexto.js. NAO implementada checagem automatica generica de fechamento de 'Arquivos Tecnicos' na ferramenta (884 linhas, zero cobertura de teste para essa area, alto raio de impacto); registrado como trabalho nao feito, nao fingido. | 0e1cdf19eadf |
| 6 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | 34224d99246b |
