---
tipo_documento: operacao.resultado_tarefa
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-308
executor: cientista-t308
criado_em: 2026-11-27
---

# T-308 — resultado: `oportunidades.js aceitar` (Z-109 parte a)

Estado de execução: **passou** (critério pré-registrado satisfeito; não é decisão de norma nem instalação — quem instala é o `revisor-integrador`). Rigor: R2 (diff aplicado em cópia, suite completa, sete mutantes mortos). Nada foi editado no repositório vivo fora de `research/tarefas/T-308/`.

## 0. Escopo e desvios declarados

- **Etapa 0** [relato: `bundle/prova-contexto.md` linhas 72 e 115, saída do `build`]. `criada → contexto_pendente → montando_contexto → contexto_pronto → executando` com ator `cientista-t308`. O bundle tem `totalBytes` 778825 (saída de `montar-contexto.js build`, reconferido em `bundle/prova-contexto.md` linhas 72 e 115), `bundleId` `bundle:d76c10b6-9f87-431c-8ad9-9f1b461bee7a`. Para caber no teto de 1000000 bytes tirei do plano automático `research/ferramentas/busca-literal.js`, `research/migracao/MAPEAMENTO-LEGADO.md`, `research/migracao/propriedade.md` e as três fontes `fontes-legadas/brain/*`; as 23 dependências estáticas de código estão em `Exclusões`, uma a uma, como em T-307. Acrescentei ao plano: `oportunidades.js`, `operacao.test.js`, `test/run.js`, Z-109 e seu `.log.md`, OP-1018 e seu `.log.md`, DEC-004, DEC-006, DEC-007. As entidades usam o `id` do cabeçalho de cada arquivo (exigência do `build`).
- **Leituras depois do congelamento:** nenhuma no repositório vivo para formular conclusão. A cópia de teste (abaixo) contém o repositório inteiro rastreado no `HEAD`, e a **medição do critério de morte** (§1) leu `research/ferramentas/` do repositório vivo — a tarefa a exige e o script está na outbox. Declaro as duas para o crítico julgar.
- **Cópia de teste:** `git archive HEAD research lib test package.json brain.js server.js fontes-legadas public AGENTS.md` extraído em `C:\Users\guilh\AppData\Local\Temp\claude\0a824a9529cd4241\872ed86d-6b7d-4e5c-88e1-210d20e5c593\scratchpad\t308`, `HEAD 0dbea53c`, com `node_modules` por junção. **Não é o repositório inteiro**: faltam `artigos/`, `fontes-t*/` e afins. `git worktree add` falhou (`Could not reset index file to revision 'HEAD'`) e foi limpo por `git worktree prune`; `git worktree list` depois mostra só os dois worktrees que já existiam.
- `sha256` conferido na cópia antes de aplicar: `oportunidades.js` `68cc2004…0291eca`, `operacao.test.js` `db06c621…0558`, `test/run.js` `8eb7d207…d276ab` — iguais às linhas do manifesto de montagem (`sha256sum`).

## 1. Critério de morte: não havia comando que escreve `estado: aceita`

Comando: `node research/tarefas/T-308/outbox/codigo/medir-escritores-aceita.js .` (motor: Node `v26.7.0`, `RegExp` sobre texto UTF-8; **sem grep**, portanto sem o abort de `-i -F`).

| grandeza | valor |
|---|---|
| denominador | 52 arquivos `.js` em `research/ferramentas/` (recursivo), 0 ilegíveis |
| controle positivo `"estado: encerrada"` | 2 linhas (uma é o comentário `oportunidades.js:376`, a outra a escrita) |
| controle positivo `"estado: sem_desfecho"` | 1 linha |
| controle positivo `"estado: em_tarefa"` | 1 linha (`planejar.js:418`) |
| escritores de `estado: aceita` | **0** |

O script devolve exit `2` se qualquer controle desaparecer; saiu `0`. Conferência cruzada, esta por `grep -rn -E '"estado: "|`estado: \$\{|\^estado:' research/ferramentas lib` (GNU grep 3.0, sem `-i`/`-F`): os escritores de `estado:` restantes são `planejar.js:418` (`em_tarefa`), `revisao-critica.js:257` e `zeladoria.js:357` (ambos com `${estadoNovo}`/`${novo}` dinâmico — **por leitura**, são o parecer `RC-` e a fila de zeladoria, não OP) e as duas de `oportunidades.js`. O critério não dispara: a tarefa segue e a entrega **não** vira nota. Limite do instrumento: ele vê escrita por string literal; escrita por valor dinâmico (`estado: ${x}`) não é atribuível a `aceita` por regex, e foi coberta pela leitura acima, que é leitura.

## 2. O que a entrega contém (diffs; nada instalado)

Todos em `research/tarefas/T-308/outbox/tabelas/`, `sha256` do conteúdo (LF) em `tabelas/diffs-sha256.txt`.

| arquivo | alvo | o que faz |
|---|---|---|
| `oportunidades.js.diff.txt` | `research/ferramentas/oportunidades.js` | `aceitarOportunidade`, subcomando `aceitar`, uso e `module.exports` atualizados (64 linhas adicionadas e 2 removidas — as de uso e export reescritas —, por `grep -c "^+[^+]"` e `grep -c "^-[^-]"` sobre o diff) |
| `operacao.test.js.diff.txt` | `research/testes/operacao.test.js` | teste novo `T-308: aceitar so sai de aberta…` acrescentado ao fim, depois do teste T-307 |
| `protocolo-oportunidades.md.diff.txt` | `research/governanca/protocolos/oportunidades.md` §5 | bullet novo: `aberta → aceita` se faz por `oportunidades.js aceitar`, com as recusas |
| `planejador.md.diff.txt` | `research/governanca/papeis/planejador.md` | subseção "Aceitar sem criar a tarefa agora", antes da §6 |

O trecho do teste, inteiro, está também em `tabelas/teste-aceitar.snippet.txt` (para leitura sem abrir o diff).

**Comportamento de `aceitarOportunidade(id, { motivo, papel, mesmoComParecer })`**, no molde de `marcarSemDesfecho`/`encerrarOportunidade`, com a ordem de checagem: formato `OP-NNN`; `--motivo` com ≥ 20 caracteres; `--papel` igual a `planejador` (rótulo declarado, comparado como texto, `!==`, como `encerrar` com `revisor-integrador`); OP existe; estado `aberta` (as outras cinco recusam com `aresta <estado> -> aceita nao existe em …oportunidades.md secao 5`); portão de parecer bloqueante aberto contra a tarefa da `origem` (a mesma `pareceresBloqueantesDaOrigem`, com o mesmo contorno `--mesmo-com-parecer true`, que deixa o id do parecer na linha do histórico). Só então escreve, no mesmo ato, `estado: aceita`, `atualizado_em` e a linha do `.log.md` (`papel` `planejador`, `origem` `oportunidades.js aceitar`, `tipo_mudanca` `reclassificacao`, `motivo` o `--motivo`).

Decisões de desenho que o crítico pode contestar (sem norma que as imponha, escolhi o espelho de `encerrar`):

1. **Portão de parecer** incluído porque a tarefa o pede ("recusa com parecer bloqueante aberto se encerrar recusa"); o contorno `--mesmo-com-parecer` é a mesma flag de `encerrar`.
2. **Não escrevo a marca "Aceita pelo planejador" no corpo** (`## Decisão`), que `planejar.marcarEmTarefa` escreve. O pedido fala em estado, `atualizado_em` e linha do `.log.md`; a decisão fica no histórico. Se o integrador quiser a marca no corpo, é extensão pequena, mas muda o que `evidencias/oportunidade-em-tarefa-sem-desfecho.js` e `planejar.test.js` leem (citado no comentário de `planejar.js`, lido, não executado).
3. `aceita → aceita` recusa com a mesma mensagem de aresta (`aceita -> aceita nao existe…`), em vez de "já está aceita".

## 3. Verificação — comandos e contagens

**Teste novo, isolado:** `node --test --test-name-pattern="T-308|T-307" research/testes/operacao.test.js < /dev/null` na cópia → `tests 2, pass 2, fail 0`.

**Cobertura do teste** (as exigências da tarefa, uma a uma): aberta aceita com `planejador`; recusa de `aceita`, `em_tarefa`, `sem_desfecho`, `recusada`, `encerrada` (cinco, em laço); recusa sem motivo (`undefined`, `null`, `""`, `"curto"`, `"true"`); recusa sem papel e com outro papel (`undefined`, `null`, `""`, `revisor-integrador`, `agente-cientifico`, `Planejador`); e, além do pedido, id fora de formato, OP inexistente e parecer bloqueante com e sem `--mesmo-com-parecer`. Cada recusa confere que o estado **e** `atualizado_em` **e** o `.log.md` ficaram intactos.

**Mutantes** (`node research/tarefas/T-308/outbox/codigo/mutar-aceitar.js`, com `T308_SCRATCH` apontando o diretório do scratchpad): sete alterações de `aceitarOportunidade`, uma por vez, e o teste T-308 reprova nas sete (`fail=1` cada):

| mutante | resultado |
|---|---|
| sem checagem de papel | morto |
| sem checagem de `aberta` | morto |
| sem checagem de motivo | morto |
| sem portão de parecer | morto |
| grava `em_tarefa` em vez de `aceita` | morto |
| `atualizado_em` não avança | morto |
| sem linha de histórico | morto |

**Suite completa, antes e depois, na cópia** (`node test/run.js < /dev/null`, cwd = cópia, Node `v26.7.0`; saídas em `tabelas/npmtest-base.txt` e `tabelas/npmtest-novo.txt`):

| | tests | pass | fail | skipped | exit |
|---|---:|---:|---:|---:|---:|
| base (sem o diff) | 558 | 546 | 1 | 11 | 1 |
| com o diff aplicado | 559 | 547 | 1 | 11 | 1 |

A diferença é exatamente o teste novo (+1 teste, +1 pass); **nenhum teste existente quebrou**. O único `fail` nas duas corridas é `T-242: a arvore real do repositorio passa nas tres guardas`, com `raizes:0` e `artigos.varridos:0` na mensagem — por leitura, a cópia não traz `artigos/` nem `fontes-t*/`. **Conferido no repositório vivo:** `node --test --test-name-pattern="T-242" research/testes/guardas-superficie.test.js < /dev/null` → `tests 25, pass 25, fail 0`. É artefato da cópia, não do diff, mas o integrador deve rodar a suite completa na árvore real (o `exit=1` das duas corridas é só esse teste). Estado da máquina durante a medição: não coletado (`%CPU`/memória livre); os tempos não são evidência.

**Aplicação do diff:** `git apply --check` e `git apply` dos quatro diffs sobre os quatro originais da cópia → os quatro arquivos resultantes são byte a byte iguais às versões testadas (`cmp`). **Atenção ao integrador:** nesta máquina `core.autocrlf=true`, e `git apply` **grava CRLF** (763 bytes `\r` em `oportunidades.js`, medidos por `tr -cd '\r' | wc -c`); com `git -c core.autocrlf=false apply` o resultado é LF, byte a byte igual. O repositório é LF (`git ls-files --eol`: `i/lf w/lf attr/text=auto eol=lf`) e os digests do projeto são de LF (AGENTS §2.4, agente-cientifico §6): aplique com `-c core.autocrlf=false`.

**CLI, fumaça na cópia** (o único arquivo escrito foi uma OP da cópia): `aceitar --id OP-1018 --papel revisor-integrador` → recusa nomeando `--papel planejador` e `'revisor-integrador'`, exit 1; OP-1018 (`encerrada`) com `planejador` → `aresta encerrada -> aceita nao existe … secao 5`, exit 1; sem `--motivo` → recusa, exit 1; sem argumentos → o uso lista `aceitar`, exit 0. OP-1002 (`aberta`) com `planejador` → `aberta -> aceita`, `estado: aceita`, `atualizado_em: 2026-11-27`, e a linha nova `| 3 | 2026-11-27 | planejador | oportunidades.js aceitar | reclassificacao | …`; repetir o comando → recusa `aceita -> aceita`, exit 1.

## 4. Parte (b) da Z-109: fora de escopo, registrada

`tarefas.js create --oportunidade OP-NNN` (gravar o vínculo OP→tarefa no evento `tarefa-criada`) **não foi tocada**. A tarefa a exclui porque `DEC-006` §6d/§6e a marca como decisão aberta do dono: qualquer gancho depende do vínculo OP→tarefa, que alcança 20 de 29 pares, e fazer `tarefas.js` escrever em `research/oportunidades/` seria acoplamento novo (frase de `oportunidades.md` §5, que cita `DEC-006` §6d/§6e — lida, não reconferida em `DEC-006` por comando). Sem (b), a Z-109 **não fecha inteira**: "tarefa feita a mão nunca move a OP" continua valendo. O integrador, ao instalar (a), não deve marcar a Z-109 como resolvida por inteiro.

## 5. Anomalias e limites

- A cópia incompleta fez o `T-242` falhar nas duas corridas (§3). Resolvido por conferência na árvore real.
- `grep -c $'\r'` deu contagens contraditórias neste shell (700 e 0 para o mesmo arquivo, em chamadas diferentes); troquei por `tr -cd '\r' < arquivo | wc -c`, que deu 0 de forma estável nos arquivos LF. Consistente com a nota de memória do projeto sobre escapes no Bash; não afeta nenhum resultado acima.
- O diff do protocolo acrescenta um bullet **sem** alterar `atualizado_em` de `oportunidades.md` (já `2026-11-27`) nem o de `planejador.md` (`2026-09-01`); a entrada de `.log.md` de cada arquivo e a atualização da data são do integrador, no rito de `historico-de-arquivo.md`.
- Não testei `npm run research:validate`/`preflight` com o diff: ficam para o integrador, na árvore real. Fica sem medir se `validar.js` aceita `origem: oportunidades.js aceitar` nas linhas de histórico — o teste de fixture e a fumaça gravaram a linha, mas não passaram pelo validador.
- `aberta → recusada` continua sem comando próprio **não medido por mim**; não afirmo.

## 6. Transferência (agente-cientifico §8)

A estrutura abstrata deste resultado se aplica a outra frente? **Sim, limitada.** Estrutura: "transição de estado que a norma escreve e nenhum comando executa, resolvida por subcomando com rastro no mesmo ato, papel declarado e recusa por aresta". Frente candidata: `aberta → recusada` (secao 5 do protocolo; **não medida** quanto a haver comando). Custo de testar: uma execução do `medir-escritores-aceita.js` com `recusada` no lugar de `aceita` e controles positivos. Risco de falsa analogia: `recusada` exige motivo escrito e não tem as questões de parecer que `aceita` herdou de `encerrar`; e `DEC-006` deixa `aceita → recusada` sem decisão.

## 7. Arquivos da outbox

`resultado.md`; `codigo/medir-escritores-aceita.js`, `codigo/mutar-aceitar.js`; `tabelas/teste-aceitar.snippet.txt`; `tabelas/oportunidades.js.diff.txt`, `tabelas/operacao.test.js.diff.txt`, `tabelas/protocolo-oportunidades.md.diff.txt`, `tabelas/planejador.md.diff.txt`, `tabelas/diffs-sha256.txt`, `tabelas/npmtest-base.txt`, `tabelas/npmtest-novo.txt`.
