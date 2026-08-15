---
id: research.migracao.auditoria.grc-preparada-2026-08-15
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-1
tarefa_id: T-036
prefixo: GRC
fase_auditada: preparada
criado_em: 2026-08-15
atualizado_em: 2026-08-15
destino_canonico_pretendido: research/migracao/auditorias/grc-preparada-2026-08-15.md
---

# Auditoria de fidelidade — linhagem GRC, fase `preparada`

> **Integrado no destino canônico.** Escrito pelo executor na `outbox/` de `T-036` — nenhum
> papel do fluxo escreve em `research/migracao/auditorias/` — e movido para cá por `agente-3`
> (`revisor-integrador`) em 15/ago, no segundo ato, junto do `preparar-linhagem.js aplicar`.
> O corpo abaixo é o entregue, sem alteração: só esta nota mudou, porque a anterior afirmava
> estar na `outbox/`. A cópia entregue permanece em
> `research/tarefas/T-036/outbox/auditoria-fidelidade-grc.md`.

Auditoria de **fidelidade**, não de autoridade: responde *"esta cópia é fiel ao original?"* —
pergunta mecânica, decidível por digest (`migracao-entidade.md`, §"O que cada fase exige").
Não responde, e não pretende responder, se a cópia pode ser fonte autoritativa: isso é
`migrada` e exige classificação canônica por revisor.

## Escopo auditado

1 documento, 1 de 1 da lista de trabalho `outbox/lista-grc.jsonl`.

## 1. Procedência da lista de trabalho

A lista bruta cobre **seis populações** e não pôde ser usada como está. Filtro pré-registrado
na montagem, aplicado verbatim (nenhum campo reescrito):

| item | medido | pré-registrado na montagem | confere |
|---|---|---|---|
| `sha256` de `research/migracao/inventario-bruto/fatia-pequena-manual.jsonl` | `2ffaa58fbc5593ac5a1ffb98ddfa0707c8ff0afae325504c40d6ab02de4d3e50` | idem | sim |
| bytes / linhas da origem bruta | 13.125 / 27 | 13.125 / 27 | sim |
| `sha256` de `outbox/lista-grc.jsonl` | `03741e1d2c8be17b80cecae4a1b0dc72650ea9bbd3710816ab362532c4e006d1` | idem | sim |
| bytes / linhas da lista derivada | 463 / 1 | 463 / 1 | sim |
| contagem impressa pelo comando | 1 | 1 | sim |
| populações na lista derivada | 1 (`generalizacao_ruido_central`) | 1 | sim |

`--aceitar-multi-populacao` **não** foi passado. A única linha declara
`tipo_documento: formal.modelo_teorico` (termo legado `modelo`), vindo da classificação manual
do inventário — não de escolha do executor.

## 2. Fidelidade do corpo

Conferido contra a cópia **congelada** no bundle
(`bundle/arquivos/obsidian/labs/generalizacao_ruido_central/01_modelo_ruido_k_central.md`),
não contra o legado vivo.

| entidade | `dest.endsWith(orig)` | digest da origem | bytes | ID renumerado? |
|---|---|---|---|---|
| `GRC-01-modelo-ruido-k-central` | **true** | `adcffbf209381038b9c3d785b0f846d06492135fa659040d5921227095a8c897` | 2.490 | não |

O digest da cópia congelada e o do caminho legado vivo foram medidos **separadamente** e são
iguais — o snapshot não deslizou entre a montagem e a execução.

O digest completo está registrado em `outbox/propriedade-pendente.md`. O bloco de citação do
preparado o exibe **truncado** (`adcffbf209381038…`), o que é a forma de exibição da
ferramenta, não divergência: o prefixo confere com o digest medido.

ID final: `GRC-01-modelo-ruido-k-central`, exatamente o pré-medido na montagem. O `01` inicial
sobreviveu — o legado não numera este documento em série própria, então nada foi renumerado.

## 3. Atribuição epistemológica — nenhuma

Front matter integral do preparado:

    id: GRC-01-modelo-ruido-k-central
    tipo_documento: formal.modelo_teorico     <- da linha da lista, não do executor
    estado_documental: em_revisao             <- estado DOCUMENTAL, não epistemológico
    autoria: Guilherme Farias Lima
    criado_em: 2026-08-15                     <- ver §5, OP-071
    atualizado_em: 2026-08-15

Nenhum campo de `status`, `nível`, `rigor`, `validade` ou classificação canônica foi atribuído.

`transcrever()` devolveu lista **vazia** — 0 declarações transcritas — e o preparado diz *"o
original declara: nada sobre status ou rigor"*. **Isto foi conferido e é verdade**: a origem não
tem front matter e não traz linha de `Status:`, `Nível:`, `Rigor:` nem `Validade:`; ela abre
direto em `# Generalização do Ruído Central para Coeficientes Multinomiais`. Não é a transcrição
de menos que `OP-039` registrou.

## 4. Fronteira de escrita

Árvore completa escrita nesta execução:

    outbox/lista-grc.jsonl
    outbox/linhagens/grc/GRC-01-modelo-ruido-k-central.md
    outbox/linhagens/grc/GRC-01-modelo-ruido-k-central.log.md   <- ver §5, OP-070
    outbox/propriedade-pendente.md
    outbox/auditoria-fidelidade-grc.md
    outbox/resultado.md

Nada em `obsidian/`. Nada em `research/linhagens/`, `research/migracao/propriedade.md` ou
`research/migracao/auditorias/`. `preparar-linhagem.js` rodou **com** `--destino`; `aplicar`
não foi rodado — é ato do integrador.

## 5. Divergências observadas — nenhuma delas é falta do executor

Duas oportunidades **já abertas** chegaram a esta ordem por `papel_alvo` declarado, e as duas
se reproduziram aqui, em lab e prefixo diferentes dos de `T-035`. Reprodução medida, não
conserto: consertar a ferramenta não está nas permissões desta tarefa.

**`OP-070` — o `.log.md` fica fora da allowlist.** Reproduzido literalmente. A allowlist
congelada enumera 5 caminhos; a execução escreveu 6. O ponto de enforcement nega o sexto,
e a ferramenta o grava por `fs` sem consultá-lo:

    validate-outbox --path linhagens/grc/GRC-01-modelo-ruido-k-central.md
      -> path aceito
    validate-outbox --path linhagens/grc/GRC-01-modelo-ruido-k-central.log.md
      -> [OUTBOX_DENIED] Saida nao autorizada

Segunda ocorrência independente. O `.log.md` é resíduo previsível da rota `--destino`, não
escrita avulsa; seu campo `alvo` aponta para o caminho transitório da outbox, que é o estado
**pré-`aplicar`** esperado (`OP-047` conferido de pé), e não regressão.

**`OP-071` — `criado_em` carimba a data da migração.** Reproduzido, e **material aqui**. A
origem não tem front matter (§3), então `criado_em: 2026-08-15` é a data do ato de preparação,
não a do documento, e nada no artefato registra que a datação original é desconhecida. O
efeito é o mesmo que `agente-2` mediu em `T-035`, e neste documento ele inverte cronologia
de novo: o corpo reata como premissa a lei de `C-091`, **confirmada em 30/mai**, e é o
pré-registro legado da linha `P-007` — mas o cabeçalho o data de agosto, depois do que ele
antecede.

`atualizado_em: 2026-08-15` é a única data correta dos dois campos, e é correta por acidente:
a preparação de fato ocorreu hoje.

Nenhuma outra divergência. Nenhuma divergência de digest ou de corpo — a entrega não foi
interrompida.

## 6. O que esta auditoria NÃO certifica

- **não** certifica classificação canônica: `migrada` exige revisor, e não houve;
- **não** promove a fase para `validada` — quem marca é o integrador, e esta auditoria é a
  evidência de que ele precisa, não o ato;
- **não** resolve a sobreposição entre `LAB-GENERALIZACAO-RUIDO-CENTRAL` e
  `LAB-P007-LEI-PARABOLICA-R3` (é do diretor);
- **não** afirma novidade: ver `outbox/resultado.md`, §portão de precedência.
