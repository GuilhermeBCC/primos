---
id: OP-443
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-105 (agente-1, agente-cientifico), medido na etapa 0 ao montar o bundle
papel_alvo: diretor
medido_em:
  - research/tarefas/T-105/tarefa.md@39894a7b88fd
  - research/tarefas/T-106/tarefa.md@c8b241896582
  - research/tarefas/T-072/outbox/propostas.md@52f6ce668440
  - research/ferramentas/propor.js@be424bfd496b
criado_em: 2026-08-26
atualizado_em: 2026-08-30
---

# OP-443 — propor.js confirmar descarta a classe declarada em prosa e grava 'pesquisa' por default sem avisar: a proposta que criou T-105 e T-106 declara 'classe pretendida: plataforma' e as duas nasceram 'classe: pesquisa', porque o campo '- classe:' de bloco tarefa so entrou no template em 2026-08-25 13:32, depois de a proposta ser escrita e confirmada

## Oportunidade

`propor.js confirmar` grava `classe: pesquisa` sempre que o bloco `### tarefa:` nao traz a
chave exata `- classe:` (`propor.js:179`, `String(p.classe || "pesquisa")`), e nao imprime
nada quando cai no default. Proposta congelada **antes** de 2026-08-25 13:32 nao podia
trazer essa chave — ela nao existia no template de bloco `tarefa` — entao a classe que o
executor declarou em prosa foi descartada em silencio. Falseavel: se um bloco `### tarefa:`
sem `- classe:` produzir aviso no console de `confirmar`, ou se a classe declarada em outra
grafia chegar a `tarefa.md`, este achado morre.

## Por que vale

**Medido em 2026-08-26, na etapa 0 de `T-105`.** A proposta de origem esta congelada em
`research/tarefas/T-072/outbox/propostas.md` (2026-08-24) e declara, nos dois blocos de
tarefa que `agente-3` confirmou no mesmo ato:

| bloco | linha | declarado na proposta | gravado na `tarefa.md` |
|---|--:|---|---|
| `### tarefa: varrer todos os estados…` → `T-105` | 31 | `- classe pretendida: plataforma` | `classe: pesquisa` |
| `### tarefa: calibrar a janela…` → `T-106` | 48 | `- classe pretendida: plataforma` | `classe: pesquisa` |

**Nao e truncamento — e descarte.** O leitor de campo casa
`/^-\s*([a-z_]+)\s*:\s*(.+)$/i` (`propor.js:57`): `[a-z_]+` nao admite espaco, entao
`classe pretendida` nao e chave. E a linha tambem nao entra como continuacao do campo
anterior, porque `propor.js:68` recusa explicitamente continuacao que comece com `-` ou `#`
(guarda escrita para `OP-138`). A linha inteira e jogada fora. Rodando o leitor **de hoje**
contra o bloco congelado, `p.classe` volta `undefined` e as chaves lidas sao
`titulo, objetivo, morte, porque, tipo` — `classe` nao esta entre elas.

**A janela e datada e fechada.** `git log -S` sobre a string do template em
`research/ferramentas/propor.js` da um unico commit, `f56755fe9d2a`
(`2026-08-25 13:32:25 -0300`): e quando `- classe:` entrou no template de bloco `tarefa`
(`propor.js:114`, rotulado `(OBRIGATORIO durante congelamento)`). A `propostas.md` de
`T-072` foi escrita em 2026-08-24 e `T-105` foi criada em `2026-08-24T22:53:08.604Z` —
**antes** do campo existir. O executor sabia do problema e contornou em prosa: o preambulo
do arquivo (linhas 17-21) cita `OP-212` e diz que a classe pretendida vai declarada em cada
bloco "para que a correcao seja de quem mediu, e nao do carimbo". A correcao nunca chegou,
porque nada le prosa.

**O rotulo nao e cosmetico: e sinal de roteamento vivo.** `propor.js:181` recusa proposta
com `congelamentoPesquisaAtivo(tarefasRoot) && classe === "pesquisa"`, e `OP-441` (aberta,
2026-08-26) mede que esse portao **continua recusando**. `OP-114` mede que
`retrospectiva.js` le `classe` para o pulso, e conserto de plataforma rotulado `pesquisa`
entra na contagem como hipotese testada. Nos dois casos o valor errado nao fica parado.

**O que nao afirmo.** `T-105` foi bloqueada por `OP-378` em `eventos/000004`
(`2026-08-25T03:52:59Z`, ator `codex-root`) e destravada 12 h 41 min depois
(`eventos/000005`). O motivo gravado em `000003` julga pelo **objetivo** ("o objetivo exige
nova varredura experimental"), nao pelo campo. Nao ha medicao que ligue o carimbo aquele
bloqueio, e nao afirmo que ligue. O que se mede e mais estreito e basta: o unico campo
legivel por maquina que distingue plataforma de pesquisa carregava o valor oposto ao
declarado, entao nenhum registro podia contradizer a classificacao.

**O que se perde ao nao fazer:** toda tarefa nascida do canal de propostas antes de
`f56755fe9d2a` carrega uma classe que ninguem declarou, e o campo passa a medir a data do
template em vez do objeto da tarefa.

## Custo estimado

**Baixo**, e separavel:

1. **avisar** — `confirmar` imprimir a classe gravada quando cair no default (uma linha de
   `console.log`, o mesmo remedio que `OP-138` propos para o criterio de morte). Isso nao
   conserta o passado, mas fecha a torneira;
2. **re-derivar as duas tarefas da janela** — `T-105` e `T-106` sao os casos conhecidos, e a
   classe declarada esta congelada na origem. Trocar `classe` na `tarefa.md` **nao** e
   coberto pelos `objetivo_sha256`/`instrucoes_sha256` do evento `000001`, que carimbam
   objetivo e instrucoes, nao a classe — mas quem decide se a reescrita cabe fora do fluxo e
   o `diretor`, nao quem mede.

O que a encarece e so decidir se o mesmo conferidor pedido no item 2 de `OP-431`
(comparar `tarefa.md` com a proposta que a originou) passa a cobrir tambem `classe`,
`papel` e `prioridade` — provavelmente sim, e ai as duas oportunidades se resolvem juntas.

## Critério de morte

Escrever um `propostas.md` de teste com um bloco `### tarefa:` **sem** `- classe:` e rodar
`propor.js confirmar`. Se a saida do comando nomear a classe gravada, o buraco de aviso nao
existe e esta oportunidade morre.

Morre tambem, pelo lado do passado, se o bloco `### tarefa: varrer todos os estados` de
`research/tarefas/T-072/outbox/propostas.md` **nao** declarar `plataforma` — porque entao
`pesquisa` em `T-105` e o valor correto e nao ha divergencia a consertar.

Falha por motivo oposto se o conserto passar a casar chaves aproximadas (`classe
pretendida`, `classe alvo`): ai o parse inventa campo a partir de prosa, que e pior que o
silencio. O teste que separa os dois: `- classe pretendida: plataforma` tem de continuar
**nao** sendo lido como `classe`, e o aviso e que informa o revisor.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (nao-log) por `classe`, `carimb`, `propor.js`,
`classe pretendida` e `residuo-de-conserto`.

- **`OP-212`** (`encerrada`, 2026-08-19) — *"propor.js confirmar carimba role
  agente-cientifico, classe pesquisa e prioridade 3 em toda tarefa criada"*. **Mesmo campo,
  outro objeto.** Ela mede o escritor com valor fixo e foi encerrada quando `confirmar`
  passou a ler `p.classe`; esta mede o que sobra **depois** desse conserto — a proposta
  congelada antes do template, que o leitor novo nao alcanca. Nao reabrir `OP-212`: o que
  ela pedia foi feito;
- **`OP-431`** (`aberta`) — mesma tarefa `T-105`, **outro campo e outro mecanismo**: la o
  `objetivo` e o `criterio_de_morte` sao **cortados no primeiro newline** (residuo de
  `OP-138`); aqui a `classe` e **descartada inteira** por chave que nao casa. Vizinhas e
  complementares — `OP-431` ja nomeia `T-105` pelo corte *"que e o estado de"* — e o
  conferidor do item 2 dela e o lugar natural de fechar as duas;
- **`OP-429`** (*"o conserto de OP-291 esta so no gerador"*) — **mesmo eixo, outro
  conserto**: conserto que entra na ferramenta nao re-deriva o artefato ja produzido;
- **`OP-114`** (`planejar.js` carimba `classe pesquisa`) e **`OP-135`** (`papel` carimbado
  fixo) — **outra ferramenta** (`planejar.js`), mesma familia de campo carimbado;
- **`OP-441`** (`aberta`) — o portao `congelamentoPesquisaAtivo` ainda recusa. Citada aqui
  como consumidor vivo do campo, nao como duplicata: ela mede o portao, esta mede o valor
  que o portao le;
- **`OP-285`**, **`OP-348`**, **`OP-368`**, **`OP-374`** — `propor.js confirmar`, defeitos
  de raiz, idempotencia e rotulo de recusa. Nenhum toca a classe gravada.

Nenhuma oportunidade trata da classe declarada em proposta congelada antes de o campo
existir. Nova.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
