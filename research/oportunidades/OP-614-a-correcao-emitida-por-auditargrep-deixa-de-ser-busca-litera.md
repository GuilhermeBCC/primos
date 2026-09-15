---
id: OP-614
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-152 (parecer de merito RC-T-152, agente-3, achado proprio)
papel_alvo: zelador
criado_em: 2026-09-05
atualizado_em: 2026-09-14
---

# OP-614 — a correcao emitida por auditarGrep deixa de ser busca literal quando a flag longa traz valor separado (--context 1, --max-count 2, --after-context 2) e e identica a entrada para fgrep: 3 grafias medidas

## Oportunidade

`auditarGrep` corrige `-F` para `-E` **escapando o padrao**, porque uma regex com todo
metacaractere escapado casa exatamente a cadeia original. Quando a linha de comando traz uma
**flag longa com valor separado** (`--context 1`, `--max-count 2`, `--after-context 2`), o valor
numerico cai na lista de argumentos soltos, e o escape e aplicado **nele** em vez de no padrao. A
correcao emitida roda, sai com status 0 e **casa linhas que uma busca literal nao casaria**.

## Por que vale

**Onde esta.** `research/ferramentas/busca-literal.js`, `auditarGrep`: o ramo de flags longas
(`a.startsWith("--")`) trata `--ignore-case`, `--fixed-strings`, `--regexp` e `--file`, e para todo
o resto executa `continue` **sem consumir o argumento seguinte**. Isso esta certo para o veredito
(`seguro` continua `false`, nao ha falha aberta) e errado para a correcao: o valor da flag entra em
`soltos`, e `if (!alvos.length && !grudados.length && soltos.length) alvos.push(soltos[0])` elege o
**primeiro solto** como padrao — que e o numero, nao o padrao.

**Medido nesta rodada** (`agente-3`, degrau de merito de `T-152`, por caminho proprio). Corpus de
uma linha contendo `axb` e **nao** contendo `a.b`; uma busca literal por `a.b` tem de devolver
**0 linhas**, e a correcao foi executada como argv contra o `grep` real:

| entrada | correcao emitida | linhas devolvidas |
|---|---|---:|
| `grep -iF a.b alvo.txt` | `grep -iE a\.b alvo.txt` | 0 — correta |
| `grep -C1 -iF a.b alvo.txt` | `grep -C1 -iE a\.b alvo.txt` | 0 — correta |
| `grep -iF -ea.b alvo.txt` | `grep -iE -ea\.b alvo.txt` | 0 — correta (o conserto de `T-152`) |
| `grep --context=1 -iF a.b alvo.txt` | `grep --context=1 -iE a\.b alvo.txt` | 0 — correta |
| `grep --context 1 -iF a.b alvo.txt` | `grep --context 1 -iE a.b alvo.txt` | **2** |
| `grep --max-count 2 -iF a.b alvo.txt` | `grep --max-count 2 -iE a.b alvo.txt` | **1** |
| `grep --after-context 2 -iF a.b alvo.txt` | `grep --after-context 2 -iE a.b alvo.txt` | **2** |

A grafia com `=` (`--context=1`) corrige certo, porque o valor nunca vira argumento solto. E a
**separada** que quebra.

**Segunda metade, latente:** para `fgrep -i PADRAO arq` a funcao devolve `seguro: false`
corretamente, mas a `correcao` emitida e **`fgrep -i PADRAO\ arq`** — ainda `fgrep`, que e
`grep -F` por definicao. Nao ha posicao de `-F` para trocar por `-E`, entao a correcao e a propria
entrada com o padrao escapado, e executa-la reproduziria o abort. Nesta maquina `fgrep` nao existe
como binario (`spawnSync` devolve erro sem status), entao o dano **nao e reproduzivel aqui hoje**;
o defeito e de codigo, nao de efeito medido.

**O que se perde ao nao fazer.** Este e o mesmo mecanismo do achado 3 de `RC-T-150` — *"a correcao
mira o argumento errado"* —, que `T-152` consertou para a grafia curta grudada (`-ePADRAO`) e para
a partida por aspas. A metade das flags longas com valor separado ficou. Uma correcao que roda,
sai com exit 0 e casa mais do que a busca literal casaria e **pior que uma recusa**: ela devolve um
resultado que parece o resultado certo.

## Custo estimado

**Baixo.** Uma lista `LONGAS_COM_VALOR` (`--context`, `--after-context`, `--before-context`,
`--max-count`, `--regexp`, `--file`, `--devices`, `--directories`, `--binary-files`, `--label`,
`--color`) e a mesma disciplina ja aplicada as curtas: consumir o argumento seguinte quando a
forma for separada, e nada quando vier com `=`. Para `fgrep`, trocar o `argv[0]` por `grep -E` em
vez de nao ter onde trocar. Mais um caso de teste por grafia.

## Critério de morte

A tarefa derivada **falha** se:

1. as tres grafias da tabela deixarem de reproduzir — se `--context 1 -iF a.b` ja emitir correcao
   com o **padrao** escapado, a premissa cai; ou
2. depois do conserto, alguma grafia hoje correta (`-iF`, `-C1 -iF`, `-ePADRAO`, `--context=1`)
   passar a emitir correcao errada, ou algum comando **sao** passar a ser recusado — trocar falha
   aberta por falha fechada nao serve; ou
3. o conserto exigir executar o `grep` para decidir qual argumento e o padrao — `auditarGrep` e
   vendida como **funcao pura sobre argv**, e uma versao que precisa rodar o comando para
   audita-lo nao serve ao caso de uso que a justifica.

## Busca de duplicata

Buscado por `npm run research:buscar` (motor `rg-harness`, 0 linhas divergentes, 4 lotes) em
`research/oportunidades` pelos termos `auditarGrep`, `correcao`, `escaparRegex`, `flag longa`:
`OP-607` e a vizinha exata e **nao e esta** — la o defeito e o `i += 1` incondicional das flags
**curtas**, que produzia falha aberta (`seguro: true`), e ele esta consertado e conferido. Aqui o
veredito esta certo e a **correcao** e que mira o argumento errado, em flags **longas**. O achado 3
de `RC-T-150` e o ancestral do mecanismo, mas foi escrito e fechado sobre a grafia curta grudada.
**Nao ha duplicata.**

## Decisão

### Correção operacional — 2026-09-14

A sonda Node chamando `auditarGrep` reproduziu as duas metades antes da edição:
`--context 1 -iF a.b` preservava `a.b` sem escape, e `fgrep -i a.b` continuava
chamando `fgrep`. O parser vivo agora consome valores separados das opções longas
com argumento obrigatório, mantendo o valor fora dos candidatos a padrão.
`fgrep` é substituído por `grep -E` depois do escape, sem deslocar os índices
usados para localizar os padrões. A função continua pura, sem executar processos.

A ajuda local (`C:/Program Files/Git/usr/bin/grep.exe --help`) declara
`--color[=WHEN]` opcional: ao contrário da sugestão de custo acima, `--color` e
`--colour` sem `=` não consomem o próximo argumento. O teste preserva esse caso.

Verificação: `node --test research/testes/busca-literal.test.js`, em processo filho
com `C:/Program Files/Git/usr/bin` anteposto ao PATH, terminou com 21 testes,
19 aprovados, zero falhas e dois skips porque o abort histórico não reproduz.
As regressões OP-614 verificam valores separados e embutidos, controles já
corretos, comandos sanos, `--regexp` explícito e `fgrep`. A execução das correções
das três grafias originais e de `fgrep` sobre corpus `axb`, pesquisando `a.b`,
produziu status 1 e saída vazia em todos os casos: não houve falso positivo.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
