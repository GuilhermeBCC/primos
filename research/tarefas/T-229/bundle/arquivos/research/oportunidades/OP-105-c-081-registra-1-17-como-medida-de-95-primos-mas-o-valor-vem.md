---
id: OP-105
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: sem_desfecho
origem: relatorio externo Discovery Harness 2026-08-15 trazido pelo dono; regeneracao local pelo arquiteto
papel_alvo: planejador
criado_em: 2026-08-15
medido_em:
  - research/evidencias/brain/C-081/evidencia.md@b16220c985ff
  - research/labs/ramsey-paley-clique/lab.md@2ed0c39a8483
atualizado_em: 2026-09-07
---

# OP-105 — C-081 registra 1,17 como medida de 95 primos mas o valor vem dos 5 primos de C-078 (p<=41); a medicao exata da mesma amostra da 1,5512 e o script citado nao computa a razao

## Oportunidade

`C-081` deve ser retratado: o número que ele registra é a média de **5** primos (`p ≤ 41`)
apresentada como média de **95** (`p ≤ 1201`), o script que ele cita como evidência não
calcula essa razão, e o rótulo *"consistente com ω = O(log p)"* é **falso por citação**.

## Por que vale

Medido em [[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]] — `ω(P_p)`
exato (branch and bound com poda por coloração, não heurística) para todo `p ≡ 1 mod 4` até
1493, 2,2 s, com três verificações independentes antes do uso.

**A célula do REGISTRY tem três defeitos, e são distintos:**

1. **A evidência não produz o número.** `complexity_analysis.js` usa 8 primos
   (`[13,17,29,37,41,53,61,73]`, linha 85) e mede tempo de swap. A razão `ω/ln p` não
   aparece no arquivo;
2. **O número existe, mas em outra amostra.** 1,17 é o padrão **P7** do `RESUMO.md`, isto é
   `C-078`, cuja evidência é `pattern_search.js` linha 147: `const PRIMES = [13,17,29,37,41]`.
   **Script executado em 2026-08-16:** a tabela P7 imprime `ω₀/ln(p)` para esses cinco primos,
   com a linha de `p=13` valendo literalmente **1,170** e a média das cinco valendo **1,1741**
   — as duas leituras do 1,17 moram na mesma tabela de 5 primos. `C-081` reescreveu o valor
   como se fosse medida de 95. Migração de escopo entre claims, sem nada que reconcilie a
   amostra;
3. **Sobre a amostra declarada o valor é outro, e não é constante:**

| quantidade | registrado | exato |
|---|:--:|:--:|
| média de `ω/ln p` (95 primos, `p ≤ 1201`) | 1,17 | **1,5512** |
| faixa | — | [1,0589 ; 1,9263] |
| 1ª metade (`p ≤ 557`) → 2ª (`p ≥ 569`) | constante | **1,4123 → 1,6872** |
| `ω(P_1201)` | ~8,3 | **13** |

Nenhum estimador natural dá 1,17: mediana 1,5729, mínimos quadrados pela origem 1,6007,
razão das médias 1,5794.

**O rótulo assintótico é falso por citação:** `{0,…,n(p)-1}` é clique de `P_p` (toda
diferença é menor que o menor não-resíduo, logo resíduo), então `ω(P_p) ≥ n(p)` — verificado
em 116 primos, zero violações. Com Graham–Ringrose (1990), `n(p) = Ω(log p·log log log p)`
para infinitos `p`, e portanto `ω/log p` é **ilimitado**. A conjectura que sobrevive intacta
é `ω(P_p) = O(polylog p)`.

**O que se perde ao não fazer:** o `REGISTRY` é a única fonte de verdade do projeto e a
linha de `C-081` sustenta, no §1, o próximo passo *"provar bound formal ω(P_p) = O(log p)"*
da `F-03` — uma tarefa para provar algo falso. O corte das metades cai em `p = 569`, a
fronteira exata até onde `C-076` declara verificação contra Bron-Kerbosch: a deriva mora
toda na metade que o `LAB-RAMSEY-PALEY-CLIQUE` já descrevia como *"saída do heurístico
contra si mesmo"*.

## Custo estimado

Baixo. A medição está feita e é regenerável em 2,2 s
(`research/evidencias/omega-paley-exato.c`). O que resta é rito: parecer de mérito de ator
distinto, conformidade, `R-14` na §3 do `REGISTRY`, substituição da tabela empírica pela
exata, e recertificação dos digests legados.

## Critério de morte

A tarefa derivada falha se qualquer uma valer:

- alguma execução de `complexity_analysis.js` produzir `ω₀/ln p ≈ 1,17` sobre 95 primos —
  isto é, se a evidência citada de fato sustentar a célula;
- a média exata de `ω/ln p` sobre `13 ≤ p ≤ 1201` cair em `[1,10 ; 1,25]` em qualquer
  implementação exata independente;
- `ω(P_1201) ≠ 13` em implementação exata independente.

## Busca de duplicata

Buscado em `research/` por `C-081`, `1.17`, `1,17`, `ω(P_p)`, `omega.*log p`. Encontrados e
verificados como distintos:

- `research/evidencias/brain/C-081/evidencia.md` — dossiê em fase `preparada`, transcreve o
  valor errado; é **alvo da correção**, não duplicata;
- `research/labs/ramsey-paley-clique/lab.md` — registra a fragilidade da amostra
  (*"os outros 46 são saída do heurístico contra si mesmo"*) mas **não** mede a razão nem
  aponta a origem do 1,17;
- `OP-033`, `OP-034`, `OP-053`, `OP-057` — incoerências do `REGISTRY`, nenhuma sobre `C-081`.

Nenhuma duplicata. Relacionadas nascidas do mesmo achado: [[research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md]] (estado do lab) e
[[research/oportunidades/OP-107-c6-do-lab-paley-reduzido-a-um-unico-lema-nomeado-momentos-to.md]] (c₆).

## Já feito na fonte, sob `AGENTS.md §2.4`

`§2.4` manda sinalizar número que não regenera e clarificar registro histórico com nota, sem
reescrever. Feito, e **só isso**: nota `⚠️` na célula de Evidência de `C-081` e no próximo
passo da `F-03`, apontando para esta oportunidade e para a medição. **A retratação não foi
executada** — é ato de superfície canônica e exige as quatro condições de `§2.5`, e aqui há
um ator só.

## Decisão

**aceita** — 2026-08-15, decisão direta do dono (Guilherme), em resposta à apresentação da
medição.

**Critério declarado:** o número registrado não regenera pela evidência que a própria célula
cita, e a amostra declarada (95 primos) não é a amostra medida (5 primos). Isso é defeito de
registro, não divergência de mérito — não há o que arbitrar, há o que corrigir. A medição que
sustenta a correção é regenerável em 2,2 s e passou por três verificações independentes antes
do uso (§Por que vale).

**Escopo da tarefa derivada:** escrever `R-14` na §3 do `REGISTRY`, substituir a tabela
empírica pela exata, e registrar como claim vivo `ω(P_p) = O(polylog p)`. O rito de
`AGENTS.md §2.5` vale integralmente: a nota `⚠️` já posta na fonte é sinalização de `§2.4` e
**não** é a retratação.

**Tarefa derivada: `T-052`** — criada em 2026-08-15 por ordem direta do dono, classe
`plataforma`, **prioridade 0**, furando o teto de 12 tarefas vivas. O planejador havia
colocado esta oportunidade em 29º de 29 candidatas com 0 vagas: `registro` é a última classe
de triagem, e a fila estava cheia. O dono decidiu que uma correção de registro já medida não
espera atrás de 21 itens de pesquisa e defeito. Precedente da mesma forma: `T-050`.

**O que o dono decidiu não fazer:** escrever a `R-14` por assinatura própria, sem parecer de
mérito. A opção foi oferecida e recusada — o portão vale para ele também.
