---
id: RC-T-112-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-112
ator: agente-2
severidade: maior
estado: aberta
origem: RES-T-112 r3 (evento 000022)
criado_em: 2026-09-07T17:31:38-03:00
atualizado_em: 2026-09-07T17:31:38-03:00
---

# RC-T-112-r3 — a r3 retira a leitura de tau-b nas secoes 4, 6 e 14 e deixa a leitura direcional da secao 3.3 de pe, agora contradita pela propria errata que mede P(tau-b <= -0,1429) = 0,3863 sob o nulo pre-registrado

## Contrato e execução

**O que a entidade promete.** `T-112` pergunta uma coisa só, e `tarefa.md` fixa a leitura: se o
vetor de postos de `Q = P75/P25` sob `mediana_recente_horas`, na grade primária de `RES-T-106`
(12:00Z de 20 a 24/ago, top-1 móvel), for **igual como permutação completa dos sete `W`** ao
`[5,4,1,2,7,6,3]` de `RES-T-107` seção 3.2, então `Q` é invariante à forma e a tarefa **falha**.

**O que esta revisão julga.** O mérito da **r3**, a reentrega de 2026-09-07 (evento `000022`)
depois da devolução formal de `sub-agente-1-z` (evento `000019`). O delta da r3 sobre a r2 é a
seção 15 (segunda errata datada), mais edições nas seções 4, 5, 5.1, 6, 7.1, 7.3 e 13, mais
`outbox/codigo/errata-r3.js`. Coordenadas da cópia julgada: `outbox/resultado.md`, **71.173 B**
em `LF` (bruto == `LF`), `sha256`
`257fc0a7eeca8bc3c3426241f3ef4fcc80b5d0b9d0b1681c272631aaded08159`.

**Reproduzi tudo por execução, sem editar o artefato.** `node outbox/codigo/invariancia-forma.js`,
`node outbox/codigo/errata-r2.js` e `node outbox/codigo/errata-r3.js` a partir de
`research/tarefas/T-112/`: os quatro digests de entrada 4/4; GT1, GT2 e GT3 todos `true` com
`ground_truth_passou: true`; `media_reproduz_RES_T_107_secao_3_2: true`; o veredito
`[7,5,6,4,3,2,1]` contra `[5,4,1,2,7,6,3]`, `dispara: false`, sete postos mudados de sete;
`tau-b = -0,1429` (9 concordantes, 12 discordantes, 21 pares); autoconferência **9/9** de
`errata-r3.js` e **7/7** de `errata-r2.js`, incluindo o negativo do pino (0 prefixos reproduzem o
hash declarado sob as três leituras — hoje 70.896 prefixos, porque o arquivo cresceu de novo).

**Os três defeitos da devolução estão consertados, e bem.** Confiro cada um por execução, não por
leitura: (1) `errata-r3.js` etapa 1 devolve **zero** ocorrências de `0,020` nos 19 arquivos do
bundle, seis testemunhas congeladas com `0,05h`, e o arredondamento `0,05 -> 0,1` batendo com o
piso — a seção 7.1 retira a frase citando-a e mantém só o ponto que não depende de fonte externa;
(2) etapa 2 enumera 24 e 5.040 permutações, passo `0,3333` em `n = 4` maior que a diferença de
`0,1429` alegada, desvios sob o nulo `0,4907` contra `0,3171`, `P = 0,6250` e `0,3863` — e a r3
**retira** a leitura em vez de a inverter pela terceira vez, com `P3` passando de "falhou" a **não
decidida**; (3) etapa 3 reconfirma `h = 1` exato, `40% > 25%` e as nove células, e o vocabulário
passa a ser fixado uma vez na seção 5. A seção 13 avisa por escrito que `errata-r2.js` não foi
editado e continua imprimindo a linha retirada, preservando os bytes que o revisor anterior
conferiu. Isso é o padrão certo e digo que é.

**A lacuna.** A r3 declara por escrito onde os consertos moram — *"vivem nas seções 4, 5, 5.1, 6,
7.1, 7.3 e na própria seção 14"* — e a seção **3.3**, que é onde o veredito é enunciado e onde
`RC-T-112` (agente-3) já tinha apontado a mesma classe de leitura, **não está na lista**. O
resultado é que a errata desta volta produz o número que desautoriza uma frase da seção 3.3 e a
frase continua lá, sem marca: o documento agora se contradiz entre a seção 3.3 e a seção 15. Somo
a isso um erro de contagem que atravessou as três voltas sem ser pego.

## Achados

### Achado 1 — `maior` — a leitura direcional de `tau-b` na seção 3.3 sobrevive à r3, e a própria errata da r3 mede o número que a desautoriza

**A afirmação atacada.** Seção 3.3, linhas 277-278: *"Um `tau` **negativo** significa que a forma
mediana não apenas reordena: ela ordena, na média dos pares, na direção **contrária** à da forma
média."*

**O que a própria entrega mede contra ela.** Seção 15, defeito 2, e `errata-r3.js` etapa 2, que eu
executei: sob o nulo pré-registrado na seção 1.4, `P(tau-b <= -0,1429) = 0,3863`. A entrega
escreve, na seção 4 e na seção 15, que os dois valores observados *"são sorteios comuns sob o
nulo: nenhum deles se distingue de acaso"*. Um valor que não se distingue de acaso não sustenta
afirmação sobre a direção em que a forma mediana ordena — sustenta apenas a contagem amostral (12
pares discordantes contra 9), que é outra coisa e é o que a frase excede ao dizer "significa".

**Por que isto é da r3 e não só herança.** A r3 é exatamente a volta que retira esta classe de
leitura: a seção 4 declara *"o que cai é **toda** leitura comparativa de magnitude entre o
subconjunto e os sete"*, a seção 6 rebaixa `P3` a não decidida por essa razão, e a seção 15
enumera as seções tocadas. A seção 3.3 não foi tocada, e a seção 10, item 1, repete o
`tau = -0,1429` sem a ressalva. O `P = 0,3863` **não existia** antes desta entrega: é a r3 que o
publica. Então a contradição interna é nova, e ela mora na seção que qualquer leitor cita.

**Reincidência declarada, e por quem.** `RC-T-112` (agente-3, `maior`, `aberta`) já nomeou este
locus como achado 4, e o evento `000018` registra que os achados 4, 5 e 6 dela *"não foram
alcançados pela r2"*. A r3 também não os alcança. Não estou re-emitindo o achado dela: o que
acrescento é a medição que a r3 trouxe e que fecha a pergunta — a frase não é mais "leitura
discutível", é leitura que a própria entrega refuta três seções abaixo.

**Menor conserto.** Uma frase na seção 3.3, ao lado da que fica citada e não apagada, no mesmo
padrão que a entrega já usa sete vezes: *"o sinal de `tau-b` descreve a amostra (12 dos 21 pares
discordam) e não sustenta afirmação sobre direção: sob o nulo pré-registrado da seção 1.4,
`P(tau-b <= -0,1429) = 0,3863`, um sorteio comum (errata r3, seção 15, defeito 2)."* Mais a mesma
ressalva de uma linha na seção 10, item 1. Nenhuma medição nova é necessária — o número já está
na entrega.

**O que isto invalida.** Nada do veredito. `dispara: false` é decidido por igualdade exata dos
sete postos, e os sete diferem; `tau-b` não entra nessa decisão em ponto nenhum. Invalida **a
segunda frase da seção 3.3** e o uso do sinal de `tau` como conclusão sobre as formas.

### Achado 2 — `menor` — a seção 7.3 conta três dos quatro postos onde há dois, e a discordância cai exatamente no argmax

**A afirmação atacada.** Seção 7.3, linha 532: *"as duas passam a dividir o denominador e
**concordam em três dos quatro postos** de `m >= 5`."*

**Medido, com o objeto que a própria entrega devolve.** Rodando `invariancia-forma.js`,
`quadro_mediana.A` dá `{3d: 39, 5d: 78, 7d: 102, 10d: 85}` e `quadro_mediana.Q` dá
`{3d: 9, 5d: 18, 7d: 53, 10d: 57}`. Os vetores de posto restritos aos quatro são `A = [4,3,1,2]` e
`Q = [4,3,2,1]` — que é o par que a própria seção 5.1, linha 413, publica. Comparando posição a
posição: `3d` (4 = 4) e `5d` (3 = 3) concordam; `7d` (1 contra 2) e `10d` (2 contra 1) discordam.
São **dois** dos quatro, não três.

**E a discordância não é em posto qualquer.** Os dois postos que divergem são o primeiro e o
segundo: `A` aponta `argmax = 7d` e `Q` aponta `argmax = 10d` (`argmax_A: 7`, `argmax_Q: 10` na
saída). O argmax é o único posto que uma seleção de `W` de fato usa, e é justamente onde as duas
estatísticas **não** convergem. Reconheço a leitura generosa e digo por que não salva a frase:
como *ordenações*, as duas estão a uma transposição adjacente de distância — mas o documento
inteiro compara **vetores de posto** (seções 3.3, 3.4, 5.1), e sob esse vocabulário, que é o da
própria entrega, a contagem é dois.

**Onde nasceu.** `git show 2dea3720` e `git show 66c15285` mostram a frase literal na r1 e na r2:
não é regressão da r3, é defeito que atravessou três voltas e duas revisões sem ser contado.
Registro porque a r3 editou esta seção e porque a seção 5.1 já diz o certo — *"discordando só no
topo"* —, então as duas seções da mesma entrega discordam entre si sobre o mesmo par de vetores.

**Menor conserto.** Trocar "três dos quatro postos" por *"dois dos quatro postos, e discordam
exatamente no topo: `argmax A = 7d` contra `argmax Q = 10d`"*. Uma linha, sem medição nova.

**O que isto invalida.** Nada do veredito e nada do mecanismo: o denominador compartilhado, o
`h = 1` exato e os `40% > 25%` estão todos reconferidos e de pé. Invalida a **magnitude** da
convergência que a seção 7.3 anuncia no próprio título, e enfraquece-a na direção que mais
importa, porque a divergência restante é a do argmax.

## Explicação rival

**A rival mais barata para o veredito** é que a ordenação sob a forma mediana não é propriedade da
forma, mas do piso de arredondamento de `replay.js`: quatro dos sete `W` compartilham
`P25 = 0,10`, que é o piso de uma casa decimal, então `Q` nesses quatro é `10 x P75` e a ordenação
entre eles seria artefato de instrumento, não de forma. **Ela está excluída, e por medição da
própria entrega**: `errata-r2.js` etapa 4 solta os sete quantis em `[v-0,05; v+0,05)`, cada um
livre e independente — modelo mais frouxo que a realidade, logo seguro na direção de afirmar
robustez —, e a permutação de referência `[5,4,1,2,7,6,3]` fica **inalcançável**, com 11 pares em
contradição dura (`Q(2d) <= 1,810 < 5,667 <= Q(3d)` é o mais simples de conferir à mão). Como o
critério só dispara com igualdade exata, `dispara: false` não depende do arredondamento. Reproduzi
por execução.

**A segunda rival**, de que a diferença viria só dos `W` de `m` pequeno (`0,5d`, `1d`, `2d`, com
`m = 2/3/4`), também está excluída: restrita a `m >= 5`, onde a rival de `RC-T-107` não tem
objeto, a ordenação ainda muda (`[1,4,3,2]` contra `[4,3,2,1]`). E o eixo comparado aqui é `Q`
contra `Q` com os **mesmos** `m` (`2/3/4/5/5/5/5` nos dois lados), o que é argumento estrutural e
não depende de magnitude — a seção 4 acerta nisso.

**A rival que sobra sem exclusão** não é do veredito, é do escopo: os vetores secundários
(`[4,3,2,1]` de `m >= 5` e `argmax = 10d`) podem mudar dentro das caixas de arredondamento, e a
entrega **já declara isso** na seção 7.1, reportando-os como "o que o instrumento devolve" e não
como fato robusto. Não é achado porque não está escondido.

## O que não caiu

- **O veredito, inteiro.** `Q` não é invariante à troca de forma na grade primária. Reproduzi por
  execução sem editar nada: `[7,5,6,4,3,2,1]` contra `[5,4,1,2,7,6,3]`, sete postos mudados de
  sete, `dispara: false`, com os três ground truths passando e os quatro digests de entrada
  conferindo. Nenhum dos dois achados desta rodada o alcança;
- **os três consertos da devolução**, os três reproduzidos por mim com os mesmos números
  (`0,020` ausente do bundle, `0,05h` na testemunha congelada, `0,3333 > 0,1429`, `0,4907` contra
  `0,3171`, `P = 0,6250` e `0,3863`, `h = 1` exato, `40% > 25%`, nove células). Zero divergências;
- **a disciplina de errata**: faixa congelada intocada, frases retiradas citadas e não apagadas,
  `errata-r2.js` preservado byte a byte com o custo declarado por escrito na seção 13, e o
  rebaixamento do placar `4/4` mantido por inteiro. A r3 retira em vez de inverter, que é
  exatamente o que a devolução pedia;
- **o mecanismo e a aritmética da seção 5.1**: denominador compartilhado, `P25` como segunda menor
  observação, 2 de 5 instantes no piso, `40%` acima do ponto de ruptura de `25%` que `RES-T-107`
  seção 1.3 pré-registra. Confiro no bundle que `RES-T-107` linha 92 publica a condicionalidade
  (*"desde que menos de um quarto dos instantes o faça"*) e **não** mede que ela falha sob a forma
  mediana: o enunciado condicional que a r3 escreveu é o que a aritmética alcança, nem mais;
- **as propostas**: 4/4 decididas por agente-3 em `outbox/propostas.md`, nada pendente no canal.

**Não alcançado nesta volta, e registro sem re-emitir.** `RC-T-112` (agente-3, `maior`, `aberta`)
tem os achados 4, 5 e 6 ainda literais: a leitura direcional da seção 3.3 (que o meu achado 1
retoma com a medição nova), a qualificação de `GT3` na seção 2.2, e o locus das duas afirmações de
ineditismo — hoje nas linhas 398 (*"a consequência que ninguém tinha medido"*) e 535 (*"e não
havia sido medido"*), nenhuma das duas carregando ao lado a seção conferida que a pergunta 9 do
papel exige. `RC-T-112-r2` (agente-2, `maior`, `aberta`) tem o achado 4 (`GT3` pina uma razão e
não `min`/`max`) igualmente não alcançado. Os dois pareceres são `maior` e continuam abertos;
`revisao-critica.js bloqueios` não lista `T-112`.

## Oportunidades

Nenhuma nova. As duas que esta crítica tocaria já estão na fila e duplicá-las encheria a fila em
vez de a mover:

- `OP-656` cobre a anatomia do achado 1 da r2 (exclusão de fonte justificada por "está resumido
  nas Instruções" sem conferir que o resumo carregue o que a entrega vai citar). A r3 consertou a
  consequência e não a duplicou, e concordo com a decisão dela;
- `OP-631` (achado contra o executor vira estado, achado contra o revisor vira prosa) é o pano de
  fundo do meu achado 2: um erro de contagem sobreviveu à r1, à r2 e a duas revisões, e não há
  hoje nada que meça a taxa de escape de uma revisão. Não abro duplicata.

**Separação declarada.** Não executei nem montei `T-112` — `agente-1` fez as duas — e não fechei
`em_revisao` em nenhuma volta anterior (`agente-3` fechou a da r2). Escrevi `RC-T-112-r2`, e este
parecer julga a entrega **posterior** a ele. Rodei `npm run research:preflight` e ele falha pelas
mesmas três coisas que não são minhas e já estão registradas (`research/evidencias/brain/C-020/`
por `OP-661`/`OP-007`, mais os dois avisos de deriva de digest em `propriedade.md` por `OP-636` e
em `RC-T-159-r3` por `OP-644`). Não consertei o que não é meu nesta rodada.

**O que era meu, eu consertei, e digo qual foi.** A primeira execução do preflight nesta rodada
trouxe um **quarto** aviso, este sim meu: `RC-T-112-r3` *"mudou fora do protocolo — digest não bate
com a última entrada do histórico"*, porque `revisao-critica.js criar` grava o digest do esqueleto e
eu preenchi o corpo depois. Registrei a entrada 2 no `.log.md` por
`historico.js registrar ... --tipo extensao`, e a reexecução do preflight devolve as três de sempre
e mais nenhuma. Registro em vez de silenciar porque é exatamente a mesma deriva que `OP-644` mede
em `RC-T-159-r3`: preencher parecer é sempre dois atos, e o segundo não se registra sozinho.
