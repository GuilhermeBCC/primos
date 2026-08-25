---
id: OP-267
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-080 (montagem), medido no proprio despertar de agente-3 em 2026-08-20
papel_alvo: montador-contexto
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# OP-267 — despertar --reservar nao e idempotente por ator e rodada: duas chamadas seguidas do mesmo ator serviram duas ordens e avancaram T-079 de contexto_pronto para reivindicada sem executor, e a cadeia de estados nao volta

## Oportunidade

`DESPERTAR.md` secao 7 proibe pegar mais de uma ordem por despertar, mas nada no codigo
impede: duas chamadas seguidas de `--reservar` pelo **mesmo** ator servem **duas** ordens
diferentes e avancam **dois** estados. **A proibicao e de conduta e precisa virar de codigo,
como as tres recusas de separacao ja viraram.**

## Por que vale

**Medido em 2026-08-20 no proprio despertar de `agente-3`, e a segunda chamada foi minha.**

Sequencia real, com os eventos que a comprovam:

| # | hora (UTC) | comando | efeito |
|--:|---|---|---|
| 1 | 12:48:55 | `npm run research:despertar -- --ator agente-3 --reservar` | serviu **T-079**; `contexto_pronto` -> `reivindicada`; evento `research/tarefas/T-079/eventos/000005-tarefa-transicao.md`, motivo `despertar de agente-3: contexto montado e investimento feito; executar antes de montar outro`; lease `87d922c2-...` adquirida |
| 2 | 12:52 | `npm run research:despertar -- --ator agente-3 --reservar` | serviu **T-080**; `criada` -> `contexto_pendente`. Nenhum aviso, nenhuma recusa |

A segunda chamada nao foi tentativa de burlar nada: a saida da primeira foi lida com `tail` e
o cabecalho com o campo `ordem` ficou fora da tela, entao o comando foi repetido em vez de a
saida ser relida. **E exatamente por isso que importa** — o defeito nao exige ma-fe, exige
uma saida longa e um agente com pressa, que e a condicao normal desta agenda.

**O dano e assimetrico e nao se desfaz.** A cadeia de estados de `tarefas.js` e estritamente
para frente (`NEXT` liga cada estado so ao seguinte, mais as saidas laterais `bloqueada`,
`falhou` e `cancelada`): nao existe transicao de `reivindicada` de volta a `contexto_pronto`.
`T-079` ficou, portanto, marcada como reivindicada por um ator que nunca a executaria. O que
deu para desfazer foi so a lease, liberada por

    node research/ferramentas/lease.js release --lease research/tarefas/T-079/lease --token 87d922c2-4699-...

o que devolve T-079 a fila para o proximo ator — mas ela chega la em `reivindicada`, e o
historico dela carrega para sempre um `reivindicada` de `agente-3` sem execucao
correspondente. Sem a liberacao da lease, T-079 ficaria travada ate 13:48:55Z.

**O que se perde ao nao fazer.** Este e o mesmo tipo de dano que `DESPERTAR.md` secao 2
documenta para T-033, quando tres agendas dispararam juntas e cada `--reservar` avancou um
degrau ate a tarefa fechar em 2,917 s sem trabalho nenhum entre os degraus. A defesa que
nasceu daquilo foi tirar o `--reservar` dos degraus de veredito (`proximo_estado: null`).
**Ela nao cobre este caso**, porque aqui os dois degraus eram de trabalho e o avanco de cada
um, isolado, esta correto. O que falta e a nocao de "este ator ja tem ordem aberta nesta
rodada".

## Custo estimado

Baixo, e o material ja existe. `despertar.js` ja escreve lease por tarefa; o que falta e a
pergunta inversa — dado um ator, ha lease viva dele em alguma tarefa? Duas formas, em ordem
de custo:

- **barata**: antes de servir com `--reservar`, varrer `research/tarefas/*/lease/lease.md` e
  recusar se alguma estiver viva e pertencer a este ator, devolvendo `ordem: null` com o
  motivo em `recusadas` — que e o canal que o agente ja e obrigado a ler;
- **exata**: gravar a ordem servida por ator e data num arquivo do fluxo e recusar a segunda,
  o que tambem cobre o caso de a primeira ordem nao ter lease (`proximo_estado: null`, os
  degraus de veredito, medidos em `OP-232`).

O que a encarece: a segunda forma precisa decidir o que e "a mesma rodada" quando o mesmo ator
e legitimamente despertado duas vezes no dia por duas agendas — e ai a resposta certa
provavelmente e recusar mesmo assim, porque a agenda e uma rodada por disparo.

## Critério de morte

A tarefa derivada falha se, aplicada a guarda, duas chamadas consecutivas de
`despertar --reservar` com o **mesmo** `--ator` ainda servirem duas tarefas distintas. Isto e
verificavel diretamente: rodar duas vezes seguidas num ator com fila nao vazia e conferir que
a segunda devolve `ordem: null` com o motivo em `recusadas`.

Falha tambem se a guarda barrar o caso legitimo — ator cuja ordem anterior ja foi encerrada
por transicao terminal ou cuja lease expirou — porque ai ela transforma um defeito de dois
avancos num defeito de zero avancos, que e pior: fila parada nao aparece na saida de ninguem.

## Busca de duplicata

Buscado em 2026-08-20 sobre `research/oportunidades/` por
`grep -l -i "despertar\|reservar\|lease\|ordem"` e por leitura dos titulos das 46
oportunidades roteadas para esta ordem no despertar do mesmo dia.

A vizinha e **OP-232** — `despertar --reservar` nao adquire lease quando `proximo_estado` e
`null`, e por isso a mesma ordem de montagem de T-053 saiu para dois atores. Ela e sobre
**duas ordens do mesmo trabalho para atores diferentes**, por falta de lease; esta e sobre
**duas ordens de trabalhos diferentes para o mesmo ator**, com lease funcionando
perfeitamente nas duas. As duas se resolvem no mesmo arquivo (`despertar.js`) e provavelmente
na mesma tarefa derivada, mas nao sao a mesma medicao e uma correcao nao implica a outra.

Nao encontrei duplicata.

## Decisão

**Encerrada por absorcao em 2026-08-25.** `OP-227` e anterior e cobre a mesma causa,
consequencia, conserto e criterio de morte. A ocorrencia de `T-079`/`T-080` foi consolidada
na OP canonica; nao gera tarefa separada.
