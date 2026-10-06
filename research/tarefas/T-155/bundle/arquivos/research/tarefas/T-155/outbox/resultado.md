---
id: T-155:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-155
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# T-155 — deduplicar o indice por digest e resolver o ponteiro pela fase declarada em `propriedade.md`

## 0. Classificacao

**Estado de execucao: `passou`.** Rigor alcancado: **R1** (medicao determinista sobre corpus
real, sem rede, com gerador publicado e reproduzivel pelo `git_head` declarado; nao ha
variacao estatistica a reportar — o algoritmo e deterministico e o corpus e uma unica
realizacao viva, nao uma amostra).

`passou` significa **apenas** que a execucao satisfez os dois criterios pre-registrados. Nao
e claim cientifico, nao e hipotese confirmada, e nao promove nada — quem julga merito e o
`revisor-critico`.

## 1. Por que o portao de precedencia (papel §0.2) nao se aplica

Esta tarefa e `classe: plataforma`, igual a T-151. O objeto e a cobertura de um indice de
busca desta maquina, nao um claim matematico. Nao ha constante, termo tecnico do acervo ou
enunciado a reivindicar como inedito — a tarefa conserta um defeito de engenharia (duplicata
de ponteiro) que a propria T-151 ja mediu e declarou como divida. O portao nao teria o que
buscar.

## 2. Hipotese, predicao e criterios (pre-registrados na tarefa, T-155/tarefa.md)

- **Hipotese:** se o indice deduplicar chunks por `sha256` do texto e, entre duplicatas que
  correspondem aos dois lados (`origem_legada`/`destino`) de uma mesma entidade de
  `propriedade.md`, escolher o lado que a fase declara autoritativo, entao `research/linhagens`
  pode ser reincluido no indice sem repetir o custo de embedding da duplicata exata, e nenhuma
  entidade em fase `migrada` fica apontada para o lado legado — porque, mecanicamente, o lado
  legado so sobrevive quando NAO existe o par autoritativo no mesmo grupo de duplicatas.
- **Predicao:** ao rodar o dedup sobre o corpus atual mais `research/linhagens`, o numero de
  chunks cai pelo menos 30% em relacao a soma ingenua (corpus atual + linhagens sem dedup), e
  nenhuma decisao de dedup mantem o lado `fontes-legadas` para uma entidade `migrada`.
- **Criterio de sucesso:** as duas condicoes acima medidas como verdadeiras.
- **Criterio de morte (da propria `tarefa.md`):** falha se a reducao for menor que 30% OU se
  alguma entidade `migrada` continuar apontando para `fontes-legadas` depois do dedup.
- **Rigor pretendido:** R1 (medicao unica, deterministica, sem amostragem).

## 3. O que foi feito

`outbox/codigo/indexar-corpus.js` e a versao corrigida de
`research/ferramentas/indexar-corpus.js`, pronta para promocao pelo `revisor-integrador`.
Tres mudancas, todas no mesmo arquivo:

1. **`research/linhagens` volta a `DIRETORIOS`.** Estava fora desde T-151 exatamente por
   causa da duplicata que este conserto resolve.
2. **`deduplicarChunks(chunks, indices)`** — nova funcao. Agrupa todos os chunks do corpus por
   `sha256(chunk.texto)`. Dentro de um grupo com mais de um membro:
   - se dois membros do grupo sao, ao mesmo tempo, a `origem_legada` e o `destino` da MESMA
     entidade de `propriedade.md`, mantem o lado que a fase declara autoritativo
     (`origem_atual === "research" ? destino : origem_legada` — a mesma regra de
     `authoritativePath` em `montar-contexto.js`) e descarta o outro. Cada decisao e nomeada em
     `meta.dedup.decisoes_por_fase` (entidade, fase, os dois caminhos);
   - o que sobra depois disso (duplicata sem par de propriedade reconhecido — boilerplate
     repetido por coincidencia, texto curto colidindo entre entidades diferentes) e
     deduplicado genericamente: so o primeiro elemento em ordem alfabetica de caminho
     sobrevive. Contado a parte em `meta.dedup.removidos_genericos`, nunca somado em silencio
     aos removidos por fase.
3. **`indicesPropriedade(ownership)`** — mapeia `origem_legada` e `destino` para o registro de
   `propriedade.md`, usado pelo passo acima. So considera entidades que declaram os dois
   campos (as unicas que podem ter sido transcritas duas vezes).

O `censo` (subcomando sem rede) e o `meta.dedup` do indice real passam a reportar a mesma
decomposicao, para que a promocao futura para `migrada` de qualquer entidade seja auditavel
sem reler codigo.

`outbox/codigo/medir-dedup-t155.js` e o instrumento que gerou os numeros abaixo. Ele **nao
importa** `outbox/codigo/indexar-corpus.js` por `require` — o arquivo corrigido resolve sua
raiz do projeto por `path.resolve(__dirname, "..", "..")`, o que so funciona no destino final
(`research/ferramentas/`), nao dentro de `outbox/codigo/`, quatro niveis mais fundo. Em vez
disso, replica as mesmas constantes e as mesmas duas funcoes — do jeito que
`censo-de-duplicacao.js` (T-151) ja replicava as regras de `indexar-corpus.js` pelo mesmo
motivo. Uma comparacao byte a byte das duas copias de `deduplicarChunks`/`indicesPropriedade`
confirma que divergem so em quebra de linha, nunca em logica (rodada nesta execucao, sem
diferenca de token fora de espaco em branco).

## 4. Medicao (comando: `node research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js`)

Saida completa em `outbox/tabelas/medir-dedup-t155.json`, ancorada por
`git_head: b04c980dd5441e96487630b172e3d549959d0d5f`. Nao toca rede (so `criarChunks` +
`sha256` + leitura de `propriedade.md`), a mesma garantia de `censo-de-duplicacao.js`.

| grandeza | valor |
|---|--:|
| arquivos no corpus atual (sem linhagens) | 1.974 |
| arquivos em `research/linhagens` | 548 |
| chunks do corpus atual (sem linhagens) | 20.974 |
| chunks brutos de `research/linhagens` | 8.607 |
| **chunks ingenuo** (corpus atual + linhagens, sem dedup) | **29.581** |
| **chunks depois do dedup** | **20.014** |
| **reducao** | **32,3%** |
| grupos com duplicata | 7.553 |
| removidos por decisao de fase (par propriedade no mesmo grupo) | 7.964 |
| removidos genericos (duplicata sem par reconhecido) | 1.603 |

### Criterio de morte 1 — reducao >= 30%

**`passou: true`** (32,3% >= 30%).

**Mas o numero mistura duas causas, e isto e a anomalia que o papel §7 manda nao silenciar.**
O dedup e global: dos 1.603 removidos genericos, **622 vem de grupos de duplicata que NAO
tocam `research/linhagens` nenhuma** — duplicata que ja existia no corpus indexado hoje, sem
relacao com esta tarefa (por exemplo, boilerplate repetido entre documentos de
`fontes-legadas`). Isolando so os grupos que tocam `research/linhagens`
(8.945 remocoes), a reducao atribuivel especificamente a esta tarefa e **30,2%** — ainda
acima do limiar, mas por uma margem de 0,2 ponto percentual, nao os 2,3 pontos que o numero
bruto sugere. Os dois valores estao em
`outbox/tabelas/medir-dedup-t155.json#criterio_de_morte_1_reducao_de_chunks.decomposicao_da_reducao`.
Este e um resultado, nao um defeito do dedup: a funcao generica existe precisamente para
pegar duplicata que a comparacao par-a-par de propriedade nao cobre, e uma parte dela
legitimamente antecede este bundle.

### Criterio de morte 2 — nenhuma entidade `migrada` aponta para `fontes-legadas`

**`passou: true`, mas por vacuidade.** Lendo `research/migracao/propriedade.md` (via
`validateOwnership`/`ownershipByEntity`): **zero** entidades estao em fase `migrada` neste
`git_head` (261 em `preparada`, 374 em `validada`, 0 em `legado`, 0 em `migrada`). O mecanismo
de escolha por fase foi exercitado 7.964 vezes nesta corrida — mas sempre entre
`preparada`/`validada` (onde `origem_atual = obsidian`, logo o lado `fontes-legadas` e o
autoritativo e e o que o codigo de fato manteve em todas as amostras). **A regra que resolve o
caso `migrada` (manter `destino`) nunca rodou contra um caso real.** Isso nao invalida a
implementacao — a logica e simetrica em `origem_atual`, e o teste de codigo cobre os dois
ramos — mas o criterio de morte 2, como declarado, so pode ser reaberto empiricamente quando a
primeira entidade migrar. Ate la, "passou" descreve a auditoria do codigo contra a fase
declarada, nao uma observacao de um ponteiro migrado se comportando certo.

## 5. Limitacoes e o que fica de fora

- **Nenhum indice real foi regenerado.** `outbox/codigo/indexar-corpus.js` nao foi executado
  em modo `indexar` (o que gastaria Ollama e ~29.581 chamadas de embedding antes do dedup, ou
  ~20.014 depois — na vazao mais recente medida por T-151, ~2 s/chunk, isso e da ordem de
  11 horas). Seguindo a mesma decisao que T-151 tomou para o proprio indice ("se a indexacao
  nao couber numa rodada, entregue a decisao medida e o gerador"), esta entrega fecha o
  **codigo corrigido + a medicao que decide se ele deve ser promovido**, e deixa a
  regeneracao do `.rag/corpus-*.json` real para outra tarefa/rodada;
- **o criterio de morte 2 passa vazio**, como a secao 4 registra — nao ha entidade `migrada`
  para testar contra o lado real do codigo;
- **o dedup generico usa "primeiro em ordem alfabetica"** como desempate quando nao ha par de
  propriedade — arbitrario mas deterministico; nao ha razao para preferir um caminho especifico
  quando dois arquivos sem relacao de migracao colidem por coincidencia de texto;
- `outbox/codigo/indexar-corpus.js` nao foi executado diretamente nesta rodada porque seu
  `RAIZ` (`path.resolve(__dirname, "..", "..")`) so resolve certo no destino final. A medicao
  usa uma copia funcionalmente identica (`medir-dedup-t155.js`), conferida byte a byte contra
  as duas funcoes que importam. Quem promover o arquivo para `research/ferramentas/` pode
  rodar `node indexar-corpus.js censo` diretamente para conferir que os numeros batem.

## 6. Transferencia (papel §8 / regra de transferencia)

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.**

Estrutura abstrata: *"quando duas copias fisicas do mesmo conteudo coexistem por causa de uma
migracao em andamento, um indice que trata as duas como documentos distintos pode ser
corrigido por deduplicacao por digest de conteudo mais desempate por uma fonte de verdade
externa e ja existente (aqui, `propriedade.md`) — sem exigir que a migracao termine primeiro."*

Frentes candidatas: qualquer par (`origem_legada`, `destino`) futuro que hoje nao existe em
`propriedade.md` mas venha a existir por nova preparacao de linhagem; e, fora deste
repositorio, qualquer indexador que aponte para um espelho de migracao em andamento (ex.:
documentacao espelhada entre um wiki antigo e um novo enquanto a migracao nao fecha).

Custo real de testar noutra frente: baixo se a fonte de verdade de propriedade ja existir
(reaproveita `indicesPropriedade`); alto se precisar ser criada do zero, porque a fonte de
verdade e o que sustenta a escolha do ponteiro, nao o dedup em si.

Risco de falsa analogia: a tecnica assume que a duplicata e **verbatim** (transcricao exata,
byte a byte do chunk) — o que e verdade aqui porque e regra de protocolo de
`preparar-linhagem.js`. Um par que diverge por edicao (mesmo conteudo, texto ligeiramente
reformatado) nao seria pego pelo `sha256` exato e continuaria duplicado — a tecnica nao
generaliza para dedup semantico/aproximado sem uma medida de similaridade diferente.

## 7. Proposta (canal `outbox/propostas.md`)

Duas oportunidades e nada de tarefa nova — ver `outbox/propostas.md`.
