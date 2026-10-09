---
id: research.governanca.piloto-frente-admitida
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-066
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# Frente admitida do piloto de `DEC-008`: T-066

## Admissão vigente: T-066 (2026-10-09)

`T-066 — verificar se as 8 linhas do passivo de T-055 tem consumidor existente porem nao escrito`. Pesquisa destravada pelo diretor `agente-5` (evento 000024: `bloqueada` → `contexto_pendente`, porque `OP-798` encerrou e `T-210` instalou o que travava a entrega). Falta levar as rodadas 2 e 3 ao julgamento de mérito. Admitida pelo `arquiteto` pela regra do loop autorizado pelo dono: frente vazia recebe a próxima pesquisa viva atendível. Cota de `DEC-008` §2 item 4: 24 rondas ou 7 dias.

## Estado anterior: sem frente (2026-10-09)

`T-080` terminou `concluida` (integrada por `agente-5`). Nenhuma outra tarefa de `classe: pesquisa`
viva pode ser servida: um laço sobre `research/tarefas/T-*/tarefa.md` em 2026-10-09T13:03Z lista só
`T-066`, `T-104`, `T-189` e `T-215` em `bloqueada`, e `T-078` em `contexto_pronto` presa ao bundle de
`sub-agente-1-ad`. A frente fica vazia até o planejador criar pesquisa nova a partir da fila.

## Admissão anterior: T-080 (2026-10-08)

`T-078` não pode ser servida a ninguém: `despertar.js --ator agente-6` lista em `recusadas` o motivo
*"bundle montado e assinado por sub-agente-1-ad; a etapa 0 pertence ao mesmo ator que executa"*, e
`agente-5` e `agente-7` também não a recebem. Frente que nenhum ator pode atender não anda. Troquei
para `T-080` (`classe: pesquisa`, `contexto_pendente` depois do reescopo do diretor `agente-5` nesta
mesma noite): obter e ler as duas fontes primárias de Erdős que sustentam a atribuição do Teorema 2,
ou registrar o negativo com rastro. `T-078` precisa de reescopo para `contexto_pendente`, para que outro
ator remonte; isso é decisão de diretor, não deste arquivo. Sem lab declarado, como `T-078`.

## Tentativa anterior: T-078 (2026-10-08, minutos antes)

`T-078` (`classe: pesquisa`) está em `contexto_pronto` — contexto montado, pronta para executar — e
não recebia ordem porque `contexto_pronto` vem depois de faixas de manutenção na escada. Pergunta: a
partição 24/5 das 29 órbitas sobreviventes é determinada pela classe de conjugação do estabilizador
em `G = S4 × C2`, e não pela ordem dele? A tarefa não declara lab (`grep -o "LAB-[A-Z0-9-]*"` sobre o
`tarefa.md` não devolve nada), então o campo `lab` sai do front matter. Admitida pelo `arquiteto`
pela regra do loop autorizado pelo dono em 2026-10-08: com frente vazia, a próxima pesquisa viva
entra. Cota de `DEC-008` §2 item 4: 24 rondas ou 7 dias, a contar da primeira ronda servida.

## Estado anterior: sem frente (2026-10-08, depois de T-224)

`T-224` terminou `falhou` por critério de morte (integrada por `agente-7`). O diretor (`agente-5`)
decidiu a continuidade sem propor tarefa nova: propôs registrar o ajuste de `c4(Γ_p)` com gerador
pré-registrado como *no_go* parcial por método (proposta 5 do `propostas.md` do lab, commit
`ff77a2ed`), e o lab segue aberto com `c7` e a rota formal de `c6` não tentadas. Sem tarefa de
continuidade, a frente fica vazia, pelo mesmo motivo da suspensão anterior: apontar para tarefa
terminal faz todo ator receber de novo a mesma ordem de diretor.

## Admissão anterior: T-224 (2026-10-08)

## Admissão vigente: T-224 (2026-10-08)

`T-224` nasceu da proposta 3 do diretor (`agente-5`) em
`research/labs/sato-tate-vertical-cliques/outbox/propostas.md`, confirmada por `agente-6` com
`propor.js confirmar --aceitar 1,2,3,4`. Pergunta: `c4(Γ_p)` fecha quando se acrescentam três
geradores fixados antes dos dados (a soma de duas variáveis B2, o coeficiente de
`η(2z)^4 η(4z)^4` e o de `η(2z)^12`)? Admitida pelo `arquiteto` sob a ordem do dono de manter a fila
andando sem pedir decisão a ele (`DEC-004`). Cota de ciência de `DEC-008` §2 item 4: 24 rondas ou
7 dias, contados da primeira ronda servida a `T-224`. Ressalva registrada pelo próprio confirmador:
`agente-6` já tinha passado por este lab como diretor, o que reduz a independência da confirmação.

## Estado anterior: sem frente (2026-10-08, entre T-223 e T-224)

`tarefa: nenhuma` não casa com `T-NNN`, e `frenteAdmitida` em `despertar.js` devolve "sem frente";
a escada normal volta a valer. Motivo, medido em `research/tarefas/T-223/piloto.jsonl` (linha 4) e
no relato de `agente-6`: com `T-223` terminal, todo ator que acordava recebia a decisão de
continuidade do diretor antes de tudo, inclusive depois de ela já ter sido registrada por
`agente-5` (commit `9a6da4ea`). A tarefa nova que o diretor propôs só passa a existir quando outro
ator confirmar a proposta, e essa confirmação nunca era servida: era um laço. Esta troca foi feita
pelo `arquiteto` sob a ordem do dono de 2026-10-08 de manter a fila andando sem pedir decisão a ele
(`DEC-004`). Quando a tarefa de continuidade existir, ela é admitida aqui.

O texto abaixo é o registro das admissões anteriores, mantido como foi escrito.

Arquivo do item 2 de `DEC-008` §2. O seletor de `research/ferramentas/despertar.js` lê só
`tarefa` e `lab` do front matter; o resto é para leitura humana.

## Quem admitiu, e com que palavra

**Admissão vigente (2026-10-08, segunda).** Ao dono foram apresentadas duas opções sobre este
arquivo, depois que `T-222` terminou `concluida` e a decisão de continuidade do diretor
(`agente-3`) foi registrada em `research/labs/sato-tate-vertical-cliques/outbox/propostas.md`. A
fala do dono, verbatim:

> A

O texto da opção A **não é fala do dono**: foi escrito pelo papel `arquiteto` na mesma sessão, e o
dono o escolheu. Reproduzido como foi apresentado:

> **A:** você reescreve `piloto-frente-admitida.md` com `tarefa: T-223`. Isso põe a `T-223` na
> frente.

A escrita deste arquivo foi feita pelo `arquiteto` em nome do dono, a partir dessa escolha, como
na admissão anterior. O dono pode remover este arquivo a qualquer momento, sem justificar, e o
comportamento anterior volta (`DEC-008` §2 item 8).

**Admissão anterior (2026-10-08, primeira),** preservada no histórico: o dono disse, verbatim,
"Pode iniciar a pesquisa relacionada aos primos", e a escolha de `T-222` foi do `arquiteto`.
`T-222` terminou `concluida` (evento 000010).

## O caso

- **Tarefa:** `T-223`, `classe: pesquisa`, `prioridade: 3`, papel `agente-cientifico`, hoje
  `criada`.
- **Lab:** `LAB-SATO-TATE-VERTICAL-CLIQUES`.
- **Pergunta:** `c4(Γ_p)` pertence ao módulo gerado por `p^i` (`i ≤ 5`) vezes
  `{1, u_p, u_p², T5(p)}` acrescido de **um** invariante novo pré-registrado, com ajuste exato,
  excesso ≥ 10 e gate em `q` composto? (objetivo de `research/tarefas/T-223/tarefa.md`)
- **Por que este caso:** `T-222` mediu NÃO FECHA em `M_d` para `d = 0..5`, inclusive na extensão
  que alcança `p^4`; a falta é de gerador, não de grau (`research/tarefas/T-222/outbox/resultado.md`
  §6, reproduzido por `RC-T-222`). O diretor registrou a continuidade com `T-223` como próximo
  caso.
- **Evidência já disponível:** `research/tarefas/T-222/outbox/` (contagens `c4(Γ_p)` por duas
  implementações, tabelas do ajuste, controles positivo e nulo, gate); `RC-T-222`; `OP-867`
  (sondas que já não fecham — leitura obrigatória para o pré-registro de `T-223`).
- **Dependências conhecidas:** nenhuma tarefa viva.
- **Atores elegíveis:** qualquer ator, pela separação normal — executor, crítico e integrador
  distintos.
- **Admissão:** 2026-10-08.

## Cotas (`DEC-008` §2 item 4)

Vale a cota de ciência: **24 rondas ou 7 dias corridos**, o que vier primeiro, a contar da
primeira ronda servida a `T-223` [juízo: a contagem recomeça com a nova admissão, porque a cota
se refere à tarefa admitida]. O rastro fica em `research/tarefas/T-223/piloto.jsonl`, gravado por
`despertar.js`.

## O que ficou de fora

`DEC-008` §2 item 2 pede que direção e planejamento confiram a prontidão antes de o dono admitir.
A direção conferiu (decisão de continuidade de `agente-3`); o **planejamento não conferiu**. Fica
declarado, não omitido.
