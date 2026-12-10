---
id: research.tarefas.T-326.outbox.resultado
tipo_documento: evidencia.resultado_processado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-09
atualizado_em: 2026-12-09
---

# T-326 — a prova formal em Lean ligada à condição 1 da barra (OP-1074)

Executor: `sub-arq-e` (papel `agente-cientifico`). Tarefa de **plataforma**; nenhum claim é promovido, nenhum dossiê real é criado
ou editado, `lean/registro.json` não é tocado. Estado de execução: **passou** o critério pré-registrado (nenhum dos seis braços do
critério de morte disparou, §3). `passou` é estado de execução, não mérito: o `revisor-critico` julga.

Tudo foi escrito só na `outbox/`. O ensaio rodou em cópias descartáveis em
`C:\Users\guilh\AppData\Local\Temp\claude\s\093737719957\scratchpad\` (`t326-antes` = `git archive HEAD` sem patch; `t326-ensaio` = o
mesmo com o patch; `t326-lean` = `lean/` sem `.lake` com junction para o Mathlib já compilado). A árvore real foi só lida:
`git status --short lean research/ferramentas research/schemas test lib` devolveu 0 linhas depois de tudo, e `lean/verificacao.json`
da árvore real não foi regenerado nem tocado.

## 1. O que a entrega contém

| arquivo da outbox | destino | o que é |
|---|---|---|
| `codigo/lean.js` | `lean/scripts/lean.js` | arquivo inteiro. `verificar` grava `arquivo_lean` e `sha256_lean` por teorema; despacho só roda como script e exporta `digestoLean`, `AXIOMAS_PERMITIDOS`, `arquivoDoModulo` |
| `codigo/validar.js` | `research/ferramentas/validar.js` | arquivo inteiro (nível 3). `conferirVerificacaoFormal`, `validateVerificacaoFormal`, uma chamada no laço de `validateResearch`, três nomes novos em `module.exports`. As duas linhas ancoradas (`mecanismo-validar-require`, `mecanismo-validar-chamada`) estão byte a byte onde estavam |
| `codigo/verificacao-formal.test.js` | `research/testes/verificacao-formal.test.js` | 27 testes com fixtures |
| `schema/evidencia.schema.md` | `research/schemas/evidencia.schema.md` | arquivo inteiro: campo opcional `verificacao_formal`, relação com `demonstracao_formal` |
| `tabelas/patch-*.diff.txt` | — | os quatro diffs exatos (`lean.js`, `validar.js`, schema, `test/run.js` com uma linha); `git apply --check` em cada um contra a árvore real saiu sem erro nem saída |
| `tabelas/verificacao-regenerado.json` | `lean/verificacao.json` (ver §5) | saída de `node lean/scripts/lean.js verificar` na cópia, com o `sha256_lean` |
| `tabelas/verificacao-controle-sorry.json` | só rastreio | saída real do controle negativo (`ok:false`, `sorryAx`), de onde vem o literal embutido no teste |
| `codigo/antes-depois-validar.js`, `codigo/medir-limite-forja.js` | só medição | os dois instrumentos usados em §3 (braço 6) e §4 |
| `tabelas/*.txt`, `tabelas/antes-depois-validar.json` | — | as saídas brutas citadas abaixo |

## 2. Decisões de desenho (declaradas, o crítico pode reverter cada uma)

1. **Digesto do `.lean` que `lake build` compila**, `arquivoDoModulo(modulo)` (`lean/Primos/Paley/C3.lean`), não a cópia de origem em
   `research/tarefas/T-198/outbox/`. Hash de `CRLF → LF` (`AGENTS.md` §6; `.gitattributes` é `* text=auto eol=lf`). `lean.js` e
   `validar.js` têm cada um sua função `digestoLean`, **duplicadas de propósito** (o validador não importa `lean/`), e o teste
   `T-326 escritor e leitor: digestoLean ...` confere que as duas dão o mesmo valor em LF, CRLF e misto.
2. **`lean.js` recusa o resultado se o `.lean` mudou durante a verificação** (hash antes do build, hash de novo depois do
   `#print axioms`; diferença vira motivo `o .lean mudou durante a verificacao`). Isto não estava pedido; é uma linha por teorema.
3. **O registro tem de ligar o teorema ao `C-NNN` do dossiê** (a pasta `research/evidencias/brain/C-NNN/` onde ele mora). Não estava
   pedido: sem isto o dossiê de `C-001` poderia apontar `PrimosPaley.paley_c3`, que hoje é `claim: null`. Coerente com
   `lean/README.md` §1 ("entrada sem claim é prova de resultado conhecido que ainda não é dossiê"). Consequência: quem formalizar o
   primeiro claim tem de preencher `claim` em `lean/registro.json` (o passo 5 de `lean/README.md` §4 já manda).
4. **Relação com `demonstracao_formal`: o campo complementa e não substitui.** Medido: `git grep -n demonstracao_formal --
   research/evidencias` devolve 6 dossiês que a listam em `modo_sustentacao` (C-001, C-061, C-069, C-109, C-111, C-112; C-113 e
   C-114 só a citam em prosa, para dizer que está proibida sem `formal.prova` completa; a linha de Exclusões do manifesto da
   montagem diz 7 por contar essas duas, e o bundle congelado não se reescreve), e `research/taxonomia/relacoes.md` l.27 e l.40 reservam `demonstra` a "prova formal → enunciado
   matemático demonstrado". Um `.lean` não é um documento `formal.prova`; exigir `demonstracao_formal` + `demonstra` para todo dossiê
   com Lean obrigaria um documento de prosa duplicado, e dispensá-los enfraqueceria a exigência atual. Então: a linha
   "`demonstracao_formal` exige relação `demonstra` ..." do schema fica **inalterada**; o campo novo é artefato regenerável da
   condição 1 e não autoriza nenhuma das duas. `validar.js` não acopla `modo_sustentacao` ao campo.
5. **Escopo do campo**: só em `tipo_documento: evidencia.dossie`; só as chaves `teorema` e `modulo`; nomes validados por regex
   (`modulo` não vira caminho fora de `lean/`: `../../etc/passwd` e `Primos..Fx` são recusados, testados).
6. **`build_rc` ≠ 0 e `ok` do teorema ≠ `true`** reprovam; `ok` do topo de `verificacao.json` **não** é exigido (um teorema alheio com
   `sorry` não deve reprovar o dossiê de outro; o teorema alheio já aparece em `lean:verificar`).
7. **A lista de axiomas permitidos é repetida em `validar.js`** (`AXIOMAS_LEAN_PERMITIDOS`), não lida de `verificacao.json`: o
   arquivo que se confere não pode dizer o que é permitido. Teste confere a igualdade com `AXIOMAS_PERMITIDOS` de `lean.js`.

## 3. Critério de morte, braço a braço

Comando de todos os testes: `node --test research/testes/verificacao-formal.test.js` (cópia `t326-ensaio`; saída bruta em
`tabelas/teste-depois-do-patch.txt`: 27 testes, 27 `pass`, 0 `fail`). Os mesmos 27 testes contra o código **sem** o patch
(`t326-antes`; `tabelas/teste-antes-do-patch.txt`): 6 `pass`, 21 `fail`.

| braço | o que o critério proíbe | teste que o mede | visto vermelho antes? | resultado |
|---|---|---|---|---|
| (1) | aceitar `ok:false` ou `sorryAx` | `(1a)` com a **saída real** de `verificar` sobre `sorry` (§4; `(1a')` confere o digesto do literal), `(1b)` `ok:true` + `sorryAx`, `(1c)` axioma fora da lista, `(1d)` `motivos` não vazio e `build_rc≠0` | sim, os 4 | não disparou: cada um recusa com mensagem própria (`consta ... com ok:false`, `a lista de axiomas inclui sorryAx`, `axioma fora da lista permitida`, `motivos nao vazios`, `build_rc`) |
| (2) | aceitar `.lean` alterado depois do digesto (um byte basta) | `(2)` um byte a mais, `(2')` troca de caractere com mesmo tamanho, `(2'')` digesto ausente ou curto, `(2''')` `arquivo_lean` trocado e `.lean` inexistente | sim, os 4 | não disparou: `o .lean mudou depois da verificacao: sha256 em disco X difere do gravado Y; rode npm run lean:verificar` |
| (3) | aceitar teorema ausente do registro ou da verificação | `(3a)` ausente do registro, `(3b)` ausente de `verificacao.json`, `(3c)` mesmo teorema em outro módulo, `(3d)` arquivos inexistentes ou ilegíveis, `(3e)` registro liga a outro claim ou a `null`, `(3f)` `verificacao.json` desatualizado | sim, os 6 | não disparou, mensagens próprias (`ausente de lean/registro.json`, `ausente de lean/verificacao.json`, ...) |
| (4) | processo filho; falhar sem `lake` no PATH | `(4)` roda `validateResearch` sobre a fixture positiva e uma negativa em um node filho **com `child_process` trocado por função que registra e lança** e com `PATH=""`; `(4')` `validar.js` não importa `child_process` | `(4)` sim; `(4')` não (verde antes: é verdadeira também sem o patch) | não disparou: 0 chamadas, resultado idêntico com e sem PATH. Fora do teste: `env -i PATH="" node path-vazio.js <validar do patch> <árvore real>` → `{"ok":true,"issues":0,"avisos":18,"files":10016}`. Nota: neste shell `which lake` já devolve "no lake in (...)"; `lean.js` acha o `lake` por `~/.elan/bin`, então "PATH sem lake" é a condição normal desta sessão, e `PATH=""` é a mais forte |
| (5) | positiva recusada; negativo não visto vermelho | `(5)` nenhuma issue no dossiê (`deepEqual(issues, [])`, inclusive histórico e cabeçalho do dossiê), `(5)` função devolve `{ok:true, motivos:[]}`, positiva com CRLF em disco | a função: sim (não existe antes); `(5)` por `validateResearch`, a CRLF e o no-op: **não**, são verdes sem o patch (um teste "nada reprova" é vazio sem o patch; o par positivo/mutado `(2)` é o que o torna não-vazio) | não disparou: positiva aceita; os 21 negativos e a função positiva estavam vermelhos antes (21 `fail`, `tabelas/teste-antes-do-patch.txt`) |
| (6) | árvore real ganhar erro novo; `conferirCatraca` reprovar | `node codigo/antes-depois-validar.js research/ferramentas/validar.js <validar do patch> .` (original → patch → original, mesma árvore real, mesmo minuto) | n/a | **diferença nula**: original 0 issues / 18 avisos / 10016 files / 10214 ids; patch 0 / 18 / 10016 / 10214; a segunda corrida do original achou 19 avisos (outro agente escreveu na árvore entre as corridas: deriva medida, não efeito do patch; as issues e os avisos do original 1 e do patch são os mesmos) (`tabelas/antes-depois-validar.json`, `diferenca_nula: true`). Catraca na cópia com o patch: `node research/ferramentas/catraca-normativa.js` → `[CATRACA] PASSOU: 35 ancoras de nivel 3 intactas em 4 arquivos`; `conferirCatraca` + `conferir`: `ok:true, conferidas:35, faltando:0` (`tabelas/catraca-no-ensaio.txt`) |

**Sensibilidade dos testes (mutação).** `node codigo/mutar-validar.js` (rodado com cwd no scratchpad, onde está `t326-ensaio`; saída em `tabelas/mutacoes.txt`) aplica 17 mutações ao
`validar.js` do patch e roda o arquivo de teste: **as 17 deixam pelo menos um teste vermelho** (nenhuma sobrevive). Entre elas:
tirar a checagem de `ok`, de `sorryAx`, de axioma fora da lista, do digesto, do registro, de `verificacao.json`, da normalização
CRLF, do claim do registro, de `build_rc`, de `motivos`, de `arquivo_lean`, do tipo de documento e das chaves do campo; casar só o
teorema e não o módulo; não chamar a conferência (17 vermelhos); e introduzir `child_process` (2 vermelhos).

**`lean:controle`.** `node lean/scripts/lean.js controle` na cópia com o patch: `CONTROLE OK: o teorema com sorry foi reprovado
(rc=1, sorryAx e varredura de fonte).`, `rc=0`, `verificacao.json` restaurado idêntico (`cmp` sem diferença)
(`tabelas/lean-controle-copia.txt`). Em `npm run lean:controle` na árvore real **não foi rodado** (instrução: não deixar
`lean/verificacao.json` alterado; o controle o restaura, mas a cópia bastava).

**Quórum de testes do preflight.** `node --test research/testes/catraca-normativa.test.js research/testes/linhagem-rotulo.test.js`:
`t326-antes` 46 testes, 45 `pass`, 1 `fail` (`T-177: o quorum conta so transicao que carrega papel ...`); `t326-ensaio` idêntico,
46 / 45 / 1, mesmo teste. O `fail` é da cópia parcial (o teste lê `research/tarefas`, que a cópia não tem), não do patch, e nenhum
nome de `TESTES_QUORUM` nem o filtro de `package.json` foi tocado (`package.json` e `catraca-normativa*` não estão na entrega).
Não rodei `npm test` nem o preflight completo na árvore real, por ordem.

## 4. A fixture negativa do braço (1): qual é

**Capturada, não reconstruída.** `PRIMOS_LEAN_REGISTRO=<registro com controle_com_sorry> node lean/scripts/lean.js verificar` em
`t326-lean` (é o que `controle()` faz antes de restaurar o arquivo): `FALHA controle_com_sorry axiomas=[sorryAx]  fonte contem
sorry; axioma fora da lista permitida: sorryAx`, `rc=1` (`tabelas/lean-captura-controle.txt`, JSON em
`tabelas/verificacao-controle-sorry.json`). O teste embute a entrada capturada como literal, e o teste `(1a')` confere que o digesto
dela é o `sha256` do texto de `CONTROLE_FONTE`.

## 5. A regeneração de `lean/verificacao.json`

`node lean/scripts/lean.js verificar` em `t326-lean`: `verificacao ok (3 teorema(s))`, `real 35m5.656s` (cópia fria: o `lake`
gastou ~7 min antes de subir o primeiro `lean`; a segunda corrida na mesma cópia levou `real 5m11.154s`; ver proposta 2). Digestos
gravados, que coincidem com `sha256sum` dos arquivos da árvore real: `Piloto.lean` `7c441dd4...206`, `Paley/C3.lean`
`f81c6d62...3f` (batem também com a coluna `sha256` do `manifesto.md` do bundle). `tabelas/verificacao-regenerado.json` é essa saída.

**Instalação**: o integrador pode copiar esse JSON ou, melhor, rodar `npm run lean:verificar` na árvore real com o `lean.js` novo
(regenera com `gerado_em` próprio; o `Primos.lean`/`registro.json` não mudam). Sem isso, `lean/verificacao.json` fica no formato
antigo e qualquer dossiê futuro com `verificacao_formal` reprova com `sem sha256_lean ... rode npm run lean:verificar` (testado).

## 6. O limite medido (o que a conferência não prova)

`node codigo/medir-limite-forja.js <validar do patch> tabelas/verificacao-controle-sorry.json` (`tabelas/limite-forja.txt`), sobre
um `.lean` que **contém `sorry` de verdade** (o do controle):

| caso | `validar.js` |
|---|---|
| F1 `verificacao.json` forjado à mão: `ok:true`, `axiomas:["propext"]`, `motivos:[]`, `sha256_lean` recalculado | **aceita (0 issues)**. É o limite |
| F2 igual, sem recalcular o digesto | recusa (`o .lean mudou depois da verificacao`) |
| F3 forjado com `sorryAx` na lista | recusa |
| F4 o `verificacao.json` honesto capturado do controle | recusa (`ok:false` e `sorryAx`) |

Logo a conferência prova que **o artefato gravado é coerente com a fonte em disco**, e só isso. Não prova: (a) que o `.lean` compila
hoje (só `lean:verificar` prova); (b) que o enunciado Lean é o claim (o crítico lê `enunciado_como_o_lean_o_imprime` contra o
`## Enunciado-alvo`, `lean/README.md` §5); (c) que `verificacao.json` foi gerado por `lean:verificar` (F1); (d) nada dos módulos
`Primos.*` importados, e hoje `grep -n "^import" lean/Primos/Piloto.lean lean/Primos/Paley/C3.lean` devolve só `import Mathlib` nos
dois, então é latente (proposta 1). O que fecha (a) e (c): `npm run lean:verificar` regenera e reprova o mesmo `.lean` (F1 vira
`FALHA`); o que a conferência faz é tornar visível, no preflight, a divergência entre o gravado e o disco. Ninguém é obrigado a
rodar o Lean no preflight, e esta entrega não o exige.

Afirmação de ausência que **não** faço: não varri o repositório por outro leitor de `verificacao.json`. Medido só: `git grep -c -E
verificacao_formal -- research/evidencias` devolveu 0 linhas (rc=1, `git grep -E` GNU, sem controle positivo próprio; o teste `(6)`
reencontra o campo nas fixtures, não na árvore real) e o teste `(6)` roda `validateResearch` sobre a árvore e não acha issue dele.

## 7. O que ficou de fora

- Nenhuma instalação: `validar.js`, `lean.js`, schema, teste e `test/run.js` ficam para o `revisor-integrador` (nível 3: três
  linhagens; `tarefas.js` recusa `concluida` abaixo disso e a catraca roda em `concluida`).
- `lean/README.md` §6 e §1 ficam desatualizados após a instalação (dizem que o fluxo não lê `verificacao.json`). Texto proposto para
  §6, a trocar na instalação: *"A barra ... A ligação existe desde T-326 (OP-1074): o dossiê declara `verificacao_formal:
  {teorema, modulo}` e `validar.js` confere `registro.json`, `verificacao.json` (`ok`, sem `sorryAx`, `sha256_lean`) e o `.lean` em
  disco, sem rodar o Lean. Limite: um `verificacao.json` forjado com digesto recalculado passa; `npm run lean:verificar` o refaz."*
  Mais uma entrada de `.log.md` para o README e para o schema (`historico.js registrar`). Não editei.
- `package.json`, `TESTES_QUORUM`, `catraca-normativa.*`, `tarefas.js`, `AGENTS.md`: intactos.
- Nenhum dossiê real tem o campo; a conferência é no-op na árvore real (braço 6: 0 issues novas), e só as fixtures provam que ela decide.
- Não conferi o teste novo na árvore real instalada (ainda não instalado); o equivalente em `t326-ensaio` roda sobre a cópia, e a
  árvore real foi medida pelo `antes-depois-validar.js`.

## 8. Anomalias e erros de ferramenta

- `lake build` frio numa cópia: 35 min (proposta 2); o "~30 s" do contrato vale com cache.
- No bash deste ambiente, `\r\n` escrito em heredoc virou bytes reais no código gerado e quebrou a regex de `lean.js` na primeira
  tentativa (`SyntaxError: Invalid regular expression: missing /`); refeito com a ferramenta Edit, e o `cmp` entre `t326-ensaio` e
  `outbox/codigo` confirma que a entrega é o arquivo corrigido.
- `montar-contexto.js build` recusou duas vezes a montagem (entidade de `C-100` precisava do `id` do front matter,
  `EVD-A-BRAIN-C-100`; seis dependências estáticas de `validar.js` pediam linha em `Exclusões`): corrigido no manifesto de
  montagem antes do congelamento. A primeira tentativa de `du -sh` sobre a raiz travou por seguir a junction do Mathlib e foi parada.
- O hook de números do projeto bloqueou uma linha de `propostas.md` por número sem origem; refeito com as saídas de `time`.

## 9. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: *artefato gravado por um verificador caro + digesto da fonte + conferência barata e sem processo no preflight*,
com o limite declarado de que a conferência prova coerência e não a verificação. Frente candidata: dossiês de
`evidencia_computacional`, que hoje citam script e saída sem que o validador confira que o script em disco é o que gerou a saída
(digesto do script + da saída no dossiê). Custo real de testar: uma tarefa de nível 3 do mesmo tamanho desta (o gargalo é o
quórum, não o código). Risco de falsa analogia: o Lean tem um núcleo que decide `ok`, e um script de benchmark não tem verificador
equivalente; o digesto só diria "esta é a mesma fonte", não "o resultado está certo". Gera hipótese, não prova.
