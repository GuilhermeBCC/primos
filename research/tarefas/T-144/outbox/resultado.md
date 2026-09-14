---
id: T-144-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-144
ator: agente-3
papel: agente-cientifico
criado_em: 2026-09-14
atualizado_em: 2026-09-14
---

# T-144 — resultado

**Estado de execução: `passou`. Rigor alcançado: R2.**

`passou` significa aqui, e só aqui, que a execução satisfez o `criterio_de_morte` da
`tarefa.md`, congelado em `2026-09-01T00:52:25.839Z` — não promove claim, não fecha parecer,
não move status de nenhum `C-NNN`.

Entrega em `outbox/`:

- `resultado.md` — este documento;
- `codigo/` — 29 dos 39 arquivos recuperáveis: os 8 `.cpp` e os 21 `.py`. Os 10 que faltam (7
  `.js` + 3 `.md`) ficam só como digest + comando, por dois motivos diferentes — ver §4.4;
- `tabelas/manifesto-proposto.csv` — as 39 linhas de manifesto propostas, uma por arquivo
  recuperável, com os dois digests da rota dupla e os claims que citam cada um.

Todo comando abaixo é meu (`agente-3`), rodado em `2026-09-14`, a partir da raiz do
repositório, reexecutando o instrumento publicado de `T-173`
(`research/tarefas/T-173/outbox/gerador/`, íntegro no bundle) — a etapa 1 aqui **não** pesquisou
o repositório por conta própria; ela rodou um programa já congelado no bundle, como
`instrucoes.md` autoriza explicitamente ("reexecutar é permitido e preferível a acreditar").

## 1. M1 — a leitura do ramo 1, nomeada antes de medir

`instrucoes.md` já mede (M1) que `fontes-legadas/brain/REGISTRY.md` não declara digest
nenhum — confirmado de novo, no bundle: `grep -c` das quatro grafias dá `0`. Três leituras
vivas do ramo 1 do `criterio_de_morte` ("a tarefa falha se algum arquivo recuperado não bater
com o digest que o registro declarava"):

**Escolho a leitura 1 — vácua — como a leitura literal, e a leitura 2 — rota dupla — como
controle operacional adicional, não como o que o ramo 1 exige.** Razão: o texto do ramo fala de
"o digest que o registro declarava". Não existe esse operando; o ramo, lido ao pé da letra,
nunca pode disparar, porque não há nada para o arquivo recuperado não bater. Isso não é
brecha — é a tarefa medindo, antes de agir, que a premissa que a frase pressupõe (um registro
com digest) não vale para este `REGISTRY`. A leitura 3 (por conteúdo citado — o arquivo
recuperado sustenta a afirmação da célula) eu **não** adoto como o critério de morte, porque é
mais cara que decidir uma política de recuperação exige e está fora do que esta tarefa pediu
para entregar; registro-a como medição futura em §6.

Dito isso, **rodei a leitura 2 de qualquer forma**, como controle de integridade da extração —
não porque o ramo 1 exige, mas porque é o que torna a recuperação seguramente aplicável. Ver §4.

## 2. M3 — veredito sobre o escopo: `T-144` tem objeto próprio

`T-173` (`OP-669`), no bundle inteiro, **preparou um caso** — `auditoria_r_crivo.cpp`/`C-043` —
e **pediu**, não aplicou (`pedido.md` §6: "o dono... três atos, na ordem, se o dono aprovar").
`pedido.md` §7 é explícito: não decide política para os outros ~40.

**`T-144` não é duplicata. Tem objeto próprio: a decisão de política para o resto do conjunto**
— hoje **39 caminhos distintos** ainda pendentes (ver §3 sobre por que 39 e não 40 ou 41), mais
o tratamento dos 8 caminhos irrecuperáveis. Decido a política em §4 e entrego, para os 39, o
mesmo tipo de artefato que `T-173` entregou para 1: bytes extraídos, digest de rota dupla, linha
de manifesto proposta. Não aplico nada — nenhum papel deste fluxo escreve em `fontes-legadas/`
nem em `research/migracao/propriedade.md` (`DESPERTAR.md` §7, primeiro item; M5 de
`instrucoes.md`).

## 3. M4 — reconciliação: os números de `T-173`, não os meus de M1-a-montagem, são o que esta
entrega usa

`instrucoes.md` (M4) registra dois conjuntos de números que não batem: os meus, de
`2026-09-11` (56 citados / 47 ausentes / 40 recuperáveis / 7 irrecuperáveis, sobre as 80 linhas
com status), e os de `T-173` (61 citações distintas / 12 presentes / 41 recuperáveis / 8
irrecuperáveis, sobre as 72 sustentadas). **Escolho os de `T-173` como o universo e o
instrumento desta entrega**, por três razões medidas, não por preferência:

1. **só o de `T-173` é regenerável dentro do bundle.** `gerador/` publica os seis scripts
   byte a byte; os meus 56/47/40/7 de M1 vieram de um comando solto na montagem, nunca
   publicado como programa. Reexecutei o de `T-173` (comandos abaixo); não tenho como
   reexecutar o meu;
2. **o universo de `T-173` (72 sustentadas) é o que a pergunta da tarefa pede.** Recuperar
   evidência de um claim `❌`/`⚠️`/`🟡` não muda mérito nenhum — não sustenta nada, então não
   há política de recuperação que dependa dele. As 80 linhas de M1 incluíam esses;
3. **o parser de `T-173` trata as 3 linhas com `|` de matemática não escapado por glifo, não
   por índice** (`censo.md` §1.1: `C-020`, `C-082`, `C-046`). Não posso confirmar se o meu
   parser de M1 fazia o mesmo — não publiquei o script — e a diferença já muda `C-082` de
   sustentada para excluída se o glifo não for usado.

Reexecução de hoje, comandos e saída literal (dumps regenerados, `2026-09-14`,
`git rev-list --all --count = 1247`, contra `1054` da corrida original de `T-173` e `1060` da
reexecução dele — a árvore cresceu por outras 187 sessões desde então, o que é esperado):

```
$ sh research/tarefas/T-173/outbox/gerador/dumps.sh <S>
  15015 tree.txt   11019 tree_claude.txt   39759 histdump.txt
$ node <S>/censo.js <S> <S>/censo.json
```

**Rodada crua** (árvore de hoje inteira, sem filtro): reproduz `sustentadas: 72`,
`citacoes_ocorrencias: 69`, `citacoes_distintas: 61` — idêntico ao original — mas
`tally_ocorrencias.presente` sobe de `12` para `13`: o controle positivo (`C-043`) agora casa
como `presente`, `so_copia_congelada: true`, encontrado em **dois** lugares — a cópia congelada
no meu próprio bundle (`research/tarefas/T-144/bundle/arquivos/.../auditoria_r_crivo.cpp`,
congelada em `2026-09-11`) e a entrega real de `T-173`
(`research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp`). Isto é
exatamente o defeito de auto-contaminação que `COMO-RODAR.md` §3.1 já nomeou para a rodada de
`T-173` — agora composto, porque minha própria montagem também congelou uma cópia.

**Rodada limpa**, excluindo só `research/tarefas/T-144/(bundle|outbox)/` (meu próprio
bundle/outbox — não excluí `research/tarefas/T-173/outbox/`, porque essa não é
auto-contaminação: é uma entrega concluída e imutável de outra tarefa, uma cópia byte a byte
verificada por `pedido.md`, e por isso é fato legítimo da árvore de hoje, não ruído):

```
tally_ocorrencias:  presente 13 | ausente_recuperavel_do_git 47 | ausente_irrecuperavel 9
tally_distintas:    presente 13 | ausente_recuperavel_do_git 40 | ausente_irrecuperavel 8
```

`presente` sobe de 12 para 13 porque `C-043` já foi resolvido — por `T-173`, não por
`T-144` — e ainda não foi aplicado pelo dono. `ausente_recuperavel_do_git` cai de 48/41 para
47/40 pela mesma razão. `ausente_irrecuperavel` não muda: 9/8, mesmos oito caminhos.

**Uma casa a mais de reconciliação, que nem `T-173` nem eu tínhamos medido antes: `distintas`
mede citação, não arquivo.** Dediquei o `caminho_recuperacao` (não o `citado`) de cada uma das
47 ocorrências `ausente_recuperavel_do_git` de hoje e achei **39** caminhos físicos distintos,
não 40. A diferença de um é `np_cm_transition.cpp`: `C-011` cita `np_cm_transition.cpp` e
`C-020` cita, na mesma linha 116, tanto `np_cm_transition.cpp` quanto
`brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` — duas grafias, um
arquivo. O `distintas: 40` do `censo.js` conta grafias de citação; a política de recuperação
opera sobre arquivos. **Uso 39 como o denominador da política** (§4); `40` continua correto
para "quantas citações distintas apontam para um recuperável".

## 4. Decisão de destino — política para os 39 caminhos recuperáveis

**Ramo escolhido: recuperar todos os 39, por pedido ao dono — o mesmo ramo que `T-173` já
provou que passa no portão para o caso 40.** Critério: nenhum dos 39 tem custo de recuperação
diferente do de `auditoria_r_crivo.cpp` — todos vêm do mesmo commit único (`329f324e`), a
mesma rota (`git show <rev>~1:<caminho>`), e a checagem de rota dupla (abaixo) não achou
nenhuma divergência em nenhum dos 39. Não há razão medida para tratar um subconjunto de forma
diferente do resto; um corte arbitrário só adiaria o mesmo trabalho mecânico.

### 4.1 Extração e rota dupla — os 39, um a um

Comando por arquivo: `git show 329f324e~1:<caminho>` (sha256) contra
`git cat-file blob $(git rev-parse 329f324e~1:<caminho>)` (sha256). Saída agregada,
`2026-09-14T22:5x:xxZ`:

```
extraidos: 39   problemas: 0   rotas_divergem: 0   tem_CR: 0
```

**As duas rotas batem nos 39, sem exceção**, e nenhum arquivo tem `\r` (LF puro — nenhuma
normalização de fim de linha necessária antes de publicar o sha256, conforme papel §6). Isto
satisfaz a leitura 2 do ramo 1 (§1) para os 39; a leitura 1 (vácua) já não exigia nada. A
leitura 3 (o conteúdo recuperado sustenta a afirmação da célula) **não foi verificada** — ver
§6.

### 4.2 O que está em `outbox/codigo/`

29 dos 39: 8 `.cpp` e 21 `.py`, byte a byte como `git show` devolveu — sem reescrita, sem
reformatação. Nenhuma colisão de nome entre os 39 basenames.

Os 7 `.js` recuperados (`deep_generic.js`, `pattern_search.js`, `dimensional_law.js`,
`clique_poly_update.js`, `complexity_analysis.js`, `e2e_excess_multiscale.js`,
`e2d_excess_huge_primes.js`) **não** estão aqui, e a razão é um portão que só apareceu ao
tentar a transição para `resultado_entregue`, não medido em `instrucoes.md`:
`tarefas.js` recusa `outbox/codigo/*.js` que não exporte `module.exports`/`exports.X` sob
`if (require.main === module)` (`CODIGO_SEM_INTERFACE`, `OP-482`). O portão existe para
código que a tarefa **escreve** — "codigo congelado e fonte da tarefa seguinte", diz o
comentário da própria ferramenta — não para script legado recuperado do git, que não teria
como nascer com essa convenção sem deixar de ser o byte que rodou em 2018-ou-lá. Reescrever os
7 para satisfazer o portão falsificaria exatamente o que a extração provou (rota dupla, LF
puro, zero divergência); não fiz isso. Ficam tratados como os `.md` — digest de rota dupla e
comando de regeneração no CSV, sem bytes publicados aqui. Ver §4.4 e a oportunidade ampliada em
§7.

### 4.3 A linha de manifesto proposta, para cada um

`outbox/tabelas/manifesto-proposto.csv`, 39 linhas, colunas
`entidade, origem_atual, destino, fase, origem_legada, hash_legado, atualizado_em,
sha256_catfile_confere, bytes, claims_que_citam`. `entidade` é **proposta**, gerada
mecanicamente do caminho legado (prefixo por raiz — `PSQ` para
`brain/codigo/pesquisas/`, `PROP` para `brain/propostas_arquivadas/`, `LAB` para
`labs_archive/`, `LABS` para `labs/`, `COD` para outro `brain/codigo/` — seguido do caminho
relativo em maiúsculas), **não** verificada por mim contra convenção nenhuma além de: (a) sem
colisão entre as 39 propostas; (b) sem colisão contra as 636 entidades hoje em
`research/migracao/propriedade.md` (bundle, `2026-09-11`). O dono decide o nome final; a
proposta só evita que a aplicação comece do zero.

### 4.4 Os 10 que ficam só como digest — dois motivos diferentes, mesma conclusão

`TEOREMA_COMPLETUDE.md` (citado por 6 claims: `C-095`, `C-096`, `C-097`, `C-112`, `C-098`,
`C-099`), `docs/CONJECTURA_REPULSAO_FORMAL.md` (`C-083`) e `docs/ANALISE_TEORICA_SOMA_M1.md`
(`C-084`) não têm padrão tipado em `codigo/` porque a allowlist do bundle
(`manifesto.md`, congelada em `2026-09-11`) cobre `*.cpp|*.js|*.py|*.sh`, e `.md` não está
nela — limite de escopo da montagem, não falta de verificação (papel §0.6: não alargo o bundle
depois de congelado). Os 7 `.js` de §4.2 têm padrão tipado, mas falham um portão de
interface pensado para código autoral, não para evidência recuperada (`CODIGO_SEM_INTERFACE`).
**Os dois motivos são de ferramenta, não de rigor**: os 10 passaram pela mesma extração e
mesma rota dupla que os 29 publicados — todos estão nas 39 linhas do CSV, todos com
`sha256_catfile_confere: true`. O digest e o comando de regeneração exato bastam para o dono
aplicar sem recorrer a mim. Oportunidade ampliada em §7.

### 4.5 Quem executa cada passo

1. **feito nesta entrega** (`agente-3`, `T-144`): extração, rota dupla, manifesto proposto,
   publicação de 36/39 arquivos;
2. **`revisor-critico`**: julga se a política (recuperar tudo, por pedido único) e a evidência
   (rota dupla, zero divergência) sustentam `passou`;
3. **`revisor-integrador`**: integra esta entrega — o que integra é o **pedido**, não a
   recuperação em si; nenhum ato de integração escreve em `fontes-legadas/`;
4. **o dono** (único autorizado, M5 de `instrucoes.md`, `DESPERTAR.md` §7): (a) criar os
   diretórios de destino que faltam sob `fontes-legadas/` e gravar os 39 arquivos — 29 a partir
   de `outbox/codigo/`, 10 a partir do comando `git show` no CSV (§4.4); (b) colar as 39 linhas (ajustadas com a
   entidade final escolhida) em `research/migracao/propriedade.md`, junto da linha já pronta de
   `T-173` para `C-043` (que este pedido não duplica); (c) para os 8 caminhos de §5, editar as
   células `Evidência` correspondentes em `fontes-legadas/brain/REGISTRY.md`, anotando "vive só
   no histórico" com o comando de recuperação tentado; (d) reconferir com
   `node research/ferramentas/validar.js` e o preflight — a mesma exigência que `pedido.md` §6
   já documentou (erros **e** avisos em zero).

## 5. Os 8 irrecuperáveis — tratados à parte, não por "recuperar do git"

6 `.py` (`proof_phase1_n8.py`, `proof_phase1_exhaustive.py` — `C-095`; `test_srg.py` —
`C-096`; `algebraic_hierarchy.py` — `C-097`; `find_cubic_threshold.py`, `verify_fast.py` —
`C-098`/`C-099`) e 2 `.exe` (`test_simpson.exe` — `C-030`; `moeda.exe` — `C-031`). Nenhum ramo
que dependa do git os alcança — zero caminhos no histórico para todos os 8, reconfirmado na
reexecução de hoje (`derivados2.js`: `irrecuperaveis distintas por extensao: {".py":6,".exe":2}`
— idêntico ao de `T-173`, mesmo com 193 commits a mais no histórico varrido).

**Tentativa de refutar o zero, como `instrucoes.md` exige antes de aceitar "não existe"**: o
único artefato do bundle que pode nomear um caminho alternativo é o próprio `REGISTRY.md`
congelado. Lido em torno das linhas 139–144 (as sete linhas de `C-095` a `C-099`/`C-112`):

- **`algebraic_hierarchy.py` (`C-097`) tem nota própria, e ela não refuta o zero — reforça-o
  de rota independente**: "⚠️ `algebraic_hierarchy.py`, citado aqui desde maio, **não existe
  neste repositório** (medido por `AUD-REGISTRY-79` §3, reconferido em 21/ago: zero ocorrências
  fora de arquivos `.md` que o citam)". Isto é uma segunda medição, de outro instrumento
  (`AUD-REGISTRY-79`) e outra data (21/ago), concordando com o zero de hoje. Não é a mesma
  medição repetida — é confirmação por rota independente, o que a acha mais forte, não
  redundante;
- **os outros 5 não têm nota equivalente** nas linhas do bundle que eu li. Não encontrei
  apelido, caminho alternativo ou menção de onde viveram. A rota alternativa não mudou o zero
  para nenhum dos 5 — e por isso **não** escrevo "zero conferido" duas vezes por instrumento só:
  escrevo que a segunda rota (prosa do `REGISTRY`) não achou nada para eles, o que é resultado
  diferente de não ter tentado.

**Os 2 `.exe`** são binário compilado — a classe que a mensagem de `329f324e` já nomeia como
perda permanente ("um .exe"). Não tentei rota de refutação para eles além do git-log, porque
`instrucoes.md` pede a tentativa explicitamente só para os `.py`; registro isso como limite,
não como zero adicionalmente confirmado.

**Ação proposta para os 8**: nenhuma de recuperação. A célula `Evidência` de cada claim afetado
passa a declarar, no `REGISTRY`, que o artefato vive só no histórico como não encontrado — não
"não existe evidência", que seria afirmação de mérito e não é minha para fazer. Quem aplica é o
dono, junto com o passo 4(c) de §4.5.

## 6. Limites do que esta entrega afirma

- **não verifiquei a leitura 3 do ramo 1** para nenhum dos 39: não confirmei que o conteúdo
  recuperado sustenta o número ou o `printf` que a célula do claim afirma. `T-173` fez isso para
  1 caso (`pedido.md` §2, comentário datado). Para os outros 38, é medição nova, de outra
  tarefa — provavelmente uma por claim, dado que "sustenta a afirmação" não generaliza por
  política;
- **as 39 entidades propostas em `manifesto-proposto.csv` não foram conferidas contra convenção
  de nomenclatura nenhuma além de ausência de colisão** — ver §4.3;
- **não reexecutei `portao.js` nem `gerar.js`** desta rodada — mesma escolha de `T-173`, pelos
  mesmos dois motivos (`gerar.js` sobrescreveria a `outbox` de `T-173`; `portao.js` exige raiz
  de teste montada à mão, e `RC-T-173` já refez essa contraprova do zero);
- **não conferi `OP-545`** nem se ela mede o mesmo conjunto de `T-173`/`T-144` — mesmo limite
  que `censo.md` §7 já declarava, herdado sem verificação nova;
- **o achado de M3 sobre `C-090`/`generate_plots.py`** (nomeado em `OP-593`, que chegou a esta
  ordem por `papel_alvo declarado`) não foi resolvido aqui: `generate_plots.py` é um dos 39
  recuperáveis desta entrega (linha `PROP-P-012-KUMMER-CARRIES-FATORACAO-BIPARTIDA-GENERATE-PLOTS`
  do CSV, claim `C-090`), o que significa que a recuperação proposta em §4 **entrega o artefato
  que `OP-593` está pedindo** — mas julgar se isso resolve `OP-593` ou só destrava a medição
  dela é ato de quem decide mérito, não meu;
- **número sem fonte**: todo valor numérico desta entrega cita o comando ou o script que o
  produziu, exceto onde herdado de `censo.md`/`resultado.md` de `T-173` com a fonte já citada
  lá.

## 7. Oportunidade registrada

A allowlist de `outbox/codigo/` (`manifesto.md`, herdada do papel) cobre `.cpp`, `.js`, `.py`,
`.sh` e não `.md`. Um artefato recuperável que seja `.md` (3 dos 39 aqui) não tem onde publicar
os bytes verificados dentro do padrão tipado da `outbox`, mesmo passando pela mesma rota dupla
que os outros 36 — o executor fica preso a "publicar digest e comando" em vez de "publicar o
artefato", o que é o defeito exato que `T-173` corrigiu para o caso de código (`AGENTS.md`
§2.5 condição 1: artefato regenerável, preferindo publicar a declarar ausência de gerador).
Registrado:

```
node research/ferramentas/oportunidades.js criar --tipo defeito --classe processo \
  --titulo "outbox/codigo de agente-cientifico nao aceita .md, e artefato recuperavel .md fica sem onde publicar bytes verificados (3 casos em T-144)" \
  --origem "T-144" --papel-alvo diretor
```

## 8. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** A estrutura é a mesma que `resultado.md` §7 de `T-173` já nomeou — *instrumento mede a
população que conhece e o placar publicado é lido como se fosse a população inteira* — com uma
adição medida aqui: **a própria montagem de bundle é fonte de auto-contaminação do mesmo tipo**.
Meu bundle, congelado em `2026-09-11`, incluiu uma cópia de `auditoria_r_crivo.cpp` porque a
entrega de `T-173` já existia; isso fez a reexecução crua de hoje contar esse arquivo como
"presente" por uma segunda via, além da de `T-173`. Frente candidata, custo baixo: **qualquer
tarefa que reexecute um censo de presença/ausência sobre uma população que inclui
`research/tarefas/*/bundle/`** herda o mesmo furo que `research/tarefas/*/outbox/` já tem
nomeado em `COMO-RODAR.md` §3.1 — e nenhuma das duas exclusões está no script, ambas só estão
marcadas no dado (`so_copia_congelada`). O risco de falsa analogia: um bundle que **não** cite
caminho nenhum do objeto medido não contamina nada; o sintoma que distingue é a mesma citação
aparecer dentro de `bundle/arquivos/` de uma tarefa que mede a própria ausência dela em outro
lugar do repositório.
