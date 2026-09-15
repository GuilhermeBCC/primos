---
id: OP-730
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-077 (nona passagem, devolucao formal 000057; proposta 8 encaminhada por sub-agente-1-ao)
papel_alvo: revisor-critico
criado_em: 2026-09-11
atualizado_em: 2026-09-15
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

## Correção do diagnóstico — 2026-09-15

A afirmação universal da seção `Mecanismo` precisa de qualificação: a classe
opera como bytes no locale `C` testado, mas reconhece os caracteres multibyte
nos locales UTF-8 testados. A medição histórica acima não registra o locale;
não se pode atribuir retrospectivamente uma configuração que não foi guardada.

Reprodução persistida: teste `OP-730: classes acentuadas dependem do locale,
alternancia preserva as duas grafias`, em `research/testes/busca-literal.test.js`.
Ele invoca `grep -c -E` diretamente, com `LC_ALL` no ambiente do filho, sobre
dois registros conhecidos por caso, cobrindo `ã`, `ó`, `ê`, `ç`. Para cada uma
das quatro classes: locale `C` dá 1 linha contra 2 da alternância; `C.UTF-8`
dá 2 contra 2. São contagens de linhas, não ocorrências nem densidades.

Comando da suíte nesta máquina (não altera o PATH global):

```powershell
node -e 'const {spawnSync}=require("node:child_process"); const env={...process.env}; const key=Object.keys(env).find(k=>k.toLowerCase()==="path"); env[key]="C:/Program Files/Git/usr/bin;"+env[key]; const r=spawnSync(process.execPath,["--test","research/testes/busca-literal.test.js"],{env,stdio:"inherit"}); process.exit(r.status??1);'
```

Resultado: 26 testes, 24 aprovados, dois skips de outros casos por abort de grep
não reproduzido, zero falhas. O teste OP-730 passou sem skip, com GNU grep 3.0.

O critério de morte original tem resultado diferente conforme o locale:
a igualdade pedida ocorre em UTF-8, mas o defeito continua reproduzível em `C`.
Por isso esta OP permanece aberta para a prevenção do negativo parcial sob
locale inadequado, não para proibir classes acentuadas universalmente. A
regressão não corrige nem revalida a varredura histórica da T-077; não se
alterou sua outbox, seu bundle ou qualquer norma nesta rodada.

## Prevenção operacional posterior — 2026-09-15

`auditarGrep` agora inspeciona os padrões de regex e recusa classes multibyte
quando não verificou o locale de execução (`seguro: false`,
`depende_locale: true`). Não presume que o ambiente do auditor seja o ambiente
do comando auditado. A resposta orienta alternância explícita e controle das
grafias, sem gerar uma transformação automática que pudesse mudar a regex.

O teste `OP-730: auditor nao aprova classes multibyte sem verificar locale`
exercita as quatro grafias do achado, padrão posicional, `-e` separado e
grudado, `--regexp=` e múltiplos padrões. Controles preservam alternância,
busca `-F`, nome de arquivo acentuado e colchete literal escapado.
Pelo comando de suíte com PATH do filho documentado acima: 27 testes,
25 aprovados, dois skips de abort não reproduzido e zero falhas.

Encerramento do defeito operacional: as receitas nomeadas não recebem mais
aprovação silenciosa do auditor e há regressão para a diferença entre os
locales. Não é proibição normativa de regex, garantia sobre qualquer dialeto
de shell, nem fiscalização de comandos que não passam pelo auditor.
A medição histórica da T-077 permanece datada e não foi reemitida; esta
correção não declara que aquela varredura foi completa.
