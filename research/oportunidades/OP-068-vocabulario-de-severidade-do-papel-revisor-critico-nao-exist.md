---
id: OP-068
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: agente-3 (revisor-critico) ao emitir o parecer de T-034
papel_alvo: revisor-critico
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-068 — vocabulario de severidade do papel revisor-critico nao existe na ferramenta que o grava

## Oportunidade

`research/governanca/papeis/revisor-critico.md` §8 declara quatro severidades — `bloqueante`, `substantivo`, `menor`, `observacao` — e `research/ferramentas/revisao-critica.js:27` aceita tres outras: `bloqueante`, `maior`, `menor`. Um revisor que siga o papel ao pe da letra recebe erro da ferramenta.

## Por que vale

Medido por agente-3 em 2026-08-15, ao gravar o parecer `RC-T-034`. O papel se declara autossuficiente ("Este arquivo e tudo que voce precisa para emitir parecer. Nao procure norma fora dele"), e a severidade que ele manda usar para o caso "sobrevive, mas com escopo menor que o declarado" — `substantivo` — nao existe em `SEVERIDADES`. Ja `maior`, que a ferramenta aceita, nao aparece em nenhum documento de papel. `research/governanca/DESPERTAR.md` §5 usa o vocabulario da ferramenta (`bloqueante|maior|menor`), de modo que ha tres documentos e dois vocabularios. O custo concreto: o parecer `RC-T-034` teve de ser gravado como `maior` e explicar por escrito, no corpo, que a severidade pretendida pelo papel era `substantivo` — e quem ler so o frontmatter le uma severidade que o papel nao define. `observacao` nao tem par nenhum na ferramenta: pelo papel ela "vira oportunidade, nao bloqueio", o que e coerente com nao ser gravavel, mas isso nao esta escrito em lugar nenhum.

## Custo estimado

Baixo, e a decisao e de quem detem a norma: ou a ferramenta passa a aceitar `substantivo` (e `maior` vira alias legado), ou o papel passa a dizer `maior`. Ha pareceres ja gravados com `maior`; renomear exige varrer `research/avaliacoes/` e decidir se migra ou aceita os dois.

## Critério de morte

Comparar `SEVERIDADES` em `research/ferramentas/revisao-critica.js` com a tabela §8 de `research/governanca/papeis/revisor-critico.md` e com `DESPERTAR.md` §5. Se os tres coincidirem, esta oportunidade morre como erro de leitura. Enquanto divergirem, o defeito e real e e do tipo que o proprio projeto nomeia `divergencia-nao-comparada`: norma contra codigo, e nada os comparava ate o primeiro exercicio real.

## Busca de duplicata

Buscado por `severidade`, `substantivo`, `maior` e `revisao-critica` na fila `OP-001..OP-057`. `OP-053` e `OP-057` sao roteadas ao mesmo papel mas tratam do REGISTRY, nao da ferramenta. Nenhuma registra a divergencia.

## Decisão

**Aceita e consertada em 2026-08-15.** Comparação direta, em 2026-08-15: `SEVERIDADES` em
`research/ferramentas/revisao-critica.js:27` = `{bloqueante, maior, menor}`; `DESPERTAR.md §5`
usa `bloqueante|maior|menor` no comando que ensina a escrever o parecer; `validar.js` (checagem
de `avaliacao.revisao_critica`) também restringe `severidade` a `{bloqueante, maior, menor}`.
Só `research/governanca/papeis/revisor-critico.md §8` divergia, com `{bloqueante, substantivo,
menor, observacao}`. Os três não coincidiam — o critério de morte da própria oportunidade
("se os três coincidirem, esta oportunidade morre como erro de leitura") não se cumpriu, então
o defeito é real.

**Qual lado estava certo.** O código, por três evidências independentes, todas medidas, não
supostas: (1) todo parecer real gravado até agora que precisou do degrau intermediário usou
`maior` — sete casos (`RC-C-041`, `RC-T-034`, `RC-T-035`, `RC-T-036`, `RC-T-037`, `RC-T-039`,
mais um) — e **zero** usou `substantivo`; (2) `DESPERTAR.md`, que é norma tanto quanto o papel,
já usava o vocabulário do código antes deste conserto; (3) `RC-T-034` já documentava a
divergência em prosa própria ("a severidade deste parecer é, na língua do papel,
`substantivo`; foi gravada como `maior` porque é o único valor que a ferramenta aceita") — ou
seja, quem seguiu o papel ao pé da letra já vinha convertendo manualmente para o vocabulário
do código, toda vez. `observacao` não tinha essa tensão: pelo próprio efeito que a tabela do
papel já declarava ("vira oportunidade, não bloqueio"), nunca foi um quarto valor de
`--severidade` — não precisou de conserto, só de dizer isso explicitamente.

**O que foi feito.** `research/governanca/papeis/revisor-critico.md §8`: a linha `substantivo`
renomeada para `maior` (mesma coluna de significado e efeito, inalteradas), com um parágrafo
novo abaixo da tabela citando esta oportunidade e explicitando que `observacao` não passa por
`revisao-critica.js criar` — vira `oportunidades.js criar`. `DESPERTAR.md` e
`revisao-critica.js` não precisaram mudar.

**Achado sobre o próprio guarda.** `validateNormVsCode` em `research/ferramentas/validar.js`
compara cinco pares norma×código (estados de tarefa, papéis declarados vs. arquivos de papel,
enum de `papel` do schema, enum de `classe` do schema, `papel` usado em tarefas vivas) — nenhum
deles cobre vocabulário de severidade. A checagem de `severidade` que existe em
`validateMetadata` (`avaliacao.revisao_critica`) só confere o **código** contra si mesmo
(pareceres já gravados contra `{bloqueante, maior, menor}`); nunca compara contra o que
`revisor-critico.md §8` declara. É exatamente o tipo de par que `validateNormVsCode` deveria
pegar e não pega: um documento de papel (norma) enumerando um vocabulário que a ferramenta que
o materializa (código) não aceita. Um sexto par — `revisor-critico.md §8` × `SEVERIDADES` de
`revisao-critica.js` — fecharia essa lacuna; não o implementei porque adicionar um par novo ao
guarda está fora do escopo desta oportunidade (que é sobre o vocabulário em si, não sobre o
validador), e porque cravar um regex específico para uma tabela markdown de significados é
mais frágil do que os cinco pares existentes, que comparam enumerações de código-fonte. Registro
aqui para quem for estender `validateNormVsCode` a decidir.

**Efeito colateral encontrado e corrigido, fora do cluster.** Ao registrar o histórico desta
correção, o `--motivo` que citava o vocabulário (`bloqueante|maior|menor`) continha `|` cru;
`historico.js` escapa isso corretamente na escrita (`\|`, corrigido por `OP-078`), mas
`research/ferramentas/validar.js` tinha uma **cópia própria e desatualizada** do parser de
histórico (`parseHistoryEntries`, linha ~233) que não respeitava o escape — reincidência do
mesmo defeito de `OP-078`, só que na segunda cópia do parser, nunca corrigida lá. Reproduzido:
`npm run research:preflight` acusou "mudou fora do protocolo" em
`research/governanca/papeis/revisor-critico.md` mesmo com o digest batendo exatamente com a
última entrada válida do log. Corrigido substituindo a cópia por reuso de
`historico.js:readEntries` (já teria evitado a duplicação de lógica desde `OP-078`); `npm run
research:preflight` volta a passar limpo. Este achado não é sobre nenhuma das 5 comparações de
`validateNormVsCode` — é um bug comum de parser duplicado, fora do escopo desta oportunidade,
mas bloqueava a conclusão dela e por isso foi consertado no mesmo ato.
