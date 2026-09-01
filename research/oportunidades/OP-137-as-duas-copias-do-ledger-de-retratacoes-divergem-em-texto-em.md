---
id: OP-137
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-045 (proposta 3 do executor agente-3, encaminhada por agente-5 no parecer RC-T-045)
papel_alvo: montador-contexto
criado_em: 2026-08-16
medido_em:
  - research/tarefas/T-045/bundle/prova-contexto.md@bda91ec4cc0a
  - research/tarefas/T-045/outbox/resultado.md@6449378762d6
atualizado_em: 2026-08-31
---

# OP-137 — as duas copias do ledger de retratacoes divergem em texto em 8 das 13 e a copia do REGISTRY perde o arquivo de evidencia de R-11

## Oportunidade

`obsidian/brain/.research/RETRACTIONS.md` e a §3 de `obsidian/brain/REGISTRY.md` sao citadas
como se fossem a mesma lista, e sao mantidas **independentemente**: o texto das 13 retratacoes
difere entre as duas em 8 linhas, e numa delas a copia do `REGISTRY` **perde** o arquivo de
evidencia. Falseavel: se a comparacao linha a linha nao acusar divergencia, ou se alguma
ferramenta gerar uma copia da outra, este achado morre.

## Por que vale

**Medido em `T-045` (secao 3 de `research/tarefas/T-045/outbox/resultado.md`) e reconferido no
parecer `RC-T-045`**, contra os arquivos congelados no bundle (digests em
`research/tarefas/T-045/bundle/prova-contexto.md`).

**A que custa, e a unica que perde informacao — `R-11`:**

| copia | evidencia registrada |
|---|---|
| `RETRACTIONS.md:18` | `artigos/07_selberg_duplication/preprint_selberg_duplication.tex` |
| `REGISTRY.md:230` | `artigos/07_selberg_duplication/` |

Quem consultar a copia do `REGISTRY` **nao chega ao arquivo**, so ao diretorio.

**As outras, separadas por natureza** — a contagem de 8 mistura duas coisas, e o conserto
depende de qual:

| natureza | linhas | exemplo |
|---|---|---|
| **reescrita substantiva** (6) | `R-02`, `R-03`, `R-04`, `R-11`, `R-12`, `R-13` | `R-03`: *"não CLT"* × *"não por CLT"*; `R-04`: `"C_k = O(k) forte"` × `"C_k = O(k)" (bound linear forte)` |
| **so formatacao** (2) | `R-01`, `R-08` | `R-08`: `dispersao_v2.cpp` sem crase × com crase; `R-01`: campo de evidencia ausente × `—` |
| **so a data** (5, nao contadas) | `R-05`..`R-07`, `R-09`, `R-10` | `17/mai/2026` × `17/mai` |

**A dessincronia ja aconteceu, e o proprio ledger a documenta.** A evidencia de `R-12` em
`RETRACTIONS.md:20` diz *"(espelhado 20/jul — havia ficado só no REGISTRY §3)"*: houve um
periodo em que uma retratacao existia numa copia e nao na outra.

**O que se perde ao nao fazer, e por que e do montador.** O portao de precedencia de montagem
declara `RETRACTIONS` varrida e negativa — e `OP-074` e `OP-093` ja mediram que esse negativo e
propriedade da **lista de termos**. Esta oportunidade acrescenta o eixo que falta: o negativo e
tambem propriedade de **qual copia** foi varrida. Contagem igual por termo (o que a montagem de
`T-045` mediu) **nao** prova texto igual; aqui o texto difere em 8 de 13. Enquanto as duas forem
tratadas como uma, citar "o ledger" e ambiguo, e um espelhamento futuro pode escolher a copia
mais pobre — que e literalmente o que `R-11` ja registra.

**Escopo declarado:** nenhuma das divergencias cria ou destroi mencao a `C-013`, e a regra
append-only **nao** esta violada (a linha `# REGRA:` em `RETRACTIONS.md:19` aparece entre `R-11`
e `R-12` porque foi escrita quando `R-11` era a ultima). Isto nao e acusacao de edicao de linha
existente.

## Custo estimado

Baixo para **medir** e para **avisar**; alto para **consertar**, porque as duas copias vivem em
`obsidian/`, sao append-only e a edicao e ato do dono.

Duas formas, de tamanhos diferentes:

1. **barata:** uma checagem que compara as 13 linhas das duas copias e falha na divergencia de
   conteudo (ignorando formato de data e crase), rodada no preflight ou no portao de
   precedencia. Nao decide qual copia vale — so nao deixa a divergencia passar em silencio;
2. **cara, e do dono:** eleger uma copia como canonica e reescrever a outra. Encarece porque
   reescrever linha existente e exatamente o que `RETRACTIONS.md:19` proibe, e porque a copia
   mais rica varia por linha (`RETRACTIONS` vence em `R-11`; o `REGISTRY` vence em `R-12` e
   `R-13`, que trazem caminho completo e contexto).

## Critério de morte

Comparar as 13 linhas das duas copias, campo a campo, normalizando formato de data e crase. Se
o conteudo bater em todas as 13, o achado esta errado e morre. Se bater em todas menos as que
sao **so** formatacao, o achado sobrevive reduzido a `R-02`, `R-03`, `R-04`, `R-11`, `R-12`,
`R-13` — e a unica que justifica conserto e `R-11`, que perde o arquivo.

Falha tambem se alguma ferramenta do repositorio **gerar** uma copia a partir da outra: nesse
caso nao ha duas fontes, e a divergencia e bug de geracao, nao de manutencao independente.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (nao-log) por `RETRACTIONS`, `ledger`, `espelhad`,
`duas copias`, `REGISTRY §3` e `R-11`.

- **`OP-074`** (aberta, `papel_alvo: montador-contexto`) e **`OP-093`** (aberta, idem) — medem
  que o negativo da varredura e propriedade da **lista de termos** (grafia unicode/ASCII/LaTeX).
  Mesmo portao, eixo distinto: nenhuma das duas compara as **copias** entre si;
- **`OP-032`** (`em_tarefa`) — `R-06` com duas causas materialmente distintas. E sobre o
  **conteudo** de uma retratacao, nao sobre a divergencia entre copias;
- **`OP-011`** (`em_tarefa`) — grafo retracao↔claim. Toca `R-11` como orfa correta, nao a
  divergencia de evidencia entre copias;
- **`OP-026`** — hashes do legado contra bytes que o git nao armazenou. Vizinha em classe,
  objeto distinto;
- **`OP-136`** — retratacao afirmada fora do ledger. Irma desta (as duas nasceram de `T-045`),
  e distinta: la a informacao **nao esta** no ledger; aqui esta nos dois, com textos diferentes.

Nenhuma oportunidade compara as duas copias do ledger entre si. Nova.

## Decisão

**Encerrada em 2026-08-31.** Aplicado o conserto barato #1 do custo estimado: novo research/ferramentas/comparar-ledger-retracoes.js compara as 13 linhas de RETRACTIONS.md contra a secao 3 de REGISTRY.md campo a campo, normalizando data e crase, e sai com exit 1 quando ha divergencia real. Rodado hoje: reproduz exatamente a categorizacao da propria OP-137 -- 6 substantivas (R-02,R-03,R-04,R-11,R-12,R-13), 2 so formatacao (R-01,R-08) e 5 so data (R-05,R-06,R-07,R-09,R-10), com R-11 mostrando a perda de arquivo (preprint_selberg_duplication.tex vira so o diretorio). Nao decide qual copia vale e nao editei RETRACTIONS.md/REGISTRY.md (append-only, edicao e ato do dono per AGENTS.md 2.4). Nao foi ligado ao preflight/portao de precedencia como bloqueio automatico -- isso tornaria research:preflight vermelho em todo o projeto por uma divergencia que so o dono resolve, o que e mudanca de comportamento maior que o escopo desta oportunidade; fica como ferramenta standalone que qualquer papel pode rodar.
