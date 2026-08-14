---
id: AUDITORIA-FIDELIDADE-KUM-PREPARADA-2026-08-14
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-2
tarefa_id: T-024
prefixo: KUM
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Auditoria de fidelidade — linhagem KUM, fase `preparada`

> **Destino canônico pretendido:** `research/migracao/auditorias/kum-preparada-2026-08-14.md`,
> no padrão de `ctb-preparada-2026-08-05.md`. Este documento nasce na `outbox/` porque
> nenhum papel do fluxo escreve fora dela, e **`OP-041`** (aberta) já registra que o gerador
> emitiu o critério *"auditoria registrada em `research/migracao/auditorias/`"* em 11 de 11
> tarefas de migração (`T-021..T-031`). Colocá-lo no destino é ato do `revisor-integrador`,
> no segundo ato.

## 1. Escopo auditado

Lista de trabalho: `research/migracao/inventario-bruto/labs-a.jsonl`, conferida por digest
**antes** de rodar a ferramenta.

| verificação | esperado (montagem) | medido (execução) | bate |
|---|---|---|:--:|
| sha256 da lista | `bc9d7b41441517cbe80129757bf9f7260b276c3b773432b2a7f21a3e78159fee` | idem | sim |
| bytes / linhas da lista | 5809 / 13 | 5809 / 13 | sim |
| `migrar=sim` | 2 | 2 | sim |
| `migrar=nao` | 11 | 11 | sim |
| `migrar=talvez` | 0 | 0 | sim |
| linhas do mesmo lab | 13 de 13 | 13 de 13 | sim |
| documentos preparados | 2 | 2 | sim |

A lista é **monopopulacional**: as 13 linhas apontam para
`obsidian/labs/crivagem_kummer_altas_dimensoes/`. Por isso `OP-048` (aberta:
`preparar-linhagem.js` filtra só por `migrar === "sim"`, sem filtrar por lab ou população)
**não morde aqui**, e não houve lista derivada a produzir — ao contrário de `T-022` e `T-023`.
`--lista` apontou direto para a fatia bruta.

## 2. Corpo verbatim e digest da origem — 2 de 2

Comparação feita contra **três** lados: o preparado na outbox, a origem viva em `obsidian/`
e a cópia congelada em `bundle/arquivos/`.

| entidade | origem legada | sha256 da origem | bytes | `dest.endsWith(orig)` | origem == cópia congelada |
|---|---|---|---:|:--:|:--:|
| `KUM-01-topologia-p-adica-kummer` | `obsidian/labs/crivagem_kummer_altas_dimensoes/01_topologia_p_adica_kummer.md` | `8dccb7c6a398ed997bf02bbc095988428ffeebc70ee7c67a4b707586ebe27765` | 2417 | **true** | **true** |
| `KUM-log-pesquisa` | `obsidian/labs/crivagem_kummer_altas_dimensoes/LOG_PESQUISA.md` | `34efda7f9b2838bfe94a2c3de27baf5053dec67f2d4f30c27513f4a505ae775d` | 2575 | **true** | **true** |

Os dois digests conferem com os pré-registrados no briefing da montagem. As duas colunas
batem; nenhuma divergência interrompeu a entrega.

## 3. IDs — nenhum renumerado

Nenhum dos dois arquivos carrega ID histórico no basename (`01_` começa por dígito e não casa
o padrão `N-/B-/P-/PP-/exp`), então o ID deriva do slug do basename. Os dois saíram
**idênticos** aos medidos na montagem com o próprio `idsUnicos` da ferramenta:

    KUM-01-topologia-p-adica-kummer  <- .../01_topologia_p_adica_kummer.md
    KUM-log-pesquisa                 <- .../LOG_PESQUISA.md

O critério 4 se verifica por este mapa: cada ID final aponta para o caminho legado correto.

## 4. Nenhum campo epistemológico atribuído

`preparar-linhagem.js` reportou **`0 com declaracao de estado transcrita`**, e os dois
preparados saíram com a linha *"o original declara: nada sobre status ou rigor"* — o que é
**verdade contra a origem** nos dois casos: nenhum dos dois arquivos declara status, rigor,
validade ou classe de refutação **sobre si mesmo**. Esta tarefa **não tem instância de
`OP-039`** (ao contrário de `T-021`, 3 de 13, e `T-023`, 1 de 3).

As duas armadilhas adjacentes foram vistas e **não** foram "consertadas":

- `LOG_PESQUISA.md` tem `## Estado atual (2026-07-30)` — estado **operacional do lab no
  loop** ("inscrito", "contadores começam em zero"), não rigor epistêmico do documento;
- o mesmo arquivo diz que `C-094` está amarelo — declaração sobre **outra** entidade, já
  registrada no `REGISTRY.md`, que não pertence ao cabeçalho do preparado.

Nenhum cabeçalho foi editado à mão. Escrever ali seria atribuir campo epistemológico, que é
exatamente o que o critério 5 proíbe.

## 5. CONFLITO NOMEADO — a classificação pede migração PARCIAL de `LOG_PESQUISA.md`

A linha de `labs-a.jsonl` marca `LOG_PESQUISA.md` como `migrar=sim`, mas o campo `motivo` da
**mesma linha** diz, literalmente:

    "apenas a secao 'O que NAO fazer' (licoes com custo real) deve migrar; o resto e andaime
     do rito do loop, que esta sendo descontinuado."

Isso conflita com o **critério de aceitação 2** da própria tarefa (`corpo verbatim,
dest.endsWith(orig)`) e com o **invariante 1** de `preparar-linhagem.js`, que grava o arquivo
inteiro e falha se o destino não terminar exatamente com o original. Não existe hoje forma de
a ferramenta preparar um trecho, e não há flag para isso.

**O que foi feito, pela leitura conservadora — a que não promove e não edita:**
`LOG_PESQUISA.md` foi preparado **INTEIRO, verbatim** (2575 bytes, `endsWith` true).

**Por quê:** extrair a seção seria reescrever um artefato científico e decidir o que do legado
sobrevive — ato de curadoria que este papel não tem, e que **nenhum digest conseguiria depois
auditar**. Transcrever demais é reversível na fase seguinte; transcrever de menos apaga o
legado sem rastro.

A divergência entre a intenção de curadoria expressa na classificação e o que o fluxo sabe
executar está proposta em seção própria de `outbox/resultado.md`. Ela **não** foi resolvida
aqui, e **não** foi transformada em oportunidade por este ator.

## 6. Escrita — nenhuma fora da `outbox/`

Conferido por `git status --porcelain` após a execução: **zero** entradas em `obsidian/`,
`research/linhagens/`, `research/migracao/propriedade.md` e `research/migracao/auditorias/`.
A ferramenta rodou com `--destino research/tarefas/T-024/outbox/linhagens` e reportou
*"propriedade.md NAO foi tocado"*. O pedido de integração ficou em
`outbox/propriedade-pendente.md`.

Os dois `<ID>.log.md` emitidos ao lado dos preparados (`createHistory`) estão **declarados na
montagem** e não são escrita não declarada. Eles carregam `alvo`/`id` apontando para a outbox
— defeito conhecido do segundo ato, registrado em **`OP-047`** (aberta). **Não foi corrigido à
mão**, por instrução expressa.

## 7. Fases não avançadas

Nada avançou para `validada` nem para `migrada`. O legado continua autoritativo. A
reverificação de procedência contra o legado, e o movimento para a superfície canônica, são
ato do `revisor-integrador` com
`preparar-linhagem.js aplicar --outbox research/tarefas/T-024/outbox`.
