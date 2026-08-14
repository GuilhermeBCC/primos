---
id: T-024-BRIEFING
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-024
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Briefing integral — T-024

> Este arquivo existe porque `montar-contexto.js` corta as instrucoes na primeira linha ao
> gerar `bundle/instrucoes.md` (**OP-046**, aberta). Ele e congelado no bundle como fonte, em
> `contexto.md` e em `arquivos/research/tarefas/T-024/briefing.md`, e **e ele o briefing que
> vale**. Ler este arquivo nao e sair do bundle: ele esta dentro dele.

Contexto do lab: `crivagem_kummer_altas_dimensoes` e um lab **aberto e sem objeto declarado** —
`research/labs/crivagem-kummer-altas-dimensoes/lab.md` registra, com comentario explicito, que
o legado nao declara objeto nem criterio de encerramento e que formula-los e trabalho do
`diretor`. O lab foi inscrito no rito do loop em 30/jul/2026 com **zero ciclos concluidos**, e o
proprio `LOG_PESQUISA.md` diz que o conteudo cientifico do lab e **anterior** a essa data e nao
foi produzido sob o rito. Nada disso e trabalho desta tarefa: aqui se transcreve.

### Escopo

Preparar para a fase `preparada` os 2 documentos marcados `migrar=sim` do lab
`crivagem_kummer_altas_dimensoes`, com prefixo de linhagem **KUM**. Transcricao verbatim: nada e
reescrito, reinterpretado, reclassificado, corrigido ou renumerado.

    obsidian/labs/crivagem_kummer_altas_dimensoes/01_topologia_p_adica_kummer.md
    obsidian/labs/crivagem_kummer_altas_dimensoes/LOG_PESQUISA.md

A cobertura da classificacao e total sobre os arquivos `.md` do lab: `labs-a.jsonl` tem 13
linhas, **todas** de `labs/crivagem_kummer_altas_dimensoes`, e o lab tem exatamente 13 arquivos
`.md` — 2 `sim`, 11 `nao`, nenhum `talvez`, nenhum `.md` sem classificacao. Os 11 `nao` **nao
entram nesta tarefa** e nao estao no bundle; nao ha decisao do dono pendente sobre eles, ao
contrario do que ocorreu em T-022 com os `talvez`.

**Tres arquivos do lab nao sao `.md` e nao foram classificados por ninguem** — conferido nesta
montagem e registrado nas exclusoes do manifesto, para que a ausencia nao seja lida como
esquecimento:

    obsidian/labs/crivagem_kummer_altas_dimensoes/codigo/script_multidimensional_kummer.py
    obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/estado-operacional.json
    obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/ledger.jsonl

Eles estao **fora do escopo**: a fatia de inventario so classifica `.md`, e classificar os outros
tres e trabalho de `curador`, nao seu. Nao os prepare, nao os cite como migrados e nao invente
classificacao para eles. Que a fatia nao os cubra e observacao registrada aqui, nao defeito que
voce deva consertar nesta rodada.

O prefixo **KUM** nao tem uso previo em `research/linhagens/` (que contem `ccl ctb ipr mer prp
psq shd`) e nao aparece como prefixo de entidade em `research/migracao/propriedade.md` — a unica
ocorrencia de `KUMMER` la e dentro do nome da entidade
`PRP-PROPOSTAS-ARQUIVADAS-P-012-KUMMER-CARRIES-FATORACAO-BIPARTIDA-PROPOSTA`, de outra linhagem
(`prp`), e nao colide. `KUM` e tambem o prefixo que o proprio legado ja usa para este lab
(`LOG_PESQUISA.md`, primeira linha).

### Entradas

Congeladas em `arquivos/`: os 2 corpos legados, `research/migracao/MAPEAMENTO-LEGADO.md`,
`research/labs/crivagem-kummer-altas-dimensoes/lab.md`,
`research/governanca/protocolos/migracao-entidade.md`,
`research/governanca/papeis/agente-cientifico.md` (o papel que executa, integral — o `papel.md`
gerado e apenas o rotulo), o nucleo do brain (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) e o
perfil normativo.

**A lista de trabalho desta tarefa e monopopulacional, e isso foi medido — nao presumido.**
`research/migracao/inventario-bruto/labs-a.jsonl` tem 13 linhas e **todas** apontam para
`obsidian/labs/crivagem_kummer_altas_dimensoes/`. Logo `OP-048` (aberta: `preparar-linhagem.js`
filtra so por `migrar === "sim"` e nao filtra por lab nem por populacao) **nao morde aqui**, e
**nao ha lista derivada a produzir** — ao contrario de T-022 e T-023, onde a montagem teve de
pre-registrar um comando de derivacao. Aponte `--lista` direto para a fatia bruta.

Confira antes de prosseguir — se nao bater, pare e registre achado:

    sha256 de research/migracao/inventario-bruto/labs-a.jsonl
    = bc9d7b41441517cbe80129757bf9f7260b276c3b773432b2a7f21a3e78159fee   (5809 bytes, 13 linhas)

    das 13 linhas: 2 com migrar=sim, 11 com migrar=nao, 0 talvez, 13 de 13 do mesmo lab

O bundle nao existe para alimentar a ferramenta — ela le o repositorio por caminho, por
contrato. As copias congeladas existem para a **conferencia**: e contra elas que se confere
corpo verbatim e digest.

### CONFLITO REGISTRADO — a classificacao pede migracao PARCIAL de um dos dois arquivos

`labs-a.jsonl` marca `LOG_PESQUISA.md` como `migrar=sim`, mas o campo `motivo` da mesma linha
diz, literalmente:

    "apenas a secao 'O que NAO fazer' (licoes com custo real) deve migrar; o resto e andaime
     do rito do loop, que esta sendo descontinuado."

Isto **conflita com o criterio de aceitacao 2 da propria tarefa** (`corpo verbatim,
dest.endsWith(orig)`) e com o invariante 1 de `preparar-linhagem.js`, que **grava o arquivo
inteiro** e falha se o destino nao terminar exatamente com o original. Nao existe, hoje, forma
de a ferramenta preparar um trecho, e nao ha flag para isso.

**Resolucao pre-registrada, pela leitura conservadora — a que nao promove e nao edita:**
prepare `LOG_PESQUISA.md` **INTEIRO, verbatim**. Extrair a secao seria reescrever um artefato
cientifico e decidir o que do legado sobrevive — ato de curadoria que o seu papel nao tem, e
que nenhum digest conseguiria depois auditar. Transcrever demais e reversivel na fase seguinte;
transcrever de menos apaga o legado sem rastro.

O que voce **deve** fazer com o conflito: registra-lo **nomeadamente** em
`outbox/auditoria-fidelidade-kum.md` e em `outbox/resultado.md`, citando a linha do `motivo`
acima, dizendo que preparou o arquivo inteiro e por que. E, se concordar que a divergencia vale
fora desta pasta — a classificacao expressa uma intencao de curadoria que nenhuma ferramenta do
fluxo implementa e nenhum papel do fluxo pode executar —, **proponha-a em secao propria e
nomeada de `resultado.md`**, como fez o executor de T-023 (foi assim que `OP-048` nasceu). Nao
crie a oportunidade voce mesmo e nao a esconda dentro do texto de resultado como se fosse
medicao.

### Conflito registrado: onde vai a auditoria

A tarefa exige `auditoria registrada em research/migracao/auditorias/`, e nenhum papel do fluxo
escreve fora da propria outbox — e **`OP-041`** (aberta) ja registra que o gerador emitiu esse
criterio impossivel em 11 de 11 tarefas de migracao, `T-021..T-031`, esta inclusa. **Nao resolva
escrevendo la.** Produza a auditoria de fidelidade em `outbox/auditoria-fidelidade-kum.md`,
declarando no proprio documento o destino canonico pretendido —
`research/migracao/auditorias/kum-preparada-2026-08-14.md`, no padrao de
`ctb-preparada-2026-08-05.md` — para o integrador coloca-la la no segundo ato.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo KUM \
      --lista research/migracao/inventario-bruto/labs-a.jsonl \
      --destino research/tarefas/T-024/outbox/linhagens \
      --ator <seu ator>

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve os 2 documentos em
`outbox/linhagens/kum/` e o pedido de integracao em `outbox/propriedade-pendente.md`, e **nao
toca** `research/linhagens/` nem `research/migracao/propriedade.md`. Sem `--destino` ela escreve
no canonico — o que este papel nao pode fazer.

Os 2 IDs sao deterministicos, foram medidos nesta montagem com o proprio `idsUnicos` da
ferramenta, e ja estao na allowlist da outbox. Nenhum dos dois arquivos tem ID historico no
basename — `01_` comeca por digito e nao casa o padrao `N-/B-/P-/PP-/exp` —, entao o ID deriva
do slug do basename:

    KUM-01-topologia-p-adica-kummer  <- .../01_topologia_p_adica_kummer.md
    KUM-log-pesquisa                 <- .../LOG_PESQUISA.md

Se algum sair diferente, a ferramenta mudou de comportamento e isso e achado, nao detalhe.

`preparar-linhagem.js` emite tambem um `<ID>.log.md` ao lado de cada documento preparado
(`createHistory`). Fica **declarado aqui** para que esses 2 arquivos nao sejam lidos como escrita
nao declarada; eles nao entram na allowlist porque a allowlist e conferida como condicao de
entrega e o integrador ja copia o `.log.md` junto no segundo ato. `OP-047` (aberta) registra que
esses historicos saem com `alvo`/`id` apontando para a outbox e que o `aplicar` os copia sem
reescrever: e defeito conhecido do segundo ato, **nao e seu para consertar** e nao deve ser
corrigido a mao.

O segundo ato **nao e seu**: `preparar-linhagem.js aplicar --outbox research/tarefas/T-024/outbox`
e ato do `revisor-integrador`, e e ele quem reverifica a procedencia contra o legado antes de
mover qualquer coisa para a superficie canonica.

### Portao de precedencia — ja percorrido pela montagem, e o resultado vincula

Busca por ID e termo tecnico exato, nao por tema, em `REGISTRY.md`, `STATE.md` e
`RETRACTIONS.md`.

**O achado central desta montagem: `01_topologia_p_adica_kummer.md` NAO e material inedito — ele
e o precursor do claim `C-073`, CONFIRMADO desde 26/mai/2026.**

    C-073 | Densidade squarefree de trinomiais (D=3) converge a zero de forma sub-exponencial
          | rapida O(N^-1.5): 41.6% -> 1.5% em 12 escalas monotonicas | confirmado
          | evidencia: 25_densidade_nula_3d.py, 302.621 elementos em N=120 | 26/mai

O artefato correspondente esta em
`obsidian/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/` (listado na linha 72
do `REGISTRY.md`), cuja `PROPOSTA.md` abre com *"Teorema da Densidade Nula Multidimensional e
Decaimento Sub-Exponencial"*, declara `Status: APROVADA PELO RED TEAM — Registrada no
REGISTRY.md como Claim C-073`, e cobre exatamente o mesmo objeto: simplexo `D=3`, trinomiais
`2-free` e `3-free`, densidade `41.6%` em `N=10`. O numero bate com o do documento a transcrever
(`41.61%` em `N=10`).

**E ha mais que coincidencia de tema: o red team ja corrigiu a linguagem que o documento legado
carrega.** O documento diz *"decai exponencialmente"* e *"comprovando o Teorema da Densidade
Nula Multidimensional"*. O red team de `P-008` refutou o modelo exponencial simples — a taxa
local `λ_N` cai de `0.0530` (`N=40`) para `0.0264` (`N=120`) — e **obrigou a suavizacao** do
enunciado para *"decaimento rapido sub-exponencial governado por lei de potencia `O(N^-1.44)`"*,
com a conclusao explicita de que o colapso qualitativo e fato demonstrado enquanto **a taxa
algebrica e conjectura numerica madura**.

Consequencia operacional, e ela e vinculante: o texto vai **verbatim, como esta**. Voce **nao
corrige** o legado, **nao anota** o documento preparado, **nao rebaixa** e **nao promove** nada.
O que voce faz e **registrar em `outbox/resultado.md`** que a montagem localizou o precedente —
`C-073` confirmado, `P-008` arquivada, red team ja aplicado — de modo que a preparacao **nao
seja lida como descoberta nem como reabertura de claim confirmado**. Este e o unico registro que
a rodada produz sobre isso.

Demais resultados do portao:

- **`C-094`** (*Teorema da Densidade Nula de Binomiais Squarefree, `O(N^-0.415)`*) esta
  **sub-R3 (amarelo)** por auditoria de `P-012`: o expoente e *fit empirico sem forma fechada*, a
  ser tratado como *lei de potencia empirica R2*, nunca como teorema. O documento a transcrever
  cita esse `O(N^-0.415)` como resultado do "Artigo 2", e o proprio `LOG_PESQUISA.md` avisa, no
  item 1 de "O que NAO fazer", para **nao herdar a linguagem forte** dele. Nada nesta tarefa
  promove, reclassifica ou reabre `C-094`;
- **`C-093`** (*Sete Teoremas Analiticos de Carries e Valoracoes de Kummer mod p² no Pascal*)
  tambem esta amarelo, com ressalva de **atribuicao**: itens 1–2 sao o Teorema de Kummer (1852) e
  3–4 sao Legendre, ambos conhecidos. Fica registrado porque o lote fala de valoracao p-adica e
  carries — o vocabulario e o mesmo;
- **`C-075`** e citado pelo `LOG_PESQUISA.md` dentro da licao 3 ("nao tratar ausencia de
  precedente como originalidade", custo real de ~2 meses pago pelo lab `STV`). Claim confirmado,
  citado, nao tocado;
- **`RETRACTIONS.md`: nenhuma retratacao adjacente.** Contagem por termo exato: `Kummer` 0,
  `multinomial` 0, `trinomia` 0, `squarefree` 0, `carries` 0, `C-073` 0, `C-094` 0 — zero
  ocorrencias de qualquer termo do lote. `STATE.md` idem, zero em todos;
- **termos do lote sem precedente registrado:** `cubefree`, `K-free`, `simplexo`, `p-adica`
  (e `p-ádica`) — **0 ocorrencias** em `REGISTRY.md`, `STATE.md` e `RETRACTIONS.md`. Fica
  registrado que olhei, por termo exato. **Ausencia de precedente nao prova originalidade**;
- em divergencia entre fontes sobre o que ja foi validado, prevalece a leitura **conservadora**
  — a que nao promove.

### Permissoes

Pode: ler o bundle; rodar `preparar-linhagem.js` (ato 1, **com** `--destino`) e comandos de
leitura sobre os 2 caminhos que a lista nomeia; escrever **somente** dentro de `outbox/`.

Nao pode: escrever em `obsidian/` (461 hashes registrados e 374 entidades certificadas contra
eles); escrever em `research/linhagens/`, `research/migracao/propriedade.md` ou
`research/migracao/auditorias/`; rodar `preparar-linhagem.js` sem `--destino`; rodar
`preparar-linhagem.js aplicar`; promover, rebaixar ou reabrir claim (a barra e `AGENTS.md` §2.5 e
quem a atravessa e o `revisor-integrador`); classificar epistemologicamente; corrigir a
linguagem do legado; extrair trecho em vez do arquivo inteiro; renumerar ID historico; preparar
qualquer um dos 11 arquivos `nao` ou os 3 nao classificados; avancar a fase para `validada` ou
`migrada`.

### Criterios de aceitacao

1. `--lista` apontada para `research/migracao/inventario-bruto/labs-a.jsonl` com o digest
   `bc9d7b41…` conferido, e exatamente **2 documentos preparados** — nenhum a mais, nenhum de
   outro lab;
2. corpo verbatim conferido arquivo a arquivo (`dest.endsWith(orig)`), 2 de 2, **incluindo
   `LOG_PESQUISA.md` inteiro** — ver o conflito da migracao parcial acima;
3. digest SHA-256 da origem registrado no documento preparado e conferido contra a copia
   congelada em `arquivos/` — as duas colunas batem ou a entrega para. Medidos nesta montagem:

       8dccb7c6a398ed997bf02bbc095988428ffeebc70ee7c67a4b707586ebe27765  01_topologia_p_adica_kummer.md  (2417 bytes)
       34efda7f9b2838bfe94a2c3de27baf5053dec67f2d4f30c27513f4a505ae775d  LOG_PESQUISA.md                 (2575 bytes)

4. nenhum ID historico renumerado — os 2 nao tem ID historico no basename, entao o criterio se
   verifica pelo mapa de origem acima: cada ID final aponta para o caminho legado correto;
5. **nenhum campo epistemologico atribuido** no front matter: a preparacao transcreve, nao
   atribui. **Medido nesta montagem:** `transcrever()` foi rodado sobre os 2 corpos e retorna
   `[]` para os dois, logo os 2 preparados sairao com a linha *"o original declara: nada sobre
   status ou rigor"* — e aqui isso e **VERDADE contra a origem**, nos dois casos: nenhum dos dois
   arquivos declara status, rigor, validade ou classe de refutacao **sobre si mesmo**. **Esta
   tarefa nao tem instancia de `OP-039`**, ao contrario de T-021 (3 de 13) e T-023 (1 de 3).

   Duas armadilhas adjacentes, para que voce nao "conserte" o que esta certo: (a)
   `LOG_PESQUISA.md` tem um cabecalho `## Estado atual (2026-07-30)`, que fala do **estado
   operacional do lab no loop** ("inscrito", "contadores comecam em zero"), nao de rigor
   epistemico do documento; (b) o mesmo arquivo diz que **`C-094` esta amarelo** — declaracao
   sobre **outra** entidade, ja registrada no `REGISTRY.md`, que nao pertence ao cabecalho do
   preparado. **Nao edite o cabecalho a mao** em nenhum dos dois casos: escrever ali seria
   atribuir campo epistemologico, exatamente o que este criterio proibe. Se `transcrever()`
   retornar algo diferente de `[]` para qualquer um dos 2, a ferramenta mudou desde esta
   montagem e isso e achado novo;
6. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`;
7. auditoria de fidelidade em `outbox/auditoria-fidelidade-kum.md`, com o destino canonico
   declarado e o conflito da migracao parcial de `LOG_PESQUISA.md` nomeado;
8. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   incluindo, nomeadamente: (i) o conflito da migracao parcial e o que voce fez a respeito;
   (ii) o resultado do portao de precedencia — `01_topologia_p_adica_kummer.md` e o precursor de
   `C-073`, confirmado, com `P-008` arquivada e red team ja aplicado contra a linguagem
   exponencial do proprio documento, e nada foi promovido nem corrigido; (iii) que `OP-048` foi
   verificada e **nao** se aplica, porque `labs-a.jsonl` e monopopulacional; (iv) os 3 arquivos
   nao-`.md` do lab que nenhuma fatia classifica; (v) o fato de o lab nao ter objeto nem criterio
   de encerramento declarados — pendencia do `diretor`, nao sua.

### Colisao conhecida da allowlist — registrada, nao contornada

`OP-036` (aberta, sem decisao) registra que a allowlist do bundle e o papel `agente-cientifico`
§9.5 colidem: o papel manda propor em `outbox/propostas.md`, e nenhuma allowlist do repositorio
inclui esse arquivo. A allowlist desta tarefa **tambem nao inclui**, e de proposito: a entrega e
conferida contra ela como condicao de transicao, entao um `propostas.md` declarado e nao escrito
**bloquearia** a entrega. Escolher entre as duas regras e de quem mantem o fluxo, nao seu.

Se voce tiver proposta a fazer nesta tarefa — e o conflito da migracao parcial provavelmente e
uma —, **nao a esconda dentro de `resultado.md` como se fosse resultado**. Registre-a em
`resultado.md` em secao propria e nomeada, dizendo que o canal correto estava indisponivel por
`OP-036`, para que o revisor saiba que ha decisao pendente.

### Criterio de morte

A tarefa carrega isencao registrada em `tarefa.md`: transcricao verbatim nao testa hipotese, e a
correcao se decide pelo digest conferido na integracao. Nao ha hipotese a falsear, logo nao ha
criterio de morte a pre-registrar, e nao ha estatistica candidata que exigisse modelo nulo. O
que substitui: **qualquer** divergencia de digest ou de corpo em **qualquer** um dos 2
documentos interrompe a entrega e vira achado — parcial silencioso e o defeito, nao a falha.

O teto de contexto foi medido nesta montagem e nao foi atingido (os 2 corpos legados somam 4.992
bytes); se a montagem tivesse estourado 1.000.000 bytes, a saida seria decompor, nunca truncar.

Use somente o bundle. Nao leia o repositorio alem do que a lista de trabalho nomeia, e nao
escreva fora da outbox. Se faltar contexto, registre a lacuna — nao pesquise por conta propria.
