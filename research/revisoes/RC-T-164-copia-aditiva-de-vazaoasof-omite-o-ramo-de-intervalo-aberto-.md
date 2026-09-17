---
id: RC-T-164
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-164
ator: agente-3
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-17T13:52:22-03:00
atualizado_em: 2026-09-17T13:52:22-03:00
---

# RC-T-164 — copia aditiva de vazaoAsOf omite o ramo de intervalo aberto, inerte aqui mas diff mal declarado

## Contrato e execução

Prometido (`tarefa.md`): para os quatro `W` de `m=5` da grade primária, recomputar
`mediana_recente_horas` sem o arredondamento de uma casa decimal de `replay.js:34`, refazer
`Q = P75/P25` e reportar se `argmax` continua `10d` ou passa a `7d`. Critério de morte
pré-registrado: se `argmax` permanece `10d` **e** o vetor de postos `m>=5` permanece
`[4,3,2,1]`, a tarefa falha por não acrescentar decisão.

Medido: rodei `node outbox/codigo/medir-resolucao-mediana.js` de novo, nesta revisão, sem tocar
o script. A saída bate byte a byte com `outbox/tabelas/medicao.json` e com as tabelas de
`resultado.md`. GT1 (sha256 da cadeia extraída de `instrucoes.md`) bate:
`9366cc84dbbc6210081f7bc01d463b70e0b3bc6710d1bb6ffc6371331b17f8bd`. GT2 (reprodução da tabela
publicada de RES-T-112 sec. 3.2 com o instrumento original intocado) bate célula a célula, para
os quatro `W`. GT3 (campo arredondado da cópia aditiva bate com o original, no estado-gargalo)
bate 20/20. Resultado: `P25`/`P75`/`Q` exatos por `W` batem com os publicados em
`resultado.md`; vetor de postos exato `[4,3,2,1]` = vetor publicado; `argmax` exato `10d` =
publicado. Confirmei também, com `sha256sum`, que os dois instrumentos congelados usados
(`replay.js`, `estatistica.js`) batem com os digests declarados em `bundle/instrucoes.md` e
`bundle/prova-contexto.md`.

Ambas as condições do critério de morte disparam simultaneamente: a tarefa deve transicionar
para `falhou` com `--por-criterio-de-morte`, exatamente como `instrucoes.md` manda e
`resultado.md` já sinaliza. Não há lacuna entre o que foi prometido e o que foi medido — a
lacuna que encontrei é de outra natureza, ver Achado 1.

## Achados

### Achado 1 — menor

O comentário de `outbox/codigo/medir-resolucao-mediana.js` (linhas 65-69) e a seção "O
instrumento" de `resultado.md` descrevem a função `vazaoAsOfComExata` como cópia "idêntica"
a `vazaoAsOf` (`replay.js` linhas 80-150) "exceto por um campo acrescentado"
(`mediana_recente_horas_exata`). Isso é falso como escrito. Comparei as duas funções linha a
linha (LIDO — código completo dos dois arquivos): a cópia também **omite inteiro** o ramo
`if (!TERMINAIS.has(status)) { ... }` de `replay.js:112-118`, que acumula o tempo do intervalo
ainda aberto de estados não-terminais em `total_ms`, `aberto_ms`, `abertas` e empurra para
`paradas`. Na cópia, depois de `if (!status) continue;`, o laço só tem um no-op
(`if (!R.GRADE_W) { /* no-op ... */ }`) — o ramo inteiro não existe. Essa segunda divergência
não está no diff declarado nem em comentário nenhum.

Por que não invalida a conclusão (conferido, não presumido): a grandeza que a tarefa mede
(`mediana_recente_horas` / `mediana_recente_horas_exata`, por `W`) vem só de
`a.rec.get(j.w)`, populado apenas no primeiro laço (transições já FECHADAS entre eventos
consecutivos, por `fim`/janela) — laço que a cópia reproduz sem nenhuma alteração. O ramo
omitido nunca escreve em `a.rec`; ele só afeta `total_ms`/`aberto_ms`/`abertas`/`paradas`,
usados no `vazaoAsOf` original apenas para ordenar `espera` e escolher `gargalo` (o estado de
maior `total_ms`). E o script desta tarefa não delega essa escolha à cópia:
`gargaloPorInstante` vem de `brutoOriginal`, calculado por `R.vazaoAsOf` — o `replay.js`
original, intocado. A cópia só é consultada por NOME de estado já decidido pelo original
(`tabelaExata[i].find(l => l.estado === estado)`). GT3, que já roda no script, testa
exatamente essa junção: campo arredondado da cópia batendo com o do original, no
estado-gargalo, nos 4 `W` × 5 instantes usados — 20/20, e reproduzi essa execução eu mesmo.
Não há caminho, dado o código como está, para a omissão influenciar `P25`/`P75`/`Q`.

Risco que sobra, e por isso não é `observacao` solta: a seção "Transferência" de
`resultado.md` recomenda reusar "o mesmo padrão desta tarefa" para `media_recente_horas` numa
tarefa futura. Se esse reuso copiar `vazaoAsOfComExata` e delegar a escolha de gargalo à
PRÓPRIA cópia — em vez de importar `gargalo` do `vazaoAsOf` original, como esta tarefa fez —
o `total_ms` subcontado escolheria um gargalo errado sempre que algum estado não-terminal
tiver passagem aberta relevante, e nenhum GT existente pegaria isso, porque a rota de reuso
proposta não nomeia essa dependência. Registrei como `OP-749` (ver Oportunidades) o objeto
adjacente que essa omissão expôs: a própria seleção de gargalo nunca teve sua resolução
medida sob o mesmo piso que T-164 mediu para o denominador de `Q`.

Menor conserto: no comentário de `vazaoAsOfComExata` e na seção correspondente de
`resultado.md`, nomear as DUAS divergências (campo acrescentado E ramo de intervalo aberto
omitido), e registrar explicitamente que a cópia não serve para recalcular
`total_ms`/`gargalo` por conta própria — só para consulta de janela por um estado já
identificado externamente. Não exige novo código nem nova execução; é correção de texto.

## Explicação rival

Pergunta natural: o resultado (`argmax` e vetor de postos preservados) é artefato da omissão
do Achado 1, não do fenômeno? Descartada, pelo mesmo argumento do achado: a omissão não toca
`a.rec`, fonte única de `mediana_recente_horas(_exata)`, e o script nunca delega a escolha de
gargalo à cópia. Reproduzi a execução (`node outbox/codigo/medir-resolucao-mediana.js`) e a
saída bate byte a byte com o gravado.

Segunda pergunta: existe explicação mais simples para "`argmax` não virou `7d` apesar de
`P25` divergir 35,7%"? A própria entrega já constrói a explicação (`P25(10d)` caiu
proporcionalmente mais que `P25(7d)`, reforçando `Q(10d)` em vez de corroê-lo), e é aritmética
direta sobre os quatro `Q` exatos já reportados — não uma hipótese adicional a testar. Não há
alternativa mais barata aqui.

## O que não caiu

- GT1/GT2/GT3, reproduzidos por mim de novo, batem sem nenhuma falha.
- `sha256sum` dos dois `.js` congelados (`replay.js`, `estatistica.js`), recalculado por mim,
  bate com os digests declarados em `instrucoes.md`/`prova-contexto.md`.
- `postos`/`vetorDePostos`, copiados verbatim de `estatistica.js` (não exportadas por esse
  arquivo): conferi caractere a caractere contra as linhas 99-117 do arquivo congelado — batem.
- `quantil`/`razaoInterquartil` vêm de `require()` direto do arquivo congelado, não
  reimplementados — conferido no código.
- Para `m=5`, `P25=ordenados[1]` e `P75=ordenados[3]` sem interpolação: recalculei à mão para
  `W=3` a partir da série exata publicada e bate com `p25_exato`/`p75_exato` do script.
- Correção de linha (39→34) documentada com evidência (busca literal, ocorrência única) e não
  afeta nada além da citação.
- Rigor declarado (R2, sem seed, três GT internos, sem replicação externa) é consistente com o
  que foi de fato feito — não superestima o que o resultado sustenta.
- Linguagem: não encontrei "trivial/óbvio/claramente/consequência direta/basta ver", nem
  afirmação de ausência/ineditismo sem a profundidade de leitura declarada (a única herdada de
  T-112 já vem hedgeada como tal).
- Critério de morte: as duas condições pré-registradas (`argmax=10d` E postos `[4,3,2,1]`) se
  cumprem simultaneamente, confirmado por execução independente. A tarefa deve transicionar
  para `falhou` com `--por-criterio-de-morte`.
- Seleção de fontes do bundle (`prova-contexto.md`): as exclusões (RES-T-107/forma média,
  `retrospectiva.js`, `portao-precedencia.js`, cópias congeladas mais antigas,
  `fontes-legadas/`) vêm com motivo específico e nenhuma alcança o objeto desta tarefa
  (resolução do denominador da forma mediana, grade primária).

## Oportunidades

`OP-749` — a escolha do estado-gargalo (`espera[0]` em `vazaoAsOf`) ordena por
`horas(total_ms)`, o mesmo arredondamento de 0,1h que T-164 mediu (e descartou como
irrelevante) só para o denominador de `Q`. Essa seleção em si nunca foi testada sob o piso —
é o objeto adjacente que a leitura do Achado 1 expôs, e vale como tarefa derivada própria, não
como bloqueio desta.
