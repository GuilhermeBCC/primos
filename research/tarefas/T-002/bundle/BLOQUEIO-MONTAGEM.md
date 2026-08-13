---
id: T-002-bloqueio-montagem-01
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: agente-1 (montador-contexto)
criado_em: 2026-08-12
atualizado_em: 2026-08-12
tarefa_id: T-002
papel: montador-contexto
---

# T-002 — montagem bloqueada por conflito de autoridade de escrita

Conforme `research/governanca/papeis/montador-contexto.md` §5: "Fonte crítica ausente, hash
divergente, conflito de propriedade ou referência não resolvida bloqueiam a montagem.
Registre o conflito explicitamente; não o omita para tornar a tarefa executável." O conflito
aqui não é de fonte nem de propriedade — é de **autoridade**: a `Ferramenta` que a própria
tarefa manda usar não pode ser operada por nenhum papel do fluxo sem violar a restrição de
escrita desse papel. Registrado como `OP-017`; nenhum bundle foi congelado (`arquivos/`,
`contexto.md`, `manifesto.md`, `prova-contexto.md`, `instrucoes.md` — nada foi escrito).

## 1. O que a montagem confirmou, até o ponto do bloqueio

**Resolução de propriedade (papel §1).** Busquei `curvas_elipticas_schoof` e
`labs/curvas_elipticas_schoof` em `research/migracao/propriedade.md`: nenhuma entrada.
Todos os 15 documentos do lab (13 `sim` + 2 `talvez` em
`research/migracao/inventario-bruto/labs-curvas-schoof.jsonl`) permanecem `legado`,
autoritativos em `obsidian/`. Sem dual-write: livres para preparar.

**Portão de precedência (papel §2).** Os claims citados pelos 15 documentos —
`C-106`, `C-107`, `C-108`, `C-010`, `C-012`, `C-019`, `C-076` (todos ✅ em
`obsidian/brain/REGISTRY.md`), `R-09`/`R-10` (retratações confirmadas em
`obsidian/brain/.research/RETRACTIONS.md`, e explicadas pelo próprio `C-108`), e `OP-029`
(fechada em 03/ago em `obsidian/brain/ROADMAP.md`, ambas cláusulas entregues) — já estão
todos julgados em outro lugar. Nenhum tema desta linhagem é inédito; o bundle, se montado,
citaria isso lado a lado para que quem separar "o que caiu do que sobreviveu" (a moldura da
tarefa: "CM/Ressonador ativa e M2-EC retratada e reaberta sob outro nome") não repita a
busca. Duas oportunidades abertas e não relacionadas a este batch de 15 arquivos seguem
vivas no lab (`OP-047`, `OP-048`, sobre `codigo/conjectura_ressonador.js`) — fora do escopo
`sim`/`talvez` desta tarefa, citadas aqui só para não desaparecerem de vista.

**Medição do corpus.** 13 `sim` (114.905 bytes) + 2 `talvez` (8.309 bytes) = 123.214 bytes,
casando exatamente com o objetivo da tarefa ("13 marcados migrar=sim e 2 marcados talvez").
Bem abaixo do limite de 1.000.000 bytes — ao contrário de `T-001` (`OP-016`), o tamanho não
bloqueia esta tarefa.

## 2. O que gerou o bloqueio: a ferramenta não cabe em nenhum papel

A `Ferramenta` que a tarefa manda usar, `node research/ferramentas/preparar-linhagem.js
--prefixo SCH --lista <jsonl>` (prefixo `SCH`, confirmado em uso em
`obsidian/brain/ROADMAP.md` OP-029/OP-047/OP-048/OP-052, que já citam este lab como
`SCH`/`SCH-N-001`), escreve diretamente em `research/linhagens/sch/` e faz
`fs.writeFileSync` em `research/migracao/propriedade.md` — sem qualquer flag de destino
alternativo (`preparar-linhagem.js` linhas 168-169, 142-154). Isso é escrita fora de
qualquer `outbox/`.

`research/governanca/papeis/agente-cientifico.md` — o único papel candidato a executar
mecânica de migração, por eliminação dos outros 6 — proíbe isso sem exceção (§10: "escrever
fora da `outbox/`"), e a proibição não é só textual: `montar-contexto.js#validateOutboxWrite`
resolve **toda** escrita declarada na allowlist da outbox para dentro de
`<tarefa>/outbox/`, não importa o caminho que o manifesto liste. Não existe combinação de
manifesto que faça a ferramenta escrever em `outbox/` — ela ignora o bundle inteiramente e
opera sobre a árvore viva do repositório.

A própria ferramenta atribui seu histórico ao papel `"arquiteto"` (hardcoded, linha 133) —
que não é um dos 7 papéis do fluxo. É a mesma atribuição usada nas três linhagens já
preparadas antes desta rodada: `research/linhagens/ctb/CTB-N-001.log.md` registra
`papel: arquiteto | origem: piloto de migracao da linhagem CTB, 05/ago`, isto é, executada
fora do fluxo `T-NNN` (que só passou a existir em 11/ago). Nenhuma linhagem foi preparada até
hoje **dentro** do fluxo de tarefas/outbox — não há precedente de que isto funcione sob a
restrição do `agente-cientifico`.

Se eu montasse o bundle como se `agente-cientifico` fosse o executor e mandasse rodar a
ferramenta como a tarefa descreve, estaria produzindo instrução que o próprio papel do
executor recusa cumprir sem violar seu `Nunca` — a mesma classe de desperdício de rodada que
`DESPERTAR.md` §5.5 pede para não deixar acontecer duas vezes.

## 3. Estado em que este ator deixa a tarefa

Registrado `OP-017` (tipo `defeito`, origem `T-002`), descrevendo o conflito e as duas rotas
plausíveis de conserto (dar à ferramenta um destino redirecionável para `outbox/` com a
escrita real em `propriedade.md` movida para o `revisor-integrador`; ou declarar "migrar
linhagem" trabalho de `arquiteto`/dono fora do fluxo `T-NNN`, cancelando `T-002`..`T-007`
como mal-formadas para o fluxo de agentes). `OP-017` também vale para `T-003`..`T-007`
("Migrar a linhagem X"): todas citam a mesma ferramenta pelo mesmo mecanismo, e qualquer
montador que pegar uma delas bate na mesma parede.

Transição `montando_contexto → bloqueada`, citando `OP-017`. Nenhum `manifesto.md`/
`contexto.md`/`prova-contexto.md`/`instrucoes.md`/`papel.md` foi criado — a tarefa **não**
está pronta para `contexto_pronto`, e não deve avançar até que `OP-017` seja decidida por
quem tem autoridade normativa sobre isto.

Nenhuma escrita em `obsidian/`. Nenhum claim promovido. Nenhuma outra tarefa tocada nesta
rodada.
