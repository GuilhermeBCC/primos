---
id: montagem:T-035:a9cf586f-ce65-4971-848c-4af8728e726f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-14
atualizado_em: 2026-08-14
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-035
papel: montador-contexto
tarefa_sha256: 2f55a1d6b873fa5b528b25ee309d0ec35306e1db53a921fbb174629f8c5a85ed
outbox: [resultado.md, propriedade-pendente.md, auditoria-fidelidade-gea.md, lista-gea.jsonl, linhagens/gea/GEA-01-hipotese-espectral-aneis.md]
outbox_opcional: []
---

# Plano de contexto — T-035

## Instrucoes

Contexto do lab: documento unico — hipotese de extensao do Teorema de Estruturacao Espectral
de `Z` para o anel de inteiros de Gauss `Z[i]`. O lab `LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA`
esta com objeto NAO declarado (a secao de objeto do lab canonico traz o marcador de pendencia
do diretor). Isto nao bloqueia esta tarefa: transcricao verbatim nao precisa do objeto do lab,
e formular objeto e trabalho do diretor, nao seu.

### Escopo

Preparar para a fase `preparada` o UNICO documento marcado `migrar=sim` do lab
`generalizacao_espectral_algebrica`, com prefixo de linhagem **GEA**. Transcricao verbatim:
nada e reescrito, reinterpretado, reclassificado ou renumerado.

Nao ha documento `migrar=talvez` neste lab — os outros 12 arquivos do lab estao classificados
`migrar=nao` (andaimes do loop legado: LOG_PESQUISA, avancos, diario, direcoes, estado,
hipoteses, fila, TEMPLATEs, scratch/README, READMEs). Eles nao entram, e nao ha decisao do dono
pendente sobre eles nesta tarefa.

O prefixo **GEA** nao tem uso previo: `research/linhagens/` tem `ccl`, `ces`, `ctb`, `icg`,
`ipr`, `kum`, `lgb`, `mer`, `prp`, `psq` e `shd`, e `propriedade.md` nao registra nenhuma
entidade `GEA-`. Medido nesta montagem.

### Portao de precedencia — percorrido na montagem, e o resultado VINCULA

Busca por constante e termo tecnico exato em `REGISTRY.md`, `STATE.md` e `RETRACTIONS.md` —
nao por tema:

- **`C-072`, confirmado (26/mai):** *"Produto de Euler espectral generaliza para Z[i]:
  C_spec^{Z[i]} ~ 0.726241 via ramificacao/inercia/decomposicao"*, artefato
  `23_espectral_gauss.py`, tres escalas (M=500, 1000, 2000), erro < 0.002. **Este e exatamente
  o enunciado que o documento a transcrever levanta como hipotese** — o documento termina em
  "Proximos Passos: iremos gerar o grafo de coprimalidade para os inteiros de Gauss...", isto
  e, ele e o PRE-REGISTRO do que `C-072` ja mediu, e nao um resultado inedito;
- **`C-100`, confirmado (16/jul):** limite espectral da coprimalidade, `C_spec ~ 0.67846226`,
  pesos `w_p` = raiz positiva de `w^2+(p-1)w-(p-1)=0`. E literalmente a formula do §1 do
  documento, que o §3 deforma trocando `p` pela norma `N(pi)`;
- **`C-101` e `C-105`, confirmados (16/jul):** estruturacao espectral e limite analitico do gap
  espectral. Adjacentes, mesma fronteira `F-08`;
- **nenhum dos quatro consta de `RETRACTIONS.md`.** As retratacoes `R-01`..`R-13` nao tocam a
  linha espectral de coprimalidade;
- **termos que NAO aparecem** em `REGISTRY.md`, `STATE.md` nem `RETRACTIONS.md`: `Dedekind`,
  `laplaciano`, `autovalor` (a palavra), `ramificado`, `inerte`. Fica registrado que olhei —
  **ausencia de precedente nao prova originalidade**, e aqui a presenca ja decidiu a questao;
- `research/entregas/T-015-f-08.md` ja enquadra `C-072` como a generalizacao dirigida da
  fronteira `F-08`, e `research/evidencias/externas/AUD-ZETA23-impacto-nos-claims.md` lista
  `C-072`, `C-100`, `C-101` e `C-105` entre os 17 claims adjacentes a zeta/RH/GRH sem rebaixar
  nenhum deles. Nenhum dos dois entra no bundle: sao referencia, nao insumo da transcricao —
  estao listados na secao "Registro que ja mediu estas entidades", ao final deste manifesto.

**Consequencia direta, e ela vincula:** transcrever este documento NAO cria enunciado novo. Ele
entra como `investigacao.hipoteses` na fase `preparada`, o legado segue autoritativo, e nada
nele vira claim ativo. Nao promova, nao reclassifique, nao "atualize" o texto para refletir que
`C-072` ja foi confirmado — o corpo sai verbatim, com o "Proximos Passos" no futuro que o
original escreveu. Em divergencia sobre o que ja foi validado, prevalece a leitura conservadora,
que e a que nao promove.

### Entradas

Congeladas em `arquivos/`: o corpo legado (2.850 bytes),
`research/labs/generalizacao-espectral-algebrica/lab.md`,
`research/governanca/protocolos/migracao-entidade.md`, `research/migracao/MAPEAMENTO-LEGADO.md`,
o nucleo do brain (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) e o perfil normativo.

**CONFLITO REGISTRADO — a lista de trabalho cobre SEIS populacoes, e por isso ela nao pode ser
usada como esta.** `research/migracao/inventario-bruto/fatia-pequena-manual.jsonl` tem 27 linhas
e **20** marcadas `migrar=sim`, espalhadas por `obsidian/artigos/`, `obsidian/engenharia/` e
cinco labs (`crivo_tensorial_bridge`, `generalizacao_espectral_algebrica`,
`generalizacao_ruido_central`, `langlands_geometric_bridge`, `_autoavaliacao`). **Uma** delas e
deste lab.

Desde `OP-048` a ferramenta recusa lista multi-populacao em vez de misturar em silencio, entao
apontar `--lista` para o arquivo bruto **falha** com a mensagem de populacoes distintas — nao
produz lote errado. Isso nao dispensa a filtragem: e ela que faz a tarefa andar, e **nao** se
resolve passando `--aceitar-multi-populacao true`, que prepararia quatro labs alheios e dois
diretorios de artigos sob o prefixo `GEA`.

**Resolucao pre-registrada, dentro das suas permissoes:** derive a lista filtrada para
`outbox/lista-gea.jsonl` — que esta na allowlist — e aponte `--lista` para ela. Comando exato,
rodado da raiz do repositorio, por `node -e` ou em um `.js` temporario seu:

    const fs = require("fs");
    const origem = "research/migracao/inventario-bruto/fatia-pequena-manual.jsonl";
    const linhas = fs.readFileSync(origem, "utf8").split(/\r?\n/).filter(Boolean)
      .filter((l) => { const o = JSON.parse(l);
        return o.caminho.includes("/generalizacao_espectral_algebrica/") && o.migrar === "sim"; });
    fs.writeFileSync("research/tarefas/T-035/outbox/lista-gea.jsonl", linhas.join("\n") + "\n");
    console.log(linhas.length);

Confira antes de prosseguir — se qualquer um dos tres nao bater, pare e registre achado:

    sha256 de research/migracao/inventario-bruto/fatia-pequena-manual.jsonl (a origem)
    = 2ffaa58fbc5593ac5a1ffb98ddfa0707c8ff0afae325504c40d6ab02de4d3e50   (13125 bytes, 27 linhas)

    sha256 de research/tarefas/T-035/outbox/lista-gea.jsonl (a lista derivada)
    = f54dc1dd825f42caae9e92b0e5b1f54e68969876ebbd4ebcb15770b0a7f2e454   (490 bytes, 1 linha)

    o comando imprime 1

A linha e copiada verbatim da origem: filtrar nao reescreve nenhum campo. Ela declara
`tipo_documento: investigacao.hipoteses`, e e esse valor que a ferramenta grava no front matter
do preparado — voce nao escolhe tipo.

O bundle nao existe para alimentar a ferramenta — ela le o repositorio por caminho, por
contrato. A copia congelada existe para a **conferencia**: e contra ela que se confere corpo
verbatim e digest.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo GEA \
      --lista research/tarefas/T-035/outbox/lista-gea.jsonl \
      --destino research/tarefas/T-035/outbox/linhagens \
      --ator <seu ator>

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve o documento em
`outbox/linhagens/gea/` e o pedido de integracao em `outbox/propriedade-pendente.md`, e **nao
toca** `research/linhagens/` nem `research/migracao/propriedade.md`. Sem `--destino` ela escreve
no canonico — o que este papel nao pode fazer.

O ID e deterministico, foi medido nesta montagem com o proprio `idsUnicos` da ferramenta, e ja
esta na allowlist da outbox:

    GEA-01-hipotese-espectral-aneis <- obsidian/labs/generalizacao_espectral_algebrica/01_hipotese_espectral_aneis.md

O basename nao casa o padrao de ID local (`B-`, `N-`, `P-`, `exp-`), entao o ID vem do slug do
nome do arquivo — e por isso o `01` inicial sobrevive: nenhum ID historico e renumerado porque
o legado nao numera este documento em serie propria. Se sair diferente, a ferramenta mudou de
comportamento e isso e achado, nao detalhe.

**Medido tambem, para voce nao ler como defeito:** `transcrever()` sobre esta origem devolve
lista **vazia** — o documento nao tem linha de `Status:`, `Nivel:`, `Rigor:`, `Validade:` nem
cabecalho equivalente nas primeiras 80 linhas. O preparado vai dizer *"o original declara: nada
sobre status ou rigor"*, e aqui isso e **verdade conferida**, nao o defeito de transcricao de
menos que `OP-039` registrou. Confira e diga isso no `resultado.md`.

O segundo ato **nao e seu**:
`preparar-linhagem.js aplicar --outbox research/tarefas/T-035/outbox` e ato do
`revisor-integrador`, e e ele quem reverifica a procedencia contra o legado antes de mover
qualquer coisa para a superficie canonica.

### Conflito registrado: onde vai a auditoria

A tarefa exige auditoria de fidelidade registrada, e o destino canonico dela e
`research/migracao/auditorias/` — onde **nenhum papel do fluxo escreve**. **Nao resolva
escrevendo la.** Produza a auditoria em `outbox/auditoria-fidelidade-gea.md`, declarando no
proprio documento o destino canonico pretendido —
`research/migracao/auditorias/gea-preparada-<AAAA-MM-DD>.md`, no padrao de
`ctb-preparada-2026-08-05.md` — para o integrador coloca-la la no segundo ato.

### Permissoes

Pode: ler o bundle; derivar `outbox/lista-gea.jsonl` da lista bruta pelo comando acima; rodar
`preparar-linhagem.js` (ato 1, com `--destino`) e comandos de leitura sobre o caminho que a
lista nomeia; escrever **somente** dentro de `outbox/`.

Nao pode: escrever em `obsidian/` (461 hashes registrados e 374 entidades certificadas contra
eles); escrever em `research/linhagens/`, `research/migracao/propriedade.md` ou
`research/migracao/auditorias/`; rodar `preparar-linhagem.js` sem `--destino`; rodar
`preparar-linhagem.js aplicar`; passar `--aceitar-multi-populacao`; promover claim (a barra e
AGENTS.md 2.5 e quem a atravessa e o `revisor-integrador`); classificar epistemologicamente;
renumerar ID historico; avancar a fase para `validada` ou `migrada`; formular o objeto do lab
(e do diretor).

### Criterios de aceitacao

1. `outbox/lista-gea.jsonl` derivada com os tres digests/contagens conferidos, e nenhuma linha
   de outra populacao nela — 1 de 1, de `generalizacao_espectral_algebrica`;
2. corpo verbatim conferido (`dest.endsWith(orig)`), 1 de 1, contra a copia congelada em
   `arquivos/`;
3. digest SHA-256 da origem registrado no documento preparado e conferido contra a copia
   congelada — as duas colunas batem ou a entrega para. A origem tem
   `a8c84f9410a00423ea4f63c713daf2014e1f8ca17e256a31a60fbb7b6fc99a15`, 2.850 bytes;
4. ID final `GEA-01-hipotese-espectral-aneis`, sem renumeracao;
5. **nenhum campo epistemologico atribuido** no front matter: a preparacao transcreve, nao
   atribui;
6. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`;
7. auditoria de fidelidade em `outbox/auditoria-fidelidade-gea.md`, com o destino canonico
   declarado;
8. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   nomeadamente: o conflito da lista multi-populacao e o que voce fez a respeito; a lista vazia
   de declaracoes transcritas; e que o portao de precedencia ja achou `C-072` confirmado
   cobrindo a hipotese deste documento, de modo que a transcricao nao afirma novidade.

### Criterio de morte

A tarefa carrega isencao registrada em `tarefa.md`: transcricao verbatim nao testa hipotese, e a
correcao se decide pelo digest conferido na integracao. Nao ha hipotese a falsear, logo nao ha
criterio de morte a pre-registrar, e nao ha estatistica candidata que exigisse modelo nulo. O
que substitui: **qualquer** divergencia de digest ou de corpo interrompe a entrega e vira
achado — parcial silencioso e o defeito, nao a falha.

O teto de contexto foi medido nesta montagem e nao foi atingido: as 36 fontes resolvidas somam
307.702 bytes, contra teto de 1.000.000. Se tivesse estourado, a saida seria decompor, nunca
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
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | b9145456e8f80026cbecd471e2c395108c7d3f3b8f9a084d86f8e225764620f2 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | e29371097107240abc8eae1d68a9067eae3bf2535bb29b06ad9db779d2be7a1b | Wikilink normativo de research/governanca/papeis/montador-contexto.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | cf723e7fd881a99ffed18b91a436e65730200de6ac9e99d5f798201b1901d769 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 0203c88dbd598d27973f4f82f6567dd0dbb8804bf38026a98cc23f4e74212406 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 2bbb0d51b0b687c4b25a8d6c3a003520157a8ab19a8c9f7cfe8b3eb70400c802 | Wikilink normativo de research/governanca/papeis/planejador.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LEG-GEA-01 | obsidian/labs/generalizacao_espectral_algebrica/01_hipotese_espectral_aneis.md | a8c84f9410a00423ea4f63c713daf2014e1f8ca17e256a31a60fbb7b6fc99a15 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA | research/labs/generalizacao-espectral-algebrica/lab.md | 590663c41df53059b98fa7e2cca24607dd39aca6cba5261d851e02653c719933 | lab de destino: objeto ainda nao declarado, e isso e do diretor, nao desta tarefa |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 3e82f0c73f71e5e213a17f608702c3f789da51ab562a622fc3f5eb9d80db4e90 | protocolo que define a fase preparada e o que a transcricao pode e nao pode fazer |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/inventario-bruto/fatia-pequena-manual.jsonl | lista de trabalho .jsonl, sem front matter: nao e entidade markdown resolvivel por propriedade e nao pode ser congelada pela montagem. Lida pela ferramenta por caminho; digest registrado nas Instrucoes para conferencia previa. ATENCAO: cobre SEIS populacoes — ver o conflito registrado nas Instrucoes |
| obsidian/artigos/, obsidian/engenharia/ e outros 4 labs (19 linhas migrar=sim na mesma lista) | outras populacoes, escopo de outras tarefas; sao a razao pela qual a lista precisa ser filtrada antes de alimentar preparar-linhagem.js |
| obsidian/labs/generalizacao_espectral_algebrica/ (12 arquivos migrar=nao de _mecanico.jsonl) | andaimes do loop legado (LOG_PESQUISA, avancos, diario, direcoes, estado, hipoteses, fila, TEMPLATEs, scratch/README, READMEs) classificados migrar=nao por nome; fora do escopo desta tarefa |
| research/evidencias/brain/C-072/evidencia.md | C-072 esta na fase preparada em propriedade.md, logo obsidian/ e autoritativo: o enunciado entra pelo portador legado obsidian/brain/REGISTRY.md, ja congelado. Incluir os dois lados seria dual-write |
| research/entregas/T-015-f-08.md e research/evidencias/externas/AUD-ZETA23-impacto-nos-claims.md | ja mediram estas entidades e estao LISTADOS abaixo como referencia, nao incluidos: sao contexto de precedencia, nao insumo da transcricao verbatim |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento feito a mao nesta montagem, por termo exato. Listado, NAO incluido: o executor
> desta tarefa transcreve verbatim e nao precisa destes documentos para isso — precisa saber
> que eles existem, para nao ler a hipotese do legado como achado novo (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/entregas/T-015-f-08.md | C-072 | leitura dirigida da montagem | F-08: a fronteira ja enquadra C-072 como a generalizacao dirigida para Z[i] |
| research/evidencias/externas/AUD-ZETA23-impacto-nos-claims.md | C-072, C-100, C-101, C-105 | leitura dirigida da montagem | auditoria externa zeta/23: lista os quatro entre os 17 claims adjacentes, sem rebaixar nenhum |
| research/oportunidades/OP-012-f-08-tem-7-claims-na-espinha-e-nenhum-documento-de-fronteira.md | C-072 | leitura dirigida da montagem | OP-012: F-08 tem 7 claims na espinha e nenhum documento de fronteira |
