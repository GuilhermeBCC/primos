---
id: bundle:1e2d6eea-e45d-4fec-a3bb-c25cb1952c89:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:1e2d6eea-e45d-4fec-a3bb-c25cb1952c89
---

# Instrucoes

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
