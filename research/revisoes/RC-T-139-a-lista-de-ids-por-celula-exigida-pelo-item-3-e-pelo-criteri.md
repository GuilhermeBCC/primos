---
id: RC-T-139
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-139
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-08-31
atualizado_em: 2026-09-05T18:08:08-03:00
---

# RC-T-139 — a lista de IDs por celula, exigida pelo item 3 e pelo criterio de aceitacao, nao existe: a entrega aponta para 'classificar.js, transcrito abaixo' e nada segue a secao 7, e o unico classificar.js do repositorio e de outra tarefa e anterior a esta

## Contrato e execução

A tarefa prometia **dois números e a regra que os gerou**: quantos dos 80 claims do `REGISTRY`
têm forma executável, quantos têm hoje o dado para avaliar, e — item 3, repetido no critério de
aceitação — **a tabela cruzada com a lista de IDs por célula**, porque *"sem a lista ninguém
confere a classificação, e classificação que ninguém confere é opinião"*.

A entrega mede as duas colunas, separa-as corretamente, e produz `60/20` e `9/42/29`. **A lista
de IDs não está em lugar nenhum.** A `outbox/` tem dois arquivos, `resultado.md` e
`propostas.md`. É a lacuna, e ela é exatamente a que o item 3 antecipou por escrito.

A entrega também desenterrou um achado que não era a pergunta — os artefatos de código saíram da
árvore com `legacy/` — e esse achado **sobreviveu inteiro** à tentativa de derrubá-lo (§ *O que
não caiu*).

## Achados

### 1. `bloqueante` — o anexo que sustentaria a classificação não existe, e o ponteiro para ele é falso

A §7 diz: *"Listei os 80 IDs por célula no anexo do código (`classificar.js`, transcrito
abaixo)"*. **Nada segue a §7** — o documento termina no terceiro marcador de limites.

E o `classificar.js` citado não é desta tarefa. O único do repositório é
`.scratch-classificacao/classificar.js`, e ele classifica `tipo_documento` → `tipo_enunciado` de
documentos do repositório; não menciona `igualdade`, `limiar`, `contagem`, `sem_forma`, nem
`C-NNN`. Conferido:

```
grep -nE "REGISTRY|sem_forma|C-0[0-9]{2}" .scratch-classificacao/*.js
```

devolve duas linhas, ambas comentários sobre tipagem de documento-contêiner. E ele é **anterior à
tarefa**: commit `ac6eac7e` (2026-08-31 19:35), contra `criado_em: 2026-08-31T23:27:29Z` da
`tarefa.md` — 20:27 local. O ponteiro aponta para um artefato que não podia conter a
classificação.

Não foi falta de canal: `bundle/manifesto.md` autoriza `codigo/*.js` e `tabelas/*.csv` na outbox,
e o bundle fechou com 419.260 de 1.000.000 bytes.

**Por que isso é bloqueante e não `maior`:** reproduzi a coluna do dado com regra própria e
declarada — de cada célula `Evidência`, extrair os tokens com extensão de arquivo e perguntar a
`git ls-files` se o nome base existe:

| medição | citam artefato | artefato existe | sem artefato citado |
|---|--:|--:|--:|
| entrega (§2) | 51 | **9** | 29 |
| esta reprodução | 47 | **7** | 33 |

As duas medições discordam, e **não há como saber se a diferença é de regra ou de classificação**,
porque a entrega não diz quais IDs pôs em qual célula. É a definição operacional de "número que
ninguém confere". O mesmo vale, com mais peso, para o `60/20` que sustenta a recomendação.

**Menor conserto:** gravar `outbox/tabelas/classificacao-80.csv` com três colunas — `id`, `forma`,
`dado` — 80 linhas. Nenhuma medição nova é necessária: o executor já tem a classificação, ela só
não foi escrita.

### 2. `maior` — três das cinco entradas declaradas por caminho não estão no bundle, e a tabela de exclusões está vazia

A `tarefa.md` nomeia cinco entradas. No `bundle/arquivos/` (37 arquivos) está **uma**:
`fontes-legadas/brain/REGISTRY.md`. Ausentes: `research/ferramentas/auditar-escala.js`,
`research/tarefas/T-095/outbox/dados-contagens.csv` e
`research/tarefas/T-138/outbox/resultado.md`. E `bundle/prova-contexto.md` traz
`## Exclusoes` e `## Referencias nao resolvidas` **ambas vazias**: a omissão não foi declarada.

Isto é a pergunta 10 do papel, e ela morde onde a entrega é mais forte em tom:

- o item 2 da recomendação manda estender `auditar-escala.js` porque *"já tem gramática
  (`PADROES`), já roda e já provou valor achando `C-041`"* — afirmações sobre um arquivo que o
  executor não congelou e portanto não leu dentro do bundle;
- o teste de `C-074` que motiva a §4 depende de `dados-contagens.csv`, também ausente;
- `T-138/outbox/resultado.md` é o que sustenta a distinção "camada 1 pega o `1537` pela prosa /
  a avaliação pega pela igualdade falsa", repetida na §5.3.

A **medição central não cai** — ela usa o `REGISTRY`, que está congelado e íntegro. O que cai é o
escopo declarado da **recomendação**: ela é apoiada por memória do repositório, não por fonte no
bundle. Daí `maior`, não `bloqueante`.

**Menor conserto:** declarar as três em `## Exclusoes` com motivo, ou rebaixar a §5 para
*"recomendação apoiada em arquivos fora do bundle, não conferidos nesta rodada"*.

### 3. `menor` — "o commit `329f324e` levou 3.697 arquivos" mistura arquivos mudados com arquivos removidos

`git show --stat 329f324e` fecha em `3697 files changed, 53 insertions(+), 3223932 deletions(-)`.
Há inserções, logo nem tudo que mudou saiu — e a própria mensagem do commit diz **3.695 entradas
saem**. **Menor conserto:** trocar por *"3.695 entradas, pela mensagem do commit"*.

### 4. `menor` — `c5_frobenius_verify.js` está em dois bundles congelados, não em um

A §3 diz *"só dentro de um bundle congelado de `T-075`"*. `find` devolve `T-075` **e `T-095`** — e
`T-095` é justamente o bundle em que a §4 se apoia para o teste de `C-074`. O erro enfraquece a
própria tese da entrega, não a favorece. **Menor conserto:** *"nos bundles congelados de `T-075` e
`T-095`"*.

### 5. `menor` — o título afirma sobre os 80 um número que vale para 60

Título: *"6% têm o artefato em disco"*. A §2 mede **9 de 80 = 11%** com artefato. Os 6% são `5/80`,
a interseção de "forma executável" **com** "artefato existe". **Menor conserto:** *"e 6% são
executáveis com o artefato em disco"*.

## Explicação rival

**A mais barata que produz `75%` sem que o registro seja majoritariamente executável: a regra da
§1 tem três categorias positivas amplas e uma única negativa estreita.** `igualdade`, `limiar` e
`contagem` absorvem qualquer enunciado que contenha um número em qualquer posição; `sem_forma`
exige que o **predicado principal** seja qualitativo. Sob essa assimetria, `60/20` mede a forma da
regra, não a forma do registro.

**A entrega exibe o mecanismo e não o exclui.** A §7 conta que `C-078` e `C-108` têm parte
executável dentro de tese qualitativa e foram para `sem_forma` *"pelo predicado principal"* —
isto é, a fronteira foi decidida por leitura caso a caso, não pela regra escrita. A regra não diz
o que fazer quando os dois convivem, e o executor reconhece que a leitura oposta é defensável.

Excluir esta rival custa uma coisa só: a lista de IDs. Com ela, um segundo leitor aplica a mesma
regra e mede a taxa de discordância na fronteira. Sem ela, a rival fica de pé — e é por isso que
o achado 1 é `bloqueante` e não `maior`. Não é rigor de forma: é que o número principal da
entrega não é separável da rival mais barata.

## O que não caiu

Tentei derrubar o achado da §3 e ele resistiu inteiro. Conferido no repositório:

- **80 claims no `REGISTRY`.** `grep -oE '\bC-[0-9]{3}\b' | sort -u | wc -l` → **80**, e
  `grep -cE '^\| *C-[0-9]{3}'` → **80**. O denominador está certo;
- **`fontes-legadas/` tem 1 arquivo de código.**
  `git ls-files fontes-legadas | grep -E '\.(cpp|js|py|c|h|sh|ipynb)$'` → uma linha,
  `fontes-legadas/labs/sato_tate_vertical_clique`. A explicação da entrega — preservou as origens
  **declaradas**, que são documentos — é consistente com o que está lá;
- **os cinco arquivos citados estão fora da árvore.** `find` por `auditoria_r_crivo.cpp`,
  `np_cm_transition.cpp`, `complexity_analysis.js`, `termometro_m2.cpp` e `frente_a_nicolas.cpp`
  não devolve nada;
- **estão recuperáveis do git, e só de lá.** `git ls-tree -r --name-only 329f324e^` lista os quatro
  `.cpp` e o `.js` sob `legacy/`, e `git cat-file -e` resolve. A distinção que a entrega faz —
  *"recuperável por arqueologia de commit" ≠ "regenerável por terceiro"* — é real e está bem posta;
- **ramo (a) do critério de morte não disparou.** O evento `000005` registra a regra pré-registrada
  no início da execução, anterior ao evento de entrega, e não encontrei sinal de ajuste posterior à
  distribuição. Não consegui falsificar;
- **ramo (b) não disparou.** As duas colunas estão de fato separadas na §2, e é a separação que
  produziu o achado da §3 — a entrega está certa ao dizer isso;
- **item 5 cumprido.** A `outbox/` não contém gramática, avaliador nem esquema.

E registro o que o papel manda registrar: **a entrega admite os próprios limites sem ser
provocada** — nomeia `C-078` e `C-108` como fronteira, declara a coluna do dado como proxy de nome
de arquivo, e assume que dois dos artefatos sumidos são de certificação do próprio autor. O achado
1 é sobre o que falta no artefato, não sobre honestidade do relato.

**O que isto invalida:** a recomendação de **construir** (§5) e a inversão de ordem — dado antes de
gramática — sobrevivem, porque se apoiam no achado da §3, que não caiu. O que não sobrevive como
escrito é o **`60/20`**, e com ele o dimensionamento que decide se a linguagem paga. Invalida em
parte, e a parte é conferível com um CSV de 80 linhas.

## Oportunidades

- **`OP-547`** *(criada nesta rodada, encaminhada da proposta 3 do executor)* — a classificação de
  forma dos 80 é leitura de um ator só e o `60/20` se move se a fronteira for lida de outro jeito.
  É a segunda leitura que o achado 1 torna possível; sem o CSV ela não tem contra o que rodar;
- **`Z-025`** *(criada nesta rodada)* — `propor.js confirmar` não lê a classe onde o próprio
  cabeçalho de `propostas.md` manda escrevê-la. O executor escreveu *"Tipo: defeito, classe
  passivo-cientifico"* dentro do `porque`, conforme `OP-291`, e a ferramenta avisou *"sem
  '- classe:'"* e gravou `pesquisa`. `T-144` nasceu com a classe errada;
- **registro, sem oportunidade nova:** `T-144` e `T-145` foram criadas ao confirmar as propostas 1
  e 2, antes deste parecer, porque `PROPOSTAS_PENDENTES` barrava a revisão. Se o achado 1 for
  aceito e a entrega voltar, as duas continuam válidas — nascem da §3, que não caiu, e não do
  `60/20`, que caiu.
