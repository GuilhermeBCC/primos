---
id: montagem:T-038:cbfa3553-ea8a-4955-9e73-4397fe3f90b5
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-15
atualizado_em: 2026-08-15
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-038
papel: montador-contexto
tarefa_sha256: 7f0a5a0df227697e6d1a3d74f85715686eb33665abd245b331a4f2a9269f6a33
outbox: [resultado.md, propriedade-pendente.md, auditoria-fidelidade-stv-s2.md, linhagens/stv/STV-auditoria-agregados-corrigidos-triviais-v1.md, linhagens/stv/STV-auditoria-beta-fronteira-degenerada-3f2-u-v1.md, linhagens/stv/STV-auditoria-beta-rota-dixon-greene-v1.md, linhagens/stv/STV-auditoria-cancelamento-grau7-grau8-multi-primos-v1.md, linhagens/stv/STV-auditoria-cancelamento-grau8-cauda-p41-v1.md, linhagens/stv/STV-auditoria-congruencia-contagens-padroes-e7-e8-v1.md, linhagens/stv/STV-auditoria-constancia-orbital-p41-sem-baseline-grau.md, linhagens/stv/STV-auditoria-falha-p41-sem-baseline-grau7-v1.md, linhagens/stv/STV-auditoria-promocao-s512-c3-k5-v1.md, linhagens/stv/STV-auditoria-split-irred-selberg-j-v1.md, linhagens/stv/STV-auditoria-vetor-dominante-sem-baseline-grau7-v1.md, linhagens/stv/STV-auditoria-vetores-recorrentes-sem-baseline-grau7-v.md, linhagens/stv/STV-diagnostico-nucleos-residuais-grau34-v1-beta.md, linhagens/stv/STV-diagnostico-quinticas-tamanho48-c4-gamma-v1.md, linhagens/stv/STV-diagnostico-setimas-tamanho12-c4-gamma-v1.md, linhagens/stv/STV-diagnostico-setimas-tamanho24-c4-gamma-v1.md, linhagens/stv/STV-diagnostico-setimas-tamanho48-c4-gamma-v1.md, linhagens/stv/STV-diagnostico-setimas-tamanho8-c4-gamma-v1.md, linhagens/stv/STV-diagnostico-sexticas-pequenas-c4-gamma-v1.md, linhagens/stv/STV-diagnostico-sexticas-tamanho12-c4-gamma-v1.md, linhagens/stv/STV-diagnostico-sexticas-tamanho24-c4-gamma-v1.md, linhagens/stv/STV-diagnostico-traco-cubico-representante-legendre-v1.md]
outbox_opcional: []
---

# Plano de contexto — T-038

## Instrucoes

Contexto do lote: T-001 (linhagem inteira) mediu bundle minimo acima do teto de 1.000.000
bytes, foi bloqueada e cancelada (OP-016); esta tarefa e o lote **s2-auditoria**, um dos 5
em que T-001 foi decomposta. OP-016 foi encerrada em 2026-08-14 com a medicao por lote:
s2-auditoria cabe com folga, e a medicao desta montagem confirma — ver Criterio de morte.
O lote irmao s1-provas ja foi montado (T-037, prefixo STV) — **este lote reusa o mesmo
prefixo STV**, como o manifesto de T-037 vinculou.

### Escopo

Preparar para a fase `preparada` os **22** documentos `migrar=sim` do lote
`sato-s2-auditoria.jsonl`, com prefixo de linhagem **STV**. Transcricao verbatim: nada e
reescrito, reinterpretado, reclassificado ou renumerado. Sao relatorios internos de
validacao e diagnostico do lab (20 `avaliacao.relatorio_validacao`, 1 `avaliacao.auditoria`,
1 `formal.derivacao` — tipos declarados pelas linhas da lista; a ferramenta grava o que a
linha declara e voce nao escolhe tipo).

Os outros **8** documentos do lote estao `migrar=talvez` (todos na populacao `cientifico`) e
**dependem de decisao do dono** — NAO se preparam nesta tarefa. O `resultado.md` deve
declara-los como pendencia de decisao, nao como cobertos.

### O risco principal: R-13 — separar o que caiu do que sobreviveu

A linhagem tem um R3 retratado: **R-13** (`RETRACTIONS.md`, congelado no bundle) retratou a
formula "exata" `3*c5(Gamma) - 2*O256 + 10*O11 = 3p^5 - 315p^3 + 14712p - 43560` por erro
semantico. O lab de destino repete isso em "Tecnicas descartadas" (congelado no bundle).

**Medido nesta montagem, arquivo a arquivo, por termo exato** (`c5(Gamma)`, `O256`, `O11`,
`14712`, `43560`, `3p^5`): **nenhum dos 22 documentos cita a identidade retratada** — zero
ocorrencias na varredura. Estes relatorios auditam outras rotas do lab (cancelamentos de
grau 7/8, constancia orbital em p=41, diagnosticos c4/gamma, rota Dixon-Greene). Se voce
encontrar dependencia que esta montagem nao viu, isso e achado bloqueante: pare e registre,
nao transcreva por cima.

### Portao de precedencia — percorrido na montagem, e o resultado VINCULA

Mesma fronteira do lote s1 (manifesto de T-037), e o resultado vale aqui:

- **`C-075`, confirmado:** formula fechada de `c5(P_p)` via Frobenius; a linha destes
  relatorios (T5/c5, orbitas, graus 7/8) e a MESMA — transcrever nao afirma novidade;
- **`C-097` tem parecer critico bloqueante aberto:** nao e insumo desta transcricao, mas o
  executor nao deve apoiar nenhuma afirmacao em C-097 enquanto o parecer estiver aberto;
- **`R-13` e a unica retratacao que toca a linhagem** — tratada acima, zero ocorrencias;
- os documentos declaram status interno (`beta`, `validado`, etc.) — **declaracao do
  original**, transcrita como declaracao; nao e validacao canonica.

**Consequencia direta, e ela vincula:** transcrever estes relatorios NAO cria enunciado novo
nem promove status interno. Eles entram na fase `preparada` como camada de auditoria da
linha C-075/F-09, o legado segue autoritativo, e nada neles vira claim ativo. Em divergencia
sobre o que ja foi validado, prevalece a leitura conservadora, que e a que nao promove.

### Entradas

Congeladas em `arquivos/`: os 22 corpos legados (62.645 bytes ao todo),
`research/labs/sato-tate-vertical-cliques/lab.md` (com as Tecnicas descartadas/R-13),
`research/governanca/protocolos/migracao-entidade.md`, `research/migracao/MAPEAMENTO-LEGADO.md`,
o nucleo do brain (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) e o perfil normativo.

A lista de trabalho `research/migracao/inventario-bruto/sato-s2-auditoria.jsonl` passa
direta na checagem OP-048: os 22 `sim` vem todos de
`obsidian/labs/sato_tate_vertical_cliques/`. Medido nesta montagem. Confira antes de rodar:

    sha256 de research/migracao/inventario-bruto/sato-s2-auditoria.jsonl
    = 0b7311765bf1148a5aab4907e951d81c51df3cc960d541de404b2aa508246083   (16708 bytes, 30 linhas: 22 sim, 8 talvez)

A lista nao pode ser congelada pela montagem (.jsonl sem front matter); a ferramenta a le
por caminho, por contrato. As copias congeladas dos 22 corpos existem para a
**conferencia**: e contra elas que se confere corpo verbatim e digest.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo STV \
      --lista research/migracao/inventario-bruto/sato-s2-auditoria.jsonl \
      --destino research/tarefas/T-038/outbox/linhagens \
      --ator <seu ator>

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve em
`outbox/linhagens/stv/` e o pedido de integracao em `outbox/propriedade-pendente.md`, e
**nao toca** o canonico. Sem `--destino` ela escreve no canonico — o que este papel nao
pode fazer.

Os 22 IDs sao deterministicos, foram medidos nesta montagem com o proprio `idsUnicos` da
ferramenta, e ja estao na allowlist da outbox (a lista completa E a allowlist do
`outbox/MANIFESTO.md`). **Tres deles saem truncados no limite de 50 caracteres do slug — e
isso e o comportamento deterministico da ferramenta, pre-registrado aqui, nao um defeito:**

    STV-auditoria-constancia-orbital-p41-sem-baseline-grau   (perde o sufixo "7-v1")
    STV-auditoria-vetores-recorrentes-sem-baseline-grau7-v   (perde o sufixo "1")
    STV-diagnostico-traco-cubico-representante-legendre-v1   (perde o sufixo "-beta")

Os basenames nao casam o padrao de ID local (`B-`, `N-`, `P-`, `exp-`), entao os IDs vem do
slug do nome do arquivo — nenhum ID historico e renumerado. Se qualquer ID sair diferente
dos 22 da allowlist, a ferramenta mudou de comportamento e isso e achado, nao detalhe.

**Medido tambem:** `transcrever()` sobre as 22 origens devolve **62** declaracoes ao todo —
3 por arquivo na maioria, com estas excecoes: `auditoria_beta_fronteira_degenerada_3f2_U_v1`
devolve 2, e `auditoria_split_irred_selberg_j_v1` devolve **0** (o original nao declara
status/rigor em cabecalho nas primeiras 80 linhas — verdade conferida, nao o defeito
OP-039). Confira as contagens e diga no `resultado.md` que nenhuma declaracao foi perdida
nem promovida a validacao canonica.

O segundo ato **nao e seu**: `preparar-linhagem.js aplicar` e ato do `revisor-integrador`.

### Conflito registrado: onde vai a auditoria

Produza a auditoria de fidelidade em `outbox/auditoria-fidelidade-stv-s2.md`, declarando o
destino canonico pretendido — `research/migracao/auditorias/stv-s2-preparada-<AAAA-MM-DD>.md`
— para o integrador coloca-la la no segundo ato. **Nao escreva** em
`research/migracao/auditorias/`.

### Permissoes

Pode: ler o bundle; rodar `preparar-linhagem.js` (ato 1, com `--destino`) e comandos de
leitura sobre os caminhos que a lista nomeia; escrever **somente** dentro de `outbox/`.

Nao pode: escrever em `obsidian/`; escrever em `research/linhagens/`,
`research/migracao/propriedade.md` ou `research/migracao/auditorias/`; rodar
`preparar-linhagem.js` sem `--destino`; rodar `preparar-linhagem.js aplicar`; passar
`--aceitar-multi-populacao`; decidir o destino dos 8 `talvez` (e do dono); promover claim;
classificar epistemologicamente; renumerar ID historico; avancar a fase para `validada` ou
`migrada`; apoiar afirmacao em `C-097` enquanto o parecer bloqueante estiver aberto.

### Criterios de aceitacao

1. 22 documentos preparados em `outbox/linhagens/stv/`, IDs exatamente os 22 da allowlist
   (incluindo os 3 truncados pre-registrados), sem renumeracao;
2. corpo verbatim conferido (`dest.endsWith(orig)`), 22 de 22, contra as copias congeladas
   em `arquivos/`;
3. digest SHA-256 de cada origem registrado no preparado e conferido contra a copia
   congelada — os digests integrais estao na tabela de Arquivos deste manifesto (linhas
   `LEG-STV-S2-01`..`LEG-STV-S2-22`); qualquer divergencia para a entrega;
4. declaracoes transcritas conferidas: 62 ao todo, com o zero de
   `auditoria_split_irred_selberg_j_v1` declarado como verdade conferida — nem perdidas
   (OP-039), nem promovidas;
5. **nenhum campo epistemologico atribuido** alem do `tipo_documento` que cada linha da
   lista declara;
6. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`; os 8 `talvez` intocados;
7. auditoria de fidelidade em `outbox/auditoria-fidelidade-stv-s2.md`, com o destino
   canonico declarado;
8. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   nomeadamente: que R-13 foi conferida arquivo a arquivo com zero ocorrencias; que os 8
   `talvez` aguardam decisao do dono; e que o portao de precedencia ja achou C-075
   confirmado cobrindo a linha, de modo que a transcricao nao afirma novidade.

### Criterio de morte

`tarefa.md` pre-registra: se o bundle deste lote ultrapassar 1.000.000 bytes textuais na
montagem, a tarefa falha por criterio de morte propria. **Medido nesta montagem: nao
disparou.** As 57 fontes resolvidas somam 371.072 bytes — 37% do teto, coerente com a
projecao de OP-016 (394.657 B para s2 com nucleo). A isencao de criterio de morte da
execucao permanece: transcricao verbatim nao testa hipotese; qualquer divergencia de digest
ou de corpo interrompe a entrega e vira achado — parcial silencioso e o defeito, nao a
falha.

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
| LEG-STV-S2-01 | obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_agregados_corrigidos_triviais_v1.md | 808aa1f09c6af83fb0216cfc1d644d25dfb227b52869f9d1531c0084098fe070 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-02 | obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_fronteira_degenerada_3f2_U_v1.md | 6036d2a06541f30f1482ffff71a8cf0d8f7f04c918f86828dcd7353d478a302b | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-03 | obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_rota_dixon_greene_v1.md | 38a9c64f4f85680eba039577843fbe3bd989007fa3f352676cba8a7d66bbb52c | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-04 | obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md | c9a23bec0d426f66fa67c8b0cb17ddd2e586cfdc85e2659618500e52d7e5f06b | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-05 | obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md | ca3fdd9e01c88d9ecf784e02b60caa28bc2cd854bd7e6d2e8e4d8abb7e76a5d5 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-06 | obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md | 42014d1872edf6b9fed0bd2c91afa50afcd26b5fb2990a8c8c9a32698d49f611 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-07 | obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md | 645770217067d14a715536a03eb5a32a9645f8443df2871308b816cbe4d4e5cd | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-08 | obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md | c2415927c81c1e8cb54a362a4d7bb575077b8b9ba4cc4b6516fe9e15633435f9 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-09 | obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md | 4dbdcf90c8defd20937e7d70955dba55dbe3cdead1d1ca2347efe841e18b341a | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-10 | obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md | 3d1aeb5de18d0f80fd017d79b142ca8313b3661faa3ca4bf2abbd73fed9b8059 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-11 | obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md | 7221904ff3eaf545400e43317d5be310c564a94ab1dfb524c33b6789d76758ca | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-12 | obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md | 368da3176830abb79b60dda42b08a71bbdb04dbe25fa07837ec9634d9314cade | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-13 | obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md | 6a7aa964aa710cc144503a2e21d6aeb65394defe97082d068d1dc5f3f80c2a8a | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-14 | obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md | 0faad9502956c8d3c6130ce350aa790042e95760ffffa37a4cb3baf752e066d4 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-15 | obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md | da36c2cea3b66bc5043c197e1ab950b2ee4325c77d0ecc22f04ed97a2ba3bb81 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-16 | obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md | 73e47534071e5fe08690161e82aed6f8983dacdf63bedbad52c0f43ae1bc075d | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-17 | obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md | a7bb42b31f8cdc2b8bce75d0d73b93d9128e6e47ae9d890a0630f031b81987e2 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-18 | obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md | 705ca4186e5705a06f28bca758800ef5b5a7e7b846f7b15a28615a21ca0fae28 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-19 | obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md | 2e4ed76e1b5fc239d28a0a63604f508d0f80197479d293355006295eb4974bad | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-20 | obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md | c13dd52d6116d1f570f458e1794e38b36fed46a3b74c7a872e72def450a4b8e1 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-21 | obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md | 64596c1bf64805d11e0fb0c5f47aa8c013ae245178e9b863561e39ff75e2b5c0 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S2-22 | obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md | fc1b1af5fad89dd2a3587b9ed7a14168709c034bfb4e3a18c23c2f343c0404b5 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LAB-SATO-TATE-VERTICAL-CLIQUES | research/labs/sato-tate-vertical-cliques/lab.md | 344041a8907d2e38c3893a31951b3d82d73669b4e8bea9cbefbc9529912f0329 | lab de destino: contem Tecnicas descartadas com a R-13, que o executor precisa conhecer para separar o que caiu do que sobreviveu |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 3e82f0c73f71e5e213a17f608702c3f789da51ab562a622fc3f5eb9d80db4e90 | protocolo que define a fase preparada e o que a transcricao pode e nao pode fazer |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/inventario-bruto/sato-s2-auditoria.jsonl | lista de trabalho .jsonl, sem front matter: nao e entidade resolvivel por propriedade e nao pode ser congelada. Lida pela ferramenta por caminho; digest registrado nas Instrucoes. Populacao unica no filtro OP-048 (os 22 sim vem do mesmo lab), passa direta |
| 8 documentos migrar=talvez do lote (todos populacao cientifico) | dependem de decisao do dono; a ferramenta os ignora (filtra migrar=sim) e o resultado.md deve declara-los como pendencia, nao como cobertos |
| obsidian/labs/sato_tate_vertical_cliques/ demais arquivos | fora do lote s2-auditoria; escopo dos lotes irmaos T-037 (montado) e T-039..T-041 (OP-016) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
