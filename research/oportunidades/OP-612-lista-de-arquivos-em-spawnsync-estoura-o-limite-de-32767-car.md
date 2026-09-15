---
id: OP-612
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-152 (proposta 4 do executor, confirmada por agente-3; corte reproduzido por busca binaria propria em 341 cabe / 342 estoura)
papel_alvo: zelador
criado_em: 2026-09-05
atualizado_em: 2026-09-14
---

# OP-612 — lista de arquivos em spawnSync estoura o limite de 32767 caracteres do Windows e vira erro que um chamador descuidado le como zero: corte medido em 342 arquivos

## Oportunidade

Qualquer ponto do fluxo que monte um `spawnSync` passando a **lista de arquivos como argumentos**
para de funcionar quando a linha de comando passa de **32767 caracteres**, o teto de
`CreateProcess` no Windows. O que sai e `ENAMETOOLONG` — uma busca que **nao aconteceu** —, e o
modo de falha e o de `OP-598`: um chamador que traduza erro em "nao achou nada" publica ausencia.

## Por que vale

**Medido nesta maquina, e reproduzido por dois atores.** `busca-literal.js` de `T-150` passava a
lista inteira num unico `spawnSync`. O executor de `T-152` achou o defeito ao promover a
ferramenta e mediu o corte por busca binaria; o revisor de merito refez a busca binaria por
caminho proprio, despachando o `rg` do harness ele mesmo, sem passar pela ferramenta:

| medicao | valor |
|---|---|
| maior lote que **cabe** em `research/oportunidades` | **341 arquivos** (32.693 caracteres de linha, contando o programa) |
| primeiro lote que **estoura** | **342 arquivos** |
| diretorio inteiro | 1231 arquivos, ~117.000 caracteres |

O numero publicado por `T-152` (corte em 342 arquivos / 32.626 caracteres) **reproduz**: a
diferenca de dezenas de caracteres e a contagem do caminho do programa, nao do fenomeno.

**O padrao nao e desta ferramenta.** `busca-literal.js` ja foi consertada (lotes medidos em
caracteres, teto de 30.000, `lotes_do_motor` publicado no resultado; conferido pelo revisor em
`research/` inteiro — 11.291 arquivos, 28 lotes, maior linha 29.997 caracteres, nenhum argumento
partido ao meio). O que **nao** foi conferido e o resto do fluxo. Candidatos nomeados e nao
auditados: `benchmark-busca-contexto.js`, `rag-piloto.js indexar`, `portao-precedencia.js`.

**O que se perde ao nao fazer.** A varredura que falha por tamanho e, para quem le so o
resultado, indistinguivel da varredura que nao achou nada — e o acervo cresce: hoje
`research/tarefas` tem 8.077 arquivos e `research/` tem 11.291, ou seja, **35 e 24 vezes** o corte
medido. Todo ponto ainda nao consertado ja esta acima do teto para as raizes que um agente
realmente varre.

## Custo estimado

**Baixo por ponto.** O conserto e o mesmo de `T-152`: lotear por **caracteres** e nao por numero
de arquivos (caminho longo pesa mais que caminho curto), e publicar o numero de lotes para que uma
varredura de mil arquivos que aparece como um lote seja visivel. O que a torna cara e a leitura:
achar todos os pontos que montam argv a partir de lista de arquivos.

## Critério de morte

A tarefa derivada **falha** se:

1. nenhum outro ponto do fluxo montar `spawnSync` com lista de arquivos — o padrao e local, o
   conserto de `T-152` bastou, e isso e resultado; ou
2. os pontos achados ja tratarem o limite (lote, `xargs`, stdin, `--files-from`) — o padrao existe
   e o dano nao; ou
3. depois do conserto, alguma varredura devolver resultado **diferente** do que devolvia em corpus
   que ja cabia numa linha: lotear nao pode mudar o conjunto de ocorrencias, so o numero de
   invocacoes.

## Busca de duplicata

Buscado por `npm run research:buscar` (motor `rg-harness`, 0 linhas divergentes) em
`research/oportunidades` pelos termos `ENAMETOOLONG`, `32767`, `linha de comando`, `spawnSync`,
`lote`: nenhuma oportunidade anterior nomeia o teto de argv. Os vizinhos sao `OP-598`, `OP-604` e
`OP-606`, que sao **outros** mecanismos da mesma familia de dano (zero que nao e ausencia) e
nenhum e o tamanho de argv. `OP-603` cita `spawnSync("rg")` mas por `ENOENT`, nao por tamanho.
**Nao ha duplicata.**

## Decisão

### Auditoria dos candidatos do fluxo — 2026-09-14

Comando de localização:
`rg -a -n 'spawnSync|execFileSync|child_process' research/ferramentas -g '*.js'`.
A opção `-a` é necessária aqui porque `busca-literal.js` contém byte NUL e a
busca textual padrão interrompe a apresentação de suas linhas como arquivo binário.
Leitura dos chamadores por `Get-Content`:

| ponto | situação lida no código atual |
|---|---|
| `benchmark-busca-contexto.js`, `medirCaso` | passa `...corpus` inteiro a `executar('rg', ...)`; não loteia |
| `benchmark-contexto-ponta-a-ponta.js`, `estrategiaGrep` | passa `...corpus` inteiro por fato a `executar('rg', ...)`; não loteia |
| `busca-literal.js`, `varrerComRg` | chama `lotesDeArquivos` antes dos processos; é o ponto já corrigido |
| `rag-piloto.js`, `portao-precedencia.js` | a busca acima não encontra chamada/importação dessas APIs nesses arquivos; não demonstra ausência em dependências transitivas |
| `montar-contexto.js`, `revisao-critica.js` | as chamadas Git localizadas recebem um caminho de fonte/parecer, não a lista do corpus |

Assim, o ramo 1 do critério de morte não autoriza encerrar esta OP: há pelo menos
dois outros chamadores diretos sem loteamento. Esta é evidência de leitura, não
reprodução de estouro nesses benchmarks. Falta corrigir ambos, preservar a ordem
e o conjunto de resultados no corpus pequeno e testar uma lista que exceda o teto
no Windows, sem exigir Ollama para testar a rota literal. Os placares históricos
dos benchmarks não foram reemitidos nem validados nesta auditoria.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

### Correção e regressões — 2026-09-14

`benchmark-busca-contexto.js` e `benchmark-contexto-ponta-a-ponta.js` agora chamam
`rg-em-lotes.js`; no segundo, tanto a rota literal quanto a híbrida usam a mesma
proteção. O resultado publica a quantidade de lotes. O custo inclui os argumentos
fixos e uma estimativa conservadora de aspas/escapes; argumento individual grande
demais é recusado. Lista vazia não invoca o processo. Falha em qualquer lote lança
erro, sem devolver a saída parcial acumulada.

`node --test --test-name-pattern 'OP-612' research/testes/busca-literal.test.js`:
dois testes aprovados, zero falhas e zero skips. O primeiro compara byte a byte
com o `rg` direto no corpus pequeno, incluindo espaços em nomes e limite de duas
ocorrências por arquivo; também verifica todos os arquivos de um corpus sintético
de 320 nomes cuja linha excede 32767 caracteres. O segundo verifica corpus vazio,
argumento individual excessivo, ENOENT e falha no segundo lote.

A comparação pequena inicialmente reprovou a ordenação introduzida no helper:
o `rg` preserva a ordem dos argumentos de arquivo explícitos. A correção preserva
essa ordem, e a comparação passou. Não se alteram nem se reemitem os placares
históricos dependentes de Ollama; esta regressão mede a rota de busca isoladamente.
