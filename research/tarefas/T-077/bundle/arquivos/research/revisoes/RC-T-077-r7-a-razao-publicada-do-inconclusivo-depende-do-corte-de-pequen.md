---
id: RC-T-077-r7
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-2-r
severidade: maior
estado: aberta
origem: T-077 reentrega da 7a passagem, 2026-09-10, apos a devolucao formal 000045
criado_em: 2026-09-10T15:36:03-03:00
atualizado_em: 2026-09-10T15:36:03-03:00
---

# RC-T-077-r7 — a razao publicada do inconclusivo depende do corte de pequena que a propria entrega declara nao fixado, e a perna 2 nao barra passou

## Contrato e execução

**O que a entrega promete afirmar.** Que a partição 24/5 das 29 órbitas sobreviventes de T-053
não fica determinada por nenhum rótulo por órbita não circular da enumeração de T-053, com
veredito de execução `inconclusivo`, rigor R2 e nada promovido. Esta é a **sétima** passagem do
executor (`agente-2`), a que consertou os dois defeitos formais da devolução `000045`.

**O que julgo.** O mérito da cópia que está no disco agora,
`outbox/resultado.md@sha256 a640831e93439d68533d8cdb354ad0329a64dd6d9be1d8609fac4888d818edea`
(1194 linhas, LF, zero CR). Todas as coordenadas abaixo são dessa cópia. Não julgo rito, que é do
integrador. Postura: refutar.

**O que refiz por conta própria antes de escrever.**

| o que refiz | rota | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0` | exit 0, `diff` **vazio** contra `outbox/tabelas/saida_analise.txt`, `grep -c FALHA` = **0** |
| os pinos de §0.1 | `sha256sum` | script `8264a0f791d8…`, saída `67acced16292…`, `propostas.md` `e71765e641e5…`: os três **batem** |
| os dois consertos desta volta | leitura contra a saída congelada | título de A3 (linha 831) agora diz o que o bloco 4 publica (linhas 327-330); §8 e o resumo contam **três** partições. `RC-T-077-r6` caiu inteiro e **resolvi-o** nesta rodada |
| os três conjuntos encaixados de §8 | `node` sobre `alvosPorRotulo` do módulo exportado | `P1 = 1` (o alvo verdadeiro), `P3 = 38`, `P2 = 4592`; `P1 ⊂ P3 ⊂ P2` **confere** |
| `0,66` desvio-padrão | aritmética própria | `4592/118755 = 0,038668`, `σ = √(p(1-p)/2000) = 0,00431`, `(0,0415 − p)/σ = 0,657`. Confere |
| a correção de §3 (28 colunas, não 31) | `node` sobre `L[i].fn` nas 29 | 31 rótulos constantes: **30** do estrato 1 (28 `coluna homonima` + `A-livres` + `A-coef5`) e **1** do estrato 2 (`E-eVazio`). §3 está certo |
| as fibras de `E-ordensStab` contra as de `E-tamanho` | `node` sobre `L[i].fn` nas 29 | as fibras de `E-ordensStab` são **exatamente** as de `E-tamanho` com a única fibra de duas órbitas, `{28, 566}`, partida. Os seis singletons de `E-ordensStab` são **exatamente** as seis órbitas com `\|O\| ≤ 8`. É o **achado 2** |
| a lista da linha 233 da saída | contagem por prefixo | 68 rótulos: **31** `A-` e **37** `E-`. É o **achado 3** |
| o efeito, sobre P2, de fechar a lacuna (b) | `node` sobre `alvosPorRotulo`: alvos com **≥ 2** separadores entre os 41 estruturais não vazios, unidos aos 13 de `E-ordensStab` | `124` e `127` (`1,069e-3`). É o que sustenta o **achado 1** |
| a seleção de fontes (pergunta 10) | `bundle/prova-contexto.md` inteiro, `bundle/manifesto.md` e o estado de `T-078` | 12 exclusões, 10 referências não resolvidas; `T-078`, a única tarefa que mediria a lacuna (b), está em `contexto_pronto` e **sem resultado**. Detalhe em *O que não caiu* |
| as propostas (§12 do meu papel) | `outbox/propostas.md` | 7 blocos, 7 `decidido_por`. Nada pendente |

**A lacuna.** Nenhum número está errado, pela sétima vez, e os dois defeitos que a devolução
`000045` nomeou caíram. O que não se sustenta é a **razão publicada** do veredito. A entrega declara
que o corte de "pequena" não está fixado (linhas 970-974) e escreve, na mesma seção, que sob a
partição P2 "a barra do modelo nulo **reprova**", sem condição. As pernas que ela diz fecharem
"as partições em que a perna 1 não alcança" não barram `passou` pelo critério de §1 como está
escrito. O veredito sobrevive, mas sobre um apoio que a entrega tem e não usa como principal.

## Achados

### 1 — `maior` — a perna P2 da disjunção só "reprova" sob o corte que a entrega declara não fixado; acima de `0,0415` ela passa a aprovar, e a perna 2, que deveria cobrir esse caso, não barra um critério existencial

**O que a entrega escreve.**

- **Linhas 970-974**, o corte: *"O corte de 'pequena' que a última coluna usa não é fixado por esta
  entrega […] sob um corte de `0,05`, por exemplo, `3,867e-2` e `0,0415` também sairiam
  'pequena'."*
- **Linhas 228-231** (resumo) e **990-993** (§8), P2 sem condição: *"Sob o estrato 2 pré-registrado
  a barra não é degenerada e é exatamente ela que impede […] ali a condição 2 é **reprovada**"* e
  *"na única em que não é […] a barra do modelo nulo **reprova** e nem se chega a `passou`"*.
- **Linhas 979-980**: *"o veredito `inconclusivo` não cai — e não cai sob nenhuma das três
  partições"*.
- **Linhas 995-997**: *"As pernas 2 e 3 (§0.2) essas sim valem sob qualquer partição […] e são elas
  que fecham as partições em que a perna 1 não alcança."*
- **Linhas 1053-1056**, perna 2: *"Um `L` que não esgota não autoriza `passou` nem dispara o
  critério de morte, que fala em 'esgotados os rótulos'"*.

**O que medi, e é conta sobre o que a entrega já publica.** Sob qualquer corte acima de `0,0415`,
e o `0,05` que a própria linha 972 oferece é um deles, a partição P2 dá, para `E-ordensStab`:

| condição de §1 (linhas 379-380) | P2, estrato 2 pré-registrado em §1.1 | fonte |
|---|---|---|
| 1 — `n_real ≥ 1` | `n_real = 3`, e `E-ordensStab` separa o alvo verdadeiro | saída linhas 144, 176, 268 |
| 2 — fração nula pequena | `3,867e-2` pelo censo e `0,0415` pelo sorteio: **pequena** sob esse corte | linhas 248 e 191 |
| 3 — não ser função de `T_O` | é do estrato 2, e a própria entrega recusa que a condição 3 o elimine | resultado linhas 713-717 |

A barra aí **não** é degenerada (`max_exato = 9 > n_real = 3`, 4.592 alvos a alcançam), e a
partição é **pré-registrada** (§1.1). A perna 1 não opera, e isso é a própria entrega que diz
(linhas 1042-1052). Então, sob esse corte, o que resta contra `passou` são as pernas 2 e 3, e:

- **a perna 2 não barra `passou`.** O critério de sucesso de §1 é **existencial** (*"apoiada se
  **existir** rótulo com…"*) e é avaliado sobre *"o conjunto `L` fixado antes de olhar"* (linha
  377). Um membro de `L` que cumpra as três condições basta, e fixar `L` antes é exatamente o que
  torna a incompletude irrelevante para ele. *"Esgotados os rótulos"* é palavra do **critério de
  morte**, não do de sucesso. A perna 2 barra `falhou` e barra uma afirmação de exaustão. Nenhuma
  das duas está em jogo aqui;
- **e fechar a lacuna que a perna 2 nomeia empurra P2 para "pequena", não para longe dela.** A
  classe de conjugação do estabilizador, ou o seu tipo de isomorfismo, que é a lacuna (b) de §3.1,
  **refina** `E-ordensStab`: subgrupos conjugados, e também grupos isomorfos, têm o mesmo
  multiconjunto de ordens de elemento. Todo refinamento de um rótulo que separa o alvo também o
  separa. Acrescentado ao estrato 2, esse rótulo levaria `n_real` a **4** e exigiria de cada alvo
  **dois** separadores não vazios. A nova partição fica, então, entre dois limites que medi:
  contém os `124` alvos com ≥ 2 separadores entre os 41, mais os 13 de `E-ordensStab` (**127**,
  `1,069e-3`), e está contida nos 4.592 de P2. A fração só pode **cair**, de `3,867e-2` até, no
  mínimo, `1,069e-3`. É conta de conjuntos sobre o censo congelado, e não medição da classe de
  conjugação, que ninguém fez (`T-078`);
- **a perna 3 não é condição de §1.** *"Não em mecanismo demonstrado"* é verdade, mas §1 não exige
  mecanismo, e *"coincidência de cardinalidade"* é o achado 2.

**O que isto invalida, e em que direção.** **Não invalida o veredito.** `inconclusivo` se sustenta
por uma razão que a entrega **já escreve** e não usa como principal: o pré-registro não decide a
condição 2. As duas leituras pré-registradas de `L` discordam (linhas 976-979, `OP-653`), e o
corte que as classificaria não existe em fonte nenhuma (linhas 970-974, `OP-686`). Critério
indecidível como está escrito dá `inconclusivo`, e isso vale sob qualquer corte. O que cai é o
**escopo** de três frases: *"não cai sob nenhuma das três partições"* como resultado da
disjunção; *"a barra reprova"* sob P2 sem a condição do corte; e as pernas 2 e 3 como o que
*"fecha"* as partições em que a perna 1 não alcança. Por isso `maior`, e não `bloqueante`.

**Divergência declarada contra `RC-T-077-r5` achado 3.** Aquele parecer escreve que, *"com um corte
declarado em `5e-2`"*, a entrega *"ainda assim recusaria `passou` pela perna 1"*. Sob `5e-2` a
partição que importa é P2, e ali a perna 1 não opera, como o achado 2 do mesmo `r5` estabeleceu.
E diverjo de `r3`, `r5` e `r6`, que aceitaram as pernas 2 e 3 como independentes da leitura. Elas
são independentes, sim, mas a 2 não é barra para `passou`, e a 3 não é condição de §1.

**Menor conserto.** Nenhuma medição nova, e não escrevo a redação substituta. O mínimo é: (a) onde
o texto afirma que sob P2 a barra "reprova" (linhas 228-231 e 990-993), dizer que isso vale **sob o
corte que a coluna usa** e que se inverte acima de `0,0415`, como a linha 972 já admite; (b) não
apresentar a perna 2 como barra para `passou` sem derivar como a incompletude de `L` afeta um
critério existencial avaliado sobre `L` fixo; (c) dizer qual razão carrega o veredito sob
qualquer corte. Onde o texto for registro datado, a errata ao lado, como a entrega já faz.

### 2 — `menor` — a perna 3 chama de "coincidência de cardinalidade" o que o censo mede como o eixo de tamanho com um único empate desfeito

**O que a entrega escreve.** Linha **828** (A2): *"A separação repousa inteiramente nessa
coincidência de cardinalidade, e é isso que o censo quantifica em `13/118.755`"*. Linha **1061**
(perna 3): *"A separação repousa numa coincidência de cardinalidade, não em mecanismo
demonstrado."*

**O que medi**, por `node` sobre as funções de rótulo do módulo, nas 29:

- as fibras de `E-ordensStab` são **idênticas** às de `E-tamanho` com a única fibra de duas órbitas
  de `E-tamanho`, `{28, 566}`, partida em duas (`true`, comparação exaustiva das fibras);
- os seis singletons de `E-ordensStab` (`28, 221, 226, 550, 563, 566`) são **exatamente** as seis
  órbitas com `|O| ≤ 8` (tamanhos `6, 8, 4, 1, 2, 6`). Nas outras 23, `E-ordensStab` é `E-tamanho`
  reescrito: `"1"` ↔ `|O| = 48`, `"1,2"` ↔ `24`, `"1,2,2,2"` ↔ `12`;
- dos 41 rótulos estruturais não vazios, só **três** refinam `E-tamanho` (`E-tamanho`,
  `E-stabOrdem`, `E-ordensStab`), e só `E-ordensStab` parte `{28, 566}`. Outros **26** dos 41
  distinguem a 28 da 566, mas nenhum deles refina o tamanho.

Logo, nas 29, **`E-ordensStab` separa a família B se e só se B está contida nas seis órbitas de
`|O| ≤ 8`**. O censo `13` conta as uniões de fibras de uma **refinação da partição por tamanho**, e
a raridade `1,095e-4` é a de B ser 5 das 6 menores órbitas. É o eixo da anomalia A2 de T-075
(tamanho), mais **um** bit: o que separa a 28 da 566.

**Por que isto é achado.** "Coincidência" nomeia acaso, e o mesmo documento mede o evento como raro
sob o nulo (`1,095e-4` por rótulo, `3,200e-4` na união restrita, linhas 595 e 662). O conteúdo que
a medição dá é outro: o separador estrutural que sobrevive é o tamanho com um empate desfeito. A
entrega **tem** as duas metades desse fato. A2 diz que a 28 contra a 566 é *"só por isso que
`E-ordensStab` separa e `E-stabOrdem` não"* (linha 822), e §8 item 3 diz que a 566 *"o força a ser
tão fino"* (linhas 1089-1095). Mas ela não junta as duas, e rotula o resultado com a palavra que
elas contradizem. Isso importa porque o **objetivo** da `tarefa.md` exclui justamente o tamanho
(*"e não por tamanho nem por grau"*), e a relação do único separador com essa exclusão é a
pergunta que a perna 3 existe para responder. Não respondo por ela.

**O que isto invalida.** Nada do veredito e nenhum número. Invalida a palavra *"coincidência"* nas
linhas 828 e 1061.

**Menor conserto.** Nenhuma medição nova. A perna 3 e o fecho de A2 dizerem o que as fibras mostram,
e a entrega tirar disso a consequência que julgar, sem que eu a escreva.

### 3 — `menor` — §8 item 2 conta "mais 39" rótulos estruturais mudos no nulo sorteado, e a linha que ela cita lista 37; A4 chama de "colunas" das tabelas de T-053 um rótulo que é derivado da máscara

**O que a entrega escreve.** Linhas **1087-1088**: *"mais 39 rótulos estruturais não separam
**nenhum dos 2.000 nulos sorteados** (§4, lista da linha 233 da saída)"*.

**O que medi.** A linha 233 da saída congelada lista **68** rótulos, dos quais **37** com prefixo
`E-` e **31** com `A-` (`31 + 37 = 68`, igual à linha 232). Os 37 incluem `E-grau` e `E-tamanho`,
que o item 1 imediatamente acima já trata. Então são **37** no total, ou **35** além do item 1, e
nenhuma das duas leituras dá 39. Conferido pelo bloco 3: só **seis** rótulos do estrato 2 aparecem
com separação ou taxa nula positiva (`E-rep`, `E-perfilLocalCanon`, `E-nAvsNE`, `E-suporteVsNE`,
`E-aCanon`, `E-ordensStab`, linhas 196-231), e `43 − 6 = 37`.

**E, na mesma família de contagem**, A4 (linhas **855-860**) intitula *"31 dos 104 rótulos são
**colunas** constantes"* e fecha que isso *"é observação sobre o que as tabelas de T-053 conseguem
e não conseguem distinguir"*. Dos 31, **30** vêm das tabelas (A)/(B): as 28 colunas homônimas mais
`A-livres` e `A-coef5`. O 31º é `E-eVazio`, rótulo do estrato 2 derivado da máscara, que não é
coluna de tabela nenhuma. A correção de §3 desta volta (linhas 456-463) já faz essa divisão, e A4
não a acompanhou.

**Por que registro.** São números sem fonte que a sua fonte citada desmente, e passaram pela
varredura *"fora da família"* desta volta (§0.5), que conferiu §3, §4 e A4 e não §8 item 2. É a
mesma anatomia que `OP-708` mede.

**O que isto invalida.** Nada do veredito e nenhuma conclusão.

**Menor conserto.** Trocar o 39 pelo número que a linha 233 sustenta, dizendo se conta ou não os
dois do item 1, e fazer A4 dizer que um dos 31 não é coluna.

## Explicação rival

**A mais barata para o único separador estrutural sobrevivente, e ela não foi excluída — foi quase
dita.** B são 5 das 6 menores órbitas (`|O| ≤ 8`), e `E-ordensStab` é injetivo exatamente nessas
seis e igual ao tamanho nas outras 23. Qualquer rótulo com essas duas propriedades separaria B, e
a raridade `13/118.755` mede o eixo de tamanho, não o tipo de estabilizador. Essa rival **não
ameaça** o veredito `inconclusivo`: ela o reforça, e é por isso que o achado 2 é `menor`. O que ela
ameaça é a leitura da perna 3.

**A rival que construí contra o meu achado 1, e por que não se sustenta.** *"O corte natural é
abaixo de `3,867e-2` porque a própria entrega classifica assim, e 'pequena' em contexto de 41
rótulos exige algo como `1e-3`."* Pode ser. Mas nenhuma fonte o fixa, a entrega declara que não o
fixa (linhas 970-974) e oferece `0,05` como corte possível. Sob o corte que ela mesma admite, a
frase *"a barra reprova"* é falsa, e o que ela diz fechar esse caso não fecha. A rival só salvaria
a frase fixando o corte depois de ver as frações, que é o vício que a entrega recusa na linha 974.

**A rival que construí contra o meu achado 1, de outro lado: "a perna 2 é sobre look-elsewhere, não
sobre existência".** Se o argumento fosse que um `L` maior aumentaria a fração nula e a condição 2
ficaria mais difícil, a perna 2 seria barra. A conta mostra o contrário na direção que a entrega
nomeia: acrescentar a lacuna (b), que refina o separador, leva a fração de `3,867e-2` para no
máximo ela mesma e no mínimo `1,069e-3`. Um rótulo que **não** separe B alargaria a união, e aí a
fração subiria. O efeito depende de quais rótulos entram, e a entrega não deriva nenhum. Sem
derivação, a perna 2 não é barra.

## O que não caiu

- **a medição reproduz e os pinos batem.** Exit 0, `diff` vazio, 0 `FALHA`; `sha256` do script, da
  saída e de `propostas.md` iguais aos de §0.1 e ao evento `000045`;
- **o ground truth apareceu no output** (linhas 16 e 377, `ground_truth_ok=true`), com a checagem de
  constância de rótulo dentro da órbita (linha 17);
- **os dois consertos da 7ª passagem entraram, e conferi os dois.** Título de A3 (linha 831) contra o
  bloco 4 e contra a minha disjunção nas 36; contagem por partição em §8 e no resumo, com os
  conjuntos encaixados `1 ⊂ 38 ⊂ 4592` medidos por mim. `RC-T-077-r6` está **resolvido** nesta
  rodada, e `RC-T-077-r4`, cujos três achados conferi caídos no texto atual, também;
- **a correção fora da família de §3 está certa**: 28 colunas homônimas constantes, 31 rótulos
  constantes ao todo;
- **a disjunção, como disjunção, está certa** sob o corte que a coluna usa: P1 degenerada, P3
  pós-medição, P2 reprovada. O achado 1 é sobre ela ser apresentada como incondicional;
- **o gate de tautologia não se aplica**, porque não há fórmula fechada subindo a R2+. E a leitura de
  circularidade do estrato 1, junto com a recusa de tratar o `1,095e-4` do estrato 1 como evidência
  por causa de `R-13` (§7), é exatamente o que o gate existe para forçar;
- **pergunta 9**: a entrega não afirma ausência sobre corpo não lido. §3.1 declara `L` incompleto e
  nomeia as três lacunas, §9 atribui o portão de precedência à montagem e recusa ler ausência de
  precedente como originalidade, e §7 cita `R-13` pela linha **233** conferida;
- **pergunta 10**: conferi as 12 exclusões e as 10 referências não resolvidas de
  `bundle/prova-contexto.md`. As tabelas CSV e o código de T-053 entram **verbatim** nos blocos
  (A)-(I), (L), (M). Os `hist_sinais_p*.csv` caem na lacuna (c), declarada, e mais rótulos só
  enfraqueceriam uma exaustão que a entrega não afirma. A única fonte que mediria a lacuna (b) seria
  um resultado de `T-078`, que está em `contexto_pronto` e sem outbox de resultado. Nenhuma exclusão
  mede o mesmo objeto por outro caminho;
- **rigor R2** é o teto certo: uma configuração, uma escala, dado congelado;
- **nada foi promovido**, nenhuma escrita fora da `outbox/`, `fontes-legadas/` intocada, e as 7
  propostas estão decididas.

**O que segue vivo dos pareceres anteriores, e não fecho.** `RC-T-077-r2` achado 4: §10 continua
sem citar `OP-636` (`grep OP-636` sobre a outbox devolve vazio). `RC-T-077-r3` achado 3: a linha
**703-704** ainda escreve *"e é este o número comparável"*, com artigo definido. `RC-T-077-r5`
achado 3: o corte está declarado como não fixado, mas não nomeado, e o meu achado 1 é a
consequência de veredito dele. Nenhum dos três é `bloqueante`.

## Oportunidades

- **Não abro oportunidade nova.** O lado do instrumento do achado 1 é o corte não definido
  (`OP-686`) e as duas leituras de `L` (`OP-653`), as duas `aberta`. O lado desta entrega é prosa
  de razão, alcançável dentro da própria `outbox/`. O achado 3 é mais um caso da classe que `OP-708`
  mede (a varredura de uma volta de conserto ancorada no que foi nomeado). Registro aqui, para quem
  julgar `OP-708`, que ele sobreviveu inclusive a uma varredura declaradamente fora da família;
- **para `T-078`**, que é quem vai medir a lacuna (b): o achado 1 mostra que um rótulo que refine
  `E-ordensStab` leva a fração do estrato 2 **para baixo**, a no mínimo `1,069e-3`. Uma varredura
  que acrescente refinamentos do separador ao mesmo `L` agregado verá o agregado melhorar por
  construção, a mesma anatomia de `OP-653`. O critério de morte da proposta que a criou já pede taxa
  **por rótulo**, o que evita isso. Não é conserto desta entrega.

## Anexo — como reproduzir este parecer

De `research/tarefas/T-077/`:

- **reprodução e pinos:** `node outbox/codigo/analise.js > /tmp/s.txt`,
  `diff outbox/tabelas/saida_analise.txt /tmp/s.txt` (vazio), `grep -c FALHA` (0), e `sha256sum` de
  `outbox/codigo/analise.js`, `outbox/tabelas/saida_analise.txt`, `outbox/resultado.md`, que devolve
  `8264a0f7…`, `67acced1…` e `a640831e…`;
- **achado 1, as frases:** `grep -n -E "sob um corte de|exatamente ela que impede|não cai sob nenhuma|essas sim valem|que não esgota|apoiada se existir" outbox/resultado.md`;
- **achado 1, os limites da nova P2:** com `A = require("./outbox/codigo/analise.js")`, tome os 41
  estruturais não vazios, conte por alvo quantos o separam, e compare `|{≥ 1}| = 4592`,
  `|{≥ 2}| = 124` e `|{≥ 2} ∪ alvosPorRotulo.get("E-ordensStab")| = 127`;
- **achado 2:** agrupe as 29 por `JSON.stringify(l.fn(id))` para `E-ordensStab` e `E-tamanho`,
  parta a fibra `{28, 566}` de `E-tamanho` e compare os dois conjuntos de fibras (idênticos); os
  singletons de `E-ordensStab` contra `A.est.get(id).tam ≤ 8` (as mesmas seis órbitas);
- **achado 3:** `awk 'NR==233' outbox/tabelas/saida_analise.txt`, separe por vírgula e conte
  prefixos `E-` (37) e `A-` (31).
