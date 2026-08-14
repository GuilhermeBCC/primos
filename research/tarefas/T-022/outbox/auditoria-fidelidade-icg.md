---
id: research.migracao.auditoria.icg-preparada.2026-08-14
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
ator: agente-3
tarefa_id: T-022
prefixo: ICG
lab: LAB-INFORMACAO-CRIVO-GAPS
fase: preparada
criado_em: 2026-08-14
atualizado_em: 2026-08-14
destino_canonico_pretendido: research/migracao/auditorias/icg-preparada-2026-08-14.md
---

# Auditoria de fidelidade — linhagem ICG (fase `preparada`)

> **Destino canônico pretendido:** `research/migracao/auditorias/icg-preparada-2026-08-14.md`,
> no padrão de `ctb-preparada-2026-08-05.md`. Este documento nasce na `outbox/` porque nenhum
> papel do fluxo escreve fora dela; movê-lo para a superfície canônica é ato do
> `revisor-integrador`, no segundo ato de `preparar-linhagem.js aplicar`.

## 1. O que foi auditado

Os 8 documentos marcados `migrar=sim` do lab `informacao_crivo_gaps`, preparados sob o prefixo
`ICG` por `preparar-linhagem.js` (ato 1, com `--destino`), conferidos **arquivo a arquivo**
contra as cópias congeladas em `bundle/arquivos/` e contra o legado vivo.

Os 2 documentos marcados `migrar=talvez` (`B-006`, `N-005`) **não foram preparados** — decisão
pendente do dono, registrada em `resultado.md`.

## 2. Conferência prévia da lista de trabalho

A lista bruta `research/migracao/inventario-bruto/labs-mertens-crivo.jsonl` cobre **dois** labs
e não podia ser usada como está. A lista filtrada foi derivada para `outbox/lista-icg.jsonl`,
copiando as linhas verbatim (nenhum campo reescrito). Os três controles pré-registrados na
montagem foram conferidos e batem:

| controle | esperado | medido | veredito |
|---|---|---|---|
| sha256 da origem bruta | `657d597648639f3974d0d7cf907a888eea12dab5569cfd78fe03c50348227330` | idêntico | confere |
| bytes / linhas da origem | 19115 / 31 | 19115 / 31 | confere |
| sha256 da lista derivada | `110962e4424f72d9a9b400f4b7799f2214896d6b1732c0c7d8760c731fe9b6ad` | idêntico | confere |
| bytes / linhas da derivada | 5200 / 8 | 5200 / 8 | confere |
| linhas de `mertens_oscilacao_segunda_ordem` na derivada | 0 | 0 | confere |

## 3. Conferência documento a documento

`digest origem` é o SHA-256 do corpo legado vivo; `= congelado` compara esse digest ao da cópia
congelada em `bundle/arquivos/` (o snapshot da montagem); `verbatim` é
`dest.endsWith(origem)` byte a byte; `digest declarado` confere o prefixo registrado no
documento preparado contra o digest medido; `ID histórico` confere que `B-00n`/`N-00n`
sobrevive no ID final; `campo epist.` conta campos epistemológicos no front matter
(`tipo_enunciado`, `rigor`, `estado_epistemico`, `originalidade`, `modo_sustentacao`).

| ID preparado | origem legada | digest origem | = congelado | verbatim | digest declarado | ID histórico | campo epist. |
|---|---|---|---|---|---|---|---|
| `ICG-B-002` | `briefings/B-002-hazard-informacional-proximo-primo.md` | `51b490d95656dc0becc69f30d94b5ffbdccfc206f7766c91da6f1ecca681748b` | sim | sim | confere | `B-002` | 0 |
| `ICG-B-003` | `briefings/B-003-e6-varredura-y-pipeline-original.md` | `17dca15ae7625a37074674028e09949ce4abc6de377070f265e38b4310a59172` | sim | sim | confere | `B-003` | 0 |
| `ICG-B-004` | `briefings/B-004-e7-primos-versus-p2.md` | `12b333c6bc6da6e8c3d18627074364d75bd7a5f6e6811ac214ffcd9dd167bb1e` | sim | sim | confere | `B-004` | 0 |
| `ICG-B-005` | `briefings/B-005-ponte-fatoracao-um-sobre-log.md` | `2bf83ebea6f30ed8ef62d75e14f900b54e8a86fbbbc0d9a2275e599b997ec949` | sim | sim | confere | `B-005` | 0 |
| `ICG-N-001` | `notas/N-001-precedencia-mask8-informacao-gaps.md` | `1cc8ccd74dad4b7f04688f97e89f49ba99d60b22cc3f449dd5db320c0c2aaf9d` | sim | sim | confere | `N-001` | 0 |
| `ICG-N-002` | `notas/N-002-hazard-informacional-proximo-primo.md` | `1f8be012c01665ff39123ccd6deade9bbc5de63973eef896106b86953e636d96` | sim | sim | confere | `N-002` | 0 |
| `ICG-N-003` | `notas/N-003-e6-varredura-y-pipeline-original.md` | `83af005473e1b9eb957f38abb8d30f11ca6aa51f0fb633b9325d98a094c0cb37` | sim | sim | confere | `N-003` | 0 |
| `ICG-N-004` | `notas/N-004-e7-primos-versus-p2.md` | `96684e40e4365c87a05c36566d10e57d3181aa75ed0623d735ed016e780bc14c` | sim | sim | confere | `N-004` | 0 |

Caminho legado completo: `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/<coluna origem>`.

**8 de 8 em cada coluna.** Os 8 digests também são idênticos, um a um, aos registrados na
tabela `Arquivos` de `manifesto-montagem.md` e em `bundle/prova-contexto.md`: o legado não
mudou entre a montagem (15:34Z) e a execução (15:51Z).

## 4. IDs determinísticos

Os 8 IDs saíram exatamente como pré-medidos na montagem — `ICG-B-002`…`ICG-B-005`,
`ICG-N-001`…`ICG-N-004`. Nenhuma divergência, logo nenhum indício de mudança de comportamento
de `idsUnicos`.

## 5. Isolamento de escrita

- Nada escrito em `obsidian/` — verificado por varredura de mtime sobre `obsidian/` e
  `research/` após a execução: os únicos arquivos tocados fora da `outbox/` são
  `research/tarefas/T-022/{tarefa.md, lease/lease.md, eventos/}`, escritos pelo **próprio
  fluxo** nas transições de estado, não por este papel;
- `research/linhagens/` — não tocado (a ferramenta rodou com `--destino`);
- `research/migracao/propriedade.md` — não tocado; o pedido de integração ficou em
  `outbox/propriedade-pendente.md`;
- `research/migracao/auditorias/` — não tocado; esta auditoria está na `outbox/`.

## 6. Limite desta auditoria

Ela mede **fidelidade de transcrição**, e nada além disso: que o corpo é o original byte a
byte, que o digest da origem confere, que nenhum ID foi renumerado e que nenhum campo
epistemológico foi atribuído.

Ela **não** afirma que o conteúdo científico esteja correto, validado ou seja original. Os
documentos permanecem na fase `preparada`, e **o legado continua autoritativo**. Material
retratado citado pelo lote (`R-04`…`R-08`) foi transcrito verbatim, como manda o protocolo, e
**nada nele vira enunciado ativo**. Avançar para `validada` ou `migrada` exige classificação
canônica por revisor e decisão do dono — nenhuma das duas está neste ato.
