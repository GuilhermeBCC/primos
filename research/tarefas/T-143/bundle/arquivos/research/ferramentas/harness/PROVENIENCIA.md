---
id: research.ferramenta.harness.proveniencia
tipo_documento: operacao.manifesto_contexto
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-27
---

# Proveniência do motor de grafo de solução

Cópia congelada do motor do repositório `descobrir-algo-novo`, para que **todo
ator deste repositório possa regenerar e auditar** o que o harness afirma. É o
mesmo padrão de `research/tarefas/*/bundle/arquivos/**`: a fonte entra congelada
e identificada por digest, não por referência a uma árvore que ninguém aqui
resolve.

Existe por causa da `OP-107`, que registrou o bloqueio:

> "Bloqueado antes de começar, e por falta de artefato. Os commits citados, os
> scripts e o relatório **não existem neste repositório** — `git cat-file` não
> resolve nenhum dos dois hashes. Sem eles não há artefato regenerável, e
> `AGENTS.md §2.5` condição 1 não é atendível por nenhum ator."

## Origem

<!-- inicio:origem — reescrito por `execucoes.js motor --atualizar`. Nao edite a mao. -->
| campo | valor |
|---|---|
| repositório | `https://github.com/GuilhermeBCC/descobrir-algo-novo.git` |
| commit de cada versão | ver a tabela de versões abaixo, e o `VERSAO.json` de cada uma |
<!-- fim:origem -->

**Congelado NAO se atualiza sozinho, e isso e o desenho, nao um esquecimento.** Uma
copia que seguisse a origem em silencio deixaria todo veredito ja registrado
sem quem o produzisse, e ninguem notaria — e o modo de falha que o
`engine_sha256` existe para tornar visivel. Para saber se esta atrasado:

```bash
node research/ferramentas/execucoes.js motor
```

## Versões congeladas

Só o **motor**. Não vieram: a suíte de testes, os treze experimentos de claim,
o `fluxo/` (2,3 MB de baseline e métricas) nem o visualizador. Nada disso é
necessário para rodar uma busca ou para auditá-la, e cada arquivo a mais é um
arquivo a mais para manter em dia.

<!-- inicio:digests — reescrito por `execucoes.js motor --atualizar`. Nao edite a mao. -->
| versão | commit | congelada em | engine_sha256 |
|---|---|---|---|
| `v001-9d1da09bef44` ← corrente | `e2a5a4e2b612` | 2026-08-26 | `9d1da09bef44` |

Os digests **arquivo por arquivo** de cada versão vivem no `VERSAO.json` dela —
aqui ficaria uma segunda cópia, e cópia é o que diverge.
<!-- fim:digests -->

Os **três primeiros** são o que o motor chama de `ENGINE_SOURCES`: qualquer byte
alterado neles muda o `engine_sha256` e invalida todo veredito já registrado.

## Versão corrente

<!-- inicio:atual — reescrito por `execucoes.js motor --usar`. Nao edite a mao. -->
`v001-9d1da09bef44`
<!-- fim:atual -->

O `engine_sha256` é calculado sobre os três `ENGINE_SOURCES`, por caminho
relativo mais bytes. **Esta cópia reproduz o digest do repositório de origem
byte a byte** — conferido em 2026-08-26, é o que prova que congelar não
alterou nada.

O `verdict_epoch` sobe só quando alguém estabelece **por re-execução** que um
veredito mudou. Digest diferente diz que o motor difere; nunca diz que o
resultado difere.

## Conferir esta cópia

```bash
cd research/ferramentas/harness
python -c "import sys; sys.path.insert(0,'.'); from src import solution_graph as p; print(p.engine_sha256())"
```

Tem de imprimir **exatamente o `engine_sha256` do bloco acima** — não repito o
valor aqui de propósito: valor copiado em dois lugares é valor que diverge, e o
bloco marcado é o único que o `--atualizar` reescreve.

Se imprimir outra coisa, algum arquivo mudou e **todo `execucao.md` que cita
este selo está com o veredito suspenso** até alguém re-executar.

Para conferir tudo de uma vez, inclusive contra a origem:

```bash
node research/ferramentas/execucoes.js motor
```

**Fim de linha faz parte dos bytes.** A origem grava CRLF e este repositório
normaliza para LF (`.gitattributes`, `* text=auto eol=lf`) — normalizar mudaria
o `sha256` sem mudar uma letra do código. Por isso
`research/ferramentas/harness/** -text` está declarado no `.gitattributes`.
Sem ele, um `git checkout` suspenderia todo veredito por um motivo que nada tem
a ver com o motor. Medido em 2026-08-26, quando `src/discovery_harness.py`
divergiu do próprio manifesto exatamente assim.

## Atualizar

Trocar esta cópia é ato deliberado, nunca rotina:

```bash
node research/ferramentas/execucoes.js motor              # estou atrasado?
node research/ferramentas/execucoes.js motor --atualizar  # trazer a origem
```

O `--atualizar` faz os passos 1 e 2 sozinho — copia os seis arquivos e reescreve
os três blocos marcados deste arquivo (origem, digests, selo). O que ele **não**
faz, e não deve fazer:

3. **re-executar toda execução registrada em `research/execucoes/`** — os
   vereditos antigos foram produzidos por outro motor e não valem para este.

Depois de atualizar, `execucoes.js aferir` passa a marcar cada execução com
`motor=MUDOU` e sai com código 1. **É esse o estado correto**: o veredito fica
suspenso até alguém re-executar, e a lista diz isso em voz alta em vez de fingir
que ainda vale.

Pular o passo 3 deixaria a lista dizendo "conferido" sobre um motor que não
existe mais. É exatamente o erro que o `engine_sha256` foi feito para impedir.

O caminho da origem sai, nesta ordem: `--origem <dir>`, a variável de ambiente
`HARNESS_ORIGEM`, ou os irmãos do diretório do projeto. Não achando nenhum, o
comando **diz que não achou** em vez de calar.

## O que este motor NÃO prova

Vale aqui, palavra por palavra, o que a `OP-168` já registrou:

> "o harness prova que a citação foi **declarada**, nunca que ela é verdadeira.
> Num experimento cujo corpus inteiro é literatura, a honestidade do corpus é do
> autor."

`plan_found` não é confirmação de claim. `PASSOU` não é prova — princípio 4 do
[[research/MANIFESTO.md]].
