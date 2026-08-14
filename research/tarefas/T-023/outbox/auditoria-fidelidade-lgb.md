---
id: AUD-MIG-LGB-2026-08-14
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-1
tarefa_id: T-023
criado_em: 2026-08-14
atualizado_em: 2026-08-14
destino_canonico_pretendido: research/migracao/auditorias/lgb-preparada-2026-08-14.md
---

# Auditoria de fidelidade da fase `preparada` — linhagem `LGB`

> **Escrita na `outbox/` de T-023, não no destino canônico.** A tarefa exige auditoria
> registrada em `research/migracao/auditorias/`, e nenhum papel do fluxo escreve fora da
> própria outbox (conflito pré-registrado no briefing). O destino pretendido é
> `research/migracao/auditorias/lgb-preparada-2026-08-14.md`, no padrão de
> `ctb-preparada-2026-08-05.md`, e quem a coloca lá é o `revisor-integrador` no segundo ato.

Três entidades **preparadas**; **nenhuma validada, nenhuma migrada**. O legado continua
autoritativo. Nada foi promovido, reclassificado ou renumerado.

## 1. Escopo

Lab legado `langlands_geometric_bridge`, prefixo de linhagem `LGB`. O lab tem 5 arquivos com
cobertura de classificação total: 3 `sim` (esta tarefa) e 2 `nao` (`LOG_PESQUISA.md` e
`README.md`, escrituração do loop descontinuado), que **não entram** e sobre os quais não há
decisão do dono pendente nesta fatia.

| entidade | destino canônico pretendido | origem legada |
|---|---|---|
| `LGB-GAITSGORY-CONEXAO` | `research/linhagens/lgb/LGB-gaitsgory-conexao.md` | `obsidian/labs/langlands_geometric_bridge/gaitsgory_conexao.md` |
| `LGB-IMPACTO-GAITSGORY-COMPLETO` | `research/linhagens/lgb/LGB-impacto-gaitsgory-completo.md` | `obsidian/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md` |
| `LGB-LANGLANDS-ROSETTA-STONE` | `research/linhagens/lgb/LGB-langlands-rosetta-stone.md` | `obsidian/labs/langlands_geometric_bridge/teorias/langlands_rosetta_stone.md` |

Os 3 IDs saíram **idênticos** aos medidos na montagem. Nenhum dos três tem ID histórico no
basename (`N-`/`B-`/`P-` ausentes), logo o ID deriva do slug do basename e nada foi
renumerado.

## 2. O que foi comparado, e com que resultado

| eixo | método | resultado |
|---|---|---|
| corpo do documento | `dest.endsWith(orig)` contra a cópia congelada em `bundle/arquivos/` | **3/3 idênticos** |
| digest da origem — cópia congelada | SHA-256 recomputado contra o registrado na montagem | **3/3 conferem** |
| digest da origem — origem viva em `obsidian/` | SHA-256 recomputado | **3/3 conferem** (congelado = vivo) |
| bytes da origem | contagem contra a medida na montagem | **3/3 conferem** (6578 / 9474 / 4270) |
| digest registrado no preparado | prefixo de 16 hex conferido contra o SHA-256 integral | **3/3 conferem** — ver §4 |
| digest integral no pedido de integração | 64 hex em `outbox/propriedade-pendente.md` | **3/3 conferem** |
| ID histórico | nenhum renumerado | **conforme** |
| campo epistemológico atribuído | front matter dos 3 preparados | **nenhum atribuído** |
| declaração do original transcrita | `transcrever()` da ferramenta | **1 de 3 nega a origem** — ver §3 |
| escrita fora da `outbox/` | `git status` sobre `obsidian/`, `research/linhagens/`, `research/migracao/propriedade.md`, `research/migracao/auditorias/` | **nenhuma** |

### Digests conferidos

    9666b3abe5133842825fb786ca9111b566434be6b9a460fba68ceef5f063c6fa  gaitsgory_conexao.md            (6578 bytes)
    4d79d2dc33088cdde3dd0c38b211d6df9e44c7a506cd614d309fbad251d4aae5  impacto_gaitsgory_completo.md   (9474 bytes)
    c4053faa0bb8f025437b880a14be404422b876ef9a46ce0ab378321c6fda9c9a  langlands_rosetta_stone.md      (4270 bytes)

### Lista de trabalho derivada

A lista bruta `research/migracao/inventario-bruto/fatia-pequena-manual.jsonl` cobre **10
populações** e 20 linhas `migrar=sim`, e `preparar-linhagem.js` não filtra por lab. Usá-la
como está prepararia 20 documentos de 8 populações sob o prefixo `LGB`. Conforme resolução
pré-registrada, a lista foi derivada para `outbox/lista-lgb.jsonl`, na allowlist:

| conferência | esperado na montagem | medido |
|---|---|---|
| sha256 da origem bruta | `2ffaa58f…d4e3e50` | **confere** (13125 bytes, 27 linhas) |
| sha256 da lista derivada | `65d887db…c54c2aa4f` | **confere** (1343 bytes, 3 linhas) |
| linhas derivadas | 3 | **3** |
| linhas de outras 9 populações | 0 | **0** |

As 3 linhas são cópia verbatim da origem: filtrar não reescreveu nenhum campo.

## 3. Divergência nomeada — `OP-039`, 1 de 3 preparados nega a própria origem

Os 3 preparados saíram com a linha **"o original declara: nada sobre status ou rigor"**
(`transcrever()` retornou `[]` para os 3, exatamente como medido na montagem — a ferramenta
não mudou de comportamento).

Para `gaitsgory_conexao.md` e `impacto_gaitsgory_completo.md` isso é **correto**: conferido,
nenhum dos dois declara status ou rigor.

Para `langlands_rosetta_stone.md` isso é **FALSO contra a origem**, que declara, em cabeçalho
Markdown (linhas 7–13 do legado):

    ## Status

    Teoria (R2 — Promissora)

    ## Nível de Rigor

    R2

`PADROES_DECLARACAO` exige rótulo com dois-pontos no início da linha e por isso não vê
declaração escrita como cabeçalho. Este é **`OP-039`**, defeito aberto (origem T-021, 3 de 13
origens desservidas; estendido em 2026-08-14 pelo parecer de mérito de T-022), e **não foi
consertado nesta rodada** — não é escopo desta tarefa.

O cabeçalho **não foi editado à mão**: escrever ali a declaração seria atribuir campo
epistemológico, o que o critério 5 proíbe, e o remédio seria pior que o defeito. O corpo
verbatim preserva a declaração logo abaixo do bloco de migração; **nada se perde do legado**,
mas o bloco de migração de `LGB-langlands-rosetta-stone.md` contradiz o corpo que ele encima.
Quem ler só o cabeçalho lê errado.

## 4. Observação registrada — digest abreviado no corpo do preparado

O documento preparado registra o digest da origem **abreviado em 16 dígitos hex** (ex.:
`c4053faa0bb8f025…`), não os 64. O SHA-256 integral aparece em
`outbox/propriedade-pendente.md`, que é o que o `revisor-integrador` reverifica no segundo
ato, e o prefixo confere com o integral nos 3 casos.

Fica registrado como observação, não como falha: o critério 3 pede digest registrado e
conferido, e ele está registrado e confere. Mas um documento canônico que carrega só 16 hex
não é reverificável isoladamente — depende do pedido de integração, que é transitório. Não
foi corrigido porque alterar o formato de saída da ferramenta não é ato deste papel.

## 5. O que esta auditoria NÃO afirma

- **não** afirma que os documentos estão corretos, atuais ou originais: a preparação
  transcreve, e a fidelidade medida é fidelidade **à origem legada**, não à realidade;
- **não** atribui, compara nem valida estado epistemológico, rigor ou originalidade — o
  passo 3 do protocolo pressupõe campos que o passo 2 tem proibição de criar (mesmo buraco
  achado no piloto `CTB`);
- **não** promove, reclassifica nem reabre claim algum. As afirmações de novidade que os
  corpos carregam permanecem **inertes**;
- **não** habilita `validada` nem `migrada`.
