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
