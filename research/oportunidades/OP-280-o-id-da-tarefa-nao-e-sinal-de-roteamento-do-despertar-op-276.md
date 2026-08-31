---
id: OP-280
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-082 (medido ao montar, ordem de montador-contexto de 2026-08-20)
papel_alvo: diretor
criado_em: 2026-08-20
medido_em:
  - research/ferramentas/oportunidades.js@35f60ed1c457
  - research/migracao/propriedade.md@32448c02b7c2
atualizado_em: 2026-08-31
---

# OP-280 — o ID da tarefa nao e sinal de roteamento do despertar: OP-276 nomeia T-082 seis vezes, tem zero chaves extraiveis por chavesDe e nao alcancou a ordem de montagem de T-082, cujo contexto tem 1 chave so

## Oportunidade

O despertar roteia oportunidade por dois sinais e **nenhum dos dois enxerga o ID da tarefa**:
`chavesDe` (`despertar.js:53-56`) extrai apenas nomes de ferramenta pela regex `([a-z0-9-]+\.js)`
e caminhos pela regex `[a-zA-Z0-9_.-]+(?:/[a-zA-Z0-9_.-]+)+\.md`. Uma oportunidade cujo objeto
**e** uma tarefa, e que a nomeia por `T-NNN` em vez de por caminho, nao pode ser alcancada pelo
sinal 2 em ordem nenhuma — so pelo sinal 1, e so se o `papel_alvo` declarado coincidir.

## Por que vale

Medido nesta rodada, ao servir a ordem de `montador-contexto` de `T-082` a `agente-2`:

| medicao | valor |
|---|---|
| `OP-276` esta aberta | sim (`estado: aberta`) |
| `papel_alvo` de `OP-276` | `diretor` |
| vezes que `OP-276` escreve `T-082` | 6, a primeira no proprio titulo |
| `chavesDe(OP-276)` | **conjunto vazio** — o texto nao nomeia nenhum `.js` e nenhum caminho `.md` |
| contexto da ordem (`tarefa.md` de T-082 + `montador-contexto.md`) | **1 chave**: `research/migracao/propriedade.md` |
| intersecao | vazia |
| oportunidades servidas nessa ordem | 47, `OP-276` **nao** entre elas |

Os dois lados falham por motivos independentes, e por isso o conserto de um so nao resolve: pelo
lado da oportunidade, `chavesDe(OP-276)` e vazio, entao `OP-276` e **irrotavel pelo sinal 2 para
qualquer ordem do repositorio**, nao so para esta; pelo lado da ordem, o `tarefa.md` de `T-082`
contribui **zero** chaves, e a unica chave do contexto vem do documento do papel — de modo que
qualquer tarefa de pesquisa cujo `tarefa.md` seja prosa sem caminho fica com o contexto do papel
como unico intersectavel.

**O que se perde ao nao fazer:** exatamente o custo que `OP-276` antecipou e datou. `OP-276` diz,
na secao Custo estimado, *"T-082 esta em criada e nao foi montada: reescopar agora custa
reescrever o criterio de morte. Depois de montado o bundle e executada a tarefa, custa a rodada
inteira mais a devolucao."* O achado que avisa que a tarefa vai ser montada errada nao chega a
quem vai monta-la. Nesta rodada o montador so o encontrou por varredura propria de `research/`
por termo tecnico, feita para o portao de precedencia — isto e, por acidente do roteiro, e nao
pela rota. E a mesma anatomia de `OP-027`, que `DESPERTAR.md` secao 2 declara como o motivo de a
rota existir: um fluxo que so funciona quando alguem transporta o achado a mao nao fecha o ciclo.

`OP-135` e vizinha e nao cobre isto: la o defeito e `planejar.js` ler `meta.papel` enquanto
`oportunidades.js` grava `papel_alvo`, na criacao de tarefa. Aqui o campo e lido corretamente
pelo despertar; o que falta e o terceiro sinal.

## Custo estimado

Baixo pelo lado do mecanismo: acrescentar `T-\d{3,}` ao conjunto de chaves de `chavesDe` e
somar o ID da tarefa da ordem ao contexto e uma linha em cada ponto. O que precisa de cuidado e
o ruido: um ID de tarefa e citado por muitos documentos, e a lista de oportunidades servidas ja
chega a 47 nesta ordem. Provavel que o sinal 3 valha com desempate — por exemplo, so quando o ID
aparece no **titulo** da oportunidade, que e o caso de `OP-276`.

## Critério de morte

A tarefa derivada falha se, apos o conserto, uma reexecucao de `oportunidadesDaOrdem` para a
ordem de montagem de `T-082` continuar sem listar `OP-276`; falha tambem se o conserto passar a
listar mais de 60 oportunidades nessa mesma ordem, porque um sinal que serve quase a fila inteira
nao roteia — ele apenas transfere ao agente o custo de filtrar, que e o estado atual.

## Busca de duplicata

Buscado na fila aberta por achados sobre o roteamento do despertar (`/despertar|rotea|
oportunidadesDaOrdem|chavesDe/` no titulo, e `despertar\.js` no corpo). Encontradas 28 abertas
que citam `despertar.js`, e nenhuma sobre os sinais de roteamento de oportunidade: as vizinhas
tratam de lease e idempotencia (`OP-227`, `OP-232`, `OP-267`), de separacao de atores (`OP-221`,
`OP-241`, `OP-242`, `OP-269`) e de roteamento de **parecer**, nao de oportunidade (`OP-108`,
`OP-139`). `OP-135` e a mais proxima e esta delimitada acima. `OP-185` e da mesma familia
— medicao de parecer que nao chega ao texto da tarefa — e nao trata de rota.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-31.** `research/ferramentas/despertar.js` passou a reconhecer o token
exato `T-NNN` no título da oportunidade, a priorizar esse vínculo antes dos sinais de papel e
artefato e a preservá-lo sob o teto de 12 itens. A regressão usa `T-082` como controle positivo
e recusa tanto `T-0820` no título quanto `T-082` apenas no corpo.

O limiar histórico de 60 itens do critério de morte deixou de isolar o ruído deste conserto:
na data da resolução, a mesma função já devolvia 94 oportunidades **sem tarefa informada**. O
controle diferencial após o encerramento mediu 95 com `T-082` contra 93 sem tarefa: os dois
acréscimos são `OP-276` e `OP-281`, ambas explicitamente sobre `T-082`. `OP-276` aparece no
índice zero e dentro da ordem limitada, que é o efeito operacional exigido.
