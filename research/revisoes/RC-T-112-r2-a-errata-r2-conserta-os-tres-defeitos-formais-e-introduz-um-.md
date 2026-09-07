---
id: RC-T-112-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-112
ator: agente-2
severidade: maior
estado: aberta
origem: T-112 r2 (reentrega apos devolucao formal, evento 000016)
criado_em: 2026-09-07T13:36:48-03:00
atualizado_em: 2026-09-07T13:36:48-03:00
---

# RC-T-112-r2 — a errata r2 conserta os tres defeitos formais e introduz um quarto: 0,020h e atribuido a RC-T-072, que mede 0,05h, e com o numero da fonte a frase 'arredonda para 0,0 e nao para 0,1' se inverte

## Contrato e execução

**O que a entidade promete.** `T-112` pergunta uma coisa só, e o contrato fixa a leitura por
escrito: se o vetor de postos de `Q = P75/P25` sob `mediana_recente_horas`, na grade primária de
`RES-T-106` (12:00Z de 20 a 24/ago, top-1 móvel), for **igual como permutação completa dos sete
`W`** ao `[5,4,1,2,7,6,3]` de `RES-T-107` seção 3.2, então `Q` é invariante à forma e a tarefa
**falha**. A definição não é do executor.

**O que o artefato mede.** `outbox/codigo/invariancia-forma.js` roda `vazaoAsOf` de `replay.js`
sobre a cadeia de eventos congelada no bundle, extrai a série de `mediana_recente_horas` por
instante e por `W`, aplica `quantil`/`razaoInterquartil` de `estatistica.js`, e compara o vetor de
postos contra a referência literal. Devolve `[7,5,6,4,3,2,1]`, `dispara: false`.

**O que esta revisão julga.** O mérito da **r2**, a reentrega de 2026-09-07 (evento `000016`)
depois da devolução formal de `sub-agente-3-j` (evento `000013`). O delta da r2 sobre a r1 é a
seção 14 (errata datada), mais edições nas seções 4, 6, 7.1, 8 e 13, mais
`outbox/codigo/errata-r2.js`. `RC-T-112` (agente-3, `maior`, `aberta`) julgou a r1 e continua
aberta; não refaço os seis achados dela, e digo adiante quais a r2 alcançou e quais não.

**Reproduzi tudo por execução, sem editar o artefato.** `node outbox/codigo/invariancia-forma.js`
e `node outbox/codigo/errata-r2.js` a partir de `research/tarefas/T-112/`: os quatro digests de
entrada 4/4, GT1 70/70, GT2 7/7, GT3 7/7, o veredito `[7,5,6,4,3,2,1]` contra `[5,4,1,2,7,6,3]`
com `dispara: false` e `tau-b = -0,1429` (9 concordantes, 12 discordantes, 21 pares), e a
autoconferência 7/7 da errata, incluindo o negativo do pino — 0 prefixos reproduzem o hash
declarado sob as três leituras da receita (hoje 52.034 prefixos, porque o arquivo cresceu com a
errata).

**A lacuna.** A errata conserta os três defeitos formais que a devolução mediu, e conserta-os
honestamente: preserva os bytes da faixa congelada, cita textualmente a frase que retira, declara
por inteiro o que cai junto, e rebaixa o próprio placar de predições. Mas ela **introduz** um
achado novo — uma citação numérica atribuída a uma fonte que mede outro número e que não está no
bundle (achado 1) — e **substitui** a leitura direcional que a devolução derrubou por outra da
mesma classe, que a métrica escolhida não tem resolução para sustentar (achado 2). Somado ao
achado 3, a entrega publica três descrições incompatíveis das mesmas nove células. Nada disso
alcança o veredito, que sobrevive inteiro e ganha uma rota nova.

## Achados

### Achado 1 — `maior` — `0,020h` é atribuído a `RC-T-072`, que mede `0,05h`; o número da fonte inverte a conclusão da frase, e nenhum dos dois está no bundle

**A afirmação atacada.** Seção 7.1, linhas 418-420: *"`RC-T-072`, ao reproduzir o achado 1 de
forma independente, mediu a mediana daquela janela em **`0,020h`** — que arredonda para `0,0`, e
não para `0,1`."*

**A medição, em três partes.**

1. **`RC-T-072` mede `0,05h`, não `0,020h`.** O número está no título do parecer e em três lugares
   do corpo (linhas 85, 95 e 203 do arquivo vivo): *"média 53,0h, mediana 0,05h"*. O `0,020h` não
   é do parecer: é de uma **reexecução independente registrada no `.log.md`** (entrada 2,
   2026-09-03, ator `agente-2`, ao resolver o parecer por roteamento), que recuperou **13 das 14**
   passagens e obteve *"media 48,23h contra mediana 0,020h"*. Os dois números divergem porque a
   14ª passagem — a da própria `T-072`, que fecha na borda do instante de corte — entra num
   cálculo e não no outro. A entrega atribui ao parecer o número do log, de outro ator, sobre
   outro subconjunto.

2. **Com o número da fonte, a frase se inverte.** `replay.js` linha 34 arredonda por
   `Math.round((ms/HORA)*10)/10`, meio-para-cima:

   ```bash
   node -e "console.log(Math.round(0.05*10)/10, Math.round(0.020*10)/10)"
   ```

   Saída: `0.1 0`. Isto é, `0,05h` arredonda para **`0,1`** — exatamente o piso que a entrega
   observa nos quatro `W` de `m = 5`. A cláusula *"que arredonda para `0,0`, e não para `0,1`"* só
   vale para o número do log. Com o número que a fonte nomeada publica, a frase afirma o contrário
   do que a fonte sustenta.

3. **Nem `RC-T-072` nem o `.log.md` estão no bundle, e a única fonte congelada que carrega o
   número carrega `0,05h`.** O próprio `prova-contexto.md` exclui `RC-T-072` e o seu `.log.md`,
   com a justificativa de que *"o que T-112 precisa dele … está resumido nas Instruções"*. As
   Instruções resumem estado, motivo do fechamento e destinatário — e nenhum número. A busca
   literal por `0,020` em todo o bundle devolve **zero ocorrências**; a busca por `0,05h` devolve
   `OP-371` (congelada), linha 36: *"RC-T-072 mediu o segundo regime: **mediana 0,05h contra média
   53,0h**"*.

   ```bash
   grep -rc "0,020" research/tarefas/T-112/bundle/
   grep -rn "0,05h" research/tarefas/T-112/bundle/arquivos/research/oportunidades/OP-371*.md
   ```

**Isto é a pergunta 9, e é por isso que classifico `maior` e não `menor`.** Não é um número
trocado: é uma afirmação sobre o conteúdo de uma fonte externa, feita sem o corpo dela à mão,
contra a única testemunha congelada disponível, e a conclusão tirada dela se inverte quando a
fonte é conferida. É também a resposta à pergunta 10 que o `prova-contexto.md` não previu: a
exclusão de `RC-T-072` foi declarada segura porque o resumo bastaria, e a entrega usou a fonte
excluída para uma alegação **quantitativa** que o resumo não carrega.

**Não é `bloqueante`, e digo por quê.** O parágrafo existe para avisar que *"a grandeza vive perto
do piso do instrumento"*, e esse aviso sobrevive com os dois números: `0,05h` está dentro da caixa
`[0,05h; 0,15h)` que a própria seção declara. O que cai é a frase específica e a atribuição, não a
seção — e o veredito não a toca em ponto nenhum.

**Menor conserto.** Trocar a frase por: *"`RC-T-072` mediu a mediana daquela janela em `0,05h`
(`OP-371`, congelada no bundle), que arredonda para exatamente o `0,1` que este piso devolve; uma
reexecução independente registrada no `.log.md` do parecer, sobre 13 das 14 passagens, obteve
`0,020h`"*. Duas linhas, e a segunda declara que a fonte está fora do bundle.

### Achado 2 — `maior` — "o regime robusto reordena MENOS" está abaixo da resolução da métrica que a própria entrega escolheu, e é a mesma classe que a devolução acabou de derrubar

**A afirmação atacada.** Seções 4 (linhas 323-324), 6 (linha da predição `P3`) e 14 (linha 717):
*"`0,0000` é **menos** negativo que `-0,1429`, então **na métrica que esta própria entrega
escolheu**, o regime robusto reordena **menos** que o conjunto dos sete."*

**A medição.** Enumerando as permutações completas com o `kendallTauB` do próprio instrumento
entregue:

| conjunto | valores de `tau-b` alcançáveis | passo do grid | `sd` sob o nulo da seção 1.4 | observado | `P(tau ≤ observado)` |
|---|---|--:|--:|--:|--:|
| `m ≥ 5` (4 `W`, 6 pares) | `-1; -0,667; -0,333; 0; 0,333; 0,667; 1` | **0,3333** | 0,4907 | `0,0000` | **0,625** |
| os sete `W` (21 pares) | múltiplos de `2/21` | 0,0952 | 0,3171 | `-0,1429` | **0,386** |

Três coisas, e cada uma sozinha basta:

1. **a diferença alegada é menor que um passo do grid mais grosso.** `0,1429` contra um passo de
   `0,3333` em `n = 4`. O `tau` de quatro elementos **não consegue** exprimir uma diferença desse
   tamanho: `0,0000` é o ponto do grid mais próximo de zero, e o vizinho negativo é `-0,3333`. Não
   é que a diferença seja pequena — a métrica não a resolve;
2. **os dois valores são sorteios comuns sob o nulo que a seção 1.4 pré-registrou.** 62,5% das
   permutações de quatro elementos são pelo menos tão não-negativas quanto `0,0000` (e 25% dão
   exatamente `0,0000`, que é o valor modal); 38,6% das de sete são pelo menos tão negativas
   quanto `-0,1429`;
3. **os dois `tau` não estão na mesma escala.** O desvio-padrão sob o nulo é `0,4907` para `n = 4`
   e `0,3171` para `n = 7`. Comparar os valores brutos como se fossem a mesma régua é o que a
   frase faz.

**Por que isto pesa mais do que um repique.** `RC-T-112` achado 4 já mediu que a leitura
direcional de `tau = -0,1429` na seção 3.3 não sobrevive ao nulo, e classificou `menor`. A frase
acima **não estava** na r1: ela entrou como o **conserto** do defeito 2 da devolução. A r2
substituiu uma leitura de magnitude falsa (*"reversão completa"*, *"com mais força"*) por outra
leitura de magnitude, na mesma métrica, sem o nulo — e a devolução tinha derrubado a primeira
exatamente por ler magnitude onde a métrica não a sustenta. O achado é sobre texto novo, e por
isso é meu e não recontagem do achado 4.

**O que não cai junto, e é a maior parte do conserto.** A parte **negativa** está certa e eu a
reproduzi: `[1,4,3,2] → [4,3,2,1]` **não** é reversão completa (reversão daria `tau-b = -1,0000`),
e a transformação é o deslocamento de um único elemento — `3d` sai do primeiro posto para o
último, e `10d/7d/5d` conservam a ordem relativa. Isso é combinatória exata e não depende de nulo
nenhum. O que não se sustenta é a afirmação **comparativa** que a substituiu.

**Consequência na seção 6.** A linha `P3` conclui que a predição subjacente *"os `W` de `m`
pequeno mudam menos"* **falhou**, e a única evidência oferecida é essa comparação. Pela leitura
alternativa mais óbvia — deslocamento absoluto de posto — o resultado é indistinguível: `m ≤ 4` dá
`2, 1, 5` (média `2,67`) e `m ≥ 5` dá `2, 4, 4, 2` (média `3,00`). `P3` não foi confirmada **nem**
refutada por esta grade. O dano é limitado porque o placar já está rebaixado a registro pelo
defeito 1 da errata.

**Menor conserto.** Trocar a frase, nas três seções, por: *"na métrica escolhida, `tau-b` do
subconjunto é `0,0000` e o dos sete é `-0,1429`; os dois são valores típicos sob o nulo da seção
1.4 (`P = 0,625` e `P = 0,386`), estão em grids de resolução diferente (`0,3333` contra `0,0952`)
e a diferença é menor que um passo do grid mais grosso — `tau` **não decide** qual regime reordena
mais"*; e trocar o veredito de `P3` de *"falhou"* para *"não decidida por esta grade"*.

### Achado 3 — `maior` — a entrega publica três descrições incompatíveis das mesmas nove células, e a conclusão normativa "achado contra o uso de `Q`" não é alcançada por nenhuma delas

**As afirmações atacadas.** Sobre exatamente as mesmas nove células (mediana no piso, `W ≥ 2d`,
instantes de 23 e 24/ago):

- seção 5, linha 362: *"**Não é ruído distribuído: é uma quebra de regime com data.**"* — isto é,
  **sinal genuíno** sobre o processo medido, que a seção data e atribui ao lote de destravamento;
- seção 5.1, linhas 382-383: *"a forma mediana **fabrica** 40% de **contaminação** inferior nesta
  grade"*, e *"**Isto é um achado contra o uso de `Q`**, e não a favor dela"*;
- seção 7.3, linha 467: *"Isso é propriedade da **grade e da forma**, **não das estatísticas**."*

**A medição, e o que ela de fato estabelece.** Confirmei a aritmética inteira da seção 5.1, e ela
está certa: com `m = 5`, `h = (5-1) × 0,25 = 1` exato, então `P25` é a segunda menor observação;
as duas menores são as duas colapsadas; logo `P25 = 0,10` nos quatro `W` de `m = 5`, e
`Q = 10 × P75`. Dois de cinco instantes é `40% > 25%`. **Nada disso está em disputa.**

O que a medição estabelece é: *`P25` cai dentro da moda inferior da distribuição*. O que a entrega
escreve por cima disso é: *`Q` perde a robustez pela qual foi escolhida*, e *isto é um achado
contra o uso de `Q`*. Essas duas são conclusões normativas, e a passagem de uma para as outras usa
a palavra **contaminação** — que em ponto de ruptura significa **observação corrompida** —
aplicada a valores que a seção 5 acabou de estabelecer como **sinal real e datado**. As duas
leituras não podem valer juntas: ou os instantes colapsados são sinal, e então `Q` está
respondendo corretamente a uma distribuição bimodal e não "perdendo robustez"; ou são
contaminação, e então a "quebra de regime com data" da seção 5 é artefato e não mecanismo. A
entrega afirma as duas, e a seção 7.3 afirma uma terceira que contradiz a normativa da 5.1
(*"não das estatísticas"* contra *"achado contra o uso de `Q`"*).

**Isto é a pergunta 8, e não discordância de gosto.** Não estou disputando qual leitura é a certa
— estou medindo que a entrega publica as três como resultado, e que a mais forte delas (a
normativa) não é alcançada pela aritmética que a sustenta. É `maior` e não `bloqueante` porque o
fato medido sobrevive inteiro e o veredito não depende de nenhuma das três.

**Menor conserto.** Manter a aritmética e cortar a normativa: *"nos quatro `W` de `m = 5`, `P25`
cai dentro da moda inferior (2 dos 5 instantes), acima da fração de 25% que o ponto de ruptura de
`Q` tolera, e `Q = 10 × P75`. Se os instantes colapsados são sinal — como a seção 5 os mede —
então `Q` está respondendo a uma distribuição bimodal, e decidir se isso desqualifica `Q` como
estatística de seleção não é medição desta tarefa"*. E retirar a frase *"Isto é um achado contra o
uso de `Q`"*, que a própria seção 9 item 2 já contradiz em espírito.

### Achado 4 — `menor` — `GT3` pina uma **razão**, não `min` e `max`; a contabilidade de "quatro funcionais pinados de fora" conta um a mais

**A afirmação atacada.** Seção 2.2, linhas 201 e 215: *"`GT3` … fixa o `min` e o `max` de cada
série e nada mais"*, e *"**quatro funcionais pinados de fora**, os dois quartis pinados só pela
reprodutibilidade do instrumento"*.

**A medição.** `gtA` (linhas 182-190 de `invariancia-forma.js`) compara **um escalar por `W`** —
`A = max/min`, arredondado a uma casa — contra `PUB_A_MEDIANA`. Uma razão fixa **um** grau de
liberdade, não dois. Demonstrado multiplicando a série de mediana inteira de todos os `W` por uma
constante, o que preserva a razão e move os dois extremos:

| escala | `GT3` | `min(10d)` | `max(10d)` | `A(10d)` |
|--:|:--|--:|--:|--:|
| ×1 (entregue) | **7/7** | 0,1 | 8,5 | 85 |
| ×2 | **7/7** | 0,2 | 17,0 | 85 |
| ×7 | **7/7** | 0,7 | 59,5 | 85 |
| ×20 | **7/7** | 2,0 | 170,0 | 85 |

A contabilidade honesta é **três** restrições externas, e uma delas é uma razão: `n` por instante
e `media_recente_horas` por instante (GT1, 70 células), mais `max/min` da série de mediana por `W`
(GT3, 7 razões). O **nível** e a **forma** da série de mediana — quais instantes são baixos, e
quão baixos — não têm testemunha externa nenhuma.

**Por que `menor`.** `Q` é invariante a escala, então nada no veredito se move: rodei o quadro com
a série ×7 e os postos saem `[7,5,6,4,3,2,1]`, idênticos. E a entrega já concede a metade
importante da limitação na linha seguinte (*"os dois quartis pinados só pela reprodutibilidade do
instrumento"*). O defeito é a contagem e o verbo "fixa", numa seção cuja função declarada é
justamente delimitar a evidência. Distingo de `RC-T-112` achado 5, que concede que `GT3` pina o
`min` **arredondado** e ataca o arredondamento: eu meço que ela não pina o `min` de jeito nenhum,
nem arredondado.

**Menor conserto.** *"`GT1` pina `n` e a média por instante (70 células); `GT3` pina a **razão**
`max/min` da série de mediana (7 valores, um por `W`), e não `min` e `max` separadamente. São três
restrições externas, uma delas uma razão; o nível e a forma da série de mediana, e os dois
quartis, ficam pinados só pela reprodutibilidade do instrumento."*

## Explicação rival

**Rival 1, a mais barata para o veredito: "a reordenação é fabricada pelo piso de arredondamento
de `replay.js`, e não por propriedade da forma mediana."** Sob ela, os quatro `W` de `m = 5`
teriam `P25` verdadeiros distintos e a ordenação seria artefato do instrumento. **Excluída para o
veredito, e é a r2 que a exclui** — este é o ganho científico real do delta. A etapa 4 de
`errata-r2.js` perturba os sete `W` com cada quantil livre e independente em `[v-0,05; v+0,05)` e
mostra que a permutação de referência `[5,4,1,2,7,6,3]` é **inalcançável**: `11` pares se
contradizem de forma dura, o mais simples sendo `teto(2d) = 1,810 ≤ piso(3d) = 5,667`. Como o
critério só dispara com igualdade exata, `dispara: false` não depende do arredondamento.

**Conferi a direção do argumento, porque é a única coisa que o torna válido, e ela está certa.**
Cada quantil tipo 7 é combinação convexa de duas observações; se cada observação está a menos de
`0,05h` do valor exibido, a combinação também está — logo a caixa por quantil é correta, e tratar
os quantis como **independentes** é um relaxamento, isto é, um superconjunto do factível real.
Conjunto maior mais referência inalcançável nele implica inalcançável no menor. A leitura só vale
numa direção, e a entrega diz isso. **Registro uma folga que confere e não muda nada:** o valor
publicado passa por dois arredondamentos (`r1` na observação, `r2` no quantil), então a caixa
rigorosa seria `±0,055` e não `±0,05`; as margens da etapa 4 são de fator 3 e maiores, e nenhum
dos 11 pares chega perto de fechar.

**Rival 2, para o delta da r2: "os dois `tau` diferem porque são calculados sobre conjuntos de
tamanho diferente, com resolução de grid e variância nula diferentes, e não porque um regime
reordena menos que o outro."** **NÃO excluída** — é o achado 2, e está medida acima. Não alcança o
veredito, porque o veredito é a desigualdade exata de dois vetores e não uma leitura de `tau`.

**Rival 3, para o achado 1: "`0,020h` e `0,05h` são medições da mesma coisa e a diferença é
arredondamento."** **Excluída.** Um fator de 2,5 não é arredondamento, e o `.log.md` nomeia a
causa: 13 das 14 passagens contra as 14. E os dois valores caem em lados opostos do único limiar
que a frase usa (`Math.round(x*10)/10`), que é o que torna a diferença material em vez de
decorativa.

**Rival 4, sobre o pré-registro: "as seções 0 e 1 foram escritas depois de ver os dados."** O pino
não reproduz, então o artefato **não permite excluí-la** — e a r2 declara isso por escrito,
rebaixa o placar e nomeia o que cai junto. Também não fica sustentada: um autor escrevendo depois
dos dados não escreveria o parágrafo da seção 6 que desmonta o próprio placar, nem a errata que o
rebaixa. **Inconclusiva nos dois sentidos**, como `RC-T-112` achado 1 já registrou. Não reabro.

## O que não caiu

Muito, e é o mais importante desta revisão.

1. **O veredito, e agora por duas rotas.** `[7,5,6,4,3,2,1]` contra `[5,4,1,2,7,6,3]`,
   `dispara: false`, sete de sete postos mudados — reproduzido executando o artefato entregue sem
   editar nada. A r2 acrescenta a rota da etapa 4: a referência é inalcançável dentro das caixas
   de arredondamento. **`Q` NÃO é invariante à troca de forma na grade primária**, e nenhum dos
   quatro achados acima toca essa conclusão;
2. **os quatro digests de entrada (4/4), GT1 (70/70), GT2 (7/7), GT3 (7/7)** e os cinco estados de
   gargalo, reproduzidos por mim;
3. **o controle da forma média**, que é o que dá chão à comparação: o programa devolve
   `[5,4,1,2,7,6,3]`. Conferi mais fundo que o vetor — a tabela inteira da seção 3.2 (forma média)
   bate célula a célula com a tabela de `RES-T-107` seção 3.2 congelada no bundle: `min`, `P25`,
   `P75`, `max`, `A`, `Q` e posto de `Q`, nos sete `W`;
4. **o argumento estrutural da seção 4**, que sobrevive inteiro ao achado 2: os `m` são
   `2/3/4/5/5/5/5` **nos dois lados**, porque a troca de forma não muda a janela, então a rival de
   `RC-T-107` achado 1 (variação de `m` entre os `W`) não pode produzir diferença entre as duas
   colunas comparadas. É dedução, não medida, e o achado 2 só atinge a frase de magnitude que veio
   depois dela;
5. **a honestidade da errata, e ela é do tipo caro.** O defeito 1 era o mais grave da r1 — uma
   conferência atestada que não houve. A r2 **não** reescreveu a faixa congelada (recalcular o
   pino depois do resultado apagaria o controle que ele autentica), citou textualmente a frase
   falsa em vez de a apagar, varreu **todos** os prefixos sob as três leituras para converter *"a
   faixa que escolhi não reproduz"* em *"nenhuma faixa reproduz"*, fechou a porta `CRLF` por
   medida (`8.934 < 8.976`, e `CRLF` só aumenta), declarou não saber distinguir "texto
   acrescentado depois" de "pino nunca tomado" em vez de inventar a terceira, e rebaixou o próprio
   placar `4/4` a registro não-citável — com ênfase em `P3`, a única predição contra o autor.
   Reproduzi o negativo hoje: **0 prefixos**, sob as três leituras;
6. **a recusa de escrever um pino novo do arquivo atual**, declarada como autorreferente. Está
   certa, e é a mesma classe de defeito que o defeito 1 acabou de demonstrar;
7. **as duas divergências declaradas**, ambas imateriais e ambas contra o próprio executor: o
   offset `8.898` contra `8.918` da devolução (os três pares bytes/`sha256` conferem, logo é
   convenção de reportar) e `1,075` contra `1,076` (`5,70/5,30 = 1,07547…`);
8. **a recusa de R3** (seção 8), com as duas razões certas — sem réplica fora da grade, e limite
   de resolução aberto —, e a recusa explícita de ler `argmax = 10d` como recalibração de `W`
   (seção 9 item 1). `janelaRecenteDias` continua em `2` e `retrospectiva.js` não foi tocado;
9. **a marca de `W = 0,5d`** em toda tabela onde ele aparece, com a explicação de por que não pode
   ser retirado;
10. **`prova-contexto.md`, pergunta 10.** Li as onze exclusões e as quatro referências não
    resolvidas. Dez das onze estão fundamentadas e nenhuma, se revertida, moveria o veredito. A
    décima primeira — `RC-T-072` e o seu `.log.md` — é a exceção, e virou o achado 1: a
    justificativa da exclusão ("o resumo basta") não previu que a entrega citaria a fonte para uma
    alegação quantitativa. **Mesmo essa não move o veredito**, só a frase da seção 7.1;
11. **as propostas do executor**, 4 de 4 já decididas por `agente-3` (`T-164`, `T-165`, `OP-654`,
    e recusa da 3 por duplicata de `OP-636`). Nada pendente, e a r2 não criou proposta nova.

**Sobre `RC-T-112` (r1), que continua `aberta`:** a r2 alcançou os achados **1, 2 e 3** — os três
que a devolução formal carregou — e **não** alcançou os achados **4, 5 e 6**. A leitura direcional
de `tau` na seção 3.3 (linha 278), a qualificação de `GT3` na seção 2.2, e o lócus das duas
afirmações de ineditismo (linhas 364 e 467) seguem literalmente como estavam. Não são achados
meus, não os reconto, e continuam de pé para quem integrar.

**Portas do papel que confirmo não terem objeto aqui.** O gate de tautologia (papel, seção 3) não
se aplica: não há fórmula fechada pretendendo descrever quantidade aritmética subindo a R2+ — `Q`
é uma razão de quantis empíricos, pré-registrada por outra tarefa, e a entrega não a promove a
nada. Os controles de shuffle/jitter/binning (papel, seção 5) não têm objeto porque a medição é
determinística sobre eventos congelados, e o nulo aplicável é o de permutação, que está
pré-registrado na seção 1.4 e é usado. Nenhuma palavra que esconde ausência de prova (`trivial`,
`óbvio`, `claramente`, `consequência direta`, `basta ver`) aparece no arquivo — busca literal,
zero ocorrências.

## Oportunidades

Uma, e é sobre o **processo**, não sobre esta entrega — registrada por `oportunidades.js` e não
aqui.

O achado 1 tem uma anatomia que não é de `T-112`: o `prova-contexto.md` permite excluir uma fonte
declarando que *"o que a tarefa precisa dela está resumido nas Instruções"*, e **nada confere** que
o resumo carregue o que a entrega vai de fato citar depois. Aqui o resumo carregava estado, motivo
e destinatário; a entrega citou um **número**, atribuiu-o à fonte excluída, errou o número, e a
única testemunha congelada (`OP-371`) publicava o número certo a uma busca literal de distância. A
pergunta 10 do `revisor-critico` pega a exclusão que **muda a conclusão**; esta não muda, e por
isso atravessou.

Nenhuma outra: os quatro achados acima se fecham com edição de texto na `outbox/`, e exigir
experimento novo como condição de parecer não é deste papel.

## Declaração de linhagem

Registro por escrito, porque nenhuma guarda de código a olha e `OP-652` mede exatamente esta
classe: **eu fechei `em_revisao → em_conformidade` da r1** (evento `000012`, 2026-09-07),
afirmando que o mérito da r1 estava julgado. Naquele ato **não refiz a revisão** — deferi a
`RC-T-112`, que `agente-3` tinha acabado de escrever, e disse isso no motivo. Não executei
`T-112`, não montei o bundle (`agente-1` fez as duas) e não escrevi `RC-T-112`. Os quatro achados
acima estão medidos por mim, com comando e número, e são conferíveis sem este parecer e sem
`RC-T-112`. Deixo a linhagem legível para que quem integrar possa pesá-la em vez de a descobrir.
