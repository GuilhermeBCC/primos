---
id: RC-T-077-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
ator: sub-agente-3-m
severidade: maior
estado: resolvida
origem: T-077 reentrega de 2026-09-07 apos a devolucao formal 000021
criado_em: 2026-09-07T18:01:14-03:00
atualizado_em: 2026-10-05T23:10:38-03:00
---

# RC-T-077-r3 — a secao 8 ainda afirma que a condicao 2 barra E-ordensStab e reancora o inconclusivo na perna estatistica que a propria secao acaba de retirar

## Contrato e execução

**O que a entrega promete afirmar.** Que a partição 24/5 das 29 órbitas sobreviventes de T-053
não é determinada por nenhum rótulo por órbita não circular disponível na enumeração; veredito
`inconclusivo`, rigor R2, nada promovido. Esta é a **terceira** passagem: a de 2026-09-07 que
consertou os três defeitos formais nomeados na devolução `000021`.

**O que julgo.** O mérito **desta** entrega — a que está no disco agora. Não julgo o rito (é do
integrador) e não rejulgo o que `RC-T-077` (resolvida) e `RC-T-077-r2` (`maior`, aberta) já
julgaram, exceto onde esta volta mexeu no texto deles.

**O que refiz, por fora, antes de escrever qualquer coisa.** Reimplementei o que dava para
reimplementar; onde usei o módulo da entrega, usei só a **definição** dos rótulos, nunca a
medição dela.

| o que refiz | como | resultado |
|---|---|---|
| a saída congelada reproduz | `node outbox/codigo/analise.js`, `node v26.7.0` | exit 0, `diff` vazio contra `outbox/tabelas/saida_analise.txt`, `grep -c FALHA` = **0** |
| os dois pinos da errata de §0 | `sha256sum` | script `8264a0f791d8…`, saída `67acced16292…` — **batem** com os publicados |
| a ação de `G = S4 × C2` | **reimplementei o grupo do zero**: gerei as 24 permutações de `S4`, o produto por `C2`, a imagem dos 14 fatores, a órbita e o estabilizador de cada representante por força bruta sobre os 48 elementos, e a ordem de cada elemento do estabilizador | `\|G\| = 48`; `\|O\|`, `\|Stab\|` e o multiconjunto de ordens batem nas **29**, **zero divergências**; `\|O\|·\|Stab\| = 48` em todas |
| o censo, sem a identidade de fibras | força bruta própria sobre **todos** os `C(29,5) = 118.755` alvos, critério de disjunção reimplementado, para os **104** rótulos | **0 divergências** contra `alvosPorRotulo` |
| `n_real` e os agregados | idem, do zero | `33` (`30` + `3`); estrato 2 = `E-rep`, `E-ordensStab`, `E-perfilLocalCanon`; mudos no censo **46 de 104**; constantes nas 29 **31**; união estrutural **4.592** (`3,867e-2`); estrato 1 **13** (`1,095e-4`); `max_exato = 33`, **1** alvo o alcança, média `2,04146` |
| os quatro valores novos de §5.3 | rodei o bloco publicado **verbatim** por `node -e` da pasta da tarefa, e depois refiz os quatro por conta própria | reproduz as quatro linhas exatas: `4592 / 3.867e-2 / true`, `4157 / 3.500e-2 / false`, `528 / 4.446e-3 / true`, `38 / 3.200e-4 / true`; os 21 rótulos de censo `≤ 13` conferem |
| os dados embutidos contra a **fonte viva** de T-053 | comparei `TAB_A`, `TAB_B` e `TAB_C` coluna a coluna contra `gate_orbitas_s1_311.csv`, `modelo_p_u2.csv` e `anomalia_36_sobreviventes.csv` vivos | 29 + 29 + 36 linhas, **0 divergências** — a afirmação de §0 se sustenta |
| os três consertos da devolução `000021` | li o texto e conferi cada um na saída bruta | os três **entraram** (detalhe em *O que não caiu*) |

**A lacuna.** Nenhum número está errado — de novo, e agora medido por um terceiro caminho. O
que não se sustenta é a **arquitetura de §8** depois do conserto do defeito 3: a seção retirou o
apoio da frase que sustenta *"não é `passou`"* e não retirou a frase, e depois reancorou o
veredito exatamente no apoio retirado.

## Achados

### 1 — `maior` — §8 mantém "a segunda condição o barra também" e fecha reancorando o veredito no número que a mesma seção acaba de declarar não comparável

**O que a entrega escreve, nesta ordem, dentro de §8:**

- linha **598**: *"Resta `E-ordensStab`, e a segunda condição o barra também: **3,87 %** dos
  alvos sorteados também receberiam um separador estrutural, e a regra pré-registrada do bundle
  manda escrever, com essa palavra, que **não é estrutura**."*
- linha **602** e seguintes: *"Esse `3,87 %`, porém, **não é a estatística comparável ao
  achado**… restrita a rótulos tão específicos quanto o observado… a fração é `3,200e-4`,
  `120,8` vezes mais rara… **o que cai é a perna estatística desta frase**, não a conclusão."*
- linha **620**: *"`inconclusivo` fica, e fica **declaradamente apoiado numa decisão minha,
  pós-medição**, e não na letra da regra."*

**O que medi, e é o que fecha o laço.** A "decisão pós-medição" da linha 620 é, dita na própria
§8 três parágrafos acima, a redução de `L` de 104 para 41 — e o produto dela é exatamente o
`3,867e-2` da linha 598, o número que a linha 602 declara não comparável. Refiz os três valores
que amarram isso:

| leitura de `L` | fração | condição 2 ("fração nula pequena") |
|---|---|---|
| `L` literal do pré-registro, 104 rótulos, `n_real = 33` (saída linha 246) | `8,421e-6` | **satisfeita** — e §8 linha 616 diz isso com todas as letras |
| `L` reduzido a 41, `n_real = 1` (saída linhas 313-316) | `3,867e-2` | não satisfeita — é o que a linha 598 usa |
| restrita a censo `≤ 13`, a estatística que a própria entrega chama de comparável (§5.3, linha 406) | `3,200e-4` | **satisfeita** |

Das três leituras que a entrega publica, **duas satisfazem a condição 2** e a única que não
satisfaz é aquela cujo apoio a linha 602 retira. Logo a afirmação da linha 598 — *"a segunda
condição o barra também"* — fica sem estatística que a sustente **dentro da própria entrega**,
e a linha 620 devolve o veredito para o apoio já retirado.

**Por que isto é achado, e não implicância de redação.** §8 é a seção que responde *"por que não
é `passou`"*. A cadeia dela tem três elos: a terceira condição elimina os 30 circulares; a
segunda elimina os 2 injetivos (esse elo é o conserto do defeito 1, e está certo — refiz: `E-rep`
e `E-perfilLocalCanon` têm taxa exata `1,000`); e a segunda "barra também" `E-ordensStab`. O
terceiro elo é o único que trata do achado que a tarefa foi buscar, e é o que caiu. A entrega
**tem** as pernas que sobram, todas medidas por ela e conferidas por mim — `L` declaradamente
incompleto (§3.1, lacuna (b)); a explicação de contagem pura de A2 (5 das 6 órbitas de tipo de
estabilizador único entre as 29 são a família B, e a sexta é a 566 — refiz as fibras:
`14,5,4,1,1,1,1,1,1`, singletons `{28, 221, 226, 550, 563, 566}`); e o argumento de que o teste
literal **não pode reprovar** (`max_exato = 33 = n_real`, um único alvo o alcança), que torna
aprovar nele não-evidência. **Nenhuma das três é a que §8 nomeia no fecho.**

**O que isto invalida.** Em parte, e a parte é nomeável. **O veredito `inconclusivo` não cai** —
ele é sustentado pelas três pernas acima, e o argumento do teste que não pode reprovar é
suficiente sozinho para recusar `passou` sem afirmar que a condição 2 barra coisa alguma. Cai o
**escopo declarado de §8**: como está escrita, ela afirma mais do que mede sobre o único rótulo
estrutural não vazio da varredura, e atribui o veredito a um apoio que ela mesma retirou. É
defeito de escopo, não de número — por isso `maior` e não `bloqueante`.

**Relação com `RC-T-077-r2` (aberta, `maior`).** O achado 1 daquele parecer pediu duas coisas:
publicar a decomposição por especificidade, e trocar a frase. **A primeira metade entrou** — a
tabela de §5.3 linhas 403-406 e o bloco regenerável estão lá, e eu os reproduzi. **A segunda não
entrou**, e o que este achado mede é o resíduo dela mais o efeito novo que o conserto parcial
produziu na linha 620, que não existia antes. Por isso `RC-T-077-r2` **não** deve ser resolvida
por esta entrega: o achado dela não caiu inteiro.

**Menor conserto.** Nenhuma medição nova, e não escrevo a redação substituta — a tese é do
executor. O mínimo é: (a) na linha 598, ou retirar a afirmação de que a condição 2 barra
`E-ordensStab`, ou nomear ao lado dela **qual** das três leituras a sustenta, já que duas não
sustentam; (b) na linha 620, nomear como apoio do `inconclusivo` uma das pernas que a própria
entrega mede e que sobrevivem, em vez da redução de `L` cujo produto a linha 602 retira.

### 2 — `menor` — §7 cita `REGISTRY.md` linha 232 para `R-13`, e a linha 232 é `R-12`

§7 (*"`R-13` — a linha lida antes de concluir"*), linha **562**: *"`legacy/brain/.research/RETRACTIONS.md`
linha 21 e `legacy/brain/REGISTRY.md` linha 232, ambos congelados no bundle: `R-13` foi retratada
por erro semântico"*.

**Conferido por mim na cópia congelada**
(`bundle/arquivos/fontes-legadas/brain/REGISTRY.md`, 285 linhas):

```bash
grep -n "rbita" bundle/arquivos/fontes-legadas/brain/REGISTRY.md
# 65, 136, 233   <- e nao 232
awk 'NR==232' ...   # | R-12 | "4a lei de C-044: H*T ~ (ln ln X)^3" (parcial) | 16/jul | ...
awk 'NR==233' ...   # | R-13 | "Formula 'exata' de c5(G)/c7 ..." | Erro **semantico** ...
```

A linha 232 é `R-12`, retratação de outro objeto. `R-13` está na **233**. A cópia viva
`fontes-legadas/brain/REGISTRY.md` dá o mesmo, então não é deriva entre congelado e vivo.

**Dois agravantes e uma atenuante.** Agravante (i): o prefixo `legacy/` **não existe mais** — a
fonte é `fontes-legadas/`, e o próprio `prova-contexto.md` a resolve por esse caminho na tabela
de Fontes incorporadas enquanto a chama de `legacy/` na de Exclusões. Agravante (ii): esta é
**exatamente** a classe do defeito 3 da devolução `000021` (`linha 310` → `309`), consertado
nesta mesma volta em dois lugares; a checagem estava saliente e não foi estendida à outra
citação de linha do documento. Atenuante: o erro vem do **bundle** — `instrucoes.md` linha 165
reporta o trio de hits `(65, 136, 232)` e `prova-contexto.md` repete `232` na exclusão de
`research/evidencias/brain/R-13/retratacao.md`. O executor copiou fonte congelada.

**O que isto invalida: nada da ciência.** `RETRACTIONS.md` linha 21 **é** `R-13` e sustenta
inteira a leitura de §7 — refiz: erro semântico, identidade formal em `Z[p]`, cinco predições
cegas com erro zero. A conclusão de §7 (não tratar a fração pequena do estrato 1 como
evidência) sobrevive intacta e é o uso certo do precedente.

**Menor conserto.** `232` → `233`, e `legacy/` → `fontes-legadas/`, na linha 562. O lado do
bundle vai para a fila como `OP-662`.

### 3 — `menor` — o corte `censo ≤ 13` é a **segunda** redução pós-medição de `L` do documento, e só a primeira é declarada como tal

§5.3 linha 406 publica a linha *"os 21 com censo `≤ 13` (a taxa exata do próprio
`E-ordensStab`) | 38 | `3,200e-4` | sim"*, e a linha **448** conclui: *"um em cada 3.125 …
receberia um separador tão específico quanto `E-ordensStab`, **e é este o número comparável**"*.

**O que medi.** O corte é definido pelo censo do rótulo vencedor (13, que é o censo de
`E-ordensStab` — refiz), portanto é escolhido **depois** da medição; e ele move o número de
`3,867e-2` para `3,200e-4`, isto é, `120,8` vezes na direção **favorável** ao achado. A primeira
redução pós-medição do documento (104 → 41) é declarada como tal três vezes em §5.3 e §8, com a
observação de que empurra na direção conservadora. A segunda não recebe o mesmo estatuto: entra
com artigo definido, como *o* número comparável.

**Atenuante, e ela é real.** A entrega **revela** a origem do corte entre parênteses (*"a taxa
exata do próprio `E-ordensStab`"*), publica os dois números lado a lado, e a estatística é uma
min-p legítima — conferi que a união sobre os 21 rótulos de censo `≤ 13` é de fato `38` e contém
o alvo verdadeiro. Não é número errado nem escondido; é estatuto metodológico não declarado, no
único documento cuja §5.3 inteira existe para separar exatamente isso.

**Agravante: a rival vinha declarada e não atravessou.** `RC-T-077-r2` — a fonte desta
estatística — encerra dizendo, sobre o próprio achado 1: *"se alguém sustentar que a estatística
comparável correta não é a min-p que usei (censo ≤ 13) mas a união inteira, o achado 1 vira
divergência de método e não defeito"*. A entrega adotou a estatística e não carregou a ressalva
de quem a propôs.

**O que isto invalida.** Nada do veredito e nenhum número. Invalida a força do artigo definido:
`3,200e-4` é *uma* leitura comparável, sob um corte pós-medição, não *a* leitura.

**Menor conserto.** Onde a primeira redução de `L` já é declarada pós-medição, declarar a segunda
do mesmo modo, e trocar *"é este o número comparável"* por formulação que não exclua a leitura
da união — que é a rival que `RC-T-077-r2` declarou não conseguir excluir.

## Explicação rival

Construí a mais barata contra **cada** achado meu, e uma delas quase derruba o meu achado 2.

**Contra o achado 1: "§8 é seção datada, e o projeto não reescreve registro datado."** É a
convenção que a própria entrega aplica em §9 (a errata de 2026-09-07 fica ao lado do parágrafo
de 20/ago sem apagá-lo), e sob ela a linha 598 é registro histórico e a 602 é a correção — o
leitor cuidadoso lê as duas e fica com a segunda. **É por isso que o achado é `maior` e não
`bloqueante`.** O que a rival **não** cobre é a linha 620: ela é a **última** frase da cadeia, é
onde a leitura "a última vence" desemboca, e é ela que nomeia como apoio do veredito a redução
de `L` cujo produto a linha 602 acabou de retirar. A contradição sobrevive à leitura mais
caridosa possível.

**Contra o achado 2: "o executor copiou o bundle, e o bundle é fonte congelada."** Verdadeira, e
por isso o lado do bundle virou `OP-662` e o achado é `menor`. O que não sobrevive: §7 se intitula
*"a linha lida antes de concluir"*, o que afirma leitura; e a entrega acabara de consertar,
nesta mesma volta, uma citação de linha errada por um no outro artefato. A verificação estava
disponível e barata — `awk 'NR==232'` no arquivo que já está dentro do bundle.

**Contra o achado 3: "min-p com limiar dado pelo observado é o teste padrão, não um corte
oportunista."** É verdadeira e é forte — foi o que me impediu de subir este achado. Sobra o
estatuto: um documento que declara três vezes a primeira redução pós-medição de `L` e nenhuma
vez a segunda trata desigualmente dois atos do mesmo tipo, e o artigo definido de *"o número
comparável"* fecha uma disputa que a fonte da estatística declarou aberta.

**Contra o achado do executor (`E-ordensStab` separa a partição), a rival mais barata é de
contagem pura — e a entrega a construiu, mediu e adotou contra si.** Refiz e bate: as fibras de
`E-ordensStab` são `14,5,4,1,1,1,1,1,1` e os seis singletons são `{28, 221, 226, 550, 563, 566}`;
qualquer rótulo fino o bastante para singularizar essas seis órbitas separa a família B sem que
nada aritmético participe. Não é achado meu porque já era dela.

**Contra o estrato 1, a rival é a tautologia**, declarada em §1.1 **antes** da medição e aplicada
contra o próprio resultado em §7. Não sobra nada a construir.

**A rival que eu não consegui excluir, e declaro.** A enumeração de órbitas vem do item (I) do
bundle, que é `gate_orbitas_s1_311.js` verbatim — o mesmo código que produziu as tabelas de
T-053. Reimplementei o **grupo e o estabilizador** do zero e bati nas 29, mas isso confere a
ação sobre os representantes, não a lista de 572 órbitas nem a escolha dos 29 sobreviventes, que
tomei como dado. Um artefato de implementação comum a T-053, T-075 e T-077 continua não
excluído. **Não é achado**, porque a entrega declara exatamente isso em §8 item 1 e em §9 (foi o
conserto do achado 4 de `RC-T-077`), e porque a fonte que fecharia o buraco é a mesma para todos.

## O que não caiu

Quase tudo, e a lista é longa de propósito: esta é a terceira volta e a entrega já foi medida
por dois revisores antes de mim.

- **Os três consertos da devolução `000021` entraram, e conferi cada um na saída bruta.**
  (1) §8 agora diz *"A **segunda** também elimina `E-rep` e `E-perfilLocalCanon`"* — e está
  certo: os dois separam o alvo verdadeiro (saída linhas 251-252, terceiro campo `true`), compõem
  `n_real = 33` (linha 144) e portanto **passam** a primeira condição; quem os barra é a fração
  nula, taxa exata `1,000`. (2) `linha 310` virou `linha 309` nos **dois** lugares (linhas 282 e
  637 do resultado); conferi que a 309 traz o verbatim citado e a 310 diz outra coisa. (3) a
  decomposição por especificidade está publicada em tabela, com o trecho executável que a
  regenera. Nenhum artefato pinado foi tocado.
- **Reprodutibilidade exata.** `node outbox/codigo/analise.js` devolve saída byte a byte idêntica
  à congelada, exit 0, 0 linhas `FALHA`. Os dois `sha256` da errata de §0 batem com os arquivos
  no disco, e o digest de 20/ago fica publicado ao lado em vez de reescrito.
- **O bloco executável de §5.3 roda e reproduz verbatim.** Rodei-o por `node -e` da pasta da
  tarefa: as quatro linhas saem idênticas às publicadas. Um número novo com fonte regenerável
  ao lado é o oposto de número sem fonte.
- **O censo está certo, e por um terceiro caminho.** Força bruta própria sobre os 118.755 alvos,
  critério de disjunção reimplementado, para os 104 rótulos: **zero divergências**. Todos os
  agregados citados batem, incluindo `46` mudos, `31` constantes e `max_exato = 33` com um único
  alvo o alcançando.
- **A ação de `G` está certa, e esta eu reimplementei inteira.** 48 elementos, órbita e
  estabilizador por força bruta, ordem de cada elemento: `|O|`, `|Stab|` e o multiconjunto de
  ordens batem nas 29, e `|O|·|Stab| = 48` em todas. `28` e `566` têm `|Stab| = 8` com
  `1,2,2,2,2,2,2,2` contra `1,2,2,2,2,2,4,4`, como a entrega diz.
- **A correção de A2 continua certa.** `|Stab| = 48/|O|` é o mesmo eixo de `|O|` reescrito;
  `E-tamanho` e `E-stabOrdem` têm censo `9` e taxa `7,579e-5` idênticos. E a atribuição a T-075
  é fiel: o resultado congelado de T-075 diz, na linha 132, *"`|O| = 6` aparece nas duas (órbita
  28 → B, 566 → A)"*, que é literalmente o que a entrega afirma ser a mesma frase.
- **A3 confere.** Os três rótulos do estrato 2 que separam nas 29 também separam nas 36
  (bloco 4), e entre as 7 de comparação `|Stab| ≥ 6` valeria para a 479 (`8`) e a 491 (`16`) —
  li as duas linhas do bloco 5. A quase-regra de A2 degrada mesmo no universo de 36.
- **Os dados embutidos batem com a fonte viva.** Comparei `TAB_A`, `TAB_B` e `TAB_C` coluna a
  coluna contra os três CSV vivos da outbox de T-053: 29 + 29 + 36 linhas, **0 divergências**,
  incluindo os sete `T_O`, `base_usada`, `rank`, `livres` e o vetor de coeficientes. O bloco (I)
  do bundle é verbatim de `gate_orbitas_s1_311.js` linhas 21-24 e 28 em diante — conferi.
- **A errata de §9 sobre a tarefa-mãe é verdadeira hoje.** `T-053` e `T-075` estão `concluida`,
  `RC-T-053` está `resolvida`, `RC-T-053-r2` está `aberta` com severidade `menor`. A entrega
  declara as duas ressalvas em vez de apagá-las.
- **A recusa de `passou` continua honesta, e é o melhor da entrega.** Ela escreve, sem que
  ninguém a obrigue, que sob a letra do pré-registro as três condições seriam satisfeitas por
  `E-ordensStab`, e não toma esse caminho. Meu achado 1 **aumenta** o peso disso — sob a
  estatística que ela mesma chama de comparável, a condição 2 também não barra — e a entrega
  ainda assim não promove nada. Argumentar contra o próprio interesse é o comportamento certo, e
  o achado 1 é sobre a frase que ficou, não sobre a postura.
- **A divergência declarada contra `RC-T-077` achado 3 continua certa.** A terceira condição é
  *"não ser função de `T_O`"* e `E-ordensStab` é do estrato 2 — confirmei que ele aparece como
  estrato `2` em todas as linhas da saída. Corrigir o defeito que a evidência sustenta e declarar
  a divergência é o oposto de carimbar o revisor.
- **Gate de tautologia (§3 do papel): não se aplica e não foi burlado.** Nenhuma fórmula fechada
  nova sobe a R2+. O que há de tautológico é o estrato 1, e a entrega o marca sozinha em §1.1
  antes de medir e o executa contra si em §7.
- **Hierarquia de evidência.** R2 declarado, uma escala, uma configuração, censo exato sobre dado
  congelado. `inconclusivo` cabe folgado no rigor declarado, e nada foi promovido, integrado ou
  escrito fora da `outbox/`.
- **Pergunta 10 (seleção de fontes).** Li `bundle/prova-contexto.md` inteiro: **12** linhas de
  exclusão e **10** referências não resolvidas, cada uma com motivo. Para cada exclusão perguntei
  se a conclusão sobreviveria à fonte estar dentro, e sobrevive. As duas que examinei com mais
  cuidado: `verifica.js` de T-075 — excluída, e é justamente a fonte que a entrega usa **contra
  si** em §8 item 1 ao trocar "medição independente" por "reconferência sobre a mesma
  implementação congelada"; e as 146 de 148 teorias legadas, excluídas por varredura de constante
  com o denominador declarado (148 hoje contra 243 em 20/ago) e com a ausência **registrada, não
  interpretada como originalidade**. Nenhuma exclusão mediria o mesmo objeto por outro caminho.
- **Pergunta 9 (ausência/ineditismo).** A entrega não afirma ausência sobre fonte externa não
  lida: atribui o portão de precedência à montagem, escreve que ausência de precedente não é
  originalidade, e declara em §3.1 que `L` **não** é completo, nomeando as três classes que
  ficaram de fora. A única citação de corpo de fonte que falha é a coordenada do achado 2, e
  falha por um, com o conteúdo certo.
- **As 7 propostas estão decididas** (`decididas: 7`, 5 por `agente-3` em 20/ago, 6 e 7 por
  `sub-agente-2-k` hoje). Não há proposta pendente para eu confirmar ou recusar, e não reabro
  decisão de outro ator.

## Oportunidades

- **`OP-662` (`defeito`, `divergencia-nao-comparada`, `papel_alvo: agente-cientifico`), criada
  nesta rodada** — o lado do bundle do achado 2: `instrucoes.md` linha 165 reporta o trio de hits
  `(65, 136, 232)` e `prova-contexto.md` repete `232` para `R-13`, quando o hit está na 233 e a
  232 é `R-12`; e os dois usam o prefixo `legacy/`, que não existe mais. Busca de duplicata
  feita e registrada lá: `OP-093`, `OP-137`, `OP-033`, `OP-034`, `OP-053`, `OP-057`, `OP-127`,
  `OP-136` e `OP-247` medem coisa diferente.
- **`OP-653` já cobre o instrumento do achado 1 e eu não a duplico.** Ela registra que a condição
  4 agrega a união sobre `L` e não distingue especificidade, com os mesmos quatro números que
  reproduzi. Meu achado 1 é sobre o **texto de §8 depois do conserto**, não sobre o critério — e
  o efeito novo (a linha 620 reancorando o veredito no apoio retirado) nasceu com o conserto e
  não existia quando `OP-653` foi escrita.
- **`RC-T-077-r2` (`maior`) fica `aberta`, e digo por quê.** Metade do conserto que o achado 1
  dela nomeia entrou (a decomposição publicada, que reproduzi) e metade não (a frase de §8). Um
  parecer só se resolve quando o achado cai, e este caiu pela metade. Quem fechá-lo depois de o
  resíduo entrar deve olhar os dois pareceres juntos.
- **`OP-636` continua cobrindo o preflight vermelho**, e §10 da entrega ainda escreve *"Registro
  em vez de calar"* para a proposta 7 sem mencioná-la — o achado 4 de `RC-T-077-r2` já mediu isso
  e concluiu, com razão, que não exige conserto na entrega. Não levanto de novo; registro que
  continua verdadeiro do texto atual.
- **`npm run research:preflight` fecha vermelho por causa alheia a esta tarefa**, e continua
  assim nesta rodada. Já coberto por `OP-636`; não conserto o que não é meu.

## Anexo — como refazer o que medi

Tudo roda contra o artefato congelado, sem rede, e não escreve nada.

```bash
cd research/tarefas/T-077
sha256sum outbox/codigo/analise.js          # 8264a0f791d861365a8e5b6f25d6274e3046a67ad3c20598991e7c393ba33b22
diff outbox/tabelas/saida_analise.txt <(node outbox/codigo/analise.js)   # vazio
awk 'NR==144||NR==246||NR==251||NR==252||NR==253||NR==268||NR==309||NR==310' outbox/tabelas/saida_analise.txt
grep -n "rbita" bundle/arquivos/fontes-legadas/brain/REGISTRY.md   # 65, 136, 233 — achado 2
awk 'NR==232||NR==233' bundle/arquivos/fontes-legadas/brain/REGISTRY.md
```

Grupo, estabilizador e censo por força bruta própria, sem usar `alvosPorRotulo` nem `orbs` da
entrega para **medir** (só `L`, `IDS29` e `FAMILIA_B`, que são a definição do objeto):

```js
// G = S4 x C2 reconstruido do zero sobre os 14 fatores; para cada representante das 29:
//   orbita  = { aplicar(rep, g) : g em G }          -> bate com E-tamanho  (0 divergencias)
//   stab    = { g em G : aplicar(rep, g) === rep }  -> bate com E-stabOrdem (0 divergencias)
//   ordens  = multiconjunto das ordens de stab      -> bate com E-ordensStab (0 divergencias)
//   e |orbita| * |stab| = 48 nas 29
// censo: para cada um dos 104 rotulos, varrer os C(29,5) = 118755 alvos e testar disjuncao
//   entre os valores dentro e fora do alvo          -> 0 divergencias contra alvosPorRotulo
//   n_real = 33 (30 + 3);  uniao dos 41 = 4592;  so E-nAvsNE = 4157;
//   sem E-nAvsNE = 528;  censo<=13 (21 rotulos) = 38, com o alvo verdadeiro dentro
```

Dados embutidos contra a fonte viva de T-053 (achado nenhum — passou):

```
TAB_A x gate_orbitas_s1_311.csv        29 linhas, 0 divergencias (orbita,grau,tam,rep,T_61..T_113)
TAB_B x modelo_p_u2.csv                29 linhas, 0 divergencias (base_usada,rank,livres,coeficientes)
TAB_C x anomalia_36_sobreviventes.csv  36 linhas, 0 divergencias (orbita,grau,tam)
```
