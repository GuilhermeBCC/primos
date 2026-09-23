---
id: OP-606
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-150 (RC-T-150, parecer de merito bloqueante, agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-09-04
atualizado_em: 2026-09-23
---

# OP-606 — reconferir o hit do motor com um segundo matcher e descartar em silencio o que ele nao casa produz ausencia atestada falsa: 5 casos medidos em busca-literal.js de T-150

## Oportunidade

Quando uma ferramenta chama um motor de busca externo e depois **re-testa cada linha devolvida
com um matcher proprio**, promovendo a ocorrencia so o que os dois concordam, toda divergencia
entre os dois matchers vira **descarte silencioso**. Se todas as linhas forem descartadas, o
resultado e zero — e, numa ferramenta que exige controle positivo para devolver zero, o controle
passa e o zero sai **atestado**. O falso negativo fica mais convincente que o de `OP-598`, nao
menos.

## Por que vale

**Onde foi medido.** `research/tarefas/T-150/outbox/codigo/busca-literal.js`, funcao
`varrerComRg` (linha 250): para cada linha que o `rg` devolveu, o laco
`for (const termo of termos) if (casa(trecho, termo, fixo, ignorarCaso)) hits.push(...)`. `casa`
(`:255-258`) usa `toLowerCase().includes()` no modo literal e `new RegExp` no modo regex — isto e,
semantica de JavaScript contra a semantica do Rust/`rg`. Linha que so o `rg` casa e descartada
**sem contador, sem aviso e sem campo no resultado**.

**Cinco casos reproduzidos** nesta maquina (corpus de duas linhas, motor `rg-harness`), cada um
conferido contra o `rg` chamado diretamente sobre o mesmo arquivo:

| corpus contem | consulta | `rg` proprio | ferramenta |
|---|---|---|---|
| `µ(n)` (MICRO SIGN U+00B5) | `μ` (mu grego U+03BC) | achou | **zero, `controle_positivo.passou: true`** |
| `ς` (sigma final U+03C2) | `σ` (U+03C3) | achou | **zero, atestado** |
| `ſpectral` (LONG S U+017F) | `spectral` | achou | **zero, atestado** |
| `μ(n)` | `\p{Greek}` (modo regex) | achou | **zero** |
| `μ(n)` | `\pL\(n\)` (modo regex) | achou | **zero** |

Controles que passaram, e mostram que nao e a montagem do teste: `PERRON` buscado por `perron`
devolve 1; KELVIN SIGN U+212A buscado por `k` devolve 1.

**O que se perde ao nao fazer.** `µ`/`μ` e `ς`/`σ` nao sao exoticos **neste** repositorio — a
funcao de Moebius e o desvio aparecem em texto e em LaTeX, e `\p{...}` e sintaxe corrente de
`rg`. E o padrao nao e especifico de `busca-literal.js`: qualquer camada que chame um motor e
depois filtre a saida dele por criterio proprio tem a mesma porta. `portao-precedencia.js` e
qualquer futuro estagio hibrido `RAG + literal` sao candidatos a auditar pelo mesmo teste.

**O conserto e barato e local.** Contar as linhas que o motor devolveu e que nenhum termo
re-casou, expor esse numero no resultado, e lancar quando ele for maior que zero (`MOTOR_DIVERGIU`)
em vez de descartar. Um contador no laco e uma guarda antes do `return`.

## Custo estimado

**Baixo.** Duas linhas no ponto medido, mais um caso de teste com um dos cinco fixtures acima. O
que a torna cara, se ficar cara: varrer o repositorio atras de outras camadas que refiltram saida
de motor externo, e decidir caso a caso se a divergencia deve lancar ou so ser reportada — em
alguns lugares refiltrar e legitimo (recuperar **qual** padrao casou, que e a intencao original
do laco), e ali a correcao e atribuir a linha ao primeiro termo em vez de descarta-la.

## Critério de morte

A tarefa derivada **falha** se:

1. os cinco casos da tabela acima deixarem de reproduzir — isto e, se `rg` e `casa()` passarem a
   concordar nesses fixtures nesta maquina, a premissa cai; ou
2. depois do conserto, algum dos cinco casos ainda devolver `total_hits: 0` **com**
   `controle_positivo.passou: true`, em vez de lancar ou de reportar a divergencia — o conserto
   nao alcancou o dano; ou
3. varrendo o repositorio, `varrerComRg` de `busca-literal.js` for o **unico** ponto que refiltra
   saida de motor externo por matcher proprio — isto e, se o padrao nao generaliza, o achado e
   local e vira apenas o conserto de `T-150`, sem tarefa propria.

## Busca de duplicata

Buscado com `rg` (motor independente do `grep` defeituoso), em `research/oportunidades/`, pelos
padroes `descart|silenci|divergenc|matcher|toLowerCase|case.fold|paridade`: os vizinhos sao da
mesma familia — varredura que erra e ninguem compara — e nenhum e este mecanismo:

- `OP-598` — o abort de `-i -F`: falha do **binario**, nao divergencia entre dois matchers;
- `OP-253` — precedencia por lista de grafias le 0 de 1: falha por **cobertura de grafia**;
- `OP-311` — vocabulario por token unico produz falso **positivo**: sinal oposto;
- `OP-604` — as tres assinaturas do abort: outra camada do mesmo caso de `OP-598`.

Nenhuma cobre "o motor achou e o pos-filtro descartou". **Nao ha duplicata.**

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: o conserto local já está feito.** `research/ferramentas/busca-literal.js` tem a guarda 4 (`OP-606`, linhas 405-411 por `grep -a -n` com o padrão `OP-606` ou `diverg`), que conta as linhas divergentes e lança `MOTOR_DIVERGIU` em vez de descartá-las sem aviso. Ela foi promovida por `T-152` (`concluida`), e `T-152/outbox/resultado.md` §2.1 registra 5 de 5 casos reproduzidos antes do conserto. Os ramos 1 e 2 do critério de morte eram sobre esse ponto. O ramo 3, a varredura do padrão no repositório, continua sem medição e é o objeto de `OP-611`, que segue viva.

`T-150` está `bloqueada` por esta OP. Com a recusa a causa cai, e `T-150` passa ao `diretor` no degrau 8 da escada (causa já caiu). A errata do placar 12/12 de `T-150` é `OP-613`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
