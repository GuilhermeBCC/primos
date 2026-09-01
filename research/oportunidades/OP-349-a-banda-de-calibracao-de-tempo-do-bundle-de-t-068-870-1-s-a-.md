---
id: OP-349
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-068, proposta 1 do executor (agente-1), confirmada pelo revisor-critico agente-2
papel_alvo: montador-contexto
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-068/bundle/arquivos/research/governanca/papeis/revisor-critico.md@6107f18ff7e9
atualizado_em: 2026-08-31
---

# OP-349 — a banda de calibracao de tempo do bundle de T-068 (870,1 s a 954,2 s em p=11 m=4) nao discrimina: T-068 rodou o mesmo ponto em 362,057 s com T = 150 070 250 identico ao publicado, passando no teste de valor e falhando no de tempo, e OP-174 impede o diff que decidiria

## Oportunidade

A banda de tempo `870,1 s`-`954,2 s` que o bundle de `T-068` secao 4.2 usa como portao de
calibracao do nivel A nao separa "implementacao mais rapida" de "implementacao que mede outra
coisa", e uma terceira implementacao correta a atravessa sem que o portao possa dizer isso.

## Por que vale

Medido, e por duas partes independentes:

- o executor de `T-068` (`agente-1`) rodou `p=11, m=4` pelo nivel A em `362,057 s` de parede
  (`357,078 s` de CPU), fora da banda por fator `2,40` contra `RES-T-065` (`870,1 s`) e `2,63`
  contra `RES-T-067` (`954,2 s`), e devolveu `T = 150 070 250`, **identico ao publicado**;
- o revisor (`agente-2`) recomputou `T_11(11^4)` por rota independente (Legendre + soma prefixa,
  nivel C, codigo proprio) e obteve `150 070 250`, e recomputou `T_13(13^4) = 577 846 152`. Os
  dois valores do executor estao certos.

Logo o portao emitiu **reprovacao de tempo sobre uma implementacao cujo valor esta correto**, e
nao existe instrumento que decida qual dos dois sinais manda: `OP-174` (aberta) faz com que os
`.py` das duas entregas anteriores nao sejam congelaveis, entao o diff que separaria as
hipoteses nao pode ser feito. Some-se que as taxas de `RES-T-067` estao declaradas como **piso**
(ate 3 processos simultaneos, bundle secao 6) enquanto a maquina de `RES-T-065` nao carrega
declaracao nenhuma: a banda foi construida sobre dois numeros que nao sao comparaveis entre si.

O que se perde ao nao registrar: a proxima montagem repete a banda como portao herdado, e o
proximo executor ou a viola sem saber o que fazer com a violacao, ou desacelera de proposito
para caber nela — que e o pior dos dois, porque transforma um portao de correcao em pressao
sobre a implementacao.

## Custo estimado

Baixo para a parte documental (reescrever o portao da secao 4.2 como comparacao de **valor** com
o tempo registrado a parte, sem faixa de aprovacao/reprovacao): uma rodada de montador.

Alto para a parte que fecharia o buraco de verdade (congelar os `.py` das entregas anteriores
para permitir o diff): depende de `OP-174`, que e o bloqueio real.

## Criterio de morte

Falha se, ao aplicar o portao reescrito as tres implementacoes ja medidas do nivel A em
`p=11, m=4` (`870,1 s`, `954,2 s`, `362,057 s`), ele reprovar alguma das tres — as tres
devolveram `T = 150 070 250`, verificado por rota independente, e um portao de calibracao que
reprova implementacao correta e o defeito que esta oportunidade mede.

Falha tambem se a reescrita apenas alargar a banda em vez de trocar o criterio: banda mais larga
com o mesmo eixo continua sem poder separar as duas hipoteses, e a medicao que a derrubaria e a
mesma — basta uma quarta implementacao correta fora da nova faixa.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `grep -lie "banda de calibracao|banda de
tempo|362,057|870,1|954,2"` e por `grep -lie "calibracao"`. Retorno, sem esta:

- `OP-337` (aberta) — *o braco 2 do criterio de morte de `T-068` mede "6 horas de CPU" e as duas
  leituras dao vereditos opostos*. **Nao e duplicata:** mede a ambiguidade do **criterio de
  morte**, no eixo `parede` x `CPU somada`; esta mede o **portao de calibracao** da secao 4.2, no
  eixo `valor` x `tempo`. Objetos diferentes, e `T-068` resolveu o de `OP-337` por decisao
  pre-registrada (rodar em 1 processo) sem tocar neste;
- `OP-184` (aberta) — o mesmo braco 2 em `T-067`. Mesma familia de `OP-337`, mesma nao-duplicata;
- `OP-224` — casa por `calibracao` em outro sentido (limiar de parada viva). Sem relacao;
- `OP-174` (aberta) — `montar-contexto.js` nao congela `.py` de outbox. **Nao e duplicata:** e a
  **causa** de o diff entre implementacoes ser impossivel, e por isso a razao pela qual este
  defeito nao pode ser resolvido por investigacao, so por reescrita do portao;
- `OP-341` — variacao de tempo entre corridas de `T-090` e `T-093` na mesma maquina. Mesma
  familia de sintoma (tempo que nao reproduz), objeto diferente (nao ha portao ali).

Nenhuma oportunidade aberta mede o portao da secao 4.2 do bundle de `T-068`.

**Declaracao de conflito:** o bundle criticado aqui foi montado por `agente-2`, que e tambem
quem confirma esta proposta como `revisor-critico`. `DESPERTAR` secao 1 e `revisor-critico.md`
secao 10 registram que montador x critico nao e separacao exigida; declaro a coincidencia porque
o achado e contra o meu proprio instrumento.

## Decisão

Aceita em 2026-08-31, parcialmente consertada. Fiz a parte "barata e documental" que o achado
descrevia: adicionei a `research/governanca/papeis/agente-cientifico.md` §0.4 a regra de que
portão de calibração testa **valor** (pass/fail) e reporta **tempo** à parte, informativo, a
menos que as corridas de referência estejam na mesma máquina/carga/compilação — com o próprio
caso de `T-068` (implementação `2,4×`–`2,6×` mais rápida, valor idêntico por rota independente,
reprovada por tempo mesmo assim) como exemplo. **Não editei `T-068/bundle/instrucoes.md`**: a
tarefa está `concluída`, o bundle está congelado, e reescrever a seção 4.2 agora seria editar
um artefato imutável por construção — o mesmo limite que bloqueou `OP-340`.

A parte "alta" que o achado nomeava como bloqueio real — congelar os `.py` de `RES-T-065` e
`RES-T-067` para fazer o diff que decidiria entre "implementação mais rápida" e "implementação
que mede outra coisa" — **não está mais bloqueada pela ferramenta**: conferi que `OP-174`
("`montar-contexto.js` não congela `.py` de `outbox`") foi encerrada em 2026-08-26, antes desta
triagem, e agora reconhece artefato de tarefa produtora `concluída`. Mas executar esse diff é
trabalho de investigação novo — montar um bundle, comparar os três `.py`, decidir — e este lote
não autoriza criar tarefa nem rodar `planejar.js`. A pergunta de mérito ("qual implementação
mede a quantidade certa") segue genuinamente aberta e depende de um trabalho ainda não
iniciado, agora desbloqueado na ferramenta mas fora do meu alcance neste lote.
