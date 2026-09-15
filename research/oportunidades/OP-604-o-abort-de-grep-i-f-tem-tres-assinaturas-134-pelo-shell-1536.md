---
id: OP-604
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-150 (parecer de merito, agente-1) — proposta 4 do executor, confirmada
papel_alvo: revisor-critico
criado_em: 2026-09-04
atualizado_em: 2026-09-15
---

# OP-604 — o abort de grep -i -F tem tres assinaturas (134 pelo shell, 1536 por spawnSync com stderr vazio, 0 sob pipe) e OP-598 so registra a primeira

## Oportunidade

`OP-598` documenta o abort de `grep -i -F` como **`exit 134`**. O mesmo abort tem **tres**
assinaturas conforme quem lanca o processo, e a que passa por Node — a rota de todos os scripts do
fluxo — **nao deixa rastro nenhum**: `status: 1536`, `signal: null`, `stderr` **vazio**. Um portao
escrito contra "134" falha exatamente onde mais importa.

## Por que vale

**Medido por caminho proprio** (fixture: arquivo de uma linha, `hello Perron world`; GNU grep 3.0,
Git Bash sobre Windows, Node v26.7.0):

| quem lanca o processo | status | signal | stderr | como se reconhece |
|---|---:|---|---|---|
| `bash` (shell do agente) | 134 | — | `Aborted` | `128 + 6`, convencao POSIX |
| `spawnSync` do Node | **1536** | `null` | **vazio** | `6 << 8`, convencao MSYS/Cygwin |
| sob pipe (`\| head`, `\| wc -l`) | **0** | — | `Aborted` vai para o shell | **nao se reconhece** |

Controles no mesmo instante: `-i -E`, `-F` sozinho e `-i` sozinho devolvem `1` com exit `0`.

**As duas linhas novas sao as perigosas.** A do meio porque `1536` nao parece nada em particular e
o `stderr` vazio remove o unico sinal humano: como o proprio `grep` usa `exit 1` para *"nao
casou"*, qualquer codigo em Node que traduza *"status diferente de 0"* em *"nenhuma ocorrencia"*
engole o abort inteiro. A terceira porque, sob `| wc -l`, o agente **nao** recebe saida vazia —
recebe o algarismo `0` com exit `0`, que tem a forma exata de uma contagem legitima. Foi essa que
causou o dano medido em `T-120` (`grep -icF`, `OP-599`).

**O que se perde ao nao registrar.** `OP-598` propoe como portao *"falha se o status nao for 0"*.
Isso pega a segunda forma **por acidente** e nao a classifica; e nao diz nada sobre a terceira. Um
conserto escrito contra o texto de `OP-598` como esta hoje nasce cego para a rota Node.

**O conserto e classificar, nao comparar:** conhecer as duas codificacoes de sinal (`128+N` e
`N<<8`) e nunca rodar a busca sob pipe. Ha implementacao de referencia em
`research/tarefas/T-150/outbox/codigo/busca-literal.js` (`sinalDe`, `conferirProcesso`), e essas
duas funcoes **sobreviveram** ao ataque de `RC-T-150`: `sinalDe` classifica corretamente 134, 1536
e 130 e devolve `null` para 0, 1, 2 e 255.

## Custo estimado

**Baixo, e e de texto mais um portao.** Estender `OP-598` (ou a norma derivada, `T-153`) com as
tres assinaturas custa a tabela acima. O portao de preflight que `OP-598` ja propunha custa
milissegundos e passa a ser escrito contra "o status classifica como sinal" em vez de contra
"134". O que a torna cara, se ficar cara: varrer o codigo existente atras de comparacoes
`status !== 0` que signifiquem "sem ocorrencia".

## Critério de morte

A tarefa derivada **falha** se:

1. `spawnSync("grep", ["-c","-i","-F", ...])` de Node devolver `status` **134** ou `signal`
   **`SIGABRT`** nesta maquina — isto e, se a codificacao `N<<8` nao reproduzir, a distincao entre
   as duas primeiras assinaturas nao existe e nao ha o que registrar; ou
2. o `stderr` da forma por `spawnSync` **nao** vier vazio — havendo rastro, a afirmacao central
   ("nao deixa rastro") cai e o registro perde a razao de ser; ou
3. um portao escrito contra "status classificado como sinal" nao pegar as tres formas quando
   exercitado contra as tres — o conserto nao alcanca o que promete.

## Busca de duplicata

Buscado com `rg` em `research/oportunidades/` por `1536|134|SIGABRT|Aborted|assinatura`: o unico
vizinho e `OP-598`, que e a origem e que documenta **so** a primeira assinatura — esta oportunidade
e a extensao dela, nao a repeticao. `OP-599` registra a instancia do dano em `T-120`, nao as
assinaturas. **Nao ha duplicata.**

## Decisão

### Verificação parcial — 2026-09-15

Acrescentada à OP-598 a distinção das assinaturas e seu limite. O teste
`OP-604: classificador recusa abort mesmo sem stderr; status mascarado nao prova sinal`
em `research/testes/busca-literal.test.js` verifica a recusa de 134, 1536 e SIGABRT
com stderr vazio, e distingue status 2 de um negativo legítimo.
`node --test research/testes/busca-literal.test.js`: 20 aprovados, quatro skips
por grep ausente do PATH, zero falhas.

**Permanece aberta.** O terceiro critério não pode ser satisfeito classificando
apenas o status agregado 0 do pipeline: a informação do produtor já se perdeu.
O teste registra esse limite, em vez de chamar a terceira forma de detectada.
Falta comprovar a prevenção na rota de shell relevante ou revisar explicitamente
esse requisito; os fixtures não reproduzem as condições históricas do binário.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

### Conclusão operacional posterior — 2026-09-15

O terceiro caminho passa a ser prevenido **antes** da execução: `auditarGrep`
recusa pipe fora de aspas em linha textual, inclusive sem espaços e `||`, com
`seguro: false`, sem receita de correção que conserve o pipeline. A CLI sai com 2.
Pipe literal em argumento direto ou dentro de aspas não é confundido com shell.
Isso complementa, não substitui, a classificação de 134/1536/SIGABRT na chamada
direta. Não se afirma recuperar status já perdido, nem fiscalizar comandos que
não passaram pelo auditor. O parser continua sendo de linhas simples, não um
interpretador completo de shell.

`node --test --test-name-pattern OP-604 research/testes/busca-literal.test.js`:
dois testes aprovados, nenhum skip, incluindo a CLI recusando o pipeline de
`grep -iF Perron f|wc -l`. A suíte de busca completa após a guarda teve 21
aprovações, quatro skips por grep fora do PATH e zero falhas.

Também foi executada a suíte com `C:/Program Files/Git/usr/bin` acrescentado
apenas ao ambiente do processo filho, usando `spawnSync` de Node: GNU grep 3.0
não abortou nos dois casos externos (`status: 0`, sinal null), que foram
explicitamente marcados como skips por premissa não reproduzida. Esse resultado
não apaga a medição histórica e não é usado para alegar que o bug do binário foi
consertado. O encerramento se apoia na classificação e prevenção verificadas,
mais a extensão documental da OP-598; não encerra a auditoria histórica OP-605.
