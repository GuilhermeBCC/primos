---
id: OP-409
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-048, revisao critica de merito da reentrega (agente-2, 2026-08-25), secao 8 declarada e nao roteada pelo executor
papel_alvo: revisor-integrador
criado_em: 2026-08-25
medido_em:
  - research/tarefas/T-048/bundle/arquivos/research/ferramentas/labs.js@f4a86e8e5cba
  - research/tarefas/T-048/bundle/prova-contexto.md@9073f971dfed
  - research/tarefas/T-048/outbox/propostas.md@7aa2bfee9f68
  - research/tarefas/T-048/outbox/resultado.md@ebb9b978d994
atualizado_em: 2026-08-30
---

# OP-409 — a ordem de verificacao do revisor-integrador roda contra o fonte VIVO enquanto o executor esta preso ao CONGELADO, e nenhuma citacao arquivo:linha declara qual copia leu: em T-048 o evento 13 cita labs.js:203 e o bundle tem a mesma linha em labs.js:186, com 58 linhas de diff e sha256 f4a86e8e contra f735d7d2

## Oportunidade

A ordem de verificacao do `revisor-integrador` le o fonte **vivo** do repositorio enquanto
o executor esta preso ao fonte **congelado** do bundle, e nada no evento, no bundle ou no
papel obriga a citacao `arquivo:linha` a declarar de qual das duas copias ela saiu.

## Por que vale

O que foi medido nesta revisao, por comando, em `T-048`:

- o evento de devolucao `000013` (`agente-3`, `revisor-integrador`) localiza
  `papel: campos.ator || "diretor"` em **`labs.js:203`**;
- no fonte congelado do bundle a mesma linha esta em **`labs.js:186`**:
  `grep -n 'campos.ator' research/tarefas/T-048/bundle/arquivos/research/ferramentas/labs.js`
  devolve `186`, e o mesmo `grep` no vivo devolve `203`;
- `sha256` congelado = `f4a86e8e5cba9f04553f867699037357c84f8d216f7f0b8957166b30a4c8db39`,
  que casa com a linha 22 de `bundle/prova-contexto.md`; `sha256` vivo =
  `f735d7d2c9d656cb871cfff1f86a423231f1849c998a41dbf3ba765fb365fee2`. **Divergem**;
- `diff congelado vivo | grep -cE '^[<>]'` devolve **58** linhas alteradas.

E o diff nao e cosmetico: ele contem os consertos dos proprios achados que `T-048` mediu.
No vivo existem `createHistory` em `criar` (`:106`, dentro de `try/catch`) e o
`try/rollback` em `atualizar` (`:199`-`:207`); no congelado nao existe nenhum dos dois.
O vivo ainda ganhou a guarda de estado em `encerrar` (`:219`-`:221`,
`ja esta encerrado como ...`), ausente do congelado, onde `encerrar` e um bloco inline em
`main` (`:208`-`:212`) que so confere `--desfecho`. Sao M1, M3 e M2 de `RES-T-048` §4.4,
consertados fora do fluxo (`OP-391` entrada 3, `OP-392`, `OP-393`, todas ja `encerrada`).

Em `T-048` o desacordo foi **inofensivo**: os dois numeros medem o mesmo fato e nenhuma
conclusao muda. Nao e garantido que seja sempre. Bastaria que a regiao citada pelo
verificador fosse uma das 58 linhas alteradas para o motivo da devolucao mandar o executor
consertar contra um texto que a copia dele nao contem — e o executor, que **nao pode** sair
do congelado, nao teria como distinguir "o verificador leu outra copia" de "eu li errado".

O que se perde ao nao fazer: a devolucao por defeito formal e o unico canal que devolve
trabalho ao executor, e ela opera hoje sem sistema de coordenadas declarado. A conferencia
custa um `sha256` e ja existe pronta em `prova-contexto.md`.

## Custo estimado

Pequeno. `prova-contexto.md` ja tabela o `sha256` de cada fonte congelada, entao a
conferencia e comparar essa coluna com o arquivo vivo no momento da verificacao. Duas
saidas possiveis, e a escolha entre elas e que precisa de decisao, nao de codigo:
(a) o verificador roda contra o congelado, ou (b) roda contra o vivo mas toda citacao
`arquivo:linha` declara a copia. O que encarece e so decidir qual das duas, porque a
segunda muda o formato do motivo de devolucao.

## Critério de morte

Montar um caso em que o verificador cite `arquivo:linha` de uma regiao que diverge entre
congelado e vivo, e rodar a ordem de verificacao atual: se ela sozinha — sem conhecimento
externo — acusar a divergencia e recusar a citacao ambigua, o defeito nao existe e a tarefa
derivada falhou. Em `T-048` ela nao acusou: o evento `000013` cita `:203` e nada no fluxo
comparou `f4a86e8e` com `f735d7d2`.

## Busca de duplicata

Buscado por `grep -ril -E "fonte vivo|congelado.*vivo|vivo.*congelado|copias diferentes|duas copias"`
em `research/oportunidades/*.md`, e por titulo em `congel`. Encontrados e **descartados**:

- `OP-408` — a guarda de `sha256` congela o fonte compartilhado inteiro. Mede o efeito de
  **travar a tarefa** quando o vivo anda; aqui a tarefa nao travou e o defeito e outro:
  duas leituras concorrentes sem reconciliacao;
- `OP-361` — conserto fora do fluxo consumiu o residuo de `T-071` e nada reconciliou o
  **texto da tarefa** contra o repositorio. Mesma porta do tempo, objeto diferente: la o
  par e tarefa × repo, aqui e verificador × executor;
- `OP-101`, `OP-141`, `OP-187` — montagem e congelamento de ferramenta; nenhuma toca em
  qual copia o verificador le;
- `OP-100` — parecer bloqueante nao reavaliado quando a causa cai. Adjacente, mas mede o
  **parecer**, nao a citacao do verificador.

Nenhuma cobre o par verificador × executor. Registro nova.

O executor declarou este achado em `outbox/resultado.md` §8 e explicitamente **nao** o
roteou, dizendo deixar a rota "com quem admite" — `propostas.md` ja estava decidida
(`decididas: 7`) e `OP-348` mede que `propor.js confirmar` nao e idempotente e recriaria
`T-110` e `T-111`. Reproduzi as quatro medicoes por comando meu antes de registrar; a rota
e minha, a medicao original e dele.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
