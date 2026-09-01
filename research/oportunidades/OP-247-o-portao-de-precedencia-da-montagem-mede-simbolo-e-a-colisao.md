---
id: OP-247
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-075 (aceita pelo revisor-critico agente-2; propor.js confirmar a registrou como 'recusada', OP-150)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-075/outbox/codigo/verifica.js@4ab27420417c
atualizado_em: 2026-08-31
---

# OP-247 — o portao de precedencia da montagem mede SIMBOLO e a colisao medida em T-075 era de FORMA: T_O de T-053 e c4(P_p) de C-074 dependem do mesmo invariante u_C=a2-b2 com o mesmo grau 1

## Oportunidade

O portao de precedencia que a montagem executa mede AUSENCIA DE SIMBOLO, e o parentesco que ele existe para detectar pode ser de FORMA: em T-075 as duas pontas usavam simbolos `u` homonimos e independentes, e ainda assim dependiam do mesmo invariante aritmetico.

## Por que vale

Medido em T-075 (`outbox/resultado.md` secoes 3 e 7, `outbox/codigo/verifica.js` blocos 1 e 4; reconferido por aritmetica propria do revisor-critico agente-2):

- `T_O(p)` de T-053 e `c4(P_p)` de C-074 dependem de `p` pelo **mesmo** invariante aritmetico `u_C = a^2 - b^2` e com o **mesmo grau 1**: as tres formas (c4, familia A, familia B) sao afins em `u_C` e vivem no mesmo modulo de posto 2 `Z[p]*1 + Z[p]*u_C`;
- os simbolos `u` das duas pontas eram **homonimos**, ligados por `u_C = 2*u_T^2 - p` — exato em 6/6 na unica amostra congelada de `u` com sinal e em 20/20 na lista de `u^2` por primo;
- o portao de precedencia da montagem de T-075, e o do proprio `STV-ESTADO` em 01/ago, mediram ausencia de simbolo e concluiram "objeto vizinho, nao o mesmo". Por forma, o parentesco e real — ainda que a igualdade nao seja (`rho` separa as tres em 7/7 primos).

O que se perde ao nao registrar: a proxima montagem repete a leitura. Foi exatamente esse defeito que a `tarefa.md` de T-075 nomeou como razao de existir — "foi busca por tema, e nao por forma, que deixou uma cadeia algebricamente identica passar meses como inedita".

## Custo estimado

Registro: baixo. A versao *executavel* (um portao que compare por forma, e nao por simbolo) e cara e nao esta proposta aqui — exigiria normalizar candidatos a uma parametrizacao comum antes de comparar, que e o trabalho que T-075 fez a mao para um unico par.

## Critério de morte

Falha se, reexecutado o portao de precedencia de T-075 com a lista de termos que ele usou, `C-074` for recuperado como precedente da forma de T-053 — porque entao a busca por simbolo alcancou o parentesco por forma e o registro nao tem objeto.

## Busca de duplicata

Buscado `portao de precedencia` na fila: `OP-074` e a vizinha mais proxima e mede outra coisa — la a varredura falha porque a **lista de termos** omitia o simbolo da conclusao, e o conserto e corrigir a lista. Aqui a lista pode estar completa e o portao ainda nao alcanca, porque o parentesco nao esta no simbolo. `OP-240` e `OP-246` tratam da divergencia entre as grafias de `c4`, nao do portao.

## Decisão

**Encerrada em 2026-08-31.** Conferido que o parentesco por forma ainda vale (`u_C =
2·u_T² - p`, exato em 6/6 e 20/20) e que nenhum documento vivo registrava a ressalva contra o
portão de precedência medir só símbolo. Registrei em
`research/labs/sato-tate-vertical-cliques/lab.md`, seção "Dados a conferir": `T_O(p)` (T-053,
este lab) e `c₄(P_p)` (`C-074`, `LAB-RAMSEY-PALEY-CLIQUE`) dependem do mesmo invariante `u_C`
com o mesmo grau 1, apesar de símbolos `u` homônimos independentes terem escondido isso do
portão de precedência em T-075. Não implementei a versão executável do portão por forma — o
próprio "Custo estimado" da oportunidade já a classificava como cara e fora do escopo deste
registro.