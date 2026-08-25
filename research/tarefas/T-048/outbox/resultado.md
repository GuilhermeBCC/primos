---
id: RES-T-048
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-048
papel: agente-cientifico
ator: agente-1
estado_execucao: passou
rigor: R3
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RES-T-048 — `labs.js encerrar` aceita o encerramento pelo próprio diretor

## 1. Aceite do bundle

Conferido antes de tocar em dado, conforme `agente-cientifico.md` §1.

`sha256sum bundle/arquivos/research/ferramentas/labs.js bundle/tarefa.md bundle/contexto.md
bundle/arquivos/research/migracao/propriedade.md` devolve os quatro digests que
`bundle/prova-contexto.md` declara — `f4a86e8e5cba9f04…` para `labs.js` (10.578 B),
`c68f3d801b6f68c8…` para `tarefa.md`, `87d2101299f0dd76…` para `contexto.md`,
`130ccb3ac16d3025…` para `propriedade.md`. Bundle íntegro, um objetivo, critério de morte
presente, outbox declarada.

**Uma lacuna do bundle, declarada e não silenciada.** O critério de morte manda **rodar**
`labs.js encerrar`, e `labs.js` exige em `labs.js:25-27` três módulos irmãos —
`historico.js`, `metadata.js`, `tarefas.js` — que **não estão no bundle**
(`bundle/prova-contexto.md` lista `research/ferramentas/labs.js` como o único arquivo de
`ferramentas/`). Sem eles a ferramenta não carrega e o critério é inexecutável. Não devolvi a
tarefa por isso: a resolução foi mecânica — copiar `research/ferramentas/*.js` para uma raiz
descartável em `os.tmpdir()` — e não reconstrói contexto nem muda escopo. Fica registrado
como defeito de montagem em `propostas.md` (proposta 1). Nenhum outro arquivo do repositório
foi lido para compor conclusão além dos medidos por comando nas seções 3 e 4.

**A allowlist não pôde ser conferida pela ferramenta, e isso já é achado conhecido.** Rodar
`validateOutboxWrite("research/tarefas/T-048", "resultado.md")` devolve
`ENOENT: … open '…/T-048/outbox/MANIFESTO.md'` para os quatro nomes testados, inclusive um
nome propositalmente proibido — o validador procura o manifesto em `outbox/` e ele está em
`bundle/outbox/MANIFESTO.md`. É **OP-179**, já aberta e já roteada, e apareceu na lista de
oportunidades desta ordem; não abro duplicata. Conferi então à mão: `ls -R outbox/` devolve
exatamente `resultado.md`, `propostas.md` e `codigo/labs-separacao.test.js`, que são os três
nomes que `bundle/outbox/MANIFESTO.md` declara. Nada além disso foi escrito.

`npm run research:preflight` → `[RESEARCH] PASSOU: 3732 documentos, 3732 IDs`.

## 2. Hipótese

- **Hipótese:** se `labs.js encerrar` não consulta ator nenhum antes de gravar
  `estado_lab: encerrada`, então o ator que dirigiu o lab consegue encerrá-lo sozinho,
  porque o único ponto do caminho que recebe `--ator` é `appendHistory`
  (`labs.js:186`), que **registra** autoria depois do fato e não **decide** nada com ela.
- **Predição:** ao rodar `encerrar --ator X` num lab cuja última direção foi de `X`,
  espera-se `exit=0` e `estado_lab: encerrada` em disco.
- **Critério de sucesso:** apoiada se a transição for aceita **e** os controles de recusa
  do mesmo comando dispararem, provando que a bancada distingue aceite de recusa.
- **Critério de morte (o pré-registrado em `tarefa.md`):** *"Rodar `labs.js encerrar` com o
  mesmo ator registrado como diretor do lab: se a transição for aceita, a tarefa derivada
  falhou."* A transição foi aceita. Sob a leitura literal, o critério **dispara**: ele mede
  o conserto, e o conserto não existe.
- **Rigor pretendido:** R3.

**Ground truth (§3) não se aplica e por isso não foi forjado:** esta tarefa não produz
estimativa numérica, então não há tabela de π(x)/ψ(x) contra a qual conferir. O análogo
funcional é a bateria de controles da seção 4 — três recusas que o mesmo comando *sabe*
emitir. Os controles obrigatórios de §4 (shuffle, jitter, binning) também não se aplicam:
não há medição de dependência aqui, e o piso de 20 seeds não vale porque nada neste caminho
é estocástico.

## 3. O que `labs.js` faz — leitura do código congelado

Lendo `bundle/arquivos/research/ferramentas/labs.js` (digest da seção 1):

- `encerrar` (`labs.js:208-212`) valida **uma** coisa: a presença de `--desfecho`. Em
  seguida delega a `atualizar(o.lab, { ...o, estado: "encerrada" })`. Não há leitura de ator,
  nem comparação, nem porta.
- `atualizar` (`labs.js:148-191`) grava o arquivo em `labs.js:176` e **só depois** chama
  `appendHistory` em `labs.js:183`.
- `--ator` entra em `labs.js:186` como `papel: campos.ator || "diretor"`. É o **único**
  consumidor de `--ator` no arquivo inteiro, e ele escreve na coluna `papel` do histórico —
  o campo destinado ao papel, não à identidade do ator.
- `origem` é o literal `"labs.js atualizar"` (`labs.js:187`), inclusive quando o comando foi
  `encerrar`.

## 4. O que foi medido — comandos e saídas

### 4.1 Não existe "diretor registrado do lab"

Este é o achado central, e ele antecede a questão da separação.

```
for f in research/labs/*/lab.md; do sed -n '/^---$/,/^---$/p' "$f" \
  | grep -oE '^[a-z_]+:'; done | sort | uniq -c | sort -rn
```

Os 18 `lab.md` do repositório carregam exatamente nove campos: `tipo_documento`,
`origem_legada`, `origem`, `id`, `estado_lab`, `estado_documental`, `criado_em`, `autoria`,
`atualizado_em` — 18 ocorrências de cada, zero de qualquer outro.

```
grep -rniE '^(diretor|ator|dirigido_por|responsavel):' research/labs/*/lab.md | wc -l
```

→ `0`.

E no histórico, único lugar que `labs.js` sabe carimbar:

```
cat research/labs/*/lab.log.md | grep -E '^\| *[0-9]+ *\|' \
  | awk -F'|' '{gsub(/^ +| +$/,"",$4); print $4}' | sort | uniq -c | sort -rn
```

→ `36 arquiteto`, `15 diretor`. **51 entradas, zero identidades de ator.** As 15 entradas
`diretor` são o literal default de `labs.js:186`: `--ator` nunca foi passado em nenhuma
delas. O caso mais nítido está em `research/labs/caminho-b/lab.log.md` entrada 2, cuja
coluna `papel` diz `diretor` enquanto o `motivo` da mesma linha diz, em prosa livre,
*"formulados pelo diretor (agente-1)"* — o ator existiu, agiu, e não entrou em campo nenhum.

**Consequência.** `labs.js encerrar` não pode comparar `--ator` com "o diretor do lab"
porque **o diretor do lab não é um dado do sistema**. O conserto que OP-056 estima como
"Pequeno na ferramenta" pressupõe um campo que nenhum dos 18 labs tem.

### 4.2 O critério de morte, rodado

Raiz descartável em `os.tmpdir()`, `research/ferramentas/*.js` copiado do repositório, e uma
cópia fiel de `research/labs/caminho-b` (que já traz `lab.log.md`). Nada em
`research/labs/` do repositório foi escrito.

Passo A — `agente-1` dirige o lab:

```
node research/ferramentas/labs.js atualizar --lab caminho-b --ator agente-1 \
  --objeto "objeto formulado pelo diretor agente-1"
```

→ `atualizado: research/labs/caminho-b/lab.md`, `exit=0`. Histórico ganha
`| 4 | 2026-08-25 | agente-1 | labs.js atualizar | correcao | campos atualizados: lab, ator, objeto | 2bd72774eb31 |`.

Passo B — **o mesmo `agente-1`** encerra:

```
node research/ferramentas/labs.js encerrar --lab caminho-b --ator agente-1 \
  --desfecho abandonada
```

→ `encerrado: research/labs/caminho-b/lab.md`, `exit=0`. Em disco:
`estado_lab: encerrada`, `desfecho: abandonada`. Histórico ganha
`| 5 | 2026-08-25 | agente-1 | labs.js atualizar | correcao | campos atualizados: lab, ator, desfecho, estado | a92637d01410 |`.

**A transição foi aceita.** As entradas 4 e 5 do histórico nomeiam o mesmo ator, e a 5 é a
única transição destrutiva do sistema.

Note também que o lab partiu de `estado_lab: suspensa` e chegou a `encerrada` sem passar por
guarda de estado nenhuma.

### 4.3 Bateria: quatro variantes de ator × três controles

Mesma raiz descartável, lab restaurado a cada caso.

| caso | `exit` | `estado_lab` final | saída |
|---|---|---|---|
| `encerrar --ator agente-1` (o diretor) | 0 | `encerrada` | `encerrado: …/lab.md` |
| `encerrar` **sem `--ator`** | 0 | `encerrada` | `encerrado: …/lab.md` |
| `encerrar --ator` sem valor (vira a string `"true"`) | 0 | `encerrada` | `encerrado: …/lab.md` |
| `encerrar --ator nao-existe-999` | 0 | `encerrada` | `encerrado: …/lab.md` |
| **controle:** `--desfecho lixo` | 1 | `suspensa` | `[LABS] desfecho invalido 'lixo'` |
| **controle:** sem `--desfecho` | 1 | `suspensa` | `[LABS] --desfecho obrigatorio: …` |
| **controle:** `--lab nao-existe` | 1 | `suspensa` | `[LABS] lab nao encontrado: nao-existe` |

Os três controles recusam **e** deixam o lab parado em `suspensa`. Logo a ausência de
verificação de ator é **específica**, não um caso de "esta ferramenta não valida nada":
`encerrar` valida desfecho e existência do lab, e não valida quem está encerrando. Quatro
identidades diferentes — inclusive nenhuma e uma inexistente — produzem o mesmo
encerramento.

### 4.4 Anomalias achadas ao reproduzir (§7: reportadas antes de interpretar)

**M1 — a escrita não é atômica, e a falha declarada mente sobre o disco.** Num lab sem
`lab.log.md`:

```
node research/ferramentas/labs.js encerrar --lab caminho-b --ator agente-1 \
  --desfecho abandonada
```

→ `[LABS] historico ausente: research/labs/caminho-b/lab.log.md — use 'criar'`, `exit=1`.
E em disco: `estado_lab: encerrada`, `desfecho: abandonada`, **e nenhum `lab.log.md`**.

*Esperado:* comando que sai com 1 e imprime erro não alterou o alvo. *Observado:* alterou, e
alterou destrutivamente. *Por que é estranho:* `labs.js:176` grava antes de `labs.js:183`
registrar; `appendHistory` lança, o `catch` de `labs.js:225` reporta falha, e a escrita fica
sem rollback. *Teste que distingue bug de fenômeno:* o já rodado — a mesma sequência com
`lab.log.md` presente sai com 0 e grava histórico, então a divergência é do caminho de erro,
não do caminho feliz. **É o pior caso de todos:** o encerramento acontece, o operador lê
"falhou", e o histórico — o único lugar onde alguma identidade de ator apareceria — é
exatamente o que não foi escrito.

**M2 — `encerrar` não é guardado por estado.** `agente-2` encerra como `resolvida`
(`exit=0`, `desfecho: resolvida`); em seguida `agente-1` roda `encerrar --desfecho
abandonada` no mesmo lab → `exit=0`, `desfecho: abandonada`. Um lab **resolvido** vira
**abandonado** por outro ator, sem recusa. Os dois desfechos "contam a mesma coisa no índice
e significam coisas opostas para quem for reabrir" — palavras do próprio
`labs.js:209`.

**M3 — `labs.js criar` não pareia o histórico.**

```
node research/ferramentas/labs.js criar --nome "Pareamento T048" --objeto "…" --encerramento "…"
```

→ `exit=0`, e `ls` do diretório devolve **só** `lab.md`.
`historico-de-arquivo.md` §1 exige `X.log.md` "criado **no mesmo ato** que `X.md`", e
`labs.js:104` grava apenas `lab.md`. Somado a M1: **todo lab nascido de `labs.js criar` está
no estado que produz o encerramento-fantasma de M1.** Os 18 labs reais escapam só porque
nasceram da migração (`papel: arquiteto`, 36 entradas), não da ferramenta.

**M4 — menor, registrado para não sumir.** A coluna `origem` do histórico é o literal
`"labs.js atualizar"` (`labs.js:187`) mesmo quando o comando foi `encerrar`. No log, o
encerramento de um lab é indistinguível de uma edição de campo qualquer, salvo por ler a
lista de campos dentro do `motivo`. E `research/labs/caminho-b/lab.log.md` entrada 2 traz
`| 2 | undefined | …` na coluna `data`.

## 5. A sonda executável

`outbox/codigo/labs-separacao.test.js` — bancada `node:test`, monta a própria raiz
descartável, não toca `research/labs/`.

```
node --test research/tarefas/T-048/outbox/codigo/labs-separacao.test.js
```

| bloco | hoje |
|---|---|
| controle: desfecho inválido é recusado | ✔ passa |
| controle: sem `--desfecho` é recusado | ✔ passa |
| **critério de morte:** diretor não pode encerrar o próprio lab | ✖ **falha** |
| **critério de morte:** `encerrar` exige `--ator` | ✖ **falha** |
| segundo ator distinto encerra (tem de seguir passando após o conserto) | ✔ passa |
| M1 atomicidade | ✖ falha |
| M2 reencerramento | ✖ falha |
| M3 pareamento de `lab.log.md` | ✖ falha |

**Polaridade deliberada:** os blocos vermelhos afirmam o comportamento **desejado**. Ficam
vermelhos até o conserto existir — são a medição da ausência, não a regressão do conserto.
**Por isso o arquivo não deve ser ligado ao `npm test` antes do conserto**; quem integrar o
conserto liga os dois vermelhos do critério de morte. Os três verdes existem para provar que
a bancada detecta recusa: sem eles, "tudo foi aceito" seria indistinguível de "a bancada não
mede nada".

## 6. Classificação

- **Estado de execução:** `passou`. O pré-registrado era rodar `labs.js encerrar` com o ator
  que dirigiu o lab e observar se a transição é aceita. Foi rodado; foi aceita.
  `passou` aqui significa **apenas** que a execução satisfez o critério pré-registrado.
- **Rigor alcançado:** R3 no escopo do comportamento observável de `labs.js`
  `f4a86e8e5cba9f04…` — determinístico, reproduzido em duas bancadas independentes (bateria
  manual da seção 4 e a sonda `node:test` da seção 5), com controles que separam aceite de
  recusa.
- Não promovo claim, não classifico entidade, e não escrevi fora da `outbox/`. Mérito é do
  `revisor-critico`; conformidade é do `revisor-integrador`.

## 7. O que **não** foi medido, e o limite do que afirmo

1. **Não consertei `labs.js`.** O papel `agente-cientifico` escreve só na `outbox/`, e a
   outbox autorizada é `resultado.md`, `propostas.md`, `codigo/labs-separacao.test.js`. O
   conserto é tarefa derivada — e é dela que o critério de morte fala.
2. **Não afirmo que a separação seja implementável como OP-056 a descreve.** Afirmo o
   contrário como medição (§4.1): não existe diretor registrado para comparar. Qualquer
   conserto precisa **primeiro** decidir onde o diretor passa a ser gravado. Isso é decisão
   de escopo, não é minha.
3. **Não medi ambiente além de um.** Node v26.7.0, Windows 11, uma máquina, um digest de
   `labs.js`. O caminho não tem concorrência, aleatoriedade nem I/O de rede, então não
   reporto ⟨θ⟩ ± σ — não há realização a variar. Mas "determinístico nesta máquina" não é
   "determinístico em toda parte", e não estendo.
4. **Não medi as outras transições destrutivas do sistema.** A afirmação de OP-056 de que
   esta é "a única transição destrutiva sem separação de atores" **não foi verificada por
   mim** — verificá-la exigiria ler `tarefas.js`, `despertar.js` e `oportunidades.js`, que
   não estão no bundle. Trato como premissa herdada, não como medição minha.
5. **Não medi se algum lab real já foi encerrado pelo próprio diretor.** As 51 entradas de
   histórico não carregam identidade de ator (§4.1), então **essa pergunta é hoje
   inauditável pelo registro** — o que é, por si, parte do achado. Não afirmo que aconteceu
   nem que não aconteceu.
6. **M1, M2, M3 e M4 não são o objeto de T-048.** Foram medidos ao reproduzir o critério e
   estão aqui porque §7 do papel proíbe silenciá-los. Estão encaminhados em `propostas.md`.
