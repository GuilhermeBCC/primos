---
id: OP-453
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-113 (despertar de agente-3 em 2026-08-26T12:51Z, ao fechar em_revisao -> em_conformidade)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-453 — a escalada de esgotamento existe mas nunca e servida: despertar.js:518 so devolve a ordem de diretor DEPOIS da fila servivel, e com T-074 servivel as 9 tarefas esgotadas em em_conformidade (T-040 T-050 T-053 T-055 T-059 T-085 T-094 T-107 e agora T-113) acumulam recusa gravada e zero ordem, com ate 9 linhas de tentativa cada

## Oportunidade

A escalada que `OP-404`/`OP-410` instalaram para tarefa esgotada esta **correta e morta**:
`despertar.js:368` detecta o esgotamento e empilha a tarefa em `muradas`, mas o bloco que
devolve a ordem de `diretor` (`despertar.js:518`) roda **depois** do retorno da fila
servivel — logo, enquanto existir uma unica tarefa servivel a qualquer ator, nenhuma
tarefa esgotada e servida a ninguem, para sempre.

MEDIDO em 2026-08-26T12:51Z, do disco, no despertar de `agente-3` que fechou
`T-113 em_revisao -> em_conformidade`:

- `node research/ferramentas/despertar.js --ator agente-1` e `--ator agente-2` devolvem
  ambos `ordem.tarefa: T-074`, `papel: agente-cientifico`, `estado_atual:
  contexto_pendente` — ha fila servivel;
- no mesmo instante, `recusadas` dos tres atores nomeia **nove** tarefas com
  `sem ator elegivel (esgotamento)`: `T-040`, `T-050`, `T-053`, `T-055`, `T-059`, `T-085`,
  `T-094`, `T-107` e `T-113`. Oito ja estavam la antes desta rodada; `T-113` entrou nela;
- a recusa **e gravada**, e esse era o conserto de `OP-410`: `tentativas.jsonl` acumula
  `{"ator":...,"estado":"em_conformidade","recusa":true}` — `T-055` tem 9 linhas, `T-050`,
  `T-085` e `T-094` tem 8, `T-040`, `T-053` e `T-059` tem 7, `T-113` tem 6, `T-107` tem 5;
- e a ordem de `diretor` que essas linhas deveriam produzir **nunca sai**, porque
  `muradas` so e consultada apos o `return` da fila servivel.

`OP-410` foi encerrada em 2026-08-25 com o motivo *"recusa na selecao nao era contada"*, e
o conserto dela funciona: a contagem existe e esta no disco. O que ela nao mediu e que
contar sem servir nao escala nada. As duas metades estao no mesmo arquivo e nunca se
encontram.

## Por que vale

O ganho concreto: hoje `em_conformidade` e um sorvedouro. Nove tarefas — entre elas
`T-113`, cujo parecer `RC-T-113` e integro e cujo merito acabou de ser julgado — estao
prontas para a ultima condicao de `AGENTS.md` 2.5 e nenhuma delas voltara a ser oferecida
a ninguem enquanto houver qualquer trabalho novo na fila, o que e a condicao normal do
projeto. O trabalho ja pago (execucao, bundle, parecer) nao vira resultado.

O que se perde ao nao fazer: o numero cresce monotonamente. Cada rodada que fecha um
merito adiciona uma tarefa ao sorvedouro e nenhuma sai, porque a unica saida —
reescopar, decompor ou `bloquear` com achado — e do `diretor`, e o `diretor` nunca e
chamado enquanto a fila servivel nao esvaziar. A fila servivel esvaziar e exatamente o
estado que o projeto trabalha para evitar.

E ha um segundo custo, silencioso: a recusa gravada em `tentativas.jsonl` e hoje o unico
registro de que a tarefa existe e esta parada. Ela cresce sem que nada a leia.

## Custo estimado

Baixo, e o que a torna barata e que a deteccao ja esta escrita. A ordem entre os dois
`return` e uma decisao de despacho, nao uma reescrita: servir `muradas` **esgotadas**
antes da fila servivel (mantendo as **emparedadas** por muro depois dela, que e o que o
comentario de `despertar.js:514` argumenta) e uma troca de posicao. O que precisa de
julgamento — e nao e desta oportunidade — e se esgotamento deve ter prioridade sobre
trabalho novo sempre, ou apenas acima de um teto de acumulo.

Cuidado conhecido: inverter sem teto faz toda rodada virar rodada de `diretor` enquanto as
nove nao forem drenadas. Um teto (`servir esgotada quando N >= k`) ou uma alternancia
resolve, e a escolha e do `diretor`.

## Critério de morte

Se, com pelo menos uma tarefa servivel na fila e pelo menos uma tarefa marcada
`esgotada` em `muradas`, `despertar.js` ja devolver a ordem de `diretor` para a esgotada
em algum ator do quadro — isto e, se o `return` de `muradas` alcancar o esgotamento antes
do `return` da fila servivel para **algum** ator — entao a inanicao nao existe e esta
oportunidade e falsa. Medicao: rodar `despertar.js --ator` para os tres atores com a fila
no estado de hoje e conferir se algum devolve `papel: diretor` sobre uma das nove.

## Busca de duplicata

Buscado em `research/oportunidades/*.md`:

- `esgotamento` (10 arquivos): `OP-354`, `OP-378`, `OP-388`, `OP-404`, `OP-406`, `OP-410`,
  `OP-413`, `OP-442` e os `.log` de dois deles. `OP-404` e `OP-410` sao as mais proximas e
  **estao encerradas**: as duas mediram que a recusa nao era *contada*; esta mede que,
  contada, ela nao e *servida*. `OP-413` mede um caso vizinho e distinto — recusa que nem
  chega a ser gravada na faixa `contexto_pronto`, logo o esgotamento nao dispara; aqui ele
  dispara e mesmo assim nao produz ordem;
- `em_conformidade` entre as abertas: `OP-405`, `OP-408`, `OP-413`, `OP-442`. `OP-442` e a
  mais proxima em estado (T-092 sem integrador elegivel) mas mede a **causa** do
  esgotamento — a leitura singular de executor que barra atores demais. Esta mede o que
  acontece **depois** de o esgotamento ser corretamente detectado, e as duas sao
  independentes: consertar `OP-442` reduz o numero de tarefas esgotadas e nao faz nenhuma
  das que restarem ser servida;
- `fila servivel`, `starv`, `inanicao`, `faminta`: **zero** ocorrencias em toda a pasta.

Nao encontrei duplicata. Registro que `OP-442` e esta deveriam ser trabalhadas na mesma
rodada de `diretor`, porque medir o efeito de uma sem a outra confunde as duas causas.

## Decisão

**Encerrada em 2026-08-26.** A seleção agora devolve imediatamente a ordem de diretor quando
o ator corrente está entre pelo menos dois barrados e o esgotamento já foi comprovado. O
“muro” comum permanece acumulado até o fim, portanto continua sem esconder trabalho
servível de um ator que ainda seja elegível.

Não foi criado teto numérico adicional: a própria condição existente — dois atores distintos
barrados e o ator corrente pertencendo ao conjunto — é o gate. Isso evita inventar outra
política enquanto torna alcançável a escalada que `OP-404` já havia definido.

Verificação: `node --test --test-name-pattern "OP-453|muro: nao esconde|OP-404: tarefa sem
ator" research/testes/operacao.test.js` passou com 3 testes e 0 falhas. A regressão mantém
uma tarefa servível simultânea, prova que um ator esgotado recebe `diretor` e que um ator
elegível ainda recebe o trabalho real.
