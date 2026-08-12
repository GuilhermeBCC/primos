---
id: T-001-bloqueio-montagem-01
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: agente-1 (montador-contexto)
criado_em: 2026-08-12
atualizado_em: 2026-08-12
tarefa_id: T-001
papel: montador-contexto
---

# T-001 — montagem bloqueada por limite de contexto

Conforme `research/governanca/papeis/montador-contexto.md` §5: "Acima do limite configurado
de contexto (padrão 1.000.000 bytes textuais) a montagem falha e exige decomposição
explícita da tarefa. Nunca trunque silenciosamente."

Esta rodada (`agente-1`) montou até onde o portão de precedência e a resolução de
propriedade permitem, mediu o corpus, e parou **antes** de escrever um bundle incompleto.
Nenhum arquivo foi congelado em `arquivos/`; nenhum `manifesto.md`/`contexto.md`/
`prova-contexto.md` foi escrito — escrevê-los sem o corpus completo seria o truncamento
silencioso que a norma proíbe.

## 1. Resolução de propriedade (papel §1)

Busquei `sato` em `research/migracao/propriedade.md`: nenhuma entidade da linhagem
`sato_tate_vertical_cliques` está registrada em nenhuma fase (`preparada`, `validada`,
`migrada`). Toda a linhagem permanece `legado`, autoritativa em `obsidian/`. Sem dual-write:
livre para preparar.

`research/migracao/EQUIVALENCIAS-DE-CAMINHO.md` confirma que `labs_archive/c7_paley_modular/`
foi absorvido por `obsidian/labs/sato_tate_vertical_cliques/`, e que o artefato que sustenta
a retratação R-13 (`exploratorio_c6/codigo/c7_independent_audit.py`) está presente. Não há
lab arquivado com o mesmo nome em `LABS-ARQUIVADOS.md`, nem pendência aberta em
`pendencias.md` que mencione esta linhagem.

## 2. Portão de precedência (papel §2)

Busquei a constante `R-13` (não por tema) em `obsidian/brain/.research/RETRACTIONS.md`:
confirmado **retratado**. Registro literal:

> R-13 | 06/jun/2026 (registro 20/jul) | "Fórmula 'exata' de c₅(Γ)/c₇: 3·c₅(Γ)−2·O₂₅₆+10·O₁₁ =
> 3p⁵−315p³+14712p−43560 (R3, 01/jun)" | Erro semântico: órbita 0_rep0x0_sz1 é
> T[0]=(p-2)...(p-6), não c₅(Γ); O₂₅₆/O₁₁ são polinômios puros em p → identidade formal em
> Z[p] (vale composto/negativo/zero), sem conteúdo aritmético. 5 predições cegas
> out-of-sample com erro zero não pegam erro semântico

Consequência para a montagem: qualquer documento da linhagem que cite ou dependa da fórmula
acima está no lado "caiu" da separação que o objetivo da tarefa pede. Isto é dado a
transcrever, não a decidir agora — a preparação não atribui estado epistemológico (regra do
papel de execução, `research/governanca/protocolos/migracao-entidade.md` "Transcrever não é
atribuir"); mas o bundle final precisa carregar essa referência para que quem separar
"o que caiu do que sobreviveu" (a instrução da própria tarefa) não repita a busca.

Tema aparece — não é claim inédito, é claim já retratado dentro da própria linhagem que se
está preparando. Não bloqueia a preparação (preparar não é promover), mas é o "principal
risco" que a tarefa pede para nomear: documentos que tratam a fórmula de R-13 como válida
sem qualificação, se lidos fora de contexto após "preparados", podem parecer mais
sólidos do que são. A preparação verbatim não resolve isso — só a citação de R-13,
lado a lado, no `contexto.md` do bundle final, resolve.

## 3. Medição do corpus (o que gerou o bloqueio)

`research/migracao/inventario-bruto/{sato-s1-provas,sato-s2-auditoria,sato-s3,sato-s4,
sato-s5,_mecanico}.jsonl`, filtrado por `sato_tate_vertical_cliques`: **323 registros**,
casando exatamente com o objetivo (206 `sim` + 109 `talvez` + 8 `nao` = 323).

| conjunto | arquivos | bytes de conteúdo original |
|---|--:|--:|
| `migrar: sim` (a preparar) | 206 | 919.226 |
| `migrar: talvez` (aguarda dono) | 109 | 420.995 |
| `migrar: nao` (fora de escopo) | 8 | — (não lido) |
| **total sim+talvez** | **315** | **1.340.221** |

Um bundle fiel — cópias congeladas de todo o `sim` (para a transcrição verbatim e o digest
que o critério de aceitação exige) mais o suficiente do `talvez` para cumprir "separar o que
caiu do que sobreviveu" — ultrapassa 1.000.000 bytes textuais só no corpus, antes de somar
`papel.md` (`agente-cientifico.md`, 7.484 bytes — nenhum outro papel em
`research/governanca/papeis/` cobre execução mecânica de migração; é o único candidato),
`instrucoes.md`, `contexto.md`, `manifesto.md`, `prova-contexto.md` e a lista `--lista`
em si (que duplica metadados, não corpo).

Mesmo o subconjunto mínimo — só os 206 `sim` (919.226 bytes) mais a lista `--lista` que a
ferramenta exige como argumento (132.720 bytes) — já soma 1.051.946, acima do limite antes
de qualquer contexto de apoio (`MAPEAMENTO-LEGADO.md`, o trecho de `RETRACTIONS.md`, os
documentos do próprio bundle). Não há como montar T-001 inteira num bundle só sem truncar.

## 4. Decomposição recomendada (não executada — fora da autoridade deste papel)

Este papel monta o contexto de **uma** tarefa; não cria tarefa nova (`research/governanca/
papeis/montador-contexto.md` não concede essa ferramenta, e é o `diretor`/`planejador` quem
cria — `research/governanca/papeis/diretor.md` §6). Registro a divisão natural que os
próprios arquivos de inventário já oferecem, para quem tiver essa autoridade:

| lote | fonte | `sim` | bytes `sim` | `talvez` |
|---|---|--:|--:|--:|
| 1 | `sato-s1-provas.jsonl` | 4 | 18.778 | 86 |
| 2 | `sato-s2-auditoria.jsonl` | 22 | 62.645 | 8 |
| 3 | `sato-s3.jsonl` | 70 | 199.304 | 0 |
| 4 | `sato-s4.jsonl` | 65 | 203.720 | 3 |
| 5 | `sato-s5.jsonl` | 45 | 434.779 | 12 |
| 6 | `_mecanico.jsonl` (fatia sato) | — | — | (8 registros, checar `migrar` por item) |

Cada lote, sozinho, fica bem abaixo de 1.000.000 bytes mesmo somando corpo `sim` completo,
`talvez` completo e a sobrecarga do bundle (a maior, lote 5, soma ≈455 KB de corpo). A
divisão por arquivo-fonte não corta nenhuma prova ao meio: cada `jsonl` já é uma unidade
coerente do inventário original.

## 5. Estado em que este ator deixa a tarefa

Transição `contexto_pendente → montando_contexto`, motivo citando este bloqueio. Nenhum
`manifesto.md`/`contexto.md`/`prova-contexto.md` foi criado — a tarefa **não** está pronta
para `contexto_pronto`, e não deve avançar até que T-001 seja decomposta (por quem tiver
essa autoridade) ou até que o limite de contexto configurado mude.

Nenhuma escrita em `obsidian/`. Nenhum claim promovido. Nenhuma outra tarefa tocada nesta
rodada.
