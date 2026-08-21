---
id: RC-T-090
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-090
severidade: menor
estado: aberta
origem: T-090 outbox/resultado.md
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RC-T-090 — a decomposicao se sustenta e foi reconferida pelo revisor na aritmetica das duas redes: a troca A nao contribui por bit-identidade a montante e a troca B desloca o minimizador em passos inteiros nas duas grades; caem cinco afirmacoes de precisao, entre elas um comando declarado com zero acertos que devolve 8 e um exatamente zero que o metodo exato da propria entrega mede em 5.7e-5

## Contrato e execução

**Prometido.** Rodar `m2_ec_logdetrend.cpp` a 10⁹ com a amostragem e a grade de `alpha` de
`m2_ec_fast.cpp` aplicadas uma de cada vez, e isolar de qual das duas vem a separacao de
`4e-4` entre `0.8938` e `0.8934` que `T-087` mediu. Criterio de morte: com **as duas**
trocas aplicadas, o `theta` LINEAR nao convergir para `0.8938 ± 1e-4`.

**Medido.** Dez corridas — cinco variantes (`baseline`, `grade`, `amostras`, `ambas`, e
`fast` como ancora) por duas escalas (10⁶ e 10⁹) —, com a saida bruta das dez anexada em
`outbox/tabelas/`. Resposta: a troca B (amostragem `1200/1199 -> 1000/999`) responde pela
separacao; a troca A (grade `4000 / -0.3+1.0*ti/3999` -> `3000 / -0.2+0.8*ti/2999`) nao
contribui. Criterio de morte nao disparou: `ambas` deu `0.8938`.

**Lacuna: nenhuma no eixo do contrato.** A pergunta pedia *qual das duas*, e a entrega
responde *qual das duas* com dois argumentos independentes para a troca A e uma medicao em
passos inteiros para a troca B. O que ela nao faz — dar a magnitude da troca B como numero
em vez de intervalo — ela declara que nao faz (§7 item 2, §9) e propoe como tarefa.

### Conferencia independente do revisor

Nao recompilei nem rerodei: uma corrida a 10⁹ custa `~2755 s` e a entrega anexa as dez
saidas brutas. Confiri o que se confere sem rodar, e tudo abaixo foi executado pelo revisor
sobre os artefatos congelados no bundle.

| o que | como | resultado |
|---|---|---|
| digest dos dois fontes | `sha256sum *.cpp` | `4a367ad3…` e `bcedb551…`, identicos aos de `resultado.md` §2 e de `prova-contexto.md` |
| unicidade dos alvos de `sed` | `grep -n` por `i<1200`, `*i/1199.0`, `ti<4000`, `-0.3+1.0*ti/3999.0` em `m2_ec_logdetrend.cpp` | **uma** ocorrencia cada (linhas `158`, `158`, `261`, `262`) — nenhuma edicao pode ter vazado para outra linha |
| bit-identidade a montante entre `baseline` e `grade` a 10⁹ | `diff` dos blocos 2 | difere so em: cabecalho, linhas de progresso, `Tempo`, os quatro `theta`/`CV`, a coluna `S2lf/X^a` do diagnostico e a linha `PROGRESSO`. **Amostras, intervalo, `mu`, `S2`, `Log fit`, `R2` e a tabela `M2 — LOGFIT detrend` sao identicos digito a digito.** A unica coluna que difere e *a jusante* de `find_theta` (usa o `alpha` vencedor), logo o argumento 1 da §5.3 sobrevive |
| aritmetica das duas redes (§5.2) | recalculada em `node` | **exata**: `0.2+2773/3999 = 0.8934234`; `0.3+0.8*2225/2999 = 0.8935312`; `0.2+2775/3999 = 0.8939235`; `0.3+0.8*2226/2999 = 0.8937979`. Passos `2.5006e-4` e `2.6676e-4`. Os deslocamentos da troca B dao `1.9999999999997` e `0.9999999999996` passos — inteiros ate o ultimo bit |
| efeito da troca A (§5.3) | idem | `+1.0782e-4` e `-1.2555e-4`. Sinais opostos, confirmado |
| `ambas` reproduz `fast` a 10⁹ (§4.3.2) | leitura dos blocos 2 e 3b de `saida_ambas.txt` | `994` amostras em `[503, 985581811]`, `mu = 0.12652340`, `S2 = 6433402.87`, RAW `1.1000`/`1.6210`, LINEAR-DETRENDED `0.8938`/`0.6859`, e os sete `n` de janela (`154, 159, 158, 159, 158, 159, 47`) — **todos batem**. Ver Achado 2 para o que nao bate |
| `baseline` reproduz `T-087` (§4.3.1) | `T-087/outbox/resultado.md` congelado no bundle | `0.8934`, `CV 0.6770`, `1188` amostras em `[503, 987972329]` e `2778.3 s` conferem (`:95`, `:149`, `:65`) |
| ground truth (§3) | `grep -i "Total:"` nas dez saidas | `78498` em 5/5 a 10⁶ e `50847534` em 5/5 a 10⁹ |
| `R-09` retratou a soma (§9) | `REGISTRY.md:229` | confere; claim `C-012`, 17/mai. `F-02_curvas_elipticas.md:30` retrata `C-013` ("θ_EC = 0.894 mede GRH") — confere |
| allowlist da outbox (§9) | `bundle/outbox/MANIFESTO.md` | confere: `saida_fast.txt` nao esta declarada, e a ancora vai como bloco 3 de `saida_ambas.txt` |
| ausencia de aleatoriedade (§9) | `grep -nE` por `rand`, `srand`, `mt19937`, `random` nos dois fontes | **zero acertos**, como declarado. A dispensa do piso de 20 realizacoes esta correta |
| ausencia de paralelismo (§2) | `grep -nE` por `thread`, `omp`, `pragma`, `async` nos dois fontes | **8 acertos**, nao zero — Achado 1 |

Nenhuma afirmacao de **ausencia sobre fonte externa** (pergunta 9 do papel) aparece na
entrega: as tres que ela faz sao sobre artefatos congelados no proprio bundle, com o comando
ao lado. Duas conferem; a terceira e o Achado 1.

## Achados

### Achado 1 — `menor` — o comando que a entrega declara com "zero acertos" devolve 8 acertos nos mesmos fontes

`resultado.md` §2 escreve: *"Programa monothread (comando: grep -nE 'thread|omp|pragma|async'
nos dois fontes — zero acertos)"*.

Rodado pelo revisor sobre os fontes congelados do proprio bundle:

```
m2_ec_fast.cpp:96:int compute_ap_fast(i64 p){
m2_ec_fast.cpp:136:    // Segmented sieve + on-the-fly a_p computation
m2_ec_fast.cpp:163:        int ap=compute_ap_fast(p);
m2_ec_fast.cpp:194:            int ap=compute_ap_fast(p);
m2_ec_fast.cpp:217:    // Compute drift and detrend
m2_ec_logdetrend.cpp:92:int compute_ap_fast(i64 p){
m2_ec_logdetrend.cpp:169:        int ap=compute_ap_fast(p);
m2_ec_logdetrend.cpp:197:            int ap=compute_ap_fast(p);
```

Os oito acertos sao `omp` casando com a substring de `c`**`omp`**`ute_ap_fast` e de
`c`**`omp`**`utation`. **A conclusao esta certa** — nao ha `std::thread`, `#pragma omp` nem
`<thread>` em nenhum dos dois — mas o comando declarado nao produz a saida declarada. Quem
reexecutar a linha tal como escrita ve 8 acertos e nao consegue distinguir *"a entrega
errou"* de *"o fonte mudou desde entao"*, que e exatamente a duvida que citar o comando
existia para eliminar.

Alcance: a monothread sustenta so a nota de §2 de que as cinco corridas de 10⁹ simultaneas
nao sofreram penalidade de paralelismo — uma afirmacao sobre **tempo**. Nenhum `theta`,
`mu`, `S2` ou contagem depende dela. Nada mais cai.

**Menor conserto.** Trocar o padrao por um que separe o token da substring e reportar a
saida real — por exemplo `std::thread|#pragma|<thread>|async|omp_`, que da zero acertos —,
ou manter o padrao e escrever *"8 acertos, todos substring de compute_"*.

### Achado 2 — `menor` — "nao ha nenhum digito impresso em que as duas corridas discordem" e contradito pelas saidas anexadas a propria entrega

`resultado.md` §4.3.2, sobre `ambas` contra a ancora `fast` a 10⁹: *"Nao ha nenhum digito
impresso em que as duas corridas discordem. Esta e a evidencia de que as duas trocas sao
**as** duas trocas, e que nao sobra uma terceira."*

E uma afirmacao **universal de ausencia**, e e ela — nao a lista de seis quantidades que a
precede — que carrega o peso de *"nao sobra uma terceira diferenca"*. Nas saidas anexadas:

- `saida_ambas.txt:220` imprime `Tempo: 2755.0s`; `:436` imprime `Tempo a_p: 2754.1s`;
- as linhas de progresso diferem em rotulo e em cadencia (`21.0% | ... | 487s (ETA 1837s)`
  contra `10.5% (6026700 primes, 206s)`);
- os dois programas imprimem **tabelas diferentes**: `ambas` imprime `M2 tabela — LOGFIT
  detrend` com colunas `a=+0.00...+0.50`, e `fast` imprime `M₂ RAW` e `M₂ DETRENDED` com
  colunas `α=-0.10...+0.50`. Nao ha digito comum a comparar em nenhuma das tres.

A afirmacao correta, e a que a propria entrega demonstra e eu reconferi acima, e: **toda
quantidade cientifica que os dois programas imprimem em comum concorda digito a digito** —
amostras, intervalo, `mu`, `S2`, os sete `n` de janela, `theta` e `CV` de RAW e de
LINEAR/DETRENDED. Isso ja sustenta "nao sobra uma terceira diferenca **no que os dois
medem**", que e o necessario. O universal, alem de falso como escrito, e mais forte do que
o argumento precisa.

Nota de escopo, para nao exagerar o achado na direcao oposta: os dois fontes **nao** sao
iguais a menos das duas trocas — `m2_ec_logdetrend.cpp` tem `lsq_fit`, quatro modos de
detrend e outro cabecalho, e sao `337` linhas contra `311`. "As duas trocas sao as duas
trocas" so pode significar, e a entrega so evidencia, *as duas que afetam as quantidades
comuns*.

**Menor conserto.** Trocar a frase por *"toda quantidade que os dois programas imprimem em
comum concorda digito a digito; os dois diferem em tempo de parede, em rotulo de progresso
e nas tabelas que so um deles imprime"*.

### Achado 3 — `menor` — o limite de meio passo, e o intervalo `[2.5e-4, 5.3e-4]` que sai dele, supoem unimodalidade do `CV` que a entrega nao mede

§5.3 conclui que a troca A tem efeito *"limitado em modulo por meio passo da grade"* e §5.4
combina as duas leituras da troca B em `[2.5e-4, 5.3e-4]`, *"que contem confortavelmente a
separacao total de 4.0e-4 e **exclui zero**"*.

Os dois numeros descendem da mesma premissa: que o ponto de grade vencedor esta a menos de
meio passo do minimizador continuo. Isso vale se o `CV` for unimodal na vizinhanca — e a
entrega nao mede a forma do `CV`. Ao contrario: §7 item 5 descreve a bacia como **rasa**
(`CV` de `amostras` e de `ambas` diferem em `1e-4` sobre dados identicos), e `find_theta`
(`m2_ec_logdetrend.cpp:258-279`) so guarda o argmin, nunca imprime a curva. Numa bacia rasa
com estrutura fina, o vencedor da grade pode estar a mais de meio passo do minimo real, e
entao o intervalo nao vale.

Alcance: **a conclusao da tarefa nao depende disso.** Que a troca A nao contribui vem do
argumento 1 (bit-identidade a montante), que e dedutivo e nao usa meio passo nenhum. Que a
troca B contribui vem de `baseline` e `amostras` — mesma grade, dados diferentes — caindo em
pontos de rede **distintos**, a `2` passos exatos: um efeito nulo teria levado as duas ao
mesmo ponto. O que cai e so o intervalo numerico e o "exclui zero" ancorado nele.

O mesmo desconto atinge o fator 2 entre escalas que a proposta 4 registrou (agora `OP-332`):
`8e-4` e `4e-4` distam `4e-4`, que e da ordem das duas incertezas de leitura somadas.

**Menor conserto.** Declarar a premissa ao lado do intervalo — *"supondo CV unimodal na
vizinhanca do minimo, o que esta entrega nao mediu"* — e apontar `T-093` como quem a testa:
o criterio de morte com que essa tarefa nasceu (minimizadores refinados de `baseline` e
`grade` se separarem por mais de `1e-6`) e exatamente um teste de unimodalidade da bacia.

### Achado 4 — `menor` — "exatamente zero" a 10⁶ e falso pelo metodo exato que a propria entrega usa a 10⁹

§5.5 fecha com: *"A mesma estrutura aparece a 10⁶, onde a troca A move o theta LINEAR em
**exatamente zero** (0.9149 para 0.9149)"*.

A entrega passa a §5.2 inteira estabelecendo que ler `theta` pelo valor impresso e o erro
que fabrica o termo de interacao inexistente de `-2e-4` (§5.1), e substitui essa leitura
pelo ponto exato da rede. A 10⁶ ela volta ao valor impresso. Aplicando o metodo dela mesma
(recalculado pelo revisor em `node`):

| variante a 10⁶ | rede | `k` | valor exato | imprime |
|---|---|---|---|---|
| `baseline` | `0.2 + k/3999` | `2859` | `0.9149287` | `0.9149` |
| `grade` | `0.3 + 0.8k/2999` | `2305` | `0.9148716` | `0.9149` |

O efeito da troca A a 10⁶ e `-5.71e-5`, nao zero. **O conserto fortalece a entrega**:
`-5.7e-5` e o terceiro sinal medido para a troca A, e e negativo, o que soma uma leitura a
`+1.078e-4` / `-1.255e-4` e reforca o argumento 2 da §5.3 (efeito sem direcao consistente),
alem de continuar abaixo de meio passo das duas redes.

**Menor conserto.** Trocar por *"a troca A move o theta LINEAR em -5.7e-5 — terceiro sinal
medido, e abaixo de meio passo das duas redes; o valor impresso nao muda"*.

### Achado 5 — `menor` — o argumento 1 da §5.3 e enunciado sem a condicao que o torna valido, e a mesma corrida contem o contraexemplo

§5.3, argumento 1: *"ela nao pode [contribuir], porque nao toca a funcao objetivo... A troca
A muda **quais** alpha sao avaliados, nao **o que** e avaliado em cada alpha."*

A premissa e verdadeira. A conclusao — efeito nulo — nao decorre dela sozinha: a troca A nao
muda so a densidade da grade, muda tambem o **intervalo varrido**, de `theta` em `[0.2, 1.2]`
para `theta` em `[0.3, 1.1]` (`m2_ec_logdetrend.cpp:261-262` contra `m2_ec_fast.cpp:273-274`).
O efeito so e nulo enquanto o minimizador for **interior as duas** faixas.

O contraexemplo esta na mesma corrida, e a entrega o imprime: o `theta` RAW vai de `1.2000`
(`baseline`) a `1.1000` (`grade`) sob a troca A — `0.1`, ou `375` vezes o meio passo que
§5.5 declara como limite. A entrega registra o fato em §7 item 3 e o manda para `T-089`, mas
nao o liga de volta ao argumento que ele qualifica, e §5.5 repete *"modulo sempre abaixo de
meio passo"* sem a condicao.

Alcance: o `theta` LINEAR e interior as duas faixas nas duas escalas (`0.8934`, `0.8935`,
`0.9149`), e o eixo da tarefa e so o LINEAR (§9 ja o escopa). **A conclusao nao cai.** Cai a
generalidade com que o argumento e escrito, que um leitor aplicaria ao RAW e erraria.

**Menor conserto.** Uma clausula em §5.3 e no rodape da tabela de §5.5: *"vale enquanto o
minimizador for interior a [0.3, 1.1]; o theta RAW desta mesma corrida sai da faixa e se
desloca 0.1 — ver §7 item 3"*.

## Explicação rival

**A rival mais barata:** *nada foi medido — os quatro valores sao o mesmo minimizador
arredondado por duas redes diferentes, e a separacao de `4e-4` e artefato de leitura de
ponta a ponta.*

Ela e barata, cabe nos numeros a 10⁹ (`4e-4` e `1,6` passo) e explicaria por que `1 + 5 ≠ 4`
sem nenhum efeito real. **Ela e refutada pelos proprios dados da entrega**, por dois
caminhos independentes:

1. `baseline` e `amostras` rodam na **mesma** rede (`0.2 + k/3999`). Se o minimizador fosse
   o mesmo, o argmin seria o mesmo ponto. Ele nao e: `k = 2773` contra `k = 2775`. Uma
   diferenca de argmin sobre uma grade identica so pode vir da funcao objetivo, e a funcao
   objetivo mudou porque os dados mudaram (`1188 -> 994` amostras, intervalo, `Log fit`,
   `R2`);
2. o mesmo se repete na outra rede (`k = 2225 -> 2226`), **na mesma direcao**. Uma rival de
   puro arredondamento nao produz deslocamento de mesmo sinal em duas redes independentes.

A rival sobrevive, porem, em escopo reduzido, e e isso que o Achado 3 registra: ela explica
por que as duas medicoes da troca B discordam por quase um fator 2 (`5.001e-4` contra
`2.668e-4`), e por que o "fator 2 entre escalas" de `OP-332` ainda nao e quantidade.

**Segunda rival, testada e derrubada:** *as cinco corridas de 10⁹ simultaneas em 12 nucleos
contaminaram o resultado.* Derrubada por construcao — os programas sao deterministas (crivo
segmentado; a busca por `rand`, `srand`, `mt19937` e `random` devolve zero, conferida pelo
revisor), e o ground truth `50847534` sai identico nas cinco. A contencao so poderia mover
**tempo**, e os tempos ficaram entre `2754.2s` e `2758.0s`.

**Terceira rival, testada e derrubada:** *o `sed` pegou mais linhas do que devia.* Derrubada
pelo revisor: cada um dos quatro alvos ocorre **uma unica vez** no fonte, o script confere
por `grep` que cada edicao pegou (e que a nao-edicao nao pegou), o digest da copia editada
vai no topo de cada saida, e o digest da copia `baseline` a 10⁹ e **identico** ao do fonte
congelado.

## O que não caiu

- **A resposta da tarefa.** A troca B responde pela separacao; a troca A nao contribui para
  o `theta` LINEAR. Os cinco achados sao de redacao e de premissa nao declarada; nenhum toca
  a atribuicao.
- **O argumento 1 da §5.3**, apesar do Achado 5: reconferi a bit-identidade por `diff` e ela
  se sustenta — nao ha nenhuma diferenca entre `baseline` e `grade` a montante de
  `find_theta`, e a unica tabela que difere e a de diagnostico, calculada *depois* com o
  `alpha` vencedor.
- **A §5.2 inteira.** Recalculei os quatro pontos de rede e os dois passos: exatos ate a
  ultima casa impressa. Os deslocamentos da troca B sao `2.0000` e `1.0000` passos.
- **O criterio de morte nao disparou**, e a leitura e robusta as duas formas (valor impresso
  e valor exato da rede). Que o criterio fosse **fragil por construcao** e achado do proprio
  executor, ja na fila como `OP-330` — nao e defeito da execucao.
- **Os controles.** Ground truth em 10/10 corridas antes de qualquer `theta` ser lido;
  `baseline` rerodado em vez de citado; ancora `fast` sem edicao; pre-checagem a 10⁶
  reproduzindo `OP-318`. O controle positivo real e `ambas -> fast`, e ele nao e degenerado.
- **A dispensa do piso de 20 realizacoes** (papel §5): programas deterministas, sem fonte de
  aleatoriedade, conferido pelo revisor. Nao ha realizacao a variar.
- **O gate de tautologia** (papel §3): corretamente declarado **sem objeto**. A entrega nao
  propoe formula fechada — mede por que duas configuracoes do mesmo programa devolvem
  numeros diferentes. Nao ha expressao em `p` para avaliar em `p` nao-primo, negativo ou
  zero.
- **O rigor R2.** Duas escalas e cinco configuracoes; a entrega poderia ter pedido mais e
  nao pediu. Nada aqui promove claim, reabre `C-013` nem conclui sobre `theta_EC` — §9
  declara as seis coisas que ficaram fora, e cada uma esta de fato fora.
- **A honestidade da §5.1.** Publicar `1 + 5 ≠ 4` e depois explicar por que a soma nao fecha,
  em vez de esconder o desencontro, e o oposto de silenciar.

## Oportunidades

- `OP-330` (defeito, `conclusao-alem-da-amostra`, papel-alvo `planejador`), `OP-331`
  (defeito, `passivo-cientifico`, `curador`) e `OP-332` (pesquisa, `planejador`) — as tres
  propostas de oportunidade do executor, **aceitas** e encaminhadas a fila por mim, com o
  texto de quem mediu preservado verbatim e a busca de duplicata reconferida (nenhuma
  duplica `OP-198`, `OP-318` ou `OP-319`: aquelas medem o **teto** da grade no `theta` RAW,
  estas medem o **passo** no LINEAR).
- `T-093` — a proposta de tarefa do executor, **aceita** e criada. Reparo que o criterio de
  morte dela testa exatamente a premissa do meu Achado 3.
- **`OP-150` reproduzida hoje, sem duplicata nova.** `propor.js confirmar` gravou
  **recusada** em `outbox/propostas.md` para as propostas 1, 2 e 4 — as tres que eu
  **aceitei**. O registro permanente diz o contrario da decisao, e um leitor futuro lera
  rejeicao. `OP-150` ja mede isso (`T-054`: 7 aceitas, 5 gravadas como recusadas); registro
  aqui a segunda ocorrencia e sigo.
- **`OP-108` reproduzida hoje, sem duplicata nova.** Chamei `revisao-critica.js criar`
  **com** `--ator agente-1` e o front matter deste parecer saiu sem campo `ator`: `criar`
  nunca le `options.ator` (a opcao so e exigida em `resolver`/`retirar`,
  `revisao-critica.js:126-127`). `OP-108` ja mede o defeito; anoto so que a flag e aceita e
  descartada em silencio, o que torna o sintoma mais dificil de notar do que a medicao
  original sugere.
- **Nada de novo aberto por este parecer.** Os cinco achados sao consertos de uma frase cada,
  dentro da entrega, e nao pedem experimento novo — pedi-lo seria bloqueio disfarcado
  (papel §10).
