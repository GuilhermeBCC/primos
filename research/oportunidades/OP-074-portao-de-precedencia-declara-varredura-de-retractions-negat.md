---
id: OP-074
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-036 (agente-3, revisor-integrador), achado 1 de RC-T-036
papel_alvo: montador-contexto
criado_em: 2026-08-15
medido_em:
  - research/tarefas/T-036/manifesto-montagem.md@af4c50aa8a3e
atualizado_em: 2026-08-30
---

# OP-074 — portao de precedencia declara varredura de RETRACTIONS negativa a partir de lista de termos que nao inclui o simbolo da conclusao do documento migrado, e o resultado negativo e artefato da lista

## Oportunidade

O portao de precedencia de uma tarefa de migracao declara `RETRACTIONS` varrida e negativa a
partir de uma lista de termos escolhida a mao; quando a lista nao inclui o simbolo em que a
**conclusao do documento migrado** esta escrita, o resultado negativo e propriedade da lista e
nao de `RETRACTIONS` — e nenhuma ferramenta compara as duas coisas.

## Por que vale

Medido em `T-036`, contra o arquivo real `obsidian/brain/.research/RETRACTIONS.md` (2.593 B):

| termo buscado pelo portao | ocorrencias |
|---|--:|
| `multinomial`, `P-007`, `C-091`, `C-092`, `C-093`, `C-094`, `Kummer` | **0** cada |
| `C_k` — **nao buscado** | **1** (linha 7: `R-04 ... "C_k = O(k) forte" ... C-004`) |

O portao (`T-036/manifesto-montagem.md`) escreve, ele proprio, a hipotese do documento como
`C_k ~ (k-1)*C`, e na mesma secao declara *"nenhuma retratacao toca a linha: buscado
multinomial, P-007, C-091..C-094, Kummer ... zero ocorrencias"*. O simbolo da conclusao ficou
fora da propria busca que o portao usa para liberar a linha.

**Nao e contradicao matematica, e nao afirmo que seja.** `RC-T-036` mediu que o `C_k` de
`C-003`/`C-004`/`R-04` e a constante da cadeia CRT da fronteira `F-01`, e o `C_k^(k)` do
documento e amplitude de ruido de Kummer — objetos distintos sob o mesmo simbolo. O defeito e
de **procedimento**: o portao adotou registrar colisao de notacao como padrao proprio (registrou
`M_k`/`C-082` explicitamente, *"para voce nao cruzar"*) e nao o cumpriu na colisao que cai sobre
a conclusao.

O que se perde ao nao fazer: quem classificar para a fase `migrada` le um portao que afirma
varredura limpa e nao recebe ponteiro para a unica retratacao que compartilha simbolo e forma
funcional com a conclusao. As duas leituras erradas sao simetricas e caras — retratar um
pre-registro legado legitimo por confundi-lo com `R-04`, ou ressuscitar a forma linear de `R-04`
por confundi-la com este documento.

O eixo e generico e reincidente por construcao: cada migracao futura monta um portao novo, com
uma lista de termos nova, escolhida a mao pelo montador. `OP-070` e `OP-071` ja demonstraram que
defeito de padrao de migracao se reproduz a cada lab (`T-035` e `T-036`, dois prefixos).

## Custo estimado

Baixo, em duas partes separaveis:

1. **conserto pontual** — uma frase no portao de `T-036`, registrando a colisao `C_k` no mesmo
   formato da colisao `M_k` ja registrada, e corrigindo a afirmacao de varredura para o que ela
   de fato cobriu. Sem reexecucao, sem digest refeito: os artefatos preparados **nao** precisam
   ser tocados, e a integracao ja ocorreu sem depender disso;
2. **conserto de padrao** — exigir que a lista de termos do portao inclua os simbolos da
   conclusao do documento, ou derivar a lista do proprio corpo em vez de escolhe-la a mao.
   Ordem de horas se virar regra escrita; ordem maior se virar ferramenta que extrai simbolos.

O que a encarece: decidir **onde** a regra mora. O portao e artefato de `montar-contexto`, mas a
lista de termos e julgamento, nao mecanica.

## Criterio de morte

A tarefa derivada **falha** se, tomando os portoes de precedencia ja escritos (`T-035`, `T-036`,
e os proximos), a regra proposta nao mudar nenhuma lista de termos — isto e, se em todos eles a
lista ja contiver os simbolos da conclusao do documento migrado. Nesse caso `T-036` e ocorrencia
unica e a regra e peso morto.

Falha tambem se a extracao dos "simbolos da conclusao" nao for decidivel sem julgamento
cientifico: se identificar o simbolo exigir entender o documento, a regra nao pertence ao
montador e esta oportunidade esta roteada ao papel errado.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `precedenc`, `RETRACTIONS` e `portao`. Encontradas
e conferidas como eixo diferente:

- `OP-070` (allowlist da outbox nao preve o `.log.md`) e `OP-071` (`criado_em` carimba a data da
  migracao) — mesmas tarefas, mecanica de ferramenta, nao conteudo do portao;
- `OP-073` (inventario cobre so `.md`) — nasceu do achado 2 do mesmo parecer, e trata de **rota
  de migracao de artefato**, nao de varredura de retratacao;
- `OP-028` (despertar nao entrega oportunidades ao montador) — roteamento de achado, nao
  conteudo do portao;
- `OP-051`, `OP-053`, `OP-032`, `OP-003` — divergencia dentro do REGISTRY/ledger, nao o
  procedimento que o portao usa para consultar `RETRACTIONS`.

Nenhuma cobre "a lista de termos do portao nao inclui o simbolo da conclusao". Nova.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
