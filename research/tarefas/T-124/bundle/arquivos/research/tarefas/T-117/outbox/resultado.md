---
id: RES-T-117
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-117
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RES-T-117 — achar a amplitude em que a inadmissibilidade do argmax de `S19` atravessa `0,50`, que a escada de T-115 nao alcancou

## 0. Aceite do bundle (papel, secao 1)

Conferi as seis condicoes de recusa **antes** de tocar em dado, e nenhuma disparou:

| condicao de recusa | conferido |
|---|---|
| digest do bundle nao confere | `bundle:efa10c84-bd5e-432e-b8c6-7b1b98d90012`, 11 fontes, `398.636 B` totais, limite `1.000.000 B`. `contexto_sha256 a2ef0cc54c83e63482ad4233cbd34449deac5c9932c65c8324d8d42508a0ae30` sobre `bundle/contexto.md` (290.849 B); `tarefa_sha256 aa67eb963a84403d4be706a4e6514459cb4f03fde5b73b3f10f1508f30b42d8c`. Os 11 `sha256` de `prova-contexto.md` conferem casa a casa em disco — o programa desta entrega reconfere cinco deles em memoria (secao 2) |
| mais de um objetivo | **um**: localizar o degrau em que `f19` atravessa `0,50` e reportar a razao dele para o quantum de `0,1 h` |
| falta criterio de morte | presente em `tarefa.md` e reproduzido na secao 1.5 |
| input inacessivel | a entrada unica do replay, `CADEIA-T-114`, esta em `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv` e o `sha256` dela e conferido dentro do programa antes de qualquer conta |
| `outbox` nao declara o que pode ser escrito | `bundle/outbox/MANIFESTO.md` declara `resultado.md` obrigatoria e `codigo/*.js`, `propostas.md`, `tabelas/*.csv`, `*.json`, `*.txt` opcionais |
| conflito bloqueante aberto | os dois pareceres do bundle sao `severidade: maior`, `estado: aberta`, e nenhum e `bloqueante`: `RC-T-115` contra `RES-T-115` e `RC-T-114` contra `RES-T-114`. Nenhum dos dois e contra T-117. Conferi a severidade em cada arquivo, e nao por citacao de terceiro |

A sentinela `SENTINELA-T-117-INSTRUCOES-COMPLETAS` aparece em `bundle/instrucoes.md` (27.170 B):
a secao `Instrucoes` nao foi truncada por cabecalho de nivel 2.

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

### 1.1 Hipotese (papel, secao 2)

**Se** a amplitude `A` do ruido uniforme independente por celula (M1) sobre `s(W,t)` da grade
`S19` crescer em degraus de razao 2 de `20 h` a `1.280 h`, **entao** a fracao de seeds em que o
argmax de `Q` permanece inadmissivel por `C2` cai abaixo de `0,50` em algum degrau, **porque** o
argmax nao perturbado (`W = 10d`, `Q = 1,82`) so mantem a lideranca enquanto o ruido for pequeno
frente a margem para o segundo colocado (`1,82 - 1,52 = 0,30`), e no limite de ruido dominante a
escolha do argmax vira sorteio entre os sete `W`, dos quais `C2` reprova dois — piso que C-sat
mediu em `0,2507` a `1.000 h` (`RES-T-115` secao 4.2), abaixo de `0,50`.

A hipotese e falseavel pelo criterio de morte da secao 1.5, e ela **pode** falhar: a queda por
dobra medida em T-115 esta encolhendo, e a secao 1.2 explica por que isso a ameaca.

### 1.2 Predicao — informada, e nao cega. Declaro isso antes de escreve-la

**Esta predicao e informada.** Li `RES-T-115` secoes 3, 4.2, 5, 7.2, 7.3 e 7.4, `MED-T-115`
secoes 5 a 8, `RES-T-114` secoes 1.3, 1.4, 3.2 e 3.3, e `RC-T-115` inteiro, antes de escrever. O
que eu sei e o que ninguem sabe:

- **sei** que `f19(5 h) = 0,8205`, `f19(10 h) = 0,7362`, `f19(20 h) = 0,6935` e que o piso a
  `1.000 h` e `0,2507` (`S19`) e `0,2632` (`S20`);
- **nao sei**, e ninguem publicou, onde `f19` atravessa `0,50`. As duas leituras que o publicado
  sustenta se contradizem, e estao escritas nas Instrucoes do bundle: a queda por dobra
  encolhendo (`-0,0843` de `5` para `10 h`, `-0,0427` de `10` para `20 h`) sugere assintota
  acima de `0,50`; o piso a `1.000 h` obriga a travessia antes de `1.280 h`. **Eu nao escolhi
  entre elas antes de medir.**

| # | predicao | limiar | fonte da expectativa |
|---|---|---|---|
| P1 | existe `A*` na escada de sete degraus com `f19(A*) < 0,50` | binaria | leitura (ii): o piso `0,2507` a `1.000 h` esta abaixo de `0,50` e `1.280 > 1.000` |
| P2 | `A*` cai em `160`, `320` ou `640 h`, com estimativa pontual `320 h` | `A* ∈ {160, 320, 640}` | interpolacao log-linear entre os dois pontos publicados: `0,6935` a `20 h` e `0,2507` a `1.000 h` sao `5,64` dobras para `-0,4428`, isto e `-0,0785` por dobra; `0,6935 - 0,50 = 0,1935` da `2,46` dobras, `A ≈ 110 h`, degrau `160 h`. Pela inclinacao LOCAL de `20 h` (`-0,0427` por dobra) seriam `4,53` dobras, `A ≈ 460 h`, degrau `640 h`. Os dois extremos definem a faixa |
| P3 | `f19` e nao crescente ao longo dos sete degraus, e nao volta acima de `0,50` depois de `A*` | monotonia fraca em 6 pares | **predicao fraca de proposito**: `RES-T-115` secao 5 mede `S20` SUBINDO de `0,7057` a `0,7258` entre `10` e `20 h`. Se `S19` violar, o achado e da secao 7 e vale mais que P3 |
| P4 | em nenhum dos sete degraus o limite de aritmetica de intervalo forca o argmax | 0 de 7 degraus forcados | `RC-T-115` achado 1 mede que a garantia ja cai em `S20` a `0,5 h`, quarenta vezes abaixo do primeiro degrau desta escada |
| P5 | a contagem de `P25 < 0` cresce monotonicamente com `A`, de `279` de 28.000 em `20 h` ate proximo de `21.696` em `1.280 h`; e no degrau `A*` a maior parte da massa esta nos `W` pequenos (`0,5 / 1 / 2 / 3`), nao em `7d` e `10d` | monotonia em 7 degraus; maioria da massa nos quatro `W` menores | `MED-T-115` secoes 7 e 8; e a deducao de que `P25` fica negativo primeiro onde `s` e menor |
| P6 | `C-seed` (seeds `4.001`..`8.000`) devolve o MESMO degrau `A*` | igualdade de degrau | erro binomial `0,008` com 4.000 sorteios, contra degraus separados por fator 2. So falharia se `f19(A*/2)` ou `f19(A*)` ficasse a menos de ~`0,02` de `0,50` |
| P7 | `f19(1.280 h)` fica a menos de `0,03` do piso `0,2507` que C-sat mede a `1.000 h` | `\|f19(1280) - 0,2507\| < 0,03` | `1.280 h` esta `28%` acima de `1.000 h` e ja e `25x` o maior `s` medido (`50,5 h`) |
| P8 | o refinamento atinge o piso de ruido binomial (`0,008`) em algum dos quatro passos | passo `k ≤ 4` | inclinacao publicada de ~`0,04`-`0,08` por dobra: um passo de `1/16` de dobra move `f19` por `0,003`-`0,005`, abaixo de `0,008`. Predicao mole, e declarada como tal |

### 1.3 Definicao operacional, fixada agora e herdada, nao inventada

1. **`Q(W)`, `C2`, o corte e o desempate** vem congelados de `RES-T-114` secao 1.3 e de
   `COD-T-114`: `Q = P75/P25` sobre a serie `s(W,t) = media_recente_horas` nos cinco instantes,
   `quantil7` tipo 7; `C2` reprova `W` cuja cobertura mediana exceda `0,50`; `ordenar` ordena por
   `Q` decrescente e desempata pelo `W` **menor**. **Nao altero nenhuma delas.**
2. **M1** — para cada par `(W, t)` com `s(W,t)` nao nulo, sorteia-se `u ~ U(-A; +A)` independente
   e usa-se `s + u`. Celulas com `n = 0` (`s` nulo) NAO sao perturbadas e NAO consomem sorteio.
3. **M2 nao e medido nesta tarefa.** `tarefa.md` diz *"o mesmo M1"*, e `RES-T-115` secao 3.2 ja
   mediu que M2 coincide com M1 em `S19` e `S20` pela razao especifica de `n(10d,t)` nunca
   coincidir com o `n` de outro `W`. Digo isso em vez de omitir; a secao 10 registra a limitacao.
4. **A escada, fechada:** `A_k = 20 x 2^k` h, `k = 0..6`, isto e
   `20 / 40 / 80 / 160 / 320 / 640 / 1.280`. Sete degraus. `20 h` esta la porque e o unico ponto
   de contato com a escada de T-115 e reproduzi-lo e ground truth. **Nao acrescento e nao removo
   degrau**, nem depois de ver numero.
5. **As seeds:** `mulberry32`, 20 blocos de 200 = **4.000 seeds** por degrau e por grade; o bloco
   `b` usa as seeds `(b-1)*200 + 1` ate `b*200`. O conjunto e o MESMO em todos os degraus —
   numeros aleatorios comuns —, o que torna `f19(A)` quase deterministica sobre este conjunto e
   torna a diferenca entre degraus vizinhos menos ruidosa que o erro binomial de cada um.
   Vantagem para localizar, limitacao para afirmar nivel absoluto: as duas ficam ditas.
6. **A estatistica governante:** `S19`, M1, **fracao de seeds em que o argmax e INADMISSIVEL por
   `C2`**, isto e, em que o argmax cai em `{7d, 10d}`. A segunda estatistica, `argmax == 10d`,
   vai reportada ao lado e **nao** e o veredito — `RES-T-115` secao 7.3 mede que ela ja atravessa
   `0,50` em `10 h` (`0,4570`) enquanto a governante nao atravessa ate `20 h`. `S20` vai medido e
   reportado; se os dois divergirem, quem decide e `S19`.
7. **A regra de leitura, fixada antes:** `A*` = **menor** degrau com `f19(A) < 0,50`. Reporto
   `A*`, o intervalo `[A*/2; A*]` que o encerra, e a razao de **ambos** para o quantum de
   `0,1 h`. Reporto se `f19` e nao crescente nos sete degraus, **todos** os degraus abaixo de
   `0,50` (nao so o primeiro), e se `f19` volta acima de `0,50` depois de `A*`.
8. **O refinamento, secundario e fechado:** se e somente se existir `A*`, exatamente **4**
   bisseccoes geometricas em `[A*/2; A*]`, medindo `f19` em `sqrt(A_lo x A_hi)` com o mesmo M1 e
   as mesmas 4.000 seeds. Largura final `2^(1/16) = 1,0443` (`4,43%`). **Nunca e veredito.**

### 1.4 Casos de borda, declarados antes de olhar

A amplitude desta escada e de 200 a 12.800 vezes o quantum, e o maior `s` de `S19` e `50,5 h`.
Logo `P25` e `P75` perturbados **vao** cruzar o zero, e `calcularQ` congelado nao tem piso. Os
tres regimes de `Q = P75/P25` sao dedutiveis da definicao, e os declaro antes de medir porque
sao o mecanismo (b) do item 9 das Instrucoes:

| regime | `Q` resultante | onde `ordenar` o poe |
|---|---|---|
| `P25 > 0` (logo `P75 >= P25 > 0`) | `Q >= 1` | topo |
| `P25 < P75 < 0` — os dois quantis negativos; como `P75 >= P25` e ambos negativos, `\|P75\| <= \|P25\|` | `Q ∈ (0; 1]` | meio |
| `P25 < 0 <= P75` | `Q <= 0` | fim |
| `P25 == 0` exatamente | `Infinity` (linha de `calcularQ`) | **primeiro** — vira argmax |

Consequencias que reporto quer aparecam, quer nao: `P25 == 0` tem probabilidade nula sob ruido
continuo e `MED-T-115` mede `0` em todos os degraus e nos dois controles; se aparecer aqui, e
anomalia da secao 7 e nao nota de rodape. E o regime do meio (`Q ∈ (0;1]`) e a razao pela qual
a distribuicao do argmax em amplitude alta **nao** e obrigada a ser uniforme mesmo com ruido
dominante — `RES-T-115` secao 7.4 ja mediu a nao uniformidade na saturacao e nao mediu o
mecanismo. Nao vou nomear causa que nao medi.

Duas outras bordas, herdadas e nao reabertas: `n` e a cobertura **nao** sao perturbados (sao
contagens inteiras e nao passam por `horas()`), logo `C2`, o conjunto admissivel `{0,5; 1; 2; 3;
5}` e o corte `5d` ficam FIXOS em toda seed e em todo degrau, e o conjunto reprovado contra o
qual a inadmissibilidade e medida — `{7d, 10d}` — nunca muda; e a guarda `m >= 3` e computada
mas nao participa da ordenacao, que e como `RES-T-114` secao 1.3 define o criterio (a).

### 1.5 Criterio de sucesso, criterio de morte, rigor

**Criterio de sucesso**, apoiado se **todas**: os cinco niveis de ground truth passarem; os tres
controles (C-zero, C-sat, C-seed) passarem; existir `A*` na escada; e o relatorio trouxer `A*`, o
intervalo `[A*/2; A*]`, as duas razoes para o quantum de `0,1 h`, o intervalo refinado, a coluna
`P25 < 0` por `W` e por degrau, e o limite de aritmetica de intervalo em cada degrau.

**Criterio de morte, transcrito de `tarefa.md` e nao reescrito:** *"se em nenhum degrau ate
1.280 h (12.800x o quantum) a fracao de S19 cair abaixo de 0,50, entao a estatistica governante
nao tem ponto de virada acessivel acima do piso de sorteio, a escada e um instrumento errado para
medir tolerancia, e a tarefa **falha**"*. Se ele disparar: registro a medicao, entrego em
`resultado_entregue` declarando o disparo, **nao** acrescento degrau, **nao** troco de modelo e
**nao** pratico a transicao terminal — ela e do `revisor-critico`, com `--por-criterio-de-morte`.

**Rigor pretendido: R2**, e o teto e o mesmo de T-115 pelos mesmos dois motivos somados: replay
determinista sobre **uma** realizacao da fila, sem replica independente do processo gerador; e
ruido **reconstruido** sob prior plano, nao medido — a serie pre-arredondamento nao existe neste
bundle e esta declarada como referencia nao resolvida no manifesto de montagem.

### 1.6 Contaminacao do pre-registro, declarada e nao escondida

1. **A etapa 0 foi minha.** Eu montei este bundle e escolhi as fontes. O manifesto de montagem
   declara o que li e o que excluí, e a pergunta 10 do `revisor-critico` tem a lista;
2. **Eu conheco a curva ate `20 h` e o piso a `1.000 h`**, com todos os numeros. Nao conheco a
   travessia, e a secao 1.2 escreve a aritmetica das duas leituras contraditorias antes da
   predicao;
3. **Escolhi, como montador, o refinamento, o controle C-seed, o limite de intervalo e o
   diagnostico por `W`.** A escada, o modelo M1 e o numero de seeds vieram de `tarefa.md` e nao
   foram escolha minha. As razoes de cada escolha minha estao no manifesto de montagem, secao
   "Contaminacao desta montagem", item 2;
4. **Nao rodei nada em amplitude nenhuma antes de fechar o pre-registro.** Nenhum numero
   perturbado acima de `20 h` existia quando escrevi esta secao. A mitigacao nao e a minha
   boa-fe: e que o limiar `0,50` e de `tarefa.md`, que a escada esta fechada em sete degraus, que
   C-zero e C-sat tem valores publicados a bater numero a numero, que C-seed pode contradizer a
   escada e vai reportado se contradisser, e que P2 e P3 podem ser falseadas e a secao 7 as
   reporta se forem.

### 1.7 Congelamento

Tudo acima e o pre-registro. Ele foi escrito no arquivo e hasheado **antes** de o programa de
medicao existir. Receita exata de verificacao, escrita antes de ser conferida:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-117 -->$/p' research/tarefas/T-117/outbox/resultado.md | sha256sum
```

O valor esta publicado na secao 1.8, **abaixo** da sentinela e portanto fora da regiao hasheada.
Isso e deliberado e copia a forma correta de `RES-T-114` secao 1.8 e `RES-T-115` secao 1.8: um
hash impresso dentro da regiao que ele autentica nao pode ser reproduzido por receita nenhuma,
que e a forma exata do defeito de `RC-T-107` achado 3.

<!-- FIM-DO-PRE-REGISTRO-T-117 -->

### 1.8 Valor do congelamento

`sha256` do pre-registro (tudo acima da sentinela, sentinela inclusive), pela receita da secao
1.7: **`f19463b02af2a2ede1317571b5c24a1ecdc96dfc7a5848927e79574a9acce565`**.

Conferi a receita **depois** de escreve-la e **antes** de escrever o programa: naquele momento o
arquivo terminava na sentinela, tinha **14.104 B**, e `sha256sum` do arquivo inteiro devolvia o
mesmo valor. Como tudo o que vem abaixo esta apos a sentinela, o `sed` continua recortando
exatamente aqueles bytes.

### 1.9 Nota de proveniencia — esta execucao teve TRES atores, e vai dito em vez de silenciado

> **Esta nota estava ACIMA da sentinela ate a devolucao de `2026-08-27T09:53Z` e por isso
> quebrava a receita da secao 1.7.** Ela foi movida para ca, byte a byte, sem que uma palavra
> dela mudasse alem da atualizacao do terceiro ator abaixo; nenhum byte do pre-registro foi
> tocado. A conferencia esta na secao 13.
>
> A etapa 0 (montagem e congelamento do bundle), o pre-registro da secao 1, o instrumento
> `outbox/codigo/medir-travessia.js` e a saida bruta `outbox/tabelas/medicao.txt` sao de
> `sub-agente-1-a`, que entrou em `executando` em `2026-08-27T02:23:41Z`. A lease dele expirou
> em `06:23:41Z` com a tarefa ainda em `executando` e com `outbox/propostas.md` ainda no
> template vazio — apesar de as secoes 4.3 e 7.1 abaixo ja afirmarem que havia proposta e
> oportunidade registradas ali. `sub-agente-1-j` readquiriu a lease em `08:07:35Z` e fez tres
> coisas, e nada alem delas: (1) reexecutou `medir-travessia.js` sem tocar numa linha, e a
> saida bate **byte a byte** com `medicao.txt` em 253 das 254 linhas — a unica diferenca e a
> linha de relogio de parede (`3,6 s` na medicao original, `1,8 s` no replay), que nao e
> grandeza cientifica; (2) escreveu as duas propostas que as secoes 4.3 e 7.1 prometiam, com
> criterio de morte proprio; (3) assinou `resultado_entregue`. **Todo "eu" das secoes 1 a 12
> que pre-registra, mede ou erra e de `sub-agente-1-a`**; a confirmacao por replay e as duas
> propostas sao de `sub-agente-1-j`. Nenhum numero deste documento foi alterado por quem o
> entregou, e o replay que sustenta essa afirmacao e reproduzivel pelo mesmo comando.
>
> **O terceiro ator e `sub-agente-3-f`**, que reivindicou a tarefa depois da devolucao por
> defeito formal de `2026-08-27T09:53Z` e fez **somente** os tres consertos que o evento de
> devolucao prescreve, todos abaixo da sentinela: mover esta nota, corrigir o menor `|delta
> f19|` da secao 3.3, e trocar o referencial de `0,2507` conforme o achado 1 de `RC-T-117`. A
> secao 13 lista os tres, com o que foi conferido por comando em cada um. **Nenhum numero
> medido mudou, nenhum byte do pre-registro mudou, e nenhuma medicao nova foi feita.**

## 2. Instrumento e ground truth (papel, secao 3)

O programa e `outbox/codigo/medir-travessia.js`, 51.913 B,
`sha256 ad57efb225ef7f1c192261ce5dcac0fb0f8cfdcac71bf857f864a62ee4d7d997`. A saida bruta integral
esta em `outbox/tabelas/medicao.txt`, 13.803 B,
`sha256 1986d8e881d31cec1605f981daafe92a3aebfda4076311674a9ae804f839266c`. Todo numero deste
documento sai de la, e nao ha numero aqui que nao esteja la.

Ambiente: `node v26.7.0`, `win32/x64`, execucao unica, **3,6 s** de parede, sem paralelismo e sem
flag. Entrada unica: `CADEIA-T-114`, 1.296 linhas, 57.505 B, 114 tarefas,
`sha256 af09e376...2919` **conferido em memoria antes de qualquer conta**.

### 2.1 Verbatimidade medida, nao afirmada, contra DUAS fontes

`conferirVerbatim` (ela propria copiada de `COD-T-115`) extrai cada declaracao nomeada dos dois
arquivos e compara string a string. Resultado:

| fonte | `sha256` | declaracoes | identicas byte a byte | diferentes |
|---|---|--:|--:|--:|
| `COD-T-114` (21.352 B) | confere | 19 | **19** | 0 |
| `COD-T-115` (34.514 B) | confere | 6 | **6** | 0 |

Oito declaracoes ficaram fora da lista automatica por serem escalares de uma linha ou por terem
parentese dentro de literal de string — o extrator conta caracteres e nao distingue codigo de
texto. **Nao afirmei que sao verbatim: medi o que o extrator devolve para cada uma**, e sete das
oito saem identicas mesmo assim (`SEEDS_POR_BLOCO`, `BLOCOS`, `AMPLITUDES`, `AMPL_GOVERNANTE`,
`AMPL_SAT`, `conferirVerbatim`, `NOMES_VERBATIM`). A oitava, `extrairDeclaracao`, devolve
`20.396 B` na fonte e `37.219 B` na copia: e a propria funcao falhando em si mesma, porque o
corpo dela contem um parentese escapado dentro de um literal de template e o contador de
balanceamento nunca fecha. **Isso e limitacao conhecida do extrator, nao divergencia de
conteudo**, e esta declarada aqui em vez de omitida — a copia dela e conferivel a vista, sao 24
linhas.

O que e **NOVO em T-117** e portanto nao conferivel por verbatimidade, enumerado: `ESCADA`,
`ESCADA_T115`, `QUANTUM`, `DESLOC_CSEED`, `BISSECCOES`, `LIMIAR`, `conferirVerbatim115`,
`medirBlocosDesloc`, `limiteIntervalo`, `guardiaForcado`, `diagnosticoPorW`, `refinar`,
`lerMedicaoT115` e a secao de relatorio.

### 2.2 Os cinco niveis de ground truth passaram

| nivel | o que confere | resultado |
|---|---|---|
| 1 | `sha256` das cinco fontes lidas em memoria | **5 de 5 conferem** |
| 2 | verbatimidade contra as duas fontes | **19 + 6 identicas, 0 diferentes** |
| 3 | grade primaria, 68 celulas contra `GT` de `COD-T-114` | **68 iguais, 0 divergentes** |
| 4a | igualdade **linha a linha** da saida nao perturbada contra `MED-T-114` secoes 0-2 | **554 linhas comparadas, 0 divergentes** |
| 4b | `S19` e `S20` celula a celula contra `RES-T-114` secao 3.2, com o empate exato de ponto flutuante de `S20` | **as duas grades BATEM**; `Q(1) = Q(2) = 1,0616740088105727` em `S20` |
| 5 | os nove degraus da escada de T-115, C-zero e C-sat, numero a numero contra `MED-T-115` | **9 de 9 degraus, 4 de 4 linhas de C-zero, 2 de 2 de C-sat: BATEM** |

O nivel 5 e o que autoriza os degraus novos, e vale a pena dizer o que ele significa: o meu
programa reproduz `1,0000 / 1,0000 / 1,0000 / 1,0000 / 1,0000 / 0,9507 / 0,8205 / 0,7362 /
0,6935` em `S19`, `279` de `P25 < 0` no degrau de `20 h`, e `0,2507` / `0,1283` / `21.696` em
C-sat — **todos identicos aos publicados**, ate o ultimo algarismo. O instrumento, a serie e as
seeds sao os mesmos de T-115; qualquer diferenca medida nos degraus novos vem da amplitude e de
mais nada.

### 2.3 O limite de aritmetica de intervalo de `RC-T-115` achado 1, reproduzido

O item 8 do bundle obriga a **demonstrar**, e nao a citar, que os degraus de T-117 nao estao no
regime degenerado que `RC-T-115` achado 1 mede. Implementei a cota de forma independente a
partir dos quantis nao perturbados — `Qmin(argmax) = (P75 - A)/(P25 + A)` e
`Qmax(rival) = (P75 + A)/(P25 - A)`, com `+Inf` quando `P25 - A <= 0`, o que e valido porque
`quantil7` e nao decrescente em cada valor da amostra — e rodei sobre as quatro amplitudes e as
duas grades da tabela do parecer:

| A (h) | grade | `Qmin(10d)` obtido/publicado | `Qmax(rival)` obtido/publicado | rival | forcado |
|--:|---|---|---|--:|:-:|
| 0,05 | `S19` | 1,8145 / 1,8145 | 1,5255 / 1,5255 | 7 | SIM / SIM |
| 0,05 | `S20` | 1,3978 / 1,3978 | 1,3280 / 1,3280 | 7 | SIM / SIM |
| 0,1 | `S19` | 1,8043 / 1,8043 | 1,5323 / 1,5323 | 7 | SIM / SIM |
| 0,1 | `S20` | 1,3911 / 1,3911 | 1,3333 / 1,3333 | 7 | SIM / SIM |
| 0,2 | `S19` | 1,7842 / 1,7842 | 1,5459 / 1,5459 | 7 | SIM / SIM |
| 0,2 | `S20` | 1,3778 / 1,3778 | 1,3440 / 1,3440 | 7 | SIM / SIM |
| 0,5 | `S19` | 1,7254 / 1,7254 | 1,5879 / 1,5879 | 7 | SIM / SIM |
| 0,5 | `S20` | 1,3388 / 1,3388 | 1,3767 / 1,3767 | 7 | nao / nao |

**As 8 linhas batem ate a quarta casa**, incluindo a unica em que a garantia cai. O parecer
obteve os mesmos numeros por uma implementacao independente (avaliacao em `vm` com `main()`
neutralizado). **Isto e reproducao, nao julgamento:** nao resolvo, nao retiro e nao contesto
`RC-T-115`, que continua `aberta` e e de outro papel.

Aplicada aos sete degraus de T-117, a cota e **inerte em todos**:

| A (h) | `Qmin(10d)` | `Qmax(melhor rival)` | argmax forcado? |
|--:|--:|---|:-:|
| 20 | 0,1484 | `+Inf` (`W = 7`) | **nao** |
| 40 | −0,2793 | `+Inf` (`W = 3`) | **nao** |
| 80 | −0,5870 | `+Inf` (`W = 0,5`) | **nao** |
| 160 | −0,7772 | `+Inf` (`W = 0,5`) | **nao** |
| 320 | −0,8840 | `+Inf` (`W = 0,5`) | **nao** |
| 640 | −0,9408 | `+Inf` (`W = 0,5`) | **nao** |
| 1.280 | −0,9701 | `+Inf` (`W = 0,5`) | **nao** |

**P4 confirmada: 0 de 7 degraus forcados.** Ja no primeiro degrau `P25(10d) - A = 13,7 - 20 < 0`,
logo o `Qmax` do rival e ilimitado e nenhuma configuracao do argmax e garantida. As 4.000 seeds
de cada degrau **medem** uma quantidade nao degenerada — que e exatamente o que `RC-T-115` diz
que faltava a `0,05 h`, e o que esta entrega tinha de demonstrar em vez de assumir.

## 3. O resultado — a escada de sete degraus

M1, 4.000 seeds por degrau (20 blocos de 200; bloco `b` usa `(b-1)*200+1 .. b*200`), conjunto de
seeds **identico** em todos os degraus.

| A (h) | x quantum (`0,1 h`) | `S19` inadmissivel | `sigma` bloco | min | max | `S19` `argmax==10d` | `S20` inadmissivel | `S20` `argmax==10d` | `S19` `P25<0` /28.000 | `S19` `P25=0` |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 20 | 200 | 0,6935 | 0,0292 | 0,635 | 0,745 | 0,3723 | 0,7258 | 0,4345 | 279 | 0 |
| **40** | **400** | **0,4005** | 0,0325 | 0,320 | 0,450 | 0,1890 | 0,4410 | 0,2040 | 3.816 | 0 |
| 80 | 800 | **0,2025** | 0,0374 | 0,155 | 0,285 | 0,0988 | 0,2097 | 0,0900 | 11.677 | 0 |
| 160 | 1.600 | 0,2090 | 0,0278 | 0,155 | 0,255 | 0,1035 | 0,2245 | 0,1060 | 17.484 | 0 |
| 320 | 3.200 | 0,2318 | 0,0376 | 0,170 | 0,300 | 0,1128 | 0,2460 | 0,1145 | 20.089 | 0 |
| 640 | 6.400 | 0,2420 | 0,0281 | 0,200 | 0,305 | 0,1247 | 0,2550 | 0,1265 | 21.307 | 0 |
| 1.280 | 12.800 | 0,2552 | 0,0334 | 0,175 | 0,310 | 0,1293 | 0,2675 | 0,1320 | 21.857 | 0 |

O degrau de `20 h` reproduz `0,6935 / 0,3723 / 0,7258 / 0,4345 / 279` — os cinco valores
publicados em `MED-T-115` secao 7 — e por isso a linha e o ponto de solda entre as duas escadas.
`P25 = 0` deu **zero em todos os degraus**, como a secao 1.4 antecipava para ruido continuo; a
borda `Q = Infinity` nunca foi exercida.

### 3.1 A resposta, pela regra de leitura pre-registrada

- **`A*` = `40 h`** — o menor degrau da escada com `f19 < 0,50` (`0,4005`);
- **razao para o quantum de `0,1 h`: `400x`**;
- **intervalo que encerra a travessia: `[20; 40] h` = `[200x; 400x]` o quantum**, com `f19`
  indo de `0,6935` a `0,4005` entre os extremos;
- **degraus abaixo de `0,50`: todos os seis a partir de `40 h`** — `40 / 80 / 160 / 320 / 640 /
  1.280`. `f19` **nao** volta acima de `0,50` depois de `A*`;
- **`f19` NAO e nao crescente nos sete degraus.** Quatro subidas: `80 → 160` (`0,2025 →
  0,2090`), `160 → 320` (`0,2318`), `320 → 640` (`0,2420`), `640 → 1.280` (`0,2552`). Isto e a
  anomalia 7.1 e vale mais que a resposta pontual.

### 3.2 O criterio de morte NAO dispara

Ele exige que em **nenhum** degrau ate `1.280 h` a fracao de `S19` caia abaixo de `0,50`. Medido:
ela cai **ja no segundo degrau**, `40 h`, para `0,4005`, e fica abaixo em todos os cinco degraus
seguintes. **NAO DISPARA.**

E, ao contrario do de T-115, este criterio **podia** disparar: a secao 2.3 mede que a cota de
intervalo e inerte nos sete degraus, logo a fracao nao estava fixada por aritmetica em nenhum
deles. A diferenca importa e e a razao de a secao 2.3 existir.

### 3.3 O refinamento — secundario, e nunca veredito

Quatro bisseccoes geometricas dentro de `[20; 40] h`, mesmas 4.000 seeds, mesmo M1:

| passo | `[lo; hi]` antes | ponto medido (h) | `f19` | `argmax==10d` | abaixo de `0,50`? | `P25<0` |
|--:|---|--:|--:|--:|:-:|--:|
| 1 | `[20,000; 40,000]` | 28,284 | 0,6148 | 0,3013 | nao | 1.414 |
| 2 | `[28,284; 40,000]` | 33,636 | 0,5035 | 0,2440 | nao | 2.512 |
| 3 | `[33,636; 40,000]` | 36,680 | 0,4470 | 0,2137 | sim | 3.178 |
| 4 | `[33,636; 36,680]` | 35,125 | 0,4743 | 0,2293 | sim | 2.841 |

**Intervalo refinado: `[33,636; 35,125] h` = `[336,4x; 351,3x]` o quantum**, largura `1,0443`
(`4,43 %`), que e o valor que a secao 1.3 item 8 previa por construcao. `f19` e estritamente
decrescente nos quatro pontos medidos, entao a travessia dentro do intervalo e unica.

**O piso de resolucao nao foi alcancado:** o erro binomial com 4.000 sorteios em `p = 0,5` e
`0,0079`, e o menor `|delta f19|` entre passos consecutivos do refinamento foi
`|0,4743 - 0,4470| = 0,0273`, mais de tres vezes maior. **P8 falseada** — eu previa que o piso
seria atingido em `k <= 4`, e nao foi, porque a inclinacao local da curva (`0,29` por dobra entre
`20` e `40 h`) e cerca de quatro vezes maior do que a que eu extrapolei do trecho publicado.

**O refinamento nao e o veredito.** O veredito da secao 3.2 e julgado sobre a escada de razao 2,
e `A* = 40 h`. O intervalo refinado e informacao adicional, e ele mede a curva sobre **um**
conjunto de seeds — ver a secao 4.3 para o quanto isso custa.

## 4. Os controles

### 4.1 C-zero — identidade a ruido nulo

Amplitude `0`, nas quatro combinacoes `(grade, modelo)`: `1,000000` de inadmissivel e `1,000000`
de `argmax == 10d` sobre 4.000 seeds cada, **identico aos quatro valores publicados em
`MED-T-115` secao 5**. OK nos quatro.

### 4.2 C-sat — saturacao, com valor publicado a bater

Amplitude `1.000 h`: `S19` da `0,2507` de inadmissivel, `0,1283` de `argmax == 10d`, `21.696` de
`P25 < 0` em 28.000 celulas-seed e `0` de `P25 = 0`; `S20` da `0,2632` / `0,1295` / `21.847` /
`0`. **Os dez valores batem numero a numero com `MED-T-115` secao 8.** A distribuicao do argmax
na saturacao tambem sai identica (`0,163 / 0,167 / 0,159 / 0,127 / 0,135 / 0,122 / 0,128` em
`S19`).

`1.000 h` cai **dentro** da escada de T-117, entre `640` e `1.280 h`, e a coerencia se sustenta:
`f19(640) = 0,2420 < f19(1.000) = 0,2507 < f19(1.280) = 0,2552`, na mesma tendencia crescente do
trecho final. **P7 confirmada**: `|0,2552 - 0,2507| = 0,0045`, dentro do limiar de `0,03`.

### 4.3 C-seed — a escada inteira sobre um conjunto de seeds disjunto

Primeiro a conferencia de identidade: `medirBlocosDesloc` com deslocamento `0` devolve
`0,693500` em `A = 20 h`, **identico** a `medirBlocos`. A funcao nova difere da verbatim apenas
pelo deslocamento.

| A (h) | `f19` seeds 1..4.000 | `f19` seeds 4.001..8.000 | delta | abaixo de `0,50`? |
|--:|--:|--:|--:|:-:|
| 20 | 0,6935 | 0,6927 | −0,0008 | nao |
| **40** | **0,4005** | **0,3927** | −0,0078 | **sim** |
| 80 | 0,2025 | 0,2102 | +0,0077 | sim |
| 160 | 0,2090 | 0,2268 | **+0,0178** | sim |
| 320 | 0,2318 | 0,2385 | +0,0067 | sim |
| 640 | 0,2420 | 0,2545 | +0,0125 | sim |
| 1.280 | 0,2552 | 0,2622 | +0,0070 | sim |

**`A*` cai no MESMO degrau, `40 h`, nos dois conjuntos. P6 confirmada.** O controle passa: a
resposta da secao 3.1 nao e artefato do conjunto de seeds.

**Mas o controle tambem mede algo que ninguem tinha medido, e vai dito:** o maior `|delta|` e
`0,0178` (em `160 h`), **2,25 vezes** o erro binomial de `0,0079`, e **seis dos sete** deltas sao
positivos. Isto **nao** e sete desvios independentes: dentro de um conjunto de seeds os sete
degraus compartilham os mesmos sorteios, entao a curva inteira sobe ou desce junto e os sete
deltas sao uma unica realizacao correlacionada. A leitura correta e: **no trecho de patamar, o
nivel absoluto de `f19` carrega uma incerteza de conjunto de seeds da ordem de `0,01`-`0,02`, e
nao os `0,008` que o erro binomial sugere.** Isso alcanca os valores publicados de `RES-T-115`
tanto quanto os meus, e esta registrado como oportunidade em `outbox/propostas.md` — nao como
conserto, que nao e deste papel.

### 4.4 Os controles do papel secao 4 que NAO se aplicam

Shuffle, jitter `sigma = 0,1` e sensibilidade a binning **nao se aplicam**: nao ha medicao de
dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado.
Digo isso em vez de omitir. O `jitter` do papel e, por coincidencia, quase o objeto desta tarefa;
a diferenca importa: la ele e **controle** de artefato de discretizacao contra uma medida de
dependencia; aqui a perturbacao **e** a medicao, e quem faz o papel de controle sao C-zero,
C-sat e C-seed.

O piso de 20 seeds do papel para dado simulado esta cumprido com folga: 20 blocos de 200 = 4.000
por celula, com `<theta> +/- sigma`, min e max sobre os blocos na tabela da secao 3. Registro a
ressalva do proprio papel: com `M` realizacoes o percentil extremo resolvivel e `1 - 1/M`; com
4.000 isso e `p99,975`, e o limiar de `0,50` e central. **Mas os 4.000 sorteios nao sao 4.000
realizacoes do fenomeno** — sao 4.000 sorteios sobre uma unica serie `s`, que e uma unica
realizacao da fila.

`N1` de `RES-T-114` **nao foi recomputado**: o valor publicado e `theta` medio
`0,2470 +/- 0,0899`, min `0,110` (`S13`), max `0,400` (`S4`), e ele responde outra pergunta. Ele
reaparece so dentro do ground truth de nivel 4a, onde as 25 linhas que o contem sao comparadas
contra `MED-T-114` e batem.

## 5. O diagnostico por `W` — qual dos dois mecanismos produz a travessia

`RC-T-115` achado 2 mede que `RES-T-115` secao 5 descartou a coluna `P25 < 0`, e que ela vale
`279` no degrau de `20 h`. Toda a escada de T-117 vive acima desse degrau, e o item 9 do bundle
obrigou a discriminar a contagem por `W` e nos quatro regimes de `calcularQ` deduzidos na secao
1.4. O resultado e o achado mais informativo desta entrega.

Contagens sobre 4.000 seeds por celula, no degrau da travessia, `A* = 40 h`:

| `W` | `P25 > 0` (`Q >= 1`, topo) | `P25 < P75 < 0` (`Q` em `(0;1]`) | `P25 < 0 <= P75` (`Q <= 0`, fim) | `P25 = 0` | `P25` nao perturbado |
|--:|--:|--:|--:|--:|--:|
| 0,5 * | 4.000 | 0 | 0 | 0 | 43,65 |
| 1 | 4.000 | 0 | 0 | 0 | 45,40 |
| 2 | 4.000 | 0 | 0 | 0 | 45,40 |
| 3 | 3.976 | 0 | 24 | 0 | 39,20 |
| 5 | 3.174 | 6 | 820 | 0 | 22,50 |
| **7** | 2.697 | 32 | **1.271** | 0 | 18,70 |
| **10** | 2.337 | 87 | **1.576** | 0 | **13,70** |

**A ordem e perfeita e e a inversa do `W`:** quanto maior `W`, menor o `P25` nao perturbado, e
mais cedo ele cruza o zero. Dos `3.816` eventos de `P25 < 0` no degrau `A*`, **`2.966` (77,7 %)
estao em `7d` e `10d`** — os **dois** `W` que `C2` reprova — e `3.792` (99,4 %) estao em
`{5, 7, 10}`. Os tres `W` menores nao registram um unico `P25` negativo nesse degrau.

**Isso responde a pergunta do item 9, e a resposta e o mecanismo (b), nao o (a).** A travessia de
`0,50` em `A*` **nao** e "o argmax virou sorteio": e `ordenar` empurrando para o fim da lista, por
aritmetica, justamente os dois `W` cuja presenca no topo definia a inadmissibilidade. A
distribuicao do argmax mede a mesma coisa:

| A (h) | 0,5 * | 1 | 2 | 3 | 5 | 7 | 10 | soma `{7, 10}` |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 20 | 0,007 | 0,005 | 0,008 | 0,060 | 0,226 | 0,321 | 0,372 | **0,693** |
| 40 | 0,058 | 0,048 | 0,053 | 0,215 | 0,225 | 0,211 | 0,189 | **0,400** |
| 80 | 0,172 | 0,163 | 0,170 | 0,166 | 0,128 | 0,104 | 0,099 | **0,203** |
| 160 | 0,167 | 0,180 | 0,178 | 0,146 | 0,119 | 0,105 | 0,103 | 0,209 |
| 320 | 0,161 | 0,172 | 0,175 | 0,134 | 0,126 | 0,119 | 0,113 | 0,232 |
| 640 | 0,160 | 0,167 | 0,168 | 0,131 | 0,133 | 0,117 | 0,125 | 0,242 |
| 1.280 | 0,160 | 0,167 | 0,160 | 0,125 | 0,133 | 0,126 | 0,129 | 0,255 |
| C-sat 1.000 (publicado) | 0,163 | 0,167 | 0,159 | 0,127 | 0,135 | 0,122 | 0,128 | 0,250 |

Em `80 h` os dois `W` reprovados recebem `0,203` do argmax, **abaixo** dos `0,250` da saturacao;
em `1.280 h` recebem `0,255`, praticamente o valor de saturacao. **Entre `40` e `160 h` os `W`
inadmissiveis estao ativamente desfavorecidos, e nao apenas sorteados.** Reporto isto antes de
interpretar, e a interpretacao esta na secao 7.1.

A saida bruta traz a tabela dos quatro regimes nos **sete** degraus, nao so em `A*`. O que ela
mostra e a assimetria por `W` desaparecendo: em `80 h` as contagens de `P25 > 0` sao
`2.992 / 3.073 / 3.060 / 2.350 / 1.857 / 1.566 / 1.425` — fortemente ordenadas —; em `1.280 h`
sao `965 / 1.022 / 930 / 814 / 834 / 794 / 784`, quase planas.

## 6. O que este resultado NAO autoriza a concluir

- **Nao valida `RES-T-114` secao 3.2 e nao a derruba.** Mede uma coisa so: a que amplitude de
  ruido a selecao daquele episodio se desfaz. O que o episodio significa continua aberto;
- **Nao responde a `RC-T-114` achado 1** — que o episodio positivo de `S19`/`S20` e a recuperacao
  de uma parada de `64,04 h` da propria agenda, e nao a inundacao de fila que `RES-T-114` secao
  7.5 declara. Localizar `A*` **nao enfraquece** aquele achado em nada: um efeito pode tolerar
  `400x` o quantum do instrumento e ainda assim viver no regime errado. As duas coisas sao
  ortogonais, e digo isso porque ler tolerancia como validacao e exatamente o vicio que `R-01`
  registra;
- **`A* = 40 h` nao e "a tolerancia do resultado".** E a amplitude em que **esta** estatistica,
  sobre **esta** serie, num **unico** modelo de ruido, cruza um limiar arbitrado em `0,50`. Nada
  aqui autoriza dizer "resultados deste instrumento toleram `400x` o quantum";
- **Nao generaliza para outras grades.** `S19` e `S20` sao 4 dos 5 instantes em comum e um unico
  episodio (`RES-T-114` secao 3.3);
- **Nao mede M2**, que ficou fora por escopo (`tarefa.md` diz *"o mesmo M1"*). `RES-T-115` secao
  3.2 mede que M1 e M2 coincidem em `S19`/`S20` a `0,05 h` pela razao de `n(10d,t)` ser unico —
  **mas nada mede se essa coincidencia sobrevive a amplitudes onde `P25` cruza zero**, e nao
  afirmo que sobreviva;
- **Nao promove claim, nao integra entrega, nao resolve nem retira `RC-T-115` nem `RC-T-114`**, e
  nao corrige a tabela da secao 5 de `RES-T-115`. A reproducao do achado 1 de `RC-T-115` na secao
  2.3 e reproducao, nao veredito sobre o parecer.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 A curva mergulha ABAIXO do valor de C-sat em `1.000 h` e volta — a curva tem um minimo interior e uma assintota, e `1.000 h` esta entre os dois

> **Referencial corrigido na devolucao.** O titulo e o corpo desta secao chamavam `0,2507` de
> *piso de sorteio* e afirmavam *"nao ha assintota, ha um minimo"*. O achado 1 de `RC-T-117`
> (`maior`, encaminhado como `OP-500`) mede que `0,2507` nao e piso nem saturacao e que a curva
> tem **os dois**, um minimo interior e uma assintota, com `1.000 h` entre eles. A assintota e
> **medicao do revisor, nao minha**: nao a reproduzi e nao a cito como numero desta entrega. O
> que muda aqui e o nome do referencial e a disjuncao; **nenhum numero medido por T-117 muda**,
> e o fenomeno fica maior e nao menor. Ver secao 13.

**O que era esperado:** uma curva monotona decrescente de `1,0000` ate o valor que C-sat mede em
`1.000 h`, `0,2507` — que a hipotese 1.1 chamou de *piso de sorteio* e que **nao e piso**.
`RES-T-115` secao 7.2 diz textualmente *"a curva desce de `1,00` ate `~0,25`"*, e a minha propria
hipotese 1.1 raciocinou assim.

**O que foi observado:** `f19` desce ate `0,2025` em `80 h` — **`0,0482` ABAIXO** do valor de
C-sat em `1.000 h` — e depois **sobe monotonicamente** em todos os quatro degraus seguintes, ate
`0,2552` em `1.280 h`. Quatro subidas consecutivas, nao uma.

**Por que e estranho:** eu tratava o valor de C-sat em `1.000 h` como limite inferior, e sob essa
leitura a fracao nao deveria passar por baixo dele. O mergulho e `6,1` vezes o erro binomial de
`0,0079`, e **C-seed o reproduz** com o conjunto disjunto (`0,2102` em `80 h`, ainda `0,0405` =
`5,1` erros abaixo desse valor). `S20` faz o mesmo, com o minimo tambem em `80 h` (`0,2097`,
contra `0,2632`, que e o valor de C-sat em `1.000 h` para `S20`). Nao e ruido e nao e propriedade
de uma grade so.

**O teste que distingue bug de fenomeno — e ele FOI feito, e esta na secao 5.** A distribuicao do
argmax em `80 h` da `0,203` aos dois `W` reprovados contra `0,250` na saturacao, e a tabela por
`W` mostra a assimetria e o seu desaparecimento. **O mecanismo e (b), e ele e assimetrico por
construcao:** `7d` e `10d` tem os menores `P25` nao perturbados (`18,7` e `13,7` contra
`39,2`-`45,4` dos quatro `W` menores), cruzam o zero primeiro, e `ordenar` os manda para o fim
da lista por `Q` negativo. Entre `40` e `160 h` a perturbacao **remove seletivamente os `W`
inadmissiveis da disputa**; acima disso todos os `W` cruzam o zero com frequencia parecida e a
distribuicao converge para o sorteio.

**O que eu NAO afirmo:** que este seja o unico mecanismo, e que o minimo esteja exatamente em
`80 h` — a escada tem resolucao de fator 2 e eu nao acrescentei degrau para localizar o minimo,
porque o pre-registro fecha a escada e o minimo nao e o objeto desta tarefa. A medicao que
localizaria o minimo, e que separaria "propriedade da serie" de "propriedade de `ordenar` com
`Q` negativo", esta proposta em `outbox/propostas.md` com criterio de morte proprio.

**Consequencia para a resposta: nenhuma.** `A* = 40 h` esta **acima** do minimo, a travessia e
unica, `f19` nao volta acima de `0,50` em degrau nenhum, e o refinamento e estritamente
decrescente nos quatro pontos. Mas a leitura *"a fracao vai ao piso"* nao descreve a curva: ela
**passa por baixo** do valor de C-sat em `1.000 h` e depois volta a subir.

### 7.2 P2 falseada por um fator de 4 a 8, e o erro e conceitual

Predisse `A* ∈ {160, 320, 640}` com estimativa pontual `320 h`. **Medido: `40 h`** — o segundo
degrau da escada, oito vezes abaixo da estimativa pontual e quatro vezes abaixo do menor valor
que eu admiti.

**Por que eu errei:** interpolei log-linearmente entre `f19(20 h) = 0,6935` e
`f19(1.000 h) = 0,2507`, tratando o segundo como um ponto da mesma curva descendente. Ele nao e:
pela anomalia 7.1, `0,2507` e um valor de **recuperacao**, do outro lado de um minimo. Interpolar
entre dois pontos em lados opostos de um minimo nao localizado subestima a inclinacao nos dois
trechos. A inclinacao verdadeira entre `20` e `40 h` e `-0,2930` por dobra, contra os `-0,0785`
que eu extrapolei — **3,7 vezes maior**.

**Esta e a mesma familia de erro que P6 de T-115 cometeu**, e a estrutura vale registrar: as duas
predicoes supuseram a FORMA da curva entre pontos medidos. T-115 supos decaimento assintotico e
a curva achatava num patamar; T-117 supos monotonia ate o valor de C-sat em `1.000 h` e a curva
tinha um minimo interior. Nos dois casos a suposicao errada estava na forma, nao na aritmetica.

### 7.3 P5 falseada, e a causa e uma inversao de rotulo minha

Predisse que no degrau `A*` a maior parte da massa de `P25 < 0` estaria nos `W` **pequenos**
(`0,5 / 1 / 2 / 3`), *"porque `P25` fica negativo primeiro onde `s` e menor"*. **A razao esta
certa e o rotulo esta invertido:** nesta grade e `W` **maior** que tem `s` menor — `P25(10d) =
13,7` contra `P25(1) = 45,4` —, porque a janela mais larga inclui passagens antigas e rapidas e
puxa a media recente para baixo. Medido: `77,7 %` da massa em `7d` e `10d`, e **zero** nos tres
`W` menores.

A inversao nao contaminou a medicao — o programa nao usa a predicao —, mas e o tipo de erro que
passaria despercebido se eu nao tivesse pre-registrado a predicao com o rotulo explicito.
Registro que o proprio pre-registro a pegou.

### 7.4 P3 falseada: `f19` nao e nao crescente

Predisse monotonia fraca nos sete degraus, com a ressalva escrita de que `S20` ja exibia um
trecho nao monotono em T-115. Medido: **quatro subidas em `S19`**, todas depois do minimo. A
predicao era fraca de proposito e a violacao e a anomalia 7.1, nao um achado a parte.

### 7.5 `argmax == 10d` mergulha proporcionalmente mais fundo que a inadmissibilidade

A segunda estatistica, nao governante, tem o mesmo formato de mergulho e recuperacao
(`0,3723 → 0,0988 → 0,1293`), mas o mergulho e proporcionalmente maior: cai a `26,5 %` do valor
de `20 h`, contra `29,2 %` da governante. E coerente com a secao 5 — em amplitude alta parte da
massa que `10d` perde vai para `7d`, que `C2` tambem reprova, entao a inadmissibilidade recupera
mais depressa que a identidade do argmax. Nao e achado novo (`RES-T-115` secao 7.3 mediu a
separacao entre as duas), e a extensao dela para o regime novo, e a registro porque aquela secao
parava em `20 h`.

## 8. Classificacao (papel, secao 8)

**Estado de execucao: `passou`. Rigor alcancado: R2.**

`passou` significa **apenas** que a execucao satisfez o criterio pre-registrado da secao 1.5: os
cinco niveis de ground truth passaram (19 + 6 declaracoes verbatim, 68 celulas, 554 linhas, as
duas grades celula a celula com o empate exato, e os 9 + 4 + 2 valores publicados de T-115); os
tres controles passaram (C-zero exato, C-sat identico ao publicado, C-seed com o mesmo `A*`);
existe `A*`; e o relatorio traz `A*`, o intervalo, as duas razoes para o quantum, o intervalo
refinado, a coluna `P25 < 0` por `W` e o limite de intervalo em cada degrau. **Nao e hipotese
provada e nao e claim confirmado.**

R2 e o teto, pelos mesmos dois motivos de T-115 somados: replay determinista sobre **uma**
realizacao da fila, sem replica independente do processo gerador; e ruido **reconstruido** sob
prior plano, nao medido.

Predicoes: **P1, P4, P6 e P7 confirmadas**. **P2 falseada por um fator 8 na estimativa pontual**,
com a causa conceitual identificada na secao 7.2. **P3 falseada**, e a violacao e a anomalia 7.1.
**P5 falseada**, com a causa (inversao de rotulo minha) na secao 7.3. **P8 falseada** — o piso de
ruido nao foi alcancado em nenhum dos quatro passos, secao 3.3. Quatro das oito predicoes cairam,
e as quatro quedas estao nas secoes 3.3, 7.2, 7.3 e 7.4.

## 9. Limitacoes e o que ficou fora do escopo

1. **Uma realizacao.** A cadeia congelada e um unico historico da fila. Tudo aqui e sobre ela;
2. **Um episodio.** `S19` e `S20` compartilham 4 de 5 instantes (`RES-T-114` secao 3.3). Nao ha
   replicacao e nao pode haver: o dado tem um episodio;
3. **Ruido reconstruido, e o significado dele MUDA ao longo da escada.** O prior plano sobre
   `[s-A; s+A]` reconstruia, a `0,05 h`, a incerteza de arredondamento de `horas()`. A `33,6 h`
   ele nao reconstroi arredondamento nenhum: e um teste de estabilidade generico. Essa mudanca de
   significado nao esta no enunciado e eu a digo aqui — `A* = 400x` o quantum **nao** quer dizer
   "o instrumento erra `400x`", e sim "seria preciso perturbar cada `s` por `+-33,6` a `+-35,1 h`
   para desfazer metade das selecoes";
4. **A resolucao da resposta e do instrumento**, e ela e tripla: fator 2 pela escada, `4,43 %`
   pelo refinamento, e `0,01`-`0,02` de nivel absoluto por conjunto de seeds (secao 4.3). A
   terceira e a maior e foi medida aqui pela primeira vez;
5. **Os sete degraus compartilham o mesmo conjunto de seeds** (numeros aleatorios comuns). Isso
   torna a curva mais lisa e a comparacao entre degraus vizinhos mais precisa do que o erro
   binomial de cada um sugere, e torna o nivel absoluto de toda a curva uma unica realizacao
   correlacionada. As duas faces estao ditas;
6. **O minimo da curva nao foi localizado.** Ele esta entre `40` e `160 h` e a escada tem
   resolucao de fator 2 ali. Nao acrescentei degrau: o pre-registro fecha a escada;
7. **M2 nao foi medido** (secao 6, quinto item);
8. **O mecanismo de `RES-T-115` secao 7.4** — a nao uniformidade do argmax na saturacao correlata
   com `m` — continua nao medido, e a secao 5 desta entrega o toca sem o resolver: reporto a
   distribuicao observada e **nao** a chamo de uniforme;
9. **`S17` e `S18` nao foram medidos**; a tarefa nomeia `S19`, e `S20` entrou por comparacao;
10. **`C2`, `Q`, `C3` e o desempate vieram herdados** de `RES-T-106`, `RES-T-107` e `RES-T-113`,
    que estao sob pareceres abertos (`RES-T-114` secao 1.7 declara a cadeia). Se alguma dessas
    definicoes cair, o objeto que T-117 perturba muda e este resultado cai junto.

## 10. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

**A estrutura abstrata:** *quando a estatistica que ordena candidatos e uma RAZAO cujo
denominador pode cruzar zero sob perturbacao, a curva de robustez nao e monotona: existe uma
faixa de amplitude em que a perturbacao remove SELETIVAMENTE os candidatos de menor denominador,
e a fracao pode cair abaixo do nivel que uma unica medicao em amplitude grande registra, e depois
voltar a subir. Um ponto isolado medido em amplitude grande nao distingue o limite da curva da
subida que sucede o minimo, e chama-lo de piso e uma leitura que a propria medicao nao autoriza;
e medir a travessia sem discriminar o sinal do denominador por candidato confunde "virou sorteio"
com "foi expulso pela aritmetica da ordenacao".*

**A frente candidata, nomeada:** `T-116`, que mede se `C1` muda a selecao de `C3` sobre
`A(W) = max/min`, com o mesmo instrumento e as mesmas 25 grades. **O risco de falsa analogia e
baixo aqui, e a predicao e mais forte e nao mais fraca:** `A = max/min` tem o mesmo denominador
sujeito a cruzar zero, e o minimo e ainda mais fragil que `P25` porque nao e protegido por
quantil nenhum — `RES-T-115` secao 7.5 mede que sob `0,05 h` `A(3d)` de `S19` varia por um fator
`3,01x` enquanto `Q(3d)` nao se move. **Portanto a predicao para `A` e que a nao monotonia
apareca em amplitude MUITO menor**, possivelmente ja dentro da escada de nove degraus de T-115.

**O custo real de testar: quase zero.** O instrumento esta congelado, e `limiteIntervalo`,
`diagnosticoPorW` e `refinar` desta entrega valem como estao — a mudanca e trocar `Q` por `A` na
ordenacao e `P25` por `min` no diagnostico de sinal.

**O que NAO transfere:** o valor `A* = 40 h` e a escada `20..1.280 h`, desenhados para `Q`.
Transferir o numero seria a falsa analogia; transferir o **metodo do diagnostico de sinal** e o
que esta secao propoe. Transferencia gera hipotese, nao prova.

## 11. Preflight

`npm run research:preflight` rodado ao final da rodada; o resultado esta na linha de fecho da
rodada. Nada nesta entrega escreve fora de `research/tarefas/T-117/outbox/`.

## 12. O que este resultado NAO afirma

- nao afirma que `C2` deva continuar existindo como etapa separada;
- nao afirma que o episodio de `S19`/`S20` seja representativo do regime de fila;
- nao afirma que `RES-T-115` esteja errado: a escada dela esta reproduzida numero a numero nesta
  entrega, e o que muda e o alcance, nao o valor. A leitura *"a partir de `5 h` a curva achata em
  vez de descer"* de `RES-T-115` secao 5 estava corretamente escopada aos nove degraus que ela
  media — entre `20` e `80 h` a curva cai `0,49`, e isso e informacao dos degraus novos, nao
  correcao dos velhos;
- nao afirma que `RC-T-115` esteja certo ou errado: reproduz a tabela do achado 1 e nao julga o
  parecer, que continua `aberta` e e de outro papel;
- nao afirma que o minimo da curva esteja em `80 h` — a escada tem resolucao de fator 2 ali;
- nao afirma que o mecanismo (b) seja o unico ativo: mede que ele e dominante em `A*` e que a
  assimetria por `W` desaparece na saturacao;
- nao afirma originalidade: o portao de precedencia registrou que a precedencia relevante e
  **interna** — `RES-T-115` secoes 5 e 4.2 ja mediram nove degraus e o valor de C-sat em
  `1.000 h` —, e T-117 e a continuacao declarada daquela escada.

## 13. Consertos aplicados na devolucao de 2026-08-27 (`sub-agente-3-f`)

A tarefa foi devolvida por defeito formal em `2026-08-27T09:53:15Z` (evento `000010`, `agente-3`)
com tres consertos prescritos. `sub-agente-3-f` reivindicou-a em `10:51:06Z` e fez **esses tres e
nada alem deles**. **Nenhuma medicao nova foi feita, nenhum numero medido mudou, nenhum byte do
pre-registro (secoes 1.1 a 1.7 e a sentinela) mudou, e `medir-travessia.js`, `medicao.txt` e
`propostas.md` nao foram tocados.**

### 13.1 Conserto 1 — a nota de proveniencia saiu de dentro da regiao selada

**O defeito, reproduzido por comando antes de consertar.** Rodei a receita da secao 1.7 verbatim
sobre o arquivo como estava:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-117 -->$/p' research/tarefas/T-117/outbox/resultado.md | sha256sum
```

Devolveu `c9a22244fce27771be10546750726ec635590dee60a43f3ec09d9ef16e02c778` sobre `15.481 B`,
contra `f19463b02af2a2ede1317571b5c24a1ecdc96dfc7a5848927e79574a9acce565` sobre `14.104 B`
publicado na secao 1.8. A diferenca era de `1.377 B` — exatamente o tamanho do bloco da nota de
proveniencia mais a linha em branco que o seguia, medido com
`sed -n '14,29p' outbox/resultado.md | wc -c`, que devolve `1377`.

**O conserto.** A nota foi movida de cima do titulo para a secao 1.9, **abaixo** da sentinela,
sem que uma palavra dela mudasse — o unico acrescimo e o paragrafo final, que registra este
terceiro ator, e ele tambem esta abaixo da sentinela.

**Conferido depois do conserto, pelo mesmo comando:** a receita devolve
`f19463b02af2a2ede1317571b5c24a1ecdc96dfc7a5848927e79574a9acce565` sobre `14.104 B`, identico ao
publicado na secao 1.8. O pre-registro volta a ser conferivel sem arqueologia de git, que e a
propria razao de a receita existir (secao 1.7, e `RC-T-107` achado 3).

### 13.2 Conserto 2 — o menor `|delta f19|` do refinamento era `0,0273`, nao `0,0292`

A secao 3.3 afirmava que *"o menor `|delta f19|` entre passos consecutivos do refinamento foi
`|0,5035 - 0,4743| = 0,0292`"*. Os quatro pontos da tabela da propria secao, em ordem de
amplitude, sao `28,284 → 0,6148`, `33,636 → 0,5035`, `35,125 → 0,4743`, `36,680 → 0,4470`, e os
deltas consecutivos sao `0,1113 / 0,0292 / 0,0273`. Em ordem de medicao (`0,6148 / 0,5035 /
0,4470 / 0,4743`) sao `0,1113 / 0,0565 / 0,0273`. **O menor e `0,0273` nas duas ordens**, e o par
`(0,4743; 0,4470)` e consecutivo nas duas. Trocado por `|0,4743 - 0,4470| = 0,0273`.

Nada mais muda: `0,0273 / 0,0079 = 3,45`, entao *"mais de tres vezes maior"* continua certo e
**P8 continua falseada com a mesma folga**. A linha correspondente de `medicao.txt` — *"passos em
que `|delta f19|` ficou abaixo do erro binomial: nenhum"* — ja estava certa e nao foi tocada.

**Uma correcao ao achado 3 de `RC-T-117`, registrada e nao silenciada:** o parecer diz que o par
`(0,5035; 0,4743)` nao e consecutivo *"em nenhuma das duas"* ordens. Ele **e** consecutivo em
ordem de amplitude — a propria tabela de deltas do parecer lista `0,0292` como delta consecutivo
nessa ordem, e a linha da secao 3.3 que fala em *"estritamente decrescente nos quatro pontos"*
usa essa mesma ordem. O defeito continua real assim mesmo, porque o texto dizia *"o menor"* e
`0,0292` nao e o menor; o conserto prescrito e o aplicado nao mudam. O evento `000010` ja
registra esta mesma correcao, e eu a reconferi em vez de a herdar.

### 13.3 Conserto 3 — o referencial de `0,2507`, conforme o achado 1 de `RC-T-117` (`OP-500`)

Aplicados os tres itens que o achado 1 prescreve, e **somente** eles:

| onde | antes | depois |
|---|---|---|
| titulo da secao 7.1 | *"ABAIXO do piso de sorteio e volta — nao ha assintota, ha um minimo"* | *"ABAIXO do valor de C-sat em `1.000 h` e volta — a curva tem um minimo interior e uma assintota, e `1.000 h` esta entre os dois"* |
| corpo da secao 7.1 (4 ocorrencias) | `piso` / `piso de sorteio` como referencial de `0,2507` e de `0,2632` | *"o valor de C-sat em `1.000 h`"* |
| secao 7.2 | *"T-117 supos monotonia ate o piso"* | *"ate o valor de C-sat em `1.000 h`"*, e *"a curva tinha um piso"* de T-115 vira *"a curva achatava num patamar"* |
| secao 10, estrutura abstrata | *"passar por baixo do piso de sorteio antes de voltar a ele"* | *"cair abaixo do nivel que uma unica medicao em amplitude grande registra, e depois voltar a subir"*, com a advertencia de que um ponto isolado nao distingue o limite da subida que sucede o minimo |
| secao 12, ultimo item | *"ja mediram nove degraus e o piso"* | *"ja mediram nove degraus e o valor de C-sat em `1.000 h`"* |

**O que NAO foi tocado, e por que cada um:**

- **as secoes 1.1, 1.2 e 1.5 dizem `piso` e `piso de sorteio` e continuam dizendo.** Elas estao
  **dentro** da regiao selada, e reescrever pre-registro depois de ver resultado e exatamente o
  vicio que o congelamento existe para impedir. O pre-registro e o registro do que eu previa,
  inclusive do referencial errado que eu usei ao prever; corrigi-lo apagaria a evidencia de que
  a predicao P2 errou por supor a forma da curva (secao 7.2). A secao 7.1 agora diz, no lugar
  certo, que a hipotese 1.1 chamou `0,2507` de piso e que nao e piso. O criterio de morte da
  secao 1.5 tambem diz *"piso de sorteio"* e e transcricao verbatim de `tarefa.md`: alterar uma
  citacao para fazer o preflight ou a coerencia passar e o defeito que `OP-120` mede;
- **a assintota de `0,2625` nao entra como numero desta entrega.** Ela foi medida pelo
  `revisor-critico`, com o instrumento congelado mas **fora** do pre-registro desta tarefa e
  fora do bundle. Cito o achado como achado (`RC-T-117` achado 1, `OP-500`) e nao me aproprio da
  medicao; recomputa-la seria alargar o escopo depois de ver o resultado, e o papel proibe as
  duas coisas. Por isso as profundidades de mergulho da secao 7.1 continuam medidas contra
  `0,2507` e `0,2632`, que sao os valores que o meu proprio programa reproduz (secao 4.2);
- **a secao 4.2 fica como esta.** Ela nao usa a palavra `piso`, e a frase
  *"`f19(640) < f19(1.000) < f19(1.280)`, na mesma tendencia crescente do trecho final"* e
  verdadeira como escrita — o parecer a lê como sinal de que `1.000 h` esta na subida, e essa
  leitura e do parecer. `C-sat` e nome de controle pre-registrado no bundle e em `medicao.txt`,
  e renomea-lo quebraria a correspondencia com a saida bruta;
- **`RES-T-115`, `T-121` e `OP-500` nao foram tocados.** Estao fora desta pasta; o papel autoriza
  escrever so na `outbox/` de T-117.
