---
id: RC-T-077-r8
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-3-r
severidade: maior
estado: resolvida
origem: T-077 reentrega da 8a passagem, 2026-09-10, apos a devolucao formal 000051
criado_em: 2026-09-10T23:00:27-03:00
atualizado_em: 2026-10-05T23:10:39-03:00
---

# RC-T-077-r8 — a varredura da 8a passagem declara que nao sobrou afirmacao sem a condicao do corte, e a secao 5.3 ainda diz que 3,87 por cento nao e pequeno

## Contrato e execução

**O que a entrega promete afirmar.** Que a partição 24/5 das 29 órbitas sobreviventes de T-053
não fica determinada por nenhum rótulo por órbita não circular da enumeração, com veredito de
execução `inconclusivo`, rigor R2 e nada promovido. Esta é a **oitava** passagem do executor
(`agente-2`), a que consertou os quatro defeitos formais da devolução `000051`.

**O que julgo.** O mérito da cópia no disco,
`outbox/resultado.md@sha256 6b3117f5756db3ef29513f3970be25631b0aa5c046d495bba52f2d601180ceba`
(1327 linhas). Todas as coordenadas abaixo são dessa cópia. Não julgo rito, que é do integrador.
Postura: refutar.

**O que refiz por conta própria antes de escrever.**

| o que refiz | rota | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0` | exit 0, `diff` **vazio** contra `outbox/tabelas/saida_analise.txt`, `grep -c FALHA` = **0** |
| os pinos | `sha256sum` | `analise.js` `8264a0f791d8…`, saída `67acced16292…`, `propostas.md` `e71765e641e5…`: batem com §0.1 e §0.6; `resultado.md` `6b3117f5…` bate com o evento `000054` |
| defeito 1 da devolução (§8 item 2) | linha 233 da saída, separada por vírgula | **68** nomes, **37** `E-` e **31** `A-`. O "37, ou 35 além do item 1" de §8 item 2 (linhas 1216-1221) confere |
| defeito 2 (A4) | `node` sobre `L[i].fn` nas 29 | **31** constantes: 28 com a regra "constante nas 29", `A-livres` e `A-coef5` (saída linhas 47 e 54, regras que não declaram constância) e `E-eVazio`; mínimo de `nE` nas 29 = **1**. A4 (linhas 952-971) confere |
| defeito 3 (§2) | leitura de `analise.js` linhas 286-300 e 344-384 | `const chaves` tem **31** entradas; `stabS4Ordem`, `tam`, `grau`, `rep` fora delas; a divisão 5 + 7 de §2 (linhas 506-523) confere com o campo que cada rótulo lê |
| defeito 4 (condição do corte) | leitura das coordenadas que a devolução nomeou | entrou no resumo (238-244), em §8 (1081-1122) e na perna 1 (1175-1181). **Faltou em três lugares** de texto corrente: é o **achado 1** |
| as fibras de `E-ordensStab` contra as de `E-tamanho` | `node` sobre as funções de rótulo do módulo | fibras de `E-ordensStab` `[1,5,14,4,1,1,1,1,1]`, singletons `{28,221,226,550,563,566}`; iguais às de `E-tamanho` com a única fibra dupla `{28,566}` partida (`true`); as seis singletons são exatamente as seis órbitas com `\|O\| ≤ 8` (tamanhos `6,8,4,1,2,6`). Confirma `RC-T-077-r7` achado 2 por rota própria |
| os conjuntos encaixados | `node` sobre `alvosPorRotulo` | censo de `E-ordensStab` = **13**, contém o alvo verdadeiro; união restrita a censo `≤ 13` = **38**, e os 13 estão **dentro** dela; união dos 41 = **4.592**. Logo `1 ⊂ 13 ⊂ 38 ⊂ 4.592` |
| quem separa o alvo verdadeiro | idem | **33** rótulos; no estrato 2, `E-rep`, `E-ordensStab`, `E-perfilLocalCanon`. Base do **achado 2** |
| a seleção de fontes (pergunta 10) | `bundle/prova-contexto.md` §Exclusões e §Referências não resolvidas; estado de `T-078` | 12 exclusões e 10 referências não resolvidas, nenhuma mede o mesmo objeto por outro caminho; `T-078` segue `contexto_pronto`, sem outbox |
| as propostas (§12 do meu papel) | `outbox/propostas.md` | 7 blocos, 7 `decidido_por`. Nada pendente |

**A lacuna.** Nenhum número está errado, pela oitava vez, e os quatro defeitos que a devolução
`000051` nomeou caíram onde ela os nomeou. O que não se sustenta é a afirmação de completude da
própria volta: §0.6 (linhas 424-429) declara que a varredura não achou, **em texto corrente**,
outra afirmação sobre P2 sem a condição do corte, e §5.3 — a seção para onde §8 manda o leitor
**antes** (linha 1133, *"leia §5.3 antes deste parágrafo"*) — ainda afirma sem condição que a
fração de P2 **não é pequena**. É a anatomia que `OP-708` mede, pela terceira volta seguida.

## Achados

### 1 — `maior` — três frases de texto corrente classificam P2 sem a condição do corte, e §0.6 declara que não sobrou nenhuma

**O que a entrega escreve.**

- **Linha 712** (§5.3, texto corrente, sem errata ao lado): *"**3,87 % não é pequeno**, e a redução
  de `L` que produz esse número é decisão minha, pós-medição"*.
- **Linhas 791-792** (§5.3, fecho da decomposição, na primeira pessoa do presente): *"a frase que
  sustento é: **sobre o `L` reduzido, o rótulo estrutural achado NÃO é estrutura pelo agregado que
  a condição 4 manda comparar**"*. *"Não é estrutura"* é a sentença que o passo 4 do bundle
  (`bundle/instrucoes.md` linha 152) manda escrever quando a fração **não** é pequena: é a mesma
  classificação de P2, com a palavra do bundle.
- **Linhas 1140-1142** (§8): *"a fração é `8,421e-6`, **pequena**, e a condição 4 do bundle não
  dispara; **sob essa leitura, e só sob ela**, as três condições de §1 seriam satisfeitas por
  `E-ordensStab`"*. Seis linhas abaixo, no mesmo parágrafo (1146-1148), a entrega escreve que sob
  corte acima de `0,0415` a condição 2 *"seria"* satisfeita também sob a estratificação — isto é,
  que **não** é "só sob ela".
- **Linhas 424-429** (§0.6), a afirmação de completude: *"A segunda não achou, em texto corrente,
  outra afirmação de que P2 reprova sem a condição do corte"*, com a expressão regular
  `reprova|n[ãa]o satisfeita|lados opostos|respostas opostas|discordam|nenhuma das tr[êe]s parti`.

**O que medi.** As três frases dependem do corte que a própria entrega declara não fixado (linhas
1081-1085, `OP-686`): sob o `0,05` que a linha 1083 oferece, `3,867e-2` **é** pequeno, o passo 4
**não** manda escrever "não é estrutura", e as três condições de §1 são satisfeitas por
`E-ordensStab` sob P1 **e** sob P2, como as linhas 1113-1119 dizem. A expressão regular de §0.6 não
alcança nenhuma das três: `grep -n -iE "reprova|n[ãa]o satisfeita|lados opostos|respostas opostas|discordam|nenhuma das tr[êe]s parti"`
não devolve as linhas 712, 792 nem 1141. A varredura foi ancorada no vocabulário da devolução
(*reprova*, *não satisfeita*), e as três frases dizem a mesma coisa com as palavras *pequeno*,
*estrutura* e *só*.

**Por que `maior`, e não `menor`.** Porque o conserto do defeito 4 existe para que o documento
pare de afirmar como fato uma classificação que depende de parâmetro não fixado, e §5.3 é onde o
número de P2 é apresentado primeiro e para onde §8 remete o leitor. Um leitor que siga a ordem que
a própria entrega recomenda encontra `"3,87 % não é pequeno"` sem condição antes de encontrar a
condição. E a afirmação de completude de §0.6 é falsa como escrita, na volta que existe para
consertar exatamente essa família. É defeito de escopo, não de número.

**O que isto invalida.** **Não invalida o veredito** `inconclusivo`. Invalida o escopo das três
frases e a afirmação de completude de §0.6.

**Menor conserto.** Nenhuma medição nova, e não escrevo a redação. O mínimo é pôr a condição do
corte nas linhas 712, 791-792 e 1141 (onde for registro datado, errata ao lado, como a entrega já
faz), e corrigir a afirmação de §0.6. Para a próxima varredura: procurar pela **propriedade** —
toda classificação de `3,867e-2` ou `0,0415` como pequena ou não pequena, e toda consequência
dela (*"é estrutura"*, *"não é estrutura"*, *"só sob"*, *"dispara"*) —, não pelo vocabulário de
quem devolveu.

### 2 — `menor` — §8 elimina `E-rep` e `E-perfilLocalCanon` pela condição 2 lida **por rótulo**, e avalia `E-ordensStab` só pelas leituras **sobre `L`**; a leitura por rótulo de `E-ordensStab` falta na tabela e na disjunção

**O que a entrega escreve.** Linhas **1019-1020**: *"A terceira elimina os 30 do estrato 1. A
**segunda** também elimina `E-rep` e `E-perfilLocalCanon`."* Linhas **1028-1029**: *"Quem os barra é
a **segunda** condição, a fração nula: eles separam **todos** os 118.755 alvos, taxa exata
`1,000`"*. Em seguida (1032-1035): *"Resta `E-ordensStab`, e o pré-registro não decide sozinho se a
segunda condição o barra"*, e a tabela de §8 (1063-1069) avalia a condição 2 por **três** partições,
todas agregadas sobre `L` ou sobre um estrato.

**O que medi.** A condição 2 de §1 (linhas 449-450) é *"fração de alvos nulos com contagem
`≥ n_real` pequena"*: `contagem` e `n_real` são contagens de rótulos, logo a fração é propriedade
de `L` (ou do estrato), a mesma para todo rótulo dele. Sob essa leitura ela **não** separa
`E-rep` de `E-ordensStab`:

- sob **P1** (`L` literal, `8,421e-6`), a condição 2 é satisfeita para `L` inteiro, e `E-rep` e
  `E-perfilLocalCanon` — que separam o alvo verdadeiro (medi: estão entre os 33, e são 2 dos 3 do
  estrato 2) e não são função de `T_O` — satisfazem as três condições tanto quanto
  `E-ordensStab`;
- sob **P2** com o corte da coluna, a condição 2 reprova o estrato inteiro, `E-ordensStab`
  incluído, e *"resta `E-ordensStab`"* não segue.

O que elimina os dois injetivos na linha 1028 é a **taxa exata por rótulo** (`1,000`), outra
estatística. Aplicada a `E-ordensStab`, ela dá `1,095e-4` (tabela de §5.3, linha 686; saída linha
268), valor que a própria entrega já usa como o da condição 2 na linha 852. Sob **todo** corte do
intervalo que a coluna de §8 usa (entre `3,200e-4` e `3,867e-2`, linhas 1081-1083), `1,095e-4` é
"pequena", e a leitura não é degenerada: **13** alvos, não 1. Esse conjunto de 13 é uma quarta
partição, encaixada entre as publicadas (`1 ⊂ 13 ⊂ 38`, medi), e não aparece na tabela nem na
disjunção de 1101-1109, que afirma cobrir "as três partições".

**O que isto invalida.** **Nada do veredito**: a taxa por rótulo não é a estatística do passo 4
do bundle (linha 152, agregada), e sob P1, onde os injetivos sobrevivem, a perna 1 (barra
degenerada) já recusa `passou`. O que cai é a cadeia *"a segunda elimina os injetivos, resta
`E-ordensStab`"*: ela troca de leitura da condição 2 entre uma frase e a seguinte. A redação veio
de `RC-T-077-r2` achado 2, que a sugeriu; registro a origem porque o defeito não é do executor
sozinho.

**Menor conserto.** Dizer por qual leitura os dois injetivos saem — a taxa por rótulo, que não é a
pré-registrada, ou a vacuidade medida em §4, que não é condição de §1 —, e, se a taxa por rótulo
for mantida como razão, pôr a de `E-ordensStab` (`1,095e-4`, 13 alvos) na tabela de §8 com a
proveniência dela.

### 3 — `menor` — §5.3 ainda apresenta os 4.592 alvos como produto só da redução pós-medição, e §8 declara essa frase corrigida

**O que a entrega escreve.** Linhas **712-713**: *"a redução de `L` que produz esse número é
decisão minha, pós-medição — **não exigência do texto pré-registrado**"*. Linhas **732-739**: *"os
3,87 % vêm de um `L` reduzido depois da medição [...] Mas é escolha do executor, feita depois de
ver o resultado"*. Nenhuma errata ao lado.

**O que §8 escreve sobre a mesma frase.** Linhas **1071-1074**: *"não é preciso reduzir `L` para
chegar a esse número — a estratificação de §1.1 já chega, e ela é pré-registrada"*. Linhas
**1136-1140**: *"essa é uma origem do número, não a única [...] Dizer que os 3,87 % são de origem
pós-medição, e só disso, é o que a tabela de §8 acima corrige."*

**O que medi.** Só leitura: a correção de 2026-09-09 (devolução `000033`, defeito 2) entrou em §8
e no resumo e não chegou ao parágrafo de §5.3 que ela corrige, embora §8 remeta a ele
(linha 1133). O conjunto é o mesmo nos dois caminhos — a entrega o mediu (`idênticos = true`,
linhas 1049-1051) e eu não refiz esse ponto além de conferir `|P2| = 4.592` pela união dos 41.

**O que isto invalida.** Nada do veredito e nenhum número. Deixa §5.3 afirmando sobre a
proveniência de P2 o contrário de §8, e a proveniência de P2 é o que decide a disjunção.

**Menor conserto.** Errata datada ao lado das linhas 712-713 e 732-739, remetendo à tabela de §8.

## Explicação rival

**A mais barata para o único separador estrutural sobrevivente não foi excluída, e reforça o
veredito.** Refiz as fibras: `E-ordensStab` é `E-tamanho` com a única fibra dupla `{28, 566}`
partida, e é injetivo exatamente nas seis órbitas com `|O| ≤ 8`, das quais cinco são a família B.
Qualquer rótulo com essas duas propriedades separaria B, e a raridade `13/118.755` mede o eixo de
tamanho mais um bit. É o que `RC-T-077-r7` achado 2 registra, e as linhas 925 e 1190 ainda chamam
isso de *"coincidência de cardinalidade"*. Não é achado meu, porque é dele e segue aberto.

**A rival contra o meu achado 1: "as frases de §5.3 já estão implicitamente sob o corte da coluna,
porque §8 declara o corte".** Não se sustenta pelo critério que a própria entrega fixou: §0.6 e as
linhas 1121-1122 dizem que a volta tira do texto corrente **toda** afirmação sem a condição, e a
linha 1141 contradiz a 1147 dentro do mesmo parágrafo. Implícito não é o padrão que a volta adotou.

**A rival contra o meu achado 2: "os injetivos saem pela condição 2 sob P2 com o corte da
coluna".** Sob essa leitura saem **junto** com `E-ordensStab`, porque a fração é do estrato, e a
frase seguinte (*"resta `E-ordensStab`"*) cai. E a própria linha 1028 dá como razão a taxa exata
`1,000`, que é por rótulo.

## O que não caiu

- **a medição reproduz e os pinos batem**: exit 0, `diff` vazio, 0 `FALHA`; `sha256` de
  `analise.js`, da saída, de `propostas.md` e do próprio `resultado.md` iguais aos publicados;
- **os quatro consertos da devolução `000051` entraram onde ela os nomeou, e conferi os quatro**:
  37/35 contra a linha 233; os 31 constantes de A4 divididos em 28 + 2 + 1; as 31 chaves e os 12
  rótulos fora delas em §2; a condição do corte no resumo, em §8 e na perna 1;
- **o veredito `inconclusivo` se sustenta.** Pela minha leitura, a razão que vale sob **qualquer**
  corte é a que `RC-T-077-r7` achado 1 aponta: o critério de sucesso pré-registrado usa "pequena"
  sem valor (bundle linha 152, §1 linhas 448-450), e a única leitura pré-registrada não degenerada,
  P2, muda de classificação dentro do intervalo `3,867e-2` a `0,0415` — censo e sorteio da mesma
  partição discordam ali. Critério cujo resultado depende de parâmetro não fixado dá
  `inconclusivo`. Nenhum dos meus achados move isso;
- **o gate de tautologia não se aplica** (nenhuma fórmula fechada sobe a R2+), e o tratamento do
  estrato 1 como circular, com a recusa de ler o `1,095e-4` dele como evidência por causa de
  `R-13` (§7), é o que o gate existe para forçar;
- **pergunta 9**: nenhuma afirmação de ausência sobre corpo não lido. §3.1 declara `L` incompleto
  e nomeia as lacunas, §9 recusa ler ausência de precedente como originalidade, §7 cita `R-13`
  pela linha 233 conferida;
- **pergunta 10**: as 12 exclusões de `bundle/prova-contexto.md` não medem o mesmo objeto por outro
  caminho — `propriedade.md`, normas, histogramas de sinal fora do escopo, o bundle da mãe, o
  código de T-075 que é a mesma implementação (§8 item 1 já o declara), e a própria outbox. A única
  fonte que mediria a lacuna (b) seria um resultado de `T-078`, que segue `contexto_pronto` sem
  outbox;
- **rigor R2** é o teto certo: uma configuração, uma escala, dado congelado;
- **nada foi promovido**, nenhuma escrita fora da `outbox/`, e as 7 propostas estão decididas.

**O que segue vivo dos pareceres anteriores, conferido por mim contra esta cópia.**

- `RC-T-077-r7` (**aberta**, `maior`): achado 1, partes (b) e (c), **de pé**. As linhas 1107-1109
  ainda escrevem que as pernas 2 e 3 *"são elas que fecham as partições em que a perna 1 não
  alcança"*, e a 1201 fecha §8 com *"`inconclusivo` fica, apoiado nelas"*; as linhas 1119-1121, na
  mesma seção, declaram que se isso fecha P2 *"é mérito [...] não o julgo aqui"*. Sob o corte da
  coluna, a própria disjunção (1101-1106) diz o que fecha P2 e P3, e não são as pernas 2 e 3; sob
  corte acima de `0,0415`, a entrega se recusa a afirmar que fecham. Conferi a premissa do
  argumento de `r7`: o critério de sucesso é avaliado *"ao varrer o conjunto `L` fixado antes de
  olhar"* (linha 447), logo a incompletude de `L` não barra `passou` pela letra. Achado 2
  (*"coincidência"*, linhas 925 e 1190) também de pé. Achado 3 caiu;
- `RC-T-077-r3` (**aberta**, `maior`): achado 3 **de pé** em §5.3 — a linha 753 apresenta o recorte
  de censo `≤ 13` sem marca de pós-medição e a linha 795 ainda escreve *"e é este o número
  comparável"*, embora §8 (linha 1069) e o resumo (229-230) já o marquem pós-medição. Achados 1 e 2
  caíram;
- `RC-T-077-r2` e `RC-T-077-r5`: todos os achados caíram nesta cópia, e **resolvi os dois** nesta
  rodada, com o motivo de cada um no próprio parecer. O resíduo de `r5` achado 3 fora das
  coordenadas que ele nomeou é o meu achado 1, não reabertura dele.

## Oportunidades

- **Não abro oportunidade nova.** O lado do instrumento do achado 1 é `OP-686` (corte não
  definido) e `OP-708` (varredura de conserto ancorada no que a devolução nomeou). Registro aqui,
  para quem julgar `OP-708`, a medição desta volta: a varredura publicou a própria expressão
  regular e, ainda assim, deixou três frases da família, porque a expressão enumerava palavras e a
  família é uma **propriedade** (classificar `3,867e-2` sem o corte). Publicar o comando não basta
  quando o comando procura vocabulário;
- o achado 2 é da mesma classe que `OP-653` (a condição 4 agrega sobre `L` e não distingue
  especificidade), vista do outro lado: a entrega usa a leitura agregada para P1/P2 e a leitura
  por rótulo para eliminar os injetivos. Não é conserto desta entrega além do que o achado pede.

## Anexo — como reproduzir este parecer

De `research/tarefas/T-077/`:

- **reprodução e pinos:** `node outbox/codigo/analise.js > /tmp/s.txt`,
  `diff outbox/tabelas/saida_analise.txt /tmp/s.txt` (vazio), `grep -c FALHA /tmp/s.txt` (0), e
  `sha256sum outbox/codigo/analise.js outbox/tabelas/saida_analise.txt outbox/propostas.md outbox/resultado.md`;
- **achado 1:** `grep -n -iE "pequen|n[ãa]o [ée] estrutura|s[óo] sob ela" outbox/resultado.md`
  (712, 792, 1141 entre as ocorrências) e, para mostrar que a varredura de §0.6 não as alcança,
  `grep -n -iE "reprova|n[ãa]o satisfeita|lados opostos|respostas opostas|discordam|nenhuma das tr[êe]s parti" outbox/resultado.md`;
- **achado 2:** com `A = require("./outbox/codigo/analise.js")`, os rótulos com
  `A.alvosPorRotulo.get(id)` contendo `"28,221,226,550,563"` (33; no estrato 2, `E-rep`,
  `E-ordensStab`, `E-perfilLocalCanon`), o censo de `E-ordensStab` (13) e a inclusão dele na união
  dos 21 rótulos estruturais não vazios de censo `≤ 13` (38);
- **fibras (rival):** agrupe as 29 por `JSON.stringify(l.fn(id))` para `E-ordensStab` e
  `E-tamanho`, parta a fibra `{28, 566}` de `E-tamanho` e compare (idênticas); singletons de
  `E-ordensStab` contra `E-tamanho ≤ 8` (as mesmas seis).
