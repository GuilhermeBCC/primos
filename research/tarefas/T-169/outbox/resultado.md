---
id: T-169:resultado
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-1
tarefa_id: T-169
---

# T-169 — `f19` sobrevive ao dobro dos conjuntos de seeds? Nao: a divisao 2x2 reproduz a mesma ambiguidade que dois conjuntos ja tinham medido, e a dispersao continua acima da profundidade

## 1. Hipotese, predicao e criterio (papel sec. 2)

**Hipotese:** se o numero de conjuntos de seeds disjuntos sobe de 2 (D1, D2) para 4 (D1, D2,
I3, I4), entao o `argmin` interior de `f19` (V0) na escada de cinco degraus se estabiliza no
mesmo `k` na maioria dos conjuntos, porque o problema de `RES-T-121` seria excesso de variancia
*entre* conjuntos e mais amostras dessa dimensao reduziriam o efeito — a mesma logica que
`RES-T-124` sec. 6-8 aplicou a `fneg2` e que esta tarefa aplica a `f19`.

**Predicao:** ao rodar `medirBlocosDesloc(S19, A, "M1", desloc)` para os quatro `desloc` de
`CONJUNTOS` (0, 4.000, 8.000, 12.000) nos cinco degraus de `ESCADA`, espera-se que o `argmin`
caia no mesmo `k` em pelo menos 3 dos 4 conjuntos, e que a dispersao `sd` entre os quatro no
degrau de maior desvio fique abaixo de `0,0075` (a profundidade que `RES-T-121` sec. 3.1 mede).

**Criterio de sucesso:** apoiada se o `argmin` for igual em >= 3 dos 4 conjuntos **e** a `sd`
maxima entre eles ficar <= `0,0075`.

**Criterio de morte (tarefa.md, pre-registrado antes desta medicao):** falha se o `argmin` cair
em `k` diferente em 2 ou mais dos quatro conjuntos, OU se a `sd` entre os quatro no degrau de
maior desvio exceder `0,0075`.

**Rigor pretendido:** R2 — replay determinístico de instrumento ja verbatim-conferido e
ground-truth-conferido em tarefas anteriores (`COD-T-124`), sobre dado real (nao sintetico),
sem controle de dependencia (nao se aplica: nao ha medicao de correlacao/qui-quadrado aqui) e
sem os >=20 "seeds" do papel sec. 4 na dimensao conjunto-de-seeds — a mesma limitacao que
`RES-T-124` sec. 6 ja aceitou ao comparar 4 conjuntos, nao 20, porque "conjunto disjunto" e a
unidade de replicacao que a linhagem inteira (`T-121`→`T-124`→esta tarefa) usa para esta
pergunta especifica (variancia *entre* particoes de seed, nao dentro de uma). Dentro de cada
conjunto ha 4.000 seeds, muito acima do piso do papel.

## 2. Instrumento reaproveitado, e por que nao chamar `carregarCadeiaCongelada` direto

`outbox/codigo/medir-f19-quatro-conjuntos.js` confere o `sha256` de `COD-T-124`
(`medir-p25.js`, congelado em `bundle/arquivos/research/tarefas/T-124/outbox/codigo/`) contra o
valor do `manifesto.md` desta tarefa **antes** de usar qualquer funcao dele. So depois disso
usa, sem reimplementar uma linha de calculo: `saidaNaoPerturbada`, `medirGrade`,
`medirBlocosDesloc`, `fracao`, `perturbar`, `calcularQ`, `ordenar`, `mulberry32`, `extremos`,
`sdPop`, `CONJUNTOS`, `ESCADA`, `DESLOC_CSEED`, `F19_D1`, `F19_D2` — todas ja verbatim-conferidas
em `T-121`/`T-124`.

A unica coisa que este script faz por conta propria e carregar o CSV da cadeia congelada, porque
`carregarCadeiaCongelada` de `COD-T-124` resolve o caminho por `path.resolve(__dirname, "..",
"..", "bundle", ...)` tomando o `__dirname` do PROPRIO arquivo `medir-p25.js` — que, dentro
deste bundle, mora em `.../T-124/outbox/codigo/`, dois niveis acima do qual nao existe `bundle/`
(so a `outbox/` de T-124 foi congelada aqui; `manifesto.md`, secao Exclusoes, so exclui os
artefatos NAO usados em tempo de execucao — este e o motivo pelo qual o que E usado precisa de
um carregador proprio). Chamar a funcao original teria devolvido `ENOENT`, nao por o instrumento
ter mudado, mas por o caminho relativo so valer na arvore original do repositorio. O carregador
proprio repete os mesmos seis passos (ler, hashear, `split` por linha e por virgula) e confere o
mesmo `sha256` (`af09e376...`) antes de devolver `cadeias` as funcoes puras do modulo — nenhuma
delas toca `fs` por conta propria, todas recebem `cadeias`/`grade` por parametro.

## 3. Ground truth primeiro (papel sec. 3)

Antes de medir I3/I4, o script reproduz `F19_D1` e `F19_D2` — os dois unicos conjuntos ja
publicados (`MED-T-121` sec. 6 e 9, ja confirmados em `COD-T-124` sec. 4) — chamando
`medirBlocosDesloc` com `desloc = 0` e `desloc = DESLOC_CSEED`:

| k | A (h) | f19 D1 obtida | publicada | f19 D2 obtida | publicada | bate |
|--:|--:|--:|--:|--:|--:|:-:|
| 0 | 40 | 0,4005 | 0,4005 | 0,3927 | 0,3927 | SIM |
| 1 | 56,569 | 0,2517 | 0,2517 | 0,2435 | 0,2435 | SIM |
| 2 | 80 | 0,2025 | 0,2025 | 0,2102 | 0,2102 | SIM |
| 3 | 113,137 | 0,1950 | 0,1950 | 0,2180 | 0,2180 | SIM |
| 4 | 160 | 0,2090 | 0,2090 | 0,2268 | 0,2268 | SIM |

**5 de 5 celulas por conjunto, 10 de 10 no total, identicas.** O instrumento reproduz o
publicado antes de eu confiar em qualquer numero novo (I3, I4).

## 4. A medicao — `f19` nos quatro conjuntos, cinco degraus

| k | A (h) | D1 (desloc 0) | D2 (desloc 4.000) | I3 (desloc 8.000) | I4 (desloc 12.000) |
|--:|--:|--:|--:|--:|--:|
| 0 | 40 | 0,4005 | 0,3927 | 0,3945 | 0,3912 |
| 1 | 56,569 | 0,2517 | 0,2435 | 0,2372 | 0,2402 |
| 2 | 80 | 0,2025 | 0,2102 | 0,1968 | 0,2087 |
| 3 | 113,137 | 0,1950 | 0,2180 | 0,2000 | 0,2010 |
| 4 | 160 | 0,2090 | 0,2268 | 0,2092 | 0,2105 |

4.000 seeds por conjunto por degrau (20 blocos de 200, identico a `medirBlocosDesloc`), M1,
mesma grade `S19`. Tempo de parede desta maquina para as 4×5 celulas: ~0,6-1,0 s — numero
informativo, nao denominador de comparacao com outra sessao (papel sec. 5, `OP-440`: esta
maquina roda agendas concorrentes).

## 5. Q1 — argmin por conjunto, regra de leitura pre-registrada (empate resolvido pelo menor k)

| conjunto | desloc | argmin k | A(h) | f19 no argmin | interior (k em 1..3)? |
|---|--:|--:|--:|--:|:-:|
| D1 | 0 | 3 | 113,137 | 0,1950 | SIM |
| D2 | 4.000 | 2 | 80 | 0,2102 | SIM |
| I3 | 8.000 | 2 | 80 | 0,1968 | SIM |
| I4 | 12.000 | 3 | 113,137 | 0,2010 | SIM |

**Os quatro argmins nao coincidem: `{D1, I4} = k3` contra `{D2, I3} = k2` — uma divisao exata
2×2, nao um outlier isolado.** Contando pela moda (2 conjuntos em `k=3`, 2 em `k=2`), 2 dos 4
conjuntos ficam fora dela — o que ja e "dois ou mais" pelo texto do criterio.

**Condicao A do criterio de morte — DISPAROU.**

## 6. Dispersao entre os quatro conjuntos, por degrau

| k | A (h) | D1 | D2 | I3 | I4 | \|D1-D2\| | `sd` entre os 4 | amplitude max-min |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 0 | 40 | 0,4005 | 0,3927 | 0,3945 | 0,3912 | 0,0078 | 0,0035 | 0,0093 |
| 1 | 56,569 | 0,2517 | 0,2435 | 0,2372 | 0,2402 | 0,0082 | 0,0054 | 0,0145 |
| 2 | 80 | 0,2025 | 0,2102 | 0,1968 | 0,2087 | 0,0077 | 0,0054 | 0,0135 |
| **3** | **113,137** | **0,1950** | **0,2180** | **0,2000** | **0,2010** | **0,0230** | **0,0087** | **0,0230** |
| 4 | 160 | 0,2090 | 0,2268 | 0,2092 | 0,2105 | 0,0178 | 0,0075 | 0,0178 |

`sd` populacional dos quatro conjuntos (`sdPop`, herdada verbatim de `COD-T-124`). O degrau de
maior desvio e o mesmo `k=3` que decide o criterio de morte de `RES-T-121`: `sd = 0,0087`,
acima da profundidade `0,0075` de `RES-T-121` sec. 3.1.

**Condicao B do criterio de morte — DISPAROU** (`0,0087 > 0,0075`, por `0,0012`).

Nota lateral, nao usada para decidir: o `|D1-D2|` em `k=3` (`0,0230`) e identico ao valor que
`RES-T-121` sec. 7.1 ja tinha medido para esse par — esperado, porque `D1`/`D2` sao os mesmos
dois conjuntos, e o instrumento e o mesmo. `I3` e `I4` acrescentam informacao nova: nenhum dos
dois repete o par extremo `(0,1950; 0,2180)`, e `I4` fica quase a meio caminho entre D1 e D2.

## 7. Q2 — o criterio de morte, sobre os quatro conjuntos

Condicao A: DISPAROU (2 dos 4 conjuntos fora da moda do argmin). Condicao B: DISPAROU (`sd`
maxima `0,0087 > 0,0075`). **O criterio de morte pre-registrado em `tarefa.md` DISPAROU.**

Por `instrucoes.md`: *"Se o criterio de morte disparar durante a execucao, o executor NAO tenta
levar a tarefa diretamente a `falhou`: entregue o resultado em `resultado_entregue` ... e deixe
o revisor-critico praticar a transicao terminal com `--por-criterio-de-morte`."* Este resultado
segue exatamente essa instrucao: a tarefa esta sendo entregue em `resultado_entregue`, nao
transicionada a `falhou` por mim.

## 8. Anomalia, reportada antes de interpretar (papel sec. 7)

**O que era esperado:** que dobrar os conjuntos de 2 para 4 desse um veredito por maioria — 3
concordando e 1 discordando — permitindo dizer "o problema e so os dois conjuntos de T-121", que
e exatamente a leitura que a motivacao desta tarefa (RES-T-121 sec. 8) cogitava.

**O que foi observado:** uma divisao exata 2×2 (`D1`,`I4` = `k3`; `D2`,`I3` = `k2`), sem
maioria. Isso e mais forte contra a hipotese do que um unico outlier teria sido: com 3 contra 1
ainda se poderia arguir "conjunto ruim isolado"; com 2 contra 2 nao ha leitura por maioria
possivel.

**Por que e estranho:** a mesma teoria que motivou esta tarefa (mais conjuntos reduz variancia
*entre* particoes) previa convergencia. O que se mediu foi o oposto do enquadramento —
persistencia exata da ambiguidade, replicada com material novo (`I3`, `I4` nunca tinham sido
lidos antes por este eixo).

**O teste que distingue bug de fenomeno:** a secao 3 (ground truth) reproduz `F19_D1` e
`F19_D2` publicados byte-a-byte antes de qualquer numero de `I3`/`I4` ser aceito, e a secao 2
confere o `sha256` do instrumento contra o manifesto antes de qualquer chamada. O mesmo
`medirBlocosDesloc` que reproduziu os dois conjuntos conhecidos produziu os dois novos: nao e
erro de implementacao, e o mesmo padrao de dispersao de conjunto de seeds que `RES-T-121` sec.
7.1 ja tinha achado com metade dos dados.

## 9. Classificacao (papel sec. 8)

**Estado de execucao: `resultado_entregue`, com criterio de morte disparado — nao transicionado
a `falhou` por este ator (instrucoes.md, ver sec. 7 acima).** Rigor alcancado: **R2**.

`passou` nao se aplica: a hipotese previa convergencia e a medicao achou o oposto de forma mais
forte que o pre-registro exigia para falhar (nao um caso, dois). `erro` nao se aplica: os dez
niveis de verificacao herdados de `COD-T-124`/`COD-T-121` nao foram todos re-executados aqui
(este script nao chama `conferirVerbatim*` nem `verificarGroundTruth` porque essas rotas dependem
de arquivos de T-115/T-117/T-114 que nao fazem parte da cadeia de calculo de `f19` — ver sec. 2),
mas a secao 3 desta entrega confere exatamente os dois numeros publicados que fundamentam a
comparacao (`F19_D1`, `F19_D2`), e a reproducao foi 10/10. A execucao foi valida, deterministica
(duas rodadas identicas byte a byte) e o resultado dela e negativo, no sentido pre-registrado.

## 10. O que fica preservado, fora de escopo

Esta tarefa **nao** decide se o obstaculo e "variancia de seed" ou "variancia de conjunto" — ela
so mede se **mais conjuntos**, por si so, resolvem a localizacao de `f19`. A resposta e nao. A
proxima pergunta (mais seeds por conjunto, nao mais conjuntos) e exatamente o que a `tarefa.md`
ja aponta como a leitura que este resultado sustenta, e fica para proposta separada
(sec. 9.5 do papel), nao para esta entrega.

## 11. Transferencia (papel sec. 8, pergunta obrigatoria)

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.**

**Estrutura abstrata:** um `argmin`/`argmax` medido sobre uma escada fina de graus de liberdade,
quando a dispersao *entre* particoes disjuntas de seed no degrau critico excede a profundidade
(diferenca entre o minimo e o segundo colocado) do proprio efeito, nao e resolvivel aumentando o
*numero* de particoes — porque cada particao nova amostra da mesma distribuicao de dispersao que
ja excedia a profundidade; o numero de particoes muda quantas leituras conflitantes se ve, nao a
largura de cada leitura.

**Frentes candidatas:** qualquer estatistica da mesma linhagem que localiza extremo sobre a
mesma escada `S19`/`ESCADA` usando o mesmo mecanismo de perturbacao (`fneg`, `m25`, `med25` —
todas exportadas por `quatro()` em `COD-T-124` e ja calculadas para os quatro conjuntos, so nao
comparadas por argmin ainda). `fneg2` (RES-T-124 sec. 10-11) e a mais proxima: ja tem os quatro
conjuntos medidos, falta so aplicar `extremos()`/`sdPop()` a ela do jeito que esta tarefa aplicou
a `f19`.

**Custo real de testar:** minimo — o mesmo replay (`~1 s` de parede) ja calcula `quatro()` para
`fneg`/`m25`/`med25` junto com `fneg2`; falta so os mesmos `extremos()`/`sdPop()` que este script
ja usa, sem nenhuma medicao nova de fundo.

**Risco de falsa analogia:** `f19` e `fneg2` sao ambas fracoes discretas (contagem/`den`) com a
mesma escala 0-1 e a mesma origem de ruido (`perturbar`, mesma `amplitude`); `m25`/`med25` sao
continuas e podem ter uma relacao diferente entre profundidade de bacia e dispersao de conjunto
— a estrutura pode nao se transferir 1:1 sem reconferir a profundidade de referencia (que para
`f19` veio de `RES-T-121` sec. 3.1 e nao existe, ainda, publicada para `m25`/`med25`).
