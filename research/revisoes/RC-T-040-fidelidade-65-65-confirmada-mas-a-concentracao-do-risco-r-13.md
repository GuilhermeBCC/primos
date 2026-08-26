---
id: RC-T-040
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-040
severidade: maior
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-08-15
atualizado_em: 2026-08-26
---

# RC-T-040 — fidelidade 65/65 confirmada, mas a concentracao do risco R-13 nos 3 talvez e refutada por bloco_quadratico_total (migrar=sim, preparado) que fecha em (p-4)(p-5)(234-52p), e o criterio de morte reporta 51% do teto contra os 71% do evento canonico

## Contrato e execução

`T-040` contratou **transcrição verbatim** dos 65 `migrar=sim` do lote `sato-s4` para a fase
`preparada`, com oito critérios de aceitação, e pré-registrou um critério de morte: bundle
acima de 1.000.000 bytes textuais na montagem.

Reexecutei as medições do ato, sem reusar os números da entrega. **O núcleo do contrato — a
fidelidade — passa inteiro e reproduz.** A lacuna não está na transcrição; está em duas
afirmações que a entrega faz *além* dela e que os próprios insumos do bundle contradizem: a
distribuição do risco `R-13` e a leitura do critério de morte.

## Achados

### 1. `maior` — a concentração do risco `R-13` nos 3 `talvez` é refutada por um documento preparado

`resultado.md` §3 afirma: *"O risco que `R-13` nomeia esta concentrado justamente na parte do
lote que ficou de fora."* A auditoria §4 repete em negrito: *"Onde o padrao de `R-13` de fato
aparece neste lote: nos 3 `talvez`, e por isso eles estao fora."*

A assinatura estrutural que a lista usa para marcar os três `talvez` é *"fecha em polinômio
puro na variável de escala `p`"*. Ela está dentro do conjunto preparado:

`bundle/arquivos/.../teorias/bloco_quadratico_total_c4_gamma_v1.md` (`migrar=sim`, preparado
como `STV-bloco-quadratico-total-c4-gamma-v1.md`) fecha, nas linhas 35 / 48-49 / 74-76, em

    Q1=Q2=Q4=Q6 = -(p-3)(p-4)(p-5),   Q3=Q5=Q7 = 2(p-4)(p-5)
    B2 = (p-4)(p-5)(234-52p)

que é polinômio puro em `p` — a mesma forma de `C3_04=3(p-3)(p-5)` e `-6(p-5)`, os motivos
declarados dos `talvez`. O próprio documento conclui, na linha 99, que *"o grau 2 de `M4` pode
ser tratado como bloco polinomial fechado"*.

E o motivo do classificador para esse arquivo **não** nega o padrão — declara pertencimento:
*"Contribui para expansao c_4(Gamma_e), **familia relacionada ao resultado retratado**, porem
com salvaguarda explicita contra W_3/3F2/orbitas X_k."* Ou seja: entrou como `sim` por uma
salvaguarda independente, não por não ter a assinatura.

Que o discriminante existe e foi de fato aplicado, o próprio lote prova:
`bloco_sextico_total_c4_gamma_v1` (`sim`) é marcado *"formula depende de u_p, nao e polinomio
puro em p"* — e confirmei que `B6` carrega `u_p`. O teste foi aplicado ao sextico e ao
quártico; o quadrático fechou em polinômio puro e ficou dentro assim mesmo.

**Isso não invalida a transcrição.** A fase `preparada` não promove nada, o legado segue
autoritativo, e transcrever documento com identidade polinomial não é endossá-la. O que cai é a
garantia de escopo: decidir os 3 `talvez` **não** delimita o risco `R-13` deste lote, e o
`revisor-integrador` receberia o contrário por escrito.

**Menor conserto:** trocar a afirmação de concentração pela medição — *"o padrão aparece também
em ao menos 1 dos 65 preparados (`bloco_quadratico_total_c4_gamma_v1`), retido por salvaguarda
declarada e não por ausência da assinatura"*. Uma frase em `resultado.md` §3 e na auditoria §4.
Nenhum documento preparado precisa mudar.

### 2. `maior` — o critério de morte é reportado com um número que a montagem não mediu

`resultado.md` §6 e `manifesto-montagem.md` §Critério de morte afirmam: *"a montagem mediu 100
fontes / 512.049 bytes resolvidos (51% do teto)"*, e chamam isso de coerente com a projeção de
`OP-016` (552.849 B).

A montagem não mediu isso. O que ela mediu e gravou está em dois lugares, ambos canônicos:

- `bundle/prova-contexto.md:133` — *"Total de bytes de origem: 707357. Limite: 1000000."*;
- `eventos/000004-tarefa-transicao.md`, hash-encadeado — *"707357 bytes totais (71% do teto)"*.

512.049 é outra grandeza: a soma das cópias congeladas em `bundle/arquivos/` — que é também a
soma da coluna `bytes` da própria `prova-contexto.md`. A entrega reporta o subtotal e o atribui
à montagem, sem registrar que o número do evento é outro e 195.308 bytes maior.

Medi as leituras que hoje coexistem para uma única grandeza:

| leitura | bytes | % do teto | onde |
|---|--:|--:|---|
| corpo `sim` + lista (definição literal de `tarefa.md`) | ~246.791 | 25% | contrato |
| fontes resolvidas / cópias congeladas | 512.049 | 51% | `resultado.md` §6 |
| projeção `OP-016` para s4 | 552.849 | 55% | `OP-016` |
| **o que a ferramenta declarou e gravou** | **707.357** | **71%** | `prova-contexto.md:133`, evento 000004 |
| bundle inteiro em disco (com `contexto.md`) | 1.073.631 | 107% | medido por mim |

E o número da ferramenta também não está limpo. Reconstruí:

    707.357 = tarefa (3.368) + manifesto-montagem (38.558) + instruções (9.343)
              + propriedade.md (144.039) + fontes resolvidas (512.049)

e `propriedade.md` **está contado duas vezes** — como `ownershipSource` e como fonte resolvida,
congelada em `arquivos/`. O comentário de `OP-095` em `montar-contexto.js:451-461` removeu
`ownershipSource.bytes` da soma; reexecutada hoje, a mesma montagem declararia **563.576 B
(56%)**.

**A conclusão "não disparou" sobrevive, e é robusta:** `montar-contexto.js:463` *lança*
`CONTEXT_TOO_LARGE` acima do teto, então o bundle não poderia sequer existir estourado. Nenhuma
das leituras cruza 1.000.000 como conteúdo único. O que não sobrevive é a **folga reportada**: a
entrega declara 49% de folga onde o registro canônico da própria tarefa declara 29% — em cima da
métrica que matou a tarefa-mãe, e cuja margem `OP-016` mandou vigiar.

**Menor conserto:** `resultado.md` §6 citar o número do evento — *"a montagem declarou 707.357 B
(71%); 512.049 B é a soma das cópias congeladas, não a medição do teto"* — e nomear a
divergência. Duas linhas.

### 3. `menor` — o relatório de divergências afirma "três", e há uma quarta, já aberta e medida

`resultado.md` §5 titula *"Divergencias — tres, todas ja abertas na fila"* (`OP-070`, `OP-071`,
`OP-075`). Confirmei as três, uma a uma. A contagem exaustiva, porém, é falsa: `OP-094` — aberta
e roteada a esta ordem — se realiza aqui e não é citada.

Medido: **2 dos 65** IDs canônicos saem truncados em 54 chars, sem marca de elisão, no nome do
arquivo **e** no campo `id` do front matter:

| origem | `id` gravado | perdido |
|---|---|---|
| `ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md` | `STV-ajuste-quinticas-tamanho48-remanescentes-c4-gamma-` | `v1` |
| `estrutura_par_residual_grande_wedges_arvores_v1_beta.md` | `STV-estrutura-par-residual-grande-wedges-arvores-v1-be` | `ta` |

O primeiro perde o marcador de versão inteiro e termina em hífen nu. **Isso é modo de colisão,
não estética:** um futuro `..._c4_gamma_v2.md` truncaria no mesmo ponto e produziria `id`
idêntico. O lote prova que o padrão `v1`/`v2` é vivo nesta linhagem —
`normalizacao_global_s512_c3_gamma_k5_v1` e `_v2` estão ambos entre os 65. O segundo perde `ta`
de `beta`, degradando em silêncio um sufixo que carrega status.

Sendo justo com a entrega: a auditoria §3 critério 1 **menciona** o truncamento (*"truncamento
deterministico em 50 chars"* — 50 de slug + 4 de prefixo, e está correto). Ela não o mede, não o
conta como divergência, e marca o critério como **confere**. É sub-reporte, não ocultação. E o
critério literal — *"nenhum ID histórico renumerado"* — de fato se sustenta: estes IDs vêm de
slug, não são IDs históricos `B-`/`N-`/`P-`/`exp-`.

**Menor conserto:** §5 passar de "três" para quatro, citando `OP-094` com a exposição medida
(2/65) e os dois IDs. Consertar o truncador é de `OP-094`, não desta tarefa.

## Explicação rival

Para o achado 1, a explicação mais barata que produziria a mesma frase da entrega: **ela leu
apenas os motivos dos 3 `talvez`, viu os três citarem "polinômio puro em p", e concluiu
concentração — sem nunca testar a negativa nos 65 `sim`.** A varredura que de fato executou foi
por **termos** de `R-13` (`14712`, `43560`, `315p`, `3p^5`, `O256`, `O11`, `c5(Gamma)`), e essa
varredura é negativa de verdade: reconferi os dez termos, zero ocorrências, confirmado. Mas
negativo de termo não é negativo de **padrão estrutural**, e a entrega usou o primeiro para
afirmar o segundo.

Esta explicação rival **não foi excluída — e é a que a medição confirma**:
`bloco_quadratico_total` não contém nenhum termo de `R-13` (por isso passou na varredura) e
contém a assinatura (por isso refuta a conclusão). A própria entrega já havia nomeado o limite
em `resultado.md` §4, citando `OP-074` — *"negativo de lista escolhida a mao nao e negativo do
objeto"* — e ainda assim afirmou a concentração. O limite estava escrito e não foi aplicado à
conclusão que dependia dele.

Para o achado 2, a explicação rival é banal e provavelmente correta: `manifesto-montagem.md` já
trazia 512.049 escrito, e a entrega o copiou de lá em vez de abrir `prova-contexto.md:133`. Isso
não a desculpa — o evento 000004 é da mesma tarefa e diz 707.357 — mas indica defeito de
processo, não má-fé, e é por isso que o item é `maior` e não `bloqueante`.

## O que não caiu

Ataquei a fidelidade com medição independente e **ela não cedeu em nenhum ponto**. Reexecutei,
sem reusar números da entrega:

- **verbatim: 65/65.** Cada preparado termina exatamente com o corpo da origem congelada;
- **congelado × origem viva em `obsidian/`: 65/65 sha256 idênticos** — nenhuma deriva desde a
  montagem. É a checagem que dá lastro ao digest, e ela confere;
- **digest citado no cabeçalho × cópia congelada: 65/65**; **digest integral presente em
  `propriedade-pendente.md`: 65/65**;
- **lista de trabalho:** `sha256 = 65057901543dbbc7656cd5193a9ae0f2dc0f34c4f483950cb1a8ed367ae03ee3`,
  68 linhas, 65 `sim` / 3 `talvez` / 0 `nao` — bate com o pré-registrado;
- **65 preparados, conjunto idêntico à allowlist**, zero sobra, zero falta;
- **155 declarações transcritas, e nenhum arquivo com zero** — contei, e deu exatamente 155;
- **exatamente 1 declaração elidida**, e é a que a entrega reportou como `OP-075`
  (`STV-normalizacao-global-s512-c3-gamma-k5-v2`). Não há uma segunda escondida;
- **zero campo epistemológico** no front matter dos 65: só `id`, `tipo_documento`,
  `estado_documental`, `autoria`, `criado_em`, `atualizado_em`;
- **varredura de termos de `R-13`: zero nos dez termos**, ASCII e unicode;
- **os 3 `talvez` não foram tocados**; nenhuma escrita fora da `outbox/`; `obsidian/`,
  `research/linhagens/` e `propriedade.md` intactos;
- **`preflight` PASSOU** — 2041 documentos, 2041 IDs.

Também não caiu o **veredito** do critério de morte: não disparou, e a ferramenta o garante por
construção. Caiu a margem reportada, não o veredito.

E registro o que a entrega fez bem, porque é o oposto do defeito que `OP-016` documentou: ela
declarou o que **não** afirma (§4), nomeou o próprio limite de método citando `OP-074`, deixou os
3 `talvez` fora com motivo escrito, e não abriu duplicata das oportunidades que reproduziu.

## Oportunidades

Nenhuma destas é condição do parecer — por `revisor-critico` §10, exigir experimento novo vira
oportunidade, não bloqueio:

1. **A divisão `sim`/`talvez` do lote não segue a assinatura que declara seguir** — o achado 1,
   como defeito de processo e não desta entrega. Medi que **30 dos 65** preparados carregam
   expressão polinomial fechada em `p`. Não afirmo que os 30 carreguem a assinatura de `R-13`:
   verifiquei **um** caso positivo (`bloco_quadratico_total`) e um contraexemplo legítimo
   (`bloco_sextico_total`, que depende de `u_p`, e cujo motivo declara exatamente isso). O ponto
   é que o discriminante existe, foi aplicado a alguns arquivos da mesma família e não a outro.
   **Registrada** — ver abaixo. Relacionada a `OP-076` (gate de tautologia nunca exercido sobre
   a camada formal STV) e a `OP-093`/`OP-074` (o negativo é propriedade da lista de termos), mas
   distinta das duas: aquelas tratam do gate e da varredura; esta trata da **classificação**;
2. **A projeção por lote de `OP-016` está fora de escala — e isso já foi medido, não é conjetura
   minha.** Para s4 ela projetou 552.849 B e a ferramenta declarou 707.357 B (+28%). Para s5 ela
   projetou 842.637 B (84%); `OP-095` mediu a montagem real de `T-041` em **936.164 B, e a mesma
   conta hoje em 960.407 B — folga de 39.593 B**. Ou seja: o desvio se repetiu, s5 está a ~96% do
   teto, e a parede que matou `T-001` está a um documento de distância. `OP-095` está `encerrada`
   com o conserto do somatório; o que **não** consta é que a tabela de `OP-016` — a que certificou
   *"todos cabem"* — subestima sistematicamente. Não abro duplicata: fica anotado contra `OP-016`,
   que está `encerrada` e cuja tabela segue sendo a referência citada;
3. **O `propriedade.md` contado duas vezes é história, não defeito vivo — mas a justificativa do
   conserto não vale para este bundle.** Os 707.357 B foram computados pela fórmula anterior a
   `OP-095`, que somava `ownershipSource` **e** a mesma `propriedade.md` como fonte resolvida
   (144.039 B em dobro). O conserto já removeu a primeira parcela. O resíduo é textual e vale
   registro: o comentário em `montar-contexto.js:451-455` afirma que o conteúdo de
   `propriedade.md` *"nunca e escrito em arquivo nenhum do bundle: nao vai para `arquivos/`"* — e
   em `T-040` ele **está** em `bundle/arquivos/research/migracao/propriedade.md`, 144.039 B,
   listado como fonte resolvida em `prova-contexto.md:40`. A premissa do conserto é falsa quando
   `propriedade.md` também é entidade resolvida do lote. **Registrada** — ver abaixo;
4. **`prova-contexto.md` é internamente inconsistente:** a coluna `bytes` soma 512.049 e o
   rodapé declara 707.357, sem dizer que medem coisas diferentes. É a raiz documental do achado
   2 — dois números no mesmo arquivo, e a entrega escolheu o errado. Vai junto do item 5, que é a
   mesma falha de definição vista do outro lado;
5. **O critério de morte de `tarefa.md` não é medível como escrito.** Define o bundle como
   *"corpo sim + lista + trecho de MAPEAMENTO-LEGADO + linha R-13"* (~247 KB, 25%), mas o que a
   ferramenta compara ao teto inclui núcleo normativo e manifesto (707 KB, 71%). Contrato e gate
   medem objetos diferentes por um fator de ~3, e nada no fluxo reconcilia os dois. **Registrada**
   — ver abaixo.

**Busca de duplicata, e o que abri.** Busquei `criterio de morte`, `propriedade.md`,
`prova-contexto`, `tautolog`, `polinomio puro` e `padrao estrutural` em
`research/oportunidades/*.md`. Os itens 2 e 4 não viram oportunidade nova: 2 está coberto em
substância por `OP-095` (que já mediu s5) e a correção da tabela pertence a `OP-016`, encerrada;
4 é a mesma causa do item 5 e foi dobrado nele. Abri **três**, com `papel_alvo` declarado para
que a rota não dependa de alguém colar o achado num prompt (`DESPERTAR` §2):

- **`OP-102`** → `revisor-integrador` — a divisão `sim`/`talvez` de `sato-s4` não segue a
  assinatura que declara seguir (item 1);
- **`OP-103`** → `montador-contexto` — a premissa textual do conserto de `OP-095` é falsa quando
  `propriedade.md` também é fonte resolvida (item 3);
- **`OP-104`** → `planejador` — contrato e portão medem objetos diferentes por um fator de ~3
  (itens 4 e 5).

## Menor conserto

O parecer é `maior`, não bloqueante: nenhum documento preparado precisa ser refeito e a
integração não precisa parar. Bastam três edições de texto na `outbox/`:

1. `resultado.md` §3 e auditoria §4 — retirar a afirmação de que o risco `R-13` está concentrado
   nos 3 `talvez`; pôr a medição no lugar;
2. `resultado.md` §6 — reportar 707.357 B / 71% (o número do evento 000004 e de
   `prova-contexto.md:133`) e nomear que 512.049 B é a soma das cópias congeladas;
3. `resultado.md` §5 — "três" vira quatro, com `OP-094` e a exposição medida de 2/65.
