---
id: OP-590
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-120, rito de conformidade por sub-agente-2-f
papel_alvo: revisor-integrador
criado_em: 2026-09-04
atualizado_em: 2026-09-15
---

# OP-590 — montar-contexto.js pina fonte .md em CRLF e guarda a copia em LF: 2 dos 51 pinos de bundle/prova-contexto.md de T-120 nao conferem sobre os bytes que o proprio bundle armazena, e o conserto de OP-437 escopou fora as fontes .md

## Oportunidade

`montar-contexto.js` grava a copia de fonte `.md` no bundle em **LF** e pina em
`prova-contexto.md` o `sha256` dos bytes da **arvore de trabalho**, que num checkout com
`core.autocrlf=true` estao em **CRLF** — logo o pino nao confere sobre os bytes que o proprio
bundle armazena, e o revisor que conferir a proveniencia pelo item 1 do papel encontra
divergencia sem ter meio de distinguir "fim de linha" de "conteudo alterado".

## Por que vale

**Medido em `research/tarefas/T-120`, bundle `bundle:2c5efcb6-0223-4995-ac33-025b63fdadca`,
montado em `2026-08-27T09:46:31.632Z`.** Recomputei os 51 pinos de
`bundle/prova-contexto.md` contra as copias em `bundle/arquivos/`: **49 conferem, 2 nao**.

| fonte | pino declarado | sha256 da copia no bundle (LF) | bytes bundle | bytes pino |
|---|---|---|--:|--:|
| `research/tarefas/T-116/outbox/resultado.md` | `6b24110ac6f29773b5c38e61f662ab35cc9e11e2480203e55a3aa99d953d8037` | `8ba37eec44c62c25d4bfccf14649e98186008213a701b546ffe4e4538fcb69e5` | 50906 | 51704 |
| `research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md` | `ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b` | `97b5771ddc6b3e4743ac517d4a6a911d85e5cfa82b265fd7024f9ca9fc56ce3d` | 17019 | 17283 |

**A causa esta provada, nao suposta:** reinserir `CR` antes de cada `LF` na copia armazenada
reproduz o pino declarado **bit a bit** nos dois casos, e a diferenca de bytes e exatamente o
numero de linhas (`51704 - 50906 = 798`; `17283 - 17019 = 264`). O conteudo esta **integro**:
nenhum byte de texto difere. Confirmado tambem pelo lado vivo — a copia viva de `RC-T-107`
nao mudou desde `2026-08-26` (anterior a montagem), tem `264` bytes `CR` e `sha256`
`ef6d7d24...`, identico ao pino.

`.gitattributes` declara `* text=auto eol=lf` e registra, no proprio comentario, que os digests
sob `research/` sao em **LF**. O pino em CRLF contradiz a convencao declarada do repositorio.

**Isto e residuo de `OP-437`, e o escopo do conserto e a razao.** `OP-437` foi encerrada em
`2026-08-30` com `montar-contexto.js` normalizando `CRLF -> LF` **somente** em saidas textuais
de programa sob `research/tarefas/T-NNN/outbox` com extensao `txt/csv/tsv/json`, e declarando
que nao altera fontes cientificas. As duas fontes acima sao `.md` — fora do escopo do conserto
—, e o bundle de T-120 e de `2026-08-27`, anterior a ele.

**O que se perde ao nao fazer:** o item 1 do papel `revisor-integrador` (*"Proveniencia e
hashes — bundle identificavel, digests conferem"*) e o primeiro portao do rito, e hoje ele
dispara falso em qualquer bundle montado num checkout Windows sempre que uma fonte `.md`
estiver em CRLF na arvore. Tres ritos de conformidade de T-120 (eventos `000010`, `000016`,
`000022`) declararam *"itens 1 a 4 passam"* tendo conferido **so** o pino da entrada
(`cadeia_congelada.csv`), nao os 51 — o portao nao foi exercido. Quem o exercer encontra
divergencia e precisa refazer esta medicao do zero para saber que e fim de linha.

## Custo estimado

**Baixo.** O conserto tem duas metades independentes:

1. **preventiva** — estender a normalizacao ja escrita para `OP-437` as fontes textuais `.md`
   antes do hash e do congelamento, preservando `-text` e binarios. E o mesmo ponto do codigo;
2. **diagnostica, e e a que paga sozinha** — quando um pino nao confere, `montar-contexto.js`
   (ou o conferidor do rito) recomputa o digest com `CRLF` e, se casar, reporta
   *"divergencia de fim de linha, conteudo integro"* em vez de divergencia crua. Sem isso,
   cada revisor refaz a medicao acima a mao.

Bundles ja congelados **nao** devem ser reescritos: o papel `revisor-integrador` secao 1 manda
nao reescrever pino historico e exigir errata datada publicando os dois digests.

## Criterio de morte

Montar um bundle novo num checkout com `core.autocrlf=true` incluindo ao menos uma fonte `.md`
que esteja em CRLF na arvore de trabalho e recomputar **todos** os pinos de
`prova-contexto.md` contra `bundle/arquivos/`. Se **todos** conferirem sobre os bytes
armazenados — ou se cada divergencia vier rotulada como fim de linha com o digest nas duas
convencoes —, a tarefa derivada falha, porque o defeito que ela existe para consertar nao se
reproduz.

## Busca de duplicata

Busquei `crlf`, `fim de linha`, `eol`, `prova-contexto` e `montar-contexto` em
`research/oportunidades/` e cruzei com a fila `--estado aberta` (14 abertas em 2026-09-04):
nenhuma aberta cobre isto. As vizinhas, e por que sao outro eixo:

- **`OP-437`** (encerrada 2026-08-30) — mesmo mecanismo, escopo **disjunto**: saida de
  **programa** sob `outbox` em `txt/csv/tsv/json`. Esta e sobre fonte **cientifica `.md`** no
  bundle. E o residuo declarado daquele conserto, e por isso a classe e `residuo-de-conserto`;
- **`OP-026`** — 45 hashes do **legado** que certificam bytes anteriores ao versionamento; ali
  nao ha convencao que reproduza. Aqui ha: LF, e o repositorio a declara;
- **`OP-098`** — CRLF em lab legado, mesmo eixo de `OP-026`;
- **`OP-101`** e **`OP-113`** — digest de `tarefa.md` por transicao e fonte legada viva que muda
  entre plano e build: divergencia por **mudanca no tempo**, nao por fim de linha.

## Decisão

### Revalidação da montagem atual — 2026-09-15

`node --test --test-name-pattern 'OP-590' research/testes/operacao.test.js`
passou sem skips. A regressão monta um bundle novo com fonte Markdown contendo
CRLF, confere o SHA-256 de **todas as duas fontes da fixture** contra os digests
retornados e publicados na prova e compara a fonte CRLF com a cópia congelada
byte a byte. Não é um censo de bundles históricos.

Leitura de `textFile` e da escrita de `bundle/arquivos` em
`research/ferramentas/montar-contexto.js`: Markdown UTF-8 usa os bytes originais
como `content`; a gravação recebe esse Buffer, sem conversão de fim de linha.
A prova atual publica `raw_sha256` e `frozen_sha256` separadamente. Portanto, o
cenário de entrada CRLF nomeado no critério não produz a divergência na montagem
atual, sem precisar ampliar normalização ou alterar fontes científicas.

O teste injeta os bytes CRLF diretamente; não modifica `core.autocrlf` nem afirma
ter testado todas as configurações Git. O dado relevante para o montador é a fonte
no disco, efetivamente CRLF nesta regressão. A divergência histórica de T-120
permanece documentada com os dois digests na tabela acima; o bundle não foi
reescrito e não se afirma que seus pinos antigos passaram a conferir.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
