---
id: T-022-resultado
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
ator: agente-3
tarefa_id: T-022
lab: LAB-INFORMACAO-CRIVO-GAPS
prefixo: ICG
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# T-022 — Resultado

## 1. O que foi feito

Os **8** documentos marcados `migrar=sim` do lab `informacao_crivo_gaps` foram preparados para
a fase `preparada` sob o prefixo `ICG`, inteiramente dentro da `outbox/`.

| entrega | o que é |
|---|---|
| `outbox/lista-icg.jsonl` | lista de trabalho filtrada, derivada da lista bruta de dois labs |
| `outbox/linhagens/icg/ICG-{B-002..B-005,N-001..N-004}.md` | os 8 documentos preparados |
| `outbox/linhagens/icg/*.log.md` | os 8 históricos de arquivo, emitidos no mesmo ato pela ferramenta |
| `outbox/propriedade-pendente.md` | pedido de integração; **não** é a tabela canônica |
| `outbox/auditoria-fidelidade-icg.md` | auditoria de fidelidade, com o destino canônico declarado |

Ato 1 apenas: `preparar-linhagem.js --prefixo ICG --lista outbox/lista-icg.jsonl --destino
outbox/linhagens --ator agente-3`. **O ato 2 (`aplicar`) não foi rodado** — é do
`revisor-integrador`, e é ele quem reverifica procedência contra o legado antes de mover
qualquer coisa para a superfície canônica.

## 2. O que foi medido

Todos os 8 critérios de aceitação foram conferidos e **passam, 8 de 8 em cada coluna**. A
medição documento a documento está em `outbox/auditoria-fidelidade-icg.md` §3.

- **lista filtrada** — os 3 controles pré-registrados batem: origem
  `657d5976…` / 19115 bytes / 31 linhas; derivada `110962e4…` / 5200 bytes / 8 linhas; e
  **zero** linhas de `mertens_oscilacao_segunda_ordem` na derivada;
- **corpo verbatim** — `dest.endsWith(origem)` byte a byte, 8/8;
- **digest da origem** — registrado no documento preparado e conferido contra o legado vivo
  **e** contra a cópia congelada em `bundle/arquivos/`: as duas colunas batem, 8/8. Os 8
  digests também são idênticos aos de `bundle/prova-contexto.md`, ou seja, o legado não mudou
  entre a montagem (15:34Z) e a execução (15:51Z);
- **IDs históricos** — `B-002`…`B-005` e `N-001`…`N-004` sobrevivem no ID final, 8/8, e os 8
  IDs saíram exatamente como pré-medidos na montagem;
- **campos epistemológicos** — zero em todos os front matters (`tipo_enunciado`, `rigor`,
  `estado_epistemico`, `originalidade`, `modo_sustentacao`);
- **isolamento de escrita** — varredura de mtime sobre `obsidian/` e `research/` após a
  execução: nada em `obsidian/`, nada em `research/linhagens/`, nada em
  `research/migracao/propriedade.md`, nada em `research/migracao/auditorias/`. Os únicos
  arquivos tocados fora da `outbox/` são `tarefa.md`, `lease/lease.md` e `eventos/` da própria
  T-022, escritos pelo **fluxo** nas transições de estado — e o `OP-043` registrado abaixo.

## 3. O que NÃO foi feito, e por quê

**Os 2 documentos `migrar=talvez` não foram preparados — a decisão é do dono.** A ferramenta
filtra `migrar === "sim"` e os ignora por construção; eles entraram no bundle apenas para que
esta entrega registre a pendência:

- `B-006-objeto-sobreviventes-residual-buchstab.md` — formaliza o objeto (inteiros y-rough) e
  recapitula `N-003`/`N-004`/`N-005`; não é resultado próprio, e a nota `N-006` que ele
  despacharia **não existe** nesta fatia. É a linha parada em aberto do lab;
- `N-005-ponte-fatoracao-um-sobre-log.md` — o próprio documento declara que não há descoberta
  teórica nova; o valor é de exposição/ponte.

Enquanto o dono não decidir, os dois permanecem legados e autoritativos em `obsidian/`.

Também **não** foi feito, por estar fora deste papel: classificação epistemológica, avanço para
`validada` ou `migrada`, promoção de qualquer claim, e escrita na superfície canônica.

## 4. Conflitos, e o que fiz com cada um

**(a) A lista de trabalho cobria dois labs — resolvido como pré-registrado.**
`research/migracao/inventario-bruto/labs-mertens-crivo.jsonl` tem 31 linhas de **dois** labs, e
`preparar-linhagem.js` filtra por `migrar === "sim"` mas **não** filtra por lab: apontar
`--lista` para ela teria preparado 7 documentos de `mertens_oscilacao_segunda_ordem` sob o
prefixo `ICG`, misturando duas linhagens. A montagem detectou isso e pré-registrou a saída.
Derivei `outbox/lista-icg.jsonl` (linhas copiadas verbatim, nenhum campo reescrito) e conferi
os 3 digests antes de prosseguir. Nenhuma linha de Mertens sobreviveu ao filtro.

**(b) A auditoria não podia ir para onde a tarefa mandava.** `tarefa.md` exige auditoria
"registrada em `research/migracao/auditorias/`", e nenhum papel do fluxo escreve fora da própria
outbox. Não resolvi escrevendo lá: a auditoria está em `outbox/auditoria-fidelidade-icg.md`,
declarando no próprio front matter o destino canônico pretendido
(`research/migracao/auditorias/icg-preparada-2026-08-14.md`), para o integrador colocá-la lá no
segundo ato.

**(c) `bundle/instrucoes.md` chegou truncado — achado registrado como `OP-043`.** O arquivo tem
**347 bytes** e corta no meio da primeira frase; o texto integral (escopo, entradas, conflito
(a), saídas, permissões, critérios de aceitação, critério de morte) está apenas em
`manifesto-montagem.md`, na raiz da tarefa e **fora** do bundle. As `Exclusões` do próprio
`bundle/manifesto.md` remetem duas vezes a conteúdo que não está lá. Executei a partir de
`manifesto-montagem.md`, que está na pasta da tarefa — mas um executor que obedecesse
literalmente ao "o executor recebe isto e nada mais" cairia exatamente no conflito (a).
Registrado em `OP-043` (defeito/regressão), com o achado secundário de que a allowlist declara
os 8 `.md` mas não os 8 `.log.md` que a ferramenta emite por protocolo — hoje inofensivo porque
`validateDeliveryReady` só confere presença (`research/ferramentas/tarefas.js:97`).

## 5. Portão de precedência — o que vincula esta entrega

Percorrido pela montagem por ID e termo técnico exato (não por tema) e **transportado sem
alteração** para esta entrega:

- **confirmados citados pelo lote:** `C-050`, `C-051`, `C-109` — este último rebaixado no mesmo
  dia a verificação/reconstrução independente (Fiorilli–Martin já publicaram identidade e
  consequência);
- **retratados citados pelo lote:** `R-04`, `R-05`, `R-06`, `R-07`, `R-08`;
- **termos próprios do lab** — `mask8`, `B_excesso`, `hazard informacional`, `Buchstab`,
  `informacao_crivo_gaps` — **não aparecem** em `REGISTRY.md`, `STATE.md` nem `RETRACTIONS.md`.
  Fica registrado que a montagem olhou. **Ausência de precedente não prova originalidade** — e
  `N-001`, que está neste lote, é ela mesma uma auditoria de precedência cujo veredito é
  "precedente parcial forte, precedente exato não encontrado nas fontes consultadas".

Material retratado foi **transcrito verbatim** — nada some por conveniência — e **nada nele
vira enunciado ativo**.

## 6. O limite do que esta entrega afirma

Ela afirma **fidelidade de transcrição, e nada além**: corpo idêntico byte a byte, digest da
origem conferido dos dois lados, nenhum ID renumerado, nenhum campo epistemológico atribuído.

Ela **não** afirma que o conteúdo científico esteja correto, validado ou seja original, e não
promove nada. Os 8 documentos estão na fase `preparada`; **o legado continua autoritativo até a
fase `migrada`**, e chegar lá exige classificação canônica por revisor e decisão do dono —
nenhuma das duas está neste ato.

Critério de morte: a tarefa carrega isenção registrada em `tarefa.md` (transcrição verbatim não
testa hipótese, logo não há hipótese a falsear nem estatística candidata que exigisse modelo
nulo). O que o substitui: qualquer divergência de digest ou de corpo em qualquer um dos 8
interromperia a entrega e viraria achado. **Não houve nenhuma.**
