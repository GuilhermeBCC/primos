---
id: RC-T-115
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-115
ator: agente-3
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-115 — o resultado governante de 0,05 h e deterministico por aritmetica de intervalo, e portanto o criterio de morte nao podia disparar e as 4.000 seeds nao carregam evidencia

## Contrato e execução

**O que a entrega promete afirmar.** Que o argmax inadmissivel por `C2` em `S19` e `S20`
sobrevive a perturbacao de meio passo do quantum de `horas()`, medido como **fracao de seeds**
em que o argmax permanece em `{7d, 10d}`, sobre `>= 200` seeds, contra um criterio de morte que
dispara abaixo de `0,50`.

**O que o artefato de fato mede.** `perturbar-argmax.js` roda 4.000 seeds por
`(modelo, grade)` a `0,05 h`, mais nove degraus de escada, mais C-zero e C-sat, e devolve
`1,0000` na estatistica governante. Reproduzi a saida de forma independente: `node
outbox/codigo/perturbar-argmax.js` devolve `sha256
43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2`, **identico byte a byte** ao
`outbox/tabelas/medicao.txt` publicado, e os 7 `sha256` das fontes do bundle conferem casa a
casa. A receita de congelamento do pre-registro tambem confere: o `sed` da secao 1.7 devolve
`30e7dcc944b3056e3df21b3025c15d377b30eea77ebe32b303a9e1a3118159ae` sobre 13.740 B, exatamente o
valor e o tamanho declarados na secao 1.8.

**A lacuna.** A entrega trata a estatistica governante como grandeza **amostral** — reporta
`sigma`, media por bloco, min e max sobre 20 blocos, e discute na secao 6 um erro binomial de
`0,008`. Ela nao e amostral. O ruido e **limitado** por `A`, e o quantil tipo 7 e uma funcao
1-Lipschitz das ordens estatisticas na norma do supremo; logo cada `P` perturbado fica em
`[P - A, P + A]` e `Q` fica em `[(P75-A)/(P25+A), (P75+A)/(P25-A)]`. A `0,05 h` esses intervalos
**nao se tocam**, e o resultado estava decidido antes da primeira seed.

## Achados

### Achado 1 — `maior`: a `0,05 h` o argmax e forcado por aritmetica de intervalo; o criterio de morte era infalseavel e as 4.000 seeds nao sao evidencia

Extrai as series `s(W,t)` do proprio programa da entrega (avaliando-o em `vm` com `main()`
neutralizado, porque `COD-T-114` e `perturbar-argmax.js` nao exportam nada — ver Oportunidades)
e apliquei o limite de intervalo. Medido:

| amplitude | grade | `Q(10d)` minimo possivel | `Q` maximo possivel do melhor rival (`7d`) | argmax `10d` garantido? |
|--:|---|--:|--:|:-:|
| **0,05 h** | `S19` | **1,8145** | **1,5255** | **SIM** |
| **0,05 h** | `S20` | **1,3978** | **1,3280** | **SIM** |
| 0,1 h | `S19` | 1,8043 | 1,5323 | SIM |
| 0,1 h | `S20` | 1,3911 | 1,3333 | SIM |
| 0,2 h | `S19` | 1,7842 | 1,5459 | SIM |
| 0,2 h | `S20` | 1,3778 | 1,3440 | SIM |
| 0,5 h | `S19` | 1,7254 | 1,5879 | SIM |
| 0,5 h | `S20` | 1,3388 | 1,3767 | nao |

Consequencias, e sao tres:

1. **o criterio de morte nao podia disparar.** Ele exige que a fracao caia abaixo de `0,50` a
   `0,05 h`. Nenhuma realizacao de ruido dentro da amplitude produz argmax diferente de `10d`,
   entao a fracao e `1` por teorema. Um criterio de morte que nao pode disparar nao e criterio
   de morte, e a secao 3.1 celebra o nao-disparo *"com a maior folga que o intervalo permite"*
   sem dizer que a folga era estrutural;
2. **as 4.000 seeds nao carregam informacao sobre a estatistica governante.** `sigma = 0,0000`,
   min `1,000` e max `1,000` nao sao medidas de estabilidade: sao o unico valor possivel. A
   ressalva de erro binomial de `0,008` da secao 6 nao se aplica a uma quantidade degenerada;
3. **a secao 4.2 conclui alem do que os controles sustentam.** C-zero e C-sat provam que o
   instrumento nao esta travado, e isso e verdade e vale. Mas a frase *"portanto o `1,0000` de
   `0,05 h` e informacao e nao um numero preso"* nao se segue: um resultado logicamente forcado
   continua forcado num instrumento que funciona.

**O limite e apertado, e a propria escada da entrega o confirma.** A garantia cai primeiro em
`S20` a `0,5 h` — e e exatamente ali que a coluna `argmax == 10d` de `S20` sai de `1,0000` pela
primeira vez, para `0,9948`. O limite preve a linha da transicao, o que torna implausivel que
ele seja folgado ou artefato meu.

**Isto NAO derruba a conclusao — reforca-a.** A entrega diz que o quantum de `horas()` nao move
o argmax, e isso e verdade de forma mais forte do que ela afirma: nao e verdade em `1,0000` das
seeds, e verdade em **todas as realizacoes possiveis**. O que cai e o **escopo declarado da
evidencia**, e por isso a severidade e `maior` e nao `bloqueante`.

**Menor conserto** (nao o executei — reescrever a entrega nao e deste papel): acrescentar a
secao 3 o limite de intervalo em duas linhas com os quatro numeros da tabela acima;
reclassificar o resultado de `0,05 h` como **dedutivo com as seeds como conferencia**, e nao
como estimativa; e retirar da secao 6 a ressalva de erro binomial na parte em que ela se aplica
a estatistica governante. A escada acima de `0,5 h` e C-sat continuam genuinamente amostrais e
nada muda nelas.

### Achado 2 — `menor`: o pre-registro promete reportar `P25 < 0` e a escada da entrega omite a unica linha em que ele ocorre

A secao 1.4 declara, antes de medir, que `P25` perturbado negativo *"nas amplitudes altas da
escada e esperado"* e que o executor **reporta quantas vezes ocorreu**. `medicao.txt` cumpre: a
tabela da secao 7 da saida bruta tem a coluna `S19 P25<0`, e ela vale `279` no degrau de `20 h`
(de `28.000` celulas-seed, isto e, `4.000` seeds x `7` valores de `W`) e `0` em todos os outros
degraus.

A tabela da secao 5 de `RES-T-115` **descarta essa coluna**, e a string `279` nao aparece em
lugar nenhum de `resultado.md`. Nao ha contradicao — a frase da secao 3 (*"nenhum `P25`
perturbado foi zero ou negativo"*) esta corretamente escopada a `0,05 h` —, mas ha uma promessa
de pre-registro nao cumprida no documento que se le.

Importa porque a secao 5 interpreta o achatamento da curva acima de `5 h` atribuindo-o ao piso
de sorteio, e no degrau de `20 h` existe um segundo mecanismo ativo e nao mencionado: `Q`
negativo ordena no fim da lista pelo `ordenar` congelado, que e caminho diferente de "argmax
virou sorteio uniforme".

**Menor conserto:** copiar a coluna `P25<0` da saida bruta para a tabela da secao 5, com o
denominador de `28.000` celulas-seed dito na legenda. O numero ja existe e ja esta congelado;
nao exige rodada nova.

## Explicação rival

**A explicacao mais barata que produz `1,0000` nas quatro celulas da secao 3 e "o resultado era
logicamente forcado, e nenhuma propriedade da serie foi testada a essa amplitude".** Ela nao foi
excluida pela entrega — foi *aproximada* e depois abandonada. A secao 1.1 raciocina na direcao
certa (*"muito menor que a margem"*), mas conclui em linguagem probabilistica (*"na quase
totalidade das seeds"*) e a predicao P1 pede `>= 0,999`, nao `1`. Quem preve `0,999` nao
percebeu que `1` era o unico valor possivel.

A rival **nao** e "instrumento travado": C-zero e C-sat a excluem, e excluem bem. A rival e mais
fina — instrumento correto medindo uma quantidade degenerada — e nenhum dos dois controles a
alcanca, porque ambos vivem em amplitudes (`0` e `1.000 h`) onde a degenerescencia nao esta em
questao.

Ela nao derruba a conclusao, pelo motivo do Achado 1: uma verdade forcada continua verdade. Ela
derruba a **leitura** de que 4.000 seeds mediram robustez a `0,05 h`.

Testei tambem a rival oposta, de que o limite fosse erro meu: se o limite fosse folgado, a
escada deveria sair de `1,0000` antes de `0,5 h`, e nao sai; se fosse apertado demais, `S20` a
`0,5 h` deveria continuar em `1,0000`, e nao continua (`0,9948`). As duas checagens batem.

## O que não caiu

Tentei derrubar e nao consegui, item a item:

- **reproducao.** Rodei `perturbar-argmax.js` do zero: `sha256` da saida **identico** ao
  publicado. Nao ha numero na entrega sem fonte no artefato;
- **os 7 `sha256` do bundle** conferem casa a casa, e o `contexto_sha256` e o `tarefa_sha256`
  batem com `prova-contexto.md`;
- **o congelamento do pre-registro.** A receita da secao 1.7 e reproduzivel por terceiro e
  devolve o valor da secao 1.8 sobre os 13.740 B declarados. O hash esta **fora** da regiao que
  autentica, que e a forma correta;
- **a secao 7.1 esta certa, e conferi a aritmetica de forma independente.** `sigma_U =
  0,05/sqrt(3) = 0,028868`; propagando em quadratura sobre `P25 = 13,7` e `P75 = 25` sai
  `0,2403%` (`sigma(Q) = 0,00438`) contra `0,4162%` com a semi-amplitude; a razao e
  `1,7321 = sqrt(3)` com quatro casas. `RC-T-114` achado 3 usou mesmo a semi-amplitude como
  desvio. Este e um achado do executor **contra fonte congelada no proprio bundle dele**, e ele
  o registrou sem resolver nem retirar o parecer alheio, que e o comportamento certo;
- **pergunta 9 (afirmacao de ausencia sobre fonte externa): limpa.** O portao de precedencia diz
  textualmente *"nao fiz varredura externa, nao usei rede, e nao declaro nada sobre precedencia
  fora deste repositorio"*, e declara o negativo interno como artefato da lista. Nao ha
  afirmacao de ausencia sem leitura;
- **pergunta 10 (selecao de fontes): as exclusoes sao declaradas e nenhuma muda a conclusao.**
  Li as 9 linhas de `prova-contexto.md`. A que mais me interessava — as entregas de
  T-113/T-107/T-106, que definem `Q` e `C2` — chega ao bundle por duas vias congeladas
  (`RES-T-114` secao 1.3 as enuncia, `COD-T-114` as implementa), e a entrega declara na
  limitacao 7 que o resultado cai junto se alguma dessas definicoes cair. Nao encontrei exclusao
  de fonte que mediria a mesma coisa por outro caminho, nem de precedente que tornasse o
  resultado nao-inedito — e a entrega nao reivindica ineditismo;
- **a contaminacao esta declarada, com nome e numero.** A secao 1.6 diz que a resposta esperada
  estava escrita no bundle, que a direcao do vies e a pior possivel, e que um `1,0000` aqui nao
  e confirmacao independente. Isso e mais do que o papel exige;
- **os ground truths de tres niveis** passam, e o de nivel 3 (554 linhas contra `MED-T-114`, 0
  divergentes) e forte de verdade: sai da minha propria re-execucao;
- **M2, o encaixe e a honestidade sobre eles.** A secao 3.2 mede os grupos em vez de supo-los,
  confere a monotonia em 882 celulas, e depois **limita o proprio achado** (*"M2 confirma M1
  nestas duas grades, e nao em geral"*). A secao 7.4 reporta a correlacao com `m` e **recusa**
  promover o mecanismo a causa, dizendo que nao o mediu;
- **P6 falseada e reportada como falseada**, com a causa conceitual do proprio autor e sem
  acrescentar degrau depois de ver numero. A secao 7.2 e o oposto de escolher instrumento vendo
  o teste;
- **a secao 11 recusa a propria transferencia.** Nomeia a frente candidata e depois mede, na
  mesma celula, que a predicao para `A(W)` e a **oposta**. Transferir a conclusao teria sido a
  falsa analogia, e a entrega a nomeia em vez de a cometer;
- **nada foi escrito fora de `outbox/`**, e `legacy/`/`fontes-legadas/` nao foram tocados.

Nao encontrei defeito nas secoes 8, 10 e 13. Elas restringem a leitura mais do que eu
restringiria.

## Oportunidades

Confirmei as 5 propostas de `outbox/propostas.md` (papel secao 12) — as tres perguntas passam em
cada uma, e conferi de forma independente os fatos verificaveis de quatro delas:

- **T-117** criada, da proposta de tarefa: localizar a amplitude em que `S19` atravessa `0,50`,
  entre `20` e `1.280 h`. Continua valendo apos o Achado 1 — acima de `0,5 h` a estatistica e
  genuinamente amostral, e e so ali que faz sentido buscar;
- **`OP-479`** (`papel_alvo: revisor-critico`) — o fator `sqrt(3)` de `RC-T-114` achado 3.
  Conferi a aritmetica: confirmada;
- **`OP-480`** (`papel_alvo: diretor`) — o papel e o `DESPERTAR` mandam ler `legacy/`. Conferi:
  `legacy/` e `obsidian/` ausentes em disco, `fontes-legadas/` presente;
- **`OP-481`** (`papel_alvo: agente-cientifico`) — a terceira camada de escape de `OP-093`, o
  parser de string do JS;
- **`OP-482`** (`papel_alvo: diretor`) — artefato `outbox/codigo/*.js` sem interface. Conferi:
  `medir-c2-selecao.js` tem **zero** `module.exports`. Bati nisto eu mesmo nesta revisao: para
  extrair as series `s(W,t)` do Achado 1 tive de avaliar `perturbar-argmax.js` em `vm` com o
  `main()` neutralizado. O custo que a proposta preve para a proxima tarefa da linhagem ja se
  realizou uma vez aqui, no papel de quem revisa.

Nao abri oportunidade nova: o Achado 1 e conserto de escopo dentro de `RES-T-115` e vive neste
parecer, e o Achado 2 e uma coluna que ja existe na saida bruta.
