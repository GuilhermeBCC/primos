---
id: OP-073
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-036
papel_alvo: diretor
criado_em: 2026-08-15
medido_em:
  - research/tarefas/T-036/bundle/arquivos/obsidian/labs/generalizacao_ruido_central/01_modelo_ruido_k_central.md@adcffbf20938
atualizado_em: 2026-08-30
---

# OP-073 — inventario de migracao cobre so .md: 1137 linhas, zero nao-.md, e o script que gera as constantes C_3..C_6 do documento migrado fica sem rota de migracao

## Oportunidade

Os inventários de migração (`research/migracao/inventario-bruto/*.jsonl`) classificam
**somente** arquivos `.md`. Medido em `T-036`: 1.137 linhas somadas nos inventários, **zero**
de qualquer outra extensão. Consequência: documentos científicos migram, e o **artefato
regenerável que produz seus números não migra** — não porque foi recusado, mas porque nunca
entrou na população classificada.

Caso concreto que originou a medição — lab `generalizacao_ruido_central`:

| arquivo | está em inventário? |
|---|---|
| `01_modelo_ruido_k_central.md` (migrado como `GRC-01`) | sim, `migrar=sim` |
| outros 12 `.md` do lab | sim, todos `migrar=nao` |
| `script_ruido_k_central.py` (1.695 B) | **não** |
| `pesquisa/ledger.jsonl` | **não** |
| `pesquisa/estado-operacional.json` | **não** |

O lab tem **16 arquivos**; os inventários enxergam **13**. O documento migrado reporta
`C_3 ~ 2.19`, `C_4 ~ 3.26`, `C_5 ~ 3.96`, `C_6 ~ 4.92` como fits em `N = 10.000` — e é
`script_ruido_k_central.py` que os produz.

## Por que vale

A hierarquia de evidência do `revisor-critico` exige **artefato regenerável** (script + comando
+ saída) para sustentar ganho experimental, e o §7 exige o mesmo de qualquer retratação que
pretenda derrubar um resultado. Um corpus canônico em que o enunciado chega e o script não
chega produz entidades que **não podem ser promovidas nem refutadas por regeneração** — só por
argumento. É passivo científico que cresce a cada linhagem migrada, silenciosamente, porque
nada no fluxo hoje mede a diferença entre "arquivos do lab" e "linhas do inventário".

O que se perde ao não fazer: cada lab migrado deixa para trás os seus artefatos executáveis, e
a fase `migrada` — que exige classificação canônica por revisor — passa a ser decidida sobre
documentos cujo lastro computacional ficou em `obsidian/`, superfície que o fluxo declara
legada. Quando o legado for congelado ou arquivado, o lastro some sem que nenhuma decisão
tenha sido tomada sobre ele.

Não é urgente: o legado segue autoritativo e nada foi perdido hoje. É acumulativo, que é pior
de detectar tarde.

## Custo estimado

Baixo para **medir**, médio para **decidir**, e a decisão é do diretor porque é escopo, não
execução:

- medir a lacuna em todo o corpus (arquivos por lab × linhas de inventário por lab, por
  extensão): uma varredura, ordem de minutos;
- decidir a política: três saídas plausíveis, e escolher entre elas não é ato de executor —
  (a) artefatos executáveis migram junto com a entidade que os cita, como anexo da linhagem;
  (b) não migram, e a entidade migrada passa a declarar explicitamente `lastro_em_legado:` com
  o caminho, para que a ausência seja legível em vez de invisível; (c) migram em população
  própria, com fase e auditoria separadas.

O que a torna cara é só a saída (a): exige estender `preparar-linhagem.js` a arquivo não-`.md`,
com digest e verbatim para binário/código, e rever a allowlist da outbox — que já tem defeito
aberto em `OP-070`.

## Critério de morte

A tarefa derivada **falha** se a varredura de corpus mostrar que a lacuna é imaterial, e a
medição que decide é esta, feita antes de qualquer política:

> para cada lab com ao menos um documento `migrar=sim`, contar os arquivos não-`.md` presentes
> no diretório do lab e **citados** (por nome ou caminho) no corpo de algum documento
> `migrar=sim` desse lab.

Se esse número for **zero em todo o corpus**, então nenhum documento migrado depende de
artefato não migrado, a lacuna é de higiene e não de lastro, e a oportunidade morre — bastando
registrar a política (b) como nota, sem tarefa. `T-036` já produziu **um** caso positivo
(`script_ruido_k_central.py` gera os números do §3 do documento migrado), então o critério não
está satisfeito hoje; o que a varredura decide é se é caso isolado ou padrão.

Falsificação secundária: se a política escolhida for (a) e a extensão de `preparar-linhagem.js`
não conseguir provar verbatim + digest para arquivo não-`.md` com o mesmo rigor que hoje prova
para `.md`, a saída (a) cai e a tarefa retorna a (b) ou (c).

## Busca de duplicata

Buscado em `research/oportunidades/*.md`: `inventario-bruto`, `inventario`, `extensao`,
`regeneravel`, `lastro`, `script`, `.py`. Quatro documentos citam `inventario-bruto`, e nenhum
mede a **população de entrada**:

- `OP-050` — o campo `motivo` do inventário instrui recorte parcial que nenhuma ferramenta
  executa. É sobre o **conteúdo** de uma linha existente, não sobre linha ausente;
- `OP-048` — lista multi-população faz a preparação falhar. É sobre **consumir** o inventário;
- `OP-016` — o bundle de `T-001` estoura `DEFAULT_MAX_BYTES`. É sobre **tamanho**;
- `OP-073` — este.

Vizinhas da ferramenta de preparação, todas sobre o que acontece **depois** de a linha entrar:
`OP-070` (allowlist × `.log.md`), `OP-071` (`criado_em` carimbado com a data da migração),
`OP-047` (campo `alvo` no estado pré-`aplicar`), `OP-039` (declarações transcritas a menos).

A vizinha mais próxima do lado científico é `OP-008` — *"`C-041` cita script que não alcança a
escala que o claim afirma"*: também é claim separado do seu lastro computacional, mas lá o
script **existe e está citado**, e o defeito é de escala. Aqui o script existe e **nenhuma
linha de inventário o enxerga**. Não é a mesma medição.

Não encontrei duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
