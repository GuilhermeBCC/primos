# Funcionamento do projeto — fluxos e regras de transição

> Documento de referência consolidado. Escrito em 2026-09-01 a partir de `AGENTS.md`, `research/MANIFESTO.md`,
> `research/governanca/FLUXO.md`, `research/governanca/PAPEIS.md`, schemas e protocolos citados abaixo.
> `AGENTS.md` continua sendo o roteador oficial por papel — este documento é o mapa de leitura de cima para baixo.

## 0. Como ler isto

O projeto não tem mais um único arquivo que "explica tudo" — `AGENTS.md` já foi assim (1467 linhas, 47 seções) e
foi redistribuído por papel (`AGENTS.md:10-13`). Este documento existe para reconstituir a visão de conjunto,
mas a fonte de verdade continua sendo os arquivos individuais linkados em cada seção.

Ordem recomendada de leitura na primeira vez:

1. `AGENTS.md` — roteador: manda cada agente para o arquivo do seu papel
2. `research/MANIFESTO.md` — a cadeia epistêmica em uma frase
3. `research/governanca/FLUXO.md` — o fluxo ponta a ponta
4. `research/governanca/PAPEIS.md` — contrato de cada papel

## 1. A cadeia epistêmica (o que o projeto faz, em uma frase)

`research/MANIFESTO.md:16-23`:

```
pergunta → contexto congelado → tarefa → execução → evidência → revisão → integração → projeções
```

Tudo mais neste documento é o detalhamento de como cada seta acima vira regra concreta.

## 2. Estrutura de diretórios

| pasta | papel |
|---|---|
| `research/` | camada viva, normativa e operacional — onde o fluxo realmente acontece hoje |
| `research/tarefas/T-NNN/` | uma pasta por tarefa, com `bundle/`, `outbox/`, `eventos/` |
| `research/oportunidades/OP-NNN-*.md` | fila de oportunidades |
| `research/zeladoria/Z-NNN-*.md` | fila de zeladoria (cada item tem um `.log.md` companheiro) |
| `research/labs/<slug>/lab.md` | pesquisas abertas de longa duração |
| `research/evidencias/brain/C-NNN/evidencia.md` | claims migrados — fonte viva atual |
| `research/schemas/` | contratos formais de cada entidade (tarefa, oportunidade, ...) |
| `research/taxonomia/`, `research/governanca/` | normativa do fluxo e dos papéis |
| `research/governanca/protocolos/` | protocolos operacionais (oportunidades, revisão crítica, escalada, etc.) |
| `research/linhagens/` | documentos legados transcritos **verbatim**, um por origem (`src/`, `stv/`, `ctb/`, `ipr/`, `mer/`, `prp/`) |
| `research/migracao/propriedade.md` | estado de migração de cada entidade legada |
| `research/projecoes/` | saída regenerável (ex.: `fila-oportunidades.md`) — nunca é fonte, é sempre derivada |
| `artigos/` | preprints; `artigos/INDEX.md` — **atenção:** ver §8, está desatualizado em relação ao vocabulário atual |
| `fontes-legadas/` | cópia byte-a-byte das 547 origens legadas declaradas em `propriedade.md` — não é o acervo inteiro |
| `legacy/` | **não existe mais** — removida em 2026-08-26 por `OP-414` |

## 3. Pipeline principal — de "acordar sem papel" a claim/artigo

Não existe um dono que abre o portão. Todo agente começa rodando:

```bash
npm run research:despertar -- --ator <nome> --reservar
```

`research/ferramentas/despertar.js` percorre **15 condições em ordem fixa** (`FLUXO.md:34-52`) e devolve
`ator`, `papel`, `tarefa/lab`, `proximo_estado` e as oportunidades roteadas a essa ordem. A regra mais
importante da escada: **fechar trabalho parado sempre vem antes de abrir tarefa nova** (estados como
`devolvida`, `resultado_entregue`, `em_conformidade` são drenados primeiro).

Não há papel de `scheduler` (`FLUXO.md:19`, explícito). "SCHEDULER" só sobrevive como nome de um documento
legado específico do lab Sato-Tate vertical (`research/linhagens/stv/STV-scheduler-pesquisa.md`), não é
componente do fluxo vivo.

### Etapas de uma tarefa (`FLUXO.md:64-163`)

1. **Montagem** — resolve fontes, congela digests, emite bundle. Desde 2026-08-25 é a etapa 0 do
   `agente-cientifico` (antes era um papel próprio, `montador-contexto`, hoje aposentado).
2. **Aceite científico** — valida que o bundle está íntegro antes de tocar em qualquer dado.
3. **Execução** — run record → ground truth → evidência → manifesto → entrega ao `revisor-critico`.
4. **Revisão crítica** (`revisor-critico`) — julga mérito: cadeia enunciado/evidência/conclusão, nulo,
   confundidores, critério de morte da hipótese. Um achado `bloqueante` **não pode** ser rebaixado pelo
   integrador (`FLUXO.md:119-121`).
5. **Revisão de conformidade** (`revisor-integrador`) — proveniência, schema, escopo, autorização.
6. **Integração** — decisões válidas: `accept_delivery | reject_formal | reject_operational |
   record_scientific_failure | return_for_formal_fix`. `escalate_to_owner` **não existe mais** (`DEC-004`).

### De claim a artigo

Um claim nasce dentro de uma tarefa ou lab e só entra na superfície canônica
(`research/evidencias/brain/C-NNN/`) quando passa pela **barra de evidência** — ver §6. Artigos
(`artigos/NN_*/`) consomem claims já maduros.

## 4. Papéis e coordenação

Não há "agentes livres" nem um REGISTRY central de agentes. A coordenação é **por tarefa**, via
`despertar.js`. `research/governanca/PAPEIS.md` define os papéis, nesta ordem de julgamento (§8):

| papel | função | não faz |
|---|---|---|
| **planejador** | converte oportunidade → tarefa; recusa por padrão | não executa a tarefa que planeja |
| **curador** | abre um `lab` quando o trabalho não cabe em uma tarefa | — |
| **diretor** | dirige lab existente, decompõe bloqueio, absorve falha por técnica (por lab, não global) | não decide por outros labs |
| **agente-cientifico** | monta contexto (etapa 0) + executa | não julga o próprio mérito |
| **revisor-critico** | julga mérito científico | não pode ser quem executou |
| **revisor-integrador** | julga conformidade formal | não pode ser quem executou nem quem fez a crítica |
| **zelador** | drena a fila de zeladoria (criado em 2026-08-26) | resolve só o que cabe na rodada — o resto vira oportunidade |
| **dono** | fonte de contexto + veto | **nunca** é gate de aprovação (`DEC-004`) |

Regra de exclusão de ator (`PAPEIS.md:238-246`): crítico ≠ executor, integrador ≠ executor,
integrador ≠ crítico, executor ≠ julgador já na própria montagem.

Um nome como `agente-3` (visto no git log) é um `--ator`, não um papel — o papel dele em cada tarefa
vem do que `despertar.js` devolver naquele momento.

## 5. Sistema de tickets

| prefixo | significado | nasce em | fila viva? |
|---|---|---|---|
| `OP-NNN` | **oportunidade** (não "ordem de produção") | `research/ferramentas/oportunidades.js criar` | sim — `research/oportunidades/` |
| `Z-NNN` | item de **zeladoria** | `research/ferramentas/zeladoria.js criar`, ou roteado automaticamente quando `oportunidades.js criar` mira uma ferramenta do próprio fluxo | sim — `research/zeladoria/` |
| `T-NNN` | **tarefa** | `tarefas.js` / `planejar.js`, a partir de oportunidade aceita ou plano do diretor | sim — `research/tarefas/` |
| `C-NNN` | **claim** | dentro de tarefa/lab, promovido pela barra de evidência | sim, mas com duas fontes — ver §8 |
| `R-NN` | retratação | append-only, nunca edita linha existente | não — só existe hoje como cópia legada verbatim |
| `F-NN` | fronteira de pesquisa | vocabulário do REGISTRY antigo | não — só citado em `artigos/INDEX.md`, desatualizado |
| `DEC-NNN` | decisão de governança do dono | `research/governanca/DEC-NNN-*.md` | sim — permanente, só anotável por decisão posterior |
| `RC-T-NNN` / `RC-C-NNN` | parecer de revisão crítica | `research/revisoes/` | sim |
| `P-NNN` | proposta de pesquisa | legado | não — só em `fontes-legadas/propostas*/` |

## 6. Máquinas de estado

### Tarefa (`research/schemas/tarefa.schema.md:72-97`)

```
criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida | falhou | cancelada
```

- Saída lateral **bloqueada**: exige `--oportunidade` associada.
- Saída lateral **devolvida**: só a partir de `em_conformidade`, por defeito formal; volta para `reivindicada`.
- **cancelada**: permitido a partir de qualquer estado não-terminal.
- `contexto_pronto` exige manifesto de contexto congelado; `concluida` exige decisão idempotente do
  integrador; `falhou` exige classe + motivo + evidência e **não** equivale a refutar a hipótese.

### Oportunidade (`research/schemas/oportunidade.schema.md:25`)

```
aberta → aceita → em_tarefa → encerrada
aberta → recusada
em_tarefa → sem_desfecho
```

`aceita`/`recusada` é decisão do planejador (desde `DEC-004`). `recusada` exige motivo. `encerrada`
exige apontar o artefato que resolveu a oportunidade.

`sem_desfecho` (`DEC-006`, instalado por `T-170` em 2026-09-07) é a saída que `em_tarefa` não
tinha: a tarefa derivada chegou a `concluida` e **nada resolveu** a oportunidade. O rótulo afirma
duas coisas e nenhuma a mais — nada a resolveu, e não há tarefa a caminho nem em curso; ele **não**
diz que a oportunidade esteja errada, morta ou recusada, e por isso não substitui `encerrada`, que
continua sendo a única que aponta o artefato resolvedor. A entrada é ato com rastro
(`node research/ferramentas/oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo "..."`),
nunca edição à mão, e a aresta é só essa: não há volta para `aceita` nem `aberta`.

> **O identificador `sem_desfecho` é PROPOSTA ao dono, não decisão de agente** (`DEC-006` §3, que
> decidiu a forma e não o nome). Enquanto ele não selar, esta linha só reproduz o que o schema e
> `research/governanca/protocolos/oportunidades.md` §5 já trazem — ela é mapa derivado, e a fonte
> de verdade continua sendo esses dois. Se o nome mudar, mudam os três no mesmo ato.

### Zeladoria (`research/governanca/papeis/zelador.md:97-131`)

```
aberta → resolvida         (conserto coube na rodada)
aberta → promovida (→ OP-NNN)   (precisa julgamento de outro papel)
```

Regra dura: a fila **termina em zero** por rodada. Um item cujo conserto depende de evento futuro
nem chega a entrar na fila.

### Lab (`research/labs/<slug>/lab.md`, contrato em `PAPEIS.md:48-58`)

- Abertura exige: objeto, escopo negativo, herança, critério de encerramento, dados a conferir.
- `estado_lab: aberta` no front-matter.
- Encerramento tem dois desfechos legítimos: **resolvida** (fórmula/prova completa) ou obstrução
  formal documentada dentro do próprio `lab.md`.
- Técnica descartada é registrada no próprio `lab.md` (não em arquivo separado).

### Entidade legada em migração (`research/migracao/propriedade.md:14-21`)

```
legado → preparada → validada → migrada
```

Só perde `origem_legada`/`hash_legado` ao chegar em `migrada`. Situação atual (ver
`LEIA-ME-WORKTREE.md:31`): **256 preparada, 374 validada, 0 migrada.**

## 7. Regras de precedência (governança formal)

- **Barra de evidência** (`AGENTS.md:76-104`) — 4 condições simultâneas para qualquer promoção ou
  retratação de claim: artefato regenerável; nenhum parecer bloqueante aberto; parecer de mérito do
  `revisor-critico` que tentou refutar e falhou; conformidade do `revisor-integrador`.
- `DEC-004-autonomia-total.md` — tira o dono do gate de aceitação/promoção; ele vira fonte + veto.
- `DEC-005-quorum-e-um-refutador-mais-um-auditor.md` — corrige a condição 3 da barra de evidência:
  não é mais "quorum de dois refutadores", é um refutador (`revisor-critico`) + um auditor de rito
  (`revisor-integrador`).
- Exclusões de ator por transição — `PAPEIS.md:238-267`. A exclusão `executor != montador`
  (vigente 2026-08-12 → 2026-08-25) foi **aposentada**, substituída por prova escrita em vez de
  separação de atores.
- Retratação é sempre **adição append-only** — nunca edição/deleção de linha existente. Regra vale
  tanto para o histórico legado quanto para `.ledger.jsonl` da zeladoria.

## 8. Legado vs. vivo — pontos de atenção antes de confiar em um arquivo

1. **`artigos/INDEX.md`** ainda usa vocabulário do REGISTRY antigo (`F-NN`, `O-NN`, wikilinks
   `[[F-01]]`). Não foi reclassificado para o vocabulário atual de `research/` — trate como
   desatualizado até prova em contrário.
2. **Claims têm duas fontes**: `research/linhagens/src/SRC-BRAIN-REGISTRY.md` é histórico congelado
   (79 claims, parado em 20/jul, verbatim). `research/evidencias/brain/C-NNN/evidencia.md` é a trilha
   viva — hoje nenhuma entidade chegou a `migrada` (ver §6). Não misture as duas ao citar um C-NNN.
3. **Autocommit** — o padrão `autocommit: <timestamp>` aparece no `git log`, mas nenhum script, hook
   ou tarefa dentro do repositório o produz (`.git/hooks/` só tem `*.sample`; `.agents/`, `.codex/`
   vazios; `package.json` sem esse script). O mecanismo existe fora do que está versionado aqui —
   vale confirmar com o Guilherme onde esse agendador roda.
4. O SCHEDULER citado em memória antiga (`S1-311` → `T-050`) não foi encontrado nesta varredura;
   pode estar em um documento fora de `research/governanca/` e `research/linhagens/`.

## 9. Arquivos-chave

- [AGENTS.md](AGENTS.md)
- [research/MANIFESTO.md](research/MANIFESTO.md)
- [research/governanca/FLUXO.md](research/governanca/FLUXO.md)
- [research/governanca/PAPEIS.md](research/governanca/PAPEIS.md)
- [research/governanca/DESPERTAR.md](research/governanca/DESPERTAR.md)
- [research/governanca/DEC-004-autonomia-total.md](research/governanca/DEC-004-autonomia-total.md)
- [research/governanca/DEC-005-quorum-e-um-refutador-mais-um-auditor.md](research/governanca/DEC-005-quorum-e-um-refutador-mais-um-auditor.md)
- [research/schemas/tarefa.schema.md](research/schemas/tarefa.schema.md)
- [research/schemas/oportunidade.schema.md](research/schemas/oportunidade.schema.md)
- [research/governanca/protocolos/oportunidades.md](research/governanca/protocolos/oportunidades.md)
- [research/governanca/papeis/zelador.md](research/governanca/papeis/zelador.md)
- [research/migracao/propriedade.md](research/migracao/propriedade.md)
- [research/labs/sato-tate-vertical-cliques/lab.md](research/labs/sato-tate-vertical-cliques/lab.md)
- [artigos/INDEX.md](artigos/INDEX.md) (desatualizado — ver §8.1)
- [LEIA-ME-WORKTREE.md](LEIA-ME-WORKTREE.md)

## 10. O que este documento não cobre

Não foram lidos em profundidade: o código-fonte de `research/ferramentas/*.js` (só nomes e docstrings
citados por outras normas), e os protocolos `melhoria-continua.md`, `pulso-da-pesquisa.md`,
`revisao-critica.md`, `escalada-ao-dono.md` dentro de `research/governanca/protocolos/`. Se precisar
do texto exato de algum desses, vale uma leitura dedicada.
