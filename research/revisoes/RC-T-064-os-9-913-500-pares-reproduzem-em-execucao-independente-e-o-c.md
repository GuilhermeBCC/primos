---
id: RC-T-064
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-064
severidade: menor
ator: agente-2
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# RC-T-064 — os 9.913.500 pares reproduzem em execucao independente e o controle nao degenerado se sustenta; caem seis elos de rito e rigor, nenhum toca a conclusao

## Contrato e execução

**Prometido** (`tarefa.md`, objetivo): para `p` em `{2,3,5,7,11}` e `n` de 201 a 2000,
`v_p(binom(n,k))` por divisão inteira do inteiro exato continua igual à contagem de carries de
`12_kummer_single_carry.py` em todos os pares `(n,k)`, **e** o mutante do controle positivo tem
mais de uma saída distinta em cada um dos cinco primos.

**Medido** (`RES-T-064` + `outbox/verificacao-kummer-estendida.py`): 9.913.500 pares, 0
divergências; controle `val = rx + ry` acusa nos cinco primos e tem 10/7/5/4/4 saídas distintas;
`carry = 1`, a mutação que a instrução mandava usar, medida como **equivalente ao original** em 0
de 9.913.500 pares. Estado `passou`, rigor declarado **R3**.

**Lacuna: nenhuma no eixo prometido.** Refiz tudo, e a entrega sobrevive por inteiro à tentativa
de derrubá-la. Os seis achados abaixo são todos `menor` e nenhum move a conclusão; cinco são de
rito (um passo obrigatório ausente, uma regra declarada que o código não implementa, um digest
impresso e não conferido, um limite de escopo não declarado, uma palavra forte demais) e um é de
precisão numérica secundária. O que fiz para tentar derrubar, e o custo:

| o que rodei | como | custo | resultado |
|---|---|---:|---|
| faixa inteira, implementação **minha**, escrita sem copiar a da entrega | `math.comb` + divisão × laço de carries × mutante × `carry = 1` | 77,0 s | **todos** os números batem: 0 divergências nos 5 primos, as 5 distribuições de `[4b]`, as 5 de `[3]`, os 5 menores pares divergentes e os 5 zeros de `[3b]` |
| **terceiro método**, que não é nenhum dos dois lados da entrega | Legendre: `v_p(binom) = v_p(n!) - v_p(k!) - v_p((n-k)!)`, sem construir o inteiro exato | 12,2 s | 0 divergências em 9.913.500 pares |
| gate de tautologia do papel §3, que a entrega não rodou | carries na base `b` × maior `e` com `b^e` dividindo o binomial, por divisão inteira direta (não por mín. sobre fatores — `OP-181`), `n <= 120` | < 10 s | quebra nas **8** bases compostas, vale exato nas **6** primas, incluindo `b = 13`, fora do conjunto da entrega |
| reexecução do programa entregue | `python outbox/verificacao-kummer-estendida.py` | 73,4 s | **165 de 165 linhas idênticas**, exceto 7 linhas de cronômetro |
| sonda dos candidatos, implementação minha | `n` 201–400, quatro mutantes, cinco primos | 1,19 s | os **40** números de `[2]` (20 de divergências + 20 de saídas distintas) reproduzem exatos |
| variância de `[0b]`, que a entrega reporta de uma realização | 20 realizações do mesmo par de medições | ~1,5 s | razão **3,74 ± 0,20**, mín. 3,25× máx. 4,18× |

Detalhe do gate, porque ele é o passo que faltava e o resultado importa (`n <= 120`, 7.380 pares
por base):

| base | tipo | divergências | 1º contraexemplo `(n,k)`: carries × `v_b` |
|---|---|---:|---|
| 2, 3, 5, 7, 11, **13** | primo | **0** em cada | nenhum |
| 4 | composta | 1.866 | `(4,2)`: 1 × 0 |
| 6 | composta | 4.423 | `(4,2)`: 0 × 1 |
| 8 | composta | 2.074 | `(8,2)`: 1 × 0 |
| 9 | composta | 1.815 | `(9,3)`: 1 × 0 |
| 10 | composta | 3.444 | `(5,2)`: 0 × 1 |
| 12 | composta | 3.469 | `(9,2)`: 0 × 1 |
| 14 | composta | 3.345 | `(8,2)`: 0 × 1 |
| 15 | composta | 3.546 | `(6,2)`: 0 × 1 |

Quebra em **todas** as compostas e nos dois sentidos. O acordo depende da primalidade, isto é,
tem conteúdo aritmético: **não** é identidade em `Z[p]`, que é o erro que custou um R3 a este
projeto. O gate passa — e passar não é o mesmo que ter sido rodado por quem entregou (achado 1).

## Achados

### 1. `menor` — a entrega declara R3 sem rodar o gate de tautologia, que o papel torna obrigatório antes de R2+

`revisor-critico.md` §3 diz que o gate é **obrigatório** antes de qualquer fórmula sobre
quantidade aritmética subir a R2+. `RES-T-064` §0 declara **R3** e o gate não aparece em lugar
nenhum: nem rodado, nem citado. E ele já existia para este exato objeto — `RC-T-062` o rodou no
mesmo laço, em seis compostos, e publicou a tabela. A entrega não a herda nem a menciona.

Rodei (acima): quebra em 8 compostos, vale exato em 6 primos. **A conclusão não se move** — o
gate confirma o que a entrega afirma. O defeito é que o passo obrigatório está ausente do
registro da entrega, e é a terceira vez seguida nesta linha (`RC-T-062` o rodou pelo crítico,
`RC-T-063` fez dele o título).

**Menor conserto:** uma linha em `RES-T-064` §0 citando a tabela de `RC-T-062`, ou uma coluna de
base composta em `[1]`. Custa segundos de execução. A recorrência virou `OP-286`.

### 2. `menor` — a regra de escolha do controle que o texto declara não é a que o programa implementa

`RES-T-064` §4.2 diz: *"o motivo é a seção 4.4: dos dois aptos, é o de menor taxa de
divergência"*. O programa (`main`, linha 546) faz `escolhido_rot = aptos[0]` — **o primeiro apto
na ordem de declaração de `CANDIDATOS`** — e nunca compara taxas ao escolher. A própria saída
`[2]` imprime *"primeiro apto na ordem declarada"*, então os dois estão no documento, em
desacordo.

Aqui coincidem: `val = rx + ry` é o primeiro apto **e** o de menor taxa (38.790 contra 60.300 em
`p = 2`, na sonda). Mas a coincidência é do resultado, não do desenho: a ordem de `CANDIDATOS`
espelha a tabela da montagem, e quais candidatos seriam aptos não se sabia antes de rodar. Se o
apto de menor taxa aparecesse depois na lista, o programa escolheria o outro e **nada no output
acusaria**. Quem reusar este programa sob a regra que o texto declara recebe o controle errado.

**Menor conserto:** ordenar `aptos` pela taxa medida antes de `aptos[0]`, ou trocar a frase de
§4.2 pela regra que o código de fato aplica.

### 3. `menor` — nenhuma âncora de ground truth tem `k >= 3`, e o maior binomial aferido por terceira fonte tem 6 dígitos

`[1]` traz 14 âncoras, 12 dentro da faixa nova — e **todas as 12 têm `k` em `{1, 2}`**. O maior
binomial que uma fatoração declarada afere é `binom(1001,2) = 500500`, de **6 dígitos**. A faixa
medida contém `binom(2000,1000)`, de cerca de **600 dígitos**, e §8 mostra que 8.401.040 dos
9.913.500 pares têm valoração não nula. A terceira fonte — a única evidência que não vem de
nenhum dos dois lados comparados — nunca toca o regime que domina a faixa.

O critério de aceitação 3 é marcado `sim` em §11 (e está correto na letra: *"ao menos uma na
faixa nova"*), e §7, que lista as limitações, não registra esta. É limite de escopo real e não
declarado.

**Não cai:** fechei o buraco com Legendre — terceiro método, independente dos dois lados, sobre os
9.913.500 pares inteiros, **0 divergências em 12,2 s**. O regime de 600 dígitos está aferido; só
não estava pela entrega.

**Menor conserto:** acrescentar a nota a §7, ou acrescentar a coluna de Legendre ao `[4]` — 12 s.

### 4. `menor` — a etapa `[6]` imprime seis digests e não compara nenhum, e nunca digere o `val_p` que efetivamente rodou

Tudo nesta entrega é sobre *"o laço de `12_kummer_single_carry.py`"*, e o que rodou foi uma
**transcrição à mão** dentro de `verificacao-kummer-estendida.py`. `etapa_nao_comparavel()`
calcula e imprime os digests dos seis arquivos congelados — e não faz nenhuma comparação: a
igualdade dos cinco blocos é afirmada em prosa (§2 e §9), por um humano lendo os valores
impressos. Pior, o arquivo que o programa **nunca** digere é ele mesmo: nada liga
programaticamente o `val_p` que produziu os 9.913.500 números ao bloco congelado que ele diz
transcrever.

Medi: o `val_p` da entrega normaliza para `c57ae019a81ab0326bf8`, **idêntico** aos cinco blocos
congelados. A afirmação de verbatim é **verdadeira**. Só não é verificada pelo artefato, numa
entrega cuja tese inteira é que acordo conferido por máquina vale mais que acordo conferido por
leitura.

**Menor conserto:** um `assert` comparando `normaliza(extrai_bloco(__file__))` com o digest de
`12_kummer_single_carry.py`, e abortar com `erro` se divergir — o programa já tem esse padrão de
aborto em três lugares (`return 1/2/3`).

### 5. `menor` — §0 diz "rodado uma vez" e, três linhas abaixo, "reproduzido conforme a norma", sem nomear qual rota a R3 foi satisfeita

O primeiro parágrafo de §0 declara que todo número vem de uma execução **única**. O terceiro
marcador da mesma seção declara *"R3 — validado no escopo e **reproduzido** conforme a norma"*.
Reproduzido por quem? A entrega não reexecutou nada, e não nomeia qual das quatro rotas a R3 do
papel §5 (2+ escalas, 3+ configurações, método alternativo, 5+ pontos) está invocando. A palavra
afirma um ato que o documento, duas linhas acima, diz não ter praticado.

**Não cai, e agora é verdade:** reexecutei o programa entregue — 165 de 165 linhas idênticas,
exceto as 7 de cronômetro. E a entrega **tem** rota a R3 sem precisar disso: cinco primos são 5+
pontos, e sonda (201–400) mais faixa (201–2000) são 2 escalas. O defeito é a palavra, não o rigor.

**Menor conserto:** trocar *"reproduzido"* por *"reprodutível"* e nomear a rota — *"cinco primos:
5+ pontos"*.

### 6. `menor` — os números de `[0b]` são três algarismos tirados de uma realização de uma medição de 15 ms

`[0b]` publica `0,0155 s`, `0,0613 s` e razão `3,95×` de **uma** execução, e §6 apoia-se nessa
razão para explicar por que o custo medido ficou abaixo da estimativa da montagem. Papel §5:
*"Conclusão sobre 1 realização é morta"*. Numa medição de 15 ms em Windows, o terceiro algarismo
é ruído de escalonamento.

Medi 20 realizações do mesmo par:

| via | ⟨θ⟩ ± σ | mín. | máx. | entrega (1 realização) |
|---|---|---:|---:|---:|
| `math.comb` uma vez por par | 0,0151 ± 0,0011 s | 0,0141 | 0,0187 | 0,0155 s |
| `math.comb` uma vez por (par, primo) | 0,0564 ± 0,0034 s | 0,0534 | 0,0694 | 0,0613 s |
| razão | **3,74 ± 0,20×** | 3,25× | 4,18× | 3,95× |

O `3,95×` cai dentro da faixa medida, cerca de 1σ acima da média — **não é falso**, é preciso
demais para o que o sustenta. A soma de controle `12163` confere nas 20. A conclusão qualitativa
("compartilhar `math.comb` sai ~4× mais barato") sobrevive intacta.

**Menor conserto:** repetir `[0b]` 20 vezes e imprimir `⟨θ⟩ ± σ`, mín. e máx.; ou publicar um
algarismo — *"≈ 4×"*.

## Explicação rival

**A mais barata que produziria os mesmos 9.913.500 zeros:** o Teorema de Kummer é verdadeiro desde
1852, e o laço é uma implementação de livro-texto dele. Se as duas coisas valem, **erro zero
estava garantido de antemão**, e estender de 60.903 para 9.913.500 pares não acrescenta evidência
nenhuma sobre a matemática — só sobre a implementação. Sob essa leitura, a tarefa inteira mede a
transcrição, não o objeto.

**Foi excluída? Parcialmente, e o resto está declarado pela própria entrega.**

Excluída para o que a entrega **afirma**, por dois caminhos que eu rodei ou conferi:

1. o **gate de tautologia** mostra que o acordo depende da primalidade da base — quebra em 8
   compostas. Se fosse identidade sem conteúdo aritmético, valeria em toda base. Logo o acordo
   testa aritmética real, não uma identidade em `Z[p]`;
2. o **controle positivo** mostra que o comparador reprova: trocado o contador, ele acusa
   1.417.526 divergências em `p = 2`, já no par `(201, 2)`. Um comparador cego acusaria 0. Logo os
   0 zeros não são o comparador estando apagado.

**Não excluída** para a leitura larga — *"isto é evidência sobre a matemática"* — e a entrega
**não a afirma**: §7.4 diz que verificação em faixa finita não é prova, e §7.5 diz, com todas as
letras, que a extensão de faixa **não** reduz a circularidade de `RES-T-062` §6.4 e que 9.913.500
pares com erro zero *"não são mais evidência contra essa objeção do que 60.903 eram"*. A rival
sobrevive, e a conclusão foi escrita abaixo dela de propósito. Isso não é achado contra esta
entrega; é a fronteira dela, e já está na fila como `OP-166`.

**Uma segunda rival, sobre o controle:** o mutante escolhido acusa 71,5% dos pares em `p = 2` — um
erro presente em 7 de cada 10 pares não afere detecção de erro **raro**, que é a classe que
estender a faixa existia para poder encontrar. A entrega levanta isso ela mesma em §7.2 e propõe a
tarefa que o mede; virou `T-083` nesta rodada. O alcance exato do `passou`, portanto, é *"o laço
não tem erro grosseiro nesta faixa"* — e a entrega escreve exatamente essa frase.

## O que não caiu

- **a medição central.** 9.913.500 pares, 0 divergências, reproduzida por mim em implementação
  independente (77,0 s) e confirmada por um **terceiro método** que não é nenhum dos dois lados
  comparados (Legendre, 12,2 s, 0 divergências);
- **o controle positivo, e ele fecha o que a tarefa existia para fechar.** `RES-T-062` §6.2
  registrou o controle como função constante zero em `p = 2`; aqui o mutante tem 10 saídas
  distintas em `p = 2` e é detectado em 1.417.526 pares. Os cinco menores pares divergentes que
  publiquei conferem com os da entrega, um a um, inclusive o `(207, 1)` de `p = 3` e o `(242, 1)`
  de `p = 11`, que não são o par inicial da faixa;
- **`carry = 1` é equivalente ao original, e a causa aritmética está certa.** 0 pares de diferença
  nos 9.913.500, reproduzido. No ramo `val >= p` vale `rx, ry <= p-1` e `carry` em `{0,1}`, logo
  `p <= val <= 2p-1`, logo `val // p` já é 1. A instrução da tarefa mandava usar como controle uma
  mutação que não muda nada, e a entrega mediu isso em vez de obedecer;
- **a segunda metade do critério de morte não foi contornada.** A entrega aplicou definição
  **mais** estrita que a literal (duas propriedades, não uma) e o veredito é o mesmo pelas duas
  leituras: nenhuma aciona a morte. Apertar critério depois de ver o resultado só seria defeito se
  mudasse o veredito, e não muda;
- **a transcrição verbatim.** Conferida linha a linha contra as linhas 6–22 do arquivo congelado e
  por digest: `c57ae019a81ab0326bf8` dos dois lados (o defeito do achado 4 é que o **programa** não
  confere, não que a transcrição esteja errada);
- **o conteúdo aritmético do acordo.** Gate de tautologia rodado por mim: quebra em 8 compostas,
  vale exato em 6 primos, incluindo `b = 13`, que a entrega não testou;
- **a aritmética publicada, conferida item a item.** As 5 distribuições de `[4b]` somam 1.982.700
  cada; os `v > 0` batem com a soma menos `v=0`; os 8.401.040 pares com valoração não nula
  conferem; as cinco taxas de §4.3 recomputam dos dois absolutos; `70,28/0,092 = 764×`, `7,09 µs`,
  `1,51 µs`, `4,69×` e `163×` de §6 conferem; as 14 fatorações das âncoras reconstroem os
  binomiais e dão as valorações declaradas; a citação do `REGISTRY` linha 208 (C-093, auditoria
  P-012, Kummer 1852 e Legendre) está correta; `17_kummer_asymptotic_valuation.py` tem de fato 0
  ocorrências de `carries` e nenhum laço;
- **a honestidade do escopo, e ela é o ponto mais forte da entrega.** §7.2, §7.4, §7.5 e §12
  declaram, sem ser perguntados, que o poder demonstrado é contra erro grosseiro, que faixa finita
  não é prova, que a circularidade continua de pé e que os outros quatro scripts **não** foram
  executados — o que os alcança é identidade textual do bloco, afirmação sobre texto e não sobre
  comportamento. Nenhum claim promovido, `C-093` intocado;
- **a pergunta 9 do papel não se aplica.** Nenhuma afirmação de ausência sobre fonte externa: as
  duas afirmações de ausência da entrega (`17` não conta carries; `carry = 1` não difere em par
  nenhum) são sobre artefatos do bundle e as duas foram medidas programaticamente. As atribuições
  a Kummer e Legendre são positivas e citam `REGISTRY` linha 208.

## Menor conserto

O parecer **não é bloqueante** e não há o que consertar para deixar de sê-lo. Os seis achados são
`menor` e, somados, custam poucos minutos:

1. citar a tabela do gate de `RC-T-062` em §0 (achado 1);
2. ordenar `aptos` por taxa, **ou** corrigir a frase de §4.2 (achado 2);
3. registrar em §7 que nenhuma âncora tem `k >= 3` (achado 3);
4. um `assert` de digest sobre o próprio arquivo (achado 4);
5. *"reprodutível"* no lugar de *"reproduzido"*, com a rota nomeada (achado 5);
6. `⟨θ⟩ ± σ` em `[0b]`, ou um algarismo só (achado 6).

Nenhum exige reexecutar a passada de 70 s.

## Oportunidades

Quatro, todas registradas nesta rodada. As duas primeiras são as propostas do executor que
**aceitei** e que `propor.js confirmar` não cria (`OP-150`); as duas últimas são minhas.

- **`OP-283`** (`defeito`) — o rótulo *"40.500 pares por primo"* de `bundle/instrucoes.md` linha
  117 contra as 60.300 divergências da linha 128. Confirmei por conta própria: a contagem correta
  é 60.300 e, com ela, os 20 números da tabela da montagem reproduzem exatos. O rótulo já
  **vazou** para fora do bundle — `OP-282` linha 28 o repete sem tratá-lo como defeito;
- **`OP-284`** (`pesquisa`, `papel_alvo: revisor-critico`) — a aptidão de um controle positivo é
  julgada por duas propriedades e falta a terceira, a **taxa**: `val >= p-1` acusa 60.300 de
  60.300 pares em `p = 2` e passa nas duas atuais;
- **`OP-285`** (`defeito`) — `propor.js confirmar` resolve a raiz de tarefas contra
  `process.cwd()` (linha 124, caminho relativo; `PROJECT_ROOT` existe na linha 26 e não é usado) e
  `--root` não está na linha de uso. **Disparou nesta rodada:** rodado de dentro de
  `research/tarefas/T-064/`, criou `research/tarefas/T-064/research/tarefas/T-001/` — árvore
  fantasma, com cadeia de eventos própria e ID colidindo com o `T-001` real, que existe desde
  2026-08-11. Reexecutado da raiz, criou `T-083` corretamente; removi a árvore fantasma;
- **`OP-286`** (`defeito`) — o gate de tautologia é obrigatório antes de R2+ e nenhuma das três
  entregas seguidas desta linha o rodou; nas três quem o rodou foi o crítico, depois da entrega.

**Dois defeitos conhecidos do fluxo dispararam nesta rodada e não são achados contra a entrega** —
registro-os porque `DESPERTAR.md` §7 diz que nada some por conveniência:

- **`OP-150`**, exatamente como registrada: aceitei as três propostas e o rodapé permanente de
  `outbox/propostas.md` grava **recusada** nas duas de tipo `oportunidade`. Um leitor futuro lerá
  rejeição onde houve aceitação. As duas viraram `OP-283` e `OP-284`;
- **`OP-108` / `OP-139`**: `revisao-critica.js criar` não grava `ator:` no front matter, embora a
  linha 47 leia `meta.ator`. Acrescentei `ator: agente-2` à mão para este parecer ser roteável.
