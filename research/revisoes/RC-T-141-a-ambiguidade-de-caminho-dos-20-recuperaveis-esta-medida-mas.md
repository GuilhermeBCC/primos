---
id: RC-T-141
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-141
ator: agente-3
severidade: maior
estado: resolvida
origem: T-141
criado_em: 2026-09-02T20:56:51-03:00
atualizado_em: 2026-09-03T14:01:58-03:00
---

# RC-T-141 — a ambiguidade de caminho dos 20 recuperaveis esta medida, mas a divergencia de BYTES entre os candidatos e afirmada sem medicao possivel: o inventario e name-only

## Contrato e execução

**O que a entrega promete afirmar.** `T-141` pede tres contagens (artefatos de codigo citados
pelas celulas `Evidencia` dos 80 claims; quantos existem hoje; quantos sao recuperaveis de
`329f324e^`), as tres opcoes de destino com custo e consequencia, uma recomendacao que pese os
DOIS custos da opcao (b) — claims e pareceres fechados —, e o texto exato que as celulas
`Evidencia` passariam a ter. Criterio de morte em tres ramos: (a) recuperar bytes que nao batem
com o digest declarado; (b) recomendar sem as tres contagens; (c) decidir nao recuperar e deixar
a celula afirmando o que nao vale.

**O que o artefato de fato mede, conferido de forma independente.** Nao reexecutei
`medir-artefatos-citados.js`. Escrevi um extrator proprio contra as mesmas fontes congeladas
(`bundle/arquivos/fontes-legadas/brain/REGISTRY.md`, `fontes/arvore-hoje.txt`,
`fontes/arvore-329f324e-pai.txt`), com ancoragem propria na celula de status e regex propria de
token. Reproduziu **numero por numero**:

| grandeza | entrega | esta revisao |
|---|--:|--:|
| claims no `REGISTRY` | 80 | 80 |
| tokens de arquivo citados | 65 | 65 |
| ...de codigo | 54 | 54 |
| codigo que existe hoje | 2 | 2 (os mesmos dois arquivos) |
| codigo recuperavel do pai | 44 tokens | 44 |
| codigo **irrecuperavel** | 8 | 8 (lista identica, um a um) |
| tokens ambiguos (2-3 caminhos) | 20 | 20 (lista identica) |
| claims que citam codigo | 49 | 49 |
| ...com o codigo todo fora da arvore | 47 | 47 |
| claims sem arquivo citado | 26 | 26 |
| linhas de `propriedade.md` | 630 | 630 |
| origens distintas | 547 | 547 |
| ...apontando para codigo | 0 | 0 |
| declaradas ausentes do disco | 0 | 0 |
| arquivos em `fontes-legadas/` | 704 | 704 |
| nao declarados | 157 | 157 (mesma tabela de extensoes) |
| codigo sob `legacy/` no pai | 1.582 | 1.582 (mesma tabela de extensoes) |
| `sha256`/`md5` no `REGISTRY` | 0 | 0 |

Tentei quebrar a medicao por dentro e nao consegui: uma divisao ingenua por `|` acusa **sete**
linhas com mais de 5 celulas (`C-020`, `C-046`, `C-082`, `C-101`, `C-108`, `C-109`, `C-111`), e a
entrega nomeia so **tres**. Fui conferir esperando achar omissao e achei o contrario — nas outras
quatro o pipe **esta** escapado (`\|`) dentro de formula LaTeX. A entrega esta certa e o meu
parser e que era ingenuo. Registro porque e o teste que separa achado de artefato de leitor, e
neste caso ele absolveu a entrega.

**A lacuna.** Ela nao esta nas contagens, que sobrevivem inteiras. Esta em **duas afirmacoes
sobre as fontes** que a entrega apresenta como medidas e que os inventarios congelados nao podem
sustentar: a divergencia de conteudo entre os candidatos homonimos (§4.4, achado que a propria
entrega chama de *"o achado com maior efeito sobre a decisao"*), e a igualdade de contagem entre
`f3d90fe` e `4dcad5c4` (§4.5), que e falsa contra a tabela do proprio inventario do bundle.

## Achados

### 1 — `maior`: §4.4 afirma divergencia de BYTES entre candidatos homonimos, e o inventario nao carrega byte nenhum

**O que a entrega escreve.** §4.4: *"Um deles e uma proposta **arquivada**; o outro, o codigo em
uso. Recuperar o errado produz exatamente o desfecho que o ramo (a) do criterio de morte
descreve"*. E o modelo 2 da §5, destinado a **20 celulas** do `REGISTRY`, escreve:
*"recuperar por basename pode trazer bytes diferentes dos que a medicao usou"*.

**O que foi medido.** Que 20 dos 44 tokens recuperaveis casam com 2 ou 3 caminhos distintos em
`4dcad5c4`. Isto e verdade e eu reproduzi, token a token.

**O que NAO foi medido, e nao podia ser.** O inventario do pai foi congelado por
`git ls-tree -r --name-only`. `--name-only`: o arquivo tem 4.884 **nomes** e **zero** informacao
de conteudo — nenhum blob sha, nenhum tamanho. De dentro deste bundle e impossivel saber se dois
candidatos homonimos guardam os mesmos bytes. A entrega afirma que guardam bytes diferentes.

**Por que isso importa, e nao e preciosismo.** Se os candidatos forem copias byte a byte, a
ambiguidade e **nominal**: recuperar por basename traz os bytes certos por qualquer rota, o passo
2 da §6.2 (*"desambiguar os 20 antes de recuperar qualquer coisa"*, apresentado como portao) deixa
de ser necessario, e o modelo 2 escreveria em 20 celulas do registro um aviso — *"esta celula nao
identifica um artefato"* — que seria falso. Um parecer que deixa passar isso autoriza degradar 20
celulas com base numa inferencia de nome de pasta.

**Menor conserto**, e e textual, nao experimental: reescrever §4.4 e o modelo 2 para separar o que
foi medido do que foi inferido. Concretamente, trocar a assercao de divergencia por *"a celula
casa com N caminhos em `<SHA>`; se esses caminhos guardam os mesmos bytes nao e decidivel por este
inventario, que e `--name-only`"*, e reclassificar o passo 2 da §6.2 de portao para
**verificacao barata recomendada** (`git cat-file` nos candidatos antes de escolher). Nada disso
exige experimento novo para o parecer valer — o conserto e de escopo, e cabe no texto.

**Por que `maior` e nao `bloqueante`.** A recomendacao (c) nao depende deste ponto: ela se sustenta
em 43 contra 1.582 e em 47 dos 49 claims, numeros que conferi. E o passo 2, mesmo desnecessario,
e conservador — errar por conferir custa um `cat-file`, nao uma decisao errada. O que nao
sobrevive e a **forca declarada** do achado, e por isso a §4.4 e o modelo 2 exigem reescrita de
escopo.

### 2 — `menor`: §4.5 afirma coincidencia exata de 3.695 caminhos, e o inventario do bundle diz 3.693

**O que a entrega escreve.** §4.5: *"o README afirma que `legacy/` tinha 4.043 arquivos, **3.695
rastreados**; o `git ls-tree` de `4dcad5c4` lista exatamente **3.695** caminhos sob `legacy/`"*, e
conclui *"**Concordam no conteudo, e isso e conferivel de dentro do bundle**"*. A §3 repete o
3.695 ao abrir o dimensionamento das opcoes.

**O que a fonte diz.** `fontes/arvore-329f324e-pai.txt`, linha 42, tabela `## Contagens`:

| grandeza | valor |
|---|--:|
| caminhos listados neste arquivo | 4884 |
| ...destes, sob `legacy/` | **3693** |
| arquivos que o commit `329f324e` removeu | 3697 |

Contei os caminhos eu mesmo a partir do formato agrupado: **3.693**, batendo com a tabela. O
`3.695` nao aparece em lugar nenhum do inventario — ele vem do `README.md` de `fontes-legadas/`
(linhas 108 e 222), que e a **outra** ponta da comparacao.

**O efeito e uma inversao, nao um typo.** A entrega comparou o numero do README consigo mesmo e
leu coincidencia. A comparacao real e 3.693 contra 3.695: **diferenca de 2**, nao explicada. Isso
nao prova que os SHAs divergem — pode ser criterio de contagem — mas destroi a assercao positiva
*"concordam no conteudo, e isso e conferivel de dentro do bundle"*. O que o bundle mostra e o
oposto: nao concordam exatamente.

**Menor conserto:** substituir a frase por *"o README declara 3.695 rastreados; o `ls-tree` do pai
lista 3.693 sob `legacy/`, diferenca de 2 nao explicada por este inventario"*. A conclusao
operacional da §4.5 — **fixar um SHA por extenso e nao misturar as duas formas curtas** — nao so
sobrevive como fica mais forte, porque agora ha divergencia medida e nao apenas risco de forma.

`menor` porque nenhum numero de decisao passa por aqui: o dimensionamento da opcao (a) se apoia
nos **1.582** arquivos de codigo, que conferi de forma independente com a mesma tabela de
extensoes (`py` 757 · `js` 430 · `cpp` 319 · `c` 49 · `cu` 24 · `sh` 2 · `h` 1).

## Explicação rival

**A explicacao mais barata para os 20 homonimos: `propostas_arquivadas/` guarda COPIAS, e a
ambiguidade e nominal.**

Nao e especulacao — e a leitura mais economica do padrao, e o padrao esta no inventario congelado.
Dos **20** tokens ambiguos, **18** tem exatamente a forma *um candidato sob
`legacy/brain/propostas_arquivadas/P-0NN_.../`, o outro fora dela*:

```
schoof_256.py            legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/schoof_256.py
                         legacy/labs/curvas_elipticas_schoof/codigo/schoof_256.py
n5_padic.py              legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n5_padic.py
                         legacy/labs/curvas_elipticas_schoof/codigo/n5_padic.py
22_coprime_spectral_structuring.py
                         legacy/brain/propostas_arquivadas/P-005_estruturacao_espectral_coprimalidade/22_...py
                         legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/22_...py
```

Uma pasta chamada *propostas arquivadas* que reune, sob o ID de cada proposta, os scripts do lab
correspondente e o comportamento esperado de um arquivo morto: **arquivar e copiar**. Sob essa
leitura os pares sao o mesmo artefato em dois lugares, e recuperar qualquer um dos dois entrega os
bytes que a medicao original usou.

O caso de `v58_kangaroo_glv.cu` reforca: dos tres candidatos, dois sao
`legacy/engenharia/bitcoin_puzzle/puzzle135/codigo/v58_kangaroo_glv.cu` e
`legacy/engenharia/bitcoin_puzzle/puzzle135/v58_kangaroo_glv.cu` — duplicacao de diretorio dentro
do **mesmo** projeto, que quase nunca significa duas versoes semanticamente distintas.

Ha ainda um controle dentro da propria entrega apontando no mesmo sentido: a §4.2 mede que os 5
arquivos de codigo em `fontes-legadas/` *"tem equivalente sob `legacy/` em `4dcad5c4` (5 de 5
conferidos), entao **sao copias**, nao arquivos novos"*. Conferi: 4 dos 5 tambem casam com 2
caminhos sob `legacy/`. A entrega aceita duplicacao-como-copia quando o argumento pede, e a rejeita
sem medir quando o argumento pede o contrario.

**Ela foi excluida?** Nao. A entrega nao a considera: le o mesmo padrao de nomes como evidencia de
divergencia (*"um e proposta arquivada, o outro o codigo em uso"*) sem nenhum dado de conteudo. As
duas leituras sao compativeis com **exatamente** a mesma medicao, e o inventario `--name-only` nao
distingue nenhuma das duas — o que torna a assercao publicada uma escolha entre hipoteses, nao um
resultado. **Nao exijo o experimento como condicao deste parecer** (papel §10): exijo que o texto
declare o que ficou indeciso. E o achado 1.

**Uma rival que testei e NAO se sustentou**, registrada porque simetria importa: supus que a
exclusao do ledger operacional (`research/tarefas|oportunidades|revisoes|projecoes|linhagens`)
dos dois inventarios pudesse ter escondido artefatos citados e inflado a contagem de ausentes. Rodei
o controle com a minha propria regex, mais larga que a da montagem: dos 65 tokens, **0** cai sob os
cinco prefixos. A exclusao forcada pelo teto de contexto nao removeu artefato citado nenhum da
populacao, e a entrega ja tinha medido isso na §1.2. A rival morre.

## O que não caiu

Muita coisa, e a maior parte do que importa. Ataquei a entrega pela medicao, que era o alvo mais
promissor, e a medicao **nao cedeu em ponto nenhum**.

- **As tres contagens sao reprodutiveis por leitor independente.** Escrevi extrator proprio,
  ancoragem propria e regex propria, e cai nos mesmos 65 / 54 / 2 / 44 / 8 / 20. A lista dos 8
  irrecuperaveis saiu **identica arquivo a arquivo**, e a dos 20 ambiguos **identica token a
  token**. Isto e mais forte que R2 declarado no eixo da reprodutibilidade da leitura — continua
  R2 no eixo que a entrega mede (uma fotografia, um commit);
- **os numeros de decisao sao solidos.** 1.582 arquivos de codigo sob `legacy/` (com a tabela de
  extensoes batendo exatamente), 630 linhas / 547 origens distintas / 547 delas `.md` / **0**
  apontando para codigo, 0 ausentes do disco, 704 em `fontes-legadas/`, 157 nao declarados com a
  tabela de extensoes identica. O `37x` e o `2,7%` que sustentam a recomendacao sobrevivem;
- **os 47 claims e os 6 com artefato hoje sobrevivem** ao meu recalculo por claim (80 / 54 / 49 /
  47 / 6 / 26, todos batendo);
- **a §4.1 esta certa e e mais cuidadosa que o meu primeiro parser.** So `C-020`, `C-082` e `C-046`
  tem pipe cru; as outras quatro linhas com celulas a mais usam `\|` escapado. Tentei transformar
  isso em achado de omissao e o teste absolveu a entrega;
- **a §7.1 esta certa e o achado e real.** Zero `sha256`, zero `md5`, zero hexadecimais de 40-64
  caracteres no `REGISTRY` inteiro, conferido por mim. O ramo (a) do criterio de morte de fato nao
  podia disparar, e declarar isso — em vez de deixar o ramo passar em silencio — e o oposto de
  conveniencia;
- **o ramo (b) do criterio de morte nao disparou**, e com folga: a recomendacao pesa os dois custos
  da opcao (b) como a emenda da tarefa exigia, com numero dos dois lados (47 claims e 10 pareceres
  fechados de `OP-545`), e a entrega declara explicitamente que **nao remediu** os 10 — reproduziu
  o que ja estava escrito. Nao inventou lastro;
- **o ramo (c) nao disparou:** o texto exato das celulas existe, em tres modelos, um por situacao
  medida, e o modelo 3 e recomendado para aplicacao imediata independentemente da opcao escolhida.
  Isto e mais do que a tarefa pedia — ela pedia o texto do cenario (b);
- **o item 4 foi respeitado.** Nada foi recuperado, `fontes-legadas/` e o `REGISTRY` nao foram
  tocados, e conferi que a outbox so contem `resultado.md`, `propostas.md`, `codigo/` e `tabelas/`;
- **a §7.4 e um mostruario de disciplina, nao uma desculpa.** A divergencia com `T-139` (9 contra 6)
  e declarada, a causa mais provavel e atribuida **ao proprio lado**, a nao-resolucao e justificada
  pelo limite do bundle, e a leitura conservadora escolhida e a que **nao** promove. Um executor
  que quisesse parecer melhor teria adotado o 9;
- **a §8 lista limites que ninguem o obrigava a listar**, incluindo os `.claude/worktrees/` fora do
  inventario e o `TEOREMA_COMPLETUDE.md` deixado fora da classificacao "codigo" com o efeito
  nomeado;
- **as tres propostas da outbox sao verdadeiras.** Conferi as tres de forma independente antes de
  confirma-las; nenhuma foi aceita por cortesia.

**Nao encontrei defeito na resposta a pergunta que a tarefa fez.** Os dois achados atacam
afirmacoes sobre as fontes, nao as contagens nem a recomendacao. Isto e resultado declarado, nao
endosso: a postura foi refutar, e o que sobreviveu esta acima.

## Oportunidades

As tres propostas da outbox do executor foram **conferidas por medicao propria e confirmadas**
(papel §12), e encaminhadas:

| id | objeto | conferencia independente |
|---|---|---|
| `OP-572` | tres linhas do `REGISTRY` com pipe nao escapado quebram a leitura por indice de coluna | reproduzido: `C-020` 6 celulas, `C-082` 7, `C-046` 7; e as outras 4 linhas suspeitas usam `\|` escapado, entao o recorte de tres esta correto |
| `OP-573` | `fontes-legadas/` tem 704 arquivos e 547 origens declaradas: 157 nao declarados | reproduzido: 630 linhas, 547 distintas, 547/547 `.md`, 0 ausentes, 704 em disco, 157 nao declarados, tabela de extensoes identica |
| `OP-574` | o `REGISTRY` nao declara `sha256` de artefato nenhum e o ramo (a) nao podia disparar | reproduzido: 0 `sha256`, 0 `md5`, 0 hexadecimais de 40-64 caracteres |

Nenhuma tarefa foi proposta pelo executor, e nenhuma foi criada por este parecer — o papel nao
propoe tese substituta (§10).

**Nao registrei oportunidade nova para os dois achados**: os dois se consertam dentro da propria
entrega, por reescrita de escopo, e por isso sao achados deste parecer e nao objetos separados. O
achado 1 tem, porem, uma ponta que ja esta coberta: o criterio de morte de `OP-574` inclui
*"morre tambem se for medido que os candidatos ambiguos tem `sha256` identico entre si em todos os
20 casos"* — a medicao que decide a rival deste parecer esta pre-registrada la, e nao foi escrita
depois de eu ver o resultado.
