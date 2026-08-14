---
id: T-023-BRIEFING
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-023
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Briefing integral — T-023

> Este arquivo existe porque `montar-contexto.js` corta as instrucoes na primeira linha ao
> gerar `bundle/instrucoes.md` (**OP-046**, aberta). Ele e congelado no bundle como fonte, em
> `contexto.md` e em `arquivos/research/tarefas/T-023/briefing.md`, e **e ele o briefing que
> vale**. Ler este arquivo nao e sair do bundle: ele esta dentro dele.

Contexto do lab: `langlands_geometric_bridge` e um lab **aberto e sem objeto declarado** —
`research/labs/langlands-geometric-bridge/lab.md` registra, com comentario explicito, que o
legado nao declara objeto nem criterio de encerramento e que formula-los e trabalho do
`diretor`. Dos 3 documentos deste lote, `impacto_gaitsgory_completo.md` e o raro caso que
delimita o proprio escopo: um aviso no topo declara que suas mencoes a `W₃` sao **conceituais**
e redireciona a pesquisa real e o veredito para `../sato_tate_vertical_cliques/w3_langlands/` e
`../sato_tate_vertical_cliques/DOSSIE_C6.md`. Esse redirecionamento e parte do corpo e vai
transcrito verbatim; segui-lo **nao** e trabalho desta tarefa.

### Escopo

Preparar para a fase `preparada` os 3 documentos marcados `migrar=sim` do lab
`langlands_geometric_bridge`, com prefixo de linhagem **LGB**. Transcricao verbatim: nada e
reescrito, reinterpretado, reclassificado ou renumerado.

O lab legado tem exatamente 5 arquivos e a cobertura da classificacao e total — 3 `sim` e 2
`nao`, nenhum `talvez`, nenhum arquivo sem classificacao. Os 2 `nao` (`LOG_PESQUISA.md` e
`README.md`, classificados em `_mecanico.jsonl` como "escrituracao do loop descontinuado,
classificado por nome, sem julgamento") **nao entram nesta tarefa** e nao estao no bundle: nao
ha decisao do dono pendente sobre eles nesta fatia, ao contrario do que ocorreu em T-022 com os
`talvez`.

O prefixo **LGB** nao tem uso previo: `research/linhagens/` contem `ccl ctb ipr mer prp psq
shd`, e nem `LGB` nem `langlands` aparecem em `research/migracao/propriedade.md`.

### Entradas

Congeladas em `arquivos/`: os 3 corpos legados, `research/migracao/MAPEAMENTO-LEGADO.md`,
`research/labs/langlands-geometric-bridge/lab.md`,
`research/governanca/protocolos/migracao-entidade.md`,
`research/governanca/papeis/agente-cientifico.md` (o papel que executa, integral — o `papel.md`
gerado e apenas o rotulo), o nucleo do brain (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) e o
perfil normativo.

**CONFLITO REGISTRADO — a lista de trabalho cobre DEZ populacoes, e por isso ela nao pode ser
usada como esta.** `research/migracao/inventario-bruto/fatia-pequena-manual.jsonl` tem 27 linhas
de 10 populacoes distintas (`artigos/10_rh_primorial_obstructions`, `artigos/extras`,
`engenharia/frontend_brain_files`, `engenharia/index_calculus_gpu`, `engenharia/spokebit`,
`labs/crivo_tensorial_bridge`, `labs/generalizacao_espectral_algebrica`,
`labs/generalizacao_ruido_central`, `labs/langlands_geometric_bridge`, `labs/_autoavaliacao`),
das quais **20 estao marcadas `migrar=sim`**. `preparar-linhagem.js` filtra apenas
`migrar === "sim"` e **nao filtra por lab nem por populacao**: apontar `--lista` para esse
arquivo prepararia 20 documentos de 8 populacoes sob o prefixo `LGB`, misturando linhagens
alheias numa so e produzindo IDs que nao correspondem ao lab. Isto nao esta na tarefa e nao pode
ser descoberto na execucao.

E o mesmo defeito medido em T-022 (`labs-mertens-crivo.jsonl`, dois labs), com dispersao maior:
la eram 2 populacoes e 15 `sim`; aqui sao 10 populacoes e 20 `sim`.

**Resolucao pre-registrada, dentro das suas permissoes:** derive a lista filtrada para
`outbox/lista-lgb.jsonl` — que esta na allowlist — e aponte `--lista` para ela. Comando exato,
rodado da raiz do repositorio, por `node -e` ou em um arquivo `.js` temporario seu:

    const fs = require("fs");
    const origem = "research/migracao/inventario-bruto/fatia-pequena-manual.jsonl";
    const linhas = fs.readFileSync(origem, "utf8").split(/\r?\n/).filter(Boolean)
      .filter((l) => { const o = JSON.parse(l);
        return o.caminho.includes("/langlands_geometric_bridge/") && o.migrar === "sim"; });
    fs.writeFileSync("research/tarefas/T-023/outbox/lista-lgb.jsonl", linhas.join("\n") + "\n");
    console.log(linhas.length);

Confira antes de prosseguir — se qualquer um dos tres nao bater, pare e registre achado:

    sha256 de research/migracao/inventario-bruto/fatia-pequena-manual.jsonl (a origem)
    = 2ffaa58fbc5593ac5a1ffb98ddfa0707c8ff0afae325504c40d6ab02de4d3e50   (13125 bytes, 27 linhas)

    sha256 de research/tarefas/T-023/outbox/lista-lgb.jsonl (a lista derivada)
    = 65d887db74d2b9058a1aa3bda33c955c07c6689b9541d28139526efc54c2aa4f   (1343 bytes, 3 linhas)

    o comando imprime 3

As linhas sao copiadas verbatim da origem: filtrar nao reescreve nenhum campo.

O bundle nao existe para alimentar a ferramenta — ela le o repositorio por caminho, por
contrato. As copias congeladas existem para a **conferencia**: e contra elas que se confere
corpo verbatim e digest.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo LGB \
      --lista research/tarefas/T-023/outbox/lista-lgb.jsonl \
      --destino research/tarefas/T-023/outbox/linhagens \
      --ator <seu ator>

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve os 3 documentos em
`outbox/linhagens/lgb/` e o pedido de integracao em `outbox/propriedade-pendente.md`, e **nao
toca** `research/linhagens/` nem `research/migracao/propriedade.md`. Sem `--destino` ela escreve
no canonico — o que este papel nao pode fazer.

Os 3 IDs sao deterministicos, foram medidos nesta montagem com o proprio `idsUnicos` da
ferramenta, e ja estao na allowlist da outbox. Nenhum dos tres arquivos tem ID historico no
basename (nao ha `N-`/`B-`/`P-`), entao o ID deriva do slug do basename — e por isso ele e
longo:

    LGB-gaitsgory-conexao          <- obsidian/labs/langlands_geometric_bridge/gaitsgory_conexao.md
    LGB-impacto-gaitsgory-completo <- obsidian/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md
    LGB-langlands-rosetta-stone    <- obsidian/labs/langlands_geometric_bridge/teorias/langlands_rosetta_stone.md

Se algum sair diferente, a ferramenta mudou de comportamento e isso e achado, nao detalhe.

`preparar-linhagem.js` emite tambem um `<ID>.log.md` ao lado de cada documento preparado
(`createHistory`). Fica **declarado aqui** para que esses 3 arquivos nao sejam lidos como
escrita nao declarada; eles nao entram na allowlist porque a allowlist e conferida como
condicao de entrega e o integrador ja copia o `.log.md` junto no segundo ato.

O segundo ato **nao e seu**: `preparar-linhagem.js aplicar --outbox research/tarefas/T-023/outbox`
e ato do `revisor-integrador`, e e ele quem reverifica a procedencia contra o legado antes de
mover qualquer coisa para a superficie canonica.

### Conflito registrado: onde vai a auditoria

A tarefa exige `auditoria registrada em research/migracao/auditorias/`, e nenhum papel do fluxo
escreve fora da propria outbox. **Nao resolva escrevendo la.** Produza a auditoria de fidelidade
em `outbox/auditoria-fidelidade-lgb.md`, declarando no proprio documento o destino canonico
pretendido — `research/migracao/auditorias/lgb-preparada-<AAAA-MM-DD>.md`, no padrao de
`ctb-preparada-2026-08-05.md` — para o integrador coloca-la la no segundo ato.

### Portao de precedencia — ja percorrido pela montagem, e o resultado vincula

Busca por ID e termo tecnico exato, nao por tema, em `REGISTRY.md`, `STATE.md` e
`RETRACTIONS.md`:

- **claims citados pelo lote, todos CONFIRMADOS:** `C-010` (Lei do Ressonador), `C-015`
  (Sato-Tate generico), `C-016` (motor CM), `C-021` (NP-dificuldade do clique maximo), `C-042`,
  `C-051`, `C-060`, `C-061`, `C-064`, `C-074` (somas de Jacobi, `p = a² + b²`) e `C-075`
  (formula fechada de `c₅(P_p)` via Frobenius de Legendre, com `T₅ = Σχ(x)·aₓ²`, 147/147 primos
  ate p ≤ 1997). **Consequencia direta: a "escada de Langlands" que estes documentos descrevem
  ate `c₅` NAO e descoberta** — ela reexpoe `C-074` e `C-075`, ja confirmados, numa linguagem
  categorica. Nada nesta tarefa promove, reclassifica ou reabre qualquer um deles;
- **retratacao adjacente, e ela e o achado desta montagem: `R-13`** (06/jun/2026, registrada
  20/jul) retratou uma "formula exata" da MESMA escada de contagem de cliques —
  `3·c₅(Γ)−2·O₂₅₆+10·O₁₁ = 3p⁵−315p³+14712p−43560` — por **erro semantico**: a orbita
  `0_rep0x0_sz1` era `T[0]`, nao `c₅(Γ)`, e o resultado era identidade formal em `Z[p]` sem
  conteudo aritmetico. O registro anota que **5 predicoes cegas out-of-sample com erro zero nao
  pegaram o erro semantico**. `gaitsgory_conexao.md` transcreve uma formula da mesma familia
  (`3072·c₃(Γ) = p³ − 54p² + 866p − 3579 + 12u(p−19) + 15·T₅`) e constroi sobre a escada
  `c₃→c₄→c₅→c₆`. Ela vai **verbatim, como esta**; e ela **nao** vira enunciado ativo, e a
  proximidade com `R-13` e razao adicional para nao promover nada;
- **`R-07`** retratou "Gaps seguem GUE" em favor de `C-051`, que o lote cita. Citacao de claim
  confirmado, sem novidade;
- **termos proprios do lote — `Gaitsgory`, `Langlands`, `W₃`/`W3`/`W_3`, `GSp`, `Rosetta`,
  `eigensheaf`, `Bun_G`, `LocSys`, `genus-2`, `DOSSIE_C6`, `decategorificacao` — NAO aparecem**
  em `REGISTRY.md`, `STATE.md` nem `RETRACTIONS.md` (0 ocorrencias em cada). `T₅` aparece uma
  unica vez, em `C-075`. Fica registrado que olhei, por termo exato. **Ausencia de precedente
  nao prova originalidade** — e o proprio `impacto_gaitsgory_completo.md` declara no topo que
  suas mencoes a `W₃` sao conceituais e que o veredito esta noutro lugar;
- em divergencia entre fontes sobre o que ja foi validado, prevalece a leitura **conservadora**
  — a que nao promove.

Consequencia operacional: as afirmacoes de novidade que os documentos carregam — "`W₃` e
provavelmente governado pelo segundo coeficiente `a₂`", "`W₃` = primeiro invariante bounded
encontrado em contagem de cliques (se confirmado)", "Paper: *Explicit Langlands Hierarchy in
Paley Graph Clique Counts*" — **sao transcritas verbatim e permanecem inertes**. Nao promova,
nao reclassifique, nao teste, nao corrija o legado, e nao siga o redirecionamento para
`DOSSIE_C6.md`.

### Exclusao deliberada, registrada e nao silenciosa

`obsidian/labs/sato_tate_vertical_cliques/DOSSIE_C6.md` e
`obsidian/labs/sato_tate_vertical_cliques/w3_langlands/` **existem** (conferido nesta montagem)
e estao **fora do bundle de proposito**: eles sao o alvo de um redirecionamento que aparece
dentro do corpo transcrito, nao entrada desta transcricao. Sao tambem material de OUTRO lab
(`sato_tate_vertical_cliques`), com fatia de inventario propria (`sato-s5.jsonl`, 2 `sim` e 6
`talvez`), que nao e escopo de T-023. A exclusao esta registrada para que a ausencia da linha na
tabela de arquivos nao seja lida como esquecimento da montagem.

Os links no corpo sao markdown relativo, nao wikilink, e por isso nao foram — nem deveriam ser
— resolvidos automaticamente pela montagem.

### Permissoes

Pode: ler o bundle; derivar `outbox/lista-lgb.jsonl` da lista bruta pelo comando acima; rodar
`preparar-linhagem.js` (ato 1, com `--destino`) e comandos de leitura sobre os 3 caminhos que a
lista nomeia; escrever **somente** dentro de `outbox/`.

Nao pode: escrever em `obsidian/` (461 hashes registrados e 374 entidades certificadas contra
eles); escrever em `research/linhagens/`, `research/migracao/propriedade.md` ou
`research/migracao/auditorias/`; rodar `preparar-linhagem.js` sem `--destino`; rodar
`preparar-linhagem.js aplicar`; promover claim (a barra e AGENTS.md 2.5 e quem a atravessa e o
`revisor-integrador`); classificar epistemologicamente; renumerar ID historico; preparar os 2
arquivos `nao`; tocar `sato_tate_vertical_cliques/`; avancar a fase para `validada` ou
`migrada`.

### Criterios de aceitacao

1. `outbox/lista-lgb.jsonl` derivada com os 3 digests/contagens conferidos, e **nenhuma linha
   das outras 9 populacoes** nela — 3 de 3, todas de `langlands_geometric_bridge`;
2. corpo verbatim conferido arquivo a arquivo (`dest.endsWith(orig)`), 3 de 3;
3. digest SHA-256 da origem registrado no documento preparado e conferido contra a copia
   congelada em `arquivos/` — as duas colunas batem ou a entrega para. Medidos nesta montagem:

       9666b3abe5133842825fb786ca9111b566434be6b9a460fba68ceef5f063c6fa  gaitsgory_conexao.md            (6578 bytes)
       4d79d2dc33088cdde3dd0c38b211d6df9e44c7a506cd614d309fbad251d4aae5  impacto_gaitsgory_completo.md   (9474 bytes)
       c4053faa0bb8f025437b880a14be404422b876ef9a46ce0ab378321c6fda9c9a  langlands_rosetta_stone.md      (4270 bytes)

4. nenhum ID historico renumerado — os 3 nao tem ID historico no basename, entao o criterio se
   verifica pelo mapa de origem acima: cada ID final aponta para o caminho legado correto;
5. **nenhum campo epistemologico atribuido** no front matter: a preparacao transcreve, nao
   atribui. **Divergencia conhecida e ja medida nesta montagem — leia antes de conferir este
   criterio.** `transcrever()` foi rodado sobre os 3 corpos e retorna `[]` para os 3, logo os 3
   preparados vao sair com a linha *"o original declara: nada sobre status ou rigor"*. Para
   `gaitsgory_conexao.md` e `impacto_gaitsgory_completo.md` isso e **correto**: eles nao
   declaram. Para `langlands_rosetta_stone.md` isso e **FALSO contra a origem**, que declara,
   em cabecalho Markdown:

       ## Status
       Teoria (R2 — Promissora)

       ## Nível de Rigor
       R2

   `PADROES_DECLARACAO` exige rotulo com dois-pontos no inicio da linha e por isso nao ve
   declaracao escrita como cabecalho. **Isto e `OP-039`, defeito aberto** (origem T-021, 3 de 13
   origens desservidas; estendido em 2026-08-14 pelo parecer de merito de T-022), e nao e seu
   para consertar nesta rodada.

   O que fazer, e so isto: **nao edite o cabecalho a mao.** Escrever ali a declaracao seria
   atribuir campo epistemologico — exatamente o que o criterio 5 proibe, e o remedio seria pior
   que o defeito. O corpo verbatim preserva a declaracao logo abaixo; nada se perde do legado.
   Registre a divergencia **nomeadamente** em `outbox/auditoria-fidelidade-lgb.md` (1 de 3
   preparados nega o que a propria origem declara, com as duas linhas citadas acima) e em
   `outbox/resultado.md`, citando `OP-039`. Se `transcrever()` retornar algo diferente de `[]`
   para qualquer um dos 3, a ferramenta mudou desde esta montagem e isso e achado novo;
6. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`;
7. auditoria de fidelidade em `outbox/auditoria-fidelidade-lgb.md`, com o destino canonico
   declarado;
8. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   incluindo, nomeadamente, o conflito da lista de dez populacoes com o que voce fez a respeito,
   o resultado do portao de precedencia (a escada ate `c₅` reexpoe `C-074`/`C-075` confirmados;
   `R-13` retratou formula da mesma familia), e o fato de que o lab nao tem objeto nem criterio
   de encerramento declarados — pendencia do `diretor`, nao sua.

### Colisao conhecida da allowlist — registrada, nao contornada

`OP-036` (aberta, sem decisao) registra que a allowlist do bundle e o papel `agente-cientifico`
§9.5 colidem: o papel manda propor em `outbox/propostas.md`, e nenhuma allowlist do repositorio
inclui esse arquivo. A allowlist desta tarefa **tambem nao inclui**, e de proposito: a entrega e
conferida contra ela como condicao de transicao, entao um `propostas.md` declarado e nao escrito
**bloquearia** a entrega. Escolher entre as duas regras e de quem mantem o fluxo, nao seu.

Se voce tiver proposta a fazer nesta tarefa, **nao a esconda dentro de `resultado.md` como se
fosse resultado** — foi o que T-033 fez, e o canal `propor.js` ficou vazio. Registre-a em
`resultado.md` em secao propria e nomeada, dizendo que o canal correto estava indisponivel por
`OP-036`, para que o revisor saiba que ha decisao pendente.

### Criterio de morte

A tarefa carrega isencao registrada em `tarefa.md`: transcricao verbatim nao testa hipotese, e a
correcao se decide pelo digest conferido na integracao. Nao ha hipotese a falsear, logo nao ha
criterio de morte a pre-registrar, e nao ha estatistica candidata que exigisse modelo nulo. O
que substitui: **qualquer** divergencia de digest ou de corpo em **qualquer** um dos 3
documentos interrompe a entrega e vira achado — parcial silencioso e o defeito, nao a falha.

O teto de contexto foi medido nesta montagem e nao foi atingido (os 3 corpos legados somam
20.322 bytes); se a montagem tivesse estourado 1.000.000 bytes, a saida seria decompor, nunca
truncar.

Use somente o bundle. Nao leia o repositorio alem do que a lista de trabalho nomeia, e nao
escreva fora da outbox. Se faltar contexto, registre a lacuna — nao pesquise por conta propria.
