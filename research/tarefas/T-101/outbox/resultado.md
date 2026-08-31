---
id: RES-T-101
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-31
---

# T-101 — resultado

## Estado e pre-registro

| campo | declaracao |
|---|---|
| hipotese | se a candidata for recebida como monomios racionais exatos em `q` e `a`, entao o gate conseguira compara-la com contagens diretas em corpos nao-primos sem dicionario embutido, porque a avaliacao e a contagem vivem no mesmo dominio `GF(q)` |
| predicao | as candidatas publicadas de `c_3` e `c_4` reproduzirao os oito pares de contagem; `c_4` produzira os dois valores publicados nas tres representacoes multiplas |
| sucesso | oito pares `c_3,c_4` e os tres controles multiplos iguais aos inteiros congelados; entradas invalidas recusadas com saida nao-zero |
| morte | qualquer divergencia nos oito corpos ou nos tres casos multiplos faz a tarefa falhar |
| estado_execucao | **passou** |
| rigor_alcancado | **R1**, instrumento de plataforma e regressao na outbox; nao e promocao de claim |
| reescopo | 2026-08-25, sobre `RC-T-101` e `OP-355`: separar rotulo (`name`) de alvo (`target`) e remover a conferencia tautologica. Nenhuma contagem nova foi produzida; a matematica das contagens nao foi tocada |

## Implementacao

`codigo/gate-tautologia-cli.js` recebe `--candidate-json`. Lendo o codigo entregue, a entrada e
validada contra uma gramatica de objeto e monomios; os coeficientes sao `BigInt` racionais
reduzidos, e somente `q` e `a` sao aceitos. O script procura um polinomio primitivo, constroi
`GF(r^e)`, forma o grafo de Paley pelos quadrados nao nulos e conta `c_3` e `c_4` por
intersecoes exatas de conjuntos de adjacencia.

A convencao de representacao e: `b >= 0` par e `a` impar com `a congruente a 1 (mod 4)`. Todas
as representacoes que satisfazem essa convencao sao enumeradas. O veredito e `DIRETO`: para
cada `q`, a candidata e comparada com a contagem do objeto no mesmo `GF(q)`.

## Evidencia regeneravel

Comando executado a partir da raiz do repositorio:

```powershell
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --regression
```

A saida integral da execucao de 2026-08-24 esta em `tabelas/saida-regressao.txt`
(sha256 `3d6528abb95085cbcef727232850cd27460af0d01567483335aee2261139da4c`). **Esse arquivo
nao foi regerado pelo reescopo de 2026-08-25**: a outbox autorizada desta rodada e apenas
`resultado.md` e `codigo/gate-tautologia-cli.js`, e escrever em `tabelas/` seria escrever
fora dela. Logo ele congela a saida anterior ao conserto e nao contem as linhas
`controle_target_ausente`, `controle_target_desconhecido` nem `controle_renomeacao` —
`grep -c "controle_renomeacao|controle_target" outbox/tabelas/saida-regressao.txt` devolve 0.
As oito contagens e o `ground_truth_GF9` que ele registra continuam identicos aos medidos
depois do conserto; a diferenca e so a ausencia dos controles novos. Regerar esse arquivo
depende de outra rodada com `tabelas/` na outbox autorizada. O script gerou e comparou as
contagens:

| q | `r^e` | `c_3` contado | `c_4` contado | estado |
|---:|:---:|---:|---:|:---:|
| 9 | 3^2 | 6 | 0 | PASSOU |
| 25 | 5^2 | 250 | 75 | PASSOU |
| 49 | 7^2 | 2156 | 2450 | PASSOU |
| 81 | 3^4 | 10260 | 21870 | PASSOU |
| 121 | 11^2 | 35090 | 118580 | PASSOU |
| 169 | 13^2 | 97006 | 462553 | PASSOU |
| 289 | 17^2 | 492456 | 4234428 | PASSOU |
| 361 | 19^2 | 963870 | 10483440 | PASSOU |

Cada numero da tabela e uma contagem absoluta de cliques produzida pelo script citado, nao uma
densidade nem uma aproximacao.

Os tres controles de representacao multipla tambem reproduziram os inteiros congelados:

- `q=25`: `a=5` produz 100 e `a=-3` produz 75; a contagem absoluta e 75;
- `q=169`: `a=13` produz 473200 e `a=5` produz 462553; a contagem e 462553;
- `q=289`: `a=17` produz 4248300 e `a=-15` produz 4234428; a contagem e 4234428.

O proprio output registra `ground_truth_GF9 ... estado=PASSOU` antes dos demais vereditos.

## Conserto de `RC-T-101` / `OP-355` — rotulo e alvo separados

### Defeito reproduzido antes de editar

Comandos executados a partir da raiz do repositorio, contra a versao entregue em 2026-08-24
(sha256 `f08012365127facaf44b22748e8ab5c1c13a908f0343067d0414a212af913783`):

```powershell
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --candidate-json '{"name":"c3","terms":[{"coef":"1/48","q":3},{"coef":"-1/8","q":2},{"coef":"5/48","q":1}]}'
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --candidate-json '{"name":"renamed","terms":[{"coef":"1/48","q":3},{"coef":"-1/8","q":2},{"coef":"5/48","q":1}]}'
```

O primeiro imprimiu `veredito: continua_valendo_em_nao_primo` e terminou com codigo 0; o
segundo, com os mesmos tres monomios e mudando somente `name`, imprimiu
`veredito: nao_reproduz_contagem` e terminou com codigo 2. O achado 1 de `RC-T-101` reproduz.

### Interface depois do conserto

O JSON da candidata passa a ter tres campos, e so um deles tem efeito semantico:

| campo | obrigatorio | dominio | efeito |
|---|:---:|---|---|
| `name` | sim | `[A-Za-z0-9_.-]+` | rotulo livre, **nenhum** efeito sobre o veredito |
| `target` | sim | exatamente `c3` ou `c4` | **unico** seletor da coluna de contagem confrontada |
| `terms` | sim | lista nao vazia de `{coef, q, a}` | monomios racionais avaliados |

Alvo ausente, desconhecido ou nao-string e recusado com
`erro: target ausente ou desconhecido: use "c3" ou "c4"` e codigo de saida 1.

### Antes e depois, linha a linha

| ponto | antes (2026-08-24) | depois (2026-08-25) |
|---|---|---|
| campos aceitos no topo | `name`, `terms` | `name`, `target`, `terms` |
| selecao da coluna esperada | `candidate.name === "c3" ? row.c3 : row.c4` — qualquer rotulo diferente de `c3` caia em `c4` | `candidate.target === "c3" ? row.c3 : row.c4`, com `target` ja validado no parse |
| alvo ausente | aceito em silencio, tratado como `c4` | recusado, codigo de saida 1 |
| alvo desconhecido | aceito em silencio, tratado como `c4` | recusado, codigo de saida 1 |
| `countOk` | `(name === "c3" ? row.c3 : row.c4) === expected`, a mesma expressao dos dois lados | removido, junto com `allCounts`; o veredito passa a ser `allQHaveMatch` |
| regressao de renomeacao | ausente | `controle_renomeacao`, dois alvos x quatro rotulos |

O `countOk` foi **removido**, nao substituido: dentro de `runCandidate` nao ha fonte
independente das contagens — `measured` e a unica origem disponivel ali, e comparar `measured`
consigo mesmo era exatamente o defeito. A conferencia real das oito contagens contra os
inteiros congelados continua onde ja estava, nas linhas `regressao_contagem` de `regression()`,
que confrontam o valor recontado com a constante de `CASES`. Como `countOk` era identicamente
verdadeiro, `allCounts` tambem era, e retira-lo nao altera nenhum veredito: as oito linhas e os
tres casos de representacao multipla saem iguais antes e depois.

### Matriz de renomeacao e de alvo, medida

Cada linha e uma execucao de `gate-tautologia-cli.js --candidate-json <json>` com os tres
monomios de `c_3` (`1/48 q^3`, `-1/8 q^2`, `5/48 q`), variando somente `name` e `target`:

| `name` | `target` | codigo de saida | veredito |
|---|---|---:|---|
| `c3` | `c3` | 0 | `continua_valendo_em_nao_primo` |
| `renamed` | `c3` | 0 | `continua_valendo_em_nao_primo` |
| `c4` | `c3` | 0 | `continua_valendo_em_nao_primo` |
| `c3` | `c4` | 2 | `nao_reproduz_contagem` |
| `c3` | ausente | 1 | `erro: target ausente ou desconhecido: use "c3" ou "c4"` |
| `c3` | `c5` | 1 | `erro: target ausente ou desconhecido: use "c3" ou "c4"` |
| `c3` | `3` (nao-string) | 1 | `erro: target ausente ou desconhecido: use "c3" ou "c4"` |

As tres primeiras linhas medem a separacao pedida: trocar o rotulo — inclusive para `c4`, que
era o rotulo capaz de trocar o alvo na versao anterior — nao muda codigo de saida nem veredito.
A quarta mede que `target` nao e inerte: com alvo `c4`, a formula de `c_3` deixa de reproduzir a
contagem, exatamente como deve.

### Regressao automatizada

```powershell
node --check research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --regression
```

`node --check` terminou com codigo 0. A regressao terminou com codigo 0 e
`estado_execucao: passou`, com as linhas novas:

```
controle_target_ausente: PASSOU
controle_target_desconhecido: PASSOU
controle_renomeacao target=c3 rotulos=c3,c4,renamed,rotulo.qualquer-1 vereditos=continua_valendo_em_nao_primo,continua_valendo_em_nao_primo,continua_valendo_em_nao_primo,continua_valendo_em_nao_primo estado=PASSOU
controle_renomeacao target=c4 rotulos=c3,c4,renamed,rotulo.qualquer-1 vereditos=continua_valendo_em_nao_primo,continua_valendo_em_nao_primo,continua_valendo_em_nao_primo,continua_valendo_em_nao_primo estado=PASSOU
```

As oito linhas `regressao_contagem` e o `ground_truth_GF9` sairam `PASSOU`, com os mesmos
inteiros da tabela acima; os tres casos de representacao multipla continuam reproduzindo.
`rg -n "countOk|allCounts" research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js` nao
encontra ocorrencia (codigo de saida 1).

As linhas por `q` ganharam a coluna `esperado(<target>)=<valor>`, que torna visivel na saida
qual contagem foi confrontada — antes, isso era invisivel e inferido do rotulo.

### Anomalia observada, nao silenciada

`RC-T-101` nomeia `q=25`, `q=49` e `q=121` como os tres casos de representacao multipla. A
saida da regressao mede outra coisa: os `q` com mais de uma representacao na convencao
`b >= 0` par, `a` impar, `a congruente a 1 (mod 4)` sao `q=25` (2 reps), `q=169` (2 reps) e
`q=289` (2 reps); `q=49` e `q=121` tem uma unica representacao cada. O numero tres esta certo e
os tres casos passam; os rotulos de `q` no parecer e que divergem. Este `resultado.md` ja
listava `25, 169, 289` nas linhas acima desde a entrega de 2026-08-24, e nada aqui foi mudado
para acomodar o parecer. A divergencia e do texto do parecer, e nao toca nenhum veredito desta
tarefa; nao editei `RC-T-101` nem `OP-355`, porque isso nao cabe a este papel.

## Controles de erro

Comandos executados:

```powershell
node --check research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --candidate-json '{"name":"x","target":"c3","terms":[{"coef":"1","p":1}]}'
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --candidate-json '{"name":"x","target":"c3","terms":[{"coef":"1/0","q":1}]}'
```

`node --check` terminou com codigo 0. Os tres comandos invalidos terminaram com codigo 1 e,
respectivamente, imprimiram uso, `variavel nao autorizada no termo 0: p` e
`coeficiente racional invalido: "1/0"`.

Os dois ultimos comandos passaram a declarar `"target":"c3"` porque o alvo e validado antes dos
termos: sem esse campo, eles parariam no erro de alvo e deixariam de exercer a validacao de
termo que sao feitos para exercer. A mensagem de uso, impressa quando falta `--candidate-json`,
foi atualizada para o contrato novo e agora e
`uso: gate-tautologia-cli.js --candidate-json '{"name":"<rotulo>","target":"c3|c4","terms":[{"coef":"1/48","q":3}]}' | --regression`.

Aos tres controles antigos somam-se, dentro da regressao, `controle_target_ausente` e
`controle_target_desconhecido`, ambos `PASSOU`.

## Veredito e limites

O criterio de morte **nao disparou**: os oito corpos e os tres casos de representacao multipla
foram reproduzidos com igualdade inteira exata. Assim, a execucao passou e o instrumento pode
ser submetido a revisao como sucessor parametrizavel do gate anterior.

O criterio de morte do reescopo de 2026-08-25 tambem **nao disparou**, e ele pedia primeiro que
eu relesse o gate antes de editar: reli, e o conserto **nao** estava aplicado — a versao com
sha256 `f08012...913783` nao tinha campo `target`, e `countOk` estava nas linhas 234-236, como
`RC-T-101` mediu. As quatro condicoes ficaram: `target` separado de `name` e validado em
`c3|c4`; alvo ausente, desconhecido e nao-string recusados com codigo 1; a regressao de
renomeacao mantendo o veredito nos dois alvos e nos quatro rotulos; e `countOk` inexistente.

O alcance epistemologico permanece estreito: `continua_valendo_em_nao_primo` e o resultado
literal deste gate. Ele nao declara que a candidata e vazia, nova ou teorema. A contagem de
`c_3` e `c_4` partilha a mesma implementacao de corpo finito nesta entrega; a recontagem
independente congelada em `RC-T-095` e a evidencia externa ao novo codigo. Nao houve pesquisa
nova, edicao no legado nem promocao de claim.

O que o conserto **nao** faz: ele separa rotulo de alvo e retira uma conferencia vazia, mas nao
acrescenta segunda validacao das contagens dentro de `runCandidate`, porque nao ha no bundle
fonte independente para isso. Continua valendo que a contagem de `c_3` e `c_4` partilha a mesma
implementacao de corpo finito. O dominio de `target` esta congelado em `c3|c4`; qualquer
terceira coluna exige mudar `TARGETS` e a tabela `CASES` juntas.

## Proximo teste

O proximo ato e revisao adversarial do parser racional, da construcao de `GF(r^e)` e das
contagens, agora incluindo o contrato `name` / `target` e a matriz de renomeacao acima.
Integrar o instrumento fora da outbox cabe a outro papel.

## Correcao posterior agrupada — OP-415 e OP-416

Em 2026-08-31, `node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js
--regression` terminou com codigo `0` e tornou explicita a regra que antes aparecia apenas
como `matching.length > 0`: para cada `q`, existe ao menos uma representacao que deve
reproduzir a contagem. A concordancia entre todas as representacoes e relatada por
`match/reps`, mas nao e exigida, pois isso rejeitaria a candidata publicada de `c4`.

O mesmo comando fixa os corpos de representacao multipla em `q=25,169,289` e confere os
perfis `c3=2/2,2/2,2/2` e `c4=1/2,1/2,1/2`. A regressao imprime
`controle_semantica_existencial ... estado=PASSOU`. Esta clarificacao nao altera as oito
contagens, os dois vereditos positivos nem o alcance epistemologico estreito registrado
acima; corrige tambem os dois rotulos errados no parecer original `RC-T-101`.
