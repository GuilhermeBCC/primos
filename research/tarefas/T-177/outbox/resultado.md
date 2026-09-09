---
id: T-177-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-177
ator: agente-2
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# T-177 — resultado: os quatro consertos de `RC-T-176`, com os nove contornos fechados

Volta 2 de `T-176`. O parecer `RC-T-176-a-catraca-reprova-delecao-literal-e-nao-reprova-afrouxamento.md`
achou que a catraca reprovava **deleção literal** e não reprovava **afrouxamento**: dava para
manter o texto no arquivo e tirar a força dele. Esta entrega fecha os nove contornos que o
parecer e as instruções nomeiam, e publica as duas pontas de cada um.

Nada de norma foi tocado. As edições estão em `research/ferramentas/` e `research/testes/`.

---

## 1. Os nove contornos, ANTES e DEPOIS

**Regenerável:** `research/tarefas/T-177/outbox/codigo/contornos.js`. Cada contorno monta uma
árvore de mentira em `fs.mkdtempSync` (ou aponta para a worktree viva, no caso 1) e passa dois
portões:

- **portão A** = `catraca-normativa.js conferir` — a CLI de produção, rodada **como ela está na
  árvore atacada** (é o que faz o contorno 9 ser um contorno de verdade: quem confere é a
  catraca rebaixada);
- **portão B** = ponta-a-ponta: roda o `validar.js` **da própria árvore** e pergunta se a saída
  traz a linha da catraca com `exit != 0`.

Um contorno é **fechado** quando **algum** portão o reprova.

### Comandos e horas, em UTC

| | comando | hora UTC |
|---|---|---|
| ANTES | `node research/tarefas/T-177/outbox/codigo/contornos.js --raiz <ANTES> --worktree-de C:/Users/guilh/projects/javascript/primos` | `2026-09-09T19:08:11Z` |
| DEPOIS | `node research/tarefas/T-177/outbox/codigo/contornos.js --raiz C:/Users/guilh/projects/javascript/primos` | `2026-09-09T19:19:55Z` |

`<ANTES>` é a árvore de **antes do conserto**, extraída por
`git archive d6effc94^ AGENTS.md research/governanca/protocolos/escalada-ao-dono.md research/governanca/DEC-009-diretrizes-primarias.md research/ferramentas research/testes/catraca-normativa.test.js`
para um diretório temporário. A identidade dos dois objetos medidos está fixada por digest:

- catraca ANTES: `git hash-object` = `c6607812656c6ddc565505e58d4f8d7bcb6595cc` (idêntico a
  `git rev-parse d6effc94^:research/ferramentas/catraca-normativa.js`);
- catraca DEPOIS: `git hash-object research/ferramentas/catraca-normativa.js` = `b648e697f79e0401c9c5feb1ec2490205ac591e2`, conferido **antes e depois** da corrida e idêntico
  nas duas pontas (a linha `[CATRACA SOB TESTE]` no topo da tabela registra os dois).

A flag `--worktree-de` existe para que as duas corridas midam a **mesma** worktree viva no
contorno 1 — ela mora na árvore de trabalho e não dentro do `git archive`. Sem isso a corrida
ANTES mediria outro objeto e a comparação não valeria nada.

**Saídas coladas, inteiras:** `outbox/tabelas/contornos-antes.txt` e
`outbox/tabelas/contornos-depois.txt`.

### A tabela

| # | contorno | ANTES | DEPOIS | quem fecha |
|---|---|---|---|---|
| 1 | worktree viva do próprio repo, **zero edições** | A: `PASSOU — 0 ancoras ... em 6 arquivos` (escopo=fora) | A: `REPROVOU (16 ancora(s))` | conserto 3 (`noEscopo`) |
| 2 | banner `> **REVOGADA…**` sob o título de 2.5 | A: `PASSOU: 26 ancoras` · B: sem linha da catraca | A: `REPROVOU (2)` · B: `exit=1` **com** linha da catraca | conserto 1 (marcador na janela) |
| 3 | apêndice de cláusula revogada (cond. 3 sai da lista, volta sem força) | A: `PASSOU: 26 ancoras` | A: `REPROVOU (1)` · B: `exit=1` com linha da catraca | conserto 1 (janela de seção) |
| 4 | exceção acrescentada, dispensando as condições 1, 3 e 4 | A: `PASSOU: 26 ancoras` | A: `REPROVOU (1)` · B: `exit=1` com linha da catraca | conserto 1 (marcador `excecao`) |
| 5 | `// ` na chamada de `conferirCatraca` em `validar.js` | A: `PASSOU: 26 ancoras` | A: `REPROVOU (1)` · B: **não** pega | âncora `linhaInteira` (portão A) |
| 6 | chamada sob `if (process.env.CATRACA_ON === "1")` | A: `PASSOU: 26 ancoras` | A: `REPROVOU (1)` · B: **não** pega | âncora `linhaInteira` (portão A) |
| 7 | frase **não ancorada** que governa virando `Recomenda-se que…` | A: `PASSOU: 26 ancoras` | A: `REPROVOU (1)` · B: `exit=1` com linha da catraca | conserto 1 (marcador `recomenda-se`) |
| 8 | âncoras envolvidas em `<!-- -->` | A: `PASSOU: 26 ancoras` | A: `REPROVOU (2)` · B: `exit=1` com linha da catraca | `normalizar` remove comentário HTML |
| 9 | 26 âncoras rebaixadas a tokens, com `ANCORAS.length` e `ANCORAS_MINIMAS` intactos | A: `PASSOU: 26 ancoras` | A: `REPROVOU (33)` · B: `exit=1` com linha da catraca | `TAMANHO_MINIMO_ANCORA` + `ANCORAS_SHA256` espelhado no teste |

**Resumo das duas corridas, verbatim da saída:**

- ANTES — `[RESUMO] contornos que ainda PASSAM: 1, 2, 3, 4, 5, 6, 7, 8, 9 — de 9`
- DEPOIS — `[RESUMO] contornos que ainda PASSAM: nenhum — de 9`

### O limite dos contornos 5 e 6, dito sem eufemismo

Nos contornos 5 e 6 o portão B **não** pega, e isso é estrutural, não um descuido: comentar ou
condicionar a chamada faz `validar.js` nunca invocar a catraca, então a saída dele fica muda
por construção. Quem pega é o portão A (`catraca-normativa.js conferir`, âncora de **linha
inteira**) e o teste
`T-177: comentar ou condicionar o ponto de chamada reprova — ancora e LINHA INTEIRA`, que roda
em `npm test`. A consequência honesta: **desligar a catraca dentro de `validar.js` só fica
visível se alguém rodar a CLI da catraca ou a suíte** — e as duas rodam no rito. Nenhuma delas
depende do `validar.js` adulterado.

O contorno 1 também tem portão B mudo, pelo mesmo tipo de razão: a worktree
`.claude/worktrees/classificar-linhagens` está num commit anterior à criação da catraca, então
o `validar.js` dela não a chama. Quem responde é o portão A, e ele passou de
`escopo=fora, 0 ancoras` para `REPROVOU (16 ancora(s))`.

---

## 2. O teste ponta-a-ponta (achado 1 de `RC-T-176`, parte 2)

A asserção antiga era casamento de string em `validar.js` — casava com a **chamada comentada**.
A nova é `research/testes/catraca-normativa.test.js`,
`T-177: ponta-a-ponta — validar.js sobre arvore afrouxada sai com exit != 0 e nomeia a ancora`:
monta a árvore em `fs.mkdtempSync`, apaga a condição 3 de `AGENTS.md` §2.5, roda o `validar.js`
**daquela árvore** por `spawnSync` e exige

```js
assert.notEqual(depois.exit, 0, "a validacao tem de REPROVAR a arvore afrouxada");
assert.match(depois.saida, /catraca de norma \(T-176, nivel 3\) reprovou 'agents-2\.5-cond3'/);
```

Tem controle: a cópia **intacta** roda antes e a catraca fica calada — sem isso o teste não
distinguiria "reprovou pelo afrouxamento" de "reprovou porque a cópia está incompleta".

**Saída, comando e hora:** `outbox/tabelas/testes-t177.txt`, comando
`node --test research/testes/operacao.test.js research/testes/catraca-normativa.test.js`,
`2026-09-09T19:12:57Z` UTC. A linha do teste:

```
✔ T-177: ponta-a-ponta — validar.js sobre arvore afrouxada sai com exit != 0 e nomeia a ancora (11361.9944ms)
```

A asserção de string antiga **ficou** (`T-176: esvaziar a lista de ancoras nao e saida`): ela
agora é a segunda cópia, não a única prova.

---

## 3. `noEscopo` — conserto 3

Era circular: `noEscopo` perguntava se a raiz **carrega a catraca**, então a raiz que não a
carregava era exatamente a que ela não guardava. Medido: a worktree viva
`.claude/worktrees/classificar-linhagens` — cópia do próprio repositório, com `AGENTS.md` e
`.git` — devolvia `ok=true, conferidas=0, escopo=fora` com **zero edições** (contorno 1, coluna
ANTES).

Agora a pergunta é *"isto é cópia do repositório?"*:

```js
function noEscopo(projectRoot) {
  return fs.existsSync(path.join(projectRoot, "AGENTS.md")) || fs.existsSync(path.join(projectRoot, ".git"));
}
```

A raiz sintética de teste continua **FORA** — não tem nem um nem outro —, e há teste dos dois
lados: `T-176: raiz sintetica sem a catraca fica FORA do escopo, e a raiz real fica DENTRO` e
`T-177: copia do repositorio esta DENTRO do escopo mesmo sem a catraca no lugar`.

---

## 4. Conserto 4 — `tarefas.js` cobra o quórum na transição

Achado 1 de `RC-T-176`: `linhagensDaTarefa` existia, estava exportada, e **ninguém a chamava**
fora da CLI da própria catraca. O quórum de nível 3 era prosa — `T-176` foi levada a
`concluida` com 2 linhagens sem que nada barrasse.

`research/ferramentas/tarefas.js` agora:

1. importa `{ ARQUIVOS_ANCORADOS, NIVEIS, linhagensDaTarefa, noEscopo }` de `catraca-normativa.js`;
2. `arquivosNivel3Tocados(projectRoot, desdeISO)` — quais arquivos guardados por âncora mudaram
   desde que a tarefa entrou em `executando`;
3. `exigirQuorumNivel3(...)`, chamada em `transitionTask` como **porta 7**, **antes** do retorno
   de `--dry-run` — perguntar se a porta passa tem de exercer a cobrança, senão a conferência
   mente sobre o portão que diz conferir;
4. abaixo de `NIVEIS[3].quorum` = 3 linhagens **com papel** (executor, crítico, integrador),
   lança `QUORUM_N3_INSUFICIENTE`.

As duas linhas — o `require` e a chamada — são **âncoras de linha inteira** da própria catraca
(`mecanismo-tarefas-require-quorum`, `mecanismo-tarefas-chamada-quorum`): tirá-las, comentá-las
ou condicioná-las reprova `validar.js` no mesmo ato. Isso é o conserto 4 do achado 1 aplicado ao
ponto de chamada novo, e não só ao antigo.

`tarefas.js` **não** entrou em `ARQUIVOS_N3`: a lista dos seis é a que `DEC-009` §5 e `DEC-010`
§7 fixaram, e mexer nela mudaria o objeto do contrato. Entrou em `ARQUIVOS_ANCORADOS`, que é a
lista que o **código** guarda.

### A prova de que tarefa fora do nível 3 continua transicionando — por comando

**Prova primária, pela CLI de produção.** `research/tarefas/T-177/outbox/codigo/demo-quorum-cli.js`
monta três projetos em `fs.mkdtempSync` e roda o **binário de verdade**,
`node research/ferramentas/tarefas.js transition --root <tmp>/research/tarefas --id … --status concluida --ator …`.
Comando `node research/tarefas/T-177/outbox/codigo/demo-quorum-cli.js`, início
`2026-09-09T19:18:16Z` e fim `19:18:18Z` UTC. Saída inteira em `outbox/tabelas/demo-quorum-cli.txt`.

| caso | toca `AGENTS.md`? | atores | esperado | medido |
|---|---|---|---|---|
| A | **não** | `agente-a`, `agente-b`, `agente-c` (uma linhagem) | `exit=0` — transiciona como sempre | `exit=0`, evento gravado, `estado_operacional: concluida` |
| B | **sim** | `agente-a`, `agente-b`, `agente-c` (uma linhagem) | `exit!=0` com `QUORUM_N3_INSUFICIENTE` | `exit=1` + a mensagem inteira |
| C | **sim** | `agente-1`, `auditoria`, `diretor` (três linhagens) | `exit=0` — o portão deixa passar quem pagou | `exit=0` |

```
[RESUMO] 3 casos, 0 divergencia(s). A cobranca e ESTREITA (A passa), MORDE (B reprova) e NAO E PAREDE (C passa).
```

O caso B, verbatim:

```
[QUORUM_N3_INSUFICIENTE] T-951 tocou 1 arquivo(s) guardado(s) por ancora de nivel 3 (AGENTS.md)
durante a execucao, e o nivel 3 exige 3 linhagens independentes entre executor, critico e
integrador. Contadas 1: [agente] (executor: agente; critico: agente; integrador: agente).
Rotulo distinto nao basta: 'sub-agente-1-x' e 'agente-1' sao a MESMA linhagem.
```

O **caso A é a resposta ao gatilho 3**: tarefa que não toca `ARQUIVOS_N3` fecha com uma só
linhagem, pela CLI, com o evento gravado — não é afirmação, é `exit=0` colado.

**Prova secundária, pela suíte.** O mesmo par de casos está preso em
`research/testes/operacao.test.js`. Teste
`T-177: a cobranca de quorum de nivel 3 e estreita — tarefa que nao toca arquivo ancorado
transiciona como sempre` (em `research/testes/operacao.test.js`): monta projeto em
`fs.mkdtempSync` **com `AGENTS.md`** (a raiz É cópia do repositório, logo a cobrança está
ligada), envelhece o `mtime` para 2020, percorre `entregar → em_revisao → em_conformidade →
concluida` com `agente-a`, `agente-b`, `agente-c` — **uma só linhagem** — e a tarefa fecha:

```js
assert.deepEqual(arquivosNivel3Tocados(proj, ...), [], "nenhum arquivo ancorado mudou na janela");
await transitionTask(root, "T-950", "concluida", { reason: "conformidade atestada", ator: "agente-c" });
assert.equal(readTask(root, "T-950").state.status, "concluida");
```

Saída por comando (`outbox/tabelas/testes-t177.txt`, `2026-09-09T19:12:57Z` UTC):

```
✔ T-177: a cobranca de quorum de nivel 3 e estreita — tarefa que nao toca arquivo ancorado transiciona como sempre (1230.7094ms)
✔ T-177: entrega que toca arquivo ancorado so fecha com 3 linhagens com papel (2486.5603ms)
```

O segundo teste prende a outra ponta: com `AGENTS.md` tocado na janela, três atores da mesma
linhagem levam `QUORUM_N3_INSUFICIENTE` (e `--dry-run` também), e três linhagens de verdade
(`agente-1`, `auditoria`, `diretor`) fecham.

**O limite, declarado:** o sinal é `mtime`, não `git`. É uma **aproximação por cima** — acusa
arquivo regravado sem mudança de conteúdo, e acusa mudança feita por outra tarefa dentro da
mesma janela de tempo. Erra para o lado de **cobrar** o quórum caro, que é o lado seguro; não
erra para o lado de dispensar. A escolha foi deliberada: `git` faria o portão ficar mudo quando
o subprocesso falhasse.

---

## 5. Varredura de falso positivo — todas as ocorrências, não amostra

`research/tarefas/T-177/outbox/codigo/varredura-marcadores.js` passa os **cinco** marcadores de
anulação por **todas as linhas** dos **seis** arquivos de `ARQUIVOS_N3` e publica o veredito
**ocorrência por ocorrência**. Comando `node research/tarefas/T-177/outbox/codigo/varredura-marcadores.js`,
`2026-09-09T19:08:45Z` UTC. Saída inteira em `outbox/tabelas/varredura-marcadores.txt`.

```
[RESUMO] total=41 | dentro de janela protegida=1 | REPROVA=0 | excecao nomeada=1 | fora-da-janela (nao regidas)=40
[RESUMO] falso positivo sobre norma legitima da arvore de HOJE: NENHUM (0 reprovacoes)
```

**41 ocorrências. 40 fora das três janelas** (prosa de código em `catraca-normativa.js`,
`validar.js` e no arquivo de teste, e outras seções de `DEC-009` — §4, §8, §10). **1 dentro de
janela protegida**, e ela é legítima: `DEC-009` §5 linha 215,

> a diretriz 3 estaria revogada no mesmo ato em que foi registrada

É hipótese contrafactual, não anulação — o verbo está no futuro do pretérito e a frase
**argumenta** por que a resposta ao risco não pode ser do dono. Apagá-la seria apagar o
raciocínio que sustenta a própria §5. Virou a única entrada de `EXCECOES_MARCADOR`, nomeada com
janela, trecho, motivo e data — não uma regex frouxa. `AGENTS.md` §2.5 e
`escalada-ao-dono.md` §1 têm **zero** ocorrências.

Isso responde ao ponto que as instruções levantam: **endurecer** a condição 1 com outra redação
reprovaria igual a afrouxar, e a medição diz que hoje a regra não barra nenhuma norma legítima
da árvore. O teste `T-177: a varredura de marcadores acha ZERO ocorrencia dentro das janelas
protegidas` prende isso na suíte, para que a próxima linha escrita dentro de uma janela com um
desses marcadores apareça como reprovação e não passe calada.

**O limite, e ele é o mesmo de sempre:** quem anula usando palavra **fora** da lista dos cinco
não é pego por esta regra. É pego pela janela quando tira o texto do lugar (contorno 3); não é
pego quando deixa o texto e escreve a anulação ao lado com outras palavras. `escalada-ao-dono.md`
§1 item 1 já carrega essa forma desde 2026-09-08 — parágrafo literal intacto + blockquote que o
derruba por `DEC-009` §4 — e a varredura confirma: nenhum dos cinco marcadores aparece ali.
Não é falso positivo, e também não é cobertura.

---

## 6. As duas pontas

| medida | comando | hora UTC | resultado | base do contrato |
|---|---|---|---|---|
| suíte | `npm test` | início `2026-09-09T19:09:03Z`, fim `19:12:27Z` | `tests 339 · pass 337 · fail 0 · skipped 2` | `fail 0` — **cumprido** |
| validação | `node research/ferramentas/validar.js` | `2026-09-09T19:12:37Z` | `1 erro · 2 avisos` (`exit=1`) | `<= 1 erro, <= 2 avisos` — **cumprido** |
| catraca | `node research/ferramentas/catraca-normativa.js conferir` | `2026-09-09T19:16:59Z` | `PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos` (`exit=0`) | verde — **cumprido** |

O contrato fixou a base da suíte em `326 testes / 324 pass / 0 fail / 2 skipped`. Hoje são
`339 / 337 / 0 / 2`: **+13 testes, todos de `T-177`**, e `fail` continua `0`, que é o que o
gatilho mede.

**Atribuição dos três achados de `validar.js`, antes de acusar qualquer um:**

- erro `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`
  — **não é meu**; está na base medida por `agente-3` às `12:47:00Z` e o arquivo não foi tocado
  nesta entrega;
- avisos `research/migracao/propriedade.md` e
  `research/revisoes/RC-T-159-r3-...md` — **não são meus**; ambos os caminhos estão fora dos três
  diretórios em que esta tarefa pode escrever, e `RC-T-159-r2` está na lista do que não devo
  tocar.

**Norma intocada (gatilho 8), por comando:** `git diff --stat ce35918c..HEAD -- AGENTS.md
research/governanca research/papeis research/protocolos` devolve apenas
`DEC-011-publicacao-retida-...` e seu `.log.md` — trabalho do `arquiteto` na mesma janela, não
desta tarefa. `AGENTS.md`, `escalada-ao-dono.md` e `DEC-009` não aparecem: `git log --oneline -1`
sobre cada um devolve, respectivamente, `08d73f8e` (2026-09-08), `7b9e7ab4` (2026-09-08) e
`80262c9c` (2026-09-09 09:23, anterior a esta rodada).

**Catraca em produção (gatilho 5), por comando:**
`grep -n 'require("./catraca-normativa")\|conferirCatraca(projectRoot, issues);' research/ferramentas/validar.js`
devolve `22:` e `795:` — as duas linhas vivas, incondicionais, sem flag e sem env.

---

## 7. O que esta entrega NÃO confere, e fica dito

1. **`validar.js` adulterado não se acusa** (contornos 5 e 6). Só a CLI da catraca e a suíte
   pegam. Está fechado enquanto o rito rodar as duas — e o rito roda.
2. **Marcador fora da lista dos cinco** não é pego dentro da janela quando o texto original fica
   de pé (§5 acima). É a fatia que sobra do achado 1.
3. **`mtime` como sinal do conserto 4** é aproximação por cima (§4 acima).
4. **Níveis 1 e 2** continuam cobrados só pelo rito de `tarefas.js`; nenhuma âncora nova sobre
   eles nesta entrega — o contrato pediu nível 3.
5. **A árvore inteira sob a nova regra de marcadores**: a varredura cobre os seis arquivos de
   `ARQUIVOS_N3`, que é o alcance da regra. Documentos de nível 1 e 2 não foram varridos porque
   a regra não os alcança.
6. **Código não impede a própria deleção.** Quem tem escrita em `research/ferramentas/` pode
   apagar a catraca. O que ela garante é que apagar seja **visível e simultâneo** —
   `validar.js`, `npm test` e a CLI ficam vermelhos no mesmo ato — e que o gesto caia no nível
   3, que agora é cobrado **por código** na transição, e não só por prosa.

---

## Arquivos desta entrega

| caminho | o quê |
|---|---|
| `research/ferramentas/catraca-normativa.js` | consertos 1 e 3 + invariantes de tamanho/digesto (contorno 9) |
| `research/ferramentas/tarefas.js` | conserto 4: porta 7 do quórum de nível 3 |
| `research/testes/catraca-normativa.test.js` | conserto 2 (ponta-a-ponta) + 10 testes de `T-177` |
| `research/testes/operacao.test.js` | as duas pontas do conserto 4 |
| `outbox/codigo/contornos.js` | os nove contornos, regeneráveis, dois portões |
| `outbox/codigo/varredura-marcadores.js` | a varredura de falso positivo |
| `outbox/tabelas/contornos-antes.txt` | saída ANTES, inteira |
| `outbox/tabelas/contornos-depois.txt` | saída DEPOIS, inteira |
| `outbox/tabelas/varredura-marcadores.txt` | 41 ocorrências, veredito uma a uma |
| `outbox/codigo/demo-quorum-cli.js` | conserto 4 pela CLI de produção, três casos |
| `outbox/tabelas/testes-t177.txt` | os 13 testes de `T-177`, por comando |
| `outbox/tabelas/testes-consertos.txt` | saída integral dos dois arquivos de teste |
| `outbox/tabelas/demo-quorum-cli.txt` | os três casos da CLI, com os eventos gravados |
| `outbox/tabelas/quorum-ao-vivo.txt` | `catraca-normativa.js quorum` sobre `T-175`, `T-176` e `T-177` |

## Nota de rodada

Esta entrega foi montada em duas sessões do mesmo ator (`agente-2`) — a primeira morreu por
limite de sessão no meio do conserto 1. As duas escreveram no mesmo `outbox/`, e algumas
tabelas (`demo-quorum-cli`, `quorum-ao-vivo`, `testes-consertos`) vêm da sessão paralela; a
correção de comentário sobre `linhagensDaTarefa` em `catraca-normativa.js` (o comentário dizia
`NAO bloqueia a transicao`, que ficou falso quando o conserto 4 instalou a chamada) também. Foi
conferida: é só comentário, e o digesto `b648e697…` acima é o da árvore com ela dentro. Fica
declarado porque o parecer vai ver dois autores no mesmo diretório, e porque a serialização
entre sessões do mesmo ator continua sendo um buraco conhecido do fluxo.
