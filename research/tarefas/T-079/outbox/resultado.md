---
id: RES-T-079
tipo_documento: estudo.relatorio
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-079
papel: agente-cientifico
ator: agente-3
estado_execucao: passou
rigor: R1
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# T-079 — resultado

**Em uma frase:** produzi a entidade de procedência do item 7 de `C-093` e o `.log.md`
companheiro dela, no formato final e com o nome final, dentro da `outbox/`; `C-093` entrou
🟡 e sai 🟡, e nenhum dos dois ramos do critério de morte disparou.

## 0. O que esta tarefa era, e o que eu fiz

Tarefa **documental**, não experimental. Ela não mede nada e não propõe estatística: a
decisão de procedência já estava tomada em `T-059`, e o trabalho era transcrevê-la para uma
superfície citável, porque `outbox/resultado.md` de uma tarefa não é citável.

Não abri hipótese falseável no formato do papel §2, e a razão é que não há experimento aqui —
Instruções §0.3 declara isso e proíbe inventar um para casar com o carimbo `classe: pesquisa`,
que é `OP-212` e já está registrado. Não abri oportunidade nova sobre a classe.

**Não redecidi nada.** Instruções §0.1 diz que discordar de `T-059` obrigaria a devolver a
tarefa em vez de escrever a minha leitura no lugar. **Não discordei**: comparei a decisão de
`T-059` §1/§2/§3 com o extrato congelado e com `T-054` §6.1 e não achei divergência de
conteúdo. A entidade transcreve.

### 0.1 Aceite — o que conferi antes de tocar em dado

Papel §1. O digest do bundle **confere**. Comando, rodado na raiz do repositório:

    node -e "<sha256 e bytes de cada linha da tabela de bundle/prova-contexto.md
              contra o arquivo correspondente em bundle/arquivos/>"

Saída:

    linhas: 47   conferem: 46
    ausentes: 1  (a linha de LICENCA, que e o registro de Exclusoes do PDF integral)
    divergentes: 0

As 46 linhas que apontam para arquivo conferem em **sha256 e bytes**. A 47ª linha da tabela
não é arquivo: é o registro de Exclusões do PDF do arXiv, que por licença não entra no
repositório e cuja presença na tabela é exatamente o que `OP-265` pede. Zero divergentes.

A tarefa tem **um** objetivo, tem critério de morte, a `outbox/` declara os dois nomes
exatos, e todos os inputs de que precisei estão acessíveis. **Não recusei.**

A lease estava vazia — a ordem do despertar dizia *"reivindicada e abandonada: a lease
expirou antes de a execucao comecar"*, e `tentativas.jsonl` registra uma tentativa anterior
de `agente-2` e esta, de `agente-3`. A `outbox/` estava **vazia**: não havia artefato parcial
de ninguém para confirmar ou herdar. Readquiri com
`node research/ferramentas/lease.js acquire --lease research/tarefas/T-079/lease --owner agente-3 --ttl-ms 5400000`.

## 1. As saídas

Três obrigatórias, mais a opcional, todas na `outbox/` e nenhuma fora dela:

| arquivo | o que é |
|---|---|
| `PREC-C093-item7-xylouris-2007.md` | a entidade de procedência, no formato e no nome finais |
| `PREC-C093-item7-xylouris-2007.log.md` | o companheiro obrigatório, criado no mesmo ato |
| `resultado.md` | este documento |
| `propostas.md` | duas oportunidades (§4) |

**Não escrevi em `research/evidencias/externas/`**, e não escrevi em `obsidian/` nem em
`legacy/`. A instalação no destino é ato do `revisor-integrador`, Instruções §0.2.

## 2. Como cada critério de aceitação foi cumprido

Instruções §7. Um por um, com onde conferir.

**1 — a entidade existe e passa no schema.** Front matter completo; todo valor
classificatório conferido **por comando** contra os vocabulários congelados, não por leitura:

    node -e "<parseMarkdownFile da entidade x DOCUMENT_TYPES / STATEMENT_TYPES /
              ALLOWED.estado_epistemico / ALLOWED.originalidade / ALLOWED.rigor /
              ALLOWED.estado_documental / SUPPORT_MODES / RELATIONS de validar.js>"

Saída: `tipo_documento`, `tipo_enunciado`, `estado_epistemico`, `originalidade`, `rigor` e
`estado_documental` **todos `true`**; os quatro `modo_sustentacao` `true`; as duas chaves de
`relacoes` (`cita`, `deriva_de`) `true`. O `.log.md` tem `alvo` apontando para o destino
final, entrada 1 do tipo `criacao`, `motivo` de 320 caracteres que responde *por que o
arquivo precisou existir* (o teto do validador é 20), e `digest_depois: dfa0abb753dd`, que
bate com `sha256sum` da entidade cortado em 12. Escrevi o `.md` primeiro, computei, e só
então o `.log.md`, como a Instrução §4 manda.

**2 — as duas metades do item 7, e a ponte nomeada.** Entidade §1 traz as duas metades em
tabela: a identidade (Legendre, via `T-054` §6.1, citada verbatim com linha 308) e a
assintótica (Xylouris 2007 Teorema 2 mais a ponte). A ponte tem **seção própria** (§3), é
escrita explicitamente como `Ω(C(2n,n)) − ω(C(2n,n)) = O(√n / log n)`, e a §3 abre dizendo
**por que ela é necessária**: o Teorema 2 é enunciado para `ω`, que conta primos distintos —
o próprio resumo o define assim na linha 9 da extração — e o item 7 conta com multiplicidade.

**3 — a ressalva anda junto da atribuição.** A forma da Instrução §5 aparece em destaque na
entidade §4, no mesmo lugar em que a atribuição aparece, e não só nas limitações:
*"atribuído a Erdős ([Erd79]) por Xylouris (2007); fonte primária não verificada"*. `T-080` é
nomeada ali como a tarefa que pode fechá-la. A entidade também escreve, no corpo, que
*"teorema de Erdős" liso — com ou sem ano — não é leitura autorizada por ela*.

**4 — a procedência é citável sem o bundle.** Entidade §2.1 carrega URL, data do download,
ferramenta e user-agent, bytes do PDF, **sha256 do PDF**, ferramenta de extração, bytes do
texto extraído e a licença; §9 repete os três comandos. Um terceiro reproduz o material sem
acesso a esta pasta. **Este critério é cumprido para a fonte externa e só para ela** — as
citações de cadeia interna ainda dependem de `bundle/arquivos/`, e isso é achado meu, na §4.2
abaixo.

**5 — não promove, não rebaixa, não reclassifica, não propõe promoção.** §3 deste documento.

**6 — verbatim com caminho e linha.** Toda afirmação sobre o que uma fonte diz cita a cópia
congelada com caminho e linha: `T-054` `:308` e `:313`; `T-059` `:134`, `:144`, `:155`;
`REGISTRY.md:208`; `PROPOSTA.md:62`; e os blocos de Xylouris pelos números de linha da
extração (9-11, 445-450, 451-464, 465-478, 1580-1589). Escrevi os caminhos **completos**
(`research/tarefas/T-079/bundle/arquivos/...`) e não relativos a `arquivos/`, para que
resolvam depois da instalação no destino.

**7 — limitações.** Entidade §8, oito itens. As quatro exigidas estão lá: autoria não
verificada (1), preprint arXiv sem verificação de publicação revisada por pares (2), o limite
símbolo-contra-forma do portão (4), e ninguém nesta cadeia leu os artigos de Erdős (3).
Acrescentei quatro: que **eu** não rodei o `pdftotext` nem baixei o PDF (5), que a ponte usa
TNP com somação parcial não demonstrada (6), que a medição vai a `n = 10⁸` e nada afirma além
disso (7), e que esta entidade herda qualquer erro de `T-059` porque transcreve em vez de
redecidir (8).

## 3. Por qual ramo o critério de morte não disparou

É disjunção; conferi os dois separadamente.

**Ramo 1 — autoria.** A entidade nunca escreve "teorema de Erdős" liso nem "teorema de Erdős
(1979)". A palavra Erdős aparece na entidade em quatro lugares: no bloco verbatim da §2.2
(que é o texto do artigo, não afirmação minha, e o próprio bloco mostra `Theorem 2 (Erd¨/os,
[Erd79])` como grafia do artigo); na §2.2 novamente na transcrição das duas referências; na
§4 inteira, onde a ressalva é o **destaque** da seção e a tabela de três elos marca os elos 1
e 2 como **não lidos**; e na §8 itens 1 e 3. **Em nenhum deles a atribuição aparece sem a
ressalva no mesmo lugar.** A §4 abre pela ressalva antes de qualquer outra frase sobre
autoria.

**Ramo 2 — o claim.** A entidade tem uma seção inteira (§6) dedicada a não fazê-lo, que diz
literalmente que `C-093` é 🟡 antes e 🟡 depois, que escrever entidade sobre claim não move
claim, que ela **não** afirma nem propõe mudança de estado, e que a barra é `AGENTS.md` §2.5
e do `revisor-integrador`. O fato registrado é sobre o **item 7**, não sobre o claim, e a
consequência — anotar `[Teorema conhecido]` no preprint — está escrita como **proposta, não
ato**, e não a propus nem em `propostas.md`: `T-059` §8 já a registrou, e reapresentá-la aqui
seria duplicar decisão pendente.

O front matter carrega dois campos que existem só para blindar este ramo: `escopo_do_alvo`,
que declara que a entidade não se pronuncia sobre `C-093` como claim nem sobre os itens 1-6
nem sobre a Rota 22; e `originalidade_objeto`, que declara que `originalidade: conhecida`
classifica a metade assintótica do item 7, e **não** a entidade e **não** `C-093`.

## 4. Anomalias e achados — reportados antes de interpretados

### 4.1 O eixo `originalidade` tem dois referentes no mesmo par, e a norma não os distingue

**Esperado:** que o vocabulário de `estados.md` fixasse o que o campo classifica.
**Observado:** o par usa os dois sentidos. `MED-C093-omega-central-2ln2.md` carrega
`originalidade: reconstrucao_independente`, que descreve como **aquele documento** foi
produzido (regeneração local de um adendo externo). A minha entidade precisa de `conhecida`,
que descreve **o enunciado de que ela trata** (a assintótica do item 7), não o documento.
**Por que é estranho:** são dois arquivos do mesmo par, no mesmo diretório, no mesmo campo,
com referentes diferentes, e `estados.md` define os seis valores sem dizer qual é o
referente. **O teste que distingue norma ambígua de erro meu:** ler `estados.md` procurando a
frase que fixe o referente — ela não está lá; o único texto normativo do eixo é a proibição
de `originalidade_aprovada`. Contornei escrevendo `originalidade_objeto` à mão, o que é
remendo local e não conserto. Registrado em `propostas.md`, `papel_alvo: curador`.

### 4.2 A entidade só é bundle-independente na metade externa

**Esperado**, pelo critério de aceitação 4: proveniência que um terceiro reproduz sem acesso
a esta pasta. **Observado:** cumprido para a fonte externa — URL, sha256, extração e números
de linha bastam. **Não** cumprido para as cinco citações de cadeia interna: `T-059`
`:134`/`:144`/`:155`, `T-054` `:308`, `REGISTRY.md:208`, `PROPOSTA.md:62` e o próprio extrato
resolvem só enquanto `research/tarefas/T-079/bundle/arquivos/` existir. **Por que é
estranho:** `historico-de-arquivo.md` §1 isenta `bundle/` de histórico por ser "imutável por
construção", que é afirmação sobre **conteúdo**, não sobre **permanência** — nada que eu
possa ler declara que bundles não sejam podados. **Por que importa:** é a mesma anatomia que
`T-079` existiu para consertar (decisão presa a pasta de tarefa), um nível acima. Registrado
em `propostas.md`, `papel_alvo: montador-contexto`.

**Não interpreto além disso**, e em particular **não afirmo que bundles sejam podados** — não
tenho como ver política de retenção de dentro do bundle. O que medi é a dependência, não a
consequência.

### 4.3 A discrepância "15 páginas × 6 páginas" não é divergência

Registro por completude porque poderia parecer anomalia. `T-059` §2 diz "15 páginas" e o PDF
tem 6 folhas físicas. As duas leituras estão certas e o extrato já explica: 15 é a paginação
interna do artigo, que é o número declarado pelo arXiv; 6 é o número de folhas do PDF. Não
propaguei nenhum dos dois para a entidade, porque a contagem de páginas não sustenta carga
nenhuma na decisão de procedência.

## 5. O que este executor decidiu, e o que deixou para o revisor

**Decidi (Instruções §8 item 1), com justificativa por citação na entidade §7:**
`tipo_enunciado: afirmacao_precedencia`, `estado_epistemico: apoiado`, `rigor: R1`,
`originalidade: conhecida`, e os quatro `modo_sustentacao` decompostos um a um — incluindo a
distinção de que Xylouris é `referencia_primaria` para a **precedência** e
`referencia_secundaria` para a **autoria**, que é o mesmo artigo em dois papéis diferentes.

**Escolhi `tipo_documento: avaliacao.auditoria`** — `documentos.md` define como *"verificação
de integridade, proveniência ou processo"*, e é o mesmo tipo do par `MED-C093`. **Não** usei
`evidencia.dossie`, que `documentos.md` define como *"ponto canônico de sustentação de um
enunciado"*: a entidade não é ponto canônico de sustentação do item 7 — ela registra
procedência, e quem sustenta o valor é `MED-C093`.

**Declarei divergência em vez de escondê-la** (entidade §7, último parágrafo): um revisor
pode sustentar `confirmado_no_escopo` no lugar de `apoiado`, restringindo o escopo à metade
`ω`, e o argumento é bom. Escolhi o valor conservador porque o enunciado da entidade é sobre
o item 7 inteiro, que só é alcançado pela ponte — derivada e medida, não demonstrada
formalmente — e porque `estado_epistemico` não deve subir num documento que não mediu nada.
**A decisão é do `revisor-critico`.**

**Sobre o nome do arquivo (Instruções §0.2 e §8 item 2): `PREC-` está certo, e não peço
troca.** As entidades existentes usam prefixo por função — `MED-` medição, `AUD-` auditoria,
`ZETA23-` —, `PREC-` para procedência segue a mesma regra, e o par `MED-C093` / `PREC-C093`
fica legível como par pelo sufixo comum. Não registrei oportunidade sobre isto.

## 6. Limitações desta entrega

1. **Não medi nada.** Todo número que aparece na entidade é de `T-059` §3.3 ou do extrato, com
   fonte nomeada. O único comando que **eu** rodei sobre dado foi a conferência de digest do
   bundle (§0.1) e a conferência de vocabulário (§2, critério 1);
2. **Não li o artigo de Xylouris.** Li o extrato congelado. O papel proíbe rede;
3. **Não conferi que a transcrição de `T-059` §1.2 seja fiel ao extrato.** O montador declarou
   ter comparado e não achado divergência de conteúdo (Instruções §2.4), e declarou isso como
   **leitura** dele, não medição. Eu não a reproduzi: o objeto que vale é o extrato hasheado,
   e é dele que a entidade cita;
4. **Não li `RC-T-059`**, o parecer de mérito sobre `T-059`. Ele não está no bundle. Se
   contiver objeção que atinja a §2 ou a §3 de `T-059` — que é o que a entidade transcreve —
   eu não teria como saber. `OP-265`, que **está** no bundle, nasceu de um achado daquele
   parecer, então sei que ele existe e que tem pelo menos um achado sobre custódia de fonte;
5. **Não afirmo nada sobre os itens 5 e 6 de `C-093`**, nem sobre a Rota 22, nem sobre `C-100`
   (a outra linha que o portão da §5 tocou, e que é outro objeto);
6. **A entidade está `estado_documental: ativo`.** Se o revisor entender que entrega ainda não
   integrada deve nascer `em_revisao`, é conserto de forma de uma linha — segui `MED-C093`,
   que é o modelo declarado e está `ativo`.

## 7. Regeneração

| passo | comando | onde consta |
|---|---|---|
| lease | `node research/ferramentas/lease.js acquire --lease research/tarefas/T-079/lease --owner agente-3 --ttl-ms 5400000` | §0.1 |
| integridade do bundle | `node -e "<47 linhas da tabela x bundle/arquivos/, sha256 e bytes>"` | §0.1 |
| digest da entidade | `sha256sum research/tarefas/T-079/outbox/PREC-C093-item7-xylouris-2007.md \| cut -c1-12` → `dfa0abb753dd` | §2, critério 1 |
| vocabulários | `node -e "<metadata da entidade x ALLOWED/SUPPORT_MODES/RELATIONS de validar.js>"` | §2, critério 1 |
| propostas | `node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-079` e `... listar ...` | §4 |

Ambiente: Node v26.7.0, Windows 11 (10.0.26200). Nenhum programa novo foi escrito: esta
tarefa é documental e não produz medição própria.
