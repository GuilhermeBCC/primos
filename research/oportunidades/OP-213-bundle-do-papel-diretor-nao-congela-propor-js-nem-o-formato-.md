---
id: OP-213
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-057 (proposta 5 do executor agente-1, confirmada por agente-2 no parecer RC-T-057)
papel_alvo: montador-contexto
criado_em: 2026-08-19
medido_em:
  - research/ferramentas/oportunidades.js@35f60ed1c457
  - research/ferramentas/planejar.js@ae72f9cfbfd5
  - research/tarefas/T-057/bundle/arquivos/research/ferramentas/despertar.js@18c861d849a7
  - research/tarefas/T-057/bundle/arquivos/research/ferramentas/tarefas.js@6cad24652671
  - research/tarefas/T-057/bundle/arquivos/research/governanca/papeis/diretor.md@590023eadeed
  - research/tarefas/T-057/bundle/instrucoes.md@704a5710d11d
  - research/tarefas/T-057/bundle/papel.md@3f9c179db8ff
atualizado_em: 2026-08-26
---

# OP-213 — bundle do papel diretor nao congela propor.js nem o formato de propostas.md, e o papel nao consegue produzir a saida que diretor.md secao 6 exige so com o bundle

## Oportunidade

O bundle montado para uma ordem de papel `diretor` nao congela `propor.js` nem o formato de
`outbox/propostas.md`, e `diretor.md` §6 nomeia como saidas do papel ferramentas que o bundle
tambem nao carrega — entao o executor tem de escolher entre **entregar sem a saida que o papel
exige** ou **ler fora do bundle, contra `instrucoes.md`**.

## Por que vale

**Medido nesta rodada, sobre o bundle de `T-057`:**

| fato | evidencia |
|---|---|
| o bundle congelou 40 fontes | evento `000007` da tarefa, `463.397 B`, Exclusoes vazia |
| das 21 ferramentas de `research/ferramentas/`, congelou **2** | `ls bundle/arquivos/research/ferramentas/` devolve exatamente `despertar.js` e `tarefas.js` |
| `propor.js` **nao** esta la | ausente da mesma listagem |
| `planejar.js` **nao** esta la | ausente da mesma listagem |
| `diretor.md` §6 declara as saidas do papel | *"tarefas, via `research/ferramentas/planejar.js`"*, atualizacao de `lab.md`, oportunidades, proposta de encerramento |
| `DESPERTAR.md` §4 e `instrucoes.md` restringem a escrita | *"O bundle e o seu mundo; escreva apenas na `outbox/`"* |
| o executor leu fora do bundle e declarou | `resultado.md` §4: *"`cat research/ferramentas/propor.js` — para saber a forma exata de `outbox/propostas.md`"* |

**A contradicao e estrutural, e nao um esquecimento deste bundle.** As saidas que `diretor.md`
§6 exige nao cabem em `outbox/`: `planejar.js` escreve em `research/tarefas/`, `labs.js` em
`research/labs/`, `oportunidades.js` em `research/oportunidades/`. O **unico** canal que
concilia "produzir fila" com "escrever so na outbox" e `outbox/propostas.md` — e o formato
desse arquivo mora em `propor.js`, que o bundle nao carrega.

**Nao e duplicata de `OP-141` pelo mecanismo.** `OP-141` mede que `montar-contexto.js` **nao
conseguia** congelar ferramenta nenhuma (`parseMarkdownFile` devolvia `null` para o cabecalho
`// research-meta`). Essa causa **caiu** e foi verificada: o evento `000007` de `T-057`
congelou duas ferramentas. Aqui a maquinaria funciona e o que falta e a **regra de quais
ferramentas um papel precisa** — o montador acrescentou as 8 linhas a mao, escolhendo pelo
objeto da tarefa, e nao ha nada que diga "papel `diretor` precisa de `propor.js`".

**O que se perde ao nao fazer:** todo bundle de papel `diretor` ou `planejador` reproduz a
mesma escolha entre entregar incompleto e violar a instrucao do bundle. Nesta rodada o
executor escolheu declarar em vez de silenciar, que e o comportamento certo — mas o fluxo nao
deve depender de o executor ser honesto sobre uma contradicao que ele nao criou.

## Custo estimado

**Baixo a medio.** A peca barata: uma lista, por papel, das ferramentas que aquele papel
opera, lida por `montar-contexto.js` no plan — o `arquivo_do_papel` ja e conhecido no momento
da montagem.

O que encarece: decidir se o remedio e congelar a ferramenta ou **documentar o formato de
`propostas.md` fora do `.js`**. A segunda e mais barata e mais estavel (o executor precisa do
formato, nao do codigo), e talvez torne a primeira desnecessaria para este caso — mas nao para
`diretor.md` §6, que nomeia `planejar.js` como saida e continua sem rota.

## Criterio de morte

Montar um bundle novo para uma ordem de papel `diretor` e, sem ler nada fora dele, produzir as
saidas que `diretor.md` §6 exige.

- **falha** se o formato de `outbox/propostas.md` nao for derivavel do bundle;
- **falha** se a rota para "tarefas, via `planejar.js`" continuar sem resposta dentro do
  bundle — isto e, se o papel continuar declarando uma saida que o mundo dele nao alcanca;
- **falha tambem** se congelar as ferramentas do papel estourar o teto de contexto de 1 MB —
  nesse caso o resultado e quantos bytes, e o remedio e documentacao e nao congelamento.

## Busca de duplicata

Buscado em `research/oportunidades/` por `bundle`, `montar-contexto`, `ferramenta`, `papel`,
`propor`. Lidas as candidatas:

- **`OP-141`** (`aberta`) — `montar-contexto.js` nao congelava nenhuma das 21 ferramentas.
  **Nao cobre**: aquela causa caiu e foi verificada no evento `000007` de `T-057`; esta mede o
  que sobra depois do conserto, que e a **ausencia de regra por papel**;
- **`OP-143`** — `bundle/papel.md` sai com ponteiro em vez do papel integral. **Nao cobre**:
  eixo do documento do papel, nao das ferramentas que o papel opera. Citada porque o montador
  de `T-057` a nomeou no evento `000007` e a mitigou congelando `diretor.md` em
  `bundle/arquivos`.

## Decisao

**Encerrada em 2026-08-26 junto de `OP-143` e `OP-196`.** O papel diretor passou a declarar
uma única rota compatível com isolamento: escreve tarefas, oportunidades, atualizações e
encerramentos em `outbox/propostas.md`, no formato de `research/ferramentas/propor.js`; outro
ator confirma e as ferramentas canônicas fazem a escrita global.

O planejador de contexto extrai do próprio papel os caminhos `research/ferramentas/*.js`,
congela-os e fecha seus `require()` relativos. A medição descartável produziu **41 fontes**,
incluindo `propor.js`, `tarefas.js` e `metadata.js`, em **530.709 bytes**; portanto não
estourou o teto. A allowlist marcou `propostas.md` como opcional e a regressão passou sem
leitura fora do bundle.
