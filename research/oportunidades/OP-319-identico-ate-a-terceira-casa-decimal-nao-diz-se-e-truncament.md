---
id: OP-319
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-087
papel_alvo: planejador
criado_em: 2026-08-21
atualizado_em: 2026-08-31
---

# OP-319 — identico ate a terceira casa decimal nao diz se e truncamento ou arredondamento, e o unico par medido cai sobre a fronteira .8935, onde as duas leituras dao vereditos opostos

## Oportunidade

Criterio de morte numerico escrito como "identico ate a N-esima casa decimal" nao diz se a
comparacao e por truncamento ou por arredondamento, e existe um par medido em que as duas
leituras dao vereditos opostos sobre a mesma tarefa.

## Por que vale

O criterio de `T-087` diz *"falha se os dois programas devolverem theta_EC linear identico
ate a terceira casa decimal na mesma entrada"*. Medido: `0.8938` (`m2_ec_fast.cpp`) e
`0.8934` (`m2_ec_logdetrend.cpp`).

| leitura | conta | veredito da tarefa |
|---|---|---|
| truncar em 3 casas | `0.893` x `0.893` -> iguais | **falhou por criterio de morte** |
| arredondar a 3 casas | `0.894` x `0.893` -> diferentes | **passou** |

O par cai sobre a fronteira `.8935`, entao a redacao decide o veredito e nao o dado. Isso
nao e hipotese: e o unico caso que o criterio existiu para julgar.

Neste caso concreto a ambiguidade foi resolvida sem arbitrio, e a saida ja esta dentro do
proprio criterio: a clausula `porque` diz *"porque entao 0.894 e 0.893 sao a mesma medicao
**arredondada**"*, e sob truncamento nenhum dos dois valores seria `0.894` — logo a leitura
por truncamento contradiz o texto que a acompanha. O defeito que sobra e de forma, e e o que
esta registrado aqui: nada no processo obriga a clausula desambiguadora a existir, e o
proximo criterio pode nao ter uma.

Ganho: uma frase padrao em quem escreve criterio numerico — "iguais apos arredondar a N
casas" ou "`|a-b| < eps`". O que se perde ao nao fazer: o proximo criterio numerico volta a
ser decidido por interpretacao de quem executa, que e o ator com o pior incentivo para
decidi-lo.

## Custo estimado

Baixo: e uma linha na norma de quem redige criterio, mais uma checagem na criacao da tarefa.

## Criterio de morte

Morre se uma varredura dos criterios de morte ja escritos no repositorio nao encontrar
nenhum outro com comparacao numerica por casas decimais sem dizer a regra de comparacao:
entao `T-087` foi caso unico e a norma nao precisa mudar.

## Busca de duplicata

Buscado `criterio de morte`, `casas decimais`, `arredondar` e `insatisfazivel` na fila.
`OP-254`, `OP-255` e `OP-258` medem criterios **insatisfaziveis por construcao** — o
criterio nao pode disparar. Aqui o criterio pode disparar ou nao segundo a leitura adotada,
que e o defeito oposto: ambiguidade, nao impossibilidade. `OP-226` mede criterio herdado
com o **sinal invertido**, tambem outra forma. Nenhuma cobre a regra de comparacao.

## Decisão

**aceita.** Conferido em 2026-08-31: `T-087` está `estado_operacional: concluida`, e o
`criterio_de_morte` vivo em `tarefa.md` já traz a cláusula `porque` que a própria oportunidade
identifica como a leitura correta (arredondamento) — a tarefa concluiu usando a leitura sem
ambiguidade prática, então não há veredito errado a corrigir hoje. O que resta — "uma frase
padrão em quem escreve critério numérico" — pede uma norma nova sobre como redigir critérios
de morte, que se aplicaria a toda tarefa futura. Não existe hoje documento de norma para
redação de critérios (busquei em `research/governanca/FLUXO.md` e correlatos: há checklist de
presença de critério, não de forma numérica) e criar essa norma é alteração de governança,
reservada ao dono por `PAPEIS.md` §7. Nada foi tocado.
