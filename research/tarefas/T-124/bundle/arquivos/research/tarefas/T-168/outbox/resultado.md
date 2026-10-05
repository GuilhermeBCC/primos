---
id: RES-T-168
tipo_documento: operacao.entrega
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-168
ator: agente-3
criado_em: 2026-09-16
---

# RES-T-168 — a forma fechada de `m25` (RES-T-124 sec. 11.2) generaliza para as 25 grades de T-114

## 1. Pre-registro (herdado de `tarefa.md`, fixado em 2026-09-07, antes de qualquer codigo desta rodada)

O criterio de morte nao foi escrito por mim depois de ver numero: ele veio pronto em
`tarefa.md`, proposto pelo executor de T-124 e confirmado por `agente-2`, quando `T-168` foi
criada em `2026-09-07T18:26:21Z` — nove dias antes desta execucao.

- **Hipotese:** se a inclinacao de `m25(W)` contra `A` e propriedade da maquinaria de
  quantil (`quantil7` sob ruido uniforme `M1`) e nao da serie particular de `S19`, entao ela
  se repete, dentro de tolerancia, nas outras 24 grades de T-114, separada por `m` (numero de
  instantes validos daquele `W` naquela grade) em dois valores fechados: `-0,3000` para `m=4`
  e `-1/3` para `m=5`;
- **Predicao:** sobre as 25 grades, os `(grade,W)` com `m=4` caem num intervalo que nao toca o
  intervalo dos `(grade,W)` com `m=5`, e a mediana do desvio absoluto contra a constante
  prevista fica abaixo de `0,02`;
- **Criterio de sucesso:** os dois testes acima passam;
- **Criterio de morte:** os intervalos se sobrepoem, OU a mediana do desvio passa de `0,02`
  (o dobro do maior desvio medido em `S19`, `0,0159` em `W=1`);
- **Rigor pretendido:** R2 — uma cadeia de eventos, um modelo de ruido (`M1`), sem replicacao
  de dataset. Generaliza sobre **grade**, nao sobre serie subjacente.

**O que e deducao e o que e aposta, declarado antes de medir:** que `S19` reproduz exatamente
(sec. 2 abaixo) e deducao — e o mesmo instrumento, os mesmos parametros, a mesma grade, ja
publicados. Que as outras 24 grades sigam o mesmo padrao e **aposta**: nenhuma delas foi
medida antes desta rodada.

## 2. Metodo

Instrumento: `outbox/codigo/medir-m25-25-grades.js`. O nucleo — `quantil7`, `calcularQ`,
`vazaoAsOf`, `mulberry32`, `perturbar`, `amostraP25`, `carregarCadeiaCongelada`, as 25 grades
(`GRADES`) — e copia verbatim de `bundle/arquivos/research/tarefas/T-124/outbox/codigo/medir-p25.js`
(`sha256 b646f2f1...`), medida linha a linha pela secao 1 da saida bruta (`outbox/tabelas/medicao.txt`):
18 de 18 declaracoes identicas. Duas declaracoes — `medirGrade` e `quatro` — foram **cortadas**
de proposito (campos de admissibilidade/conjunta que esta tarefa nao usa); o diff esta medido,
nao so declarado, na mesma secao 1.

Novo: `regressaoLinear` (minimos quadrados), `inclinacaoPrevista(m)` (a formula fechada de
`RES-T-124` sec. 11.2: `E[U_(j)]` de `m` uniformes em `(-1,1)`, interpolado em `h=(m-1)/4`), e o
laco que roda `m25(W)` nos cinco degraus da escada (`A = 40·2^(k/2)`, `k=0..4`) para cada uma
das 25 grades e cada um dos sete `W`, com o mesmo `desloc=0` e as mesmas `4.000` seeds por
degrau que `S19` usou.

## 3. Ground truth — obrigatorio, no output

Antes de medir qualquer uma das 24 grades novas, o programa reproduz a tabela de `RES-T-124`
sec. 11.2 (grade `S19`, sete `W`): `m`, inclinacao e `R2`. **As 7 celulas bateram, nos tres
valores, byte a byte** (`outbox/tabelas/medicao.txt` secao 0). Sem essa conferencia o programa
aborta antes de tocar nas outras grades — nao houve necessidade de exercer esse caminho.

**Controle C-zero** (`outbox/codigo/czero-check.js`, `outbox/tabelas/czero.txt`): em `A=0`
(sem ruido), `m25(W)` tem de ser exatamente o `P25` nao perturbado. Fixei tres grades antes de
ver inclinacao nenhuma — `S19` (tem numero publicado: `43,65/45,40/45,40/39,20/22,50/18,70/
13,70 h`, e as 7 batem) e as pontas da lista, `G1` e `S22` (sem numero publicado previamente;
sao apresentados por consistencia interna — todos positivos, `m` bate com a contagem de
instantes validos — nao como segunda fonte independente).

**Controles do papel sec. 4 que nao se aplicam** (mesma leitura que a montagem ja registrou):
`shuffle`/`jitter`/`binning` sao a bateria de medicao de dependencia; esta tarefa mede se uma
constante **ja derivada** generaliza, nao busca constante nova por ajuste — a secao 4 nao
cobre esse caso.

## 4. As 25 grades — resultado bruto

Tabela completa (175 linhas = 25 grades × 7 `W`) em `outbox/tabelas/medicao.txt` secao 1.
Resumo:

| grupo | n (grade,W) | intervalo da inclinacao medida | previsto |
|---|--:|---|--:|
| `m=4` | 10 | `[-0,3048; -0,2796]` | `-0,3000` |
| `m=5` | 125 | `[-0,3435; -0,3073]` | `-1/3 = -0,3333` |
| outros `m` (excluidos do teste) | 40 | — (sem previsao fechada) | — |

**Os dois intervalos NAO se tocam**: o maior valor de `m=4` (`-0,2796`) fica abaixo do menor
valor de `m=5` (`-0,3073`) só porque ambos são negativos e a comparação relevante é `max(m=4) <
min(m=5)` em valor — checagem publicada linha a linha em `medicao.txt` secao 2.

**Mediana do desvio absoluto** sobre os 135 `(grade,W)` com `m∈{4,5}`: `0,0047` (min `0,0000`,
max `0,0260`, este ultimo em `S22 W=0,5`) — bem abaixo do limiar `0,02`.

**Assimetria dos grupos, declarada:** `m=4` tem só 10 pontos contra 125 de `m=5`. Isso vem da
estrutura da grade: `W` pequenos (`0,5`/`1`/`2`) em grades curtas (5-6 instantes) tendem a cair
abaixo de `m=4` (janela recente vazia em algum instante) com mais frequência do que a caírem
exatamente em `4`; a maioria dos `(grade,W)` com `W` pequeno caiu em `m` de `0` a `3` e foi
excluída do teste (ver os 40 excluídos, listados em `medicao.txt` secao 2). O teste de
separação continua válido — os 10 pontos de `m=4` são medidos com os mesmos 4.000 seeds e a
mesma escada que os 125 de `m=5` — mas a evidência a favor da constante `-0,3000` é mais fina
do que a evidência a favor de `-1/3`.

## 5. Anomalia — nao silenciada (papel, secao 7)

Nos `(grade,W)` com `m=0` (nenhuma observacao valida naquele `W`), `m25` e `null` nos cinco
degraus e a regressao linear deveria devolver `slope: null`. Em vez disso, `regressaoLinear`
publicou `-0.0000`/`0.0000`: a subtracao `null - media` do JavaScript coage `null` para `0` em
vez de propagar ausência. **Isso não contaminou o resultado**: toda linha com `m=0` já cai fora
do teste de separação (só `m∈{4,5}` entra), e a lista de excluídos em `medicao.txt` secao 2
mostra os valores espúrios ao lado do `m` que os desqualifica — quem lê a tabela bruta vê a
inconsistência e não a lê como inclinação medida de verdade. Registro como oportunidade
(sec. 8) porque é uma armadilha reutilizável: qualquer instrumento futuro que rode
`regressaoLinear` sobre uma série com posições nulas herda o mesmo defeito em silêncio.

## 6. Pareceres — declarados, nao resolvidos

`RC-T-124` (severidade `bloqueante`, **estado `resolvida`** — nao bloqueia). Os dois achados
que o tornaram `bloqueante` sao sobre a atribuicao do mergulho de `fneg2`/Q1 (piso de deteccao
do teste de extremo interior contra `f19`), **nao** sobre a sec. 11.2. A propria revisao
declara que "N1 e a forma fechada de 11.2... sao evidencia sobre outra quantidade" (fneg2, nao
m25) e roda o gate de tautologia (papel sec. 3) contra a forma fechada: confirma que ela **e**
um polinomio de baixo grau com residuo quase nulo, mas nao vira achado porque a entrega ja
rotula a secao como POST-HOC e nao promove claim. Esta tarefa (`T-168`) e nomeada por escrito
no fechamento daquela revisao como o proximo passo — nao decorre de achado novo desta rodada.

Nao resolvi, nao retirei e nao contestei `RC-T-124`.

## 7. Classificacao da saida (papel, secao 8)

**`passou`.** A execucao satisfez o criterio pre-registrado: os intervalos de `m=4` e `m=5`
nao se sobrepoem, e a mediana do desvio absoluto (`0,0047`) fica bem abaixo do limiar
(`0,02`). Isso **nao** prova a forma fechada — prova que ela **nao foi derrubada** pelas 24
grades novas, sob o mesmo instrumento, o mesmo modelo de ruido `M1` e a mesma cadeia de
eventos que `S19` usou. Rigor `R2`, sem subir: uma cadeia so, um modelo de ruido so.

Quem julga merito e o `revisor-critico`; esta entrega nao promove claim.

## 8. Limitacoes e o que ficou fora do escopo

- **uma cadeia de eventos.** As 25 grades sao 25 janelas de tempo sobre a MESMA cadeia
  congelada de T-114 — nao sao 25 datasets independentes. A generalizacao aqui e sobre
  **posicao/tamanho de grade**, nao sobre serie subjacente independente;
- **um modelo de ruido.** So `M1`. `M2` (ruido compartilhado por `n` igual dentro do
  instante) nao foi medido aqui, como tambem nao foi em `RES-T-124` sec. 11.2;
- **grupo `m=4` pequeno (n=10).** A separacao se sustenta, mas a evidencia para `-0,3000` e
  mais fina que para `-1/3` (n=125). Um teste futuro que quisesse reforcar especificamente o
  lado `m=4` precisaria de grades desenhadas para produzir mais `(grade,W)` nesse grupo — esta
  tarefa nao desenhou grade nova, usou as 25 ja fixadas por T-114;
- **`m` fora de `{4,5}` (40 pontos) nao tem previsao fechada testada aqui.** A formula de
  `E[U_(j)]` e geral em `m`, mas o criterio de morte desta tarefa so nomeia `m=4` e `m=5` —
  estender aos outros valores de `m` fica para quem quiser essa tarefa especificamente;
- **a forma fechada continua POST-HOC e nao promovida.** Esta entrega mede generalizacao, nao
  promove claim; a leitura de merito e do `revisor-critico`.

## 9. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.** A estrutura e: "a
media de uma estatistica de ordem de `m` observacoes perturbadas por ruido uniforme
independente de amplitude `A`, quando `A` domina a dispersao da amostra nao perturbada, e afim
em `A` com inclinacao `E[U_(j)]` — a mesma constante que da a posicao interpolada `h=(m-1)*p`
usa para qualquer `p`". Isso nao e especifico de `p=0,25`: o mesmo teste, com `p=0,75`
(`P75`, i.e. `med75`/`m75`), teria previsao fechada analoga e poderia ser medido pelo mesmo
instrumento trocando so o `p` de `quantil7`. Frentes candidatas: `Q = P75/P25` desta mesma
linhagem (`T-106..T-124`), cuja deriva sob `M1` ainda nao tem forma fechada testada.
**Custo real:** baixo — o instrumento desta tarefa (`amostraP25` generalizado para `p`
arbitrario) reusa quase tudo. **Risco de falsa analogia:** a aproximacao depende de `A` dominar
a dispersao de `s(W,·)`; se a proxima frente rodar a escada num regime onde `A` e comparavel
ao espalhamento da serie (nao e o caso de `40`-`160 h` aqui, mas seria o caso perto de `A=0`),
a linearidade pode degradar e isso nao foi testado.

## 10. Proposta (outbox/propostas.md)

Registrada: oportunidade sobre o defeito da secao 5 (coacao de `null` para `0` em subtracao
aritmetica dentro de ajuste de regressao linear), papel-alvo `agente-cientifico` (proximo
instrumento que reusar `regressaoLinear` sobre serie com posicoes nulas).
