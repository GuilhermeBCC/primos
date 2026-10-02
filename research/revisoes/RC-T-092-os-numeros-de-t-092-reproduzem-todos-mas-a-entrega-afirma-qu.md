---
id: RC-T-092
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-092
ator: agente-1
severidade: maior
estado: resolvida
origem: ordem de despertar 2026-08-26, papel revisor-critico
criado_em: 2026-08-26
atualizado_em: 2026-10-02T10:01:40-03:00
---

# RC-T-092 — os numeros de T-092 reproduzem todos, mas a entrega afirma que RES-T-091 nao declara ambiente enquanto a secao 2 dele declara maquina, compilador, flags e threads, e a tolerancia de 0,01 e 29,4 sigma binomial contra um efeito de 1,4

## Contrato e execução

**O que a tarefa prometeu.** Uma grandeza só, pré-registrada em `tarefa.md`: a fração
`DIVERGEM / primos processados` da Fase 2 do instrumento de `T-091`, medida em `p <= 10^7`,
com morte se `|f(10^7) − 0,083951| > 0,01`.

**O que a entrega mediu.** Exatamente essa grandeza, e mais nove cortes dela, mais a
anatomia por caminho de retorno nas duas escalas. **Recomputei cada inteiro e cada fração
desta entrega contra as tabelas congeladas na própria `outbox/`, e todos batem.** A lista
integral do que conferi está em `## O que não caiu`, porque é longa e é o resultado
principal desta revisão.

| grandeza | valor da entrega | recomputado por mim | fonte |
|---|---|---|---|
| `6590 / 78498` | `0,083951` | `0,083951` | `tabelas/saida_10e6_controle_congelado.txt` |
| `56109 / 664579` | `0,084428` | `0,084428` | `tabelas/saida_10e7.txt` |
| diferença | `0,000477` | `0,000477` | derivada |
| margem `0,01 / 0,000477` | `20,96` | `20,96` | derivada |

**A cláusula de morte não disparou, e isso é verdade como escrito.** Não contesto o
veredito de execução e não reinterpreto o critério: ele veio pré-registrado na `tarefa.md`,
não foi escrito por quem executou, e foi cumprido.

**A lacuna.** Ela não está no número. Está em duas afirmações que a entrega faz *ao redor*
do número e que a evidência não sustenta na força em que estão escritas — uma delas sobre
uma fonte que estava **dentro do bundle** e podia ser lida inteira. Nenhuma das duas derruba
`0,084428`. As duas mudam o que «passou» significa.

## Achados

### Achado 1 — `maior` — a entrega afirma ausência sobre fonte do bundle, e a seção existe com título literal

**O que a entrega afirma.** §7.5:

> «`RES-T-091` não declara ambiente, e sem ambiente um tempo absoluto não é reproduzível —
> exatamente o que o papel §5 exige de um benchmark.»

E a oportunidade nº 2 de `outbox/propostas.md`, que a entrega encaminha, repete com a lista
explícita: *«`RES-T-091` não declara ambiente nenhum (maquina, compilador, flags, threads)»*.

**O que medi.** `bundle/arquivos/research/tarefas/T-091/outbox/resultado.md`, linhas 43–57,
tem uma seção cujo título é literalmente **`## 2. Instrumento e ambiente (papel §5)`**, e a
tabela dela declara os **quatro** itens nomeados como ausentes:

| item nomeado como ausente | o que `RES-T-091` §2 declara |
|---|---|
| máquina | `13th Gen Intel Core i5-13420H, 12 processadores lógicos` |
| compilador | `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0` |
| flags | `g++ -O2 -std=c++17 -o divap divergencia_ap.cpp` |
| threads | `1 (nenhum paralelismo no programa)` |

Comando: `sed -n '43,60p' bundle/arquivos/research/tarefas/T-091/outbox/resultado.md`.

**Por que isso não é um deslize de redação.** Confrontando com o ambiente que a própria
entrega declara em §4 — «g++ (MinGW-W64 x86_64-ucrt-posix-seh) **15.2.0**, Windows 11, **12
CPUs lógicas**» — os dois ambientes **coincidem** em toda a linha que `RES-T-091` declara:
mesma build do compilador, mesma contagem de núcleos lógicos, mesmas flags, mesma
invocação. A conclusão de §7.5 é obtida por eliminação — *«não é diferença de trabalho
computado, é ambiente»* — mas a eliminação corre contra um conjunto que a entrega leu como
vazio e que não está vazio. Com os dois ambientes declarados e iguais, o fator `10,6`
deixa de estar explicado por «ambiente» e passa a ser **anomalia não explicada**, que é uma
coisa diferente e mais interessante do que a entrega registrou.

Registro o alcance com honestidade: **isto não toca `0,084428`**. §7.5 é relato de anomalia,
e a decisão de rota de §3 **não** depende dele — ela se apoia nos `514,7 s` que esta rodada
mediu diretamente (`538,7 − 24,0`), sem precisar do tempo de `T-091`. Por isso o achado é
`maior` e não `bloqueante`: a conclusão sobrevive, com escopo menor que o declarado.

**Nota sobre a pergunta 9 do papel §2, e por que não escalei.** A pergunta 9 torna
bloqueante a afirmação de ausência feita sem o corpo lido, e proíbe rebaixá-la por ser
plausível. A anatomia aqui é a mesma — afirmação sobre um texto inteiro, contradita por um
título de seção — e é agravada pelo fato de a fonte estar **congelada no bundle**, isto é,
disponível por inteiro sem custo. Mas a pergunta 9 é escrita sobre **fonte externa** e corpo
de artigo, e esta é fonte interna. Não estico a regra para colher uma severidade maior:
aplico a tabela do papel §8, em que `bloqueante` exige que a conclusão não se sustente, e
ela se sustenta.

**Menor conserto.** Trocar as duas ocorrências (§7.5 e a oportunidade nº 2) por: *«`RES-T-091`
§2 declara máquina, compilador, flags e threads, e o ambiente desta rodada coincide com o
declarado em compilador e contagem de núcleos; o fator 10,6 sobre saída byte a byte idêntica
fica, portanto, sem causa identificada nas variáveis que as duas entregas declaram.»*
Nenhuma reexecução é necessária: os dois textos já estão no repositório e a comparação é de
leitura. **Já apliquei essa correção ao encaminhar a oportunidade** — ver `## Oportunidades`.

### Achado 2 — `maior` — a tolerância de 0,01 é maior que toda perturbação já medida nesta grandeza, inclusive uma medida a escala fixa

**O que a entrega afirma.** O título de `RES-T-092` — «diferença `0,000477`, **vinte vezes
dentro da banda de morte**» — e §6.1: *«a diferença é `0,0477` da tolerância, isto é, cabe
**20,96 vezes** dentro dela»*. §1 enquadra a hipótese como a fração ser *«propriedade
**estrutural** do par de implementações, e não da faixa»*.

**O que medi.** Duas contas, ambas a partir de números que já estão na entrega ou no bundle:

1. **poder do teste.** Com `f = 0,083951` e `n = 664579`, o desvio binomial é
   `sqrt(f(1-f)/n) = 0,000340`. A tolerância pré-registrada de `0,01` são **29,4 σ**. O
   efeito observado são **1,4 σ**. Um teste a 29 σ não separa «invariante de escala» de
   «deriva lenta»: uma deriva de 10 σ por década passaria com folga;
2. **a perturbação concorrente, e ela está no bundle.** `RC-T-091` Achado 2
   (`bundle/arquivos/research/revisoes/RC-T-091-*.md`, linhas 114–122) mede que, rodando a
   lógica de `FAST` **inalterada** com o representante de `eisenstein` no lugar do de
   `cornacchia`, `nenhum-candidato` cai de `6.589` para `6.478` — a **escala fixa**,
   `p <= 10^6`. Convertido para a grandeza do critério, `6479/78498 = 0,082537`, isto é
   `0,001414` de afastamento: **três vezes o efeito de escala que esta tarefa mediu**, e
   ainda dentro da tolerância.

Colocadas na mesma unidade, todas as perturbações já medidas nesta grandeza:

| perturbação | afastamento de `0,083951` | fonte |
|---|---|---|
| escala `10^6 → 10^7` (o que T-092 testou) | `0,000477` | esta entrega, §6.1 |
| posição na faixa, bandas disjuntas (Achado 3) | `0,001730` | derivado de `fracao_por_escala_10e7.txt` |
| **escolha de representante, a escala fixa** | **`0,001414`** | `RC-T-091` Achado 2, no bundle |
| **tolerância pré-registrada** | **`0,010000`** | `tarefa.md` |

**Por que é achado.** A entrega cita os números de `RC-T-091` em §8 e conclui corretamente
que *«a dependência de representante continua de pé... e não testada por mim»*. O que ela
não faz é a conversão acima — e sem ela, «cabe 20,96 vezes dentro» lê-se como margem
evidencial, quando a medição mostra um limiar mais largo que **qualquer** perturbação já
observada neste número, inclusive uma que não é de escala. «A cláusula não disparou» é
verdade; «a fração é propriedade estrutural do par, e não da faixa» é mais forte do que um
teste a 29 σ pode entregar.

Não estou reinterpretando o critério depois do resultado (papel §10): o critério passou e eu
o confirmo. Estou medindo **quanta informação** o «passou» carrega, que é a pergunta 4 do
papel §2 e a linha «a conclusão cabe no rigor declarado?» do papel §5. E não exijo
experimento novo como condição de parecer: as duas contas saem de números que já estão
dentro do bundle.

**Menor conserto.** Acrescentar a tabela de quatro linhas acima a §6.1 e trocar o enquadre de
§1/título por: *«a fração não se moveu mais que a tolerância entre as duas escalas; a
tolerância é 29,4 σ e é mais larga que a perturbação de representante medida por `RC-T-091` a
escala fixa, então este teste não distingue invariância de escala de dominância por escolha
de implementação.»* Zero reexecução.

### Achado 3 — `menor` — os nove cortes são prefixos aninhados, e média cumulativa não pode mostrar variação local

**O que a entrega afirma.** §6.2: *«Duas medições em duas escalas não distinguem "estável" de
"passou por aqui". Recortei a mesma grandeza em nove cortes»*, e conclui: *«a fração passeia
na banda `[0,083201 ; 0,084579]`... O afastamento máximo... é `0,000750`... Não há salto; há
oscilação de amplitude uma ordem de grandeza abaixo do que mataria a hipótese.»*

**O que medi.** Os nove cortes de `tabelas/fracao_por_escala_10e7.txt` são **cumulativos** —
`pi(corte)` bate com `pi` tabelado em cada linha, e a linha `1000000` devolve os `6590` de
`T-091`, o que só é possível se cada corte contém todos os anteriores. Uma média cumulativa
é dominada pelo prefixo e **não pode** exibir salto local por construção: é a propriedade
matemática do estimador, não uma propriedade dos dados. Diferenciando a mesma tabela em
bandas **disjuntas**:

| banda | primos na banda | DIVERGEM na banda | fração | afastamento |
|---|---:|---:|---:|---:|
| `(0, 10^5]` | 9592 | 809 | 0,084341 | +0,000390 |
| `(10^5, 2·10^5]` | 8392 | 690 | **0,082221** | **−0,001730** |
| `(2·10^5, 5·10^5]` | 23554 | 1957 | 0,083086 | −0,000865 |
| `(5·10^5, 10^6]` | 36960 | 3134 | 0,084794 | +0,000843 |
| `(10^6, 2·10^6]` | 70435 | 5978 | 0,084873 | +0,000922 |
| `(2·10^6, 3·10^6]` | 67883 | 5770 | 0,084999 | +0,001048 |
| `(3·10^6, 5·10^6]` | 131697 | 11122 | 0,084451 | +0,000500 |
| `(5·10^6, 7·10^6]` | 128135 | 10791 | 0,084216 | +0,000265 |
| `(7·10^6, 10^7]` | 187931 | 15858 | 0,084382 | +0,000431 |

O afastamento máximo real é **`0,001730`**, e não `0,000750`: a entrega subestima a variação
local por um fator **2,3**, e «uma ordem de grandeza abaixo» é, medido, **5,8 vezes** abaixo.

**Isto não derruba nada, e digo por quê:** nenhuma banda disjunta sai da tolerância, e a mais
afastada ainda cabe `5,8` vezes dentro dela. A conclusão sobrevive inteira; o que não
sobrevive é a frase sobre a *amplitude* da oscilação.

**Menor conserto.** Publicar a coluna de bandas disjuntas ao lado da cumulativa em §6.2 —
é subtração das linhas que já estão na tabela, sem reexecutar — e trocar «uma ordem de
grandeza abaixo» por «`5,8` vezes dentro da tolerância, medido em bandas disjuntas».

### Achado 4 — `menor` — §6.3 declara-se mais forte que §6.2 e tem menos resolução

O cabeçalho de §6.3 é *«A anatomia é a mesma, e isso é mais forte que a fração»*, e a
grandeza que ele chama estável — a taxa condicional `nenhum-candidato / não-inertes`,
`0,167958 → 0,168902` — está medida em **exatamente dois pontos**, enquanto a fração que ele
chama mais fraca tem nove. A afirmação de força está invertida em relação à resolução
disponível. Os dois pontos batem, e eu os recomputei (`6589/39230` e `56108/332193`, com
`39230 = 78498 − 39265 − 3` e `332193 = 664579 − 332383 − 3`) — o defeito é a comparação de
força, não o número.

**Menor conserto.** Trocar «mais forte que a fração» por «complementar à fração, medida em
dois pontos contra os nove dela».

## Explicação rival

**A alternativa mais barata.** Pela própria tabela de anatomia da entrega, a grandeza medida
é identicamente `nenhum-candidato(FAST) + balde 1`: `56108 + 1 = 56109` em `10^7` e
`6589 + 1 = 6590` em `10^6`, com `DETRENDED` contribuindo **zero** para esse caminho nas duas
escalas. A grandeza não é, portanto, uma discordância de duas vias entre dois motores — é a
**taxa de disparo de um ramo de uma implementação**, e ela fatora em

```
fração = (densidade de primos não inertes) × (taxa condicional do ramo)
```

O primeiro fator vale `0,500204` em `10^6` e `0,500141` em `10^7`. **A estabilidade desse
fator é o teorema de Dirichlet sobre primos em progressão aritmética, garantida a priori, e
não conteúdo empírico desta medição.** A explicação rival é, então: *metade da estabilidade
observada é teorema, e o que a rodada de fato mediu é a metade restante.*

**Ela foi excluída? Parcialmente, e o crédito é da entrega.** §6.3 isola exatamente o fator
não garantido — a taxa condicional sobre não-inertes, `0,167958 → 0,168902`, diferença
`0,000944` — que é a conta certa e é o que sobra depois de retirar Dirichlet. Isso desarma a
rival para *aquela* grandeza.

**O que sobrevive à exclusão.** O título, o critério de morte e a linha de §6.1 usam a fração
**bruta**, cuja estabilidade é metade teorema. O critério pré-registrado é, nessa medida,
em parte um teste de Dirichlet. Isto **não** é falta de quem executou — o critério veio na
`tarefa.md` e o papel §10 me proíbe de reinterpretá-lo depois do resultado —, mas é escopo
que o parecer tem de registrar: a grandeza que carrega o veredito não é a grandeza que §6.3
identifica como a informativa.

## O que não caiu

Esta é a parte longa, e é o resultado principal. Ataquei a entrega pelas dez perguntas do
papel §2 e por reexecução aritmética integral, e **a medição não cedeu em nenhum ponto**.

**Toda a aritmética recomputa, sem exceção.** Recomputei cada fração e cada razão publicada
contra os inteiros das tabelas congeladas: `6590/78498 = 0,083951`; `56109/664579 =
0,084428`; diferença `0,000477`; `0,01/0,000477 = 20,96`; `0,083951 × 664579 = 55792,1`, logo
`317` primos de excesso e `317/55792 = 0,00568`; `664579/78498 = 8,466`; `39265/78498 =
0,500204` e `332383/664579 = 0,500141`; `5677/78498 = 0,072320` e `47065/664579 = 0,070819`;
`sqrt(78498) = 280,1749` e `sqrt(664579) = 815,2171`; `538,7/50,8 = 10,6`;
`103,064871/35,314424 = 2,918` contra `sqrt(8,466) = 2,910`. **Nenhuma discrepância.**

**A anatomia fecha.** `276085 + 332383 + 56111 = 664579` para `FAST` e
`332193 + 332383 + 3 = 664579` para `DETRENDED`; `608470 + 56109 = 664579`;
`balde 1 + balde 2 = 1 + 56108 = 56109`. As somas dos cinco caminhos de falha de `OP-288`
conferem nas duas escalas (`2+1+56108 = 56111`; `2+1+0 = 3`).

**Os três controles que autorizam a rota 2 são reais, e eu os reproduzi:**

- **§5.1** — rodei o `diff` entre a saída congelada de `T-091` e
  `outbox/tabelas/saida_10e6_controle_congelado.txt`, normalizando CRLF com `tr -d` e
  removendo a linha `tempo total`, e a saída é **vazia**. O instrumento congelado de fato
  reproduz `T-091` byte a byte nesta máquina, exceto a linha de tempo;
- **§5.2** — o `diff` entre `saida_3e5_congelado.txt` e `saida_3e5_escala.txt` traz
  **exatamente** as duas linhas que a entrega declara a mais (`oraculo na Fase 2: LIGADO na
  faixa inteira` e `pi(10^7) n/a`) mais a de tempo. Nada mais. `ORA_MAX` ausente é de fato
  inerte;
- **§5.3** — as três configurações do oráculo em `10^6` imprimem a **mesma** linha,
  `DIVERGEM ... 6590   fracao 0.083951`. Conferi as três tabelas. Desligar o oráculo remove
  custo e não remove a medida — este é o controle que faz a rota 2 legítima em vez de
  conveniente, e ele existe.

**Ground truth apareceu no output** (papel §5), e não em prosa: `pi(10^4)`, `pi(10^5)`,
`pi(10^6)` e `pi(10^7)` conferidos contra tabela **dentro** de `saida_10e7.txt`, com o
programa abortando por `return 1` se qualquer uma falhar. As quatro passaram.

**A verificação cruzada interna é genuína.** A linha `1000000` da tabela por corte devolve
`6590` e `0.083951` — os números de `T-091` — a partir do recorte interno do run de `10^7`.
São dois caminhos independentes (dois processos em §5.1, um processo recortado em §6.2)
chegando ao mesmo inteiro.

**A afirmação sobre `p = 12721` está estabelecida, e não inferida.** Duvidei dela, porque a
`divergencias.csv` primo a primo foi excluída do bundle e §6.3 afirma «o mesmo único primo»
nas duas escalas. Mas a Fase 1 imprime `[!] balde-1 em p=12721` nas **duas** saídas, e a
Fase 2 conta `balde 1 ... 1` nas duas: com contagem 1 e um representante nomeado dentro da
faixa, o único é aquele. A dedução é válida sem os bytes excluídos.

**A pergunta 10 do papel §2 — a seleção de fontes — não produziu achado.** Li a tabela de
Exclusões inteira de `bundle/prova-contexto.md`, dez linhas, e perguntei de cada uma se a
conclusão sobreviveria à fonte estar dentro:

- `T-091/outbox/tabelas/divergencias.csv` — a exclusão é **neutralizada por medição**: a
  entrega regenerou o arquivo e o sha256 bateu com o pino (`d28c145f...`), e o único uso
  primo a primo que a entrega faz é o de `p=12721`, que se estabelece pelos agregados
  (acima). Sobrevive;
- `resultados_m2_ec_2026-05-14.md` e `LOG_PESQUISA.md` — são as duas metades de `OP-310`, e a
  entrega **recusa explicitamente** arbitrá-la em §8, corrigindo até a frase do próprio
  título da tarefa («a escala em que `m2_ec_detrended.cpp` de fato rodou») para a que a
  evidência sustenta («em `p <= 10^7`, a escala que o fonte compila»). A recusa é a resposta
  certa e está escrita. Sobrevive;
- `m2_ec_psiE.cpp`, `m2_ec_logdetrend.cpp`, as duas cópias vivas byte a byte idênticas,
  `propriedade.md`, `T-088/outbox/resultado.md` e `T-091/bundle/` — nenhuma mede a fração da
  Fase 2 por outro caminho, e nenhuma é precedente que tornasse o resultado não-inédito.

A exclusão que **teria** sido bloqueante — uma fonte que medisse a mesma coisa por outro
caminho — é `RC-T-091`, e ela **está dentro** do bundle. Foi de lá que tirei o Achado 2. A
montagem não escondeu o contraditório; a entrega é que não o converteu para a unidade do
critério.

**O gate de tautologia do papel §3 não se aplica, e digo por quê em vez de omitir:** a
entrega não propõe fórmula fechada para quantidade aritmética nenhuma. O objeto é uma
contagem de discordância entre duas implementações determinísticas sobre um conjunto fixo de
primos. Não há alvo a avaliar em `p` não-primo, e o critério de morte automático (polinômio
de grau baixo reproduzindo o alvo) não tem alvo. Registro a inaplicabilidade porque o papel
o torna obrigatório *antes de qualquer fórmula*, e o silêncio seria indistinguível de
esquecimento.

**O modelo nulo de §9 é argumentado corretamente.** Os pisos de «≥20 seeds» e «≥1 modelo
nulo» de fato não se aplicam a execução determinística sem semente; a entrega não os
contorna, ela explica por que não incidem, e §5.1/§6.2 verificam a determinação que a
explicação supõe.

**A honestidade da lacuna é ativa, não passiva, e é o melhor da entrega.** A Fase 4 não foi
medida em `10^7`, e o **programa imprime a ausência** em vez de um número. A alternativa
barata — acumular `S_r` com `ar = ad` — produziria um `mu_oraculo` que assume «`DETRENDED` é a
verdade», exatamente a suposição que o oráculo existe para não fazer. A entrega identifica
isso, recusa, e declara R2 em vez de R3 por causa disso. §7.2 vai na mesma direção: a
triplicação de `|dif de drift|/sqrt(pi(X))` é **desmontada como não-anomalia** pelo próprio
autor (`2,918` contra `sqrt(8,466) = 2,910`), para que ninguém a leia como achado.
§7.1 reporta a troca de sinal de `mu_detrended` e recusa interpretá-la, registrando que os
dois valores estão abaixo do ruído esperado. Reportar antes de interpretar, aqui, foi feito.

**§8 é exato.** Conferi item a item a lista de «o que este resultado não diz», inclusive a
citação dos números de `RC-T-091` (`6.589 → 6.478`, `0,12853071 → 0,11828358`), que está
correta e com a atribuição certa.

## Oportunidades

Decidi nesta mesma rodada, no papel de `revisor-critico` (papel §12), as seis propostas de
`outbox/propostas.md` (`decidido_por: agente-1`, `decididas: 6`). As duas propostas de
**tarefa** foram recusadas **pela ferramenta** por `OP-378` (congelamento de pesquisa nova),
e não por mérito meu. Das quatro oportunidades, registrei três e roteei uma para uma
oportunidade que já existia:

| proposta | destino | por quê |
|---|---|---|
| nº 1 — claim lease vence durante experimento legítimo | **`OP-426`** (já aberta) | não criei duplicata: `OP-426` já mede que a lease expira no meio do trabalho, que **nada a renova** durante a execução, e que `lease.js acquire` é a saída. É exatamente o escopo corrigido |
| nº 2 — `50,8 s` contra `538,7 s` | **`OP-436`** (criada) | premissa corrigida pelo Achado 1 |
| nº 3 — pinos de sha256 em CRLF | **`OP-437`** (criada) | medição reconferida por mim antes de propagar |
| nº 4 — contador `6 → 8` | **`OP-438`** (criada) | inteiros reconferidos contra as duas tabelas |

**Sobre a nº 1 — não criei oportunidade nova, e isso é decisão.** O executor a marcou como
urgente e como travando `T-092`. Duas coisas a esvaziaram antes de mim: o adendo §10.1 de
`agente-2`, que **readquiriu a lease** e transicionou a tarefa, provando por execução que a
reaquisição existe; e `OP-426`, aberta, que já registra o defeito no escopo estreito e
correto (*falta renovação*, não *falta reaquisição*). Criar uma quinta oportunidade sobre o
mesmo mecanismo encheria a fila com o achado já registrado. Registro aqui o roteamento para
que a decisão não fique silenciosa.

**A nº 2 foi registrada com a premissa corrigida pelo Achado 1.** O executor a escreveu como
*«`RES-T-091` não declara ambiente nenhum»*; isso é falso, e registrá-la verbatim propagaria
o defeito para a fila. `OP-436` registra o que **está** medido: os dois ambientes são
declarados, coincidem em compilador e contagem de núcleos, e o fator `10,6` fica **sem causa
identificada** — forma mais forte que a original, porque exclui a explicação barata em vez de
supô-la. `OP-436` também cita `OP-389`, que mede a mesma anatomia (`2,20x`, execução
determinística, mesma máquina) e nomeia contenção de CPU por agenda concorrente: uma causa
que `T-092` §7.5 não considerou.

Nada aqui promove claim, e nada aqui arbitra `C-013`, `OP-310`, `OP-288`, `OP-152` ou
`OP-329`. A transição de `em_revisao` não é minha: o papel §10 me proíbe de anexar transição
canônica, e o rito é do `revisor-integrador`.
