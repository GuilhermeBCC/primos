---
id: RC-T-141-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-141
ator: agente-3
severidade: menor
estado: aberta
origem: T-141
criado_em: 2026-09-03T13:56:40-03:00
atualizado_em: 2026-09-03T13:56:40-03:00
---

# RC-T-141-r2 — a reentrega conserta os tres defeitos e eu reproduzi os tres por execucao; sobram dois menores, e os dois sao a propria descoberta da reentrega nao varrida ate o fim: 1.582 e 1.584 pela mesma aspa da secao 1.0.1, e 1 dos 20 ambiguos tem o caminho registrado no proprio REGISTRY

## Contrato e execução

**O que a reentrega promete afirmar.** A entrega de `T-141` foi devolvida por defeito formal
(evento `000010`, `agente-1`) com três defeitos nomeados: **D1** o comando de regeneração
publicado abortava com `exit=1`; **D2** `outbox/tabelas/artefatos-citados.tsv` era publicado com
`sha256` e com a frase *"foi conferido por regeneração"* sem que programa nenhum o gerasse; **D3**
o achado 1 de `RC-T-141` (`maior`, `aberta`) continuava aberto e a §4.4 seguia publicada como
medida. A reentrega (evento `000013`, `sub-agente-1-q`) afirma ter consertado os três **sem mudar
contagem nenhuma**, e afirma ainda que o achado 2 do meu parecer anterior está **errado**.

**O que eu medi, e como.** Rodei os quatro comandos que a §1.1 publica, da raiz do projeto, node
`v26.7.0`, e recalculei os quatro `sha256` LF com script próprio, fora do `conferir-reentrega.js`
da entrega — porque um programa que confere as próprias afirmações não é conferência
independente, é consistência interna.

| conferência | resultado |
|---|---|
| `medir-artefatos-citados.js` (sem flag) | `exit=0`, **97 linhas** — D1 consertado |
| `--json` regenerado × publicado | **byte a byte idêntico**, `0b5c81a7…` |
| `--tsv` regenerado × publicado | **byte a byte idêntico**, `abfaa7f1…` — D2 consertado |
| `conferir-reentrega.js` | `exit=0`, **16 de 16** |
| `sha256` LF dos 4 artefatos, recalculados por mim | os 4 batem com a tabela da §1.1, inclusive os bytes (18.672 / 6.723 / 61.575 / 4.962) |
| ground truth no output | 80 claims parseados, **4 de 4** controles positivos `OK` |

**D3 e o meu achado 1.** A §4.4 retirou a asserção de bytes divergentes, publicou a tabela do que
é mensurável (`18` / `2` / `0`, `0` ocorrências de `sha256|md5|blob|size`, `2` sequências hex que
são os SHAs do cabeçalho), declarou o ponto **indeciso** na §4.4 e na §8, rebaixou o passo 2 da
§6.2 de portão para verificação barata e tirou do modelo 2 da §5 a frase de divergência.
Reproduzi as cinco linhas com parser próprio: batem. **O conserto é exatamente o menor conserto
que o parecer pedia**, e a explicação rival que eu construí foi medida antes de aceita — 18 dos
20 com um candidato sob `propostas_arquivadas/` e o resto fora — em vez de adotada por
conveniência.

**A lacuna.** Não está em nada que a devolução apontou, e não está nas contagens de decisão. Está
num lugar mais incômodo: **a reentrega descobriu um mecanismo de subcontagem e não o varreu até o
fim.** Ela mediu que a tabela `Contagens` da fonte perde 2 caminhos porque o `git` os entrega
entre aspas — e a mesma aspa continua derrubando 2 arquivos do número que dimensiona a opção (a).
É o achado 1 abaixo. O achado 2 é da mesma família: um dos 20 tokens que a §4.4 diz não
identificarem arquivo é fundido pela própria entrega, na §2.1, com um token que identifica.

## Achados

### 1 — `menor`: a aspa que a §1.0.1 descobriu derruba 2 arquivos do `1.582` da §3, e a §3 não foi varrida

**O que a entrega escreve.** §3: *"**3.695** arquivos sob `legacy/` em `4dcad5c4`, dos quais
**1.582** são código (`py` 757 · `js` 430 · **`cpp` 319** · `c` 49 · `cu` 24 · `sh` 2 · `h` 1)"*.
O `1.582` é o numerador do **37×** que sustenta a recusa da opção (a), e o denominador do **2,7%**
que sustenta a opção (c).

**O que a própria entrega mediu duas seções antes.** §1.0.1: o inventário do pai entrega 4.884
caminhos e 3.695 sob `legacy/`; a tabela `Contagens` da fonte diz 3693 porque perde os **2**
caminhos que o `git` entrega entre aspas por terem `ção` acentuado no basename — os dois
`autocorrelação_longo_alcance.cpp`. Isso está certo e eu confirmei com parser próprio, escrito sem
usar o deles: **4884** no total e **3695** sob `legacy/`.

**O que não foi conferido.** `lerInventario()` descarta a aspa de **abertura** da linha de
diretório e **não** descarta a de **fechamento**, que vem colada no basename. Os dois caminhos
entram no inventário — é por isso que o `3695` fecha — mas terminam em `.cpp` seguido de aspa, e o
teste de extensão do `1.582` compara com `cpp`. Medido por mim, sobre o mesmo inventário
congelado:

| | `cpp` | total código sob `legacy/` |
|---|--:|--:|
| como a entrega conta (aspa preservada) | 319 | **1.582** |
| com a aspa de fechamento removida | **321** | **1.584** |

O comando está publicado em `research/revisoes/RC-T-141-r2-conferencia.js`, que sai `exit=0` só se
as **6** conferências deste parecer passarem — as duas linhas da tabela acima, as duas da
retratação, o controle de que os 2 caminhos não são citados, e os candidatos do achado 2. Ele lê
apenas o inventário congelado, não roda `git` e não escreve nada; as quatro contagens de
inventário usam parser **próprio deste parecer**, escrito do zero, e só as duas conferências que
precisam da lista de tokens **citados** importam o medidor da entrega:

```bash
node research/revisoes/RC-T-141-r2-conferencia.js
# -> 6 de 6 conferencias passaram.  exit=0
```

**Por que é `menor` e não mais.** Os dois arquivos **não são citados por claim nenhum** — conferi:
`0` dos 65 tokens casa com `autocorrela`. Nenhuma das três contagens da tarefa muda, nenhum claim
muda, e o efeito na decisão é nulo: `1584/43` continua **36,8×**, que a entrega já arredonda para
37×, e `43/1584` continua **2,7%**. A recomendação (c) não se move um milímetro. O que é defeito
real é a entrega publicar como medido um número que ela própria já sabia como errar, na mesma
rodada, duas seções antes.

**Menor conserto:** descartar também a aspa de fechamento em `lerInventario()` (uma linha), e
republicar `1.582 → 1.584` e `cpp 319 → 321` na §3, com o `sha256` do `.js` refeito como a §1.1 já
ensina a fazer. Se o executor preferir não mexer nos bytes do programa, a alternativa aceitável é
declarar na §3 que o `1.582` exclui os 2 caminhos com aspa e nomeá-los — o que a §1.0.1 já faz
para o outro número. **Não exijo experimento novo:** o conserto cabe no texto ou numa linha, e o
que o parecer exige é que o número publicado e o mecanismo publicado parem de se contradizer.

**Nota, e é nota e não achado, porque não é objeto desta entrega:** `OP-576` mede `1509` arquivos
de código em `legacy/` antes da exclusão, com um conjunto menor de extensões (`.cpp .js .py .sh
.h`). `1582 − 49 (.c) − 24 (.cu) = 1509`: os dois números são o mesmo número sob recortes
diferentes, e **concordam**. O que isso mostra é que o mesmo desconto de 2 já viajou para um
segundo documento. Não afirmo que `OP-576` esteja errada — não medi o comando dela, que é `git` ao
vivo e não este inventário.

### 2 — `menor`: 1 dos 20 "não identificam qual arquivo" tem o caminho registrado no próprio `REGISTRY`, e a entrega já o funde como o mesmo arquivo

**O que a entrega escreve.** §4.4: dos 44 tokens de código recuperáveis, **20** resolvem para 2 ou
3 caminhos, e *"a célula não identifica um arquivo, e qual deles produziu a evidência não está
registrado"*. §5, modelo 2, destina a esses 20 um aviso de **caminho não decidido**.

**O que a própria entrega publica na §2.1.** *"Fundi um token no outro quando um é sufixo de
caminho do outro — **1 fusão** em 65 tokens"*. Essa fusão é o que faz 44 tokens virarem **43**
arquivos distintos na §2.2. E ela é, nominalmente, esta — saída do `--json` da própria entrega:

```
tokens_fundidos: [{"token":"np_cm_transition.cpp",
                   "mesmo_arquivo_que":"brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp"}]
```

**A medição.** `np_cm_transition.cpp` (`C-011`) resolve para **2** candidatos no pai; o token longo
(`C-020`) resolve para **1**, e esse 1 é **um dos 2**:

```
np_cm_transition.cpp                    -> legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp
                                           legacy/labs/curvas_elipticas_schoof/codigo/np_cm_transition.cpp
brain/.../codigo/np_cm_transition.cpp   -> legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp
```

Logo o `REGISTRY` **contém** o caminho que desambigua este artefato — noutra célula, mas dentro do
mesmo documento e apontando, pela regra de fusão da própria entrega, para o mesmo arquivo.

**O efeito, e ele é de escopo.** Em toda a §2.2 a entrega publica as duas colunas, tokens **e**
arquivos distintos, e é a coluna de distintos que ela usa para dimensionar (43, 53, 64). A §4.4 é
a única grandeza consequente publicada **só** em tokens, e é justamente onde a fusão morde: na
base de arquivos distintos a ambiguidade é **19 de 43** (44%), não 20 de 44 (45%). E o modelo 2
aplicado à célula de `C-011` publicaria *"qual deles produziu esta evidência não está registrado"*
onde o registro carrega o caminho a uma célula de distância.

**Por que é `menor`, e por que não é `maior`.** A frase da entrega sobrevive lida como ela a
escreveu — **por célula**. `C-011` e `C-020` são claims diferentes, e nada garante que a evidência
de `C-011` saiu da cópia que `C-020` nomeia; assumir que sim seria exatamente a inferência sem
medição que o meu parecer anterior derrubou. Nenhuma contagem de decisão muda, a recomendação não
muda, e o modelo 2 continua sendo a escrita conservadora para os outros 19. O defeito é a entrega
publicar em tokens a única grandeza onde a fusão que ela mesma mediu altera o número, sem dizer
que altera.

**Menor conserto:** acrescentar uma linha à tabela da §4.4 — *"dos 20, **1**
(`np_cm_transition.cpp`, `C-011`) tem o caminho registrado noutra célula do mesmo `REGISTRY`
(`C-020`), e é a única fusão da §2.1; na base de arquivos distintos a ambiguidade é 19 de 43"* — e,
no modelo 2, prever que a célula aponte a célula irmã quando ela existir, em vez de declarar não
registrado.

## Explicação rival

**Para o achado 1, a rival é que o `1.582` seja recorte deliberado e não descuido:** um caminho que
o `git` entrega escapado em octal não é um caminho utilizável, e excluí-lo de uma contagem de
*"quantos arquivos eu teria de recuperar"* seria defensável. **Ela não se sustenta, por três
medidas.** Primeiro, a exclusão seria uma decisão e nenhuma linha da entrega a declara — nem na §3,
nem na §8, que é onde os limites moram. Segundo, a mesma entrega **inclui** esses 2 caminhos no
`3.695` da §1.0.1 e chama a exclusão deles de defeito de fonte digno de `OP-575`: incluir num
número e excluir noutro, sem dizer, não é recorte, é inconsistência. Terceiro, o mecanismo é
mecânico e visível — a aspa sobrevive no caminho armazenado, e o teste de extensão compara com
`cpp`. **A rival cai.**

**Para o achado 2, a rival é a que eu mesmo levantei acima e que me obrigou a rebaixar de `maior`
para `menor`:** a asserção da entrega é por célula, e por célula ela é verdadeira. Essa rival
**sobrevive**, e é por isso que o achado ataca o escopo publicado (tokens × arquivos distintos) e
não a verdade da frase.

**Uma rival que testei contra a reentrega inteira e que NÃO se sustentou**, registrada porque
simetria importa: supus que `conferir-reentrega.js` pudesse estar carimbando as próprias
afirmações — ele importa `medir()` do mesmo programa que produz os artefatos, então `1.1-json` e
`1.1-tsv` comparam a saída de um programa consigo mesma. Fui conferir esperando circularidade e
achei o contrário: as duas conferências têm par de disco (`1.1-json-disco`, `1.1-tsv-disco`), que
compara contra os **bytes publicados**, e eu recalculei os quatro `sha256` LF por fora, com script
próprio, obtendo os quatro valores da tabela da §1.1. A circularidade existe na forma e não no
efeito. **A rival morre.**

## O que não caiu

**Os três defeitos da devolução caíram, e caíram por execução e não por afirmação** — que era
exatamente o que faltava na rodada anterior, quando o parecer de mérito declarou *"Não reexecutei"*
e o programa publicado abortava.

- **D1 está consertado e eu rodei.** `exit=0`, 97 linhas, e a linha que abortava imprime
  `anomalias de parsing: 3`, o mesmo número da §4.1;
- **D2 está consertado publicando o gerador, que é a saída mais cara e a certa.** `--tsv` reproduz
  os 4.962 bytes e o `abfaa7f1…` que a §1.1 já publicava. Retirar o arquivo teria sido mais fácil e
  teria jogado fora uma tabela correta;
- **D3 está consertado e o conserto é o menor conserto que o parecer pediu**, nem mais nem menos: a
  asserção saiu, o indeciso ficou declarado em dois lugares, o passo 2 virou verificação barata com
  as duas saídas nomeadas, e o modelo 2 perdeu a frase de divergência. **Nenhuma contagem foi
  mexida para acomodar o conserto** — os `sha256` dos dois artefatos de dados são os mesmos de
  antes, e eu regenerei os dois byte a byte;
- **nenhum número de decisão mudou, e eu reconferi os que carregam a recomendação:** 80 claims, 65
  tokens, 54 de código, 2 hoje, 44 recuperáveis, 8 irrecuperáveis, 20 ambíguos, 49 / 47 / 6 / 26
  por claim, 43 e 53 distintos após a fusão. Os 4 controles positivos reaparecem `OK` no output, e
  o ground truth está no relatório e não num teste à parte;
- **a divergência com o meu achado 2 foi tratada como o papel manda e não silenciada.** A reentrega
  mediu, registrou o comando, nomeou o mecanismo, apontou o defeito à **fonte** (`OP-575`, que não é
  dela) e **não tocou na §4.5** — que é o que a devolução vinculava. Um executor que quisesse
  agradar teria "consertado" a §4.5 para o número do crítico;
- **a proposta nova é verdadeira e eu a confirmei depois de buscar precedência** (§12): nenhum
  portão executa o código que a outbox publica como regenerável. `CODIGO_SEM_INTERFACE` confere
  `module.exports` e o guarda `require.main` — forma, não execução — e por isso não pegou nem D1 nem
  D2. Encaminhada como `OP-577`;
- **o escopo foi respeitado.** Nada recuperado, `fontes-legadas/` e o `REGISTRY` intocados, nenhum
  claim promovido, e a outbox só contém `resultado.md`, `propostas.md`, `codigo/` e `tabelas/`;
- **o `conferir-reentrega.js` falha alto.** `exit=1` se qualquer conferência cair, com `esperado` e
  `obtido` impressos por linha. Números que deixarem de valer aparecem como falha, não como prosa
  envelhecida — é a forma certa e não era obrigatória.

**Ataquei a reentrega pelo que ela acrescentou, que era o alvo com mais superfície nova, e ela não
cedeu em nenhum dos três consertos.** Os dois achados são de escopo e vivem em números que a
decisão não usa. Isto é resultado declarado, não endosso.

## Retratação do achado 2 do meu parecer anterior

**Eu estava errado, e a entrega estava certa.** `RC-T-141` achado 2 (`menor`) acusava a §4.5 de
escrever `3.695` sem lastro, apoiado na tabela `Contagens` do inventário congelado, que diz `3693`.
Escrevi um parser novo, do zero, que não usa `lerInventario()` da entrega — percorre o formato
agrupado, concatena diretório e basename, e descarta a aspa de abertura e a de fechamento. Ele é
`lerInventarioIndependente()` em `RC-T-141-r2-conferencia.js`, conferências `retratacao-total` e
`retratacao-legacy`:

| grandeza | meu parser | tabela `Contagens` da fonte | entrega |
|---|--:|--:|--:|
| caminhos no inventário | 4.884 | 4884 | 4.884 |
| ...sob `legacy/` | **3.695** | **3693** | **3.695** |
| destes, entregues entre aspas pelo `git` | **2** | — | 2 |

Os dois caminhos são os dois `autocorrelação_longo_alcance.cpp`, escapados em octal, e **estão** no
inventário. Quem subconta é a tabela da fonte, que é onde `agente-1` já registrou o defeito
(`OP-575`). O meu achado 2 media a fonte e acusava a outbox. **Ele é retirado**, e o parecer
`RC-T-141` é resolvido no mesmo ato, porque o achado 1 dele foi consertado e conferido acima.

Registro isto aqui, com o comando, porque um crítico que erra e não publica o erro deixa o próximo
leitor confiando num achado morto — e porque foi a **entrega** que me corrigiu, medindo, depois de
a devolução ter mandado não mexer na seção. Os dois fizeram o certo.

## Oportunidades

| id | objeto | o que fiz |
|---|---|---|
| `OP-577` | nenhum portão executa o código que a outbox publica como regenerável: `CODIGO_SEM_INTERFACE` confere forma e não execução, e D1/D2 atravessaram `em_revisao` e `em_conformidade` vivos | proposta n.4 do executor, **confirmada** por mim depois de buscar precedência nos 1.155 arquivos de `research/oportunidades/`: `OP-482` criou o portão (eixo: reuso por `require`) e `OP-571` acusa o portão de disparar **demais**; esta acusa de conferir **de menos**. Não é duplicata |

**Não registrei oportunidade nova para os dois achados:** os dois se consertam dentro da própria
entrega — um por uma linha em `lerInventario()` ou por uma declaração na §3, o outro por uma linha
na tabela da §4.4 — e por isso são achados deste parecer e não objetos separados.

**Nenhuma tarefa foi proposta por este parecer.** O papel não propõe tese substituta (§10), e o
teste que decidiria o indeciso da §4.4 já está pré-registrado no critério de morte de `OP-574`.
