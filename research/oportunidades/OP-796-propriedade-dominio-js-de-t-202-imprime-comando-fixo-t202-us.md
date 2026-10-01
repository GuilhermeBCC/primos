---
id: OP-796
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: recusada
origem: RC-T-209 achados 2 e 3
criado_em: 2026-09-25
atualizado_em: 2026-10-01
---

# OP-796 — propriedade-dominio.js de T-202 imprime comando fixo T202_USE_COPY=1 mesmo rodado contra o vivo, e seu oraculo (!/^sub-/i) diverge da guarda instalada (/^sub(?:-|$)/i) no pai 'sub' nu, caso que o fuzz de 200000 sorteios nao gera

## Oportunidade

`research/tarefas/T-202/outbox/codigo/propriedade-dominio.js` (a) grava em `comando` a string fixa `T202_USE_COPY=1 node -r ./.../usar-copia.js ...` mesmo quando rodado sem `-r` contra o `despertar.js` vivo (lendo `verificar()`, a string e literal), e (b) usa como oraculo de (a) `DOM.test(pai) && !/^sub-/i.test(pai)`, enquanto a guarda instalada por T-209 em `nomearSubator` recusa `/^sub(?:-|$)/i` — para o pai `sub` (ou `SUB`) o oraculo espera nome e o codigo devolve `null`. O fuzz nao sorteia `sub` exato, por isso a saida 0/0/0 (medida em RC-T-209 com `node research/tarefas/T-202/outbox/codigo/propriedade-dominio.js`) nao compara as duas regras nesse ponto.

## Por que vale

Quem ler so a saida bruta conclui que mediu a copia; e o 0 de violacoes_a e lido como igualdade de dominio que o gerador nao testou. Ambos sao evidencia auxiliar de T-202/T-209 — nao mudam a instalacao (RC-T-209, severidade menor).

## Custo estimado

minutos: o artefato e de outbox de tarefa concluida, entao o conserto e uma tarefa nova ou uma nota; nao se reescreve a outbox de T-202.

## Critério de morte

morre se `require('./research/ferramentas/despertar.js').nomearSubator('research/tarefas/nao-existe','sub')` devolver string nao nula. Medido em RC-T-209: devolve `null` (node -e sobre o vivo) (entao o oraculo esta certo e o codigo nao recusa `sub` nu), ou se o campo `comando` ja refletir o modo de carga real.

## Busca de duplicata

`grep -l -i propriedade-dominio research/oportunidades/OP-*.md` (rodado logo apos criar) lista so esta OP-796; OP-786, pelo titulo, trata pai fora do dominio recebendo `porque` falso, nao o oraculo nem o rotulo.

## Decisão

**Recusada pelo planejador em 2026-10-01 por `planejador-g1`.** O dono pode reverter.

**Motivo: evidência auxiliar de tarefa concluída, sem efeito sobre o que foi instalado, e sem conserto que caiba num ciclo útil** (perguntas 1 e 5). O próprio `RC-T-209` classifica o achado como menor e diz que não muda a instalação; a outbox de `T-202` é imutável, então o conserto seria uma tarefa nova de três atores para corrigir um rótulo de `comando` e um oráculo num ponto (`sub` nu) em que o código vivo já devolve `null`, medido no mesmo parecer. O achado fica registrado aqui e em `RC-T-209`; quem voltar a citar a saída `0/0/0` de `propriedade-dominio.js` como igualdade de domínio tem esta OP para ler. Reabrir se o script for reusado como evidência de outra instalação.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
