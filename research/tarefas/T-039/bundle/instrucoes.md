---
id: bundle:2dfbc6d6-6000-49fd-bcb6-71f7f3b2fd6c:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:2dfbc6d6-6000-49fd-bcb6-71f7f3b2fd6c
---

# Instrucoes

Contexto do lote: T-001 (linhagem inteira) mediu bundle minimo acima do teto de 1.000.000
bytes, foi bloqueada e cancelada (OP-016); esta tarefa e o lote **s3**, um dos 5 em que
T-001 foi decomposta. Os lotes irmaos s1-provas (T-037) e s2-auditoria (T-038) ja foram
montados com o prefixo **STV** — este lote reusa o mesmo prefixo, como o manifesto de T-037
vinculou.

### Escopo

Preparar para a fase `preparada` os **70** documentos `migrar=sim` do lote `sato-s3.jsonl`,
com prefixo de linhagem **STV**. Transcricao verbatim: nada e reescrito, reinterpretado,
reclassificado ou renumerado. **Este lote nao tem `talvez`:** as 70 linhas da lista sao
todas `migrar=sim` — nao ha pendencia de decisao do dono aqui. Tipos declarados pelas
linhas: 53 `formal.derivacao`, 14 `avaliacao.red_team`, 1 `investigacao.pre_registro`,
1 `sintese.nota_tecnica`, 1 `estudo.relatorio` — a ferramenta grava o que cada linha
declara e voce nao escolhe tipo.

### O risco principal: R-13 — separar o que caiu do que sobreviveu

A linhagem tem um R3 retratado: **R-13** (`RETRACTIONS.md`, congelado no bundle) retratou a
formula "exata" `3*c5(Gamma) - 2*O256 + 10*O11 = 3p^5 - 315p^3 + 14712p - 43560` por erro
semantico. O lab de destino repete isso em "Tecnicas descartadas" (congelado no bundle).

**Medido nesta montagem, arquivo a arquivo, por termo exato** (`c5(Gamma)`, `O256`, `O11`,
`14712`, `43560`, `3p^5`): **nenhum dos 70 documentos usa a identidade retratada.** Quatro
arquivos (`refino_orbitas_risco_complemento_v1_beta`, `refino_orbitas_triangulo_bordas_v1_beta`,
`refino_l0_assinaturas_21_31_v1_beta`, `refino_assinatura_32_v1_beta`) contem a string
`O11` — e e **rotulo de orbita em tabela de enumeracao** (`O01`..`O21`, cada uma com
rep/tamanho/formula propria), nao o polinomio agregado `O_11` da identidade retratada:
nenhum dos quatro contem `O256`, `c5(Gamma)` ou as constantes `14712`/`43560`. **Mesmo
rotulo, objeto distinto — colisao de notacao pre-registrada aqui para voce nao cruzar.**
Se voce encontrar dependencia real que esta montagem nao viu, isso e achado bloqueante:
pare e registre, nao transcreva por cima.

### Portao de precedencia — percorrido na montagem, e o resultado VINCULA

Mesma fronteira dos lotes s1/s2 (manifestos de T-037/T-038), reconferido aqui:

- **`C-075`, confirmado:** formula fechada de `c5(P_p)` via Frobenius; as derivacoes e
  red-teams deste lote (orbitas, assinaturas, cancelamentos, nucleos) sao camada interna da
  MESMA linha — transcrever nao afirma novidade;
- **`C-097` tem parecer critico bloqueante aberto:** nao e insumo desta transcricao, mas o
  executor nao deve apoiar nenhuma afirmacao em C-097 enquanto o parecer estiver aberto;
- **`R-13` e a unica retratacao que toca a linhagem** — tratada acima;
- varios documentos registram promocoes internas a `R3` (ex.: *"O05/O08/O11/O12 foram
  promovidas a R3"*) — **declaracao do original**, transcrita como declaracao; nao e
  validacao canonica, e a fase `preparada` nao a converte em claim.

**Consequencia direta, e ela vincula:** transcrever estes documentos NAO cria enunciado novo
nem promove status interno. Eles entram na fase `preparada` como camada de derivacao e
red-team da linha C-075/F-09, o legado segue autoritativo, e nada neles vira claim ativo.
Em divergencia sobre o que ja foi validado, prevalece a leitura conservadora.

### Entradas

Congeladas em `arquivos/`: os 70 corpos legados (199.304 bytes ao todo),
`research/labs/sato-tate-vertical-cliques/lab.md` (com as Tecnicas descartadas/R-13),
`research/governanca/protocolos/migracao-entidade.md`, `research/migracao/MAPEAMENTO-LEGADO.md`,
o nucleo do brain (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) e o perfil normativo.

A lista de trabalho `research/migracao/inventario-bruto/sato-s3.jsonl` passa direta na
checagem OP-048: os 70 `sim` vem todos de `obsidian/labs/sato_tate_vertical_cliques/`.
Medido nesta montagem. Confira antes de rodar:

    sha256 de research/migracao/inventario-bruto/sato-s3.jsonl
    = 4a416602afd8df183938bcf96f7d880e42629c78983be118838064a05db7875e   (46322 bytes, 70 linhas, todas sim)

A lista nao pode ser congelada pela montagem (.jsonl sem front matter); a ferramenta a le
por caminho, por contrato. As copias congeladas dos 70 corpos existem para a
**conferencia**: e contra elas que se confere corpo verbatim e digest.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo STV \
      --lista research/migracao/inventario-bruto/sato-s3.jsonl \
      --destino research/tarefas/T-039/outbox/linhagens \
      --ator <seu ator>

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve em
`outbox/linhagens/stv/` e o pedido de integracao em `outbox/propriedade-pendente.md`, e
**nao toca** o canonico. Sem `--destino` ela escreve no canonico — o que este papel nao
pode fazer.

Os **70 IDs** sao deterministicos, foram medidos nesta montagem com o proprio `idsUnicos`
da ferramenta, sairam **unicos** (70 de 70), e a allowlist do `outbox/MANIFESTO.md` E a
lista exata deles. Os basenames nao casam o padrao de ID local (`B-`, `N-`, `P-`, `exp-`),
entao os IDs vem do slug do nome do arquivo, com truncamento deterministico no limite de 50
caracteres onde o nome estoura — nenhum ID historico e renumerado. Se qualquer ID sair fora
da allowlist, a ferramenta mudou de comportamento e isso e achado, nao detalhe (a escrita
na outbox falharia pela propria allowlist — nao contorne).

**Medido tambem:** `transcrever()` sobre as 70 origens devolve **185** declaracoes ao todo;
**1** arquivo devolve zero — `decomposicao_nucleos_x_par_grande_red_team.md` (o original nao
declara status/rigor em cabecalho nas primeiras 80 linhas; verdade conferida, nao o defeito
OP-039). Confira as contagens e diga no `resultado.md` que nenhuma declaracao foi perdida
nem promovida a validacao canonica.

O segundo ato **nao e seu**: `preparar-linhagem.js aplicar` e ato do `revisor-integrador`.

### Conflito registrado: onde vai a auditoria

Produza a auditoria de fidelidade em `outbox/auditoria-fidelidade-stv-s3.md`, declarando o
destino canonico pretendido — `research/migracao/auditorias/stv-s3-preparada-<AAAA-MM-DD>.md`
— para o integrador coloca-la la no segundo ato. **Nao escreva** em
`research/migracao/auditorias/`.

### Permissoes

Pode: ler o bundle; rodar `preparar-linhagem.js` (ato 1, com `--destino`) e comandos de
leitura sobre os caminhos que a lista nomeia; escrever **somente** dentro de `outbox/`.

Nao pode: escrever em `obsidian/`; escrever em `research/linhagens/`,
`research/migracao/propriedade.md` ou `research/migracao/auditorias/`; rodar
`preparar-linhagem.js` sem `--destino`; rodar `preparar-linhagem.js aplicar`; passar
`--aceitar-multi-populacao`; promover claim; classificar epistemologicamente; renumerar ID
historico; avancar a fase para `validada` ou `migrada`; apoiar afirmacao em `C-097`
enquanto o parecer bloqueante estiver aberto.

### Criterios de aceitacao

1. 70 documentos preparados em `outbox/linhagens/stv/`, IDs exatamente os 70 da allowlist,
   sem renumeracao;
2. corpo verbatim conferido (`dest.endsWith(orig)`), 70 de 70, contra as copias congeladas
   em `arquivos/`;
3. digest SHA-256 de cada origem registrado no preparado e conferido contra a copia
   congelada — os digests integrais estao na tabela de Arquivos deste manifesto (linhas
   `LEG-STV-S3-01`..`LEG-STV-S3-70`); qualquer divergencia para a entrega;
4. declaracoes transcritas conferidas: 185 ao todo, com o zero de
   `decomposicao_nucleos_x_par_grande_red_team.md` declarado como verdade conferida — nem
   perdidas (OP-039), nem promovidas;
5. **nenhum campo epistemologico atribuido** alem do `tipo_documento` que cada linha da
   lista declara;
6. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`;
7. auditoria de fidelidade em `outbox/auditoria-fidelidade-stv-s3.md`, com o destino
   canonico declarado;
8. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   nomeadamente: que R-13 foi conferida arquivo a arquivo, com a colisao de notacao `O11`
   (rotulo de orbita × polinomio da identidade retratada) explicada nos 4 arquivos que a
   contem; e que o portao de precedencia ja achou C-075 confirmado cobrindo a linha, de
   modo que a transcricao nao afirma novidade.

### Criterio de morte

`tarefa.md` pre-registra: se o bundle deste lote ultrapassar 1.000.000 bytes textuais na
montagem, a tarefa falha por criterio de morte propria. **Medido nesta montagem: nao
disparou.** As 105 fontes resolvidas somam 507.731 bytes — 51% do teto, coerente com a
projecao de OP-016 (545.216 B para s3 com nucleo). A isencao de criterio de morte da
execucao permanece: transcricao verbatim nao testa hipotese; qualquer divergencia de digest
ou de corpo interrompe a entrega e vira achado — parcial silencioso e o defeito, nao a
falha.

Use somente o bundle. Nao leia o repositorio alem do que a lista de trabalho nomeia, e nao
escreva fora da outbox. Se faltar contexto, registre a lacuna — nao pesquise por conta
propria.
