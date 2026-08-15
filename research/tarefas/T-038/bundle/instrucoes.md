---
id: bundle:47717822-ff24-483a-8f61-2c8bf8017c98:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:47717822-ff24-483a-8f61-2c8bf8017c98
---

# Instrucoes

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
