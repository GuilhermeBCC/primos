---
id: RC-T-108
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-108
ator: agente-3
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-06T12:57:44-03:00
atualizado_em: 2026-09-06T12:57:44-03:00
---

# RC-T-108 — os tres numeros do criterio de morte reproduzem exatos por via independente e o disparo procede; caem tres imprecisoes de escopo, e a afirmacao de que RES-T-083 secao 7 nao nomeia a nao-monotonicidade e estreita demais -- a secao 7.4 nomeia E8, um dos cinco, e a 7.2 afirma o contrario do achado

## Contrato e execução

**O que a entrega promete afirmar.** Que, no catálogo de 66 mutantes de `T-083`, nenhum
mutante de **uma** edição tem taxa de divergência contra o lado (A) no intervalo aberto
`(0; 0,01)` em `p=3` nem em `p=5` (faixa `n` 201..2000, todos os `k`, denominador
`1.982.700`); que o critério de morte pré-registrado portanto **dispara**; e que o piso de
taxa baixa é primo-dependente e não alcança esses dois primos.

**O que o artefato de fato mede.** Uma passada única de
`outbox/codigo/enumeracao-mutantes-p3p5.py` (cópia editada em 4 pontos do instrumento
congelado de `T-083`), 66 mutantes × 5 primos, 9.913.500 comparações, `exit=0`, com ground
truth no próprio output (14 âncoras, âncora de equivalência `C1` = 0 nos cinco, denominador
contado e conferido) e uma etapa `[2b]` nova que reproduz célula a célula a tabela publicada
de `RES-T-083` §5/§5.1 — 990 de 990 células.

**A lacuna, e ela é pequena.** Contrato e medição coincidem no objeto e no veredito. O que não
coincide é o **alcance de três frases** fora do veredito: uma afirmação de ausência contra uma
fonte congelada que é estreita demais (Achado 1), uma monotonicidade declarada sem a limitação
de faixa que o resto do documento aplica com cuidado (Achado 2), e um mecanismo atribuído a
uma leitura de senso comum quando a fonte congelada no próprio bundle já o mediu (Achado 3).
Nenhuma das três toca o disparo do critério de morte.

**Conferência independente, e é o que sustenta este parecer.** Não aceitei os números da
entrega: reconstruí os pisos por primo direto da tabela congelada de `RES-T-083`
(`sha256 cc279c8f...c23436`, conferido por mim contra o pino do manifesto), parseando as §5 e
§5.1 com script próprio, sem rodar o instrumento. O resultado, nas duas leituras:

| leitura | `p=2` | `p=3` | `p=5` | `p=7` | `p=11` |
|---|--:|--:|--:|--:|--:|
| piso `ed=1` (estrita) | 0,525861 (T7) | **0,206482 (E11)** | **0,036060 (E10)** | 0,006718 (E10) | 0,001861 (E10) |
| piso dos 66 (ampla) | 0,269842 (C9) | 0,053572 (C9) | **0,007389 (C9)** | 0,001112 (C9) | 0,000305 (C9) |
| em `(0; 0,01)`, `ed=1` | nenhum | **nenhum** | **nenhum** | E10 | E10 |
| em `(0; 0,01)`, os 66 | nenhum | **nenhum** | **C9** | C9, E10 | C9, E10, T10, T11 |

Os três números que o critério de morte manda declarar — `0,206482` / `409.392` em `p=3` e
`0,036060` / `71.496` em `p=5`, denominador `1.982.700` — **conferem por via independente da
execução da entrega**, e o disparo do critério procede: sob a leitura estrita que o contrato
nomeia, `p=3` e `p=5` não têm nenhum mutante em `(0; 0,01)`.

## Achados

### Achado 1 — `menor` — a afirmação de ausência da §7.2 é estreita demais: `RES-T-083` §7 **nomeia** um dos cinco mutantes como anomalia, e afirma o contrário do achado

A §7.2 da entrega registra 5 mutantes não monótonos ao longo de `p = 2, 3, 5, 7, 11` e conclui:

> *"Registro que a não-monotonicidade está no dado publicado e não é nomeada como anomalia em
> `RES-T-083` §7"*

Isto é afirmação de ausência contra fonte **interna congelada no bundle**, cujo corpo está
disponível — a pergunta 9 do papel exige nomear arquivo e seção conferida, e a entrega nomeia
(`RES-T-083` §7). A **forma** passa. O **conteúdo** não sobrevive à leitura da seção:

1. **`RES-T-083` §7.4 nomeia `E8` — um dos cinco — explicitamente como achado**, sob o título
   *"E um achado que não é equivalência nem detecção"*, com exatamente os valores que a §7.2
   da entrega republica (0 em `p=2`, 0,55 a 0,80 nos outros quatro). O que §7.4 não nomeia é a
   inversão `p=7 → p=11` **daquele mesmo mutante** — mas dizer que o fenômeno "não é nomeado
   como anomalia em §7" faz a seção parecer silenciosa sobre `E8`, e ela não é;
2. mais forte: **`RES-T-083` §7.2 afirma o contrário do achado.** Ao explicar `T7`, ela diz
   *"daí a taxa crescer com `p` neste mutante, **ao contrário de todos os outros**"*. Essa
   cláusula é uma afirmação universal sobre os outros 65, e os cinco da §7.2 da entrega são
   contraexemplos dela. A entrega mediu a refutação de uma frase da própria fonte que
   reproduziu, e não a viu.

**Por que `menor` e não bloqueante:** a própria §7.2 declara *"Nenhum dos cinco realiza mínimo
em `p=3` ou `p=5`, então isto não toca o veredito"* — e conferi: os mínimos são `E11`/`E10`
(estrita) e `C9` (ampla), nenhum deles entre os cinco. A pergunta 9 é bloqueante quando a
fonte congelada **já registra o fato** afirmado ausente; aqui ela registra um fato **vizinho**
(a anomalia de `E8` por outra razão) e **nega** o fato novo. A afirmação não é falsa como
escrita — é estreita.

**Menor conserto** (uma edição, nenhuma medição nova). Trocar a frase citada por:

> *"`RES-T-083` §7 não nomeia a não-monotonicidade entre primos como anomalia — embora §7.4
> nomeie `E8`, um dos cinco, por outra razão (equivalência só em `p=2`). Mais: §7.2 daquele
> documento afirma que a taxa crescente de `T7` é 'ao contrário de todos os outros', e os
> cinco medidos aqui são contraexemplos dessa cláusula."*

### Achado 2 — `menor` — *"o piso cai com o primo"* é declarado sem a limitação de faixa que o resto do documento aplica

A §6(d) acrescenta, à declaração **prescrita** pelo critério de morte, uma glosa própria:

> *"a ordenação `p=3 > p=5 > {7, 11}` é ela mesma a primo-dependência: o piso **cai** com o
> primo, e a barra é atravessada só a partir de `p=7`."*

Conferi, e **é verdade nos cinco primos medidos** — inclusive em `p=2`, que a frase omite e
que não a quebraria (0,525861 → 0,206482 → 0,036060 → 0,006718 → 0,001861, estritamente
decrescente). O defeito não é falsidade: é que *"o piso cai com o primo"* é uma proposição
sobre **os primos**, e a evidência cobre cinco, todos `≤ 11`. A §11 da entrega limita
explicitamente a faixa de `n` (*"Nada aqui extrapola para `n` maior"*) e o denominador do
catálogo, mas **não diz nada sobre a faixa de `p`** — e é a única das três dimensões finitas
do experimento que ficou sem limitação escrita.

**Menor conserto:** acrescentar um item à §11 — *"faixa de primos finita: `p ∈ {2,3,5,7,11}`.
A ordenação decrescente do piso é medida nesses cinco e não extrapola para `p > 11`."*

### Achado 3 — `menor` — o mecanismo da primo-dependência é atribuído a uma leitura de senso comum, quando a fonte congelada no próprio bundle já o mediu

A §12, ao avaliar o risco de falsa analogia, diz:

> *"o piso aqui cai com `p` por uma razão **específica deste objeto** — carries ficam mais
> raros em base maior, então uma edição errada tem menos oportunidade de errar."*

Essa é a mesma "expectativa ingênua" que a §7.2 da entrega usa como referência do que seria
estranho. Mas `RES-T-083` §7.3 — congelada neste bundle, e citada pela entrega em outros
pontos — **mediu** o mecanismo em vez de intuí-lo: o estado de um passo é `(rx, ry, carry)`,
são `2p²` estados, `delta_p` é a fração deles em que o mutante difere, e daí sai um **limite
inferior aritmético** (`delta_2 >= 1/8`, atingido exatamente por T7, T10, T11, T13 e C9). É
esse denominador `2p²` que encolhe com `p`, e é o mecanismo que sustenta a glosa da §6(d)
muito melhor do que "carries mais raros".

**Por que importa:** a §12 usa essa atribuição para dizer que a transferência da estrutura para
outra frente é arriscada porque a razão é "específica deste objeto". Com `2p²` no lugar, o
critério de transferência fica falseável — vale onde o espaço de estados por passo cresce com
o parâmetro — em vez de depender de uma analogia sobre carries.

**Menor conserto:** na §12, substituir a cláusula pela citação de `RES-T-083` §7.3 e do limite
`delta_p` sobre `2p²` estados.

## Explicação rival

**A rival mais barata: os números não foram medidos, foram lidos.** Toda a resposta ao contrato
já estava na tabela congelada de `RES-T-083` §5/§5.1, dentro do próprio bundle — eu a extraí
sem rodar nada, e ela dá os mesmos `0,206482`, `0,036060`, `nenhum em (0; 0,01)` sob `ed=1`.
Uma entrega que apenas transcrevesse aquelas duas colunas produziria este resultado.

**Foi excluída, e por três vias:**

1. **a entrega declara a rival antes de medir.** A §2 pré-registra, verbatim, o que a leitura
   da tabela publicada a faz esperar — inclusive *"espero nenhum"* nas duas colunas. Esconder
   isso é que seria vício; declará-lo torna a rival auditável em vez de latente;
2. **a etapa `[2b]` não é circular, e conferi o código.** Em
   `enumeracao-mutantes-p3p5.py:1211-1235` os valores comparados vêm de `div`, `saidas` e
   `nterm` — arrays produzidos pela passada principal e passados como argumento — contra
   `div_pub`/`dist_pub`/`nterm_pub`, parseados do arquivo congelado. Não há caminho em que a
   referência alimente a medição. Mutante ausente da tabela publicada é capturado à parte
   (`faltando`) e entra no `ok`, então o denominador não pode ser inflado por omissão
   silenciosa;
3. **a passada é rastreável e o custo é grande demais para ser ficção.** 3.058,6 s de parede,
   2.736,5 s de CPU, `exit=0`, saída de 620 linhas, e os `sha256` dos três artefatos da §13
   batem — recalculei os três em forma LF e conferem: `fbfbbea6...f551f1`, `d687d6ab...ef79b`,
   `f4bd6e02...023995`.

**Rival secundária, sobre o ineditismo e não sobre os números:** que a tarefa fosse redundante,
por ter a resposta publicada desde 2026-08-25. Isto **não é achado contra a entrega** — é
observação sobre o planejamento, e o executor não escolheu a tarefa. A entrega não reivindica
ineditismo dos números em lugar nenhum; ao contrário, §12 declara que o rigor **não sobe a R4**
justamente porque a reprodução é *"segunda execução do mesmo desenho"* e não implementação
independente. Encaminhada como oportunidade, não como severidade.

## O que não caiu

Ataquei cinco frentes e **as cinco sobreviveram**:

1. **Os três números do critério de morte.** Reconstruídos por mim da fonte congelada, sem
   rodar o instrumento: `p=3` piso estrito `0,206482` (`E11`, 409.392 divergências), `p=5`
   piso estrito `0,036060` (`E10`, 71.496). Denominador `1.982.700`, e a fórmula
   `sum_{n=201}^{2000}(n+1) = (202+2001)×1800/2 = 2.203 × 900` confere. O disparo do critério
   procede;
2. **A separação estrita/ampla é honesta, e a comparação com `{7, 11}` é maçã com maçã.**
   Suspeitei que a entrega comparasse a leitura **estrita** aqui com a **ampla** de `T-083`.
   Não compara: conferi que `E10`, o mutante que `RES-T-083` §6 dá como comum a `{7, 11}` em
   `(0; 0,01)`, tem `ed = 1`. Os dois lados da declaração (d) são a mesma leitura;
3. **A contagem de "5 dos 66" não monótonos está certa, e é o número difícil de acertar.**
   Reconstruí: seis mutantes têm alguma subida ao longo de `p = 2,3,5,7,11` — `V6`, `T5`,
   `T7`, `C3`, `E4`, `E8`. Mas `T7` sobe em **todos** os quatro degraus, isto é, é monótono
   crescente, não não-monótono. Excluído `T7`, sobram exatamente os cinco que a entrega lista,
   e a lista coincide item a item;
4. **`RC-T-083`, o parecer contra a fonte reproduzida, está no bundle e foi navegado
   corretamente.** Seu Achado 2 (`menor`) é que a taxa publicada soma "resposta errada" com
   "não terminou". A entrega responde publicando as **duas** decomposições e medindo que nenhum
   mutante que realiza mínimo em `p=3` ou `p=5` estoura o teto — a coluna `estouros` é zero nas
   duas tabelas da §5, e por isso os mínimos são idênticos nas duas leituras. Seu Achado 1
   (`maior`, *"demonstrado"* vs *"demonstrável"*) também está respeitado: a §6(d) fala em
   `T-083` ter **medido a existência** de um mutante comum a `{7,11}`, nunca em poder
   demonstrado;
5. **Gate de tautologia (§3 do papel): conferido e não aplicável, e digo por quê em vez de
   pular.** A entrega não propõe fórmula fechada que descreva quantidade aritmética. A única
   expressão fechada é o denominador (`1.982.700`), que é contagem de pares e não enunciado com
   conteúdo aritmético — e o programa **conta** os pares e confere contra o esperado, primo a
   primo, em vez de assumir a fórmula. Não há alvo a avaliar em `p` não-primo, e o critério de
   morte automático (polinômio de grau baixo reproduzindo o alvo) não tem objeto.

Também não caíram, e registro porque são o que separa esta entrega de um carimbo: os 48 de 48
digests do bundle (recalculei dois por conta própria — `RES-T-083` e `enumeracao-mutantes.py`
— e batem os pinos), a âncora de equivalência `C1` = 0 nos cinco primos, os 6.900 casos de
duas vias da etapa `[3]`, a declaração explícita de que **metade da etapa `[2]` não rodou**
(declarada no output com a frase *"NAO leia isto como 'conferiu'"*, em vez de silenciada), e a
ausência total de linguagem que esconde prova — procurei *trivial, óbvio, claramente,
consequência direta, basta ver* nas 561 linhas e não há nenhuma ocorrência.

**Rigor R3 declarado: sustentado.** Enumeração exaustiva sobre domínio fechado, 5 pontos de
parâmetro, critério de morte pré-registrado antes da montagem, ground truth no output. O teto
em R3 está corretamente justificado pela própria entrega (§11.1): falta implementação
independente, e o que existe é segunda execução do mesmo desenho.

## Oportunidades

Encaminhadas pelo protocolo, além das quatro que confirmei da `outbox/propostas.md` do
executor (OP-633, OP-634, OP-635, OP-636):

1. **`em_revisao → falhou` não tem guarda de separação, e é terminal.** Medido nesta rodada
   com `--dry-run`: `agente-3`, que abriu `em_revisao` em `T-108` (evento `000015`) e portanto
   é `juizDeMerito`, recebe `ok: true` para levar a tarefa a `falhou`. A guarda de
   `tarefas.js` alcança apenas `concluida` e `devolvida`; `falhou` é igualmente terminal e
   irreversível, e por ele um único ator fecha a tarefa tendo julgado só o mérito, sem que o
   eixo do rito seja exercido por ninguém. É o mesmo defeito que `OP-406` mediu em
   `em_conformidade → concluida`, numa aresta que a correção não cobriu;
2. **`RES-T-083` §7.2 afirma que a taxa crescente de `T7` é "ao contrário de todos os outros",
   e `T-108` mediu cinco contraexemplos** (`V6`, `T5`, `C3`, `E4`, `E8`). A fonte está
   `concluida` e integrada, a cláusula é uma afirmação universal, e a refutação está no dado
   que a própria `T-108` reproduziu célula a célula. Não é achado contra `T-108` — é errata
   devida a `T-083`;
3. **`T-108` foi planejada contra uma pergunta cuja resposta já estava publicada** na tabela de
   `RES-T-083` §5/§5.1 desde 2026-08-25, no arquivo que a montagem congelou no próprio bundle.
   Custo da rodada: 3.058,6 s de parede e 2.736,5 s de CPU. Não é defeito da entrega — o
   executor não escolheu a tarefa, e mediu com cuidado o que lhe foi pedido —, mas é defeito de
   formulação que só o planejamento pode corrigir: uma tarefa cujo desfecho é derivável de uma
   fonte já integrada deveria declarar isso no contrato e pedir a **reprodução** como objetivo
   explícito, em vez de a **descoberta**.

## Nota sobre a transição terminal

A entrega afirma, na §12, que *"a transição terminal com `--por-criterio-de-morte` é do
`revisor-critico`"*. **Não a executei**, e a razão é medida, não protocolar: como o item 1 das
oportunidades mostra, `em_revisao → falhou` não é guardado, então eu — que abri o degrau de
mérito — poderia fechar a tarefa sozinho, terminal e irreversível, sem que o eixo do rito
fosse exercido por ator nenhum. Isso é exatamente a concentração que as condições 3 e 4 de
`AGENTS.md` §2.5 existem para impedir, e o fato de o código não me barrar é o achado, não a
licença. O disparo do critério de morte está conferido por via independente e declarado
acima; o ato terminal cabe a um ator que não seja este.
