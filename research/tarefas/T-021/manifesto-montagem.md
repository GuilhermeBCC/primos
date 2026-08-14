---
id: montagem:T-021:1f4c3729-2064-457b-a391-8211610c3dfb
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-14
atualizado_em: 2026-08-14
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-021
papel: montador-contexto
tarefa_sha256: af5fa1844542019f2e666e6b07a716ba5f2880379ac1b3870e90737c19d408c1
outbox: [resultado.md, propriedade-pendente.md, auditoria-fidelidade-ces.md, linhagens/ces/CES-compilado-descobertas.md, linhagens/ces/CES-motor-sea-cm-kernel.md, linhagens/ces/CES-r3-review.md, linhagens/ces/CES-relatorio-final-ecdlp-patterns.md, linhagens/ces/CES-resultados.md, linhagens/ces/CES-sintese-e-proximos-passos.md, linhagens/ces/CES-N-001.md, linhagens/ces/CES-auditoria-m2-ec-2026-05-19.md, linhagens/ces/CES-resultados-curve-profiles-2026-05-18.md, linhagens/ces/CES-resultados-np-cm-transition-2026-05-15.md, linhagens/ces/CES-resultados-schoof-256bit-secp256k1-2026-05-22.md, linhagens/ces/CES-secp256k1-flint-256bit.md, linhagens/ces/CES-verify-r09-wall-resultado.md]
---

# Plano automático de contexto — T-021

## Instrucoes

Contexto do lab: duas linhas com desfechos opostos — CM/Ressonador ativa, e M2-EC retratada (R-09, R-10) e reaberta sob outro nome, fechada por C-108.

### Escopo

Preparar para a fase `preparada` os 13 documentos marcados `migrar=sim` do lab
`curvas_elipticas_schoof`, com prefixo de linhagem **CES**. Transcricao verbatim: nada e
reescrito, reinterpretado, reclassificado ou renumerado.

Os 2 documentos marcados `migrar=talvez` **NAO sao preparados nesta tarefa** — a ferramenta
filtra `migrar === "sim"` e os ignora por construcao. Eles entram no bundle apenas para que
a entrega registre a decisao pendente do dono:

- `obsidian/labs/curvas_elipticas_schoof/RESUMO.md` — projecao de estado; a tabela B1-B8
  duplica o que `COMPILADO_DESCOBERTAS.md` e `R3_REVIEW.md` ja cobrem com mais detalhe;
- `obsidian/labs/curvas_elipticas_schoof/hipoteses/termo_archimedeano_gaussiano_logwindow_12528a1_beta.md`
  — derivacao formal que serve ao observavel da linha M2-EC fechada por C-108; pode ter valor
  independente e o proprio inventario pede revisao isolada antes de decidir.

### Entradas

Congeladas em `arquivos/`: os 15 corpos legados (13 `sim` + 2 `talvez`),
`research/migracao/MAPEAMENTO-LEGADO.md`, `research/labs/curvas-elipticas-schoof/lab.md`,
`research/governanca/protocolos/migracao-entidade.md`, o nucleo do brain
(`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) e o perfil normativo.

**Uma entrada NAO esta congelada, e isto e declarado, nao omitido:** a lista de trabalho
`research/migracao/inventario-bruto/labs-curvas-schoof.jsonl` e `.jsonl`, sem front matter,
e a montagem so congela entidades markdown resolvidas por propriedade. A ferramenta a le do
repositorio, por caminho, exatamente como le os 15 originais legados. **Confira o digest
antes de rodar** — se nao bater, a lista mudou depois da montagem e a tarefa volta ao montador:

    sha256 de research/migracao/inventario-bruto/labs-curvas-schoof.jsonl
    = b75bcb1ba35fb40520a03bb711a1482a7c78690fea3016d61524bb0fbcdc692d   (43148 bytes, 74 linhas: 13 sim, 2 talvez, 59 nao)

O bundle nao existe para alimentar a ferramenta — ela le o repositorio por contrato. As copias
congeladas existem para a **conferencia**: e contra elas que se confere corpo verbatim e digest.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo CES \
      --lista research/migracao/inventario-bruto/labs-curvas-schoof.jsonl \
      --destino research/tarefas/T-021/outbox/linhagens \
      --ator <seu ator>

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve os 13 documentos em
`outbox/linhagens/ces/` e o pedido de integracao em `outbox/propriedade-pendente.md`, e
**nao toca** `research/linhagens/` nem `research/migracao/propriedade.md`. Sem `--destino`
ela escreve no canonico — o que este papel nao pode fazer.

Os 13 IDs sao deterministicos e ja estao na allowlist da outbox; se algum sair diferente, a
ferramenta mudou de comportamento e isso e achado, nao detalhe.

O segundo ato **nao e seu**: `preparar-linhagem.js aplicar --outbox research/tarefas/T-021/outbox`
e ato do `revisor-integrador`, e e ele quem reverifica a procedencia contra o legado antes de
mover qualquer coisa para a superficie canonica.

### Conflito registrado: onde vai a auditoria

A tarefa exige `auditoria registrada em research/migracao/auditorias/`, e nenhum papel do
fluxo escreve fora da propria outbox. **Nao resolva escrevendo la.** Produza a auditoria de
fidelidade em `outbox/auditoria-fidelidade-ces.md`, declarando no proprio documento o destino
canonico pretendido — `research/migracao/auditorias/ces-preparada-<AAAA-MM-DD>.md`, no padrao
de `ctb-preparada-2026-08-05.md` — para o integrador coloca-la la no segundo ato.

### Portao de precedencia — ja percorrido pela montagem, e o resultado vincula

Busca por constante e ID exato, nao por tema, em `REGISTRY.md` e `RETRACTIONS.md`:

- **confirmados:** C-106 (assinatura CM de Hecke/Eisenstein para secp256k1; a reivindicacao e
  so a verificacao computacional de um teorema classico), C-107 (engine do residuo sextuplo),
  C-108 (muro R-09 verificado — obstrucao M2-EC), C-010/C-020 (Lei do Ressonador);
- **retratados:** R-09 e R-10 (17/mai/2026, a soma Sigma a_p/sqrt(p) para M2-EC e a leitura de
  theta_S1=0.363), R-13 (06/jun/2026, a formula "exata" de c5(Gamma)/c7 do R3).

Consequencia direta: material retratado **continua sendo transcrito verbatim** — nada some por
conveniencia — mas nada nele vira enunciado ativo. Nao promova, nao reclassifique, nao corrija
o legado.

### Permissoes

Pode: ler o bundle; rodar `preparar-linhagem.js` (ato 1, com `--destino`) e comandos de
leitura sobre os caminhos que a lista nomeia; escrever **somente** dentro de `outbox/`.

Nao pode: escrever em `obsidian/` (461 hashes registrados e 374 entidades certificadas contra
eles); escrever em `research/linhagens/`, `research/migracao/propriedade.md` ou
`research/migracao/auditorias/`; promover claim (a barra e AGENTS.md 2.5 e quem a atravessa e
o `revisor-integrador`); classificar epistemologicamente; renumerar ID historico; avancar a
fase para `validada` ou `migrada`.

### Criterios de aceitacao

1. corpo verbatim conferido arquivo a arquivo (`dest.endsWith(orig)`), 13 de 13;
2. digest SHA-256 da origem registrado no documento preparado e conferido contra a copia
   congelada em `arquivos/` — as duas colunas batem ou a entrega para;
3. nenhum ID historico renumerado;
4. **nenhum campo epistemologico atribuido** no front matter: a preparacao transcreve, nao
   atribui. O que o legado declara sobre si vai como citacao literal;
5. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`;
6. auditoria de fidelidade em `outbox/auditoria-fidelidade-ces.md`, com o destino canonico
   declarado;
7. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   incluindo, nomeadamente, a decisao pendente do dono sobre os 2 `talvez`.

### Criterio de morte

A tarefa carrega isencao registrada em `tarefa.md`: transcricao verbatim nao testa hipotese,
e a correcao se decide pelo digest conferido na integracao. Nao ha hipotese a falsear, logo nao
ha criterio de morte a pre-registrar. O que substitui: **qualquer** divergencia de digest ou de
corpo em **qualquer** um dos 13 documentos interrompe a entrega e vira achado — parcial
silencioso e o defeito, nao a falha.

O teto de contexto foi medido nesta montagem e nao foi atingido; se a montagem tivesse
estourado 1.000.000 bytes, a saida seria decompor, nunca truncar.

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
| LEG-CES-compilado-descobertas | obsidian/labs/curvas_elipticas_schoof/COMPILADO_DESCOBERTAS.md | 642c80fedc9b7af5e436340db6019b832f4ba739f145d5263e0e7c689d3ac841 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-CES-motor-sea-cm-kernel | obsidian/labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md | 4bbeb474393d742de200a655bfb6dc79b80d7f485a2e8939575bffa2c851556f | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-CES-r3-review | obsidian/labs/curvas_elipticas_schoof/R3_REVIEW.md | 47ccf9ec23eb8a44a5a645fcd065a711d44ef910cc74028c1306a754dcbb48e6 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-CES-relatorio-final-ecdlp-patterns | obsidian/labs/curvas_elipticas_schoof/RELATORIO_FINAL_ECDLP_PATTERNS.md | 6f7e2c27b47d8e3918b22376cac33ad16d5dcac7d2cc1c33f767e6b6225fc2e3 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-CES-resultados | obsidian/labs/curvas_elipticas_schoof/RESULTADOS.md | faeb7f914b21deb82d0286245ff5ca43770c58d4e1761660a2c447b7a0665a4a | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-CES-sintese-e-proximos-passos | obsidian/labs/curvas_elipticas_schoof/SINTESE_E_PROXIMOS_PASSOS.md | 84c2fd9e2e2cd0a40cd9969a63ae3ca06b84d446d1b728f1ec3609e39a0efc36 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-CES-N-001 | obsidian/labs/curvas_elipticas_schoof/pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md | 6abde4423378382198996ba0d1b558da9928f695917af56b78fe04bb5faaf00d | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-CES-auditoria-m2-ec-2026-05-19 | obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md | 9d129774652b196561bc01164374e3aab8cd1ec7229d35adba1e156379819dfe | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-CES-resultados-curve-profiles-2026-05-18 | obsidian/labs/curvas_elipticas_schoof/resultados/resultados_curve_profiles_2026-05-18.md | fb036cd1fad64ed0c006396814a1c0c3a0cadb4253516b19deac8576063ff528 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-CES-resultados-np-cm-transition-2026-05-15 | obsidian/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md | e8a5dc0dbd87ec597da53fb1a909ac214229e3f7e95a67f21e77e9c4b10c4f4c | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-CES-resultados-schoof-256bit-secp256k1-2026-05-22 | obsidian/labs/curvas_elipticas_schoof/resultados/resultados_schoof_256bit_secp256k1_2026-05-22.md | b1fb90bd17cffc5b6ddb5f947df2563f8f47c12ba35c6977609db24526c44a77 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-CES-secp256k1-flint-256bit | obsidian/labs/curvas_elipticas_schoof/resultados/secp256k1_flint_256bit.md | b36e93cd4f048482ec0c69858c7cf0cd3ec554d6eaf3734abf34ba71b4234b95 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-CES-verify-r09-wall-resultado | obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md | 62a1e2b203458f32eda4da9353ba8fad22d19d2571914f088ab53e36cef34549 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-CES-TALVEZ-resumo | obsidian/labs/curvas_elipticas_schoof/RESUMO.md | 39cf10fcdfea24f333b9e1eec0bc7044beb165ed9342ab5091f1e48aa257ca53 | candidato marcado migrar=talvez; NAO preparar, entra so para a decisao do dono |
| LEG-CES-TALVEZ-termo-archimedeano-gaussiano-logwindow-1 | obsidian/labs/curvas_elipticas_schoof/hipoteses/termo_archimedeano_gaussiano_logwindow_12528a1_beta.md | 96a5ed0930ee6ae6c347481e2d64aebab970034f2a79bed3e1c999685e2db193 | candidato marcado migrar=talvez; NAO preparar, entra so para a decisao do dono |
| LAB-CURVAS-ELIPTICAS-SCHOOF | research/labs/curvas-elipticas-schoof/lab.md | 22b5f477b699b11b03479f1e0fb3a43d8293ae01ab8cf82582baaeeb1cc4cd61 | lab de destino: quais linhas sobreviveram e quais cairam |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 3e82f0c73f71e5e213a17f608702c3f789da51ab562a622fc3f5eb9d80db4e90 | protocolo que define a fase preparada e o que a transcricao pode e nao pode fazer |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/inventario-bruto/labs-curvas-schoof.jsonl | lista de trabalho .jsonl, sem front matter: nao e entidade markdown resolvivel por propriedade e nao pode ser congelada pela montagem. Lida pela ferramenta por caminho; digest registrado nas Instrucoes para conferencia previa |
| obsidian/labs/curvas_elipticas_schoof/ (59 arquivos migrar=nao) | classificados migrar=nao pelo inventario; fora do escopo desta tarefa |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
