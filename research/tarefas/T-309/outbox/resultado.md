---
tipo_documento: operacao.resultado_tarefa
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-309
executor: cientista-t309
criado_em: 2026-11-28
---

# T-309 — resultado: `tarefas.js create --oportunidade` (Z-109 parte b)

Estado de execução: **passou** (critério pré-registrado satisfeito; não é decisão de norma nem instalação — quem instala é o `revisor-integrador`). Rigor: R2 (diffs aplicados em cópia, suíte completa antes e depois, 17 mutantes mortos, CLI de ponta a ponta). Nada foi editado no repositório vivo fora de `research/tarefas/T-309/`.

## 0. Escopo e desvios declarados

- **Etapa 0.** `criada → contexto_pendente → montando_contexto → contexto_pronto → executando`, ator `cientista-t309`. `bundle/` congelado por `node research/ferramentas/montar-contexto.js build`: `totalBytes` **988833** (saída do `build`), `bundleId` `bundle:5ddc9576-4647-4d2e-b84b-f48324cf314b`. Para caber no teto de 1000000 tirei do plano automático as três fontes `fontes-legadas/brain/*`, `busca-literal.js`, `MAPEAMENTO-LEGADO.md` e `propriedade.md`; as 20 dependências estáticas de código estão em `Exclusões`, uma a uma (o `build` exige isso). Acrescentei: `tarefas.js`, `oportunidades.js`, `planejar.js`, `historico.js`, `catraca-normativa.js`, `operacao.test.js`, `planejar.test.js`, `test/run.js`, Z-109 e seu `.log.md`, DEC-004/006/007 (e o `.log.md` da 006), e `T-308/outbox/resultado.md` + `mutar-aceitar.js` (tarefa concluída, outbox imutável).
- **Leituras depois do congelamento:** nenhuma no repositório vivo para formular conclusão. Cópia de teste: `git archive HEAD research lib test package.json brain.js server.js fontes-legadas public AGENTS.md`, `HEAD 51089ac6` na hora da extração (`git rev-parse HEAD`), extraída em `…\scratchpad\t309`. **Não é o repositório inteiro**: falta `artigos/`. Uma primeira tentativa de segunda cópia (`cp -r`) ficou incompleta e foi descartada; as versões editadas vivem em `…\scratchpad\edit` e os diffs saem de `git diff --no-index orig/ edit/` (`gerar-diffs.sh`, no scratchpad; não está na outbox — a outbox traz os diffs e os digests). O `HEAD` vivo andou para `a4ddc625` durante o trabalho; `git -c core.autocrlf=false apply --check` dos seis diffs **na árvore viva** devolveu "ok" nos seis (verificação sem escrita).
- **`tarefas.js` não é nível 3.** Lendo `research/ferramentas/catraca-normativa.js` (via `grep -a -n "tarefas.js"`; o arquivo é binário para o `grep` sem `-a`): `ARQUIVOS_N3` (linhas 64-71) lista seis arquivos e não inclui `tarefas.js`; o comentário da linha 113 diz o mesmo e a linha 118 mostra que `tarefas.js` **carrega âncoras** (`ARQUIVOS_ANCORADOS`, superconjunto). O diff não toca as linhas-âncora (`const { ARQUIVOS_ANCORADOS, NIVEIS, ...} = require("./catraca-normativa.js")` e a chamada de `exigirQuorumNivel3`), e `catraca-normativa.test.js` passa na suíte da cópia. `DEC-006.md` e `protocolos/oportunidades.md` são norma de governança (nível 2, quórum de três rótulos distintos, "rito já cobrado por tarefas.js" — **leitura** das linhas 53-58): o rito normal de três atores cobre.

## 1. Critério de morte: não dispara

`create` da BASE não aceita `--oportunidade` com efeito. Comando: `node research/tarefas/T-309/outbox/codigo/medir-criterio-de-morte.js <cópia> <tarefas.js de HEAD>` (põe o `tarefas.js` de HEAD na cópia, roda o CLI `create --oportunidade OP-951 --ator x` contra uma raiz temporária com uma OP `aberta`, restaura). Saída (`tabelas/criterio-de-morte.txt`): `{"exit":0,"estado_da_OP_depois":"aberta","evento_tem_campo_oportunidade":false,"tarefa_criada":true,"restaurado":true}` — a flag é ignorada em silêncio: tarefa criada, OP intocada, evento sem vínculo. A entrega **não** vira nota.
Segunda condição ("falha se o diff quebrar teste existente"): também não dispara — ver §4 (única falha da cópia é a mesma da base).

## 2. O que a entrega contém (diffs; nada instalado)

Todos em `outbox/tabelas/`, `sha256` do conteúdo (LF) em `tabelas/diffs-sha256.txt`. Os seis se aplicam juntos, nesta ordem, na raiz do repositório: `git -c core.autocrlf=false apply <diff>`.

| arquivo | alvo | o que faz |
|---|---|---|
| `marcar-em-tarefa.js.diff.txt` | **arquivo novo** `research/ferramentas/marcar-em-tarefa.js` | `marcarEmTarefa(arquivo, tarefaId, {ator, origem, data})`: o corpo de `planejar.marcarEmTarefa`, movido sem mudar o texto (62 linhas, comentários Z-033/Z-038/Z-060 vão junto) |
| `tarefas.js.diff.txt` | `research/ferramentas/tarefas.js` | `createTask` lê `--oportunidade` e `--ator`; `conferirOportunidadeParaTarefa`, `tarefasVinculadasA`; grava `oportunidade` no payload de `tarefa.criada`; chama a função compartilhada; desfaz se falhar; texto de uso (73 linhas +, 6 −) |
| `planejar.js.diff.txt` | `research/ferramentas/planejar.js` | `marcarEmTarefa` passa a delegar à função compartilhada (4 +, 35 −) |
| `operacao.test.js.diff.txt` | `research/testes/operacao.test.js` | teste novo `T-309: create --oportunidade …` ao fim (117 +) |
| `protocolo-oportunidades.md.diff.txt` | `research/governanca/protocolos/oportunidades.md` §5 | bullet novo, depois do de `aceitar` (14 +) |
| `DEC-006.md.diff.txt` | `research/governanca/DEC-006-…md` | nota datada de 2026-11-27 no fim da §6, registrando a decisão do dono, com o limite do que ela autoriza (10 +) |

Base dos diffs (`sha256` dos arquivos de `HEAD 51089ac6`, conferidos pelo `sha256sum` da cópia; os três de código batem com o `sha256` do manifesto de montagem onde ele os lista): `tarefas.js` `b684a227…bfee2`, `planejar.js` `1a02b5eb…e367`, `operacao.test.js` `03d018c2…f945f4`, protocolo `fdf8ac4a…e5ea1d` (igual ao do manifesto), DEC-006 `fadd3a15…4bfd` (igual ao do manifesto).

**Comportamento** (`tarefas.js create … --oportunidade OP-NNN --ator <quem>`), em ordem:
1. **Confere tudo, antes de existir pasta de tarefa e antes de a OP ser tocada** (dentro da lease de alocação): formato `OP-NNN` (`OPORTUNIDADE_INVALIDA`); `--ator` presente e ≠ `true` (`OPORTUNIDADE_SEM_ATOR`); OP existe em `research/oportunidades/` (`OPORTUNIDADE_INEXISTENTE`); estado de origem ∈ {`aberta`, `aceita`} (`OPORTUNIDADE_FORA_DA_FILA`, nomeando `<estado> -> em_tarefa` e `oportunidades.md secao 5`; `em_tarefa`, `encerrada`, `recusada`, `sem_desfecho`); nenhuma tarefa **em curso** já vinculada (`OPORTUNIDADE_JA_TEM_TAREFA`).
2. Cria a tarefa, com `oportunidade: OP-NNN` no payload do evento `tarefa.criada`.
3. Marca a OP (`estado: em_tarefa`, `atualizado_em`, a marca "**Aceita pelo planejador em <data> por `<ator>`.** Encaminhada para `T-NNN`." logo abaixo de `## Decisão`, linha do `.log.md`).
4. Se o passo 3 lançar erro, o `catch` de `createTask` devolve o arquivo da OP ao que era (cópia dos bytes lidos antes) e apaga a pasta da tarefa, e o erro original sobe.

Sem `--oportunidade`, nada disso roda; `--ator` sem a flag é ignorado.

CLI de ponta a ponta (`tabelas/e2e-cli.txt`, raiz temporária, OP `aceita`): `create … --oportunidade OP-951 --ator cli-teste` devolve `oportunidade: {estado_anterior: aceita, estado: em_tarefa}`; a OP fica `em_tarefa` com a marca `Encaminhada para T-001`; o evento tem `oportunidade: OP-951`; a linha do log é `planejador | tarefas.js create | reclassificacao | triada por cli-teste; aceita pelo planejador e encaminhada para T-001; …`; a segunda tentativa recusa com `OPORTUNIDADE_FORA_DA_FILA … em_tarefa -> em_tarefa nao existe …`.

## 3. Escolhas de desenho — para o crítico contestar

1. **Ordem dos atos: tarefa primeiro, OP depois, desfazer na falha.** Alternativa descartada: OP primeiro. Razão: OP primeiro deixa `Encaminhada para T-NNN` apontando para tarefa que pode nunca existir, o rótulo sem referente que `validar.js` caça (comentário em `validar.js` sobre `em_tarefa` sem tarefa, medido por T-167; **lido**, não rodado por mim). Tarefa primeiro tem como pior caso uma tarefa sem marca na OP, e o desfazer fecha isso. O desfazer reutiliza o `catch` que já apagava a pasta da tarefa em falha de `createTask`, e o `try` está dentro da lease de alocação, então nenhum outro `create` enxerga o meio. **Limites declarados:** (a) a linha do `.log.md` pode faltar sem desfazer nada (a função só avisa em stderr, como `oportunidades.js` faz em `aceitar`/`encerrar`); antes, `planejar.js` engolia isso sem aviso; (b) o desfazer da OP é melhor-esforço (`try/catch` vazio): se a própria restauração falhar, o erro original sobe e a OP pode ficar `em_tarefa` sem tarefa; (c) um corte de processo (kill, queda de energia) entre o passo 2 e o 3 deixa tarefa sem marca — é o caso que a guarda de "tarefa em curso" torna visível: o `create` seguinte recusa com `OPORTUNIDADE_JA_TEM_TAREFA … a marcacao dela ficou incompleta: repare a OP`. **Não há comando de reparo**; é edição à mão, e isso é uma lacuna.
2. **Função compartilhada num módulo NOVO, não em `oportunidades.js` nem em `planejar.js`.** A tarefa sugeria os dois. Medi o contrário: com a função em `oportunidades.js` e um `require` dela dentro de `tarefas.js`, o teste `OP-143, OP-196 e OP-213: bundle entrega papel…` (que monta bundle para o papel `diretor`) falhou com `CONTEXT_UNRESOLVED: research/oportunidades/${name}.md — Wikilink sem arquivo` (saída da primeira suíte da cópia; 560/547/**2**/11). Causa: `montar-contexto.js` calcula o fecho estático de `require` e `oportunidades.js:238` carrega um gabarito `[[research/oportunidades/${name}]]` que o resolvedor lê como wikilink. Mover para `planejar.js` criaria ciclo `tarefas ↔ planejar`. O módulo novo (`marcar-em-tarefa.js`, 62 linhas, depende só de `metadata` e `historico`) não puxa esse gabarito e deixa o fecho dos bundles menor. Custo: um arquivo a mais em `research/ferramentas/` (precisa de cabeçalho — está nele — e do `.log.md` companheiro, que é do integrador). Armadilha confirmada: meu primeiro comentário citava `require("./oportunidades.js")` literalmente, e o extrator de dependências leu o **comentário** como dependência (o teste continuou vermelho até eu reescrever a frase); quem editar esse arquivo deve evitar a forma literal em comentário.
3. **`planejar.js` delega à função compartilhada** (diff próprio). Isso é "uma única função, não duplicar o texto" da tarefa. `planejar.criar` continua chamando `marcarEmTarefa(op, id, ator)` com o mesmo caminho por `op.caminho`; só o corpo saiu. O teste novo (bloco 6) trava as duas rotas ao mesmo texto e um mutante o mata. Se o integrador instalar `tarefas.js` **sem** `planejar.js`, o texto fica duplicado e o bloco 6 reprova — os seis diffs vão juntos.
4. **Origem diferente, texto igual.** A linha de histórico é a de `planejar.js` palavra por palavra ("triada por …; aceita pelo planejador e encaminhada para …"), como a tarefa pediu; só a coluna `origem` muda (`tarefas.js create`). O leitor de terceiros (prefixo "**Aceita pelo planejador em", rastro "Encaminhada para `T-NNN`") lê o corpo, e este fica idêntico (teste, bloco 6, compara os bytes do arquivo).
5. **`--ator` obrigatório com `--oportunidade`; `--papel` não existe.** `create` não tinha `--ator`; a marca do corpo e o motivo do histórico precisam de um nome ("por `<ator>`"). Recusa sem ator em vez de inventar um padrão. **Contestável:** o `.log.md` grava `papel: planejador` fixo (herdado de `planejar.js`) mesmo quando quem cria é o diretor ou o dono, e a marca diz "Aceita pelo **planejador**". `aceitar` (T-308) exige `--papel planejador` declarado; `create --oportunidade` não, porque a lista de recusas da tarefa não o pede e `DEC-004` torna `aceita` ato do planejador, não de quem cria tarefa. A mensagem do corpo continua a de `planejar.js` por exigência da tarefa; se o crítico entender que o rótulo é falso para `create` manual, o ajuste é uma segunda marca ou `--papel`, e é decisão de norma, não minha.
6. **"OP com tarefa em curso" = tarefa cujo PRIMEIRO evento (`tarefa.criada`) carrega `oportunidade: <esta OP>` e cujo estado reduzido não é terminal** (`!TERMINAL.has`, ou seja, `bloqueada` e `devolvida` contam como em curso; `concluida`/`falhou`/`cancelada` não). Escolhas: (i) só o evento de criação conta — o campo `oportunidade` de `transition … bloqueada|falhou` diz que a OP é *causa* do bloqueio, outra relação; (ii) estado lido por `readTask` (cadeia de eventos), não pela projeção; (iii) tarefa terminal não trava uma nova (teste bloco 3), porque `DEC-006` §5 já tem a saída `sem_desfecho` separada e este ato não decide `falhou`/`cancelada` (§6b). **Premissa medida:** hoje **nenhuma** tarefa carrega o campo — `node research/tarefas/T-309/outbox/codigo/medir-vinculo.js <cópia>` → `{"tarefas_varridas":309,"sem_primeiro_evento":0,"com_campo_oportunidade_no_primeiro_evento":0,"vinculadas_a_OP_1":0,"varredura_ms":78}` (`tabelas/medir-vinculo.txt`; denominador 309 pastas `T-NNN`, 0 ilegíveis). Logo a guarda **não enxerga** tarefas criadas por `planejar.js` antes desta entrega; para essas vale a guarda de estado (a OP já está `em_tarefa`). O caso que a guarda de tarefa em curso realmente cobre é o do item 1(c). Custo: ~78–131 ms por `create --oportunidade` (uma leitura de arquivo por tarefa; duas medidas, máquina com a suíte rodando em paralelo — não é denominador de custo, `agente-cientifico.md` §5).
7. **Sem portão de parecer bloqueante.** `aceitar` e `encerrar` têm o portão e o contorno `--mesmo-com-parecer`. Não pus em `create`: a tarefa não o pede, e criar a tarefa que **resolve** o defeito sob parecer é o uso normal. Contestável.
8. **Raiz das OPs = irmã da raiz de tarefas** (`raizDeOportunidades(root)`, que `tarefas.js` já usava para o bloqueio). Em produção é `research/oportunidades/`; nos testes, `<tmp>/oportunidades`. É também o que impede `planejar.criar` de usar este caminho (item 4 abaixo).
9. **`create` aceita `--oportunidade` com valor aparado** (`" OP-951 "` → `OP-951`), mas recusa `true`, `""`, `op-951`, `OP-12`, `OP-951x`. O formato é `^OP-\d{3,}$`, o mesmo de `marcarSemDesfecho`.

## 4. Verificação — comandos e contagens

Motor: Node `v26.7.0`, `node test/run.js < /dev/null`, cwd = cópia; saídas em `tabelas/npmtest-base.txt` e `tabelas/npmtest-novo.txt`. Contagens por `grep -E "^ℹ (tests|pass|fail|skipped)"` sobre cada arquivo.

| | tests | pass | fail | skipped | duration_ms |
|---|---:|---:|---:|---:|---:|
| base (cópia sem diff) | 559 | 547 | 1 | 11 | 100727.8543 |
| com os seis diffs | 560 | 548 | 1 | 11 | 80568.1856 |

A única falha nas duas é `T-242: a arvore real do repositorio passa nas tres guardas`, e é a **da cópia incompleta**: a asserção que reprova imprime `"artigos":{"varridos":0,"ignorados":0,…}` (`npmtest-base.txt` linha 588) e `ls <cópia>/artigos` devolve "No such file". A cópia não tem `artigos/`; na árvore viva a T-308 reportou 559/551/0/8. Delta: +1 teste (o novo), +1 passa, 0 falhas novas. Registro de falha intermediária (primeira suíte, antes do módulo novo): 560/547/**2**/11 — a segunda falha era a do item 3.2 e foi corrigida.
`node research/ferramentas/validar.js` na cópia com os diffs: `[RESEARCH] PASSOU: 9500 documentos, 9500 IDs, 240 aviso(s)`; entre os avisos, dois são esperados pela entrega — `DEC-006…md` e `protocolos/oportunidades.md` "mudou fora do protocolo — digest nao bate com a ultima entrada do historico" —, que o integrador resolve ao registrar a entrada do histórico (`research:historico`). Não rodei `research:preflight` na árvore viva (o diff não está instalado).

**Teste novo, isolado:** `node --test --test-name-pattern="T-309|OP-143, OP-196|Z-033" research/testes/operacao.test.js research/testes/planejar.test.js` → `tests 4, pass 4, fail 0`.

**Cobertura do teste** (as exigências da tarefa, uma a uma): `aberta` e `aceita` viram `em_tarefa` com o vínculo no evento (`readTask` relê a cadeia sem divergência de hash; `verifyEvents` aceita); recusas de formato (`951`, `OP-12`, `op-951`, `OP-951x`, `true`, `true` booleano, `""`), de ator ausente (`undefined`, `""`, `"true"`, `true`), de OP inexistente, de `em_tarefa`, `encerrada`, `recusada`, `sem_desfecho` — **cada recusa confere que nenhuma pasta de tarefa nasceu e que a OP não mudou um byte nem ganhou linha de histórico**; OP com tarefa em curso recusada (e liberada depois que a tarefa vira `cancelada`); `create` sem `--oportunidade` inalterado (sem campo no payload, OP intocada, `--ator` ignorado); falha na escrita da OP desfaz a tarefa e o próximo `create` reaproveita `T-001`; as duas rotas escrevem texto idêntico.

**Mutantes** (`T309_SCRATCH=<scratchpad> node research/tarefas/T-309/outbox/codigo/mutar-criar.js`, saída em `tabelas/mutantes.txt`, exit 0): 17 alterações, uma por vez; o teste reprova em todas, e a cópia fica restaurada (`restaurado: true`).

| arquivo | mutante | resultado |
|---|---|---|
| `tarefas.js` | sem checagem de formato | morto (fail=1) |
| `tarefas.js` | sem exigir `--ator` | morto |
| `tarefas.js` | sem checagem de existência | morto |
| `tarefas.js` | origem qualquer (sem checagem de estado) | morto |
| `tarefas.js` | `sem_desfecho` vira origem válida | morto |
| `tarefas.js` | sem checagem de tarefa em curso | morto |
| `tarefas.js` | tarefa terminal também trava a OP | morto |
| `tarefas.js` | evento sem o vínculo | morto |
| `tarefas.js` | OP não é marcada | morto |
| `tarefas.js` | falha na OP não devolve o arquivo | morto |
| `tarefas.js` | falha na OP não desfaz a tarefa | morto |
| `marcar-em-tarefa.js` | sem linha de histórico | morto |
| `marcar-em-tarefa.js` | `atualizado_em` não avança | morto |
| `marcar-em-tarefa.js` | grava estado errado | morto |
| `marcar-em-tarefa.js` | descarta o resto do documento | morto |
| `planejar.js` | texto da marca copiado de volta | morto (teste T-309) |
| `planejar.js` | planejar não marca a OP | morto (fail=4, `planejar.test.js`) |

Primeira corrida dos mutantes: 15 mortos e **2 "não aplicados"** (as âncoras de texto citavam o `require` antigo); corrigi as âncoras e a segunda corrida aplicou os 17. Limite: mutantes textuais não cobrem a **ordem** (tarefa antes da OP) — o teste do bloco 5 a cobre pelo efeito (falha na OP ⇒ sem tarefa), mas nenhum mutante inverte a ordem.

## 5. Item (4): `planejar.js --criar` deve passar pelo mesmo caminho?

**Parcialmente feito, o resto não executado.** O que é só trocar a chamada — usar a mesma função de marcação — foi feito (item 3.3). O que seria passar `oportunidade: op.id` a `createTask` e apagar o `marcarEmTarefa` de `planejar.criar` **é mais que trocar a chamada**, e medi: sonda `node research/tarefas/T-309/outbox/codigo/sonda-planejar-via-create.js <cópia>` (altera `planejar.js` na cópia, roda `planejar.test.js`, restaura; saída em `tabelas/sonda-planejar-via-create.txt`) → **4 de 4 testes de `planejar.test.js` reprovam** com `OPORTUNIDADE_INEXISTENTE … OP-990 nao existe em …/oportunidades`. Razão: `planejar.marcarEmTarefa` resolve a OP por `op.caminho` sob `PROJECT_ROOT`, e `createTask` a resolve pela pasta irmã da raiz de tarefas; os testes `Z-033`/`Z-038`/`Z-060` põem a OP fora dessa pasta. Convergir exige decidir qual das duas resoluções vale (e reescrever as fixtures dos quatro testes), e ganharia o vínculo `oportunidade` no evento das tarefas do planejador — o que ligaria a guarda de tarefa em curso (item 3.6) também a elas. **Recomendo como tarefa própria**, com esse ganho como motivo.

## 6. Anomalias e limites

- **Fecho estático de dependências como armadilha** (item 3.2): acoplar `tarefas.js` a `oportunidades.js` quebra bundles de quase todo papel por um gabarito de wikilink em código. Defeito latente em `montar-contexto.js`/`oportunidades.js:238`, independente desta entrega; **não** registrei oportunidade (§9.5 — proponho, quem cria é o revisor): `outbox/propostas.md` não foi escrito.
- **Rótulo "Aceita pelo planejador" em ato de `create`** (item 3.5): herdado por exigência da tarefa.
- **Sem comando de reparo** para tarefa criada com marca incompleta (item 3.1c).
- **A guarda de tarefa em curso não enxerga tarefas anteriores** (item 3.6): 0 de 309 carregam o campo.
- Não toquei README, AGENTS, MANIFESTO, OBJETIVOS, `validar.js`, `catraca-normativa.js`. Os `.log.md` de `DEC-006`, de `protocolos/oportunidades.md`, de `tarefas.js`/`planejar.js`/`operacao.test.js` (se a convenção os exigir) e o `.log.md` do arquivo novo são do integrador (`research:historico`); não os escrevi.
- Ator da tarefa: `cientista-t309` só nas transições de etapa 0 e execução; não julguei mérito nem integrei.

## 7. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: *ato com rastro que escreve em dois lugares (evento append-only + documento mutável) precisa de ordem declarada, conferência total antes da primeira escrita e desfazer do lado desfazível*. Frentes candidatas: o gancho de **saída** de `em_tarefa` (`DEC-006` §6d: a tarefa chega a terminal e a OP precisa mudar), `oportunidades.js sem-desfecho`/`encerrar` quando passarem a conferir o evento de vínculo em vez de receber `--tarefa` declarado, e a criação de tarefa por `propor.js confirmar`. Custo de testar: um teste por frente nos moldes do bloco 5 (mock de `fs.writeFileSync` que grava e falha) — pequeno. Risco de falsa analogia: aqui a tarefa recém-criada pode ser apagada porque ninguém a viu (está sob a lease de alocação); numa transição de estado de tarefa já existente o evento é append-only e **não** pode ser desfeito, então a ordem e o desfazer não se transferem — só a conferência prévia.
