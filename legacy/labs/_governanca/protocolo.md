# Protocolo do loop de pesquisa (global)

Vale para todo lab inscrito em `LABS-INSCRITOS.md`. As regras invariáveis estão
em `constituicao.md`; este arquivo descreve a **operação**.

## Hierarquia de normas

1. `AGENTS.md` (raiz) — governa tudo, 44 seções, precede este protocolo;
2. `obsidian/labs/README.md` — diretriz mestra dos labs;
3. `_governanca/constituicao.md` — regras invioláveis do loop;
4. **este protocolo** — operação;
5. prompts das tarefas agendadas.

## Papéis

| Papel | Faz | Nunca faz |
|---|---|---|
| Diretor | lê estado condensado, emite briefings, formaliza propostas (sem critérios), decide após o veredito, atualiza sínteses | executar experimentos, escrever critérios, anular vereditos |
| Revisor adversarial (contexto limpo) | escreve o bloco de critérios com máxima severidade; procura defeitos | propor ou executar |
| Executor de exploração | roda briefings, scripts descartáveis, entrega notas | promover achados |
| Executor de confirmação | implementa scripts permanentes e roda a confirmação exata | redefinir o experimento |

O diretor lê APENAS: `estado.md`, `hipoteses.md`, `avancos.md`, cauda do
`diario.md`, e a nota/relatório do ciclo corrente. Nunca dados brutos.

## O ciclo (uma ação por iteração, num lab por vez)

1. **Briefing** — diretor emite `lab/briefings/B-XXX-*.md`. Não há proporção exploração:confirmação (removida do Artigo 6.1 em 26/jul) **nem teto de ciclos** (removido em 30/jul). O que limita é conclusão pendente: Artigo 6.4, 6.3 e 7.
2. **Exploração** — executor roda o briefing; scratch em `lab/scratch/`; entrega `lab/notas/N-XXX-*.md` declarando as faixas tocadas.
3. **Proposta** — diretor converte nota em `propostas/<PREFIXO>-P-NNN-*.md`, SEM o bloco de critérios.
   - **3a. Desfecho da nota é obrigatório e é aqui (Artigo 6.4).** Ao processar uma nota, o diretor preenche o campo `## Desfecho` **daquela nota**: `virou <PREFIXO>-P-NNN` ou `arquivada em <data> por <motivo>`. **Emitir um briefing novo não fecha a nota anterior.** Verificado por máquina — ver "Artigo 6.4 mecânico" abaixo.
   - **3b. Pré-parecer (opcional, barato, NÃO consome tentativa do Artigo 6.3).** Antes de escrever a proposta inteira, o diretor pode delegar `tipo: pre-parecer` com um **esboço de 1 página** (tese, quantidade medida, faixa limpa disponível, nulo previsto). O revisor responde **só** duas coisas: *"isto seria devolvido? por quê?"* e *"qual é o menor conserto que o tornaria aprovável?"*. Não escreve bloco de critérios, não aprova nada — logo o Artigo 1 fica intacto. Existe porque um diretor que **adivinha** onde está a barra adia a proposta indefinidamente: ver "Esteira de confundidores".
4. **Revisão adversarial** — revisor escreve o bloco `criterios` e o parecer. Diretor aceita (entra na fila com classe D1/D2/D3) ou retira (registrado na fila com motivo).
5. **Confirmação** — executor roda exatamente o especificado, em faixas não contaminadas ou contra oráculos independentes, e salva métricas em JSON.
6. **Veredito** — diretor roda o script de veredito do lab. O resultado é **inapelável** (Artigo 2).
7. **Decisão** — diretor atualiza `hipoteses.md`, `avancos.md`, `diario.md`, `estado.md` e a fila. Se CONFIRMADO: gate numérico (Art. 4) → árbitro bibliográfico (Art. 5) → escalada ao usuário (Art. 7).

## Régua de refutação (classes D1/D2/D3)

- **D3** — pode refutar hipótese ativa ou decidir entre modelos rivais;
- **D2** — aperta a estimativa de um parâmetro de hipótese ativa;
- **D1** — apenas adiciona confirmação na mesma escala.

Ordem na fila: D3 > D2 > D1; empate pelo menor custo estimado.

> Chamava-se R1/R2/R3 e colidia com os níveis de **rigor** R0–R4 do `AGENTS.md`
> §2, onde R3 significa "validado, promovível" — quase o oposto. Renomeada em
> 2026-07-26. Documentos históricos não foram reescritos (§43): onde se lê
> "classe R3" em documento anterior a essa data, leia "classe de refutação D3".

## Operação agendada (dois agentes assíncronos, N labs)

Coordenam-se exclusivamente via a seção "## Tarefa delegada" do `estado.md` de
cada lab.

- **Diretor, a cada 6 horas** — escolhe um lab (ordem de atendimento em
  `LABS-INSCRITOS.md`) e executa UMA ação de direção nele. Ao delegar, preenche
  a "Tarefa delegada" daquele lab e encerra.
  **Exceção de throughput (30/jul):** se, depois de atender o primeiro lab, houver
  **outro** lab com tarefa `concluida` ou `falhou` não processada, o diretor atende
  **esse segundo também**, e para aí (máximo 2 por despertar). Motivo: o custo de um
  despertar é dominado por **ler a governança**, que já está carregada quando o segundo
  lab chega — o segundo lab é muito mais barato que o primeiro. A regra de "um lab"
  nasceu para impedir que um lab monopolize o loop, e esse risco continua coberto: são
  labs **diferentes**, e a segunda ação exige resultado esperando, não fila.
  **Não vale para**: emitir dois briefings no mesmo lab, nem atender um segundo lab que
  só tenha fila ou ociosidade.
- **Executor, a cada 1 hora** — varre os labs inscritos e atende a **primeira**
  tarefa `pendente` que encontrar. Se nenhuma, encerra imediatamente sem gastar
  nada.

### Formato da seção "Tarefa delegada" em `<lab>/pesquisa/estado.md`

```
## Tarefa delegada

- id: T-001
- tipo: exploracao | confirmacao | revisao-adversarial
- referencia: B-XXX ou <PREFIXO>-P-NNN
- instrucoes: (o que executar, scripts, parâmetros, onde gravar)
- status: pendente | em execucao desde <ISO> | concluida | falhou (motivo)
- resultado: (caminho do arquivo entregue)
```

### Regras de coordenação

1. Só o diretor cria tarefas; só o executor as marca "em execucao" e "concluida".
2. Tarefa "em execucao" há mais de 6 horas está travada: o executor seguinte a marca "falhou (timeout)"; o diretor decide no próximo despertar (conta como tentativa — Art. 6.3).
3. O diretor só processa resultados de tarefas "concluida" ou "falhou".
4. Um lab por despertar do diretor. Uma tarefa por despertar do executor.
5. Qualquer condição do Artigo 7 registra a pendência em `estado.md` e suspende novas tarefas naquele lab até o usuário responder. **Os outros labs continuam.**

## Ciclo ocioso do diretor

Sem decisão pendente em nenhum lab, o diretor executa UMA contribuição barata em
`<lab>/pesquisa/direcoes.md` do lab da vez: acompanhamento, backlog de direções,
ou levantamento bibliográfico (Art. 5).

Limites: uma contribuição por despertar; nada em `direcoes.md` é briefing oficial
nem proposta; proibido alterar briefings em execução ou rascunhar propostas a
partir de resultados parciais — propostas só nascem de notas entregues.

**Throttle:** se já houve contribuição ociosa nas últimas 24h naquele lab e nada
mudou desde então, registrar uma linha no diário e encerrar. Ocioso barato é
melhor que churn.

## `LOG_PESQUISA.md` — obrigatório em todo lab (AGENTS.md §1 e §45.3)

Todo lab tem `<lab>/LOG_PESQUISA.md` na raiz. Ele é a **memória entre
despertares**: cada sessão do loop começa sem contexto, e o LOG é a única
defesa contra repetir uma técnica já marcada como falha.

**Quem escreve:** o diretor, ao processar um resultado (nota entregue,
devolução, veredito). O executor não escreve no LOG — nem no diário.

**Quando atualizar, obrigatoriamente:**

| evento | o que registrar |
|---|---|
| nota de exploração entregue | o que foi medido, o que pareceu estrutura vs ruído |
| proposta devolvida | o defeito, com o nome dele, e o que ele custou |
| veredito emitido | placar, causa da falha, e a lição transferível |
| linha arquivada (Art. 6.3) | motivo e se pode reabrir, sob que condição |

**Diferença entre LOG e diário:** o `diario.md` é cronológico e registra *cada
ciclo* (inclusive ociosos); o `LOG_PESQUISA.md` é curado e responde *"o que já
sabemos e o que não repetir"*. Um agente novo lê o LOG; a auditoria lê o diário.

A seção **"O que NÃO fazer"** é a mais valiosa e cada item deve declarar o
**custo real** da lição. Sem o custo, um agente futuro trata como opinião.

## Preflight — obrigatório no início de cada despertar

```bash
npm run research:preflight
```

Encadeia cinco passos e **para no primeiro que falhar**:

| passo | verifica | nasceu de |
|---|---|---|
| `research:registry` | valida a fonte canônica em arquivos (`REGISTRY.md`), incluindo IDs, status e linhas com `|` interno | o antigo `brain.db` criava uma segunda fonte persistente, sujeita a lock, divergência e parsing parcial |
| `research:operacao` | verifica a cadeia append-only e o snapshot derivado dos 10 labs, confrontando tarefa/status/contador com `estado.md`, e valida reservas de OP | edição concorrente fazia tarefa, contador e fila discordarem sem alarme |
| `research:audit` | integridade do **brain** (§40): wikilinks, claim retratado citado como válido | regra §40, cujo caminho documentado estava errado até 26/jul |
| `research:verificar` | coerência do **loop**: os 7 arquivos que o diretor lê, ambiguidade na seção "Tarefa delegada", prefixo duplicado, script de veredito inexistente, seções do ROADMAP | histórico de tarefas sob o mesmo cabeçalho da tarefa viva quase fez o diretor reprocessar um veredito emitido |
| `research:contradicoes` | **as fontes concordam entre si?** objetos vigiados, claim ✅ também retratado, OP em duas seções, OP fechada sem claim correspondente | `c₆` declarada "R3 confirmada" **cinco vezes** porque ROADMAP, REGISTRY e o lab discordavam e ninguém comparava |

**Falhou (exit ≠ 0) → não delegar, não emitir briefing, não criar lab, não promover.**

Quem roda e quando:

- **diretor** e **curador**: primeira coisa do despertar, sempre;
- **executor**: só depois de encontrar tarefa `pendente` — ele é o agente barato e
  na maioria dos despertares encerra em duas leituras. Falha aqui vira
  `falhou (FORMAL: …)`, que **não consome tentativa do Artigo 6.3**.

### Por que a validação dos arquivos vem primeiro

O `REGISTRY.md` é a única fonte persistente de claims. O preflight o interpreta
diretamente e falha se encontrar linha ambígua, ID duplicado ou status inválido.
Consumidores podem montar projeções efêmeras em memória, mas não podem persistir
um espelho autoritativo. Assim, o dado consultado é exatamente o dado versionado.

### Ledger operacional e leases (adicionado em 2026-08-04)

Cada lab inscrito tem duas superfícies mecânicas:

- `pesquisa/ledger.jsonl` — fonte operacional **append-only**, encadeada por
  SHA-256; nunca editar ou reordenar linhas manualmente;
- `pesquisa/estado-operacional.json` — snapshot **derivado** pelo reducer. Ele
  contém tarefa viva, propostas/fila, tentativas, contadores, escaladas e gate
  de consolidação. Pode ser regenerado integralmente a partir do ledger.

`estado.md` e `propostas/fila.md` continuam como vistas humanas. Toda mudança
operacional é primeiro anexada pelo CLI ao ledger, que atualiza o snapshot; a
vista Markdown é então refletida no mesmo lease. `research:operacao` falha se a
tarefa, o status ou o contador de ciclos sem ganho divergirem.

```bash
# anexar evento e atualizar snapshot derivado
node obsidian/labs/_governanca/ferramentas/ledger-operacional.js append \
  --ledger <lab>/pesquisa/ledger.jsonl --snapshot <lab>/pesquisa/estado-operacional.json \
  --lab <PREFIXO> --type <evento> --payload '<json>' --owner <agente>

# verificar/regenerar
node obsidian/labs/_governanca/ferramentas/ledger-operacional.js verify \
  --ledger <lab>/pesquisa/ledger.jsonl --snapshot <lab>/pesquisa/estado-operacional.json \
  --lab <PREFIXO>
```

Estados de tarefa do ledger: `pending`, `running`, `blocked`, `completed` e
`failed`. `completed`/`failed` permanecem tarefa viva até o diretor anexar
`task.processed`; isso preserva a ordem por proximidade de fechamento. Tarefa
`blocked` só retoma depois de resolver todas as escaladas bloqueantes e o passe
de consolidação vencido.

Antes de um diretor ou executor escrever, ele adquire lease exclusiva com
`lease-lock.js acquire` em `<lab>/pesquisa/.locks/diretor.lock` ou
`tarefa-<ID>.lock`, guarda o token, renova o TTL durante trabalho longo e libera
com o mesmo token. Criação é atômica (`wx`); token alheio não renova nem libera;
lease expirada pode ser recuperada com trilha verificável.

IDs `OP-NNN` também são serializados. É proibido escolher `max+1` fora do lock:

```bash
node obsidian/labs/_governanca/ferramentas/lease-lock.js allocate-op \
  --lock obsidian/labs/_governanca/.locks/op.lock \
  --roadmap obsidian/brain/ROADMAP.md \
  --reservations obsidian/labs/_governanca/OP-RESERVAS.jsonl \
  --owner <agente>
```

O ID retornado fica queimado na cadeia de reservas mesmo se a redação da OP
falhar; isso é deliberado e impede reutilização concorrente.

### O detector de contradições

`_governanca/ferramentas/detectar-contradicoes.js` compara **superfícies
autoritativas de status** — REGISTRY, ROADMAP, STATE, READMEs, `estado.md`,
`avancos.md`, `fila.md`. **Não** varre logs, diários, hipóteses, red teams nem
retratações: esses contêm, por design, afirmações positivas passadas que depois
foram refutadas (§43 — log datado se clarifica com nota, não se reescreve).

Essa calibração é o coração da ferramenta. Na primeira execução, varrendo tudo,
ela acusou 26 "positivos" para `c₆`, quase todos registro histórico legítimo.
Detector barulhento é detector ignorado — e aí não detecta nada.

Objetos nomeados em texto livre são declarados em
`_governanca/ferramentas/objetos-vigiados.json`, com status esperado, motivo e
isenções justificadas. **Isentar sem motivo escrito é desligar o detector.**
Qualquer objeto que ganhe um campo de status em dois documentos entra lá.

## Definições operacionais que faltavam (auditoria de 2026-07-26)

Três ambiguidades que tornavam regras existentes inaplicáveis. Ficam aqui porque
são **operação**, não norma — os números continuam sendo do dono.

### "Semana corrente" = semana ISO

Segunda-feira 00:00 até domingo 23:59, hora local. Não é janela móvel de 7 dias.
Sem isso, dois diretores contavam o mesmo orçamento de formas diferentes e o teto
virava opinião.

### Teto de ciclos: REMOVIDO POR INTEIRO (decisão do dono, 30/jul)

Não há teto de ritmo — **nem global, nem por lab**. O teto global caiu em 26/jul;
o teto por lab caiu em 30/jul. **Nenhum lab pausa por ter gasto ciclos**, e o
diretor **não conta ciclos da semana** para decidir se pode delegar. O contador
no `estado.md` continua sendo escrito, mas é **informativo** — não é trava.

**Por que caiu:** o número estava contraditório entre três documentos
(`orcamento.md` dizia 20, este e `LABS-INSCRITOS.md` diziam 10) e a leitura
conservadora mantinha o `MER` **pausado como 10/10** enquanto ninguém resolvia a
contradição. Um freio que discorda de si mesmo e para pesquisa não é freio, é
defeito. E a autoavaliação de 30/jul mediu que o gargalo do loop **nunca foi
excesso de velocidade**: 7 ciclos do `IPR`, 0 propostas. Faltava forçar
conclusão, não frear.

**O que passou a limitar, e é melhor do que relógio:** o Artigo 6.4 mecânico. Um
lab que fecha o que abre roda quanto precisar; um lab que só empilha exploração
trava sozinho quando uma nota vence sem `## Desfecho`. **O limite virou
conclusão.**

**Consequência de desenho, mantida:** o controle de custo é **quantos labs o dono
inscreve**. Inscrever um lab *é* a decisão de gasto. Nenhum agente inscreve — nem
o curador, que cria labs mas nunca os inscreve.

**Continuam valendo, e não são ritmo:** as 2 tentativas do Artigo 6.3, os 5
ciclos sem ganho do Artigo 7.4, os mínimos de 1000 réplicas e 20 seeds (§28) e o
limite computacional por experimento.

### Proporção exploração:confirmação: REMOVIDA (Artigo 6.1 reescrito, 26/jul)

O Artigo 6.1 dizia *"máximo de 1 exploração a cada 2 confirmações concluídas"*.
Isso produziu um **impasse estrutural** real: no lab `MER`, todas as propostas
foram retiradas na revisão adversarial antes de gerar qualquer confirmação —
logo nenhuma exploração nova era liberada, e o lab não conseguia se destravar
sozinho. Ficou dias em ciclo ocioso até intervenção do dono.

O Artigo 6.1 agora garante que **todo lab tem direito a uma exploração de
bootstrap**, e que **devolução na revisão adversarial não consome esse slot** —
só uma confirmação executada consome. Era a devolução, não a refutação, que
travava.

Nenhum agente deve reintroduzir a proporção por conta própria.

### "Ciclo sem ganho" (Artigo 7.4) = ciclo que não FECHOU nada — decisão do dono, 30/jul

O Artigo 7.4 escala ao dono após **5 ciclos consecutivos sem ganho**, e "ganho" nunca
foi definido. Cada diretor escolhia a sua leitura e todos escolhiam a conservadora,
por prudência — o que produziu o resultado errado no `MER`: o veredito **REFUTADO** de
`MER-P-004` foi contado como *sem ganho*, deixando o lab a **1 ciclo** da escalada.

**Decisão do dono (30/jul): refutação NÃO é ciclo sem ganho.** Uma refutação
pré-registrada é resultado científico legítimo — e no caso concreto ela gerou a
`LT-001`, que hoje governa os três labs. Contá-la como ausência de ganho pune
exatamente o comportamento que o loop existe para produzir.

**Definição operacional, e ela é positiva de propósito.** Um ciclo tem **ganho** quando
**FECHA** alguma coisa:

| tem ganho | não tem ganho |
|---|---|
| veredito emitido — **CONFIRMADO, REFUTADO ou INCONCLUSIVO** | nota que só recomenda "explorar mais" e não fecha nada |
| nota que **encerra uma linha ou um ramo** por medida ou literatura | ciclo que troca um confundidor por outro sem eliminar nenhum |
| nota que **preenche uma célula de controle** e decide entre explicações rivais | briefing emitido (é despacho, não fechamento) |
| nota convertida em **proposta**, ou **arquivada** com motivo (Artigo 6.4) | ciclo ocioso (esses já não contam, por definição) |
| proposta **aceita** na fila, ou **retirada** com motivo escrito | devolução na revisão que não nomeia defeito corrigível |
| devolução adversarial que **nomeia um defeito corrigível** | |
| **linha arquivada** pelo Artigo 6.3 | |

**Ganho é FECHAMENTO, não informação.** A distinção é o ponto inteiro. Quase todo ciclo
produz informação — foi assim que o `IPR` acumulou 5 notas excelentes, 0 propostas, e o
7.4 nunca disparou. Se "ganho" fosse "produziu informação", o artigo seria decorativo.

**Como o 7.4 e o 6.4 se dividem, e eles não se sobrepõem:**

- o **6.4** cobra **por nota**: converta ou arquive em 3 ciclos. Pega o lab que fecha
  sub-perguntas mas nunca conclui a linha;
- o **7.4** cobra **por lab**: 5 ciclos seguidos sem fechar nada. Pega o lab que gira
  sem fechar nem sub-pergunta.

**Recontagem imediata (30/jul):** o `MER` sai de **4/5** para **0/5** — o ciclo mais
recente dele foi o veredito de `P-004`, que agora é ganho, e o contador é de ciclos
**consecutivos**. `IPR` e `STV` já estavam em 0 e não mudam.

### Falha FORMAL não conta como tentativa do Artigo 6.3

O executor recusa tarefa por defeito de forma — declaração de consulta ao brain
ausente, ambiguidade de especificação, conflito com `LOG_PESQUISA`, claim
retratado — marcando `falhou (FORMAL: …)`.

**Falha com prefixo `FORMAL:` não consome uma das duas tentativas do Artigo
6.3.** O 6.3 conta tentativas de uma *ideia*; uma proposta não pode perder metade
das suas chances por erro de formatação do diretor. Ele corrige e redespacha.

Falha por **mérito** — o experimento rodou e não entregou — não leva prefixo e
conta normalmente.

## Ciclo de vida de uma oportunidade (OP) — três agentes, um dono por etapa

Adicionado em 2026-07-26. O protocolo existia em prosa no `obsidian/labs/README.md`
e **não era executado por ninguém** — oportunidade detectada num ciclo morria com
o despertar.

```
DETECTAR/REGISTRAR  →  AVALIAR/DECIDIR  →  EXECUTAR  →  FECHAR
     diretor              curador            loop      curador/dono
```

- **`lab-mertens-diretor`** (a cada 6h) — reserva o ID pelo alocador com lease
  (`lease-lock.js allocate-op`) e registra a OP em `brain/ROADMAP.md` §1 com a
  origem rastreável (lab + artefato). **Não escolhe `max+1` diretamente e não
  decide se vale.**
- **`labs-curador-oportunidades`** (1×/dia) — avalia as pendentes contra seis
  critérios e toma UMA decisão: criar lab · manter pendente com nota do que
  falta · descartar (§1 → §3 com motivo) · escalar ao dono.
- **loop** — executa, mas só em labs **inscritos**.
- **fechamento** — §2 → §3 com resultado; R3 no REGISTRY só via Proposta +
  aprovação do dono (§41).

**Por que separar detectar de aprovar:** mesma lógica do Artigo 1. O diretor está
imerso no ciclo e superestima o que acabou de ler; o curador chega frio, com o
REGISTRY e as retratações na mão.

**Os seis critérios do curador** (todos, não "no geral"): hipótese testável com
critério de morte · **poder discriminante contra as nulas por construção**
(LT-001/LT-002) · não duplica nem depende de claim morto · é pesquisa e não
engenharia · tem dado/ferramenta acessível · teto de recompensa declarado (Art. 5).

**Guardrails:** máximo **1 lab novo por semana**; o curador **nunca inscreve** o
lab no loop (criar ≠ comprometer orçamento — inscrição é do dono); nunca toca em
lab existente.

## Memória entre labs e portão do brain (adicionado 2026-07-26)

Dois furos reais do loop, corrigidos aqui porque prompt é substituível e
protocolo fica.

### Os labs não liam uns aos outros

O `IPR` construiu, em 17/jul, um gerador de estatísticas com poder discriminante
por construção (o déficit δ). Em 26/jul o `MER-P-004` foi refutado por não ter
exatamente isso. **O método estava a uma pasta de distância e ninguém olhou.**

Correção: `_governanca/LICOES-TRANSFERIVEIS.md` — leitura obrigatória do diretor
a cada despertar e do executor antes de despachar. Contém restrições e métodos
com **estrutura abstrata** extraída (§15), não casos.

**Gatilho obrigatório:** todo ciclo que produzir resultado termina com o diretor
respondendo por escrito *"a estrutura abstrata deste resultado se aplica a outro
lab inscrito?"*. Se sim, cria a entrada; se não, registra no diário que avaliou.
**Não avaliar não é opção.**

### O `REGISTRY` não era lido

Era uma obrigação numa lista de cinco, sem gate e sem verificação. Os arquivos
somam ~36 KB (`STATE.md` 70 linhas, `RETRACTIONS.md` 21, `REGISTRY.md` 284) —
não há custo que justifique pular.

Correção — **pré-condição para emitir qualquer briefing ou proposta:**

1. consultar os três, procurando ativamente pelo tema;
2. claim **RETRATADO** → não reutilizar; claim **CONFIRMADO** → não re-pesquisar
   (se revalidar, declarar "validação numérica de `C-NNN`", nunca descoberta);
   **ausente** → registrar que olhou (§17: não achar não prova originalidade);
3. **declarar no artefato o que consultou, citando IDs.**

O executor **recusa** briefing/proposta sem essa declaração
(`falhou (briefing sem declaracao de consulta ao brain)`). É o único ponto do
ciclo em que a omissão é detectável antes de custar uma tentativa do Artigo 6.3.

**Divergência ROADMAP × REGISTRY:** prevalece a leitura **conservadora**, a que
não promove. Caso real: o `ROADMAP.md` marca `OP-018` (c₆) como "✅ CONCLUÍDA —
verificado exato", enquanto o lab `STV` mantém `c₆/W₃` bloqueada atrás de gates e
a fórmula vizinha foi retratada em R-13 — cuja entrada registra que ela *"nunca
entrou no REGISTRY (blindagem §41 funcionou)"*. Propagar o ROADMAP ali desfaria
uma blindagem que deu certo.

## Obrigações do AGENTS.md que o loop precisa cumprir sempre

Registradas aqui porque prompt de agendamento é substituível, protocolo fica.
Estas custaram caro ao lab `MER` por não estarem escritas:

- **§1 REGRA CRÍTICA** — antes de dedicar exploração ou proposta a qualquer tema, consultar `obsidian/brain/.research/STATE.md` e `obsidian/brain/REGISTRY.md`. Claim RETRATADO não se reutiliza; CONFIRMADO não se re-pesquisa.
- **§27 controles estatísticos** — ≥2 dos 3 (shuffle, jitter σ=0.1, sensibilidade a binning) em toda medição de dependência. Sinal que colapsa é ARTEFATO.
- **§28 aleatório reprodutível** — ≥20 seeds, reportar `⟨θ⟩ ± σ` com min/max. Conclusão de 1 realização é proibida.
- **§30 ground truth prévio** — todo programa novo começa verificando valores tabelados (`π(10⁶)=78498`, `π(10⁷)=664579`, `π(10⁸)=5761455`).
- **§40 `audit.js`** — rodar `node obsidian/scripts/audit.js` da raiz no início de sessão e após alterar resultados. Com erros (✗), é PROIBIDO declarar "CONFIRMADO".
- **§43 rastreabilidade numérica** — todo número nomeia o script que o gera e a quantidade exata. Número sem fonte regenerável é NÃO-VERIFICADO.
- **§44 gate de tautologia** — fórmula fechada avaliada fora do domínio; se continuar valendo, é identidade formal, R0, não promove. *Validação out-of-sample com erro baixo NÃO protege contra erro semântico.*

## Orientação a resultado (adicionado 2026-07-30, após autoavaliação)

O objetivo do loop é **produzir resultado**, preferencialmente novo. As regras abaixo
existem porque a autoavaliação de 30/jul mediu o oposto: **7 ciclos do `IPR`, 5 notas de
exploração, 0 propostas, 0 promoções, `avancos.md` vazio** — com integridade impecável e
sem nenhuma regra sendo violada. O problema não era rigor de menos; era que **nada no
sistema obrigava a concluir**. Ver `_autoavaliacao/`.

### A esteira de confundidores — o modo de falha que estas regras atacam

Cada ciclo encontra um confundidor **legítimo**, despacha mais uma exploração para
eliminá-lo, e o achado do ciclo anterior nunca vira proposta. Como cada confundidor é real
e cada nota é honesta, **nenhuma verificação existente dispara** — o loop pode girar assim
indefinidamente produzindo trabalho correto e zero resultado.

Foi exatamente o que aconteceu no `IPR`: `N-001` → `N-002` → `N-003` → `N-004` → `N-005` →
`B-007`, cada uma nomeando corretamente por que a anterior ainda não permitia concluir. O
sinal de alerta não é a qualidade das notas (é alta); é a **razão notas/propostas**.

### Artigo 6.4 mecânico

`verificar-loop.js` agora lê o campo `## Desfecho` de cada `lab/notas/N-*.md`:

- `Desfecho` vazio ou ainda com o texto do template ⟹ nota **aberta**;
- nota aberta com **≥ `validade`** notas posteriores (padrão 3) ⟹ **aviso**;
- nota aberta com **≥ 2× `validade`** notas posteriores ⟹ **ERRO** (bloqueia o preflight).

A contagem usa **notas posteriores**, não datas — é conservadora, não depende de parsing de
data ambígua (há dois ciclos no mesmo dia) e mede exatamente o mecanismo do furo:
encadear notas é o que gera notas posteriores.

**Preencher `Desfecho` não é delegação** — um diretor bloqueado pelo preflight pode e deve
fechá-lo antes de encerrar. Custa um parágrafo e força a decisão que o Artigo 6.4 sempre
pediu: **converter ou arquivar**.

### Achado não previsto — slot obrigatório

**Todo briefing** ganha uma seção final `## Achado não previsto` e **toda nota** é obrigada
a respondê-la, mesmo que com "nenhum".

As bifurcações pré-decididas são a melhor defesa do loop contra racionalização *post hoc* e
**ficam**. Mas elas têm um custo: a imaginação do diretor no ciclo `N` limita o que pode
ser reconhecido no ciclo `N+1`, e **o desfecho que ninguém listou não tem casa**. Descoberta
costuma chegar assim. Caso real: a `N-004` teve duas observações fora das bifurcações e as
deixou num rodapé como "menores"; a `N-005` mediu `|z(W)| ≪ |z(R)|`, o **oposto** do que o
briefing antecipava, e o achado sobreviveu só porque a executora o escreveu por conta
própria.

Regra de leitura, e ela é simétrica à das bifurcações: o achado não previsto **não promove
nada e não redireciona o ciclo em curso**. Ele obriga o diretor seguinte a **endereçá-lo por
escrito** — acatar, registrar como `OP-NNN`, ou dizer por que não vale.

### Tetos de tamanho — o orçamento protegia o recurso errado

Medido em 30/jul: a computação da `N-004` usou **1,0 %** do teto de parede; o `estado.md`
do `IPR` chegou a **1084 linhas**, e o diretor lê ~2000 linhas por ciclo. Havia teto para
CPU (`1e9` word-ops, 90 min) e **nenhum** para o que de fato custa.

| arquivo | teto | o que fazer ao estourar |
|---|---:|---|
| `<lab>/pesquisa/estado.md` | **150 linhas** | mover histórico de tarefas para `estado-historico.md` (que o diretor **não** lê) |
| seção "Portão do brain" em `estado.md` | **1 tabela** | uma linha por ciclo (`ciclo · termos buscados · IDs achados · ausências`), não uma seção por ciclo |
| `<lab>/LOG_PESQUISA.md` "O que NÃO fazer" | **15 itens** | ao chegar em 15, o próximo ciclo **funde ou retira** antes de acrescentar |
| briefing | **250 linhas** | o que não couber é confundidor de segunda ordem: vira `direcoes.md` |

O protocolo já dizia que o diretor lê "estado **condensado**". Estes números tornam a
palavra verificável.

### Passe de consolidação — regras têm de poder encolher

A cada **5 ciclos não-ociosos** de um lab, o ciclo seguinte é um **passe de consolidação**:
nenhuma tarefa nova é delegada; o diretor **funde, reescreve ou retira** itens de
`LOG_PESQUISA.md`, `direcoes.md` e `LICOES-TRANSFERIVEIS.md`, e aplica os tetos acima.

**Não conta como ciclo sem ganho** (Artigo 7.4), **não consome** orçamento de exploração e
**não consome cota de teto de linha** — se o dono impôs "N ciclos para sair proposta ou
arquivar", o passe de consolidação **não gasta um desses N**.

*Por que a terceira isenção existe (medida em `AV-002`, 01/ago):* sem ela o incentivo se
inverte. O diretor do `IPR`, sob teto de 3 ciclos, declarou a dívida de higiene e a adiou
com razão — *"o passe gastaria 1 dos 2 que restam"* — e passou a ler **1 280 linhas por
ciclo justamente nos ciclos em que a decisão mais importa**. Escassez de ciclos não pode
ser motivo para não podar o que torna cada ciclo mais caro.
Existe porque o crescimento era catraca — só subia. Entre 26 e 29/jul o "O que NÃO fazer"
do `IPR` foi de 9 para 15 itens, `LICOES-TRANSFERIVEIS.md` passou de 700 linhas, e **nada
jamais foi removido ou fundido**. Regra que ninguém consegue segurar na cabeça não governa.

**Critério de fusão:** duas lições que compartilham estrutura abstrata viram uma, com os
dois custos reais preservados. **Critério de retirada:** item cujo mecanismo foi absorvido
por outro mais geral sai, deixando um ponteiro de uma linha.

## Condições de parada (por lab)

Orçamento da semana esgotado; 5 ciclos sem ganho consecutivos; qualquer condição
do Artigo 7; contradição com `avancos.md`. Em todos os casos: registrar o motivo
no `estado.md` **daquele lab**, parar aquele lab e aguardar o usuário — os
demais seguem.
