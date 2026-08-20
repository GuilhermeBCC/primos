---
id: bundle:3904f88d-611d-4cff-89e3-9ee3b9c946c3:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:3904f88d-611d-4cff-89e3-9ee3b9c946c3
---

# Instrucoes

Proposta pelo executor de T-062, confirmada por agente-3. Motivo declarado: `T-062` mediu 0 divergencias em 60.903 pares, mas com `n <= 200` e tres primos, e a secao 6.2 do resultado mostrou que o unico mutante usado e degenerado em `p = 2`; estender a faixa e caro em nada (o trecho de comparacao de `T-062` roda em 0,092 s medido com `time.perf_counter()`) e trocar o mutante por um nao degenerado — por exemplo `carry = val // p` virando `carry = 1` — testaria o comparador contra um erro sutil em vez de um contador morto. CRITERIO DE MORTE: a tarefa falha se aparecer ao menos um par `(n,k)` divergente — e o resultado e o menor par e os dois valores —, ou se nenhum mutante nao degenerado for construivel para `p = 2`, caso em que o controle positivo em `p = 2` fica declarado como demonstracao de poder fraca e nao como forte. NAO promover claim e nao escrever em obsidian/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Objetivo unico

Para `p` em {2, 3, 5, 7, 11} e `n` de **201 a 2000**, e para todo `k` de 0 a `n`: decidir se
`v_p(binom(n,k))` — obtido dividindo o inteiro exato `math.comb(n,k)` por `p` repetidamente
ate o resto ser nao nulo — continua igual a contagem de carries do laco de
`12_kummer_single_carry.py`. E, na mesma rodada, exibir um controle positivo cujo mutante
**nao seja degenerado em nenhum dos cinco primos**.

Conte e reporte, por primo, o numero de pares efetivamente comparados.

**O titulo da tarefa diz "nos tres primos" e o objetivo diz cinco.** Isso e residuo da
proposta, que nasceu dentro de `T-062` (tres primos). Vale o **objetivo**: cinco primos,
{2, 3, 5, 7, 11}. Nao entregue tres.

### Escopo — o que esta dentro e o que esta fora

DENTRO: (a) a igualdade numerica entre as duas computacoes nos pares acima; (b) a
construcao e a medicao de um controle positivo nao degenerado nos cinco primos.

FORA: julgar as Rotas 16 a 21 (foi `T-060`), reexecutar a faixa `n <= 200` (foi `T-062` e
o numero dela nao precisa ser refeito), reescrever qualquer script do lab, tocar em
`legacy/`, e promover ou rebaixar claim — inclusive `C-093`. Quem julga merito e o
`revisor-critico`.

### Onde o legado mora agora — leia antes de procurar arquivo

O commit `425706c` (2026-08-18) renomeou `obsidian/` para `legacy/`, rename puro de 3.695
arquivos. O texto da tarefa que voce recebeu ainda diz "nao escrever em obsidian/" porque
foi escrito antes; a pasta com esse nome **nao existe mais no repositorio**. Dentro do
bundle as copias congeladas estao sob `bundle/arquivos/legacy/...`. A proibicao continua
valendo com o nome novo: nao escreva em `legacy/`. Registrado em `OP-233`, e o motivo de
ele estar aqui e que em `T-045` procurar um caminho `obsidian/` e nao achar ficou
indistinguivel do negativo limpo que um criterio de morte mandava registrar.

### Entradas congeladas

Em `bundle/arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/`: os
seis scripts `12_kummer_single_carry.py` a `17_kummer_asymptotic_valuation.py`, os mesmos
`sha256` de `T-062` (o rename nao mudou conteudo — conferido na montagem).

Em `bundle/arquivos/research/tarefas/T-062/outbox/`:

- `resultado.md` (`RES-T-062`) — a origem declarada desta tarefa. A secao 6.2 e o achado que
  a motivou, a secao 6.3 declara o limite de faixa, a secao 5 traz os numeros que voce
  **estende e nao refaz**;
- `verificacao-kummer.py` — **o programa que produziu aqueles numeros**. Ele esta aqui de
  proposito, para voce estender em vez de reescrever do zero. Voce **pode** copiar dele.

Em `bundle/arquivos/research/tarefas/T-060/outbox/resultado.md` (`RES-T-060`): o avo desta
linha. Entra por causa da secao 9, que `RES-T-062` secao 6.4 cita como o limite que o acordo
numerico **nao** resolve; sem ele voce nao consegue ler aquela secao.

`research/migracao/propriedade.md` esta congelado em `bundle/arquivos/` e tem 188.923 B. Ele
**esta presente** — em `T-063` um manifesto o listou nas Exclusoes e nas Fontes ao mesmo
tempo e o executor o leu como ausente (`OP-175`). Aqui ele so aparece nas Fontes.

### O que a montagem ja mediu — nao remeca, e nao suponha o que nao foi medido

**(1) A instrucao afirma que estender a faixa "e caro em nada". A montagem mediu, e a
afirmacao esta errada por cerca de tres ordens de grandeza — mas a tarefa continua barata em
termos absolutos.**

Os 0,092 s citados sao de `T-062`, com `n <= 200` e tres primos. Aqui a faixa e outra:

- pares por primo = `sum_{n=201}^{2000} (n+1)` = `sum_{j=202}^{2001} j` =
  `(202 + 2001) x 1800 / 2` = **1.982.700**;
- total nos cinco primos = `1.982.700 x 5` = **9.913.500**.

Sao 163 vezes mais pares que `T-062`, **e** cada par e mais caro, porque `math.comb(n,k)`
cresce com `n` — `math.comb(2000,1000)` tem cerca de 600 digitos. Medido nesta montagem com
`time.perf_counter()`, lado (A) apenas, `p = 2`:

| `n` | pares na linha | tempo | por par |
|---:|---:|---:|---:|
| 250 | 251 | 0,0005 s | 2,2 us |
| 500 | 501 | 0,0028 s | 5,7 us |
| 1000 | 1.001 | 0,0126 s | 12,6 us |
| 1500 | 1.501 | 0,0341 s | 22,7 us |
| 2000 | 2.001 | 0,0770 s | 38,5 us |

Extrapolando por amostragem de 1 linha a cada 100 e integrando: **~39 s por primo** em
`p = 2` e **~37 s** em `p = 11`, ou seja **~3,2 min** para uma varredura completa dos cinco.
O lado (B) e desprezivel: 1.001 pares de carries em `p = 2`, `n = 1000`, rodam em 0,0009 s.

**Consequencia de desenho, e ela e sua:** o custo esta quase todo em `math.comb`. Se voce
computar o lado (A) **uma vez por par** e comparar o mesmo valor contra o contador original
**e** contra o mutante na mesma passada, a rodada inteira — comparacao real mais controle
positivo — cabe nos mesmos ~3,2 min. Duas passadas independentes dobram para ~6,5 min, o que
tambem e aceitavel. Nao troque `math.comb` por recorrencia multiplicativa dentro da linha
para economizar: o valor do teste esta em os dois lados nao compartilharem ideia, e uma
recorrencia sobre o proprio binomial e uma terceira coisa que ninguem pediu. Se voce achar
que precisa, diga no resultado e mostre que mediu a alternativa.

**(2) O mutante que a instrucao manda usar e equivalente ao original. Ele acusa zero. Nao o
use como controle positivo.**

A instrucao sugere trocar `carry = val // p` (linha 18 de `12_kummer_single_carry.py`) por
`carry = 1`. Isso **nao muda comportamento nenhum**, e a causa e aritmetica: dentro do ramo
`val >= p` tem-se `rx, ry <= p-1` e `carry` em `{0,1}`, logo `p <= val <= 2p-1`, logo
`val // p` **ja vale 1** sempre que aquele ramo executa.

Medido nesta montagem, sonda `n` de 201 a 400, todos os `k` (40.500 pares por primo),
comparando o laco original contra cada mutante candidato:

| mutante (uma edicao no laco) | metrica | p=2 | p=3 | p=5 | p=7 | p=11 |
|---|---|--:|--:|--:|--:|--:|
| `carry = 1` — **o sugerido pela instrucao** | divergencias acusadas | **0** | **0** | **0** | **0** | **0** |
| `carry = 1` | saidas distintas | 9 | 6 | 4 | 4 | 3 |
| `val > p` — o mutante de `T-062` | divergencias acusadas | 52.794 | 42.485 | 27.442 | 26.659 | 10.725 |
| `val > p` | saidas distintas | **1** | 6 | 4 | 4 | 3 |
| `val = rx + ry` (perde o carry de entrada) | divergencias acusadas | 38.790 | 22.509 | 11.010 | 11.053 | 3.025 |
| `val = rx + ry` | saidas distintas | 8 | 6 | 4 | 4 | 3 |
| `val >= p-1` | divergencias acusadas | 60.300 | 47.190 | 30.100 | 27.293 | 11.220 |
| `val >= p-1` | saidas distintas | 9 | 6 | 4 | 4 | 3 |

Leia a tabela pelas duas linhas de cada mutante, nao por uma so. **Um controle positivo util
precisa das duas propriedades ao mesmo tempo**, e elas sao independentes:

1. **acusa divergencia** — senao o comparador nao foi aferido por ele. `carry = 1` falha
   aqui, nos cinco primos;
2. **nao e constante** (mais de uma saida distinta) — senao o alvo detectado e trivial, o
   contador que nunca conta. `val > p` falha aqui, em `p = 2`, e e exatamente a limitacao
   que `RES-T-062` secao 6.2 registrou e que esta tarefa existe para corrigir.

O criterio de morte, na letra, so nomeia a propriedade 2 ("nenhum mutante nao degenerado").
Isso e defeito de formulacao, registrado em **`OP-282`** nesta montagem. Nao contorne o
criterio nem o reescreva: **exija as duas**, que e a leitura conservadora — um mutante que
acusa *e* nao e constante satisfaz o criterio literal e mais um pouco. Declare no resultado
qual definicao voce usou, e por que.

**Duas linhas da tabela ja satisfazem as duas propriedades em `p = 2`** — `val = rx + ry` e
`val >= p-1`. Portanto a segunda metade do criterio de morte ("se nenhum mutante nao
degenerado for construivel para `p = 2`") tem, pela medicao da montagem, expectativa
pre-registrada de **nao** ser acionada. Isto e medicao de viabilidade de entrada, feita numa
sonda de 200 linhas, nao o seu resultado: **refaca no seu proprio programa, na faixa inteira,
e reporte os seus numeros.** Se os seus discordarem dos meus, o achado e esse e ele vem
primeiro.

A escolha do mutante e sua — o montador nao desenha o teste. O que a montagem entrega e a
medicao dos candidatos e o criterio pelo qual julga-los.

**(3) Portao de precedencia — o que a montagem olhou.**

Busca por constante e termo tecnico exato, nao por tema. Em
`legacy/brain/.research/RETRACTIONS.md`, contagem case-insensitive para cada uma das grafias
`Kummer`, `kummer`, `carry`, `carries`, `binom`, `valuation`, `v_p`, `C-093`, `F-08`,
`\binom`, `v_{p}`: **zero** em todas. As duas ultimas cobrem a grafia LaTeX, que `OP-093`
registra como o furo de uma varredura anterior. Nenhum claim retratado toca isto.

Em `legacy/brain/REGISTRY.md`, `grep -in "kummer"` devolve a fronteira **F-08** e o claim
**C-093** (linha 208), "Sete Teoremas Analiticos de Carries e Valoracoes de Kummer mod
$p^2$ no Pascal", estado amarelo sub-R3, artefato citado `16_kummer_cumulative_valuation.py`
— um dos seis desta tarefa. A linha 70 registra a auditoria `P-012`, que ja atribui os itens
1-2 ao **Teorema de Kummer (1852)** e 3-4 a **Legendre** como conhecidos, e diz "nao promover
sem forma fechada".

Portanto: o tema toca claim existente e **nao confirmado**. Esta tarefa **nao afirma
novidade** — e conferencia interna estendida. Nada aqui promove `C-093`.

Limite declarado desta varredura, e ele e real: ela mede **simbolo**, nao **forma**.
`OP-247` registra uma colisao que so aparecia por forma e passou por uma varredura de
simbolo. Kummer (1852) e Legendre sao referencias externas, citadas por `REGISTRY` linha 208
como prosa; nenhuma copia delas esta congelada neste bundle, e nao ha hash para elas
(`OP-265`).

### Permissoes

Voce **pode e deve rodar codigo**. Python 3.14.7 medido como disponivel nesta montagem
(`python --version`); `math.comb` e biblioteca padrao desde 3.8.

O programa que voce rodar e **entrega obrigatoria**: grave-o como
`outbox/verificacao-kummer-estendida.py`. Numero sem fonte regeneravel e nao-verificado.

Escreva **somente** em `outbox/`. A allowlist esta em `bundle/outbox/MANIFESTO.md` e a
entrega e resolvida em `<tarefa>/outbox/` — escrever no caminho errado e indistinguivel de
outbox vazia (`OP-179`). Obrigatorios: `resultado.md` e `verificacao-kummer-estendida.py`.
Opcional: `propostas.md`, o canal de proposta do seu papel; use `propor.js` se tiver o que
propor.

A allowlist casa o nome **sem** prefixo de pasta. A montagem conferiu os tres, e o comando e:

```
node research/ferramentas/montar-contexto.js validate-outbox   --bundle research/tarefas/T-064/bundle --path resultado.md
```

`--path resultado.md` devolve o caminho absoluto; `--path outbox/resultado.md` devolve
`OUTBOX_DENIED`, e a mensagem nao diz que o problema e o prefixo. Os tres nomes acima
passaram nesta montagem.

### Ground truth no output

O programa comeca conferindo valor conhecido, e a conferencia aparece no output, nao num
teste separado. Reuse as duas ancoras baratas de `T-062` — `v_2(binom(4,2)) = v_2(6) = 1` e
`v_5(binom(10,5)) = v_5(252) = 0` — e acrescente ao menos **uma dentro da faixa nova e nos
primos novos**, porque ancora fora da faixa nao afere a faixa. Falhou a ancora, nenhum numero
daquela rodada vale, e o estado e `erro`.

### Criterios de aceitacao

1. o numero de pares comparados aparece no resultado, por primo, e e recomputavel da faixa
   declarada — a conta e `sum_{n=201}^{2000}(n+1) = (202+2001) x 1800/2 = 1.982.700` por
   primo e `9.913.500` no total, e ela aparece no output do proprio programa;
2. o veredito e um dos quatro de `passou | falhou | inconclusivo | erro`, com o rigor
   alcancado;
3. as ancoras de ground truth aparecem no output do proprio programa, incluindo ao menos uma
   na faixa nova;
4. o controle positivo aparece no output, **acusa divergencia** e **nao e constante**, nos
   **cinco** primos, com a contagem de saidas distintas do mutante por primo e o menor par
   divergente. Se o mutante escolhido nao acusar, ele nao serve como controle: troque de
   mutante e diga que trocou — nao declare `passou` com controle que nao acusou;
5. o resultado declara explicitamente que a mutacao sugerida pela instrucao (`carry = 1`) foi
   testada e e equivalente, ou declara por que nao a testou. `OP-282` e a referencia;
6. o resultado declara o custo real medido (tempo de parede, com o metodo), contra os
   "0,092 s" que a instrucao herdou de `T-062`;
7. todo numero nomeia o script que o gerou, e o script esta em
   `outbox/verificacao-kummer-estendida.py`;
8. `17_kummer_asymptotic_valuation.py` continua declarado como nao comparavel, e nao como
   sexto acordo.

### Criterio de morte, verbatim do cabecalho da tarefa

a tarefa falha se aparecer ao menos um par `(n,k)` divergente — e o resultado e o menor par e
os dois valores —, ou se nenhum mutante nao degenerado for construivel para `p = 2`, caso em
que o controle positivo em `p = 2` fica declarado como demonstracao de poder fraca e nao como
forte.

Leia com cuidado: "falha" aqui e **resultado**, nao acidente. Divergencia encontrada e a
entrega mais valiosa que esta tarefa pode produzir — ela derrubaria o lado medido dos cinco
vereditos de `sustenta` de `T-060` e o acordo de `T-062`. Reporte antes de interpretar, e nao
a limpe. Sobre a segunda metade do criterio, veja o item (2) de "o que a montagem ja mediu":
a definicao de "nao degenerado" que ele usa e insuficiente, e a correcao esta em `OP-282`.

### Limites conhecidos que voce vai encontrar — nao os registre como achado novo

- **`OP-174`**: `montar-contexto.js` nao congela `.py` de outbox de tarefa concluida pela via
  normal, porque o resolvedor exige metadado que arquivo `.py` de outbox nao tem. Como o
  `verificacao-kummer.py` de `T-062` chegou a este bundle esta descrito em
  `prova-contexto.md`. Se o caminho parecer irregular, e porque e — o achado ja esta na fila;
- **`OP-143`**: `bundle/papel.md` e um ponteiro curto, nao o papel integral. O seu papel
  integral esta em `bundle/arquivos/research/governanca/papeis/agente-cientifico.md`. Leia
  esse;
- **`OP-232`**: `--reservar` nao adquire lease quando `proximo_estado` e `null`, que e o caso
  do degrau de montagem. Se voce encontrar sinal de duas montagens concorrentes nesta pasta,
  e esse defeito e nao corrupcao;
- **`RES-T-062` secao 6.4 continua de pe e esta tarefa nao a resolve.** Estender a faixa
  responde "o laco conta carries corretamente em mais pares". Nao responde a circularidade:
  se os dois lados sao a mesma identidade classica, erro zero era garantido de antemao. Nao
  escreva que a extensao de faixa reduz aquele problema. Ela nao reduz.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
