---
id: montagem:T-037:e8abdc21-ba8a-49d7-9cc1-7b38b68ef6c0
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-15
atualizado_em: 2026-08-15
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-037
papel: montador-contexto
tarefa_sha256: b22bc06cc4d4facc3bb4c560a5000e964ff6ef04faf9df780348aabd826f79cc
outbox: [resultado.md, propriedade-pendente.md, auditoria-fidelidade-stv-s1.md, linhagens/stv/STV-prova-composicao-j-2u-v1.md, linhagens/stv/STV-prova-fibras-discriminante-ab-v1.md, linhagens/stv/STV-prova-monomios-t5-g1-g2-v1.md, linhagens/stv/STV-prova-monomios-t5-g3-v1.md]
outbox_opcional: []
---

# Plano de contexto — T-037

## Instrucoes

Contexto do lote: T-001 (linhagem inteira) mediu bundle minimo de 1.051.945 bytes contra
teto de 1.000.000, foi bloqueada e cancelada (OP-016); esta tarefa e o lote **s1-provas**,
um dos 5 em que T-001 foi decomposta, um por arquivo-fonte do inventario. OP-016 foi
encerrada em 2026-08-14 com a medicao por lote: s1-provas cabe com folga, e a medicao desta
montagem confirma — ver Criterio de morte abaixo.

### Escopo

Preparar para a fase `preparada` os **4** documentos `migrar=sim` do lote
`sato-s1-provas.jsonl`, com prefixo de linhagem **STV**. Transcricao verbatim: nada e
reescrito, reinterpretado, reclassificado ou renumerado.

Os outros **86** documentos do lote estao `migrar=talvez` e **dependem de decisao do dono**
— eles NAO se preparam nesta tarefa. A ferramenta filtra `migrar=sim` sozinha; voce nao
decide sobre os `talvez`, e o `resultado.md` deve declarar que os 86 ficaram fora por
pendencia de decisao, nao por esquecimento. Detalhe medido nesta montagem, para o dono ter
diante de si na decisao: **8** dos 86 `talvez` estao classificados na populacao `morto` do
inventario (78 na `cientifico`). Registre isso; nao resolva.

O prefixo **STV** nao tem uso previo: `research/linhagens/` tem `ccl`, `ces`, `ctb`, `icg`,
`ipr`, `kum`, `lgb`, `mer`, `prp`, `psq` e `shd`, e `propriedade.md` nao registra nenhuma
entidade `STV-`. Medido nesta montagem. O mesmo prefixo vale para os lotes irmaos
(T-038..T-041): quem montar aqueles bundles deve reusar STV, nao inventar outro.

### O risco principal: R-13 — separar o que caiu do que sobreviveu

A linhagem tem um R3 retratado: **R-13** (`RETRACTIONS.md`, congelado no bundle) retratou a
formula "exata" `3*c5(Gamma) - 2*O256 + 10*O11 = 3p^5 - 315p^3 + 14712p - 43560` por erro
semantico — a orbita `0_rep0x0_sz1` e `T[0]`, nao `c5(Gamma)`, e `O256`/`O11` sao polinomios
puros em `p`, logo a identidade e formal em `Z[p]` e sem conteudo aritmetico. O lab de
destino repete isso em "Tecnicas descartadas" (congelado no bundle).

**Medido nesta montagem, arquivo a arquivo, por termo exato** (`c5(Gamma)`, `O256`, `O11`,
`14712`, `43560`): **nenhuma das 4 provas usa a identidade retratada.** A unica adjacencia e
`prova_composicao_j_2u_v1.md`, linha ~132, que cita a rota `c_5/T_5 -> c_6/W_3` como
**gargalo futuro** — mencao de rota, nao dependencia da formula. Confira essa linha na sua
execucao e diga no `resultado.md` que conferiu. Se voce encontrar dependencia que esta
montagem nao viu, isso e achado bloqueante: pare e registre, nao transcreva por cima.

### Portao de precedencia — percorrido na montagem, e o resultado VINCULA

Busca por constante e termo tecnico exato em `REGISTRY.md`, `STATE.md` e `RETRACTIONS.md`:

- **`C-075`, confirmado (24/mai):** formula fechada de `c5(P_p)` via Frobenius de curvas de
  Legendre, com `T5 = soma chi(x) a_x^2`, 147/147 primos. As 4 provas deste lote (monomios
  do bloco T5, orbitas G1/G2/G3, composicao de elos, fibras do discriminante) sao a camada
  formal DA MESMA LINHA — transcreve-las nao afirma novidade nem re-demonstra C-075;
- **`C-074`, `C-076`..`C-089`, `C-095`..`C-099` (F-09):** fronteira viva, "derivar c6 via
  formas modulares peso 3" segue aberto nos Proximos passos — a rota que a prova de
  composicao cita como gargalo futuro e exatamente essa, e continua aberta;
- **`C-097` tem parecer critico bloqueante aberto** (retrospectiva de 2026-08-14): nao e
  insumo desta transcricao, mas o executor nao deve apoiar nenhuma afirmacao em C-097
  enquanto o parecer estiver aberto;
- **`R-13` e a unica retratacao que toca a linhagem** — tratada na secao acima. Nenhuma
  outra retratacao de `R-01`..`R-13` cita sato/clique/T5/monomios;
- os documentos declaram status interno (`R3`, `Proposicao demonstrada`) — isso e
  **declaracao do original**, transcrita como declaracao; nao e validacao canonica, e a
  fase `preparada` nao a converte em claim.

**Consequencia direta, e ela vincula:** transcrever estas provas NAO cria enunciado novo nem
promove R3. Elas entram na fase `preparada` como camada formal da linha C-075/F-09, o legado
segue autoritativo, e nada nelas vira claim ativo. Em divergencia sobre o que ja foi
validado, prevalece a leitura conservadora, que e a que nao promove.

### Entradas

Congeladas em `arquivos/`: os 4 corpos legados (18.778 bytes ao todo),
`research/labs/sato-tate-vertical-cliques/lab.md` (com as Tecnicas descartadas/R-13),
`research/governanca/protocolos/migracao-entidade.md`, `research/migracao/MAPEAMENTO-LEGADO.md`,
o nucleo do brain (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md` — a linha R-13 esta aqui) e o
perfil normativo.

A lista de trabalho `research/migracao/inventario-bruto/sato-s1-provas.jsonl` **ja e deste
lote e de populacao unica no filtro que importa**: a checagem OP-048 da ferramenta roda
depois de filtrar `migrar=sim` e agrupa pelo prefixo de caminho — os 4 `sim` vem todos de
`obsidian/labs/sato_tate_vertical_cliques/`, entao a lista passa direta, sem filtragem e sem
`--aceitar-multi-populacao`. Medido nesta montagem. Confira antes de rodar:

    sha256 de research/migracao/inventario-bruto/sato-s1-provas.jsonl
    = ec3ca1800a4d20f6267b2c9f4ddf4c3702d6e9d7d95f1bfaee374fe61f0b1c3c   (56853 bytes, 90 linhas: 4 sim, 86 talvez)

A lista nao pode ser congelada pela montagem (.jsonl sem front matter, nao e entidade
resolvivel por propriedade); a ferramenta a le por caminho, por contrato. As copias
congeladas dos 4 corpos existem para a **conferencia**: e contra elas que se confere corpo
verbatim e digest.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo STV \
      --lista research/migracao/inventario-bruto/sato-s1-provas.jsonl \
      --destino research/tarefas/T-037/outbox/linhagens \
      --ator <seu ator>

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve os documentos em
`outbox/linhagens/stv/` e o pedido de integracao em `outbox/propriedade-pendente.md`, e
**nao toca** `research/linhagens/` nem `research/migracao/propriedade.md`. Sem `--destino`
ela escreve no canonico — o que este papel nao pode fazer.

Os IDs sao deterministicos, foram medidos nesta montagem com o proprio `idsUnicos` da
ferramenta, e ja estao na allowlist da outbox:

    STV-prova-composicao-j-2u-v1        <- teorias/prova_composicao_j_2u_v1.md
    STV-prova-fibras-discriminante-ab-v1 <- teorias/prova_fibras_discriminante_AB_v1.md
    STV-prova-monomios-t5-g1-g2-v1      <- teorias/prova_monomios_t5_g1_g2_v1.md
    STV-prova-monomios-t5-g3-v1         <- teorias/prova_monomios_t5_g3_v1.md

Os basenames nao casam o padrao de ID local (`B-`, `N-`, `P-`, `exp-`), entao os IDs vem do
slug do nome do arquivo — nenhum ID historico e renumerado. Se sair diferente, a ferramenta
mudou de comportamento e isso e achado, nao detalhe.

**Medido tambem:** `transcrever()` sobre as 4 origens devolve declaracoes — **2, 3, 2 e 2**
linhas respectivamente (na ordem da tabela acima). Diferente de lotes anteriores, estes
originais DECLARAM status (`R3`, `Proposicao demonstrada`). O preparado transcreve essas
declaracoes como declaracoes do original; confira as contagens e diga no `resultado.md` que
nenhuma declaracao foi perdida (OP-039) nem promovida a validacao canonica.

O segundo ato **nao e seu**:
`preparar-linhagem.js aplicar --outbox research/tarefas/T-037/outbox` e ato do
`revisor-integrador`, e e ele quem reverifica a procedencia contra o legado antes de mover
qualquer coisa para a superficie canonica.

### Conflito registrado: onde vai a auditoria

A tarefa exige auditoria de fidelidade registrada, e o destino canonico dela e
`research/migracao/auditorias/` — onde **nenhum papel do fluxo escreve**. **Nao resolva
escrevendo la.** Produza a auditoria em `outbox/auditoria-fidelidade-stv-s1.md`, declarando
no proprio documento o destino canonico pretendido —
`research/migracao/auditorias/stv-s1-preparada-<AAAA-MM-DD>.md`, no padrao de
`ctb-preparada-2026-08-05.md` — para o integrador coloca-la la no segundo ato.

### Permissoes

Pode: ler o bundle; rodar `preparar-linhagem.js` (ato 1, com `--destino`) e comandos de
leitura sobre os caminhos que a lista nomeia; escrever **somente** dentro de `outbox/`.

Nao pode: escrever em `obsidian/`; escrever em `research/linhagens/`,
`research/migracao/propriedade.md` ou `research/migracao/auditorias/`; rodar
`preparar-linhagem.js` sem `--destino`; rodar `preparar-linhagem.js aplicar`; passar
`--aceitar-multi-populacao`; decidir o destino dos 86 `talvez` (e do dono); promover claim
(a barra e AGENTS.md 2.5 e quem a atravessa e o `revisor-integrador`); classificar
epistemologicamente; renumerar ID historico; avancar a fase para `validada` ou `migrada`;
apoiar afirmacao em `C-097` enquanto o parecer bloqueante estiver aberto.

### Criterios de aceitacao

1. 4 documentos preparados em `outbox/linhagens/stv/`, IDs exatamente os 4 pre-medidos
   acima, sem renumeracao;
2. corpo verbatim conferido (`dest.endsWith(orig)`), 4 de 4, contra as copias congeladas em
   `arquivos/`;
3. digest SHA-256 de cada origem registrado no documento preparado e conferido contra a
   copia congelada — qualquer divergencia para a entrega. Origens:
   `prova_composicao_j_2u_v1.md` 97d33199d6d6a8e3 (6.109 B),
   `prova_fibras_discriminante_AB_v1.md` f03ac55118f18267 (1.584 B),
   `prova_monomios_t5_g1_g2_v1.md` 1c6b36cfa91d2db9 (5.597 B),
   `prova_monomios_t5_g3_v1.md` 7b8a5aaa6a2dd4be (5.488 B) — prefixos de 16 hex; o digest
   integral esta na tabela de Arquivos deste manifesto e nas copias congeladas;
4. declaracoes transcritas conferidas: 2, 3, 2 e 2 — nem perdidas (OP-039), nem promovidas;
5. **nenhum campo epistemologico atribuido** no front matter alem do `tipo_documento` que a
   propria linha da lista declara (`formal.prova`): a preparacao transcreve, nao atribui;
6. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`; os 86 `talvez` intocados;
7. auditoria de fidelidade em `outbox/auditoria-fidelidade-stv-s1.md`, com o destino
   canonico declarado;
8. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   nomeadamente: que R-13 foi conferida arquivo a arquivo e nenhuma das 4 provas depende da
   identidade retratada (com a linha da rota em `prova_composicao_j_2u_v1.md` apontada); que
   os 86 `talvez` (8 em populacao `morto`) aguardam decisao do dono; e que o portao de
   precedencia ja achou C-075 confirmado cobrindo a linha, de modo que a transcricao nao
   afirma novidade.

### Criterio de morte

`tarefa.md` pre-registra: se o bundle deste lote ultrapassar 1.000.000 bytes textuais na
montagem, a tarefa falha por criterio de morte propria e a oportunidade se registra com o
novo tamanho. **Medido nesta montagem: nao disparou.** As 39 fontes resolvidas somam
327.205 bytes — 33% do teto, coerente com a projecao de OP-016 (702.123 contava tambem os
86 corpos `talvez`, que nao entram porque nao se preparam nesta tarefa). A isencao de
criterio de morte da execucao permanece: transcricao verbatim nao testa hipotese; qualquer
divergencia de digest ou de corpo interrompe a entrega e vira achado — parcial silencioso e
o defeito, nao a falha.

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
| LEG-STV-PROVA-COMPOSICAO-J-2U | obsidian/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md | 97d33199d6d6a8e341a3f4ee1fb29acdd1b1b6101fc4f00e36b2f7362750e21e | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-PROVA-FIBRAS-AB | obsidian/labs/sato_tate_vertical_cliques/teorias/prova_fibras_discriminante_AB_v1.md | f03ac55118f182679b36bfcf9a0d5c7683bd23039e9e528e0a3ec922bad9d843 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-PROVA-T5-G1-G2 | obsidian/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g1_g2_v1.md | 1c6b36cfa91d2db9826c414c8c4c1c39db6fe454c889fbb060715482cb436af7 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-PROVA-T5-G3 | obsidian/labs/sato_tate_vertical_cliques/teorias/prova_monomios_t5_g3_v1.md | 7b8a5aaa6a2dd4bed36d964a659b2af64dc5140e8a67685808e5a14b5aaeed36 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LAB-SATO-TATE-VERTICAL-CLIQUES | research/labs/sato-tate-vertical-cliques/lab.md | 344041a8907d2e38c3893a31951b3d82d73669b4e8bea9cbefbc9529912f0329 | lab de destino: contem Tecnicas descartadas com a R-13, que o executor precisa conhecer para separar o que caiu do que sobreviveu |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 3e82f0c73f71e5e213a17f608702c3f789da51ab562a622fc3f5eb9d80db4e90 | protocolo que define a fase preparada e o que a transcricao pode e nao pode fazer |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/inventario-bruto/sato-s1-provas.jsonl | lista de trabalho .jsonl, sem front matter: nao e entidade resolvivel por propriedade e nao pode ser congelada. Lida pela ferramenta por caminho; digest registrado nas Instrucoes. Populacao unica no filtro OP-048 (os 4 sim vem do mesmo lab), passa direta |
| 86 documentos migrar=talvez do lote (78 populacao cientifico, 8 morto) | dependem de decisao do dono; a ferramenta os ignora (filtra migrar=sim) e o resultado.md deve declara-los como pendencia, nao como cobertos |
| obsidian/labs/sato_tate_vertical_cliques/ demais arquivos | fora do lote s1-provas; escopo dos lotes irmaos T-038..T-041 (OP-016) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
