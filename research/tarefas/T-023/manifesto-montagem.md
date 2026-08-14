---
id: montagem:T-023:214478fb-291a-4c05-bdc5-e1748cd49e2a
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-14
atualizado_em: 2026-08-14
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-023
papel: montador-contexto
tarefa_sha256: af1fbb140a38b2cacba448fd3d6f9d21816d8301a83235ed0756e2283473b648
outbox: [resultado.md, propriedade-pendente.md, auditoria-fidelidade-lgb.md, lista-lgb.jsonl, linhagens/lgb/LGB-gaitsgory-conexao.md, linhagens/lgb/LGB-impacto-gaitsgory-completo.md, linhagens/lgb/LGB-langlands-rosetta-stone.md]
---

# Plano automático de contexto — T-023

## Instrucoes

LEIA `arquivos/research/tarefas/T-023/briefing.md` (tambem em `contexto.md`, secao `research/tarefas/T-023/briefing.md`): ele e o briefing integral desta tarefa e esta DENTRO do bundle. Este `instrucoes.md` chega truncado na primeira linha por OP-046, defeito aberto de montar-contexto.js; nao trabalhe so por ele. Resumo do que ha la: escopo (3 documentos migrar=sim do lab langlands_geometric_bridge, prefixo LGB, transcricao verbatim), conflito pre-registrado da lista de 10 populacoes com a derivacao obrigatoria de outbox/lista-lgb.jsonl, comando exato de preparar-linhagem.js com --destino, portao de precedencia percorrido, divergencia conhecida OP-039 no criterio 5, permissoes, 8 criterios de aceitacao e criterio de morte.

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

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | obsidian/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | obsidian/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | b274433a52faf0287502589110bd62195d53d41f9213a58994ff5616600b31e6 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 23f69c66722dd48d5975bbafaa75b65d025ebcdee570c502ff45e44519853734 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | e4a3bcc33b141fed052591eee9fa92c9c51e83b395a6568c05db92837581d9f4 | perfil normativo e papel |
| research.papel.montador-contexto.v1 | research/governanca/papeis/montador-contexto.md | 36a94ab552cb51c6ebaf47fd25f76fa8b64044478ad2cf1ebd72464e97a65afc | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 59aa5bdce2113ad5f95a2af15890a40f86154dfcfd85cc37a1e603f16899ca24 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | d2a3867f414024b778087a26b45193b72c6b0161c74dbc9d07245000bce12259 | Wikilink normativo de research/governanca/papeis/montador-contexto.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 9ea543c015c21288fbfc54fc610c12343a16b45f59a0a08d9ac131a02db8cba6 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 1cb9e5006d7e3ddb015685ef6d8bbe28eb0cf53b48729a0ad25e9c889ae7a3d9 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 8c0187eb8183591db225e0ffd176e4635e4fe6dc73e083b2843ab6ed82e4d6a1 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LEG-LGB-GAITSGORY-CONEXAO | obsidian/labs/langlands_geometric_bridge/gaitsgory_conexao.md | 9666b3abe5133842825fb786ca9111b566434be6b9a460fba68ceef5f063c6fa | corpo legado a transcrever (migrar=sim) |
| LEG-LGB-IMPACTO-GAITSGORY-COMPLETO | obsidian/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md | 4d79d2dc33088cdde3dd0c38b211d6df9e44c7a506cd614d309fbad251d4aae5 | corpo legado a transcrever (migrar=sim) |
| LEG-LGB-LANGLANDS-ROSETTA-STONE | obsidian/labs/langlands_geometric_bridge/teorias/langlands_rosetta_stone.md | c4053faa0bb8f025437b880a14be404422b876ef9a46ce0ab378321c6fda9c9a | corpo legado a transcrever (migrar=sim) |
| LAB-LANGLANDS-GEOMETRIC-BRIDGE | research/labs/langlands-geometric-bridge/lab.md | 41e86341d3a3cec56c9d35b0e447b7acb99db47ca1ebf8ca6a927fc78e89ef98 | entidade do lab: objeto e criterio de encerramento nao declarados |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 3e82f0c73f71e5e213a17f608702c3f789da51ab562a622fc3f5eb9d80db4e90 | protocolo da fase preparada |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | papel que executa, integral |
| T-023-BRIEFING | research/tarefas/T-023/briefing.md | cce9a6dfbc1ca570e0b078be1e0bce82917d79df45100a1dd91f48b73679163f | briefing integral congelado (OP-046: instrucoes.md do bundle sai truncado) |

## Exclusoes

| caminho | motivo |
|---|---|
| obsidian/labs/langlands_geometric_bridge/LOG_PESQUISA.md | classificado migrar=nao em _mecanico.jsonl (escrituracao do loop descontinuado); fora do escopo de T-023 |
| obsidian/labs/langlands_geometric_bridge/README.md | classificado migrar=nao em _mecanico.jsonl (escrituracao do loop descontinuado); fora do escopo de T-023 |
| obsidian/labs/sato_tate_vertical_cliques/DOSSIE_C6.md | existe e foi conferido; alvo de redirecionamento dentro do corpo transcrito, nao entrada da transcricao; material de outro lab (fatia sato-s5.jsonl) |
| obsidian/labs/sato_tate_vertical_cliques/w3_langlands/ | existe e foi conferido; subarvore de outro lab, fora do escopo de T-023 |
| research/migracao/inventario-bruto/fatia-pequena-manual.jsonl | lista de trabalho de 10 populacoes: digest e contagem registrados nas Instrucoes; a lista efetiva e derivada em outbox/lista-lgb.jsonl |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
