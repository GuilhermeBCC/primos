---
tipo_documento: operacao.resultado_tarefa
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-307
executor: executor-t307
criado_em: 2026-11-27
---

# T-307 — resultado

Estado de execução: **passou** (critério pré-registrado satisfeito; não é hipótese provada nem decisão de norma). Rigor: R2 (medição por chamada real em fixtures sintéticas, mais suíte completa numa cópia).

Convenção de digest: `sha256` de arquivo textual da outbox, calculado sobre os bytes em LF (`diffs-sha256.txt`).

## 0. Escopo, bundle e desvios declarados

- Bundle congelado: `bundle:e0be0011-40f4-49f6-91b5-8f5d0f568519`, `totalBytes` 783780 [relato: saida do `montar-contexto.js build`, campo `totalBytes`]. O primeiro `build` foi feito **antes** de `montando_contexto` (ordem errada por `ciclo-tarefa.md` §1), foi descartado (`rm -rf bundle/*`, só meu diretório) e refeito depois das transições; o `tarefa_sha256` do manifesto foi atualizado à mão para o hash do `tarefa.md` do momento (`sha256sum`).
- Para caber no teto de 1000000 bytes e fechar o fecho de dependências, o plano automático teve 6 linhas movidas para `Exclusões` (`propriedade.md`, os três arquivos de `fontes-legadas/brain/`, `MAPEAMENTO-LEGADO.md`, `busca-literal.js`) e 23 dependências estáticas de `oportunidades.js`/`operacao.test.js` declaradas em `Exclusões`. Estão em `research/tarefas/T-307/manifesto-montagem.md`.
- **Leituras fora do bundle, declaradas.** (a) `research/tarefas/T-306/manifesto-montagem.md` e `ciclo-tarefa.md` (modelo de manifesto e ordem de montagem; ainda na etapa 0); (b) depois do congelamento, o clone `repo/` do scratchpad (pedido pela ordem) e `git clone` do repositório real. Não li `research/tarefas/T-305/` nem `T-306/outbox/`: **o vínculo OP→tarefa de T-305/T-306 e a existência dos artefatos citados nos `.log.md` ficaram não-verificados por mim** (ver §5).
- Cópia de teste: `git clone` local em `C:\Users\guilh\AppData\Local\Temp\claude\0a824a9529cd4241\872ed86d-6b7d-4e5c-88e1-210d20e5c593\scratchpad\t307\repo`, `HEAD 307e3d29`, `core.longpaths true` (o clone inicial falhou em 28505 caminhos [relato: saida de `git status --short | wc -l` logo apos o clone] longos; `git restore --source=HEAD :/` e `git status --short | wc -l` = 0 depois). `sha256sum` de `oportunidades.js` e `operacao.test.js` na cópia = o do bundle (`a5e79c0a…`, `52d68932…`).
- Nada foi editado no repositório real fora de `research/tarefas/T-307/`.

## 1. Item (1): de quais estados `encerrarOportunidade` aceitava encerrar (medido)

Comando: `node research/tarefas/T-307/outbox/codigo/medir-origem-encerrar.js <raiz-com-a-ferramenta>`. Para cada estado cria uma OP sintética (origem sem `T-NNN`, para o portão de parecer não disparar) numa raiz temporária, chama `encerrarOportunidade("OP-950", {motivo, artefato, papel: "revisor-integrador", raiz})` e lê o `estado` do arquivo depois. Saídas: `outbox/tabelas/medicao-antes.json` e `medicao-depois.json`.

| estado de origem | antes (ferramenta em `HEAD`) | depois (diff estrito) |
|---|---|---|
| `aberta` | ACEITA, estado final `encerrada` | RECUSA, continua `aberta` |
| `aceita` | ACEITA | ACEITA |
| `em_tarefa` | ACEITA | ACEITA |
| `sem_desfecho` | ACEITA | RECUSA, continua `sem_desfecho` |
| `recusada` | ACEITA | RECUSA, continua `recusada` |

Antes: 5 de 5 aceitos (`"aceitas": [aberta, aceita, em_tarefa, sem_desfecho, recusada]`). Depois: `"aceitas": ["aceita", "em_tarefa"]`. O código só recusava `encerrada` (`oportunidades.js:391` no `HEAD`: `if (record.estado === "encerrada") throw`) e parecer bloqueante; **nem o estado de origem nem o `--papel` eram conferidos** (`papel || "sistema"` só é gravado no histórico).

## 2. Item (2): o que a norma diz (arquivo:linha)

Busca de ausência. Motor: GNU grep 3.0 (`grep --version`), `grep -rn -E "aberta *(→|->|para|a) *encerrada"` sobre `research/tarefas/T-307/bundle/arquivos` (denominador: 49 arquivos, `find . -type f | wc -l`; nenhum ignorado por decodificação, a saída não registrou erro). Sem `-i` nem `-F`. Resultado: 3 linhas, **todas em `OP-1018-….md` (linhas 23, 31, 35), que é a própria oportunidade citando o critério de morte**; zero em protocolo, schema, papel e DEC. Controle positivo pelo mesmo caminho: `grep -rn -E "aceita *(→|->) *encerrada"` reencontrou `oportunidades.md:95` e `:104`. Ausência vale para estas consultas e estes 49 arquivos, não para o repositório.

Citações (leitura dos arquivos do bundle):

- `research/governanca/protocolos/oportunidades.md:95`: "`aberta → aceita → em_tarefa → encerrada`, `aceita → encerrada`, `em_tarefa → sem_desfecho`, e `aberta → recusada`" — as arestas escritas. `aberta → encerrada` não está.
- `oportunidades.md:103`: "`encerrada` exige apontar o que a resolveu." `oportunidades.md:104-111`: `aceita → encerrada` é ato do `revisor-integrador`, "e de nenhum outro papel", com três provas; "Não cria `aceita → recusada`".
- `research/schemas/oportunidade.schema.md:25` (lista de estados) e `:47` (`encerrada` exige o artefato). O schema **não** tem tabela de transições.
- `research/governanca/papeis/revisor-integrador.md:98-100` repete `aceita → encerrada`; `:126` ("`encerrada` afirma que algo a resolveu").
- `research/governanca/DEC-004-autonomia-total.md:23` e `:125`: `aceita`/`recusada` são decisão do `planejador`.
- `research/governanca/DEC-006-….md:26` descreve a máquina como `aberta → aceita → em_tarefa → encerrada`.

**Critério de morte da tarefa:** "uma norma vigente ja admitir aberta->encerrada por artefato para qualquer papel". **Não disparou pela leitura literal**: nenhuma das fontes acima escreve a aresta. Dois textos admitem a leitura B (aresta admitida de fato) e **a norma é ambígua nesse ponto — não a decido**:

- **Leitura A (estrita, a do diff).** O §5 lista as arestas e `aberta` só vai para `aceita` ou `recusada`, por decisão do planejador (`DEC-004:23`). Uma OP `aberta` já resolvida passa por `aceita` e só então `encerrada` pelo integrador, com as três provas. Aresta não escrita não existe.
- **Leitura B (frouxa).** `research/governanca/DEC-007-….md:86`: "a oportunidade **foi** resolvida. Então o rótulo certo não é este [`sem_desfecho`]: use `oportunidades.js encerrar`, que exige apontar o artefato resolvedor" — dito sobre o caso de a tarefa ter resolvido a OP, sem nomear o estado de origem; e `research/oportunidades/DEC-003-….md:98-99` e `:101-107` (§4.1), que encerra `OP-013` e `OP-014` a partir da fila de abertas, "por conserto estrutural" (decisão de um caso, não regra de papel). Sob B, `aberta → encerrada` por artefato é prática admitida e falta só escrever no §5.

**Decisão marcada como do planejador ou do dono** (escolher A ou B; mudar o §5 é norma). Se vier B, o conserto no código é acrescentar `"aberta"` ao conjunto `ORIGENS_QUE_ENCERRAM` (diff `oportunidades-js-leitura-B-sobre-estrita.diff.txt`, 1 linha).

Observação lateral, fora do diff: o §5 e o integrador (`revisor-integrador.md:98`) reservam `aceita → encerrada` a um papel; a ferramenta continua **sem conferir `--papel`**. O diff só cobre o estado de origem, como a tarefa pediu.

## 3. Item (3): o diff

**Em uma frase:** `encerrarOportunidade` passa a recusar, depois da guarda "já está encerrada", qualquer estado de origem fora de `{aceita, em_tarefa}`, com mensagem `OP-NNN: aresta <estado> -> encerrada nao existe em research/governanca/protocolos/oportunidades.md secao 5; …` (constante `ORIGENS_QUE_ENCERRAM`), e o arquivo e o histórico da OP recusada ficam intactos.

Arquivos (em `outbox/tabelas/`, hashes em `diffs-sha256.txt`):

1. `oportunidades-js-estrita.diff.txt` — `research/ferramentas/oportunidades.js`, +14 linhas, nenhuma removida.
2. `operacao-test-t307.diff.txt` — `research/testes/operacao.test.js`: (a) as fixtures de `Z-003` (linha 5645, `estado: aberta` → `aceita`) e `Z-065` (linha 5693) mudam o estado de origem, **porque esses testes existentes dependem da aresta removida** (`aberta → encerrada`); o que cada um confere não muda; (b) teste novo `T-307: encerrar so aceita as arestas aceita e em_tarefa -> encerrada (oportunidades.md §5)`, com os cinco estados, a mensagem (aresta e seção), o estado e o histórico da OP recusada e a guarda `ja esta encerrada` preservada. Escolhi acrescentar ao `operacao.test.js` (já em `test/run.js`) e não criar arquivo novo, para não precisar editar `run.js`; se o integrador preferir arquivo separado, o bloco se move sem mudar.
3. `oportunidades-js-leitura-B-sobre-estrita.diff.txt` — alternativa, aplica-se **sobre** o 1: `new Set(["aceita", "em_tarefa"])` → `new Set(["aberta", "aceita", "em_tarefa"])`. Só para o caso de a norma ser decidida como B.

Outros chamadores de `encerrarOportunidade` (`grep -rn -E "encerrarOportunidade|oportunidades(\.js)? encerrar" research/ferramentas research/testes test`, GNU grep 3.0): só a CLI `oportunidades.js:633` (passa o `--id` adiante, sem estado) e três testes em `operacao.test.js` (`Z-003` ×2, `Z-065`), mais `validar.js:340-363` que **não chama** a função (lê o histórico) e o teste em `operacao.test.js:5737`, que grava o histórico direto com `appendHistory` e **não** passa por ela. Nenhum caminho de código parte de `em_tarefa` ou `aceita` hoje fora do novo teste; ambos continuam aceitos. `labs.js:282` é outro `encerrar` (labs).

## 4. Prova de que o diff não quebra a suíte

Aplicado na cópia (`git diff` do clone = os dois diffs 1 e 2). `node test/run.js < /dev/null` (a execução com `node --test <arquivo> --test-name-pattern` ficou parada com 0,2 s de CPU e sem processo filho (17:42:41 a ~17:46 pelo relogio do sistema) e foi encerrada por mim, PID 14456 [relato: Get-Process e Get-CimInstance], só o meu). Saída completa em `outbox/tabelas/npmtest-depois.txt`.

Resultado (`outbox/tabelas/npmtest-depois.txt`, linhas de resumo `grep -E "^(exit|ℹ (tests|pass|fail|skipped))"`): **tests 558, pass 550, fail 0, skipped 8, exit=0**. O teste novo aparece como `✔ T-307: encerrar so aceita as arestas aceita e em_tarefa -> encerrada (oportunidades.md §5)`, e `Z-003` (2) e `Z-065` (2) passam com as fixtures em `aceita`. Referencia: os `.log.md` de OP-1010/OP-1012 relatam o `HEAD` anterior como 557/549/0/8 (relato do integrador, nao medido por mim); a diferenca de +1 teste e +1 pass e o teste novo, e os 8 pulados batem. Nao rodei a suite sem o diff, entao o +1 e inferencia aritmetica, nao medicao. Criterio de falha da tarefa (quebrar teste existente que nao dependa da aresta removida): **nao ocorreu**; os unicos testes existentes tocados sao os dois que dependiam da aresta removida (`Z-003` primeiro teste, `Z-065` encerrar), ajustados no diff 2.

## 5. Item (4): proposta por OP (nada foi executado)

Premissa que vale para as quatro: sob a leitura A, o rito certo era `aberta → aceita` (planejador, `DEC-004`) e só então `aceita → encerrada` (integrador, três provas); **não existe aresta `encerrada → aceita`** no §5 e nenhum comando a executa (`oportunidades.js` não tem subcomando de reabrir; o `sem-desfecho` só sai de `em_tarefa`). Reverter à mão o `estado` repetiria o defeito "estado sem rastro" que `DEC-006` fechou. Por isso a proposta uniforme é **manter `encerrada` com nota datada no `.log.md` de cada OP** (tipo `correcao`, `node research/ferramentas/historico.js`), nomeando que a aresta de origem `aberta` estava fora do §5 e que a decisão A ou B é do planejador ou do dono; se a decisão vier A **e** quiserem a forma completa, o planejador registra `aceita` retroativa por decisão escrita e o integrador reconfere. Sob B a nota basta e nada mais muda. Abaixo, o que cada OP tem das três provas (§1 do papel do integrador, bundle), pelo texto do `.log.md`:

| OP | artefato citado / ator | prova 2 (comando reconferindo o critério da OP, no `--motivo`) | observação por OP | proposta |
|---|---|---|---|---|
| OP-1000 | `T-306/outbox/prova.md`; produzido por `executor-t306`, encerrado por `integrador-t306` (distintos) | `node …/t306-medicao.js` com sha256 e diferença 0 em 11 escalas | o próprio `--motivo` diz que "criterio de morte clausula 1 disparou (identidade definicional, vira nota)". O papel do integrador (`revisor-integrador.md:126`) diz que OP "cujo critério de morte disparou não tem aresta para `recusada`, e o rótulo dela é decisão de norma ainda aberta" — aqui o rótulo `encerrada` foi usado. Pior caso dos quatro | manter com nota; **destacar à decisão A/B que o rótulo de critério-de-morte-disparado é lacuna separada**; não reabrir |
| OP-982 | `T-306/outbox/tabelas/t306-op982.saida.txt`; `executor-t306` × `integrador-t306` | `node …/t306-op982.js` → produto 0.6048986 | o `--motivo` diz "o defeito é real e OP-982 não morreu; resolvida por nota datada, correção do enunciado só no REGISTRY legado e não aplicável em fase preparada". O defeito do enunciado continua; só há nota. O critério de morte da OP (recalcular dar 1,1048986) **não disparou** | manter com nota, **e** abrir OP nova (`tipo: registro`, via `oportunidades.js criar`) para a correção do enunciado no REGISTRY legado, em vez de reabrir esta |
| OP-1010 | `T-305/outbox/tabelas/montar-contexto.diff.txt`; `executor-t305` × `integrador-t305` | `node test/run.js` com 557/549/0/8 e `research:preflight` 0. A suíte inteira **não é** o critério da OP (nome aceito que o contrato não cita); a própria ressalva do `--motivo` registra falha de filtro sensível a caixa (`Z-108`) | prova 2 é fraca: roda a suíte, não o critério. Existência do artefato no instante do ato: **não-verificada por mim** (T-305 fora do bundle) | manter com nota; pedir ao integrador que reconfira o critério da OP por comando próprio (nome fora do contrato → recusado), não mais a suíte |
| OP-1012 | `T-305/outbox/tabelas/frente-cientifica.test.diff.txt`; `executor-t305` × `integrador-t305` | suíte 557/549/0/8, com a ressalva escrita de 2 pulados sem `.git` | o critério da OP ("passar ou pular com motivo escrito sem `.git`") é satisfeito pelo pulo, que o `--motivo` reporta; é a melhor sustentada das quatro | manter com nota |

Nenhuma das quatro foi movida por mim. Lacunas declaradas: (i) `T-305` e `T-306` estão fora do bundle, então não conferi se alguma delas declara a OP como origem derivada (nesse caso o estado correto era `em_tarefa`, aresta admitida pelo §5, e o defeito deixa de existir para essa OP); (ii) a existência dos artefatos citados no instante dos atos não foi reconferida.

## 6. Anomalias

- `node --test <arquivo> --test-name-pattern=…` ficou parado por ~4 minutos de relogio com 0,2 s de CPU e nenhum filho neste ambiente (`Get-Process -Id 14456` [relato]); `node test/run.js` com `stdin` de `/dev/null` rodou. Não investiguei a causa; pode ser `stdin` herdado do harness.
- O clone inicial perdeu 28505 arquivos [relato: `git status --short | wc -l`] por "Filename too long" até `core.longpaths true` + `git restore --source=HEAD :/`; qualquer ensaio em cópia no Windows precisa disso, e o fluxo não diz.

## 7. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: uma máquina de estados cujo documento lista arestas e cujo comando de transição não confere o estado de origem (só a aresta do destino). Frentes candidatas: `labs.js encerrar` (`labs.js:282`), `tarefas.js transition` para arestas operacionais já guardadas, e `oportunidades.js sem-desfecho`, que já confere (`marcarSemDesfecho`) — serve de controle. Custo de testar: um `medir-origem-*.js` por comando, ~minutos. Risco de falsa analogia: cada comando pode ter aresta legítima não escrita (ex.: `DEC-003` §4.1), então o resultado vira pergunta ao dono, não defeito.
