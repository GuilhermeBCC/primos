---
id: bundle:3f7a939b-6e48-4adc-bf7a-ee5bb933f77d:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:3f7a939b-6e48-4adc-bf7a-ee5bb933f77d
---

# Instrucoes

Contexto do lab: documento unico — generalizacao do ruido central do coeficiente binomial
para coeficientes multinomiais `M_k(n) = (kn)!/(n!)^k`. Diferente do caso de T-035, o lab de
destino `LAB-GENERALIZACAO-RUIDO-CENTRAL` **tem objeto declarado** (diretor agente-1,
2026-08-14), com criterios de encerramento `resolvida | abandonada | absorvida`. O proprio
lab registra **sobreposicao nao resolvida** com `LAB-P007-LEI-PARABOLICA-R3`, que absorveu a
proposta `P-007` e se declara sede unica da linha do binomial geral `binom(mn, rn)`. Isto NAO
bloqueia esta tarefa: transcricao verbatim nao resolve sobreposicao de labs, e resolver e
trabalho do diretor, nao seu. Voce so precisa saber que a sobreposicao existe para nao ler o
documento legado como linha nova.

### Escopo

Preparar para a fase `preparada` o UNICO documento marcado `migrar=sim` do lab
`generalizacao_ruido_central`, com prefixo de linhagem **GRC**. Transcricao verbatim: nada e
reescrito, reinterpretado, reclassificado ou renumerado.

As outras **12** linhas deste lab no inventario estao `migrar=nao` (andaimes do loop legado:
LOG_PESQUISA, README, material de `pesquisa/`, script `script_ruido_k_central.py`). Elas nao
entram, e nao ha decisao do dono pendente sobre elas nesta tarefa.

O prefixo **GRC** nao tem uso previo: `research/linhagens/` tem `ccl`, `ces`, `ctb`, `icg`,
`ipr`, `kum`, `lgb`, `mer`, `prp`, `psq` e `shd`, e `propriedade.md` nao registra nenhuma
entidade `GRC-`. Medido nesta montagem.

### Portao de precedencia — percorrido na montagem, e o resultado VINCULA

Busca por constante e termo tecnico exato em `REGISTRY.md`, `STATE.md` e `RETRACTIONS.md` —
nao por tema:

- **`C-091`, confirmado (30/mai):** *"Fatoracao Bipartida do Coeficiente Binomial Central
  binom(2n,n) = A_n B_n; ruido exato C = 1/2 + eta(1/2) = (1-sqrt(2))zeta(1/2) = 1.1048986"*,
  artefato `06_central_binomial_factorization.py`. **E exatamente a lei que o §1 do documento
  reata como premissa** (`ln A_n ~ C sqrt(2n)`, `C ~ 1.1048986`). A ressalva do proprio
  REGISTRY acompanha: a constante e exata (analitica), mas a convergencia **numerica** e
  lenta — `ln A_n / sqrt(2n) ~ 1.14` em `n <= 3M`, confirmacao numerica so a ~4%. Transcrever
  nao apaga a ressalva. `C-091` esta na fase `preparada` em `propriedade.md`, logo
  `obsidian/` e autoritativo e o enunciado entra pelo portador legado `REGISTRY.md`, ja
  congelado no bundle;
- **a generalizacao que o documento propoe JA E a linha da proposta `P-007`**
  (`propostas/P-007_ruido_multinomial_linear/`, artefato da fronteira `F-08`): a hipotese de
  escala linear-aditiva `C_k ~ (k-1)*C` via produto telescopico
  `M_k(n) = prod binom((i+1)n, n)` e o conteudo de `P-007`, hoje absorvida por
  `LAB-P007-LEI-PARABOLICA-R3` (objeto: forma fechada de `C_infinito(theta)` ancorada em
  `C-091`). `F-08` mantem aberto, em "Proximos passos", *"derivar constante de ruido exata
  para C(mn,n)"* — a linha esta viva e a sede e o lab a montante. O documento e o
  PRE-REGISTRO legado dessa linha, nao um resultado inedito e nao uma linha nova;
- **`C-092`, `C-093`, `C-094` — 🟡 sub-R3 (auditoria P-012), mesma fronteira `F-08`:**
  adjacentes, nenhum deles citado pelo documento. Consequencia pratica para voce: a frase
  final do documento invoca um *"Teorema Fundamental da Fatoracao de blocos binomiais"* —
  no REGISTRY **nao existe teorema confirmado com esse nome**; o que ha de confirmado e
  `C-091`, e o que ha de Kummer analitico (`C-093`) esta 🟡 com atribuicao a Kummer
  (1852)/Legendre. Transcreva verbatim e nao promova a frase a teorema;
- **nenhuma retratacao toca a linha:** buscado `multinomial`, `P-007`, `C-091..C-094`,
  `Kummer` em `RETRACTIONS.md` — zero ocorrencias. `R-01`..`R-13` nao tocam ruido de
  carries/multinomial;
- **colisao de notacao, registrada para voce nao cruzar:** `M_k` em `C-082` (REGISTRY) e
  OUTRA quantidade — variancia de extensao multiescala — sem relacao com o multinomial
  `M_k(n)` deste documento. Mesmo simbolo, objeto distinto;
- **termos que NAO aparecem** em `REGISTRY.md`, `STATE.md` nem `RETRACTIONS.md`:
  `C_3`, `C_4`, `C_5`, `C_6` do documento (as constantes empiricas `2.19`, `3.26`, `3.96`,
  `4.92`). Fica registrado que olhei — **ausencia de precedente nao prova originalidade**;
  aqui a presenca de `C-091` + `P-007` ja decidiu a questao.

**Consequencia direta, e ela vincula:** transcrever este documento NAO cria enunciado novo.
Ele entra na fase `preparada` como pre-registro legado da linha `P-007`/`F-08`, o legado
segue autoritativo, e nada nele vira claim ativo. A hipotese de linearidade `C_k ~ (k-1)*C`
permanece **hipotese** — as constantes empiricas do §3 sao fits em `N = 10.000`, sem forma
fechada. Nao promova, nao reclassifique, nao "atualize" o texto para refletir o estado atual
da linha. Em divergencia sobre o que ja foi validado, prevalece a leitura conservadora, que
e a que nao promove.

### Entradas

Congeladas em `arquivos/`: o corpo legado (2.490 bytes),
`research/labs/generalizacao-ruido-central/lab.md`,
`research/governanca/protocolos/migracao-entidade.md`, `research/migracao/MAPEAMENTO-LEGADO.md`,
o nucleo do brain (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) e o perfil normativo.

**CONFLITO REGISTRADO — a lista de trabalho cobre SEIS populacoes, e por isso ela nao pode
ser usada como esta.** `research/migracao/inventario-bruto/fatia-pequena-manual.jsonl` tem 27
linhas e **20** marcadas `migrar=sim`, espalhadas por `obsidian/artigos/`,
`obsidian/engenharia/` e cinco labs. **Uma** delas e deste lab.

Desde `OP-048` a ferramenta recusa lista multi-populacao em vez de misturar em silencio,
entao apontar `--lista` para o arquivo bruto **falha** com a mensagem de populacoes distintas
— nao produz lote errado. Isso nao dispensa a filtragem: e ela que faz a tarefa andar, e
**nao** se resolve passando `--aceitar-multi-populacao true`, que prepararia quatro labs
alheios e dois diretorios de artigos sob o prefixo `GRC`.

**Resolucao pre-registrada, dentro das suas permissoes:** derive a lista filtrada para
`outbox/lista-grc.jsonl` — que esta na allowlist — e aponte `--lista` para ela. Comando
exato, rodado da raiz do repositorio, por `node -e` ou em um `.js` temporario seu:

    const fs = require("fs");
    const origem = "research/migracao/inventario-bruto/fatia-pequena-manual.jsonl";
    const linhas = fs.readFileSync(origem, "utf8").split(/\r?\n/).filter(Boolean)
      .filter((l) => { const o = JSON.parse(l);
        return o.caminho.includes("/generalizacao_ruido_central/") && o.migrar === "sim"; });
    fs.writeFileSync("research/tarefas/T-036/outbox/lista-grc.jsonl", linhas.join("\n") + "\n");
    console.log(linhas.length);

Confira antes de prosseguir — se qualquer um dos tres nao bater, pare e registre achado:

    sha256 de research/migracao/inventario-bruto/fatia-pequena-manual.jsonl (a origem)
    = 2ffaa58fbc5593ac5a1ffb98ddfa0707c8ff0afae325504c40d6ab02de4d3e50   (13125 bytes, 27 linhas)

    sha256 de research/tarefas/T-036/outbox/lista-grc.jsonl (a lista derivada)
    = 03741e1d2c8be17b80cecae4a1b0dc72650ea9bbd3710816ab362532c4e006d1   (463 bytes, 1 linha)

    o comando imprime 1

A linha e copiada verbatim da origem: filtrar nao reescreve nenhum campo. Ela declara
`tipo_documento: formal.modelo_teorico` (termo legado `modelo`), e e esse valor que a
ferramenta grava no front matter do preparado — voce nao escolhe tipo, nem "corrige" para
hipotese: o rotulo veio da classificacao manual do inventario e a reclassificacao canonica e
de revisor, nao sua.

O bundle nao existe para alimentar a ferramenta — ela le o repositorio por caminho, por
contrato. A copia congelada existe para a **conferencia**: e contra ela que se confere corpo
verbatim e digest.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo GRC \
      --lista research/tarefas/T-036/outbox/lista-grc.jsonl \
      --destino research/tarefas/T-036/outbox/linhagens \
      --ator <seu ator>

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve o documento em
`outbox/linhagens/grc/` e o pedido de integracao em `outbox/propriedade-pendente.md`, e **nao
toca** `research/linhagens/` nem `research/migracao/propriedade.md`. Sem `--destino` ela
escreve no canonico — o que este papel nao pode fazer.

O ID e deterministico, foi medido nesta montagem com o proprio `idsUnicos` da ferramenta, e
ja esta na allowlist da outbox:

    GRC-01-modelo-ruido-k-central <- obsidian/labs/generalizacao_ruido_central/01_modelo_ruido_k_central.md

O basename nao casa o padrao de ID local (`B-`, `N-`, `P-`, `exp-`), entao o ID vem do slug
do nome do arquivo — e por isso o `01` inicial sobrevive: nenhum ID historico e renumerado
porque o legado nao numera este documento em serie propria. Se sair diferente, a ferramenta
mudou de comportamento e isso e achado, nao detalhe.

**Medido tambem, para voce nao ler como defeito:** `transcrever()` sobre esta origem devolve
lista **vazia** — o documento nao tem linha de `Status:`, `Nivel:`, `Rigor:`, `Validade:` nem
cabecalho equivalente nas primeiras 80 linhas. O preparado vai dizer *"o original declara:
nada sobre status ou rigor"*, e aqui isso e **verdade conferida**, nao o defeito de
transcricao de menos que `OP-039` registrou. Confira e diga isso no `resultado.md`.

O segundo ato **nao e seu**:
`preparar-linhagem.js aplicar --outbox research/tarefas/T-036/outbox` e ato do
`revisor-integrador`, e e ele quem reverifica a procedencia contra o legado antes de mover
qualquer coisa para a superficie canonica.

### Conflito registrado: onde vai a auditoria

A tarefa exige auditoria de fidelidade registrada, e o destino canonico dela e
`research/migracao/auditorias/` — onde **nenhum papel do fluxo escreve**. **Nao resolva
escrevendo la.** Produza a auditoria em `outbox/auditoria-fidelidade-grc.md`, declarando no
proprio documento o destino canonico pretendido —
`research/migracao/auditorias/grc-preparada-<AAAA-MM-DD>.md`, no padrao de
`ctb-preparada-2026-08-05.md` — para o integrador coloca-la la no segundo ato.

### Permissoes

Pode: ler o bundle; derivar `outbox/lista-grc.jsonl` da lista bruta pelo comando acima; rodar
`preparar-linhagem.js` (ato 1, com `--destino`) e comandos de leitura sobre o caminho que a
lista nomeia; escrever **somente** dentro de `outbox/`.

Nao pode: escrever em `obsidian/`; escrever em `research/linhagens/`,
`research/migracao/propriedade.md` ou `research/migracao/auditorias/`; rodar
`preparar-linhagem.js` sem `--destino`; rodar `preparar-linhagem.js aplicar`; passar
`--aceitar-multi-populacao`; promover claim (a barra e AGENTS.md 2.5 e quem a atravessa e o
`revisor-integrador`); classificar epistemologicamente; renumerar ID historico; avancar a
fase para `validada` ou `migrada`; resolver a sobreposicao entre
`LAB-GENERALIZACAO-RUIDO-CENTRAL` e `LAB-P007-LEI-PARABOLICA-R3` (e do diretor).

### Criterios de aceitacao

1. `outbox/lista-grc.jsonl` derivada com os tres digests/contagens conferidos, e nenhuma
   linha de outra populacao nela — 1 de 1, de `generalizacao_ruido_central`;
2. corpo verbatim conferido (`dest.endsWith(orig)`), 1 de 1, contra a copia congelada em
   `arquivos/`;
3. digest SHA-256 da origem registrado no documento preparado e conferido contra a copia
   congelada — as duas colunas batem ou a entrega para. A origem tem
   `adcffbf209381038b9c3d785b0f846d06492135fa659040d5921227095a8c897`, 2.490 bytes;
4. ID final `GRC-01-modelo-ruido-k-central`, sem renumeracao;
5. **nenhum campo epistemologico atribuido** no front matter alem do `tipo_documento` que a
   propria linha da lista declara: a preparacao transcreve, nao atribui;
6. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`;
7. auditoria de fidelidade em `outbox/auditoria-fidelidade-grc.md`, com o destino canonico
   declarado;
8. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   nomeadamente: o conflito da lista multi-populacao e o que voce fez a respeito; a lista
   vazia de declaracoes transcritas; e que o portao de precedencia ja achou `C-091`
   confirmado (a lei base) e `P-007`/`LAB-P007-LEI-PARABOLICA-R3` (a mesma generalizacao,
   como linha viva a montante), de modo que a transcricao nao afirma novidade.

### Criterio de morte

A tarefa carrega isencao registrada em `tarefa.md`: transcricao verbatim nao testa hipotese,
e a correcao se decide pelo digest conferido na integracao. Nao ha hipotese a falsear, logo
nao ha criterio de morte a pre-registrar, e nao ha estatistica candidata que exigisse modelo
nulo. O que substitui: **qualquer** divergencia de digest ou de corpo interrompe a entrega e
vira achado — parcial silencioso e o defeito, nao a falha.

O teto de contexto foi medido nesta montagem e nao foi atingido: as 36 fontes resolvidas
somam 309.519 bytes, contra teto de 1.000.000. Se tivesse estourado, a saida seria decompor,
nunca truncar.

Use somente o bundle. Nao leia o repositorio alem do que a lista de trabalho nomeia, e nao
escreva fora da outbox. Se faltar contexto, registre a lacuna — nao pesquise por conta
propria.
