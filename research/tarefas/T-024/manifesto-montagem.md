---
id: montagem:T-024:07c9936e-9c9e-4c01-a8db-4d5b29470e4c
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-14
atualizado_em: 2026-08-14
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-024
papel: montador-contexto
tarefa_sha256: 79b768021b5b6efaba9598297d69f761e3b2c6811834267513ed816ac305e186
outbox: [resultado.md, propriedade-pendente.md, auditoria-fidelidade-kum.md, linhagens/kum/KUM-01-topologia-p-adica-kummer.md, linhagens/kum/KUM-log-pesquisa.md]
---

# Plano automático de contexto — T-024

## Instrucoes

LEIA `arquivos/research/tarefas/T-024/briefing.md` (tambem em `contexto.md`, secao `research/tarefas/T-024/briefing.md`): ele e o briefing integral desta tarefa e esta DENTRO do bundle. Este `instrucoes.md` chega truncado na primeira linha por OP-046, defeito aberto de montar-contexto.js; nao trabalhe so por ele. Resumo do que ha la: escopo (2 documentos migrar=sim do lab crivagem_kummer_altas_dimensoes, prefixo KUM, transcricao verbatim), CONFLITO pre-registrado da classificacao que pede migracao PARCIAL de LOG_PESQUISA.md contra o criterio de corpo verbatim, comando exato de preparar-linhagem.js com --destino e --lista direto em labs-a.jsonl (monopopulacional: OP-048 nao morde), portao de precedencia percorrido (01_topologia_p_adica_kummer.md e o precursor de C-073, CONFIRMADO, com P-008 arquivada e red team ja aplicado), medicao de que nao ha instancia de OP-039 nesta tarefa, permissoes, 8 criterios de aceitacao e criterio de morte.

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

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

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
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 59aa5bdce2113ad5f95a2af15890a40f86154dfcfd85cc37a1e603f16899ca24 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | d2a3867f414024b778087a26b45193b72c6b0161c74dbc9d07245000bce12259 | Wikilink normativo de research/governanca/papeis/montador-contexto.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 9ea543c015c21288fbfc54fc610c12343a16b45f59a0a08d9ac131a02db8cba6 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 1cb9e5006d7e3ddb015685ef6d8bbe28eb0cf53b48729a0ad25e9c889ae7a3d9 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 8c0187eb8183591db225e0ffd176e4635e4fe6dc73e083b2843ab6ed82e4d6a1 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LEG-KUM-01-TOPOLOGIA-P-ADICA-KUMMER | obsidian/labs/crivagem_kummer_altas_dimensoes/01_topologia_p_adica_kummer.md | 8dccb7c6a398ed997bf02bbc095988428ffeebc70ee7c67a4b707586ebe27765 | corpo legado a transcrever (migrar=sim) |
| LEG-KUM-LOG-PESQUISA | obsidian/labs/crivagem_kummer_altas_dimensoes/LOG_PESQUISA.md | 34efda7f9b2838bfe94a2c3de27baf5053dec67f2d4f30c27513f4a505ae775d | corpo legado a transcrever (migrar=sim; a classificacao pede so a secao 'O que NAO fazer' — conflito registrado nas Instrucoes) |
| LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES | research/labs/crivagem-kummer-altas-dimensoes/lab.md | b9c9ded28c38264c42f6d1c185e989d27149b0c098c41444280fc0fcb6a11ee4 | entidade do lab: objeto e criterio de encerramento nao declarados |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 3e82f0c73f71e5e213a17f608702c3f789da51ab562a622fc3f5eb9d80db4e90 | protocolo da fase preparada |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | papel que executa, integral |
| T-024-BRIEFING | research/tarefas/T-024/briefing.md | 8b2e69297874685f4957177f93424572b23b79ccf0257e2f776e34fc011e01ad | briefing integral congelado (OP-046: instrucoes.md do bundle sai truncado) |

## Exclusoes

| caminho | motivo |
|---|---|
| obsidian/labs/crivagem_kummer_altas_dimensoes/README.md | classificado migrar=nao em labs-a.jsonl (andaime do rito do loop descontinuado); fora do escopo de T-024 |
| obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/avancos.md | classificado migrar=nao em labs-a.jsonl (andaime do rito do loop descontinuado); fora do escopo de T-024 |
| obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/diario.md | classificado migrar=nao em labs-a.jsonl (andaime do rito do loop descontinuado); fora do escopo de T-024 |
| obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/direcoes.md | classificado migrar=nao em labs-a.jsonl (andaime do rito do loop descontinuado); fora do escopo de T-024 |
| obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/estado.md | classificado migrar=nao em labs-a.jsonl (andaime do rito do loop descontinuado); fora do escopo de T-024 |
| obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/hipoteses.md | classificado migrar=nao em labs-a.jsonl (andaime do rito do loop descontinuado); fora do escopo de T-024 |
| obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/lab/briefings/TEMPLATE-briefing.md | classificado migrar=nao em labs-a.jsonl (andaime do rito do loop descontinuado); fora do escopo de T-024 |
| obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/lab/notas/TEMPLATE-nota.md | classificado migrar=nao em labs-a.jsonl (andaime do rito do loop descontinuado); fora do escopo de T-024 |
| obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/lab/scratch/README.md | classificado migrar=nao em labs-a.jsonl (andaime do rito do loop descontinuado); fora do escopo de T-024 |
| obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/propostas/TEMPLATE-proposta.md | classificado migrar=nao em labs-a.jsonl (andaime do rito do loop descontinuado); fora do escopo de T-024 |
| obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/propostas/fila.md | classificado migrar=nao em labs-a.jsonl (andaime do rito do loop descontinuado); fora do escopo de T-024 |
| obsidian/labs/crivagem_kummer_altas_dimensoes/codigo/script_multidimensional_kummer.py | arquivo nao-.md do lab: nenhuma fatia de inventario o classifica; classifica-lo e trabalho de curador, fora do escopo de T-024 — registrado para que a ausencia nao seja lida como esquecimento |
| obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/estado-operacional.json | arquivo nao-.md do lab: nenhuma fatia de inventario o classifica; classifica-lo e trabalho de curador, fora do escopo de T-024 — registrado para que a ausencia nao seja lida como esquecimento |
| obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/ledger.jsonl | arquivo nao-.md do lab: nenhuma fatia de inventario o classifica; classifica-lo e trabalho de curador, fora do escopo de T-024 — registrado para que a ausencia nao seja lida como esquecimento |
| research/migracao/inventario-bruto/labs-a.jsonl | lista de trabalho monopopulacional (13 linhas, 13 de 13 do mesmo lab): digest e contagens registrados nas Instrucoes; a ferramenta le a lista do repositorio por contrato |
| obsidian/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/PROPOSTA.md | precedente localizado pelo portao (C-073 confirmado): conferido nesta montagem e citado nas Instrucoes; nao e entrada da transcricao e nao entra no bundle |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
