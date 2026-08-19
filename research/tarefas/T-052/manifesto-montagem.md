---
id: montagem:T-052:d07780eb-6d58-4833-b2db-a7d63a2d6f88
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-19
atualizado_em: 2026-08-19
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-052
papel: agente-cientifico
tarefa_sha256: 74c99e524eda35a6ac2e09e65e5af3fc7f7b14bcc71f2286ae0bf4bf9890896c
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-052

## Instrucoes

Ordem direta do dono em 2026-08-15, prioridade 0, furando o teto de 12 tarefas vivas (precedente: T-050). Oportunidade de origem: research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md (OP-105, estado aceita, com criterio declarado e escopo gravado). Medicao que sustenta: research/evidencias/externas/MED-C081-omega-exato-ate-1493.md, regeneravel em 2,2s por research/evidencias/omega-paley-exato.c. PRIMEIRO: reproduza a medicao voce mesmo antes de escrever qualquer coisa (compile e rode os dois modos, inclusive o cross-check sem a reducao arco-transitiva); a tarefa nao e transcrever o numero de outro ator. ESCOPO: (1) texto de R-14 para a secao 3 do REGISTRY, append-only, citando C-078 como origem real do 1,17; (2) substituicao da tabela empirica pela exata; (3) omega(P_p)=O(polylog p) registrado como o claim vivo que sobrevive. NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. A nota de alerta ja posta na celula de C-081 e sinalizacao da secao 2.4 e NAO e a retratacao. Nao tocar C-076 nem C-078: eles mediram o que mediram e estao certos no escopo deles; o defeito e a migracao de escopo entre C-078 e C-081. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

---

### Nota de montagem (montador-contexto, agente-1, 2026-08-19)

Escrita por quem montou, sobre o que a montagem mediu. Nao altera o objetivo nem o escopo
acima — os dois seguem como o dono os gravou em 2026-08-15.

#### 1. Conflito de identificador: `R-14` ja tem tres reivindicantes

O portao de precedencia da secao 2 do papel `montador-contexto` foi rodado por **termo
exato**, e nao por tema (licao de `OP-074` e `OP-093`):

```
grep -rIn -- '\bR-14\b' research legacy
tail -1 legacy/brain/.research/RETRACTIONS.md
```

`RETRACTIONS.md` termina em `R-13`. Nenhum `R-14` foi enactado. Mas **tres** retratacoes
distintas ja reservaram esse numero em prosa:

| reivindicante | objeto | estado |
|---|---|---|
| `P-017` (congelado neste bundle) | duas secoes do preprint *Primorial Hyperplane Geometry* | texto da linha `R-14` **ja redigido**, aguardando aprovacao do dono desde 2026-08-02 |
| `OP-053` (congelada neste bundle) | `C-013` | oportunidade aberta |
| `OP-105` / esta tarefa | `C-081` | o que voce vai escrever |

Registrado como `OP-203`, tambem congelada neste bundle, com `papel_alvo:
revisor-integrador`.

**O que isso muda para voce:** escreva o texto da retratacao de `C-081` como o escopo manda,
e **declare explicitamente que o numero `R-14` esta em disputa** — o ID definitivo nao e
seu para escolher, e sim de quem enacta na superficie canonica. Nao assuma o numero livre,
e nao resolva a disputa por conta propria: `RETRACTIONS.md` e append-only por regra escrita
no proprio arquivo, e ID errado ali nao se corrige depois.

#### 2. `research/evidencias/brain/C-081/evidencia.md` ficou de fora, de proposito

Nao e esquecimento. `propriedade.md` registra `C-081` na fase `preparada`, e nessa fase o
lado autoritativo e o legado (secao 1 do papel `montador-contexto`). O portador autoritativo
do enunciado de `C-081` e `legacy/brain/REGISTRY.md`, que **esta** no bundle como
entidade-nucleo. Incluir tambem o dossie de `research/` seria dual-write. O mesmo vale para
`C-076` e `C-078`: os tres resolvem para o mesmo `REGISTRY.md`. Consta em `## Exclusoes`.

#### 3. O produtor esta congelado, e da para roda-lo

`research/evidencias/omega-paley-exato.c` esta em `bundle/arquivos/`, e e autossuficiente —
nao le arquivo de entrada nenhum. Comandos, do cabecalho do proprio `.c`:

```
gcc -O2 -o omega_paley omega_paley.c -lm
./omega_paley 1493        > exato.csv     (reducao arco-transitiva)
./omega_paley 200 b       > brute.csv     (B&B no grafo inteiro, cross-check)
```

Compilador conferido nesta maquina em 2026-08-19 por `gcc --version`:
`gcc.exe (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0`.

**Permissao explicita:** compile e rode num diretorio temporario **fora** do bundle. O
binario e os `.csv` intermediarios sao trabalho, nao entrega — nao os escreva na `outbox/`,
e nao escreva dentro de `bundle/`. So o que a allowlist da `outbox/` nomeia e entrega.

Congelados junto, porque a tarefa exige medir contra eles e nao contra a lembranca deles:

- `complexity_analysis.js` — a evidencia que `C-081` **cita**. O primeiro criterio de morte
  da tarefa e "alguma execucao dele produzir 1,17 sobre 95 primos";
- `pattern_search.js` — a evidencia de `C-078`, onde o 1,17 de fato mora.

#### 4. Limites desta montagem

- o portao de precedencia da secao 2 e busca por termo, nao prova de originalidade: ele diz
  que `R-14` esta disputado e que `R-15` em diante nao aparece, nao que mais nada exista;
- a tabela `## Registro que ja mediu estas entidades` **lista** documentos; os que valiam
  para esta tarefa foram congelados em `## Arquivos`. Quem nao foi congelado, nao esta no
  bundle — nao o procure no repositorio, registre a lacuna;
- `AGENTS.md` nao pode ser congelado por esta ferramenta (o resolvedor so aceita fonte sob
  `research/` ou raiz legada). O escopo cita a secao 2.5 dele como a barra de promocao: voce
  **nao** a atravessa, e nao precisa do texto para nao atravessar. Se a sua conclusao
  depender de ler `AGENTS.md`, registre a lacuna em vez de reconstrui-lo de memoria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e2d66730edf54ef9185202e6aa46b9d3a3ffc1d22dd5f70ba75e28917caea0f1 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d4ce2958c6c5c1a2b1446dfbfaa343c21eb25e7568b19e6cfde4760cdec85589 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 4e115eae6c177ec711ae809634e3706345c22d245834b12510ea4b912a909e1a | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| MED-C081-omega-exato-ate-1493 | research/evidencias/externas/MED-C081-omega-exato-ate-1493.md | f7548561ac22383281758f574a4fe01b448302c5a63d2137d912308a4a274b11 | medicao que sustenta a retratacao; a tarefa manda reproduzi-la, nao transcreve-la |
| research.evidencias.omega-paley-exato | research/evidencias/omega-paley-exato.c | 27398010a9a4f2aec1a38f365b1ad2bd2285157ee458a7a6143dd92ddd7db2d8 | produtor do numero: compilar e rodar os DOIS modos, inclusive o cross-check -b sem a reducao arco-transitiva |
| OP-105 | research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md | f0dc865d567173164a6659c5ed64fa144356882258272df2b077aecb382014ab | oportunidade de origem, aceita, com criterio e escopo gravados |
| OP-106 | research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md | 22193bcdaafd93041454065035d32684a9c4ade95231db01e4af4591b361f74e | nascida do mesmo achado: por que o rotulo O(log p) e falso por citacao e o que sobrevive |
| OP-203 | research/oportunidades/OP-203-o-id-r-14-tem-tres-reivindicantes-distintos-e-nenhum-enactad.md | 971fb7b825e5fbee0c781d1f434cdf98ef47d44e59f7a3a3c8b6a5430efe3783 | conflito medido nesta montagem: o ID R-14 tem tres reivindicantes |
| OP-053 | research/oportunidades/OP-053-resumo-do-registry-declara-c-013-retratado-por-r-10-mas-a-r-.md | a988c3ff40514ac32c56d4a4634da8a971f0295f790ff0c04e6f259e6d7391f2 | segundo reivindicante de R-14 (C-013) |
| OP-178 | research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md | b45dc612c8c8a82de5852dd073e0218e351d74c9c10452984f1416953b4d3332 | cruzamento do registro: ja mediu C-076, que a tarefa manda NAO tocar |
| LAB-RAMSEY-PALEY-CLIQUE | research/labs/ramsey-paley-clique/lab.md | 2ed0c39a8483a0d6efbb5a540737c64f5aa3b92a0ee075752dcdac3a23f38b54 | lab que ja registrava a fragilidade da amostra dos 95 primos |
| SRC-LAB-RAMSEY-COMPLEXITY-ANALYSIS | legacy/labs_archive/ramsey_paley_clique/src/complexity_analysis.js | c67c2d725db656044f2f58e9104d20ddf466e7726e5ea81f851e4cd79b37abae | evidencia CITADA por C-081; primeiro criterio de morte da tarefa exige roda-la |
| SRC-LAB-RAMSEY-PATTERN-SEARCH | legacy/labs_archive/ramsey_paley_clique/src/pattern_search.js | ee3ee0916f4c7a1a9018f0c3b9ea415339458bc20b322b7f2eafc3bf6f1e3a11 | evidencia de C-078, origem real do 1,17 (tabela P7, 5 primos) |
| SRC-BRAIN-PROPOSTA-P-017 | legacy/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md | 5a55516495610475b64d01d4ad5257d167111c508feec13ad9ce8fb6c6b647f0 | terceiro reivindicante de R-14, com o texto da linha ja redigido (OP-203) |

## Exclusoes

| caminho | motivo |
|---|---|
| research/evidencias/brain/C-081/evidencia.md | dual-write: propriedade.md registra C-081 na fase preparada, logo o lado autoritativo e o legado; o enunciado ja entra por legacy/brain/REGISTRY.md (entidade-nucleo) |
| research/evidencias/brain/C-076/evidencia.md | idem C-081: fase preparada, autoritativo e legacy/brain/REGISTRY.md |
| research/evidencias/brain/C-078/evidencia.md | idem C-081: fase preparada, autoritativo e legacy/brain/REGISTRY.md |
| AGENTS.md | fora do alcance do resolvedor de fontes (so research/ ou raiz legada); citado pelo escopo como barra de promocao, que esta tarefa nao atravessa (OP-176) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/evidencias/externas/MED-C081-omega-exato-ate-1493.md | C-081 | alvo_entidade | Medição — `ω(P_p)` exato para todo primo `p ≡ 1 (mod 4)`, `p ≤ 1493` |
| research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md | C-078, C-081 | titulo | OP-105 — C-081 registra 1,17 como medida de 95 primos mas o valor vem dos 5 primos de C-07 |
| research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md | C-076 | titulo | OP-178 — C-076 registra algoritmo O(p^1.88) marcado condicional sem nomear a condicao, e a |
