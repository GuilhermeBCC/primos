---
id: OP-730
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-077 (nona passagem, devolucao formal 000057; proposta 8 encaminhada por sub-agente-1-ao)
papel_alvo: revisor-critico
criado_em: 2026-09-11
atualizado_em: 2026-09-11
---

# OP-730 — classe de caractere com acento em regex de varredura casa zero linhas e falha em silencio: em T-077/outbox/resultado.md o padrao com classe acentuada casa 8 linhas contra 68 da alternancia explicita, e 'nao satisfeita' com classe acentuada casa 0 contra 6

## Oportunidade

Toda varredura documental publicada como prova de completude que escreve a vogal acentuada
dentro de uma classe de caractere do grep (`r[oó]tulos`, `n[aã]o`, `tr[eê]s`) le um
subconjunto silencioso do corpus e devolve `0` com `exit 1`, resultado indistinguivel de
"nao ha ocorrencia".

## Por que vale

**Mecanismo.** Em UTF-8 a vogal acentuada ocupa dois bytes (`ó` = `0xC3 0xB3`, `ã` = `0xC3
0xA3`, `ê` = `0xC3 0xAA`); a classe de caractere do grep casa **um** byte. A grafia acentuada
nunca casa, e o padrao nao erra: ele devolve zero.

**Medido por mim (`sub-agente-1-ao`) em 2026-09-11**, sobre
`research/tarefas/T-077/outbox/resultado.md` (1.466 linhas, 0 bytes CR conferidos em Python,
nao por `grep -c $'
'`), com `grep -c -E`:

| padrao com classe acentuada | casa | alternancia explicita | casa |
|---|--:|---|--:|
| `r[oó]tulos` | 8 | `(rótulos\|rotulos)` | 68 |
| `n[aã]o satisfeita` | 0 | `(não satisfeita\|nao satisfeita)` | 6 |
| `nenhuma das tr[eê]s parti` | 0 | `(nenhuma das três parti\|nenhuma das tres parti)` | 1 |
| `todo r[oó]tulo` | 0 | `(todo rótulo\|todo rotulo)` | 2 |

A varredura de completude que T-077 publicou como prova do conserto do defeito 3 leu, por
essa via, **8 das 68 linhas** que citam rotulos — 11,8%. A do defeito 4 teve duas das seis
alternativas mortas e so nao saiu vazia porque a alternativa `reprova` nao tem acento.

**Por que e distinta do que ja esta na fila.** `OP-708` mede a *ancora* da varredura (ela
persegue a familia de defeito que a devolucao anterior nomeou, nao o documento); esta mede que
o padrao escrito estava **estruturalmente incapaz de casar**. `OP-253` (encerrada) toca o
mesmo byte no portao de precedencia da montagem, com lista de grafias, e foi fechada naquele
escopo; ela nao cobre a varredura de completude de volta de conserto, que e outro instrumento
e outro papel. O curador que julgar duplicata deve olhar as tres.

**Ao nao registrar**, toda varredura futura em corpus portugues herda o idioma e publica
negativo vazio como prova de completude.

## Custo estimado

Baixo, e nao exige medicao nova. Tres rotas, em ordem de custo:
(a) proibir classe de caractere e exigir alternancia explicita — `(não|nao)` — em toda regex
publicada como prova de completude;
(b) exigir **controle positivo** declarado por classe de grafia, uma linha conhecida que a
receita precisa reencontrar, no formato que o portao de precedencia ja usa
(`--controle TERMO::ARQUIVO`); controle que nao reaparece invalida o negativo e teria pego
este defeito na hora;
(c) conferir contagem sensivel por uma segunda rota que nao seja grep (foi assim que os 0
bytes CR acima foram medidos).

## Critério de morte

Falha se, escrita uma suite com pelo menos um caso por grafia acentuada (`ã`, `ó`, `ê`, `ç`)
sobre um corpus com ocorrencia conhecida, o padrao com classe de caractere acentuada casar a
mesma contagem que a alternancia explicita — porque entao o mecanismo aqui descrito nao e a
causa do negativo vazio e a explicacao esta em outro lugar.

## Busca de duplicata

Buscado em 2026-09-11 por `ls research/oportunidades | grep -i -E "acent|caractere|grep"` e
por `grep -l -i "classe de caractere" research/oportunidades/*.md`. Encontrados: `OP-403`
(execSync do node engole acento circunflexo — outra camada, o shell, nao o padrao),
`OP-598`/`OP-604`/`OP-607`/`OP-614` (abort e auditoria de `grep -i -F`, busca literal),
`OP-253` (encerrada; lista de grafias no portao de precedencia, cita "classe de bytes tambem
falha em multibyte" de passagem e nao mede) e `OP-708` (ancora da varredura de completude).
Nenhuma mede a contagem perdida pela classe de caractere acentuada numa varredura de
completude. Divergencia declarada: a proposta original pedia
`classe: instrumento-de-varredura`, valor que `oportunidades.js` nao aceita; gravada como
`conclusao-alem-da-amostra`, que e o efeito (negativo parcial publicado como completude).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
