---
id: bundle:66d694e2-53f4-4339-9851-6174d28942ba:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:66d694e2-53f4-4339-9851-6174d28942ba
---

# Instrucoes

Contexto do lote: T-001 (linhagem inteira) mediu bundle minimo acima do teto de 1.000.000
bytes, foi bloqueada e cancelada (OP-016); esta tarefa e o lote **s4**, um dos 5 em que
T-001 foi decomposta. Os lotes irmaos s1 (T-037), s2 (T-038) e s3 (T-039) ja foram montados
com o prefixo **STV** — este lote reusa o mesmo prefixo, como o manifesto de T-037 vinculou.

### Escopo

Preparar para a fase `preparada` os **65** documentos `migrar=sim` do lote `sato-s4.jsonl`,
com prefixo de linhagem **STV**. Transcricao verbatim: nada e reescrito, reinterpretado,
reclassificado ou renumerado.

Os outros **3** documentos do lote estao `migrar=talvez` e **dependem de decisao do dono** —
NAO se preparam nesta tarefa; o `resultado.md` deve declara-los como pendencia, nao como
cobertos.

Tipos dos 65 `sim`, declarados pelas linhas da lista: 25 `formal.derivacao`,
9 `estudo.relatorio`, 5 `avaliacao.veredito`, 4 `investigacao.pre_registro`,
4 `avaliacao.red_team`, 3 `sintese.nota_tecnica`, 3 `evidencia.dossie`,
3 `governanca.protocolo`, 2 `avaliacao.auditoria`, 2 `formal.contraexemplo`, e 1 de cada:
`evidencia.resultado_processado`, `formal.definicoes`, `formal.modelo_teorico`,
`evidencia.dataset`, `sintese.estado_da_arte` — a ferramenta grava o que cada linha declara
e voce nao escolhe tipo.

**Detalhe pre-registrado, para voce nao ler como defeito:** o campo `populacao` das linhas
`sim` cruza tres valores (59 `cientifico`, 3 `espinha`, 3 `operacional`). A checagem OP-048
da ferramenta agrupa por prefixo de caminho, nao por esse campo, e os 65 vem todos de
`obsidian/labs/sato_tate_vertical_cliques/` — a lista passa direta. Registre no
`resultado.md`; nao e bloqueio.

### O risco principal: R-13 — separar o que caiu do que sobreviveu

A linhagem tem um R3 retratado: **R-13** (`RETRACTIONS.md`, congelado no bundle) retratou a
formula "exata" `3*c5(Gamma) - 2*O256 + 10*O11 = 3p^5 - 315p^3 + 14712p - 43560` por erro
semantico. O lab de destino repete isso em "Tecnicas descartadas" (congelado no bundle).

**Medido nesta montagem, arquivo a arquivo, por termo exato** (`c5(Gamma)`, `O256`, `O11`,
`14712`, `43560`, `3p^5`): **nenhum dos 65 documentos cita a identidade retratada** — zero
ocorrencias na varredura. Se voce encontrar dependencia que esta montagem nao viu, isso e
achado bloqueante: pare e registre, nao transcreva por cima.

### Portao de precedencia — percorrido na montagem, e o resultado VINCULA

Mesma fronteira dos lotes s1/s2/s3 (manifestos de T-037/T-038/T-039), reconferido aqui:

- **`C-075`, confirmado:** formula fechada de `c5(P_p)` via Frobenius; as derivacoes,
  vereditos, dossies e red-teams deste lote sao camada interna da MESMA linha — transcrever
  nao afirma novidade;
- **`C-097` tem parecer critico bloqueante aberto:** nao e insumo desta transcricao, mas o
  executor nao deve apoiar nenhuma afirmacao em C-097 enquanto o parecer estiver aberto;
- **`R-13` e a unica retratacao que toca a linhagem** — tratada acima, zero ocorrencias;
- os documentos declaram status interno (`beta`, promocoes a `R3`, vereditos) —
  **declaracao do original**, transcrita como declaracao; nao e validacao canonica.

**Consequencia direta, e ela vincula:** transcrever estes documentos NAO cria enunciado novo
nem promove status interno. Eles entram na fase `preparada` como camada interna da linha
C-075/F-09, o legado segue autoritativo, e nada neles vira claim ativo. Em divergencia
sobre o que ja foi validado, prevalece a leitura conservadora, que e a que nao promove.

### Entradas

Congeladas em `arquivos/`: os 65 corpos legados (203.622 bytes ao todo),
`research/labs/sato-tate-vertical-cliques/lab.md` (com as Tecnicas descartadas/R-13),
`research/governanca/protocolos/migracao-entidade.md`, `research/migracao/MAPEAMENTO-LEGADO.md`,
o nucleo do brain (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) e o perfil normativo.

A lista de trabalho `research/migracao/inventario-bruto/sato-s4.jsonl` passa direta na
checagem OP-048 (ver detalhe pre-registrado acima). Confira antes de rodar:

    sha256 de research/migracao/inventario-bruto/sato-s4.jsonl
    = 65057901543dbbc7656cd5193a9ae0f2dc0f34c4f483950cb1a8ed367ae03ee3   (43169 bytes, 68 linhas: 65 sim, 3 talvez)

A lista nao pode ser congelada pela montagem (.jsonl sem front matter); a ferramenta a le
por caminho, por contrato. As copias congeladas dos 65 corpos existem para a
**conferencia**: e contra elas que se confere corpo verbatim e digest.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo STV \
      --lista research/migracao/inventario-bruto/sato-s4.jsonl \
      --destino research/tarefas/T-040/outbox/linhagens \
      --ator <seu ator>

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve em
`outbox/linhagens/stv/` e o pedido de integracao em `outbox/propriedade-pendente.md`, e
**nao toca** o canonico. Sem `--destino` ela escreve no canonico — o que este papel nao
pode fazer.

Os **65 IDs** sao deterministicos, foram medidos nesta montagem com o proprio `idsUnicos`
da ferramenta, sairam **unicos** (65 de 65), e a allowlist do `outbox/MANIFESTO.md` E a
lista exata deles. Os basenames nao casam o padrao de ID local (`B-`, `N-`, `P-`, `exp-`),
entao os IDs vem do slug do nome do arquivo, com truncamento deterministico no limite de 50
caracteres onde o nome estoura — nenhum ID historico e renumerado. Se qualquer ID sair fora
da allowlist, a ferramenta mudou de comportamento e isso e achado, nao detalhe (a escrita
na outbox falharia pela propria allowlist — nao contorne).

**Medido tambem:** `transcrever()` sobre as 65 origens devolve **155** declaracoes ao todo;
**nenhum** arquivo devolve zero. Confira as contagens e diga no `resultado.md` que nenhuma
declaracao foi perdida (OP-039) nem promovida a validacao canonica.

O segundo ato **nao e seu**: `preparar-linhagem.js aplicar` e ato do `revisor-integrador`.

### Conflito registrado: onde vai a auditoria

Produza a auditoria de fidelidade em `outbox/auditoria-fidelidade-stv-s4.md`, declarando o
destino canonico pretendido — `research/migracao/auditorias/stv-s4-preparada-<AAAA-MM-DD>.md`
— para o integrador coloca-la la no segundo ato. **Nao escreva** em
`research/migracao/auditorias/`.

### Permissoes

Pode: ler o bundle; rodar `preparar-linhagem.js` (ato 1, com `--destino`) e comandos de
leitura sobre os caminhos que a lista nomeia; escrever **somente** dentro de `outbox/`.

Nao pode: escrever em `obsidian/`; escrever em `research/linhagens/`,
`research/migracao/propriedade.md` ou `research/migracao/auditorias/`; rodar
`preparar-linhagem.js` sem `--destino`; rodar `preparar-linhagem.js aplicar`; passar
`--aceitar-multi-populacao`; decidir o destino dos 3 `talvez` (e do dono); promover claim;
classificar epistemologicamente; renumerar ID historico; avancar a fase para `validada` ou
`migrada`; apoiar afirmacao em `C-097` enquanto o parecer bloqueante estiver aberto.

### Criterios de aceitacao

1. 65 documentos preparados em `outbox/linhagens/stv/`, IDs exatamente os 65 da allowlist,
   sem renumeracao;
2. corpo verbatim conferido (`dest.endsWith(orig)`), 65 de 65, contra as copias congeladas
   em `arquivos/`;
3. digest SHA-256 de cada origem registrado no preparado e conferido contra a copia
   congelada — os digests integrais estao na tabela de Arquivos deste manifesto (linhas
   `LEG-STV-S4-01`..`LEG-STV-S4-65`); qualquer divergencia para a entrega;
4. declaracoes transcritas conferidas: 155 ao todo — nem perdidas (OP-039), nem promovidas;
5. **nenhum campo epistemologico atribuido** alem do `tipo_documento` que cada linha da
   lista declara;
6. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`; os 3 `talvez` intocados;
7. auditoria de fidelidade em `outbox/auditoria-fidelidade-stv-s4.md`, com o destino
   canonico declarado;
8. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   nomeadamente: que R-13 foi conferida arquivo a arquivo com zero ocorrencias; que os 3
   `talvez` aguardam decisao do dono; que o campo populacao cruza
   cientifico/espinha/operacional nos `sim` e por que isso nao bloqueia; e que o portao de
   precedencia ja achou C-075 confirmado cobrindo a linha, de modo que a transcricao nao
   afirma novidade.

### Criterio de morte

`tarefa.md` pre-registra: se o bundle deste lote ultrapassar 1.000.000 bytes textuais na
montagem, a tarefa falha por criterio de morte propria. **Medido nesta montagem: nao
disparou.** As 100 fontes resolvidas somam 512.049 bytes — 51% do teto, coerente com a
projecao de OP-016 (552.849 B para s4 com nucleo). A isencao de criterio de morte da
execucao permanece: transcricao verbatim nao testa hipotese; qualquer divergencia de digest
ou de corpo interrompe a entrega e vira achado — parcial silencioso e o defeito, nao a
falha.

Use somente o bundle. Nao leia o repositorio alem do que a lista de trabalho nomeia, e nao
escreva fora da outbox. Se faltar contexto, registre a lacuna — nao pesquise por conta
propria.
