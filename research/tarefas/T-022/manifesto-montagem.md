---
id: montagem:T-022:c45aa67c-81f8-4354-8f6f-3b20447dcfe9
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-14
atualizado_em: 2026-08-14
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-022
papel: montador-contexto
tarefa_sha256: 61148dd9e9e8808b11ab52d9de878e39bf9b4265c4ed4c754b3573fbdd78bce5
outbox: [resultado.md, propriedade-pendente.md, auditoria-fidelidade-icg.md, lista-icg.jsonl, linhagens/icg/ICG-B-002.md, linhagens/icg/ICG-B-003.md, linhagens/icg/ICG-B-004.md, linhagens/icg/ICG-B-005.md, linhagens/icg/ICG-N-001.md, linhagens/icg/ICG-N-002.md, linhagens/icg/ICG-N-003.md, linhagens/icg/ICG-N-004.md]
---

# Plano automático de contexto — T-022

## Instrucoes

Contexto do lab: linha parada em aberto — `B-006` despachado, nota `N-006` inexistente,
nenhuma proposta formal. `N-002` arquivou `h_B` como refutada; `N-003` parou INCONCLUSIVO por
teto de orcamento; `N-004` atingiu o criterio de morte do ganho e fechou `H4` na faixa testada.

### Escopo

Preparar para a fase `preparada` os 8 documentos marcados `migrar=sim` do lab
`informacao_crivo_gaps`, com prefixo de linhagem **ICG**. Transcricao verbatim: nada e
reescrito, reinterpretado, reclassificado ou renumerado.

Os 2 documentos marcados `migrar=talvez` **NAO sao preparados nesta tarefa** — a ferramenta
filtra `migrar === "sim"` e os ignora por construcao. Eles entram no bundle apenas para que a
entrega registre a decisao pendente do dono:

- `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-006-objeto-sobreviventes-residual-buchstab.md`
  — formaliza o objeto (inteiros y-rough) e recapitula `N-003`/`N-004`/`N-005`; nao e resultado
  proprio, e a nota `N-006` que ele despacharia nao existe nesta fatia;
- `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-005-ponte-fatoracao-um-sobre-log.md`
  — o proprio documento declara que nao ha descoberta teorica nova; valor de exposicao/ponte.

O prefixo **ICG** e o que o proprio corpus antecipa (`B-006` reserva faixas para uma eventual
proposta `ICG-P-001`) e nao ha uso previo de `ICG` em `research/`.

### Entradas

Congeladas em `arquivos/`: os 10 corpos legados (8 `sim` + 2 `talvez`),
`research/migracao/MAPEAMENTO-LEGADO.md`, `research/labs/informacao-crivo-gaps/lab.md`,
`research/governanca/protocolos/migracao-entidade.md`, o nucleo do brain (`REGISTRY.md`,
`STATE.md`, `RETRACTIONS.md`) e o perfil normativo.

**CONFLITO REGISTRADO — a lista de trabalho cobre DOIS labs, e por isso ela nao pode ser usada
como esta.** `research/migracao/inventario-bruto/labs-mertens-crivo.jsonl` tem 31 linhas de
**dois** labs: `mertens_oscilacao_segunda_ordem` (8 `nao`, 7 `sim`, 5 `talvez`) e
`informacao_crivo_gaps` (1 `nao`, 8 `sim`, 2 `talvez`). `preparar-linhagem.js` filtra apenas
`migrar === "sim"` e **nao filtra por lab**: apontar `--lista` para esse arquivo prepararia os
7 documentos de Mertens sob o prefixo `ICG`, misturando duas linhagens numa so e produzindo IDs
que nao correspondem ao lab. Isto nao esta na tarefa e nao pode ser descoberto na execucao.

Diferenca de T-021, que nao teve este problema: `labs-curvas-schoof.jsonl` era exclusivo do lab.

**Resolucao pre-registrada, dentro das suas permissoes:** derive a lista filtrada para
`outbox/lista-icg.jsonl` — que esta na allowlist — e aponte `--lista` para ela. Comando exato,
rodado da raiz do repositorio, em um arquivo `.js` temporario seu ou por `node -e`:

    const fs = require("fs");
    const origem = "research/migracao/inventario-bruto/labs-mertens-crivo.jsonl";
    const linhas = fs.readFileSync(origem, "utf8").split(/\r?\n/).filter(Boolean)
      .filter((l) => { const o = JSON.parse(l);
        return o.caminho.includes("/informacao_crivo_gaps/") && o.migrar === "sim"; });
    fs.writeFileSync("research/tarefas/T-022/outbox/lista-icg.jsonl", linhas.join("\n") + "\n");
    console.log(linhas.length);

Confira antes de prosseguir — se qualquer um dos tres nao bater, pare e registre achado:

    sha256 de research/migracao/inventario-bruto/labs-mertens-crivo.jsonl (a origem)
    = 657d597648639f3974d0d7cf907a888eea12dab5569cfd78fe03c50348227330   (19115 bytes, 31 linhas)

    sha256 de research/tarefas/T-022/outbox/lista-icg.jsonl (a lista derivada)
    = 110962e4424f72d9a9b400f4b7799f2214896d6b1732c0c7d8760c731fe9b6ad   (5200 bytes, 8 linhas)

    o comando imprime 8

As linhas sao copiadas verbatim da origem: filtrar nao reescreve nenhum campo.

O bundle nao existe para alimentar a ferramenta — ela le o repositorio por caminho, por
contrato. As copias congeladas existem para a **conferencia**: e contra elas que se confere
corpo verbatim e digest.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo ICG \
      --lista research/tarefas/T-022/outbox/lista-icg.jsonl \
      --destino research/tarefas/T-022/outbox/linhagens \
      --ator <seu ator>

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve os 8 documentos em
`outbox/linhagens/icg/` e o pedido de integracao em `outbox/propriedade-pendente.md`, e **nao
toca** `research/linhagens/` nem `research/migracao/propriedade.md`. Sem `--destino` ela escreve
no canonico — o que este papel nao pode fazer.

Os 8 IDs sao deterministicos, foram medidos nesta montagem com o proprio `idsUnicos` da
ferramenta, e ja estao na allowlist da outbox:

    ICG-B-002 <- .../briefings/B-002-hazard-informacional-proximo-primo.md
    ICG-B-003 <- .../briefings/B-003-e6-varredura-y-pipeline-original.md
    ICG-B-004 <- .../briefings/B-004-e7-primos-versus-p2.md
    ICG-B-005 <- .../briefings/B-005-ponte-fatoracao-um-sobre-log.md
    ICG-N-001 <- .../notas/N-001-precedencia-mask8-informacao-gaps.md
    ICG-N-002 <- .../notas/N-002-hazard-informacional-proximo-primo.md
    ICG-N-003 <- .../notas/N-003-e6-varredura-y-pipeline-original.md
    ICG-N-004 <- .../notas/N-004-e7-primos-versus-p2.md

Se algum sair diferente, a ferramenta mudou de comportamento e isso e achado, nao detalhe.

O segundo ato **nao e seu**: `preparar-linhagem.js aplicar --outbox research/tarefas/T-022/outbox`
e ato do `revisor-integrador`, e e ele quem reverifica a procedencia contra o legado antes de
mover qualquer coisa para a superficie canonica.

### Conflito registrado: onde vai a auditoria

A tarefa exige `auditoria registrada em research/migracao/auditorias/`, e nenhum papel do fluxo
escreve fora da propria outbox. **Nao resolva escrevendo la.** Produza a auditoria de fidelidade
em `outbox/auditoria-fidelidade-icg.md`, declarando no proprio documento o destino canonico
pretendido — `research/migracao/auditorias/icg-preparada-<AAAA-MM-DD>.md`, no padrao de
`ctb-preparada-2026-08-05.md` — para o integrador coloca-la la no segundo ato.

### Portao de precedencia — ja percorrido pela montagem, e o resultado vincula

Busca por ID e termo tecnico exato, nao por tema, em `REGISTRY.md`, `STATE.md` e
`RETRACTIONS.md`:

- **confirmados citados pelo lote:** `C-050` (bacias compostas seguem Poisson x S2), `C-051`
  (Sigma^2(L) linear, nao log — refuta GUE para gaps), `C-109` (No-Go de Parseval; confirmado
  como teorema, mas **rebaixado no mesmo dia** a verificacao/reconstrucao independente por
  varredura de literatura — Fiorilli-Martin ja publicaram identidade e consequencia);
- **retratados citados pelo lote:** `R-04`, `R-05`, `R-06`, `R-07`, `R-08`;
- **termos proprios do lab — `mask8`, `B_excesso`, `hazard informacional`, `Buchstab`,
  `informacao_crivo_gaps` — nao aparecem** em `REGISTRY.md`, `STATE.md` nem `RETRACTIONS.md`.
  Fica registrado que olhei. **Ausencia de precedente nao prova originalidade** — e `N-001`, que
  esta neste lote, e ela mesma uma auditoria de precedencia cujo veredito e "precedente parcial
  forte, precedente exato nao encontrado nas fontes consultadas";
- `LT-001`, `LT-002`, `LT-009`, `LT-010`, `LT-017` sao referencias de literatura citadas dentro
  dos pre-registros, nao claims do projeto: nao constam do registro por nao serem desse tipo.

Consequencia direta: material retratado **continua sendo transcrito verbatim** — nada some por
conveniencia — mas nada nele vira enunciado ativo. Nao promova, nao reclassifique, nao corrija o
legado. Em divergencia sobre o que ja foi validado, prevalece a leitura conservadora.

### Permissoes

Pode: ler o bundle; derivar `outbox/lista-icg.jsonl` da lista bruta pelo comando acima; rodar
`preparar-linhagem.js` (ato 1, com `--destino`) e comandos de leitura sobre os caminhos que a
lista nomeia; escrever **somente** dentro de `outbox/`.

Nao pode: escrever em `obsidian/` (461 hashes registrados e 374 entidades certificadas contra
eles); escrever em `research/linhagens/`, `research/migracao/propriedade.md` ou
`research/migracao/auditorias/`; rodar `preparar-linhagem.js` sem `--destino`; rodar
`preparar-linhagem.js aplicar`; promover claim (a barra e AGENTS.md 2.5 e quem a atravessa e o
`revisor-integrador`); classificar epistemologicamente; renumerar ID historico; preparar os 2
`talvez`; avancar a fase para `validada` ou `migrada`.

### Criterios de aceitacao

1. `outbox/lista-icg.jsonl` derivada com os 3 digests/contagens conferidos, e nenhuma linha de
   `mertens_oscilacao_segunda_ordem` nela — 8 de 8, todas de `informacao_crivo_gaps`;
2. corpo verbatim conferido arquivo a arquivo (`dest.endsWith(orig)`), 8 de 8;
3. digest SHA-256 da origem registrado no documento preparado e conferido contra a copia
   congelada em `arquivos/` — as duas colunas batem ou a entrega para;
4. nenhum ID historico renumerado (`B-002`..`B-005`, `N-001`..`N-004` sobrevivem no ID final);
5. **nenhum campo epistemologico atribuido** no front matter: a preparacao transcreve, nao
   atribui. O que o legado declara sobre si vai como citacao literal;
6. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`;
7. auditoria de fidelidade em `outbox/auditoria-fidelidade-icg.md`, com o destino canonico
   declarado;
8. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   incluindo, nomeadamente, a decisao pendente do dono sobre os 2 `talvez` e o conflito da lista
   de dois labs, com o que voce fez a respeito.

### Criterio de morte

A tarefa carrega isencao registrada em `tarefa.md`: transcricao verbatim nao testa hipotese, e a
correcao se decide pelo digest conferido na integracao. Nao ha hipotese a falsear, logo nao ha
criterio de morte a pre-registrar, e nao ha estatistica candidata que exigisse modelo nulo. O
que substitui: **qualquer** divergencia de digest ou de corpo em **qualquer** um dos 8
documentos interrompe a entrega e vira achado — parcial silencioso e o defeito, nao a falha.

O teto de contexto foi medido nesta montagem e nao foi atingido (os 10 corpos legados somam
68.710 bytes: 8 `sim` = 52.551, 2 `talvez` = 16.159); se a montagem tivesse estourado 1.000.000
bytes, a saida seria decompor, nunca truncar.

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
| LEG-ICG-B-002 | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-002-hazard-informacional-proximo-primo.md | 51b490d95656dc0becc69f30d94b5ffbdccfc206f7766c91da6f1ecca681748b | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-ICG-B-003 | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md | 17dca15ae7625a37074674028e09949ce4abc6de377070f265e38b4310a59172 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-ICG-B-004 | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md | 12b333c6bc6da6e8c3d18627074364d75bd7a5f6e6811ac214ffcd9dd167bb1e | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-ICG-B-005 | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md | 2bf83ebea6f30ed8ef62d75e14f900b54e8a86fbbbc0d9a2275e599b997ec949 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-ICG-N-001 | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-001-precedencia-mask8-informacao-gaps.md | 1cc8ccd74dad4b7f04688f97e89f49ba99d60b22cc3f449dd5db320c0c2aaf9d | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-ICG-N-002 | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-002-hazard-informacional-proximo-primo.md | 1f8be012c01665ff39123ccd6deade9bbc5de63973eef896106b86953e636d96 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-ICG-N-003 | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-003-e6-varredura-y-pipeline-original.md | 83af005473e1b9eb957f38abb8d30f11ca6aa51f0fb633b9325d98a094c0cb37 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-ICG-N-004 | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-004-e7-primos-versus-p2.md | 96684e40e4365c87a05c36566d10e57d3181aa75ed0623d735ed016e780bc14c | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-ICG-TALVEZ-B-006 | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-006-objeto-sobreviventes-residual-buchstab.md | a3a7dff10fe81685f5e4101127859fd7071f2c88ee235f91735e6795d7f58a5c | candidato marcado migrar=talvez; NAO preparar, entra so para a decisao do dono |
| LEG-ICG-TALVEZ-N-005 | obsidian/labs/informacao_crivo_gaps/pesquisa/lab/notas/N-005-ponte-fatoracao-um-sobre-log.md | 6f7a2192d4ae6bc340f4a815e941e5e16a99d97caf3a0bb4bf5fd14d9d9994f4 | candidato marcado migrar=talvez; NAO preparar, entra so para a decisao do dono |
| LAB-INFORMACAO-CRIVO-GAPS | research/labs/informacao-crivo-gaps/lab.md | 0ac8f21676c754ce8285549c7fbec374b45270b0ad7ac2a2908811d071c7f73b | lab de destino: qual e o objeto e o que ainda nao foi conferido nesta camada |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 3e82f0c73f71e5e213a17f608702c3f789da51ab562a622fc3f5eb9d80db4e90 | protocolo que define a fase preparada e o que a transcricao pode e nao pode fazer |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/inventario-bruto/labs-mertens-crivo.jsonl | lista de trabalho .jsonl, sem front matter: nao e entidade markdown resolvivel por propriedade e nao pode ser congelada pela montagem. Lida pela ferramenta por caminho; digest registrado nas Instrucoes para conferencia previa. ATENCAO: cobre DOIS labs — ver o conflito registrado nas Instrucoes |
| obsidian/labs/mertens_oscilacao_segunda_ordem/ (20 arquivos na mesma lista) | outro lab, escopo de outra tarefa; sao a razao pela qual a lista precisa ser filtrada antes de alimentar preparar-linhagem.js |
| obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-001-precedencia-mask8-informacao-gaps.md | classificado migrar=nao pelo inventario: despacho de busca bibliografica sem criterio congelado, cujo resultado fica inteiramente registrado em N-001 (que esta no lote) |
| obsidian/labs/informacao_crivo_gaps/ (11 arquivos migrar=nao de _mecanico.jsonl) | andaimes do loop legado (LOG_PESQUISA, avancos, diario, direcoes, estado, hipoteses, fila, TEMPLATEs, scratch/README) classificados migrar=nao por nome; fora do escopo desta tarefa |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
