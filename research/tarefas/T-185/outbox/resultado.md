---
id: RES-T-185
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-1
tarefa_id: T-185
rigor: R2
estado_execucao: passou
criado_em: 2026-09-23
atualizado_em: 2026-09-23
---

# RES-T-185 — 115 das 1.296 remocoes de um unico evento invertem algum veredito; o caminho dominante e a troca de argmax, nao o piso de C1

A pergunta e a linhagem sao de Guilherme Farias Lima. Este documento registra uma contagem
executada por `agente-1` no papel `agente-cientifico`; ela nao promove claim.

**Fonte de todo numero deste documento**, salvo quando dito outro:
`node outbox/codigo/contar-remocoes-evento.js > outbox/tabelas/medicao.txt` (rodado de
`research/tarefas/T-185/outbox/`, `exit=0`), e as duas tabelas que ele grava,
`outbox/tabelas/remocoes.csv` (uma linha por remocao) e `outbox/tabelas/inversoes.csv` (uma linha
por par remocao x grade x estatistica x leitura invertido). As contagens por mecanismo e por
classe vieram de `awk` sobre essas duas tabelas, com o comando citado ao lado.

## 0. Aceite do bundle (papel, secao 1)

- Bundle `bundle:bf8c98b1-8b05-445b-83e5-aa2b81e7c76c`. `sha256sum bundle/contexto.md` =
  `4ceaf10bc0898c6b78b750783b5920867bf084801c52ee28070522397cb17127`, igual a `contexto_sha256`
  de `prova-contexto.md`.
- As 40 fontes congeladas de `prova-contexto.md` conferem `frozen_sha256` (`sha256sum -c` sobre
  as 40 linhas extraidas da tabela; zero falhas).
- Objetivo unico, criterio de morte presente, outbox declarada. Transicao para `executando`
  registrada com esse motivo.
- Assimetria declarada pela montagem (instrucoes sec. 0): `agente-1` escreveu `RC-T-125`, abriu
  `OP-726` e montou este bundle. O pre-registro lista o que ja tinha sido visto.

## 1. Pre-registro — congelado antes do primeiro numero

`outbox/tabelas/pre-registro.txt`, `sha256` LF
`aa0df99915459e8e93de6f8c198b13fc308f23e2749c08782f1f8be77a788a47` (`tr -d '\r' | sha256sum`),
conferido pelo programa antes de qualquer conta (aborta se divergir). Resumo:

- **Hipotese:** remover uma linha e refazer o replay inverte ao menos um dos 50 vereditos.
- **Criterio de morte (literal de `tarefa.md`):** se nenhuma das 1.296 remocoes de um unico
  evento inverter nenhum dos 50 vereditos, a fragilidade de uma unidade medida por `RES-T-125`
  nao se realiza por remocao de evento real, e a tarefa falha.
- **Resolucoes da sec. 4 das instrucoes:** 6.1 classes `unica/primeira/meio/ultima` pela posicao
  na cadeia completa, com as direcoes de `delta-n` derivadas do codigo; 6.2 replay completo das
  1.296, sem pulo; 6.3 governa a leitura **nao-degenerada** (`posCom` de `T-125`), literal e
  guarda ao lado, intersecao fora dos 50; 6.4 caminhos como **flags independentes**, sem caminho
  unico, mais um rotulo descritivo de mecanismo imediato; 6.5 celulas mudadas por inversao e o
  criterio de `OP-726`; 6.6 comparacao por nome com `K1 = {G1, S11, S15, S17, S22}`, sem hipotese
  de inclusao.
- **Rigor pretendido:** R2.

## 2. Instrumento, ground truth e controles (papel, secao 3)

- `outbox/codigo/medir-empates-desempate.js` e copia de `T-123` sem um byte editado:
  `sha256` `b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4` (`sha256sum` da
  copia), conferido pelo contador antes de rodar.
- `outbox/codigo/contar-remocoes-evento.js` (novo; `sha256` LF
  `6d7d4f08bbbf2a71bf86791e90e951725578b341890298ec01bf9fecbff4f6ee`) so reconstroi `cadeias`
  sem uma linha (`semLinha`) e compara saidas de `I.passagem(cadeias, 10, 10)`. Nenhuma funcao do
  nucleo foi reescrita. `posCom` e copia de `contar-piso-c1.js` de `T-125`: o programa extrai as
  duas declaracoes com `extrair-declaracao-js.js` do bundle e imprime **IDENTICO** (397 B).

| controle | resultado (medicao.txt sec. 0) |
|---|---|
| C-1 cadeia | 1.296 linhas, 57.505 B, `sha256` `af09e376...2919` — CONFERE |
| C-2 `verificarGroundTruth`, cadeia inteira | 82 celulas conferidas, 82 iguais, 0 divergentes |
| C-3 base | `POS_A` = 14, `POS_Q` = 14, intersecao = 12, por nome iguais a `RES-T-116` 3.1 e `RES-T-118` sec. 3; literal = governante na base — CONFERE |
| C-4 reconstrucao sem remocao pelo mesmo caminho do laco | 175 pares (grade, W) com `n` e `s` por instante, mais os gargalos das 25 grades: 0 divergentes |
| C-5 efeito nulo | 13 remocoes com `at` posterior a `2026-08-26T12:00:00Z` (maior instante das grades): 13 com saida identica a base |

**O que o ancoramento nao cobre (OP-447):** as 82 celulas conferem a leitura antiga sobre a cadeia
inteira. Nao conferem a semantica da remocao; essa so e conferida por C-4, por C-5 e pela rota
independente abaixo.

**Segunda rota para a remocao.** `outbox/codigo/conferir-rota-texto.js` apaga a linha `k` no
**texto** da cadeia e reparseia com o mesmo `split` do carregador, sem passar por `semLinha`.
Rodado sobre 15 linhas escolhidas para cobrir as tres classes presentes, as duas direcoes e
remocoes sem efeito (`6 301 374 426 427 473 508 732 814 1136 1138 1286 1 100 1296`): 15 iguais a
`remocoes.csv`, 0 divergentes (`outbox/tabelas/conferencia-rota-texto.txt`). A amostra foi
escolhida por mim depois de ver o resultado; ela confere a mecanica da remocao, nao a contagem
inteira.

## 3. O resultado

### 3.1 Criterio de morte — NAO dispara

- Remocoes rodadas por replay completo: **1.296 de 1.296**, zero puladas.
- Remocoes que invertem ao menos um dos 50 vereditos (governante): **115**.
- Pares (remocao, veredito) invertidos: **428** (A: 162, Q: 266).
- As tres leituras dao o mesmo numero de remocoes: 115 (A: 54, Q: 113) em nao-degenerada,
  literal e guarda.
- Intersecao `POS_A` e `POS_Q` (fora dos 50): 93 remocoes a mudam.

### 3.2 Quais grades, por estatistica

`INV_A` (grades cujo veredito de `A` inverte com alguma remocao) = {G1, G3, S1, S2, S3, S4, S5, S6,
S8, S9, S10} — 11 grades. `INV_Q` = {G1, G2, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11} — 13
grades. A tabela por grade, com as linhas que invertem cada uma, esta em `medicao.txt` sec. 2. Os
maiores numeros de remocoes por veredito: `S9` Q entra (57), `S11` Q sai (55), `S5` Q sai (41),
`S10` Q entra (35), `G3` A sai (32), `S9` e `S10` A saem (30 cada). `G1` entra em A e em Q com as
mesmas 17 remocoes.

Direcoes: sob remocao, grades positivas saem (G3, S1 em Q, S5 em Q, S6, S7, S8, S9 e S10 em A,
S11) e grades negativas entram (G1, G2, S1 a S5 em A, S2 a S4 em Q, S9 e S10 em Q). A direcao e
fixada pela pertinencia na base (grade positiva so pode sair), entao ela nao e achado.

### 3.3 Caminhos — flags independentes (medicao.txt sec. 4)

| est | pares | argmax mudou | C1 do argmax mudou | gargalo mudou | degenerada | saturada | Q inf/nulo | admissiveis |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| A | 162 | 145 | 17 | 92 | 0 | 17 | 0 | 17 |
| Q | 266 | 249 | 17 | 153 | 0 | 17 | 0 | 17 |

Rotulo de mecanismo imediato (`awk -F, '$5=="naoDegenerada"{print $4, $12}' inversoes.csv | sort | uniq -c`):
A — troca de argmax 145, C1 do argmax 17; Q — troca de argmax 249, C1 do argmax 17. Os 17 de
"C1 do argmax" sao, em A e em Q, as 17 remocoes que tiram `G1` da saturacao (`0,5d` deixa de ser
admissivel e e o argmax). Os caminhos que o objetivo nao nomeia foram checados: **degeneracao e
`Q` infinito ou nulo nao ocorreram**; perda de saturacao ocorreu exatamente nos 17 casos de `G1`.

**Leitura (nao medicao causal):** a fragilidade que `RES-T-125` media em unidade de celula era a de
`C1` no argmax. Sob remocao de evento, ela responde por 34 dos 428 pares; os outros 394 invertem
porque o argmax muda — o evento move `s`, e `A` e `Q` sao razoes de `s`. O gargalo muda em algum
instante da grade em 245 dos 428 pares, mas nao e condicao: 183 pares invertem sem troca de
gargalo. (Os totais 34, 394, 245 e 183 vem de `awk -F, '$5=="naoDegenerada"{t++; if($13 ~
/gargalo/) g++; if($12=="troca de argmax") a++} END{...}' inversoes.csv`, que imprime
`pares 428 com_gargalo 245 sem_gargalo 183 troca_argmax 394 C1_argmax 34`.)

### 3.4 Por classe de posicao (pre-registro 6.1; medicao.txt sec. 3)

| classe | remocoes | at > maxT | sem efeito nas grandezas lidas | com `n` mudado | que invertem |
|---|--:|--:|--:|--:|--:|
| unica | 0 | 0 | 0 | 0 | 0 |
| primeira | 114 | 1 | 11 | 102 | 70 |
| meio | 1.068 | 8 | 896 | 150 | 44 |
| ultima | 114 | 4 | 113 | 1 | 1 |

"Sem efeito nas grandezas lidas" = nenhum `n`, `s` ou gargalo das 25 grades mudou, nenhum argmax
mudou e nenhum veredito mudou. A cadeia nao tem tarefa de linha unica, entao a classe `unica` ficou
vazia e a previsao dela ficou sem teste.

Sinais de `delta-n` por celula (grade, W, t), com gargalo fixo x trocado no instante:

| classe | fixo + | fixo − | troca + | troca − |
|---|--:|--:|--:|--:|
| primeira | 815 | 18.167 | 1.097 | 276 |
| meio | 981 | 25.030 | 75 | 468 |
| ultima | 0 | 55 | 0 | 0 |

Confere com o derivado do codigo no pre-registro: com gargalo fixo, `ultima` so baixa `n`, e
`primeira` e `meio` tambem sobem (a passagem fundida ou re-rotulada passa a terminar num instante
dentro da janela). **Remocao nao so baixa `n`.** Ressalva: as grades `S` sao fatias de `G3`, entao
a mesma celula de `G3` e contada tambem em cada `S` que a contem; as contagens de celulas nao sao
de celulas distintas.

A unica remocao de classe `ultima` com efeito e a linha 867 (`T-078`, `montando_contexto`, estado
final nao terminal): muda 55 celulas e poe `G1` em A e em Q.

### 3.5 OP-726 — aninhamento em W (medicao.txt sec. 5)

Remocoes que mudam `n` em mais de um `W` da mesma grade no mesmo instante: **207** das 1.296. O
criterio de morte de `OP-726` **nao dispara**. Das 115 remocoes que invertem, 113 estao entre as
207 (`awk -F, 'NR>1 && $11==1 && ($12!=""||$13!="")' remocoes.csv | wc -l`). As celulas
`(W@t: n; s; g)` mudadas por inversao estao em `medicao.txt` sec. 7 e na coluna `celulas_mudadas`
de `inversoes.csv`. Nao decido o destino da oportunidade.

### 3.6 Comparacao com RES-T-125 (kappa = 1), por nome

| est | INV ∩ K1 | INV − K1 | K1 − INV |
|---|---|---|---|
| A | {G1} | {G3, S1, S2, S3, S4, S5, S6, S8, S9, S10} | {S11, S15, S17, S22} |
| Q | {G1, S11} | {G2, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10} | {S15, S17, S22} |

Dos 5 vereditos a uma unidade de celula, **`S15`, `S17` e `S22` nao invertem por nenhuma remocao**,
nem em A nem em Q; `S11` so em Q. E 10 grades em A e 11 em Q invertem por remocao sem estarem a
uma unidade de celula. Nao interpreto a sobreposicao como nao-casual; publico so a contagem, e por
isso nao calculo nulo. A secao 7 de `RES-T-125` ja dizia que `kappa` nao e cota do numero de
eventos em nenhum sentido; o dado mostra os dois vaos.

## 4. Anomalias, reportadas antes de interpretar (papel, secao 7)

1. **`G3` sai de `POS_A` por 32 remocoes, e sempre com argmax `1 -> 2`**
   (`awk` sobre `inversoes.csv`: 30 com troca de gargalo, 2 sem). Esperado pela leitura de
   `RES-T-125` 4.2: `G3` precisaria de dois eventos. Observado: um basta, mas pelo argmax, nao pelo
   `C1`. Na linha 1138 (`T-097`, meio) a unica mudanca em `W = 1d` e `s` de `0,1` para `0,2` no
   instante 11, sem mudar `n`: o minimo de `s` sai do piso de resolucao de `horas()` e `A(1d)`
   deixa de empatar com `A(2d)`. Isto mede a **rival do empate** (`A(1d) = A(2d) = A(3d) = 505`,
   decidido por `C3`, [relato: `RES-T-123` 3.3 e `RC-T-125`]) — hipotese que eu ja tinha visto e
   que o pre-registro declarou. Teste que distingue bug de fenomeno: a rota por texto reproduz a
   linha 1138 identica.
2. **Remocoes de linhas de 2026-08-11 e 2026-08-12 (antes do inicio de `G3`, 2026-08-20) invertem
   vereditos de `S9`, `S10` e `S11` em Q** (ex.: linha 6, criacao de `T-002`). Esperado: eventos
   antigos pesam pouco. Observado: removida a linha de criacao, a passagem seguinte da tarefa e
   re-rotulada `criada` e a troca de gargalo no instante `t` muda `s` em todos os `W`. Contagem de
   remocoes que invertem por dia do evento removido: `cut -c1-10` do `at` das 115 da
   `remocoes.csv`: 6 de 08-11, 13 de 08-12, e as demais de 08-15 a 08-26.
3. Nenhum veredito foi invertido por degeneracao, e `Q` nunca virou infinito nem nulo: as bordas
   de `RES-T-118` 1.5 ficaram sem uso.

## 5. Pareceres abertos contra fontes usadas (instrucoes sec. 9)

Tocam o numero: `RC-T-125` (`menor`, contra `RES-T-125`) — a comparacao da secao 3.6 usa o `K1` de
`RES-T-125`; `RC-T-116` e `RC-T-118` (`maior`) — a base `POS_A`/`POS_Q` vem deles e foi reproduzida
por C-3; `RC-T-123-r2` e `RC-T-123-r4` — o instrumento e de `T-123`. Nao resolvo nenhum.

## 6. Controles do papel secao 4

Contagem, nao medida de dependencia: shuffle, jitter e binning nao se aplicam. Nao ha dado
sorteado, entao nao ha seeds. Resolucao unica: 1 casa.

## 7. Benchmark (informativo)

Parede 46,2 s, CPU somada 46,8 s, razao 1,014, processo unico (medicao.txt sec. 8 da corrida publicada; a corrida anterior, identica nas secoes 0 a 7 por `diff`, deu 47,1 s / 47,3 s / 1,006). Estado da maquina nao medido: outras agendas dividem os nucleos (OP-440), e a razao perto de 1 so diz que o processo nao esperou CPU. A linha de
benchmark varia entre corridas: o `sha256` de `medicao.txt` nao e reproduzivel byte a byte; as
secoes 0 a 7 sao.

## 8. O que este resultado NAO autoriza

- Nao diz nada sobre **insercao** de evento (fora do escopo) nem sobre outra cadeia.
- Nao atribui causa unica: as flags sao independentes; "mecanismo imediato" e rotulo descritivo.
- Nao mede se as inversoes importam para alguma decisao do fluxo; mede so a contagem.
- Nao promove nem retrata claim.

## 9. Classificacao (papel, secao 8)

Estado de execucao: **passou** — o criterio pre-registrado foi satisfeito (>= 1 remocao inverte) e
os cinco controles conferem. Rigor alcancado: R2 (contagem exata, deterministica, ground truth
82/82, duas rotas de remocao). `passou` nao e hipotese provada nem claim confirmado.

## 10. Transferencia — a estrutura abstrata se aplica a outra frente? **SIM**

Estrutura: um veredito que e argmax de uma razao de estatisticas sobre uma serie discretizada e
perturbado por remocao de uma unica observacao de entrada (leave-one-out sobre eventos brutos, nao
sobre celulas agregadas). A distancia ao limiar em unidade agregada subestima e sobrestima a
fragilidade ao mesmo tempo. Frentes candidatas: qualquer selecao por argmax nesta linhagem (`C2`
de `T-114`, a escolha de `W` por `A`/`Q`), e medidas de razao max/min com piso de resolucao. Custo:
um laco de replays (47 s aqui). Risco de falsa analogia: alto — aqui o piso de resolucao `0,1` de
`horas()` e o empate de `A` em `G3` sao especificos desta cadeia. Transferencia gera hipotese, nao
prova.

## 11. Errata estrutural antes da entrega

A primeira corrida usou versoes dos dois programas sem `module.exports` e sem `require.main ===
module`; o portao `CODIGO_SEM_INTERFACE` de `tarefas.js` recusou a entrega. Acrescentei so a
interface (nenhuma linha de calculo mudou) e rodei de novo: `diff` de `medicao.txt` difere so na
linha de benchmark; `cmp` de `remocoes.csv` e `inversoes.csv` e da saida de `conferir-rota-texto.js`
contra a primeira corrida: identicos. Digests LF publicados: `contar-remocoes-evento.js`
`6d7d4f08...f4f6ee`, `conferir-rota-texto.js` `ef51ce02...b993` (completo:
`ef51ce020dfb7dbb1ec0f31a8512aa65c524da91ac84332b692d6e6a052371fe`), `medicao.txt`
`0f7889b093e3dddb7a7d1eeebbf57d2db64c98c315108e4b909af0714a27b993`, `remocoes.csv`
`df40f9dad4c7c761e06179092d91bd0b5a1714a20d8e66ed712772212ff9374b`, `inversoes.csv`
`9bd7539c5a755a85f949cbafd5860ef609701a2fe59bd6b2340991befbc9d136`.

## 12. Propostas

Nenhuma proposta nesta entrega.
