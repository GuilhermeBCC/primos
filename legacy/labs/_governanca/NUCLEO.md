# NÚCLEO — o que todo papel do loop lê antes de agir

> Criado em 2026-08-04. **Este arquivo não cria regra nova de rigor** — ele reúne o que
> já era obrigatório e estava **duplicado** nos prompts de cada papel, onde vinha
> derivando. Onde houver divergência entre um prompt e este arquivo, **este vence**,
> exceto contra `AGENTS.md`, `labs/README.md` e `_governanca/constituicao.md`, que
> continuam acima de tudo.

Precedência: `AGENTS.md` → `labs/README.md` → `_governanca/constituicao.md` →
**este arquivo** → `_governanca/protocolo.md` → prompt do papel → arquivos do lab.

---

## 0. O princípio que governa a colaboração

> **Colaboração no roteamento. Adversarialidade no julgamento.**

Trocar informação, pedir ajuda, encomendar verificação barata e **responder pergunta**
são **obrigações** de todo papel. O que continua proibido é exatamente o que a
constituição já proíbe, e por motivo ganho com retratação:

- quem propõe **não calibra** (Artigo 1.1/1.2);
- quem calibra **não propõe** (Artigo 1.2);
- ninguém reinterpreta veredito (Artigo 2.3);
- quem detecta oportunidade **não decide** se ela vale;
- nada entra no `brain/` sem Proposta e aprovação explícita do dono (§41).

**Nada nesta camada de colaboração toca a constituição.** A `MESA`, as sondas, o
batedor e o relator vivem **fora** do pipeline proposta → critérios → confirmação →
veredito. Se alguma vez um mecanismo daqui precisar alterar um Artigo, ele está
errado — escale (Artigo 7.5) em vez de adaptar.

**O modo de falha que esta camada ataca**, medido e não suposto: entre 27/jul e
04/ago o curador teve **7 despertares e criou 0 labs**, porque as 14 oportunidades
registradas no período nasceram **todas** dentro de labs inscritos e portanto batiam
no bloqueio de posse do objeto. O canal de detecção não conseguia emitir candidata
que o canal de decisão pudesse aprovar. Isso não é excesso de rigor — é um laço
fechado, e é o que os papéis abaixo desfazem.

---

## 1. Mapa de papéis

| papel | cadência | detecta | decide | executa | escreve em lab |
|---|---|:--:|:--:|:--:|:--:|
| **diretor** (`lab-mertens-diretor`) | 6/6h | sim (dentro de labs) | direção **do lab** | não | sim |
| **executor** (`lab-mertens-executor`) | 1/1h | não | não | **sim** | sim (entrega) |
| **curador** (`labs-curador-oportunidades`) | 1/dia | **não** | destino da **OP** | não | **não** |
| **batedor** (`labs-batedor-oportunidades`) | 1/dia | sim (**fora** de labs) | não | não | **não** |
| **relator** (`labs-relator-dono`) | 1/semana | não | não | não | **não** |

Duas separações que se mantêm: **quem detecta não decide** (batedor/diretor × curador)
e **quem dirige não executa** (diretor × executor). Uma que cai: papéis podiam se
ignorar. Agora não podem — ver §2.

**Aposentados em 2026-08-04:** `pesquisa-diretor` e `pesquisa-executor`. Eram a versão
de lab único (`MER`) e carregam regras **revogadas** — teto de 10 ciclos/semana,
proporção 1 exploração : 2 confirmações, classes `R1/R2/R3` no lugar de `D1/D2/D3`, e
`constituicao.md` **dentro** do lab, que `labs/README.md` declara supersedida. Se algum
deles ainda estiver agendado, está rodando com governança morta.

---

## 2. MESA — o canal entre papéis (`_governanca/MESA.md`)

Antes desta camada, um papel só falava com outro por célula de tabela do `ROADMAP`, e
**silêncio era uma resposta possível**: em 01/ago o curador encaminhou 3 OPs à §4 e
elas passaram 3 despertares sem uma linha de resposta, porque nenhum papel era obrigado
a responder.

A `MESA.md` é uma tabela append-only com uma linha por pedido:

```
| ID | de | para | pedido | aberto em | prazo | resposta | fechado em |
```

**Contrato, e ele é curto:**

1. **Qualquer papel pode PERGUNTAR** a qualquer outro. Perguntar é barato e sempre
   legítimo.
2. **Só o destinatário responde.** Responder por outro é invadir papel.
3. **Silêncio não é resposta.** O destinatário responde no primeiro despertar em que
   estiver livre, ou escreve **por que ainda não** — as duas fecham a obrigação daquele
   despertar; não escrever nada, não.
4. **Prazo em despertares do destinatário**, não em horas: `2 despertares` para pedido
   barato, `5` para o que depende de ciclo de lab. Vencido, a linha entra
   automaticamente na pauta do relator.
5. **A MESA não carrega decisão.** Ela carrega pergunta, resposta e encomenda. Toda
   decisão continua no artefato dela: `ROADMAP` (destino de OP), proposta (tese),
   veredito (resultado), `PAUTA-DO-DONO.md` (o que é do dono).
6. **Teto:** 12 linhas abertas. Acima disso, ninguém abre nova — fecha-se antes. Fila
   que cresce sem fechar é o mesmo defeito que a §4 tinha.

---

## 3. SONDA — encomenda barata de verificação (`_governanca/sondas/`)

**O destravamento principal desta reforma.** Hoje a decisão mais comum do curador é
"manter pendente com nota" — 3 das 7 —, e em pelo menos um caso (`OP-038`) o que
faltava era conferir **em papel** uma rota elementar, custo zero de computação, que
ninguém conferiu em 3 despertares porque **não havia quem encomendar**.

Uma **sonda** é uma verificação pequena e pré-registrada que responde a uma pergunta de
**roteamento** — *"esta OP merece lab?"* —, nunca a uma pergunta de pesquisa.

| campo | obrigatório |
|---|---|
| pergunta | uma só, com resposta binária ou numérica |
| critério de morte | *"a OP se descarta se ___"* |
| custo declarado | ≤ 1 despertar do executor |
| faixas | **nenhuma faixa limpa pode ser tocada** |
| saída | `_governanca/sondas/S-NNN-*.md`, ≤ 1 página |

**Quem encomenda:** curador e batedor (o diretor não precisa — ele tem briefing).
**Quem executa:** o executor, com a mesma prioridade de uma tarefa de lab.
**Onde roda:** `_governanca/sondas/`, **nunca dentro de um lab** — é assim que o
guardrail "o curador não toca em lab" continua intacto.

**Três proibições que fazem a sonda ser sonda e não pesquisa clandestina:**

1. **Sonda não promove nada.** Resultado de sonda não vira claim, não entra no
   `REGISTRY`, não vira `avancos.md`. Se uma sonda achar algo promovível, isso é
   exatamente o gatilho para **criar lab ou encaminhar a um** — jamais para promover.
2. **Sonda não toca faixa limpa.** Faixa limpa é recurso não renovável e pertence aos
   labs.
3. **Sonda não substitui exploração.** Se a resposta exigir mais que um despertar, ela
   não é sonda: é briefing, e briefing é do diretor dentro de um lab.

---

## 4. Fila tipada — o `ROADMAP` §1 é fila de PESQUISA

Duas das sete decisões do curador foram gastas em itens que **não eram propostas de
pesquisa**: `OP-045` (defeito entre a constituição e o §28) e `OP-049` (citação errada
num claim). Ambos reais e importantes — e nenhum deles poderia virar lab, por
construção. Fila que mistura tipos gasta o decisor no tipo errado.

**A partir de agora, quem registra também TIPA:**

| tipo | o que é | onde se registra | quem resolve |
|---|---|---|---|
| `pesquisa` | pergunta sobre o objeto de estudo | `ROADMAP.md` §1 | curador |
| `defeito` | erro em ferramenta, norma, script ou processo | `_governanca/DEFEITOS.md` | relator → dono |
| `registro` | claim mal citado, escopo errado, hipótese sem intervalo | `_governanca/DEFEITOS.md` | lab de origem, via Proposta (§41) → dono |

**Regra de ouro da tipagem:** *se o desfecho ideal for uma edição em documento do
projeto, não é `pesquisa`.* Pesquisa produz conhecimento novo sobre o objeto; as outras
duas produzem correção.

**Não renumere nem restruture o `ROADMAP`.** As OPs de tipo `defeito`/`registro` que já
estão em §1 (`OP-045`, `OP-049`, `OP-051`, `OP-052`) **ficam onde estão**; o relator as
varre e as leva à pauta. Só as **novas** vão para `DEFEITOS.md`. Motivo: o
`detectar-contradicoes.js` identifica seção por regex de um dígito e há referências à
numeração em vários documentos.

---

## 5. Posse do objeto é CONTINGENTE, não permanente

O bloqueio "não crio lab sobre objeto de lab inscrito" (critério 3b do curador) existe
para não forkar o núcleo de um lab **que está trabalhando aquilo**. Ele **não** é
propriedade eterna do objeto.

**A posse se extingue por qualquer um destes eventos, todos verificáveis:**

1. o lab dono **arquiva a linha** (nota com `## Desfecho: arquivada`, ou `LABS-INSCRITOS.md`
   registrando a linha como arquivada);
2. o lab dono é **encerrado** ou sai de `LABS-INSCRITOS.md`;
3. **duas recusas escritas** na §4 (contrato já existente);
4. o objeto passa **90 dias** sem nenhum ciclo do lab dono que o toque.

Extinta a posse, o critério 3 está **documentadamente resolvido** e os destinos (a),
(c) e (d) voltam à mesa para aquela OP. Quem constata é o curador, no Passo 1c.

**Caso real que motivou a regra:** o `IPR` arquivou a linha `δ_k` em 03/ago (`N-008`,
desfecho C pré-registrado, negativo limpo). As três OPs daquela linha — `OP-037` (§1),
`OP-040` e `OP-041` (§4) — ficaram com o bloqueio de posse **de pé sobre um dono que
já tinha largado o objeto**.

---

## 6. Preflight — regra de bloqueio, idêntica para todos

```bash
npm run research:preflight
```

Da raiz do projeto. Encadeia e **para no primeiro que falhar**:

| passo | o que faz |
|---|---|
| `research:registry` | valida diretamente a fonte canônica `REGISTRY.md` (sem espelho SQLite) |
| `research:operacao` | verifica ledgers, snapshots derivados e reservas de OP |
| `research:audit` | integridade do **brain** (§40) |
| `research:verificar` | coerência do **loop** |
| `research:contradicoes` | **as fontes concordam entre si?** |

A validação dos arquivos vem primeiro porque não existe mais índice persistente:
o dado consultado é exatamente o dado versionado.

**Falhou (exit ≠ 0): não delegue, não execute, não crie lab, não mova OP.** Corrija ou
registre o impedimento e encerre. Foi com fontes discordantes que `c₆` passou por
"confirmada" cinco vezes.

**Falha de ambiente ≠ falha de conteúdo.** Se o preflight cair por lease de arquivo,
processo concorrente ou I/O (ex.: lock operacional ocupado), **reexecute uma vez**. Se
passar, siga e **registre as duas execuções**. Se persistir, é impedimento: registre e
encerre. Nunca contorne o passo que falhou.

**Quem roda:** diretor e curador sempre; batedor sempre; executor **só quando achou
tarefa** (ele é o papel barato); relator sempre.

---

## 7. Portão do brain — antes de qualquer briefing, proposta, OP ou lab

Três arquivos, ~36 KB no total — não há desculpa de custo:

1. `brain/.research/STATE.md` (70 linhas) — snapshot do projeto;
2. `brain/.research/RETRACTIONS.md` (21 linhas) — **as 13 retratações**;
3. `brain/REGISTRY.md` (284 linhas) — os claims `C-NNN`.

- tema toca claim **RETRATADO** → não reutilize; a linha está morta antes de nascer;
- tema toca claim **CONFIRMADO** → não re-pesquise; se o valor for revalidar, diga
  "validação numérica de `C-NNN`", nunca descoberta;
- tema **não aparece** → registre isso também. Ausência de precedente **não** prova
  originalidade (§17), mas registrar mostra que você olhou.

**Busque por constante e termo técnico exato, não por tema** (`LT-008`). Foi busca por
tema que fez o `STV` tratar como inédita uma cadeia algebricamente idêntica a `C-075`,
por ~2 meses.

Em divergência entre `ROADMAP` e `REGISTRY` sobre o que já foi validado, **prevalece a
leitura conservadora** — a que NÃO promove.

---

## 8. Obrigações do `AGENTS.md` que valem em todo papel

- **§30 ground truth primeiro** — todo programa novo começa verificando tabela conhecida
  (`π(10⁶)=78498`, `π(10⁷)=664579`, `π(10⁸)=5761455`), e imprime a verificação.
- **§27 controles** — toda medição de dependência exige ≥2 de 3: shuffle preservando a
  marginal, jitter `σ=0.1`, sensibilidade a binning. Colapsou em qualquer um: **artefato**.
- **§28 aleatório reprodutível** — ≥20 seeds, reportando `⟨θ⟩ ± σ` mais min e max.
  ⚠️ **Piso não é licença:** com `M` realizações o percentil empírico mais extremo
  resolvível é `1 − 1/M`; com 20, isso é **p95**, e o Artigo 3.2 pede **p99**. Ver
  `OP-045` — está na pauta do dono.
- **§44 gate de tautologia** — fórmula fechada deve ser avaliada **fora do domínio**.
  Se continuar valendo, é identidade formal sem conteúdo aritmético. **Erro
  out-of-sample baixo NÃO protege contra isso** (`R-13`: 5 predições cegas com erro
  zero, retratada).
- **§43 rastreabilidade** — todo número nomeia (a) o script que o gera e (b) a
  quantidade exata. Número sem fonte regenerável é **não-verificado**.
- **§15 transferência** — todo ciclo com resultado responde por escrito: *"a estrutura
  abstrata disto se aplica a outro lab?"*. Se sim, entra em `LICOES-TRANSFERIVEIS.md`.

---

## 9. Limites duros — valem para todo papel, sem exceção

- nunca editar `_governanca/constituicao.md` nem `_governanca/orcamento.md`;
- nunca inserir nada em `brain/` sem Proposta e aprovação explícita do dono (§41). A
  **única** escrita de agente no `brain/` é o `ROADMAP.md`, nas formas previstas por
  papel. `REGISTRY.md`, `STATE.md` e arquivos de conhecimento são vedados;
- **nunca propor redação de claim** fora do canal de Proposta do lab que apurou. Nem o
  curador nem o relator escrevem "troque X por Y no `REGISTRY`" — eles **relatam** o
  que o lab apurou e o dono decide;
- nunca reinterpretar, atenuar ou recortar veredito (Artigo 2.3);
- nunca tocar lab fora de `LABS-INSCRITOS.md`;
- nunca inscrever lab no loop — só o dono;
- em ambiguidade sobre contadores ou estado, preferir a leitura **conservadora**: a que
  leva mais cedo à supervisão do dono, nunca a que adia.
