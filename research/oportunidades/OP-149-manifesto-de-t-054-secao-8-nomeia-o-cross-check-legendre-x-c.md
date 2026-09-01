---
id: OP-149
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-054
papel_alvo: montador-contexto
criado_em: 2026-08-17
atualizado_em: 2026-08-31
---

# OP-149 — manifesto de T-054 secao 8 nomeia o cross-check Legendre x carries de Kummer como fazendo o papel do modelo nulo, e ele e a mesma identidade de base computada duas vezes: vale em base composta (45/45 testes), logo nao pode falhar por erro de modelo

## Oportunidade

A secao 8 do manifesto de `T-054` nomeia o cross-check Legendre contra carries de Kummer como fazendo o papel do modelo nulo, e ele nao pode falhar: e a mesma identidade de base computada por dois caminhos.

## Por que vale

Medido por `agente-3` no parecer `RC-T-054`. A identidade `(2 s_b(n) - s_b(2n))/(b-1)` = numero de carries ao somar `n+n` na base `b` vale em **qualquer** base: testei 45 pares `(base, n)` com bases **compostas** — 4, 6, 8, 9, 10, 12, 15, 100, 1000 contra `n` em {7, 123, 4567, 99999, 1234567} — e obtive **0 falhas**. Alem disso, em `omega-central-binomial.c` os dois caminhos sao computados **dentro do mesmo laco** (linhas 70-78), sobre o mesmo `primes[]` do mesmo crivo.

Logo `if (om != om2)` (linha 79) so dispara por bug de implementacao num dos dois trechos de digitos — nunca por erro de modelo, de crivo, de fronteira de regiao ou de enumeracao de primos. "Zero divergencias em 6 degraus" e tautologia, nao evidencia.

O que se perde ao nao fazer: a frase do manifesto foi herdada pelo executor (`resultado.md` secao 1.2) e migrou para o texto proposto para o `REGISTRY` e para a Rota 22 (secao 10.2, *"verificada por dois mecanismos independentes"*) — isto e, uma moldura errada de montagem chegou a beira de uma superficie canonica em uma unica tarefa. O defeito nasce na montagem, nao na execucao.

## Custo estimado

Baixo. O conserto e de linguagem no manifesto e nos papeis: separar **checagem de implementacao** (dois caminhos para a mesma formula) de **modelo nulo** (hipotese alternativa que poderia vencer). O que custa e a varredura: quantos manifestos ja chamaram de controle o que e identidade.

## Critério de morte

A tarefa derivada falha se existir algum par `(n, base composta)` em que os dois caminhos divirjam — isto e, se a identidade tiver conteudo aritmetico e o cross-check for de fato um teste independente.

## Busca de duplicata

Busquei `modelo nulo` na fila. Alcanca `OP-118` (*"nulo entra como controle sem que ninguem meca o poder dele contra os candidatos que deveria testar"*, `aberta`) e `OP-132`. **Nao e duplicata, e a distincao importa:** `OP-118` trata de nulo cujo **poder** nao foi medido; aqui nao ha nulo nenhum a medir — o objeto chamado de nulo e uma identidade, e o poder e exatamente zero por construcao. `papel_alvo: montador-contexto`.

## Decisão

**Encerrada em 2026-08-31.** Corrigida a mischaracterizacao 'modelo nulo' no manifesto de T-054 (secao 8) e no resultado.md (secoes 1.2 e 10.2): adicionadas notas datadas explicando que o cross-check Legendre x carries de Kummer e checagem de implementacao (mesma identidade, 0 falhas em 45 testes de base composta por RC-T-054), nao modelo nulo estatistico; texto proposto para REGISTRY/Rota 22 em 10.2 corrigido antes de tocar superficie canonica.
