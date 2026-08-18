# Patches pendentes — prompts do curador e do diretor (01/ago/2026)

> **Por que este arquivo existe.** Em 01/ago o dono autorizou criar o destino `(e)` do curador
> (encaminhar OP a lab inscrito, via `ROADMAP.md` §4). A mudança foi aplicada em 4 arquivos do
> projeto e o preflight passa. **Os 2 arquivos restantes são os prompts dos agentes agendados**, em
> `~/.claude/scheduled-tasks/`, e a edição foi **bloqueada pelo classificador de permissões** — é
> auto-modificação de configuração de agente, fora do projeto. Não foi contornada.
>
> **Estado atual:** a §4 existe, `verificar-loop.js` a exige, e o contrato está em `AGENTS.md`
> §45.4-bis (topo da precedência) e em `labs/README.md` — que os dois agentes leem. Mas **nenhum dos
> dois prompts cita o destino `(e)` por nome**, então o mecanismo depende hoje de o agente seguir a
> governança em vez do próprio roteiro. Isso é dependência de disciplina, que o §40 diz que falha.
>
> Aplicar os dois patches abaixo fecha isso. Depois de aplicar, este arquivo pode ser apagado.

---

## Patch 1 — `~/.claude/scheduled-tasks/labs-curador-oportunidades/SKILL.md`

### 1a. Substituir o critério 3 (Passo 2, item 3)

**Trocar esta linha:**

```
3. **Nao duplica e nao depende de coisa morta.** Nao repete lab existente; nao re-pesquisa claim CONFIRMADO no REGISTRY; nao se apoia em claim RETRATADO. Cite os IDs que voce checou.
```

**por:**

```
3. **Nao duplica e nao depende de coisa morta.** Nao repete lab existente; nao re-pesquisa claim CONFIRMADO no REGISTRY; nao se apoia em claim RETRATADO. Cite os IDs que voce checou.
   **Distinga DUAS falhas diferentes deste criterio — elas tem destinos OPOSTOS:**
   - **(3a) duplicacao real** — a OP repete trabalho, re-pesquisa claim ✅ ou se apoia em retratado. Destino: **(c) descartar**.
   - **(3b) posse do objeto** — a OP nao duplica nada, mas o OBJETO dela (o grafo, a formula, as escalas contaminadas, o nulo) pertence a um lab **inscrito**. Voce nao cria lab sobre objeto de lab ativo e nao toca no lab. Destino: **(e) encaminhar** — NAO (b).
   **Nao confunda as duas.** Confundir foi o que travou a fila: entre 29/jul e 01/ago, **6 de 7** OPs novas eram (3b), e todas ficaram em §1 sendo re-anotadas a cada despertar, porque (3b) nao tinha destino. Isso nao e cautela, e impasse.
```

### 1b. Inserir o destino `(e)` no Passo 3, logo depois de `c) DESCARTAR`

```
**e) ENCAMINHAR A LAB INSCRITO** — a OP passa nos criterios 1, 2, 4, 5 e 6, e a UNICA falha no criterio 3 e (3b) posse do objeto. Mova a linha de §1 para **§4 (Encaminhadas a Lab Inscrito)** do `ROADMAP.md`, escrevendo na coluna `Notas`, com data: o **lab destino** e **o que aquele lab precisa decidir**. **Voce nao escreve nada dentro do lab** — o encaminhamento passa inteiro pelo ROADMAP, e por isso o guardrail "nunca tocar em lab existente" continua intacto.

O diretor consome a §4 no Passo 4 dele quando o lab destino esta ocioso: aceita (vira briefing, linha vai a §2) ou **recusa por escrito** com motivo e data. **Duas recusas devolvem a OP a §1** — a partir dai o criterio 3 esta documentadamente resolvido ("o lab dono nao a quer") e voce recupera (a), (c) e (d). Esse retorno e o que impede a §4 de virar um segundo cemiterio.

**Excecao `STV`:** a agenda daquele lab e do `SCHEDULER_PESQUISA.md`, nao do diretor. Linha encaminhada ao `STV` e recomendacao **ao dono**; registre isso na propria linha.

Contrato completo: cabecalho da §4 do `ROADMAP.md` e `AGENTS.md` §45.4-bis.
```

### 1c. Ajustar a frase de abertura do Passo 3

**Trocar** `Escolha a OP mais madura e decida entre quatro:` **por** `Escolha a OP mais madura e decida entre cinco:`

### 1d. Acrescentar aos Guardrails, logo apos "Nunca tocar em lab existente..."

```
- **O destino (e) nao afrouxa esse guardrail** — encaminhar e escrever no `ROADMAP.md`, nunca no lab. Se voce se pegar abrindo arquivo dentro de `labs/<lab>/` para encaminhar, parou de encaminhar e comecou a invadir.
```

---

## Patch 2 — `~/.claude/scheduled-tasks/lab-mertens-diretor/SKILL.md`

### 2a. Passo 4, linha "sem trabalho em andamento"

**Trocar a celula de acao:**

```
| sem trabalho em andamento | emita briefing de exploracao (nao ha mais proporcao a respeitar — ver Passo 3a) ou despache a proxima proposta da fila |
```

**por:**

```
| sem trabalho em andamento | **ANTES de inventar briefing: leia `brain/ROADMAP.md` §4** e veja se ha linha encaminhada ao lab que voce esta atendendo. Se houver, ela e candidata **preferencial** — ja foi avaliada contra os 6 criterios por um agente que chegou frio. **Aceite** (vira briefing; mova a linha para §2 com o caminho do lab) ou **recuse por escrito** na coluna `Notas`, com motivo e data. Recusar e legitimo: a agenda e do lab. So depois disso, emita briefing de exploracao ou despache a proxima proposta da fila |
```

### 2b. Acrescentar ao final do Passo 7 (que hoje so fala em REGISTRAR oportunidade)

```
**A §4 do ROADMAP e a sua caixa de entrada, nao so a saida do curador.** Voce registra oportunidades em §1; o curador avalia e, quando o objeto e de um lab inscrito, encaminha para §4 nomeando o lab. **Duas recusas suas devolvem a OP a §1** com os motivos — e ai o curador volta a poder criar lab ou descartar. Recusar sem escrever o motivo quebra esse mecanismo: a OP fica presa em §4 e o impasse so muda de endereco.

**Excecao `STV`:** linha encaminhada ao `STV` e recomendacao ao dono, nao a voce — a agenda daquele lab e do `SCHEDULER_PESQUISA.md` (`LABS-INSCRITOS.md`, regra de convivencia). **Nao converta em briefing por conta propria.**
```
