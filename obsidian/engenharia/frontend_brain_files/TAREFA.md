# ENG-FRONTEND-001 — substituir o `brain.db` pelos arquivos do projeto

## Status

**PENDENTE** — o backend SQLite foi removido em 2026-08-04. Ate esta tarefa ser
concluida, `GET /api/brain/graph` responde `503 BRAIN_FILE_MIGRATION_PENDING`;
as rotas documentais de leitura continuam funcionando.

## Objetivo

Fazer o frontend do Segundo Cerebro montar sua visao exclusivamente a partir
dos arquivos versionados do projeto, sem SQLite, WAL, backup de banco ou outra
fonte persistente paralela.

## Fontes canonicas

| dado | fonte |
|---|---|
| claims, status, evidencia e fronteira | `obsidian/brain/REGISTRY.md` |
| retratacoes | `obsidian/brain/REGISTRY.md` §3 e `obsidian/brain/.research/RETRACTIONS.md` |
| oportunidades | `obsidian/brain/ROADMAP.md` |
| snapshot de pesquisa | `obsidian/brain/.research/STATE.md` |
| propostas | `obsidian/brain/propostas/**` e `obsidian/brain/propostas_arquivadas/**` |
| documentos associados | Markdown sob `obsidian/brain/**` |

O parser de claims ja existe em `lib/registry-parser.js`. Ele e a implementacao
compartilhada obrigatoria; nao criar um segundo parser no frontend.

## Contrato tecnico

1. Preservar o schema consumido hoje por `GET /api/brain/graph` ou versionar a
   API e migrar o frontend na mesma entrega.
2. Construir a projecao em memoria no startup ou sob demanda. Cache, se usado,
   deve ser descartavel e invalidado por `mtime`/hash; nao pode virar arquivo
   autoritativo.
3. O backend e **read-only** para claims e retratacoes. Alteracoes continuam no
   fluxo Proposta → aprovacao explicita no chat → edicao do `REGISTRY.md`.
4. Falhar de modo fechado: arquivo malformado, ID duplicado, retratacao orfa ou
   status desconhecido deve produzir erro visivel, nunca omitir silenciosamente.
5. Normalizar caminhos e impedir traversal nas rotas de documento.
6. Nao reintroduzir `better-sqlite3`, arquivos `.db`, WAL ou scripts de sync.

## Criterios de aceite

- `npm run research:registry` passa e a API reporta exatamente as mesmas
  contagens do parser canonico.
- `C-046` (**RETRATADO** por `R-03`) e interpretado como um unico claim apesar
  do `|` no texto; nenhum claim amarelo ou de alerta e descartado.
- Toda retratacao da API referencia um claim existente ou e explicitamente
  classificada como retratacao parcial/documental.
- O grafo, a busca de documentos e a lista de propostas abrem sem existir
  qualquer `brain.db` no repositorio.
- Recarregar apos editar uma fixture Markdown atualiza a resposta sem reiniciar
  um banco ou executar um comando de reindexacao.
- POST/PATCH/DELETE de claims e retratacoes permanecem bloqueados e cobertos por
  teste.
- Testes unitarios cobrem parser, status, pipes internos, IDs duplicados e
  retratacoes; teste de integracao cobre `GET /api/brain/graph` e traversal.
- `npm run research:preflight` e a suite do servidor passam em Node suportado.

## Entregaveis

1. adaptador de leitura dos arquivos e testes;
2. endpoint de grafo migrado;
3. frontend ajustado para erro/estado vazio e schema final;
4. remocao do `503` temporario de `brain.js`;
5. documentacao de operacao sem referencias ativas ao SQLite.

## Pendencia documental protegida

`obsidian/README.md` e `obsidian/labs/README.md` ainda descrevem o SQLite. Como
`README.md` e protegido pelo `AGENTS.md` §11, a tarefa deve solicitar autorizacao
explicita do Guilherme antes de corrigir esses dois arquivos; isso nao autoriza
reintroduzir o banco enquanto a documentacao aguarda.

## Definition of Done

A tarefa termina somente quando o frontend funciona a partir de um clone limpo
sem `.db`, as contagens batem com o parser canonico, as rotas mutaveis continuam
bloqueadas e os testes de regressao passam.
