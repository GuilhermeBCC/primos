---
id: bundle:45a09fc9-9c63-4140-a04e-9b1b13834f91:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:45a09fc9-9c63-4140-a04e-9b1b13834f91
---

# Instrucoes

Lote **s2-auditoria** da linhagem `sato_tate_vertical_cliques`, quarta geracao. T-001 (linhagem
inteira) estourou o teto de contexto e foi decomposta em 5 lotes (OP-016); T-017 e T-028 cairam
por recriacao de fila; T-038 entregou os 22 e foi cancelada com o parecer bloqueante `RC-T-038`
aberto. Esta tarefa **substitui T-038** e fecha os tres achados daquele parecer.

**Tudo que segue foi medido NESTA montagem, com os comandos nomeados, contra a origem viva em
`obsidian/`.** A heranca de T-038 foi reconferida numero a numero, e **dois numeros mudaram** —
estao marcados. Nao presuma a heranca; o que vale e o que esta aqui.

### O que mudou desde T-038, e por que repetir nao e repetir

`preparar-linhagem.js` foi consertado em 2026-08-15 as 14:45 (commit `bca4d17`, OP-080 parcial),
**depois** de `RC-T-038` ter sido escrito as 12:32. O ramo sem casamento nao imprime mais a
negativa falsa; imprime a varredura. Lido no fonte hoje (`sed -n '260,280p'
research/ferramentas/preparar-linhagem.js`), o texto emitido e, literalmente:

    nenhum rotulo de status ou rigor reconhecido nas 80 primeiras linhas. Isto e sobre a
    varredura, nao sobre o original: ele pode declarar em prosa ou em forma nao prevista, e a
    leitura cabe a fase migrada.

Isso e afirmacao sobre a varredura, e ela e verdadeira. O achado 1 de `RC-T-038` desaparece na
origem. **O criterio de morte (b) mede exatamente isso, e voce tem de rodar a medicao, nao
herda-la.**

**Ressalva que voce nao pode apagar, e ela e o resto do achado 1:** a frase emitida diz *"nas 80
primeiras linhas"*. Para `auditoria_split_irred_selberg_j_v1` (68 linhas) a janela **nao** e a
restricao — o arquivo inteiro cabe nela. A restricao e o **vocabulario de rotulos**. Se a sua
auditoria explicar o zero pela janela, voce repete a troca de causa que `RC-T-038` mediu, mesmo
com a ferramenta ja consertada. Diga: *"o vocabulario de rotulos nao reconhece a forma em que
este original declara"*.

### Portao de precedencia — percorrido nesta montagem, por constante e termo exato

Busca por termo exato em `obsidian/brain/REGISTRY.md` (congelado no bundle), nao por tema:

- **`C-075`, confirmado** (linha 124 do REGISTRY): *formula fechada de `c5(P_p)` via Frobenius de
  curvas de Legendre*, 147/147 primos. A linha destes 22 relatorios (T5/c5, orbitas, graus 7/8,
  c4/gamma) e a MESMA. **Transcrever nao afirma novidade**; se algo nesta entrega soar como
  descoberta, esta errado;
- **`C-097`, confirmado no REGISTRY (linha 141) e com parecer critico bloqueante ABERTO**
  (`research/revisoes/RC-C-097-...md`, `estado: aberta`, `severidade: bloqueante`, lido hoje).
  Nao e insumo desta transcricao. **Nao apoie nenhuma afirmacao em `C-097`** enquanto o parecer
  estiver aberto;
- **tema nao aparece como claim novo**: nenhum enunciado dos 22 foi encontrado como claim
  proprio no REGISTRY. Registro que **olhei**; ausencia de precedente nao prova originalidade, e
  aqui isso nem importa, porque a tarefa nao afirma nada — transcreve.

**Consequencia que vincula:** estes 22 entram na fase `preparada` como camada de auditoria da
linha `C-075`/`F-09`. O legado segue autoritativo. **Nada neles vira claim ativo.** Em
divergencia sobre o que ja foi validado, prevalece a leitura conservadora, que e a que nao
promove.

### Varredura de retratacao — normalizada por notacao, e o metodo esta descrito porque o negativo e propriedade dele

`OP-074` ensinou que um negativo vale o que a lista de termos vale. `OP-093` mostrou que a lista
corrigida ainda perde o **mesmo simbolo em outra grafia** (`O_256` unicode contra `$O_{256}$`
LaTeX). Por isso a varredura desta montagem **nao** compara strings cruas: normaliza os dois
lados antes (subscritos e sobrescritos unicode para digito, letras gregas para nome, remocao de
`$`, contrabarra, chaves, sublinhado, crase, asterisco, espaco, parenteses e acento circunflexo)
e so entao procura.

Cobertura: **as 13 retratacoes** de `obsidian/brain/.research/RETRACTIONS.md` (R-01 a R-13), nao
so `R-13`, com os simbolos de cada uma.

Resultado, sobre os 22 originais:

| varredura | resultado |
|---|---|
| string literal `R-NN` em qualquer dos 22 | **0 arquivos** |
| simbolos das 13 retratacoes, notacao normalizada | **0 ocorrencias reais** |
| simbolos de `R-13` especificamente (`c5(Gamma)`, `O256`, `O11`, `3p^5`, `315p^3`, `14712`, `43560`, `T[0]=(p-2)`) | **0** |

**Falso positivo medido, e ele fica registrado porque e o outro lado do conserto:** o termo
`GUE` (de `R-07`) casou em **7 dos 22** sob normalizacao, e as 7 sao falsas — a remocao de
espacos faz `GUE` casar dentro de `segue`/`consegue`. Reconferido com fronteira de palavra sobre
o texto cru (`\bGUE\b`): **0 ocorrencias**. Ou seja: normalizar resolve a grafia e cria o
problema oposto em termo curto. **Termo com menos de 4 caracteres tem de ser conferido por
fronteira de palavra no texto cru.** `OP-093` previu isso no proprio criterio de morte ("mais de
1 falso positivo = normalizou demais"); aqui foram 7, num termo de 3 letras.

**Colisao de notacao, registrada como colisao e nao como dependencia:** `R-11` retratou uma
identidade de Fourier (`(E2h)(r)=2h(2r)`, preprint Selberg Duplication).
`auditoria_split_irred_selberg_j_v1` e o unico dos 22 que contem a palavra *Selberg*, e trata de
soma sobre quadraticos monicos em `F_p` (lema J). **Objetos distintos.** Nao trate como
dependencia; nao a apague tambem.

### Propriedade — resolvida antes de qualquer leitura

`research/migracao/propriedade.md` cruzado contra os 22 caminhos: **0 dos 22 registrados**, 22
ausentes. Ausencia significa que a entidade nunca comecou a migrar, logo **`obsidian/` e
autoritativo com certeza** e nao ha dual-write contra o que proteger. Os 22 caminhos estao todos
em `obsidian/`, que e a condicao que `OP-025` exigiu. Nenhum conflito de propriedade.

### Entradas

A lista de trabalho, conferida nesta montagem:

    sha256 de research/migracao/inventario-bruto/sato-s2-auditoria.jsonl
    = 0b7311765bf1148a5aab4907e951d81c51df3cc960d541de404b2aa508246083
    16.708 bytes, 30 linhas, 22 sim / 8 talvez, populacao unica (os 22 sim vem todos de
    obsidian/labs/sato_tate_vertical_cliques/teorias/) — passa direta no filtro de OP-048.

A lista **nao pode** ser congelada pela montagem (`.jsonl` sem front matter); a ferramenta a le
por caminho, por contrato. Confira o digest antes de rodar.

Os 22 corpos legados estao congelados em `arquivos/` (linhas `LEG-STV-S2-01` a `LEG-STV-S2-22`
da tabela de Arquivos), somando **62.645 bytes**. Todos os 22 sao **UTF-8 validos** — verificado
com `TextDecoder("utf-8",{fatal:true})` arquivo a arquivo. Isto importa: `OP-098` mediu 250 dos
1.195 arquivos textuais deste lab em UTF-16LE, que `montar-contexto.js` recusa com
`INVALID_TEXT`. **Nenhum dos 250 esta neste lote**, e por isso a montagem nao perdeu fonte —
mas o lab tem esse passivo e ele nao e desta tarefa.

Tambem congelados: `research/labs/sato-tate-vertical-cliques/lab.md` (contem *Tecnicas
descartadas*, com `R-13`), `research/governanca/protocolos/migracao-entidade.md` (define a fase
`preparada`), `research/migracao/MAPEAMENTO-LEGADO.md`, o nucleo do brain (`REGISTRY.md`,
`STATE.md`, `RETRACTIONS.md`) e o perfil normativo.

### Os IDs sao deterministicos e estao pre-registrados — inclusive os truncados

Medidos nesta montagem com o proprio `idsUnicos` da ferramenta. Os 22 estao na allowlist da
outbox, e a allowlist E a lista. **Tres saem truncados no limite de 54 caracteres do slug, e
isso e comportamento deterministico pre-registrado aqui, nao defeito:**

    STV-auditoria-constancia-orbital-p41-sem-baseline-grau    (perde o sufixo "7-v1")
    STV-auditoria-vetores-recorrentes-sem-baseline-grau7-v    (perde o sufixo "1")
    STV-diagnostico-traco-cubico-representante-legendre-v1    (perde o sufixo "-beta")

O corte e em **54** caracteres, nao 50 — o manifesto de T-038 dizia 50, e o numero estava
errado; medido hoje, os tres tem exatamente 54, e um quarto ID
(`STV-auditoria-cancelamento-grau7-grau8-multi-primos-v1`) tem 54 **sem** ser truncado. O corte
nao deixa marca de elisao, o que e `OP-094` — nao e desta tarefa consertar, e voce nao renumera.

Os basenames nao casam o padrao de ID local (`B-`, `N-`, `P-`, `exp-`), entao os IDs vem do slug
do nome do arquivo — **nenhum ID historico e renumerado**. Se qualquer ID sair diferente dos 22
da allowlist, a ferramenta mudou de comportamento e isso e achado, nao detalhe.

### Declaracoes transcritas — o numero mudou, e o criterio 4 muda com ele

`transcrever()` rodado hoje sobre as 22 origens devolve **63** declaracoes, **nenhuma com valor
vazio**. T-038 media 62 com uma vazia. Os dois numeros mudaram porque a ferramenta foi
consertada entre as duas rodadas:

- `auditoria_promocao_s512_c3_k5_v1` passou de 3 para **4** declaracoes: alem de `Status:`
  (linha 5) e `Nivel de rigor:` (linha 7), a ferramenta agora casa `status_global: PASSOU`
  (linha 59) e resolve o `Status:` vazio da linha 78 pelo valor da cerca seguinte (linha 81),
  emitindo `Status: status: PASSOU`. **A pendencia que `RC-T-038` achado 3 decidiu como
  "transcrita com valor vazio" nao existe mais neste lote** — o valor foi buscado. `OP-079`
  segue aberta como classe; este caso, aqui, esta resolvido;
- `auditoria_beta_fronteira_degenerada_3f2_U_v1` devolve **2**;
- `auditoria_split_irred_selberg_j_v1` devolve **0** (ver abaixo);
- os outros 19 devolvem **3** cada.

**Enuncie o criterio 4 pelo que ele mede — isto e o achado 2 de `RC-T-038`, e nao e negociavel:**

> *63 declaracoes casadas pelo vocabulario de rotulos dentro da janela de 80 linhas, nenhuma
> promovida.*

**Nunca escreva "nem perdidas".** A origem tem declaracoes que o vocabulario nao ve, e esta
montagem mediu tres provas disso:

1. `auditoria_split_irred_selberg_j_v1` declara `PASSOU` em 21/21 primos na **linha 43** e
   promove o elo split/irredutivel a **R3** na **linha 55**, ambas em prosa sob `## Resultado` e
   `## Decisao`. O arquivo tem 68 linhas: **a janela nao e a restricao**;
2. `diagnostico_traco_cubico_representante_legendre_v1_beta` traz na **linha 99** *"Nao promovido
   a R3: falta provar o total agregado"* — fora das 3 citadas para esse documento;
3. `auditoria_promocao_s512_c3_k5_v1` (236 linhas) tem **4 linhas casaveis pelo vocabulario alem
   da linha 80** (linhas 81, 131, 135, 167) que **nao** sao transcritas. Aqui a janela **e** a
   restricao — e a diferenca entre este caso e o (1) e exatamente a distincao que `RC-T-038`
   cobrou.

### O caso `auditoria_split_irred_selberg_j_v1` — o que a entrega tem de dizer, e o que nao pode dizer

Rodado o transcritor corrigido, este documento sai com **0 declaracoes casadas** e o cabecalho
traz a frase de varredura, nao a negativa. Confira que e isso mesmo que saiu.

**Pode dizer:** que o vocabulario de rotulos nao reconheceu nenhuma declaracao neste original;
que o original declara, em prosa, `PASSOU` (linha 43) e promocao a `R3` (linha 55); que a leitura
cabe a fase `migrada`.

**Nao pode dizer:** que o zero e *"verdade conferida"* (foi essa certificacao que derrubou
T-038); que a causa e a janela de 80 linhas; que o original *"nao declara status ou rigor"*.
Registre tambem que a propria lista de trabalho ja trazia o sinal — o campo `estado_aparente`
desta linha do `.jsonl` diz *"Resultado PASSOU em 21/21 primos testados."* — e que voce leu a
linha, nao so o hash da lista.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo STV \
      --lista research/migracao/inventario-bruto/sato-s2-auditoria.jsonl \
      --destino research/tarefas/T-051/outbox/linhagens \
      --ator <seu ator>

**A extensao `.jsonl` e obrigatoria e a `tarefa.md` a omitiu.** Lido em
`research/ferramentas/preparar-linhagem.js`, `--lista` vai direto para `path.resolve` e
`fs.readFileSync` sem completar extensao: o comando como esta escrito na secao Instrucoes da
`tarefa.md` (`--lista research/migracao/inventario-bruto/sato-s2-auditoria`) falha com `ENOENT`.
Use o comando acima, com `.jsonl`. Correcao de montagem, registrada e nao silenciada.

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve em `outbox/linhagens/stv/`
e o pedido de integracao em `outbox/propriedade-pendente.md`, e **nao toca** o canonico. Sem
`--destino` ela escreve no canonico, o que este papel nao pode fazer. Cada preparado gera um
companheiro `.log.md` (historico do arquivo): estao na allowlist como opcionais, e sao efeito
automatico da ferramenta, nao escolha sua.

A auditoria de fidelidade vai em **`outbox/auditoria-fidelidade-stv-s2.md`** — nome exato.
`RC-T-038` registrou que a tarefa anterior prometia `auditoria-fidelidade.md` e entregou outro
nome; procedimento e eixo do `revisor-integrador`, e aqui o nome esta fixado para nao repetir.
Declare nela o destino canonico pretendido — `research/migracao/auditorias/stv-s2-preparada-<AAAA-MM-DD>.md`
— para o integrador coloca-la la no segundo ato. **Nao escreva** em `research/migracao/auditorias/`.

O segundo ato **nao e seu**: `preparar-linhagem.js aplicar` e ato do `revisor-integrador`, e e
ele quem reverifica a procedencia contra o legado antes de mover.

### Limites desta montagem, registrados porque omiti-los seria o defeito

1. **`bundle/papel.md` e um ponteiro de 312 bytes e nomeia `montador-contexto`, nao o papel de
   quem executa.** A ferramenta o deriva do campo `papel:` de `tarefa.md`, que nesta rodada e o
   meu. Por isso o papel real do executor — `research/governanca/papeis/agente-cientifico.md`,
   7.484 bytes de conteudo integral — foi **incluido deliberadamente na tabela de Arquivos** e
   chega por `arquivos/`. Leia-o de la. Isto e `OP-143`, contornado aqui e nao consertado;
2. **os 22 originais nomeiam 70 artefatos nao-`.md` que o bundle nao congela** — 25 produtores
   `.py` em `validacoes/` e 45 saidas `.txt`/`.csv` em `resultados/` (contados com grep sobre os
   22). Nao tem front matter, nao sao entidades resolviveis e o inventario de migracao so cobre
   `.md` (`OP-073`). **Isto nao bloqueia esta tarefa** porque a tarefa e transcricao verbatim e
   nao avalia numero nenhum — mas voce **nao pode** afirmar procedencia de valor algum contido
   nos 22, porque o produtor nao esta no bundle (`OP-151`, `OP-153`). Estao listados nas
   Exclusoes;
3. **as 21 ferramentas de `research/ferramentas/` nao entram no bundle** (`OP-141`: o metadado
   delas vive em `// research-meta` e o parser devolve `null`). `preparar-linhagem.js`, que voce
   vai rodar, **nao esta congelado** — o comportamento dele foi medido nesta montagem e esta
   descrito acima, e e contra essa descricao que voce confere;
4. **as duas copias do ledger de retratacoes divergem em texto** (`OP-137`): a linha `R-13` de
   `RETRACTIONS.md` fala em *5 camadas BigInt* e a do `REGISTRY.md` em *8 camadas*. A varredura
   desta montagem usou a **uniao dos simbolos das duas**, entao o negativo nao depende de qual
   copia esta certa.

### Permissoes

**Pode:** ler o bundle; rodar `preparar-linhagem.js` (ato 1, com `--destino`) e comandos de
leitura sobre os caminhos que a lista de trabalho nomeia; escrever **somente** dentro de
`outbox/`.

**Nao pode:** escrever em `obsidian/`; escrever em `research/linhagens/`,
`research/migracao/propriedade.md` ou `research/migracao/auditorias/`; rodar
`preparar-linhagem.js` sem `--destino`; rodar `preparar-linhagem.js aplicar`; passar
`--aceitar-multi-populacao`; preparar qualquer um dos 8 `talvez`; decidir o destino dos 8
`talvez` (e do dono); promover claim; classificar epistemologicamente; atribuir campo
epistemologico no front matter; renumerar ID historico; avancar a fase para `validada` ou
`migrada`; apoiar afirmacao em `C-097` enquanto o parecer bloqueante estiver aberto.

### Criterios de aceitacao

1. **22** documentos preparados em `outbox/linhagens/stv/`, IDs exatamente os 22 da allowlist
   (incluindo os 3 truncados pre-registrados em 54 caracteres), sem renumeracao;
2. corpo verbatim conferido (`dest.endsWith(orig)`), 22 de 22, contra as copias congeladas em
   `arquivos/`;
3. digest SHA-256 de cada origem registrado no preparado e conferido contra a copia congelada —
   os digests integrais estao nas linhas `LEG-STV-S2-01` a `LEG-STV-S2-22` da tabela de
   Arquivos; qualquer divergencia **para** a entrega e vira achado;
4. declaracoes conferidas e enunciadas assim: **63 declaracoes casadas pelo vocabulario de
   rotulos dentro da janela de 80 linhas, nenhuma promovida**. Nomeie as tres declaracoes
   medidas que o vocabulario **nao** ve (split_irred linhas 43 e 55; traco_cubico linha 99;
   promocao linhas 81/131/135/167). **A palavra "perdidas" nao aparece na entrega**;
5. **nenhum campo epistemologico atribuido** alem do `tipo_documento` que cada linha da lista
   declara (os tres tipos presentes no lote sao `avaliacao.relatorio_validacao`,
   `avaliacao.auditoria` e `formal.derivacao` — a ferramenta grava o que a linha declara e voce
   nao escolhe);
6. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`; os 8 `talvez` intocados e
   declarados como pendencia de decisao do dono, **nao** como cobertos;
7. auditoria de fidelidade em `outbox/auditoria-fidelidade-stv-s2.md`, com o destino canonico
   declarado, e **sem** a certificacao de "verdade conferida" sobre o zero de split_irred;
8. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   nomeadamente: que a varredura das 13 retratacoes foi refeita por voce com normalizacao de
   notacao e deu zero; que os 8 `talvez` aguardam decisao do dono; que o portao de precedencia
   achou `C-075` confirmado cobrindo a linha, de modo que a transcricao nao afirma novidade; e
   que nenhum valor numerico dos 22 tem procedencia conferida, porque os 70 produtores nao
   estao no bundle.

### Criterio de morte — duas medicoes independentes

**(a) tamanho do bundle.** `tarefa.md` pre-registra falha se o bundle ultrapassar 1.000.000
bytes textuais na montagem. **Medido nesta montagem: nao disparou.** Sao **58** fontes
resolvidas, e o total ficou **abaixo de metade do teto**. O numero exato esta em
`bundle/prova-contexto.md`, linha *"Total de bytes de origem"* — e nao esta repetido aqui de
proposito: este texto entra na conta, entao um total escrito aqui mudaria o total ao ser
escrito, e o numero deixaria de casar com a medicao. Leia-o de la. E maior que os 371.072 B que
T-038 mediu em 57 fontes por dois
motivos identificados: `obsidian/brain/REGISTRY.md` cresceu (hash mudou de `83bfc67...` para
`6b62cde...`, 31.670 B hoje) e esta montagem acrescentou de proposito
`research/governanca/papeis/agente-cientifico.md`. Nenhum dos dois e sinal de que a entrada do
lote mudou: os 22 corpos legados somam os mesmos 62.645 B, com os mesmos 22 digests de T-038.
Se voce ler um numero acima do teto ali, a entrada mudou e isso e oportunidade com o novo
tamanho — nao o bloqueio silencioso de `OP-016`.

**(b) a negativa falsa.** Rodado o transcritor corrigido, se **qualquer** um dos 22 preparados
afirmar ausencia de status ou rigor sobre origem que declare — reproduzindo o achado 1 de
`RC-T-038` —, a tarefa **falha**, porque entao o conserto de `OP-080` nao alcanca este lote.
Verificacao minima obrigatoria: `STV-auditoria-split-irred-selberg-j-v1`, contra a origem que
declara `R3` na linha 55 e `PASSOU` na 43. **Medido nesta montagem com a ferramenta de hoje: o
ramo que emitia a negativa nao e mais alcancavel, e o documento sai com a frase de varredura.**
Voce reproduz a medicao no preparado que voce mesmo gerar; se divergir do que esta aqui, o
divergente e o achado.

A isencao de criterio de morte cientifico permanece: transcricao verbatim nao testa hipotese.
Qualquer divergencia de digest ou de corpo **interrompe** a entrega e vira achado — parcial
silencioso e o defeito, nao a falha.

Use somente o bundle. Nao leia o repositorio alem do que a lista de trabalho nomeia, e nao
escreva fora da outbox. Se faltar contexto, registre a lacuna — nao pesquise por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
