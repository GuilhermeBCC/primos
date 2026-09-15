---
id: resultado:T-158
tipo_documento: evidencia.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-2
tarefa_id: T-158
---

# Resultado — T-158

## 1. Hipótese, predição e critério (pré-registrados)

O critério de morte já vem congelado em `tarefa.md` (herdado da seção "Decisão de sandbox" de
`OP-577`, itens 2–4). Reformulado no formato do papel:

- **Hipótese:** se um portão de entrega executar cada item declarado em
  `outbox/regenerar.json` numa cópia temporária fora da árvore git, com o modelo de permissão
  do Node (`--permission`), e comparar por `sha256` cada artefato de `outbox/tabelas/*` contra
  a regeneração, então ele reprova os dois defeitos que atravessaram `T-141` (`exit≠0` e
  artefato sem gerador) sem que teto, determinismo ou escrita na árvore inviabilizem rodá-lo
  dentro da transição de estado.
- **Predição:** (a) rodando os `.js` elegíveis (só sistema de arquivos) duas vezes cada,
  menos de 1 em 4 estoura um teto de produção realista ou diverge de saída entre execuções;
  (b) aplicado à entrega original de `T-141` (commit `ccdf7533`), o portão reprova nas duas
  famílias declaradas; (c) `git status --porcelain` de `research/tarefas/` não muda por causa
  da execução.
- **Critério de sucesso:** as três predições acima se confirmam.
- **Critério de morte:** mais de 1 em 4 estoura/diverge (item 2); OU o portão não reprova o
  caso de `T-141` (item 3); OU a execução escreve na árvore git (item 4).
- **Rigor pretendido:** R2 (medição direta com reexecução e controle sobre a anomalia
  encontrada; não há N independente de "populações" distintas do mesmo repositório).

## 2. Item 2 — teto e determinismo, medidos antes de codificar

**Script:** `outbox/codigo/medir-determinismo.js`. **Saída bruta:**
`outbox/tabelas/determinismo-2026-09-15.json`. **Lista de entrada:**
`outbox/tabelas/elegiveis-2026-09-15.txt`.

### 2.1 População

A "Decisão de sandbox" (2026-09-05) mediu **50** arquivos `outbox/codigo/*.js` no repositório
inteiro, dos quais **39** rodam só com sistema de arquivos. Hoje o repositório tem **91**
(`ls research/tarefas/*/outbox/codigo/*.js | wc -l`) — o acervo cresceu com as agendas
autônomas correntes desde então. Não reconstruí a árvore de 2026-09-05 por `git` para isolar
exatamente aqueles 39: a etapa 1 não lê o repositório fora do que a experiência em si exige
medir, e o próprio objetivo é que o portão funcione sobre a população que existir quando ele
rodar de verdade — não sobre uma fotografia congelada. Reclassifiquei a população **de hoje**
com a mesma metodologia (grep) que a Decisão usou:

```
ls research/tarefas/*/outbox/codigo/*.js | wc -l                                    → 91
grep -liE "http[s]?://|fetch\(|require\(.net.\)|require\(.dgram.\)|require\(.dns.\)|require\(.tls.\)|WebSocket" <91 arquivos> → 4
grep -l "child_process" <91 arquivos>                                                → 15 (1 em comum com a linha de rede)
```

**Elegíveis hoje: 73 de 91** (91 − 18 excluídos distintos), congelados em
`outbox/tabelas/elegiveis-2026-09-15.txt`. Número maior que os 39 de referência, população
diferente — citado como tal, não como reprodução do valor histórico.

### 2.2 Medição

Cada um dos 73 rodou duas vezes, numa cópia de `os.tmpdir()` (nunca na árvore real), com
`node <script>` sem argumentos (o modo padrão que todo `resultado.md` observado documenta como
primeiro comando), teto de sonda de `20` s (mais apertado que os `120` s que a Decisão propõe
para produção — de propósito, para que qualquer arquivo desproporcionalmente lento apareça).

**Saída (`outbox/tabelas/determinismo-2026-09-15.json`):** de 73, **1 estourou** a sonda de
20s e **5 divergiram** entre as duas execuções. `6/73 ≈ 8,2%` — abaixo do limiar de `1/4`
(25%) que mataria a hipótese.

### 2.3 A anomalia não se silencia: os dois casos investigados

**Estouro — `T-112/outbox/codigo/errata-r2.js`.** Isolado (fora do lote, sem concorrência de
outros arquivos do mesmo lote), rodou em `~1` s numa primeira tentativa cedo na sessão. Rodado
de novo, sozinho, três vezes seguidas com teto de 60s: `25655`, `25138` e `26021` ms — lento de
forma **consistente**, não uma sonda isolada. Estado da máquina na hora:
`(Get-CimInstance Win32_Processor).LoadPercentage` = `37`, `6` processos `node` concorrentes
(`Get-Process node | Measure-Object`). Isto é exatamente o fenômeno de `OP-440`: três agendas
autônomas dividem os mesmos núcleos nesta máquina, e um script que levava ~1s levou ~25s sob
carga concorrente — fator `~20-25x`, maior até que o `4,49x` que `OP-440` já tinha registrado.
**Sob o teto real que a Decisão propõe (120 s), os três reruns (máx. 26 s) folgam 4,6x — não
estoura.** O item 2 do critério de morte fala em "teto do portão" (120s de produção), não no
teto de 20s da minha sonda; a sonda só serviu para apontar o arquivo atípico, e apontou certo.
**Conclusão:** não é indício de bug do portão nem do script; é a mesma contenção que o papel
`agente-cientifico` §5 já manda declarar (e eu declarei) quando um tempo de parede vira base de
decisão.

**Divergência — os 5 arquivos.** Investigado byte a byte em
`research/tarefas/T-167/outbox/codigo/conferir-secao0.js` (o menor, 795 bytes, mais barato de
inspecionar): `diff` entre as duas execuções mostra **uma única linha diferente**, um campo
`"conferido_em": "<timestamp ISO>"` que o próprio script embute no JSON de saída. Os outros 4
(`T-119`, `T-121`, `T-124`, `T-125`) têm o mesmo padrão de sintoma (mesmo `stdoutBytes` nas duas
execuções, `sha256` diferente) — consistente com a mesma causa (um relógio de parede
autorrelatado no stdout), não com divergência de cálculo. **Isto é achado real para o desenho
do portão**, não descartável por conveniência: a comparação de `stdout` por `sha256` puro
reprovaria esses 5 mesmo quando o cálculo é idêntico. A "Decisão de sandbox" item 7 já previa a
válvula (`"deterministico": false`, com motivo) — a medição aqui mostra que a válvula **precisa
ser usada** por qualquer item cujo comando imprime timestamp de execução, não é um caso de
canto hipotético.

### 2.4 Veredito do item 2

**Sobrevive.** `6/73` (8,2%) fica abaixo do limiar de morte (`>1/4`), e as duas causas
identificadas (contenção de máquina compartilhada; timestamp autorrelatado) já têm mitigação
prevista no próprio desenho (teto de produção folgado; `deterministico:false`) — não exigem
redesenhar o portão nem voltar à decisão.

## 3. Item 3 — o portão reprova o caso que motivou a OP

`git show ccdf7533:research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js` (a entrega
original de `T-141`, 2026-09-02) e `git show ccdf7533:research/tarefas/T-141/outbox/resultado.md`
foram obtidos durante a montagem e ficam congelados em `instrucoes.md` (seção "Proveniência
histórica"), porque o arquivo hoje em `outbox/codigo/` de `T-141` já foi consertado na
devolução por defeito formal (evento `000010`, commit `0541d342`) — rodar contra o arquivo
atual não reproduziria o defeito.

Implementei `outbox/codigo/portao-regeneracao.js` (`validarRegeneracao`) seguindo os 11 itens
da Decisão de sandbox, e testei contra uma cópia isolada da entrega histórica (script
`testar-portao.js`, não publicado — é scratch de verificação, não parte do artefato
regenerável; os três cenários abaixo são reproduzíveis com o `regenerar.json` descrito em cada
um):

| cenário | `regenerar.json` | resultado observado |
|---|---|---|
| família 1 — `exit=1` | 1 item: `node .../medir-artefatos-citados.js` (sem flag), o único comando publicado que a entrega original rodava sem `--json` | `REGENERACAO_FALHOU` — `exit=1` (o mesmo `TypeError: Cannot read properties of undefined (reading 'length')` da entrega original) |
| família 2 — `.tsv` sem gerador | 1 item: `node .../medir-artefatos-citados.js --json`, com `produz` listando só `medicao-artefatos.json` (a versão histórica não tem flag `--tsv`; nenhum comando produz o `.tsv`) | `ARTEFATO_SEM_GERADOR` — `outbox/tabelas/artefatos-citados.tsv` |
| controle positivo | mesmo item da família 2, mas com o `.tsv` órfão removido da cópia | passa, `sha256` do `medicao-artefatos.json` regenerado bate com o publicado (`0b5c81a7...`) |

O controle positivo importa tanto quanto as duas reprovações: confirma que o portão não
reprova por acidente de implementação (falso positivo) quando a entrega é honesta.

**Veredito do item 3: sobrevive.** O portão implementado reprova as duas famílias exatas que
motivaram `OP-577`, e não reprova um caso correto.

## 4. Item 4 — o portão não escreve na árvore git

`git status --porcelain research/tarefas` antes de montar (ver `outbox/propostas.md` não — ver
nota abaixo) e depois de toda a medição (item 2, 73 execuções × 2, e item 3, 3 cenários) mudou
em exatamente **uma** linha fora de `T-158`: `M research/tarefas/T-157/tentativas.jsonl` —
tarefa que eu nunca abri nem toquei, consistente com outro ator concorrente escrevendo em
paralelo (a mesma contenção de máquina do item 2, seção 2.3). Toda cópia usada nas medições
(item 2 e item 3) viveu em `os.tmpdir()`, fora da árvore do repositório; `portao-regeneracao.js`
tem a mesma garantia por desenho (`copiarRecursivo` só escreve dentro do próprio `tmpRoot`, e o
`finally` remove a cópia mesmo em erro).

**Veredito do item 4: sobrevive.**

## 5. O que este resultado entrega, e o que fica para o revisor-integrador

**Entregue nesta tarefa (`outbox/codigo/`):**

- `portao-regeneracao.js` — `validarRegeneracao(directory, opcoes)`, implementação completa dos
  11 itens da Decisão de sandbox (superfície declarada em `regenerar.json`, executor
  `node --permission` com as duas flags de leitura + uma de escrita restritas à cópia
  temporária, escopo v1 só `comando[0] === "node"`, teto por item e por entrega, comparação de
  `produz` por `sha256` normalizado a `LF`, segunda família `ARTEFATO_SEM_GERADOR`, `PRIMOS_RAIZ`
  exportado para os `4` programas que hoje resolvem a raiz por `__dirname` e já estão fora do
  escopo v1 por usarem `child_process`).
- `medir-determinismo.js` — o instrumento do item 2, regenerável.
- `elegiveis-2026-09-15.txt` e `determinismo-2026-09-15.json` — a população e a medição bruta.

**NÃO fiz, e não é meu papel fazer:** editar `research/ferramentas/tarefas.js` diretamente —
escrever fora da `outbox/` é vedado ao `agente-cientifico`, e a integração de código no motor
de tarefas atravessa a barra de `AGENTS.md` §2.5, que só o `revisor-integrador` cruza. O ponto
de integração sugerido: dentro de `validateDeliveryReady` (`research/ferramentas/tarefas.js`,
função que já teria de 208 a 251 hoje), **depois** do laço que confere `CODIGO_SEM_INTERFACE`
(linhas 238–250) e **antes** de a função retornar — chamando
`require("./portao-regeneracao.js").validarRegeneracao(directory)` e deixando o erro (com
`.code` já no formato `taskError` usa) propagar. Não escrevi esse diff em `tarefas.js` porque
isso *seria* a integração, e cabe a quem promove o claim, com merito julgado por
`revisor-critico` primeiro.

**Limitações declaradas:**

- Não testei os `18` arquivos excluídos (rede ou `child_process`) — item 3 da Decisão já os
  marca fora do escopo v1 (`fora_do_sandbox`), então não testar é o comportamento correto, não
  uma lacuna.
- A "população de hoje" (73 elegíveis) não é a mesma de 2026-09-05 (39); ver seção 2.1 — número
  citado como o que é, não como reprodução do valor antigo.
- `--allow-child-process` e liberar binários do repositório continuam fora do v1 (decisão
  item 5), como já estava decidido.
- Não medi o teto de **entrega inteira** (`15` min, decisão item 6) com um lote real de vários
  itens simultâneos — só o teto por item. Rigor R2, não R3: falta o cenário de "muitos itens
  grandes na mesma entrega" antes de promover a números além do que este resultado mede.

## 6. Classificação

**Estado de execução: passou.** As três medições do critério de morte pré-registrado se
confirmaram dentro do limiar declarado; nenhuma delas matou a hipótese. "Passou" significa
apenas que a medição satisfez o critério — não que o design final está pronto para integração
sem revisão de mérito.

## 7. Transferência

A estrutura abstrata deste resultado se aplica a outra frente? **Sim.** O padrão "declarar o
comando que regenera algo, executar de verdade numa cópia isolada, comparar por hash" não é
específico de `outbox/codigo/*.js`: qualquer entrega que afirme "reprodutível" ou "regenerável"
sem que nada rode o comando publicado tem o mesmo risco que `OP-577` mediu em `T-141` — por
exemplo, `artigos/*/experiments/*` que os `research-meta` de scripts fora de `research/` citam
como geradores de figura/tabela de paper, e que nenhum portão hoje reexecuta antes de aceitar
um claim que os cite como evidência computacional. **Custo real de testar:** exigiria decidir a
mesma superfície declarada (`regenerar.json`-like) para artefatos fora de `research/tarefas/`,
o que hoje não tem dono nem convenção. **Risco de falsa analogia:** artigos publicados costumam
depender de bibliotecas Python/C++ pesadas (não só `node`), e o escopo v1 aqui é deliberadamente
só `comando[0] === "node"` — estender exigiria resolver isolamento para outros runtimes antes,
não é o mesmo v1 reaproveitado.
