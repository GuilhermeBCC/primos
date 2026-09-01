---
id: OP-544
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: RC-PROP-LINGUAGEM-ASERCAO, achado 1
papel_alvo: diretor
criado_em: 2026-08-31
medido_em:
  - research/entregas/PROP-LINGUAGEM-ASERCAO.md@f8343042cb63
  - research/tarefas/T-095/outbox/dados-contagens.csv@21a7ce67f6f5
atualizado_em: 2026-09-01
---

# OP-544 — avaliar uma asercao sem publicar poder discriminante recria o defeito de RC-T-126: 3 das 39 linhas do CSV de C-074 passam com qualquer denominador

## Oportunidade

Um avaliador que publica `verdadeiro` sem publicar **quantas linhas separaram a asercao de uma
variante falsa** produz um veredito com aparencia de conteudo que pode nao carregar conteudo
nenhum. Uma asercao pode ser verdadeira nos dados enquanto os dados nao tem poder de
distingui-la de uma adulteracao.

## Por que vale

**Medido em 2026-08-31**, refazendo a avaliacao da §3 de `PROP-LINGUAGEM-ASERCAO` contra o
mesmo artefato — `research/tarefas/T-095/outbox/dados-contagens.csv`, 39 linhas, todas dentro
do dominio declarado (`p ≡ 1 mod 4`, `5 ≤ p ≤ 409`, `p` de 5 a 409):

| denominador | batem | falham |
|---|--:|--:|
| `/1536` (declarada) | **39** | 0 |
| `/1537` (adulterada) | **3** | 36 |

A proposta registra `36 / 0` e `0 / 36`. As tres linhas de diferenca sao estas:

| p | a | `c4_M0` | numerador `p²−22p+81+4a²` |
|--:|--:|--:|--:|
| 5 | 1 | 0 | **0** |
| 13 | −3 | 0 | **0** |
| 17 | 1 | 0 | **0** |

Nelas `0 = 0/1536 = 0/1537`. Sao **algebricamente mudas**: satisfazem a igualdade para qualquer
denominador. Poder discriminante real contra `/1537`: **36 de 39 (92,3%)**.

**A consequencia nao e aritmetica, e de desenho.** Se o CSV tivesse apenas as tres linhas mudas,
`/1537` sairia `verdadeiro` e o avaliador imprimiria `batem: 3, falham: 0`. Ninguem saberia que
a medicao nao mediu nada.

Isso e **`RC-T-126` um andar acima**: la, `plan_found` era invariante ao conteudo porque fechar
o destino era reencontrar a propria frase; aqui, `verdadeiro` seria invariante ao conteudo
sempre que a amostra nao discriminar. A linguagem nasce para matar esse defeito e o recria na
propria saida.

## Custo estimado

Uma coluna no resultado da avaliacao, decidida **agora**, enquanto o formato da §4 ainda e
rascunho: junto de `batem` e `falham`, o numero de linhas que **mudam de veredito** entre a
asercao declarada e uma variante adulterada. Retroativo depois custa mudanca de formato e
reavaliacao de tudo que ja tiver sido avaliado.

O que fica em aberto para quem executar, e nao esta decidido aqui: **qual** variante serve de
sonda. Perturbar um coeficiente por vez e o mais simples; um enunciado com muitos coeficientes
pode exigir criterio proprio.

## Critério de morte

Esta oportunidade morre se for medido que, no conjunto de artefatos realmente disponiveis, o
poder discriminante nunca fica abaixo de 100% — isto e, se linhas mudas forem propriedade
exclusiva deste CSV e nao um risco geral. Basta um segundo artefato com linha muda para ela
sobreviver; basta a inexistencia delas em toda a amostra disponivel para ela cair.

## Busca de duplicata

Buscado em `research/oportunidades/` por `discriminant|poder de distin|linhas mudas|degenerad`
e lidas as candidatas:

- **`OP-089`** (aberta): fala em "poder discriminante", mas e afirmacao **matematica** — a
  estatistica de O(p) de Mertens contra Cramer. Mesmas palavras, dominio diferente: aquela e
  sobre um resultado, esta e sobre a ferramenta que julga resultados;
- **`OP-536`** (aberta): *"conferir existencia da citacao nao confere sentido, e esse degrau nao
  tem dono"*. **Vizinha e complementar**, nao duplicata: aquela mede que ninguem tem o DEVER de
  conferir se a citacao sustenta o efeito; esta mede que, quando alguem conferir por avaliacao,
  o resultado precisa dizer o quanto conferiu.

Nenhuma mede o poder discriminante da propria avaliacao. Nao e duplicata.

## Decisão

**Aceita em 2026-09-01.** Achado correto e reconfirmado: `research/tarefas/T-095/outbox/dados-contagens.csv`
não mudou desde a medição (sha256 truncado `21a7ce67f6f5`, idêntico ao `medido_em`), então as
três linhas algebricamente mudas (`p=5,13,17`, numerador `0`) e o poder discriminante de 92,3%
continuam exatamente como medidos. Nota de precisão: `research/entregas/PROP-LINGUAGEM-ASERCAO.md`
**mudou** desde o `medido_em` desta OP (hash truncado hoje `9f7af14d68e4`, contra
`f8343042cb63` pinado) — outra rodada de `RC-PROP-LINGUAGEM-ASERCAO` já reescreveu a §8 do
documento (fronteira com o harness) nesse intervalo. Não invalida o achado: a mudança é em outra
seção (§8, não §3/§4), e o CSV que sustenta a medição numérica é o mesmo.

Bloqueado por algo real, fora do meu alcance: `papel_alvo: diretor`, e o "custo estimado" da
própria OP já entrega a decisão pendente — acrescentar a coluna de poder discriminante ao
formato da §4 **enquanto ela ainda é rascunho**, decisão de desenho de uma proposta ativa que
outra rodada está editando neste exato período (`RC-PROP-LINGUAGEM-ASERCAO`). Editar
`PROP-LINGUAGEM-ASERCAO.md` agora — um documento `investigacao.proposta` em `rascunho`, alvo de
parecer concorrente em andamento — para inserir minha própria escolha de formato seria decidir
por conta própria um desenho que o papel do diretor existe para arbitrar, com risco real de
colidir com a edição paralela já em curso no mesmo arquivo. Fica registrado para quem finalizar
o formato da §4: publicar, ao lado de `batem`/`falham`, quantas linhas mudam de veredito entre a
asserção declarada e uma variante adulterada.
