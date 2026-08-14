---
id: T-023-RESULTADO
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-1
tarefa_id: T-023
papel: montador-contexto
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# T-023 — Resultado

Preparados para a fase `preparada` os **3 documentos** `migrar=sim` do lab legado
`langlands_geometric_bridge`, prefixo `LGB`, por transcrição verbatim. Tudo escrito dentro de
`outbox/`. **Nada foi integrado, validado, migrado ou promovido**; o legado continua
autoritativo, e o segundo ato (`preparar-linhagem.js aplicar`) é do `revisor-integrador`.

## 1. O que foi feito

| passo | saída | estado |
|---|---|---|
| lista de trabalho filtrada por lab | `outbox/lista-lgb.jsonl` | 3 linhas, digest confere |
| preparação (ato 1, com `--destino`) | `outbox/linhagens/lgb/` (3 `.md` + 3 `.log.md`) | 3/3 |
| pedido de integração | `outbox/propriedade-pendente.md` | 3 entidades, digests integrais |
| auditoria de fidelidade | `outbox/auditoria-fidelidade-lgb.md` | destino canônico declarado |

Comando exato do ato 1, rodado da raiz do repositório:

    node research/ferramentas/preparar-linhagem.js \
      --prefixo LGB \
      --lista research/tarefas/T-023/outbox/lista-lgb.jsonl \
      --destino research/tarefas/T-023/outbox/linhagens \
      --ator agente-1

Os 3 `.log.md` emitidos ao lado dos preparados (`createHistory`) estavam **declarados no
briefing** e não são escrita não declarada; o integrador os copia junto no segundo ato.

## 2. O que foi medido

Detalhe em `outbox/auditoria-fidelidade-lgb.md` §2. Resumo:

- **corpo verbatim** (`dest.endsWith(orig)`) contra a cópia congelada em `bundle/arquivos/`:
  **3/3 idênticos**;
- **SHA-256 da origem**: **3/3 conferem** contra o medido na montagem, e o congelado é
  idêntico à origem viva em `obsidian/` (a origem não mudou desde a montagem);
- **bytes**: 6578 / 9474 / 4270, os três conferem;
- **IDs**: os 3 saíram idênticos aos medidos na montagem (`LGB-gaitsgory-conexao`,
  `LGB-impacto-gaitsgory-completo`, `LGB-langlands-rosetta-stone`). Nenhum tem ID histórico no
  basename, logo **nenhum ID histórico foi renumerado**;
- **nenhum campo epistemológico atribuído** no front matter dos preparados;
- **nenhuma escrita fora da `outbox/`** e **nenhuma em `obsidian/`**, conferido por
  `git status` sobre `obsidian/`, `research/linhagens/`, `research/migracao/propriedade.md` e
  `research/migracao/auditorias/` — os quatro limpos.

## 3. Conflito da lista de dez populações — o que eu fiz a respeito

`research/migracao/inventario-bruto/fatia-pequena-manual.jsonl` tem 27 linhas de **10
populações distintas**, das quais **20 marcadas `migrar=sim`**, e `preparar-linhagem.js`
filtra apenas `migrar === "sim"`, **sem filtrar por lab ou população**. Apontar `--lista` para
ela teria preparado 20 documentos de 8 populações sob o prefixo `LGB`, misturando linhagens
alheias numa só.

Conforme resolução pré-registrada no briefing, derivei `outbox/lista-lgb.jsonl` filtrando por
`/langlands_geometric_bridge/` + `migrar === "sim"`, e apontei `--lista` para ela. As três
conferências bateram: sha256 da origem bruta `2ffaa58f…d4e3e50` (13125 bytes, 27 linhas),
sha256 da derivada `65d887db…c54c2aa4f` (1343 bytes, 3 linhas), contagem 3. **Zero linhas das
outras 9 populações.** As linhas são cópia verbatim: filtrar não reescreveu campo nenhum.

O defeito da ferramenta **continua aberto** — foi contornado nesta tarefa, não corrigido. É o
mesmo medido em T-022 (`labs-mertens-crivo.jsonl`, 2 populações, 15 `sim`), aqui com dispersão
maior: 10 populações, 20 `sim`.

## 4. Portão de precedência — resultado, e ele vincula

Percorrido na montagem por ID e termo técnico exato (não por tema) em `REGISTRY.md`,
`STATE.md` e `RETRACTIONS.md`. O resultado foi **transcrito, não reaberto**:

- **a "escada de Langlands" que estes documentos descrevem até `c₅` NÃO é descoberta.** Ela
  reexpõe, em linguagem categórica, `C-074` (somas de Jacobi, `p = a² + b²`) e `C-075`
  (fórmula fechada de `c₅(P_p)` via Frobenius de Legendre, `T₅ = Σχ(x)·aₓ²`, 147/147 primos
  até `p ≤ 1997`) — **ambos já confirmados**. Também são citados e confirmados `C-010`,
  `C-015`, `C-016`, `C-021`, `C-042`, `C-051`, `C-060`, `C-061`, `C-064`;
- **`R-13` é retratação adjacente e vizinha próxima.** Retratou (06/jun/2026, registrada
  20/jul) uma "fórmula exata" da **mesma escada de contagem de cliques** por erro semântico —
  a órbita `0_rep0x0_sz1` era `T[0]`, não `c₅(Γ)`, e o resultado era identidade formal em
  `Z[p]`, sem conteúdo aritmético. O registro anota que **5 predições cegas out-of-sample com
  erro zero não pegaram o erro semântico**. `gaitsgory_conexao.md` transcreve fórmula da mesma
  família (`3072·c₃(Γ) = p³ − 54p² + 866p − 3579 + 12u(p−19) + 15·T₅`) e constrói sobre
  `c₃→c₄→c₅→c₆`. Ela foi transcrita **verbatim** e **não** virou enunciado ativo;
- **`R-07`** retratou "Gaps seguem GUE" em favor de `C-051`, que o lote cita — citação de claim
  confirmado, sem novidade;
- termos próprios do lote (`Gaitsgory`, `Langlands`, `W₃`/`W3`/`W_3`, `GSp`, `Rosetta`,
  `eigensheaf`, `Bun_G`, `LocSys`, `genus-2`, `DOSSIE_C6`, `decategorificação`) **não aparecem**
  em `REGISTRY.md`, `STATE.md` nem `RETRACTIONS.md`. Fica registrado que se olhou, por termo
  exato — e **ausência de precedente não prova originalidade**.

As afirmações de novidade que os corpos carregam — "`W₃` é provavelmente governado pelo segundo
coeficiente `a₂`", "`W₃` = primeiro invariante bounded encontrado em contagem de cliques (se
confirmado)", "Paper: Explicit Langlands Hierarchy in Paley Graph Clique Counts" — foram
**transcritas verbatim e permanecem inertes**. Nada foi promovido, reclassificado, testado ou
corrigido, e o redirecionamento para `DOSSIE_C6.md` **não foi seguido**.

## 5. Divergência conhecida, medida e não escondida — `OP-039`

**1 dos 3 preparados nega o que a própria origem declara.** `transcrever()` retornou `[]` para
os 3 corpos (comportamento idêntico ao medido na montagem — a ferramenta não mudou), então os
3 saíram com a linha *"o original declara: nada sobre status ou rigor"*. Para
`gaitsgory_conexao.md` e `impacto_gaitsgory_completo.md` isso está **correto**. Para
`langlands_rosetta_stone.md` está **FALSO**: a origem declara, em cabeçalho Markdown,

    ## Status

    Teoria (R2 — Promissora)

    ## Nível de Rigor

    R2

`PADROES_DECLARACAO` exige rótulo com dois-pontos no início da linha e não vê declaração
escrita como cabeçalho. É **`OP-039`**, defeito aberto (origem T-021; estendido em 2026-08-14
pelo parecer de mérito de T-022), e **não é meu para consertar nesta rodada**. O cabeçalho
**não foi editado à mão** — escrever ali a declaração seria atribuir campo epistemológico, que
o critério 5 proíbe. O corpo verbatim preserva a declaração logo abaixo; nada se perde do
legado, mas quem ler só o bloco de migração de `LGB-langlands-rosetta-stone.md` lê errado.

## 6. O que NÃO foi feito, e o limite do que afirmo

- **não afirmo que os documentos são corretos, atuais ou originais.** A fidelidade medida é
  fidelidade **à origem legada**, e só;
- **não** avancei para `validada` nem `migrada`, **não** classifiquei epistemologicamente,
  **não** promovi claim, **não** renumerei ID, **não** rodei `preparar-linhagem.js aplicar`
  nem sem `--destino`;
- **não** toquei os 2 arquivos `nao` do lab (`LOG_PESQUISA.md`, `README.md`) nem
  `sato_tate_vertical_cliques/`;
- **não** consertei `OP-039` nem o defeito de filtro por população da ferramenta;
- **o lab `langlands_geometric_bridge` não tem objeto nem critério de encerramento
  declarados.** `research/labs/langlands-geometric-bridge/lab.md` registra que o legado não os
  declara e que formulá-los é trabalho do **`diretor`**. Fica dito aqui porque é pendência
  real e aberta — **não é minha**, e esta tarefa não a resolve.

## 7. Proposta — canal correto indisponível por `OP-036`

> O papel manda propor em `outbox/propostas.md`, e a allowlist desta tarefa **não inclui** esse
> arquivo, de propósito: a entrega é conferida contra a allowlist, então um `propostas.md`
> declarado e não escrito bloquearia a entrega (`OP-036`, aberta, sem decisão). Registro aqui,
> em seção própria e nomeada, **para que não seja lida como resultado**. Escolher entre as duas
> regras é de quem mantém o fluxo.

**Proposta 1 — digest abreviado torna o documento canônico não reverificável isoladamente.**
`preparar-linhagem.js` grava no corpo do preparado só os **16 primeiros dígitos hex** do
SHA-256 da origem (ex.: `c4053faa0bb8f025…`). Os 64 dígitos existem apenas em
`outbox/propriedade-pendente.md`, artefato **transitório** do pedido de integração. Depois que
o integrador aplicar, o documento em `research/linhagens/lgb/` carregará um digest que não
fecha sozinho contra a origem. Conferi que o prefixo bate com o integral nos 3 casos — não é
erro, é perda de reverificabilidade. Não alterei o formato de saída da ferramenta porque isso
não é ato deste papel.

**Proposta 2 — `preparar-linhagem.js` deveria recusar lista multi-população, não confiar no
briefing.** O contorno da §3 funcionou porque a montagem mediu o conflito e pré-registrou o
comando. Um executor que apontasse `--lista` para a lista bruta prepararia 20 documentos de 8
populações sob um prefixo só, e a ferramenta não reclamaria. Já aconteceu duas vezes (T-022 e
esta). Uma checagem de população única — ou um `--lab` obrigatório — mataria a classe.
