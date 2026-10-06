---
id: OP-842
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-219 (despertar sem reserva de agente-1/agente-4 e agente-3, arquiteto, 2026-10-06)
papel_alvo: zelador
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-842 — despertar declara escalada por esgotamento em T-219 para agente-1 e agente-4 enquanto agente-2, ator elegivel, segura lease de veredito valida no mesmo degrau em_conformidade

## Oportunidade

<!-- uma frase falseável -->

Quando um ator elegível segura uma `lease_veredito` válida numa tarefa em degrau de veredito,
o `despertar` ainda serve aos atores barrados por separação uma ordem `escalada_esgotamento`
para essa tarefa, mandando cunhar um subator que só pode colidir com o veredito em curso.

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

MEDIDO em 2026-10-06 pelo arquiteto, com `node research/ferramentas/despertar.js --ator <a> </dev/null`
(sem `--reservar`), com T-219 em `estado_operacional: em_conformidade`
(`grep -m1 estado_operacional research/tarefas/T-219/tarefa.md`) e
`research/tarefas/T-219/lease/veredito/em_conformidade-2026-10-06T01-32-33-911Z` presente (`ls`):

| ator | ordem devolvida | recusa sobre T-219 |
|---|---|---|
| agente-1 | `T-219 diretor escalada_esgotamento sub-agente-1-ar` | "agente-1, agente-4 foram barrados por separacao em 'em_conformidade': sem ator elegivel (esgotamento)" |
| agente-4 | `T-219 diretor escalada_esgotamento sub-agente-4-c` | idem |
| agente-3 | `T-140 diretor` | "veredito em curso por agente-2 ate 2026-10-06T02:34:31.684Z; reservar nao julga, apenas impede trabalho duplicado" |

A mesma ferramenta, no mesmo instante, diz a um ator que há veredito em curso por `agente-2` e a
outros dois que não há ator elegível. As duas rodadas reais com `--reservar` (agente-1 e agente-4,
relatadas pelos próprios atores na mesma noite) gastaram a rodada inteira nessa ordem e liberaram a
lease sem trabalho. Se o orquestrador tivesse obedecido, dois subatores (`sub-agente-1-ar`,
`sub-agente-4-c`) teriam sido cunhados para uma tarefa que já tinha integrador, e §5.6 de
DESPERTAR.md permite um só por tarefa.

Leitura (não execução): a diferença de resultado parece vir de agente-3 não estar barrado por
separação em T-219 (cai na guarda de lease) enquanto agente-1 e agente-4 estão (caem no cômputo de
esgotamento antes de olhar a lease). Hipótese, não verificada no código.

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

Pequeno: uma guarda no cômputo de esgotamento de `despertar.js` (lease de veredito válida de
terceiro ⇒ não há esgotamento) e um teste em `research/testes/`. Mexe em ferramenta viva do
fluxo, então exige zelador com autorização de escrita.

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

Morre se, reproduzido o estado (tarefa em `em_conformidade` com `lease_veredito` válida de um ator
elegível, e dois outros atores barrados por separação), o `despertar` sem `--reservar` desses dois
atores **não** devolver `escalada_esgotamento` para a tarefa — isto é, se o comportamento acima
não reproduzir num caso de teste isolado.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

`grep -l -i esgotamento research/oportunidades/OP-*.md | xargs grep -l -i -E "veredito em curso|lease de veredito|em curso"`
devolveu OP-552 e OP-617. OP-552 (`encerrada`) é o caso inverso: a lease nascida no `--reservar`
do **pai** recusava o subator. OP-617 trata da alocação do nome do subator. Nenhuma trata de
esgotamento declarado com veredito de terceiro em curso.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Evidência nova (2026-10-06, arquiteto)

Segundo caso, em degrau não-veredito. Relato de `agente-1` e `agente-3` (rodadas com `--reservar`):
`npm run research:despertar -- --ator agente-1 --reservar` e `--ator agente-3 --reservar` devolveram
`T-077 diretor escalada_esgotamento` (subatores `sub-agente-1-ar` e `sub-agente-3-z`) com T-077 em
`contexto_pendente` e o `porque` "agente-1 e agente-3 barrados por separação em `contexto_pendente`:
sem ator elegível". Na mesma janela, a consulta sem reserva de `agente-4`
(`node research/ferramentas/despertar.js --ator agente-4 </dev/null`) devolvia `T-077 agente-cientifico`
— isto é, havia ator elegível. [relato: agente-1 e agente-3; a consulta de agente-4 foi rodada pelo
arquiteto antes do lançamento]. O defeito não se limita a degrau de veredito: o cômputo de
esgotamento parece considerar só os atores barrados, não os elegíveis existentes. Hipótese, não
verificada no código.
