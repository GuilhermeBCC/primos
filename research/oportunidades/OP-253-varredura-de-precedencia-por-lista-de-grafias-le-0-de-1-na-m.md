---
id: OP-253
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-059, portao de precedencia da montagem
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - legacy/brain/.research/RETRACTIONS.md@662e222bdca8
  - legacy/brain/.research/STATE.md@1abcb23d25b0
  - legacy/brain/REGISTRY.md@6b62cde389b4
  - legacy/labs_archive/ramsey_paley_clique/docs/MARTINGALE_POTENCIAL.md@dad6e882bf3f
  - research/ferramentas/validar.js@a38042ddbfe2
  - research/tarefas/T-059/bundle/arquivos/legacy/brain/.research/RETRACTIONS.md@662e222bdca8
atualizado_em: 2026-08-30
---

# OP-253 — varredura de precedencia por lista de grafias le 0 de 1 na montagem de T-059: as 17 grafias (incluindo LaTeX, corrigidas em nome de OP-074 e OP-093) nao alcancam 2 ln2 pi(n) de REGISTRY:208, e classe de bytes tambem falha em multibyte; so regex de distancia acha

## Oportunidade

O portao de precedencia do papel `montador-contexto` secao 2 manda buscar **por constante e termo
tecnico exato**, e a unica implementacao que as montagens usam e uma lista de grafias literais.
Essa lista e enumeracao de um conjunto aberto, e por isso o negativo que ela produz nao mede o que
declara medir. **Substituir lista por regex de distancia elimina a classe inteira, e nenhuma das
tres oportunidades anteriores sobre o mesmo defeito propos isso.**

## Por que vale

Medido na montagem de T-059 em 2026-08-20, na raiz do repositorio.

**Passo 1 — a lista, com as correcoes que OP-074 e OP-093 pediram.** Rodei 17 grafias, uma por
vez, na forma `grep -o -i -F -- "<grafia>" <arquivo> | wc -l`, sobre
`legacy/brain/REGISTRY.md`, `legacy/brain/.research/RETRACTIONS.md` e
`legacy/brain/.research/STATE.md`. As grafias foram `2ln2`, `2 ln 2`, `2\ln 2`, `2\ln2`,
`2 \ln 2`, `2\cdot\ln 2`, `2 log 2`, `2\log 2`, `1.386`, `1,386`, `central binomial`,
`binomial central`, `C(2n,n)`, `binom{2n}{n}`, `Omega`, `valoracao central` e
`Valoracoes Centrais` — ja incluindo as grafias LaTeX que `OP-093` mandou acrescentar.

Resultado: **0 ocorrencias em 17 de 17 grafias, nos tres livros-razao.**

**Passo 2 — o zero e falso.** A grafia real existe e esta em `legacy/brain/REGISTRY.md` linha 208,
dentro da propria linha do claim `C-093`:

    (ex.: 7 ~ 2·ln2·π(n))

O separador e ponto medio `U+00B7`, e nao ha espaco antes do `2` final de `ln2`. Nenhuma das 17
grafias alcanca essa forma.

**Passo 3 — a correcao obvia tambem falha.** A segunda tentativa usou classe de caracteres
cobrindo os separadores plausiveis:

    grep -n -o -E '2<espaco>*[·*.x×⋅]?<espaco>*(\\)?(ln|log)<espaco>*\{?2\}?|1[.,]386[0-9]*'

(onde `<espaco>` e a classe POSIX de espaco em branco, escrita aqui em forma parafraseada porque a
grafia literal dela e lida como wikilink pelo `validar.js` e derruba o preflight — `OP-124`.)

Resultado: **0 ocorrencias**, ainda. Classe de bytes nao casa caractere multibyte fora de locale
UTF-8, e `·` ocupa 2 bytes. Ou seja: quem corrigir a lista acrescentando o ponto medio a uma classe
continua lendo zero, e vai acreditar que corrigiu.

**Passo 4 — o que funciona.** Regex de distancia, que nao enumera separador nenhum:

    grep -n -o -E '2.{0,4}(ln|log|Ln|Log).{0,4}2|1[.,]386[0-9]*' legacy/brain/REGISTRY.md legacy/brain/.research/RETRACTIONS.md legacy/brain/.research/STATE.md

Le `1` ocorrencia — `legacy/brain/REGISTRY.md:208`, `2·ln2` — e `0` nos outros dois. Este e o
numero correto, e e o que a montagem de T-059 congelou.

**O que se perde ao nao fazer.** O negativo do portao de precedencia e usado para decidir se um
tema toca claim retratado. Um falso zero em `RETRACTIONS.md` deixa passar como inedita uma linha
que ja foi retratada — que e literalmente o defeito que a secao 2 do papel diz existir para
impedir (*"Foi busca por tema que fez uma cadeia algebricamente identica a um claim existente
passar meses como inedita"*). Nesta montagem o falso zero caiu do lado inofensivo, porque a
ocorrencia perdida estava no `REGISTRY` e nao no `RETRACTIONS`; nada garante isso na proxima.

**Por que nao e duplicata das tres anteriores — e este e o ponto.** `OP-074`, `OP-093` e `OP-149`
mediram instancias do mesmo defeito e **as tres propuseram corrigir a lista**: acrescentar o
simbolo da conclusao, acrescentar as grafias LaTeX, acrescentar as grafias perdidas. A montagem de
T-059 rodou com a lista ja corrigida por `OP-074` e `OP-093` e mesmo assim leu 0 de 1. A conclusao
que as tres anteriores nao tiram e que **o instrumento esta errado, nao o seu conteudo**.

## Custo estimado

Baixo, e a maior parte e decisao e nao codigo. Nao existe hoje ferramenta unica que implemente o
portao de precedencia — cada montagem escreve o seu `grep` a mao, que e a raiz da variacao. O
trabalho e (a) escrever a varredura uma vez, com regex de distancia mais normalizacao Unicode e
`LC_ALL=C.UTF-8`; (b) decidir onde ela mora, `research/ferramentas/` sendo o lugar obvio; (c)
reescrever a secao 2 de `montador-contexto.md` para mandar rodar a ferramenta em vez de mandar
"buscar por constante e termo tecnico exato", que e instrucao que cada agente implementa
diferente.

O custo real e o falso positivo: `.{0,4}` casa `2 log 2` em contexto nenhum relacionado, e a
varredura de corpus inteiro desta montagem devolveu 31 acertos em
`legacy/labs_archive/ramsey_paley_clique/docs/MARTINGALE_POTENCIAL.md`, todos irrelevantes. Isso e
aceitavel num portao cuja falha cara e o falso negativo, mas precisa estar escrito.

## Critério de morte

A tarefa derivada falha se, construida a varredura por regex de distancia e rodada sobre os tres
livros-razao mais o corpus `legacy/` e `research/`, ela **nao** alcancar pelo menos uma ocorrencia
que a lista de 17 grafias perde. Isto e verificavel agora e o alvo ja esta nomeado:
`legacy/brain/REGISTRY.md:208`. Se a nova varredura tambem ler zero ali, o diagnostico desta
oportunidade esta errado e a causa e outra.

Falha tambem se a taxa de falso positivo tornar a saida inutilizavel — criterio operacional: mais
de 200 acertos no corpus completo para uma unica constante, volume em que o montador nao consegue
mais triar a mao e voltaria a usar lista.

## Busca de duplicata

Buscado em `research/oportunidades/` por `grep -l -i "varredura\|grafia\|precedencia"` e leitura
dos titulos das 41 oportunidades roteadas para esta ordem no despertar de 2026-08-20.

Encontradas tres relacionadas, e nenhuma cobre esta:

- `OP-074` — a lista de termos nao inclui o simbolo da conclusao do documento migrado; o negativo
  e artefato da lista. **Propoe corrigir a lista.**
- `OP-093` — a varredura cobre unicode e ASCII mas nao LaTeX; a uniao le 8 e a lista corrigida le
  7. **Propoe corrigir a lista.**
- `OP-149` — varredura por lista perdeu 2 de 5 ocorrencias de `3/2` dentro do proprio arquivo alvo
  (manifesto de T-054 reporta 3, sao 5). **Propoe corrigir a contagem.**

`OP-179` e `OP-247` sao de outra classe: dizem que o portao mede **simbolo** e nao **forma**, e
seguem valendo depois de esta ser resolvida — uma varredura de simbolo perfeita ainda nao acha
colisao de forma.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
