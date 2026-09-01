---
id: research.historico.oportunidades-op-153-bundle-congela-o-fonte-de-um-produtor-sem-congelar-provenien
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-153-bundle-congela-o-fonte-de-um-produtor-sem-congelar-provenien.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-153-bundle-congela-o-fonte-de-um-produtor-sem-congelar-provenien.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | RC-T-056 | criacao | achado em RC-T-056: bundle congela o fonte de um produtor sem congelar proveniencia: o baseline de versionamento (2026-07-14) e posterior as corridas que produziram os numeros (C-012, 2026-05-16) e nenhum bundle diz de qual versao o numero saiu | f1c249ce3a84 |
| 2 | 2026-08-18 | arquiteto | manual | correcao | corpo do documento preenchido por agente-1 (oportunidade, criterio de morte e busca de duplicata) apos criacao pela ferramenta | 4e65692d18ee |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 8a8a8a388963 |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | fila de tarefas no teto (22/12); oportunidade forte, mas nao ha vaga para abrir excecao agora | b2e0b55a5ed2 |
| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Instrumentado research/ferramentas/montar-contexto.js: nova funcao gitProvenance() (execFileSync, nao execSync -- evita a classe de bug de OP-403 no Windows) grava ultimo_commit/data_ultimo_commit por arquivo resolvido em resolveSources(), e mountContext() publica as duas colunas na tabela 'Fontes incorporadas' de prova-contexto.md. Best-effort, nunca lanca (arquivo fora do git vira campo vazio). Testado: smoke test real com planContext+mountContext sobre task descartavel confirma populamento correto (ex.: REGISTRY.md -> e11181c3/2026-08-26); suite completa (node test/run.js) permanece 242 passando/0 falhando antes e depois. A comparacao automatica contra a data do documento base fica fora do escopo (exigiria a ferramenta adivinhar qual entidade e 'documento base', julgamento que continua humano) -- e nota explicita no codigo explicando essa fronteira. | e842a01eb8c7 |
| 6 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | e50f0fb9c9c0 |
