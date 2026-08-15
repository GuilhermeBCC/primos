---
id: montagem:T-036:bd259912-4c9f-4100-a9be-edce649295be
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-14
atualizado_em: 2026-08-14
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-036
papel: montador-contexto
tarefa_sha256: 4b75d93ec47b17be3421837f773190fd676cae871ac86a379c6eaf3f1cfe9fc8
outbox: [resultado.md, propriedade-pendente.md, auditoria-fidelidade-grc.md, lista-grc.jsonl, linhagens/grc/GRC-01-modelo-ruido-k-central.md]
outbox_opcional: []
---

# Plano de contexto — T-036

## Instrucoes

Contexto do lab: documento unico — generalizacao do ruido central do coeficiente binomial
para coeficientes multinomiais `M_k(n) = (kn)!/(n!)^k`. Diferente do caso de T-035, o lab de
destino `LAB-GENERALIZACAO-RUIDO-CENTRAL` **tem objeto declarado** (diretor agente-1,
2026-08-14), com criterios de encerramento `resolvida | abandonada | absorvida`. O proprio
lab registra **sobreposicao nao resolvida** com `LAB-P007-LEI-PARABOLICA-R3`, que absorveu a
proposta `P-007` e se declara sede unica da linha do binomial geral `binom(mn, rn)`. Isto NAO
bloqueia esta tarefa: transcricao verbatim nao resolve sobreposicao de labs, e resolver e
trabalho do diretor, nao seu. Voce so precisa saber que a sobreposicao existe para nao ler o
documento legado como linha nova.

### Escopo

Preparar para a fase `preparada` o UNICO documento marcado `migrar=sim` do lab
`generalizacao_ruido_central`, com prefixo de linhagem **GRC**. Transcricao verbatim: nada e
reescrito, reinterpretado, reclassificado ou renumerado.

As outras **12** linhas deste lab no inventario estao `migrar=nao` (andaimes do loop legado:
LOG_PESQUISA, README, material de `pesquisa/`, script `script_ruido_k_central.py`). Elas nao
entram, e nao ha decisao do dono pendente sobre elas nesta tarefa.

O prefixo **GRC** nao tem uso previo: `research/linhagens/` tem `ccl`, `ces`, `ctb`, `icg`,
`ipr`, `kum`, `lgb`, `mer`, `prp`, `psq` e `shd`, e `propriedade.md` nao registra nenhuma
entidade `GRC-`. Medido nesta montagem.

### Portao de precedencia — percorrido na montagem, e o resultado VINCULA

Busca por constante e termo tecnico exato em `REGISTRY.md`, `STATE.md` e `RETRACTIONS.md` —
nao por tema:

- **`C-091`, confirmado (30/mai):** *"Fatoracao Bipartida do Coeficiente Binomial Central
  binom(2n,n) = A_n B_n; ruido exato C = 1/2 + eta(1/2) = (1-sqrt(2))zeta(1/2) = 1.1048986"*,
  artefato `06_central_binomial_factorization.py`. **E exatamente a lei que o §1 do documento
  reata como premissa** (`ln A_n ~ C sqrt(2n)`, `C ~ 1.1048986`). A ressalva do proprio
  REGISTRY acompanha: a constante e exata (analitica), mas a convergencia **numerica** e
  lenta — `ln A_n / sqrt(2n) ~ 1.14` em `n <= 3M`, confirmacao numerica so a ~4%. Transcrever
  nao apaga a ressalva. `C-091` esta na fase `preparada` em `propriedade.md`, logo
  `obsidian/` e autoritativo e o enunciado entra pelo portador legado `REGISTRY.md`, ja
  congelado no bundle;
- **a generalizacao que o documento propoe JA E a linha da proposta `P-007`**
  (`propostas/P-007_ruido_multinomial_linear/`, artefato da fronteira `F-08`): a hipotese de
  escala linear-aditiva `C_k ~ (k-1)*C` via produto telescopico
  `M_k(n) = prod binom((i+1)n, n)` e o conteudo de `P-007`, hoje absorvida por
  `LAB-P007-LEI-PARABOLICA-R3` (objeto: forma fechada de `C_infinito(theta)` ancorada em
  `C-091`). `F-08` mantem aberto, em "Proximos passos", *"derivar constante de ruido exata
  para C(mn,n)"* — a linha esta viva e a sede e o lab a montante. O documento e o
  PRE-REGISTRO legado dessa linha, nao um resultado inedito e nao uma linha nova;
- **`C-092`, `C-093`, `C-094` — 🟡 sub-R3 (auditoria P-012), mesma fronteira `F-08`:**
  adjacentes, nenhum deles citado pelo documento. Consequencia pratica para voce: a frase
  final do documento invoca um *"Teorema Fundamental da Fatoracao de blocos binomiais"* —
  no REGISTRY **nao existe teorema confirmado com esse nome**; o que ha de confirmado e
  `C-091`, e o que ha de Kummer analitico (`C-093`) esta 🟡 com atribuicao a Kummer
  (1852)/Legendre. Transcreva verbatim e nao promova a frase a teorema;
- **nenhuma retratacao toca a linha:** buscado `multinomial`, `P-007`, `C-091..C-094`,
  `Kummer` em `RETRACTIONS.md` — zero ocorrencias. `R-01`..`R-13` nao tocam ruido de
  carries/multinomial;
- **colisao de notacao, registrada para voce nao cruzar:** `M_k` em `C-082` (REGISTRY) e
  OUTRA quantidade — variancia de extensao multiescala — sem relacao com o multinomial
  `M_k(n)` deste documento. Mesmo simbolo, objeto distinto;
- **termos que NAO aparecem** em `REGISTRY.md`, `STATE.md` nem `RETRACTIONS.md`:
  `C_3`, `C_4`, `C_5`, `C_6` do documento (as constantes empiricas `2.19`, `3.26`, `3.96`,
  `4.92`). Fica registrado que olhei — **ausencia de precedente nao prova originalidade**;
  aqui a presenca de `C-091` + `P-007` ja decidiu a questao.

**Consequencia direta, e ela vincula:** transcrever este documento NAO cria enunciado novo.
Ele entra na fase `preparada` como pre-registro legado da linha `P-007`/`F-08`, o legado
segue autoritativo, e nada nele vira claim ativo. A hipotese de linearidade `C_k ~ (k-1)*C`
permanece **hipotese** — as constantes empiricas do §3 sao fits em `N = 10.000`, sem forma
fechada. Nao promova, nao reclassifique, nao "atualize" o texto para refletir o estado atual
da linha. Em divergencia sobre o que ja foi validado, prevalece a leitura conservadora, que
e a que nao promove.

### Entradas

Congeladas em `arquivos/`: o corpo legado (2.490 bytes),
`research/labs/generalizacao-ruido-central/lab.md`,
`research/governanca/protocolos/migracao-entidade.md`, `research/migracao/MAPEAMENTO-LEGADO.md`,
o nucleo do brain (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) e o perfil normativo.

**CONFLITO REGISTRADO — a lista de trabalho cobre SEIS populacoes, e por isso ela nao pode
ser usada como esta.** `research/migracao/inventario-bruto/fatia-pequena-manual.jsonl` tem 27
linhas e **20** marcadas `migrar=sim`, espalhadas por `obsidian/artigos/`,
`obsidian/engenharia/` e cinco labs. **Uma** delas e deste lab.

Desde `OP-048` a ferramenta recusa lista multi-populacao em vez de misturar em silencio,
entao apontar `--lista` para o arquivo bruto **falha** com a mensagem de populacoes distintas
— nao produz lote errado. Isso nao dispensa a filtragem: e ela que faz a tarefa andar, e
**nao** se resolve passando `--aceitar-multi-populacao true`, que prepararia quatro labs
alheios e dois diretorios de artigos sob o prefixo `GRC`.

**Resolucao pre-registrada, dentro das suas permissoes:** derive a lista filtrada para
`outbox/lista-grc.jsonl` — que esta na allowlist — e aponte `--lista` para ela. Comando
exato, rodado da raiz do repositorio, por `node -e` ou em um `.js` temporario seu:

    const fs = require("fs");
    const origem = "research/migracao/inventario-bruto/fatia-pequena-manual.jsonl";
    const linhas = fs.readFileSync(origem, "utf8").split(/\r?\n/).filter(Boolean)
      .filter((l) => { const o = JSON.parse(l);
        return o.caminho.includes("/generalizacao_ruido_central/") && o.migrar === "sim"; });
    fs.writeFileSync("research/tarefas/T-036/outbox/lista-grc.jsonl", linhas.join("\n") + "\n");
    console.log(linhas.length);

Confira antes de prosseguir — se qualquer um dos tres nao bater, pare e registre achado:

    sha256 de research/migracao/inventario-bruto/fatia-pequena-manual.jsonl (a origem)
    = 2ffaa58fbc5593ac5a1ffb98ddfa0707c8ff0afae325504c40d6ab02de4d3e50   (13125 bytes, 27 linhas)

    sha256 de research/tarefas/T-036/outbox/lista-grc.jsonl (a lista derivada)
    = 03741e1d2c8be17b80cecae4a1b0dc72650ea9bbd3710816ab362532c4e006d1   (463 bytes, 1 linha)

    o comando imprime 1

A linha e copiada verbatim da origem: filtrar nao reescreve nenhum campo. Ela declara
`tipo_documento: formal.modelo_teorico` (termo legado `modelo`), e e esse valor que a
ferramenta grava no front matter do preparado — voce nao escolhe tipo, nem "corrige" para
hipotese: o rotulo veio da classificacao manual do inventario e a reclassificacao canonica e
de revisor, nao sua.

O bundle nao existe para alimentar a ferramenta — ela le o repositorio por caminho, por
contrato. A copia congelada existe para a **conferencia**: e contra ela que se confere corpo
verbatim e digest.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo GRC \
      --lista research/tarefas/T-036/outbox/lista-grc.jsonl \
      --destino research/tarefas/T-036/outbox/linhagens \
      --ator <seu ator>

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve o documento em
`outbox/linhagens/grc/` e o pedido de integracao em `outbox/propriedade-pendente.md`, e **nao
toca** `research/linhagens/` nem `research/migracao/propriedade.md`. Sem `--destino` ela
escreve no canonico — o que este papel nao pode fazer.

O ID e deterministico, foi medido nesta montagem com o proprio `idsUnicos` da ferramenta, e
ja esta na allowlist da outbox:

    GRC-01-modelo-ruido-k-central <- obsidian/labs/generalizacao_ruido_central/01_modelo_ruido_k_central.md

O basename nao casa o padrao de ID local (`B-`, `N-`, `P-`, `exp-`), entao o ID vem do slug
do nome do arquivo — e por isso o `01` inicial sobrevive: nenhum ID historico e renumerado
porque o legado nao numera este documento em serie propria. Se sair diferente, a ferramenta
mudou de comportamento e isso e achado, nao detalhe.

**Medido tambem, para voce nao ler como defeito:** `transcrever()` sobre esta origem devolve
lista **vazia** — o documento nao tem linha de `Status:`, `Nivel:`, `Rigor:`, `Validade:` nem
cabecalho equivalente nas primeiras 80 linhas. O preparado vai dizer *"o original declara:
nada sobre status ou rigor"*, e aqui isso e **verdade conferida**, nao o defeito de
transcricao de menos que `OP-039` registrou. Confira e diga isso no `resultado.md`.

O segundo ato **nao e seu**:
`preparar-linhagem.js aplicar --outbox research/tarefas/T-036/outbox` e ato do
`revisor-integrador`, e e ele quem reverifica a procedencia contra o legado antes de mover
qualquer coisa para a superficie canonica.

### Conflito registrado: onde vai a auditoria

A tarefa exige auditoria de fidelidade registrada, e o destino canonico dela e
`research/migracao/auditorias/` — onde **nenhum papel do fluxo escreve**. **Nao resolva
escrevendo la.** Produza a auditoria em `outbox/auditoria-fidelidade-grc.md`, declarando no
proprio documento o destino canonico pretendido —
`research/migracao/auditorias/grc-preparada-<AAAA-MM-DD>.md`, no padrao de
`ctb-preparada-2026-08-05.md` — para o integrador coloca-la la no segundo ato.

### Permissoes

Pode: ler o bundle; derivar `outbox/lista-grc.jsonl` da lista bruta pelo comando acima; rodar
`preparar-linhagem.js` (ato 1, com `--destino`) e comandos de leitura sobre o caminho que a
lista nomeia; escrever **somente** dentro de `outbox/`.

Nao pode: escrever em `obsidian/`; escrever em `research/linhagens/`,
`research/migracao/propriedade.md` ou `research/migracao/auditorias/`; rodar
`preparar-linhagem.js` sem `--destino`; rodar `preparar-linhagem.js aplicar`; passar
`--aceitar-multi-populacao`; promover claim (a barra e AGENTS.md 2.5 e quem a atravessa e o
`revisor-integrador`); classificar epistemologicamente; renumerar ID historico; avancar a
fase para `validada` ou `migrada`; resolver a sobreposicao entre
`LAB-GENERALIZACAO-RUIDO-CENTRAL` e `LAB-P007-LEI-PARABOLICA-R3` (e do diretor).

### Criterios de aceitacao

1. `outbox/lista-grc.jsonl` derivada com os tres digests/contagens conferidos, e nenhuma
   linha de outra populacao nela — 1 de 1, de `generalizacao_ruido_central`;
2. corpo verbatim conferido (`dest.endsWith(orig)`), 1 de 1, contra a copia congelada em
   `arquivos/`;
3. digest SHA-256 da origem registrado no documento preparado e conferido contra a copia
   congelada — as duas colunas batem ou a entrega para. A origem tem
   `adcffbf209381038b9c3d785b0f846d06492135fa659040d5921227095a8c897`, 2.490 bytes;
4. ID final `GRC-01-modelo-ruido-k-central`, sem renumeracao;
5. **nenhum campo epistemologico atribuido** no front matter alem do `tipo_documento` que a
   propria linha da lista declara: a preparacao transcreve, nao atribui;
6. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`;
7. auditoria de fidelidade em `outbox/auditoria-fidelidade-grc.md`, com o destino canonico
   declarado;
8. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   nomeadamente: o conflito da lista multi-populacao e o que voce fez a respeito; a lista
   vazia de declaracoes transcritas; e que o portao de precedencia ja achou `C-091`
   confirmado (a lei base) e `P-007`/`LAB-P007-LEI-PARABOLICA-R3` (a mesma generalizacao,
   como linha viva a montante), de modo que a transcricao nao afirma novidade.

### Criterio de morte

A tarefa carrega isencao registrada em `tarefa.md`: transcricao verbatim nao testa hipotese,
e a correcao se decide pelo digest conferido na integracao. Nao ha hipotese a falsear, logo
nao ha criterio de morte a pre-registrar, e nao ha estatistica candidata que exigisse modelo
nulo. O que substitui: **qualquer** divergencia de digest ou de corpo interrompe a entrega e
vira achado — parcial silencioso e o defeito, nao a falha.

O teto de contexto foi medido nesta montagem e nao foi atingido: as 36 fontes resolvidas
somam 309.519 bytes, contra teto de 1.000.000. Se tivesse estourado, a saida seria decompor,
nunca truncar.

Use somente o bundle. Nao leia o repositorio alem do que a lista de trabalho nomeia, e nao
escreva fora da outbox. Se faltar contexto, registre a lacuna — nao pesquise por conta
propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | fonte cientifica autoritativa |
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
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e2d66730edf54ef9185202e6aa46b9d3a3ffc1d22dd5f70ba75e28917caea0f1 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | b079eb2df8baac90ce77fa1c4328ad2835fad62405c94429c500c814539ee6cd | Wikilink normativo de research/governanca/papeis/montador-contexto.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | cf723e7fd881a99ffed18b91a436e65730200de6ac9e99d5f798201b1901d769 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | f4b636bb73c02f4d07f957a897dd4eb4d004d66ee7d3670d28e7d1b4e2417dd6 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 2bbb0d51b0b687c4b25a8d6c3a003520157a8ab19a8c9f7cfe8b3eb70400c802 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LEG-GRC-01 | obsidian/labs/generalizacao_ruido_central/01_modelo_ruido_k_central.md | adcffbf209381038b9c3d785b0f846d06492135fa659040d5921227095a8c897 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LAB-GENERALIZACAO-RUIDO-CENTRAL | research/labs/generalizacao-ruido-central/lab.md | 3541fd30e52b2e79fec2d0c525a3e70dd54962a8c5443e2a4bc3d566f354e8de | lab de destino: objeto declarado pelo diretor; registra a sobreposicao com LAB-P007-LEI-PARABOLICA-R3, que o executor precisa conhecer e nao resolver |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 3e82f0c73f71e5e213a17f608702c3f789da51ab562a622fc3f5eb9d80db4e90 | protocolo que define a fase preparada e o que a transcricao pode e nao pode fazer |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/inventario-bruto/fatia-pequena-manual.jsonl | lista de trabalho .jsonl, sem front matter: nao e entidade markdown resolvivel por propriedade e nao pode ser congelada pela montagem. Lida pela ferramenta por caminho; digest registrado nas Instrucoes para conferencia previa. ATENCAO: cobre SEIS populacoes — ver o conflito registrado nas Instrucoes |
| obsidian/artigos/, obsidian/engenharia/ e outros 4 labs (19 linhas migrar=sim na mesma lista) | outras populacoes, escopo de outras tarefas; sao a razao pela qual a lista precisa ser filtrada antes de alimentar preparar-linhagem.js |
| obsidian/labs/generalizacao_ruido_central/ (12 linhas migrar=nao do inventario) | andaimes do loop legado (LOG_PESQUISA, README, material de pesquisa/, script_ruido_k_central.py) classificados migrar=nao; fora do escopo desta tarefa |
| research/evidencias/brain/C-091/evidencia.md | C-091 esta na fase preparada em propriedade.md, logo obsidian/ e autoritativo: o enunciado entra pelo portador legado obsidian/brain/REGISTRY.md, ja congelado. Incluir os dois lados seria dual-write |
| research/labs/p007-lei-parabolica-r3/lab.md e research/evidencias/externas/AUD-ZETA23-impacto-nos-claims.md | ja mediram estas entidades e estao LISTADOS abaixo como referencia, nao incluidos: sao contexto de precedencia, nao insumo da transcricao verbatim |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento feito a mao nesta montagem, por termo exato. Listado, NAO incluido: o executor
> desta tarefa transcreve verbatim e nao precisa destes documentos para isso — precisa saber
> que eles existem, para nao ler a hipotese do legado como achado novo (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/labs/p007-lei-parabolica-r3/lab.md | P-007, C-091 | leitura dirigida da montagem | sede unica da linha do binomial geral: objeto e a forma fechada de C_infinito(theta), ancorada na constante exata de C-091 |
| research/labs/generalizacao-ruido-central/lab.md | P-007, C-091 | leitura dirigida da montagem | lab de destino: registra a sobreposicao com LAB-P007-LEI-PARABOLICA-R3 e preve desfecho `absorvida` (INCLUIDO no bundle como lab de destino) |
| research/evidencias/externas/AUD-ZETA23-impacto-nos-claims.md | C-091 | leitura dirigida da montagem | auditoria externa zeta/23: lista C-091 entre os 17 claims adjacentes, sem rebaixar |
| research/migracao/auditorias/claims-lotes2e3-2026-08-11.md | C-091 | leitura dirigida da montagem | auditoria de migracao: registra que C-091 declara constante exata E convergencia numerica lenta, e que as duas afirmacoes convivem |
