---
id: research.protocolo.claim-nativo.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Claim nativo — criar claim que não nasceu do legado

Este protocolo é o único rito para um claim que **não tem linha no `REGISTRY` legado**. O único
rito de entrada que existia, [[research/governanca/protocolos/migracao-entidade.md]], trata
entidade que já está no legado, e continua sendo o único para ela. Os dois não se misturam: um
dossiê que tem `legado_id` é migração; um que não tem é nativo.

Ele só **acrescenta** passos. Nenhuma das quatro condições de `AGENTS.md` §2.5 é dispensada ou
reescrita aqui, e a conferência de propriedade de [[research/migracao/propriedade.md]] não muda.
Este arquivo é norma de governança (nível 2, [[research/governanca/PAPEIS.md]] §7, que fixa nível
3 para `AGENTS.md`, `escalada-ao-dono.md` §1 e `DEC-009` e nível 2 para o resto de
`research/governanca/`): mudá-lo exige tarefa com critério de morte, parecer de mérito e
conformidade, como qualquer protocolo. **Este protocolo, a guarda do §11 e o conserto de
`projetar.js` entram no mesmo ato de instalação**: sem a guarda, o §10 seria promessa sem código.

## 1. O que é um claim nativo, e como se lista

Claim nativo é o dossiê `research/evidencias/brain/C-NNN/evidencia.md` **sem** o campo
`legado_id`. Para listar:

```bash
grep -L -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md
```

Medido em 2026-11-24 (GNU grep 3.0): 76 dossiês `C-*`, 76 com `legado_id`, **0** nativos. O
controle positivo da mesma varredura (`grep -l -E '^legado_id:' …`) reencontra os 76. A saída
vazia do primeiro comando é o estado de hoje, não uma ausência a ser tomada como garantia: conte
o denominador sempre. Esta listagem **é** o registro dos nativos; não existe segundo ledger.
`legado_id` não é salvo-conduto: a guarda do §11 (K1) reprova dossiê cujo `legado_id` difere da
pasta ou cujo ID não está no `REGISTRY` legado nem em `propriedade.md`.

## 2. Raiz e ID

- **Raiz:** `research/evidencias/brain/`. Quatro ferramentas trazem o caminho escrito no código
  (`git grep -n -E 'evidencias/brain' -- research/ferramentas` acha `migrar.js`, `projetar.js`,
  `projetar-espinha.js` e `sobrepor-nota.js`, esta na allowlist de dossiê), e a rota
  `/api/brain/claims/(C-\d+)/doc` de `brain.js` só atende ID no formato `C-NNN`; outra raiz ou
  outro prefixo seria mudança de ferramenta, que o rito não precisa.
- **Namespace:** o mesmo `C-NNN`, continuando a numeração. A origem do claim se reconhece pela
  **ausência** de `legado_id`, não pelo prefixo. A única colisão possível é com um claim do
  `REGISTRY` legado, e ela é conferida no passo 6 e excluída: o `REGISTRY` tem 80 claims, o maior
  é `C-112`, e `git log -1 -- fontes-legadas/brain/REGISTRY.md` devolve o commit `e11181c3` de
  2026-08-26: nenhum commit posterior altera o arquivo, e a pasta que o escrevia (`legacy/`) saiu
  do repositório nesse dia (`AGENTS.md` §4).
- **Quem atribui, sem colisão:** o integrador que cria, e só ele, **reservando a pasta**. O ID é
  `max(C-NNN em research/evidencias/brain/, C-NNN no REGISTRY) + 1`, e a reserva é um `mkdir`
  **sem `-p`**: se a pasta já existe, o `mkdir` falha e outro ator tomou o número — recalcule. No
  Windows PowerShell 5.1, `New-Item -ItemType Directory` e `mkdir` **também falham** quando a
  pasta existe (medido por `RC-T-300`); só `-Force` os torna idempotentes, e por isso `-Force`
  e `mkdir -p` são **proibidos** na reserva.
  **Escopo da reserva:** vale para **uma árvore de trabalho**. Duas worktrees ou clones
  distintos não se enxergam, e o `mkdir` de cada um tem sucesso com o mesmo número; a colisão só
  aparece no merge. O rito não resolve isso — hoje há uma árvore. Pasta **vazia órfã** (reservada
  e não preenchida) é removida ou reutilizada **no mesmo ato**, nunca deixada para o ator seguinte.
- **Hoje o próximo é `C-113`**, e só vale se os comandos do passo 6 disserem o mesmo no instante
  da criação.

## 3. Propriedade — não há linha em `propriedade.md`

O dossiê nativo **não** ganha linha em `research/migracao/propriedade.md`. Três razões medidas
(`research/tarefas/T-300/outbox/resultado.md`, §1):

1. `validateOwnership` exige `origem_legada` e `hash_legado` em **toda** fase; uma linha para claim
   nativo teria de declarar uma origem que não existe, e o conferidor aceita qualquer arquivo
   existente com hash certo — uma linha apontando o `REGISTRY` para um ID que ele não contém, ou o
   próprio dossiê para si mesmo, passa. Aceitar o que o conferidor aceita seria **declarar origem
   legada falsa**: justamente o dual-write que a propriedade existe para impedir.
2. Na fase `migrada`, com o dossiê como a própria origem, cada acréscimo legítimo ao dossiê
   mudaria o hash e reprovaria o portão (`origem legada mudou depois do hash registrado`).
3. **`C-020` não é precedente de nativo.** Ele tem `legado_id: C-020` e linha no `REGISTRY`
   (`grep -c -E '^\| C-020 ' fontes-legadas/brain/REGISTRY.md` → 1), e não tem linha em
   `propriedade.md` (→ 0): é uma **anomalia conhecida** (`OP-007`, `T-175`), isto é, claim
   legado cuja linha de propriedade nunca foi criada. Não use `C-020` como modelo; a guarda do §11
   trata a ausência de linha com `legado_id` ausente do `REGISTRY` como achado (K1).

O que declara a autoridade é o próprio dossiê (`origem_claim: nativa` no cabeçalho) e a
**exclusão ativa** do passo 6: o ID não está no `REGISTRY` e não está em `propriedade.md`. Quem
quiser dar linha de propriedade a nativo no futuro precisa mudar `propriedade.js`, que é decisão
de norma e não deste rito.

Efeitos medidos, que o rito aceita e declara:

- O nativo **não aparece** em `fronteiras.md` e `objetivos.md` de `projetar-espinha.js`, as
  projeções que alimentam o planejador e o diretor (`RC-T-300` achado 5): `projetar-espinha.js` só lê dossiê com linha em
  `propriedade.md` e seção `Estado legado`. O claim existe e não é visto por quem decide a fila;
  ver o nativo exige ler `graph.json`/`index.md` ou listar com o comando do §1.
- Ele **entra** em `graph.json` e `index.md` de `projetar.js` como `so_research` (e, sem o conserto
  de uma linha de `projetar.diff.txt`, derruba `renderHtml`).
- `validateCriticalReviews` (`validar.js`) só confere entidade com linha em `propriedade.md`, então
  **não alcança** o nativo: parecer `bloqueante` aberto contra ele só é conferido por
  `revisao-critica.js bloqueios`, a cada promoção.
- Os campos `origem_claim`, `tarefa_origem`, `parecer_merito`, `conformidade_evento`,
  `ator_executor`, `ator_critico`, `ator_criacao` e `rascunho_sha256` não estão em
  `research/schemas/`: a lacuna de schema fica registrada como oportunidade, e a guarda do §11 é
  hoje a única que os lê.
- **Nota de 2026-11-27 (T-304):** os oito campos agora têm contrato em
  [[research/schemas/evidencia.schema.md]] (seção condicional a `origem_claim: nativa`, `OP-1006`);
  `projetar.js` não imprime mais `null` para o nativo em `index.html` (`OP-1005`); e
  `projetar-espinha.js` **lista** o nativo, sem escopo, numa seção própria de `fronteiras.md` e de
  `objetivos.md` (o parágrafo sobre `projetar-espinha.js` acima descreve o estado anterior a esta
  nota: o nativo continua sem fronteira e sem linha de `propriedade.md`, mas deixou de ser invisível
  a quem decide a fila).

## 4. Quem cria, e quando

**O `revisor-integrador`**, em ato posterior à aceitação da entrega e distinto dela. O ator que
cria (`ator_criacao`) é diferente do executor **e** do crítico — as mesmas exclusões da
condição 4. Dois momentos, e o primeiro **não cria claim**:

1. **Candidato.** A tarefa que produz o resultado entrega, na `outbox/`, `evidencia.md` no molde
   do §9, com `<N>` no lugar do ID (o executor não escolhe ID e não escreve em
   `research/evidencias/`). O parecer de mérito cobre o enunciado **e a classificação** e declara
   a entrega *candidato a claim nativo*. O integrador aceita (`accept_delivery`) e nomeia, no
   `--reason`, as quatro condições (§5). Isto certifica a barra naquele dia; não cria nada.
2. **Criação.** Passos do §6, que **reconferem** as condições no instante da criação.

## 5. As quatro condições, nomeadas por evento ou parecer

Cada uma aparece no dossiê (campo do cabeçalho) e na entrada 1 do histórico, com o comando:

| condição de `AGENTS.md` §2.5 | prova exigida | onde fica registrada |
|---|---|---|
| 1. artefato regenerável | script + comando + saída reexecutados pelo criador; `sha256` (LF) do código e da saída iguais aos declarados | seção `Proveniência e reprodução` e histórico |
| 2. nenhum parecer bloqueante aberto | `node research/ferramentas/revisao-critica.js bloqueios`, **no instante da criação**, com denominador (a linha final `N entidade(s) bloqueada(s)`), controle positivo (um alvo bloqueado conhecido aparece na saída) e a conferência de que nenhuma chave é a tarefa de origem nem as de que ela depende | histórico |
| 3. parecer de mérito de ator distinto | `parecer_merito: RC-T-X`, com `alvo_entidade: T-X`, ator ≠ executor ≠ criador, e cobrindo a classificação | `parecer_merito`, `ator_critico` |
| 4. conformidade | o evento de `accept_delivery` do integrador, ator ≠ crítico e ≠ executor | `conformidade_evento`, `ator_criacao` |

## 6. Passos da criação

Todos os comandos na raiz do repositório. Ausência é sempre afirmada com motor, denominador e
controle (`AGENTS.md` §2.10): `grep` é GNU grep 3.0 e **nunca** com `-i` e `-F` juntos.

1. Reconfira a condição 1: reexecute o script do artefato e compare `sha256` (LF) do código e da
   saída com os declarados.
2. Reconfira a condição 2 (tabela do §5). Parecer `bloqueante` aberto contra a tarefa de origem
   ou contra uma tarefa de que ela depende: **pare**.
3. Reconfira as condições 3 e 4: o parecer e o evento existem, os três atores são distintos, e
   nenhum achado `maior` ou `bloqueante` do parecer está aberto. Confira o evento de aceite por
   `node research/ferramentas/tarefas.js verify --root research/tarefas --id <T-X>`: a saída tem
   de ser `status concluida` com o denominador `events N`; cadeia adulterada sai como
   `EVENT_CHAIN_CORRUPT` (`RC-T-300-r2` achado 4). Isto é condição da criação, não do preflight.
4. Confira o rigor (§8): `R0`, `R1` e `R2` **não entram**; só `R3` e `R4`. Candidato abaixo de
   `R3` **para aqui**: fica na `outbox/` (ou em estudo) e não ganha ID nem pasta.
5. Calcule o ID e **reserve a pasta**:
   ```bash
   ls research/evidencias/brain | grep -E '^C-[0-9]+$' | sed 's/^C-//' | sort -n | tail -1
   grep -o -E '^\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md | sed -E 's/^\| C-([0-9]+) $/\1/' | sort -n | tail -1
   grep -c -E '^\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md
   mkdir research/evidencias/brain/C-<N>
   ```
   O terceiro comando é o denominador do segundo (80 hoje). Se o `mkdir` falhar, recalcule.
6. Exclua o dual-write — as duas saídas têm de ser **zero**, e o controle positivo é o mesmo
   comando com `C-112`, que tem de dar 1 em cada arquivo:
   ```bash
   grep -c -E '^\| C-<N> ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md
   grep -c -E '^\| C-112 ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md
   ```
7. Grave `research/evidencias/brain/C-<N>/evidencia.md` a partir de `outbox/evidencia.md`
   (bytes da `outbox/`), aplicando **somente** as edições do §7. Preencha `rascunho_sha256` com
   o `sha256` (LF) do `outbox/evidencia.md` antes de editar.
8. Crie o histórico no mesmo ato:
   ```bash
   node research/ferramentas/historico.js criar research/evidencias/brain/C-<N>/evidencia.md \
     --papel revisor-integrador --origem "T-X (RC-T-X); ator_criacao <ator>" \
     --motivo "<causa: claim nativo criado porque as condicoes 1 a 4 conferem, com os comandos do passo 1 a 3; ID reservado pelo passo 5; edicoes do passo 7 listadas com achado>"
   ```
   O `motivo` cita o comando e a saída de cada condição e lista cada edição do §7(2) com o
   achado que a ditou. `"atualiza documento"` não é motivo.
9. `npm run research:preflight` tem de passar. Se falhar por algo que **este ato** produziu,
   conserte; se não houver conserto, remova **somente** a pasta criada por este ato e registre
   por oportunidade (`oportunidades.md`). Falha que já existia antes do ato não é do ato.
10. Fechamento: a oportunidade de origem se move como o papel do integrador manda (item 10).

## 7. O que se pode e o que não se pode mudar na criação

Permitido, e só isto:

1. **Mecânico:** `id`, `alvo` e `relacoes.apoia` (âncora do próprio dossiê), título, bloco
   `[!afirmacao]` com o block ID, `estado_documental`, e os campos de proveniência do molde.
2. **Conserto ditado pelo parecer:** achado `menor` cujo **Menor conserto** está escrito no
   parecer. Cada edição cita o achado (`RC-T-X achado N`) na entrada de histórico. Achado
   `maior` ou `bloqueante`: não se edita, **devolve-se** (nova entrega, novo parecer).
3. **Seção de criação** acrescentada ao fim de `Proveniência e reprodução`.

Proibido: qualquer mudança em enunciado, escopo, números, `tipo_enunciado`, `estado_epistemico`,
`rigor`, `originalidade` ou `modo_sustentacao` (isso é julgamento do crítico, e o integrador não
refaz o mérito: `revisor-integrador.md` §11). O `rascunho_sha256` e o `digest_depois` da entrada 1
deixam o diff antes/depois reproduzível por qualquer um.

## 8. Rigor e estado documental

`revisor-integrador.md` §5 (linha "É proibido integrar R0/R1/R2 na superfície canônica, mesmo com
red team completo"): **R0, R1 e R2 não entram em `research/evidencias/brain/`**, em nenhum
`estado_documental` — `rascunho` não tira o dossiê da superfície (medido: dossiê em `rascunho` passa
`validar.js` e aparece como `so_research` em `graph.json`). Só **R3 e R4** nascem, com
`estado_documental: ativo`. Candidato R2 permanece na `outbox/` ou em estudo. Se R2 pode ter
dossiê-rascunho em `brain/` é **pergunta aberta** (`OP-1002`), não regra deste rito; este
protocolo não abre esse canal. Passar de `em_revisao` a `ativo` é **promoção** e paga a barra
inteira de novo. `originalidade` nasce `nao_avaliada` e só decisão humana, após busca de
precedência, a muda. A regra vale para claim **nativo**; dossiê legado já em `brain/` (muitos R2,
fase `preparada`) segue sob `migracao-entidade.md`.

## 9. Molde do cabeçalho

```yaml
---
id: EVD-A-BRAIN-C-<N>
tipo_documento: evidencia.dossie
estado_documental: ativo          # so R3/R4 entram (§8)
autoria: Guilherme Farias Lima
criado_em: AAAA-MM-DD
atualizado_em: AAAA-MM-DD
alvo: "[[research/evidencias/brain/C-<N>/evidencia.md#^A-BRAIN-C-<N>]]"
tipo_enunciado: <valor canonico>
estado_epistemico: <valor canonico>
rigor: <R3|R4>
originalidade: nao_avaliada
modo_sustentacao: [<valores canonicos>]
origem_claim: nativa
tarefa_origem: T-X
parecer_merito: RC-T-X
conformidade_evento: research/tarefas/T-X/eventos/NNNNNN-tarefa-transicao.md
ator_executor: <ator>
ator_critico: <ator>
ator_criacao: <ator>
rascunho_sha256: <sha256 (LF) de outbox/evidencia.md antes das edicoes>
relacoes:
  apoia:
    - "[[research/evidencias/brain/C-<N>/evidencia.md#^A-BRAIN-C-<N>]]"
---
```

O corpo segue [[research/schemas/evidencia.schema.md]] (sete seções obrigatórias) e abre com o
bloco de afirmação, que é o callout `[!afirmacao]` do Obsidian (citação com `>` na frente),
com o título `A-BRAIN-C-<N> — <tipo_enunciado>` e terminado em `^A-BRAIN-C-<N>`. A linha não é
escrita aqui na forma literal porque o `validar.js` a tomaria por afirmação real e reprovaria
este protocolo por falta de dossiê; o modelo é o de qualquer dossiê de `research/evidencias/brain/`.
O dossiê **não** carrega `legado_id` nem seção `Estado legado`: não há legado a transcrever.

## 10. O que o rito não faz

- Não cria a linha de `propriedade.md`, não migra, não promove, não declara originalidade.
- Não dispensa nem substitui nenhuma das quatro condições; um dossiê nativo criado fora deste
  rito não passa a barra por existir em `brain/`, e o preflight o reprova se lhe faltar a
  proveniência do §9 (§11). O que a guarda não alcança é falsificação coerente (§11, último
  parágrafo).
- Não abre canal para R2 em `brain/` (`OP-1002`).
- Não resolve retratação de claim nativo: retratação continua sendo mudança na superfície e paga
  a barra do §2.5.
- Número já visto por preflight verde não se reusa: conserto de claim criado é nova entrada no
  histórico, e desistência é retratação, não remoção.

## 11. Guarda de código (obrigatória, instalada com este protocolo)

`research/ferramentas/guardas-superficie.js` carrega a guarda `(d) claims nativos`, e **o
preflight confere** (`npm run research:preflight` roda `guardas-superficie.js` depois de
`validar.js`). Ela reprova:

- dossiê sem `legado_id` a que falte qualquer campo do §9, com `origem_claim` diferente de
  `nativa`, `id`/`alvo`/block ID fora do padrão, ID no `REGISTRY` ou em `propriedade.md`, ou
  `rigor` diferente de `R3`/`R4` em **qualquer** `estado_documental`;
- **K1:** dossiê com `legado_id` diferente da pasta, ou cujo ID não está no `REGISTRY` nem em
  `propriedade.md` (nativo disfarçado de legado);
- **K2:** `conformidade_evento` que não exista, que não esteja em `research/tarefas/<tarefa_origem>/eventos/`,
  cujo `estado_destino` não seja `concluida` ou cujo `tarefa_id` não seja `tarefa_origem` (o evento de
  criação da tarefa não serve);
- parecer inexistente ou com `alvo_entidade` diferente da tarefa, e três atores não distintos.
- **Nota de 2026-11-27 (T-304, `OP-1008`):** a guarda passou a **cruzar atores**, não só comparar
  três campos de texto livre do dossiê: (i) o `ator` do parecer apontado por `parecer_merito` tem de
  ser `ator_critico`, e isso vale para **todo** parecer de mesmo `id` e alvo (medido: nenhum `id`
  de parecer se repete hoje, 0 repetidos em 383 ids distintos, `git grep -h -E "^id: RC-" -- research/revisoes ":!*.log.md" | sort | uniq -d`); (ii) o `ator` do evento `conformidade_evento` tem de existir e ser distinto de
  `ator_executor` e de `ator_critico`. Não se exige que seja igual a `ator_criacao`: o §5 pede só
  a distinção. Parecer ou evento sem campo `ator` reprova, porque não há ator a cruzar. Cada
  conferência tem teste em `research/testes/claims-nativos.test.js`, com o controle de que o
  fixture conforme passa limpo. Os oito campos passaram a exigir **texto não vazio** (chave sem
  valor, lista ou objeto reprovam). **Limite declarado:** o `ator` é comparado como texto cru,
  sem normalizar caixa nem tipo; `ator: Exec-A` ou uma lista num evento **forjado** escapam do
  cruzamento. O evento de aceite real é gerado pelo sistema com `ator` escalar, e a falsificação
  coerente já é o limite deste parágrafo.

Cada regra tem teste (`research/testes/claims-nativos.test.js`, saído de
`outbox/codigo/teste-claims-nativos.js`), inclusive o controle **K3**: o fixture conforme passa
limpo com 1 nativo contado, o que prova que K1 e K2 reprovam pela regra e não por fixture quebrado.

A guarda confere **presença e coerência** do que o §9 manda escrever, **não a verdade** dele: um
agente que forje um evento `concluida` de outra tarefa com `tarefa_id` certo, ou invente um
parecer com o `alvo_entidade` certo, passa; o mérito continua do parecer e a conformidade do
integrador. Ela fecha a edição silenciosa e a omissão, não a falsificação.
