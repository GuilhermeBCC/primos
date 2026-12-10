---
id: research.schemas.evidencia.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-12-08
---

# Schema canônico de dossiê de evidência

**Autor intelectual:** Guilherme Farias Lima

Aplicável a `tipo_documento: evidencia.dossie`.

## Front matter obrigatório

```yaml
---
id: EVD-<namespace>-<número>
tipo_documento: evidencia.dossie
estado_documental: <rascunho|em_revisao|ativo|final|substituido|arquivado>
autoria: Guilherme Farias Lima
alvo: <ID do enunciado>
tipo_enunciado: <valor canônico>
estado_epistemico: <valor canônico>
rigor: <R0-R4>
originalidade: <valor canônico>
modo_sustentacao:
  - <valor canônico>
relacoes:
  apoia:
    - <localizador completo do alvo>
---
```

## Seções obrigatórias

- `## Enunciado-alvo`
- `## Escopo`
- `## Evidências`
- `## Controles e ground truth`
- `## Resultado esperado e obtido`
- `## Limitações`
- `## Proveniência e reprodução`

## Condicionais

- Evidência computacional exige código, digest/revisão, ambiente, comando, entradas,
  saída bruta e `estado_execucao`.
- Evidência estatística exige população/amostra, métrica, incerteza e os controles
  estatísticos aplicáveis.
- Benchmark exige corretude prévia, mesma entrada/configuração, tempos absolutos,
  ambiente, aquecimento e número de repetições.
- `demonstracao_formal` exige relação `demonstra` para uma `formal.prova` completa.
- `verificacao_formal` (campo **opcional**, seção seguinte) aponta a prova em Lean que `validar.js` confere.
  **Complementa e não substitui** `demonstracao_formal`: não dispensa a relação `demonstra` nem a
  `formal.prova` completa, e a exigência acima fica como está.
- `contraexemplo` exige objeto, verificador e domínio onde a afirmação é refutada.
- `hibrida` enumera cada modo componente; não substitui sua documentação.
- Ausência de precedente nunca permite `originalidade_aprovada` automaticamente.
- `origem_claim: nativa` (dossiê sem `legado_id`, criado pelo rito de
  `research/governanca/protocolos/claim-nativo.md`, citado sem Wikilink de propósito: um Wikilink daqui o tornaria fonte normativa de todo bundle e o molde do §9 dele, com `C-<N>`, reprovaria a montagem) exige, **além** do front matter acima, os oito
  campos de proveniência da seção seguinte.

## Campos de proveniência do claim nativo (condicional a `origem_claim: nativa`)

Aplicam-se **somente** ao dossiê nativo em `research/evidencias/brain/C-NNN/evidencia.md`. Dossiê com
`legado_id` não os carrega e não é conferido por eles. A coluna "conferido por" nomeia o que a guarda `(d) claims nativos`
de `research/ferramentas/guardas-superficie.js` verifica hoje (`npm run research:superficies`, parte do preflight); o que
não está ali é declarado, não prometido.

| campo | valor | conferido por (guarda `(d)`) |
|---|---|---|
| `origem_claim` | literal `nativa` | presença e igualdade com `nativa` |
| `tarefa_origem` | ID da tarefa que produziu o candidato, `T-NNN` | `research/tarefas/<tarefa_origem>/tarefa.md` existe |
| `parecer_merito` | `id` do parecer de mérito (`RC-…`) | existe parecer com esse `id` e `alvo_entidade` igual a `tarefa_origem`, e **todo** parecer com esse `id` e alvo com `ator` igual a `ator_critico` (T-304, OP-1008) |
| `conformidade_evento` | caminho do evento de aceite, `research/tarefas/<tarefa_origem>/eventos/NNNNNN-….md` | existe, está na pasta da tarefa de origem, tem `estado_destino: concluida` e `tarefa_id` igual a `tarefa_origem`, e seu `ator` existe e difere de `ator_executor` e de `ator_critico` (T-304, OP-1008) |
| `ator_executor` | ator que executou a tarefa de origem | presença; distinto de `ator_critico` e de `ator_criacao` |
| `ator_critico` | ator que assinou o parecer de mérito | presença; distinto dos outros dois; igual ao `ator` do parecer |
| `ator_criacao` | ator (`revisor-integrador`) que criou o dossiê | presença; distinto dos outros dois. **Não** é cruzado com o `ator` do evento: a guarda exige só que o evento não seja do executor nem do crítico |
| `rascunho_sha256` | `sha256` hex de 64 caracteres, com fim de linha LF, de `outbox/evidencia.md` antes das edições da criação | **somente presença**; o valor é conferido pelo integrador no passo 7 de `claim-nativo.md`, não pela guarda |

"Presença", na tabela, significa **texto não vazio** (`typeof` string e `trim()` diferente de vazio): chave sem valor ou com
lista ou objeto reprova. O `ator` do parecer e do evento é comparado como texto, sem normalizar caixa nem tipo.

A lista de oito campos é a constante `CAMPOS_NATIVOS` da guarda; mudar uma muda a outra. Nenhum destes campos faz o dossiê
passar a barra de `AGENTS.md` §2.5: a guarda confere **presença e coerência**, não a verdade deles (limite declarado em
`claim-nativo.md` §11).

## Campo opcional `verificacao_formal` (prova em Lean)

Aplica-se a `tipo_documento: evidencia.dossie`, em qualquer dossiê, nativo ou não. **Ausente, nada é conferido** (no-op:
nenhum dossiê de hoje o usa). Presente, `research/ferramentas/validar.js` (`npm run research:validate`, parte do
preflight) confere o que está **gravado**, lendo só `lean/registro.json`, `lean/verificacao.json` e o `.lean` em disco. Nunca roda
`lake`, `lean` nem processo filho: quem regenera o artefato é `npm run lean:verificar` (minutos, exige Mathlib compilado).

```yaml
verificacao_formal:
  teorema: <nome Lean do teorema, como em lean/registro.json, ex.: PrimosPaley.paley_c3>
  modulo: <módulo Lean, ex.: Primos.Paley.C3, que mora em lean/Primos/Paley/C3.lean>
```

Só estas duas chaves; outra chave, chave ausente ou valor que não é nome Lean reprova. A conferência reprova, com mensagem que
nomeia o dossiê e o motivo, se:

| # | condição | de onde sai |
|---|---|---|
| 1 | o par `teorema` + `modulo` não está em `lean/registro.json`, ou o registro o liga a um `claim` diferente do `C-NNN` do dossiê (a pasta `research/evidencias/brain/C-NNN/`) | `lean/registro.json` |
| 2 | o par não consta em `lean/verificacao.json`, ou `build_rc` não é 0, ou a entrada tem `ok` diferente de `true`, `motivos` não vazio, `claim` diferente do registro | `lean/verificacao.json` |
| 3 | `sorryAx` na lista de axiomas, ou axioma fora de `propext`, `Classical.choice`, `Quot.sound` | `lean/verificacao.json` |
| 4 | a entrada não traz `sha256_lean` (arquivo gravado antes de `T-326`: rode `npm run lean:verificar`), ou o `.lean` do módulo em disco tem outro `sha256` (mudou depois da verificação) | `lean/verificacao.json` e o `.lean` |

`sha256_lean` é o sha256 hex do arquivo que `lake build` compila (`lean/<módulo com / no lugar de .>.lean`, **não** a cópia de origem
em `research/tarefas/T-NNN/outbox/`), com `CRLF` trocado por `LF` antes do hash (`AGENTS.md` §6).

**Relação com `demonstracao_formal` e `formal.prova`.** O campo **complementa e não substitui**. Um dossiê que lista
`demonstracao_formal` em `modo_sustentacao` continua exigindo a relação `demonstra` para uma `formal.prova` completa (linha de
"Condicionais" acima, inalterada); `verificacao_formal` sozinho **não autoriza** `demonstracao_formal` nem `demonstra`. O que o
campo acrescenta é o artefato regenerável de máquina da condição 1 de `AGENTS.md` §2.5, que o dossiê aponta e o validador confere.
O crítico continua lendo `enunciado_como_o_lean_o_imprime` (em `verificacao.json`) contra o `## Enunciado-alvo` do dossiê.

**O que a conferência não prova** (`lean/README.md` §5, e a medição de `T-326`): que o `.lean` compile hoje; que o enunciado Lean
seja o claim; que `lean/verificacao.json` tenha sido gerado por `lean:verificar` (um arquivo editado à mão com `ok: true` e o
`sha256_lean` recalculado passa); nem os módulos `Primos.*` que o `.lean` importe (o digesto é do arquivo do módulo). O que fecha
as duas primeiras lacunas é o crítico lendo o enunciado e quem integra rodando `npm run lean:verificar`; a terceira, o `git log`
do `lean/verificacao.json`.
