---
id: T-071:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-071
ator: agente-3
estado_execucao: falhou
rigor_alcancado: R2
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# T-071 — resultado

## 0. Resposta em uma linha

**O criterio de morte disparou: a tarefa morreu como formulada.** `node --test
research/testes/operacao.test.js` mede hoje **57 passando / 0 falhando**, e nao 54 passando
/ 3 falhando — os tres testes que a tarefa manda consertar **passam os tres**. Nenhuma linha
de codigo foi escrita, e nao ha rota a escolher, porque o conserto ja esta no repositorio
desde `2b5b4c8` (2026-08-21).

## 1. Hipotese pre-registrada

Esta e tarefa de conserto, e a hipotese e a que o proprio `criterio_de_morte` do front
matter da tarefa registra:

- **Hipotese:** se `research/testes/operacao.test.js` ainda referencia os tres caminhos
  `obsidian/` que o repositorio renomeou para `legacy/`, entao a suite falha em exatamente
  tres testes nomeados, porque as asercoes procuram um prefixo de caminho que nao existe
  mais em disco.
- **Predicao:** ao rodar `node --test research/testes/operacao.test.js` antes de qualquer
  edicao, espera-se **54 passando / 3 falhando**, com os nomes
  `planejador monta automaticamente nucleo, papel, normas e fonte pedida`,
  `vizinhanca externa marca o claim sem tocar em status, e denuncia entidade inexistente` e
  `OP-079: quando o rotulo casa sem valor na mesma linha, a transcricao busca o valor no
  bloco cercado logo abaixo`.
- **Criterio de sucesso:** apoiada se a contagem reproduzir 54/3 com esses tres nomes; nesse
  ramo, o conserto e a entrega.
- **Criterio de morte (verbatim do front matter da tarefa):** *"Rodar `node --test
  research/testes/operacao.test.js` antes de editar: se a contagem nao for 54 passando / 3
  falhando com exatamente esses tres nomes, a medicao que gerou esta tarefa nao se reproduz
  e ela morre como formulada. Segunda clausula: se `legacy/brain/REGISTRY.md` nao existir, a
  causa nao e o rename obsidian/ -> legacy/ e o conserto e outro."*
- **Rigor pretendido:** R2 (medicao direta, comando unico, reproduzivel por terceiro).

## 2. Medicao — o comando, e o que ele devolveu

Comando, rodado da raiz do repositorio, **antes de qualquer edicao**:

```
node --test research/testes/operacao.test.js
```

Saida integral guardada em `tabelas/saida_testes_antes.txt`. O rodape:

```
tests 57
suites 0
pass 57
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 21106.5563
```

Exit code do processo: `0`. `grep -nE "^X|not ok" tabelas/saida_testes_antes.txt` nao
devolve linha nenhuma (o padrao usa o simbolo de falha do reporter do `node --test`).

**Os tres testes nomeados pela tarefa, como aparecem nessa saida** (numero de linha do
arquivo de saida, do comando `grep -n`):

| # da tarefa | linha da saida | estado medido |
|---|---|---|
| 1 | `:7` | PASSOU — `planejador monta automaticamente nucleo, papel, normas e fonte pedida (467.7736ms)` |
| 2 | `:27` | PASSOU — `vizinhanca externa marca o claim sem tocar em status, e denuncia entidade inexistente (1178.7541ms)` |
| 3 | `:49` | PASSOU — `OP-079: quando o rotulo casa sem valor na mesma linha, a transcricao busca o valor no bloco cercado logo abaixo (3.3353ms)` |

Contagem esperada pela tarefa: **54 passando / 3 falhando**. Contagem medida: **57 passando
/ 0 falhando**. O total (57) e o mesmo; o que mudou e a reparticao — os tres que a tarefa
manda consertar migraram de `fail` para `pass`. A tarefa **nao se reproduz**, e o criterio
de morte que ela mesma pre-registrou fecha por essa medicao.

## 3. A segunda clausula do criterio de morte nao mata a tarefa — a primeira mata

A segunda clausula manda checar se `legacy/brain/REGISTRY.md` existe. Comando
(`stat -c "%s %n" ...`), saida verbatim:

```
35690 legacy/brain/REGISTRY.md
5916 legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md
```

E `ls -d legacy obsidian` devolve `legacy` e
`ls: cannot access 'obsidian': No such file or directory`.

Ou seja: os dois arquivos existem sob `legacy/`, `obsidian/` nao existe, e portanto a causa
**era mesmo** o rename — a segunda clausula esta satisfeita e nao mata a tarefa. Quem a mata
e a primeira clausula, pela contagem de §2.

## 4. Por que os tres passam: o conserto ja esta aplicado, e pela rota que a tarefa preferia

Isto e **leitura** (`grep` e `git log`), nao execucao da suite, e esta separado por isso.

`grep -n "obsidian" research/testes/operacao.test.js` devolve 6 linhas — `:133`, `:151`,
`:153`, `:184`, `:742` e `:1723` — e **nenhuma delas e um dos tres caminhos**: cinco sao o
valor do enum `origem_atual` / `origin` (o rotulo `"obsidian"` como nome do lado legado, nao
como caminho) e `:742` e um `destinoCanonico` de fixture dentro de outro teste, que a tarefa
nao nomeia.

`grep -c "caminhoLegado\|raizLegada" research/testes/operacao.test.js` devolve **3** — os
tres pontos que antes tinham o literal.

`git log -1 --format="%h %ci %s" 2b5b4c8` devolve
`2b5b4c8 2026-08-21 00:29:28 -0300 autocommit: 2026-08-21 00:29:28`.

Isto e: o conserto entrou em 2026-08-21 por autocommit, **fora do fluxo de tarefas**, e pela
**segunda** das duas rotas que a tarefa oferecia — a constante derivada (`raizLegada` /
`caminhoLegado` de `lib/legado.js`), que e a que a propria tarefa recomendava por "evitar a
terceira rodada deste mesmo conserto".

Esta leitura **confirma** a que o `montador-contexto` (`agente-2`) registrou em
`instrucoes.md` do bundle e em `OP-361`. Registro isso explicitamente porque o briefing
pedia o contrario: ele mandava dizer onde a montagem tinha errado *caso o defeito
reproduzisse*. Nao reproduziu, e a montagem nao errou em nada que eu tenha conseguido medir.

## 5. Criterio de aceitacao da tarefa — como fica neste ramo

O criterio pedia tres coisas. Duas ficam **sem objeto** e uma e cumprida:

| exigencia | estado |
|---|---|
| "mostra a contagem antes e depois" | **parcial por construcao**: ha so o *antes* (57/0), porque nao houve edicao e portanto nao ha *depois* distinto. `tabelas/saida_testes_depois.txt` nao foi escrito. |
| "nomeia a rota escolhida e o motivo" | **sem objeto**: nao escolhi rota, porque nao havia conserto a fazer. A rota que ja esta no repositorio e a segunda (constante derivada), e o motivo esta em §4 — mas quem a escolheu foi o autocommit `2b5b4c8`, nao eu. Registro isso em vez de fabricar uma escolha, como o briefing manda. |
| "declara que nenhum teste alem dos tres foi tocado" | **cumprida, e mais forte**: **nenhum teste foi tocado, nem os tres.** `research/testes/operacao.test.js` nao foi editado; `codigo/operacao.test.js` nao foi escrito na outbox. A outbox desta entrega tem apenas `resultado.md`, `propostas.md` e `tabelas/saida_testes_antes.txt`. |

## 6. Classificacao da saida

- **estado_execucao:** `falhou` — no sentido preciso do §8 do papel: a tarefa morreu pela
  medicao que ela mesma pre-registrou. Isso e **resultado**, nao erro de execucao. A suite
  esta verde; o que falhou foi a hipotese que sustentava a tarefa.
- **rigor alcancado:** R2. Um comando, saida integral arquivada, reproduzivel por terceiro
  em uma linha.
- **o que NAO esta afirmado aqui:** que o conserto de `2b5b4c8` esteja *certo* — so que a
  suite passa. Ninguem no fluxo julgou aquele commit, e essa e a lacuna que `OP-361` ja
  carrega. Nao a investiguei: seria escopo novo.

## 7. Anomalia e limitacao

**Anomalia, reportada antes de interpretada.** Esperado pelo briefing: eu fecharia esta
tarefa com `tarefas.js transition --status falhou --por-criterio-de-morte`. Observado: a
maquina de estados **nao tem essa aresta a partir de `executando`**. Lendo
`research/ferramentas/tarefas.js:44-49`, `NEXT` e a cadeia linear mais
`NEXT.em_revisao.add("falhou")` — `falhou` so e alcancavel de `em_revisao`, que e degrau do
`revisor-critico`. Por que e estranho: o briefing do bundle prescreve, para este ramo exato,
um ato que o executor nao pode praticar. Qual teste distingue norma errada de maquina
errada: nao e meu — e decisao de escopo. Registrei como proposta de oportunidade em
`propostas.md`, junto com o parentesco com `OP-354`, que e o mesmo defeito no papel do
integrador. Esta afirmacao vem de LER `tarefas.js`, nao de rodar a transicao proibida.

**Consequencia pratica para quem revisar:** entrego em `resultado_entregue`, que e a unica
saida de trabalho que a maquina me da. **O `falhou --por-criterio-de-morte` que este
resultado justifica e do `revisor-critico`, a partir de `em_revisao`.** Nao e devolucao por
defeito formal e nao ha conserto a pedir: o defeito nao existe mais.

**Limitacao de ambiente:** `duration_ms 21106.5563` numa unica execucao, sem repeticao. A
suite tem testes de lease com espera real; se algum for sensivel a temporizacao, uma unica
rodada verde nao prova estabilidade. Nao repeti porque o criterio de morte pergunta pela
contagem, e 0 falhas nao vira 3 falhas nomeadas por flutuacao de relogio.
