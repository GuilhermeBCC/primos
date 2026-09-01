---
id: OP-557
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: Z-028 / T-126 evento 000009
papel_alvo: diretor
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# OP-557 — em_revisao nao tem aresta para devolvida em tarefas.js NEXT: OP-077 abriu em_conformidade->devolvida e OP-081 abriu em_revisao->bloqueada, mas o degrau em_revisao ficou sem saida de defeito formal — medido em T-126 evento 000009, onde agente-1 achou o bundle incompleto (prova-contexto.md L69-L77 com Exclusoes e Referencias nao resolvidas vazias enquanto cinco fontes citadas estao fora do bundle) e teve de sair por bloqueada; decidir se a aresta deve existir redistribui quem pode devolver por defeito formal entre revisor-critico e revisor-integrador (revisor-integrador.md secao 7, AGENTS.md secao 2.5), logo nao e conserto de zeladoria

## Oportunidade

Decidir se `NEXT.em_revisao` deve ganhar a aresta `devolvida` — hoje ela nao existe
(`research/ferramentas/tarefas.js:74-75`, `:96`, `:119`: as saidas de `em_revisao` sao
`em_conformidade`, `falhou`, `cancelada` e `bloqueada`) — ou se `bloqueada --oportunidade`
ja e a saida correta e completa para defeito formal achado no degrau de merito.

## Por que vale

Medido, nao suposto. Em `T-126`, evento `000009` (2026-09-01), `agente-1` mediu um defeito
que o proprio papel de integrador classifica como FORMAL: `bundle/prova-contexto.md` L69-L77
traz `## Exclusoes` e `## Referencias nao resolvidas` VAZIAS enquanto cinco fontes citadas
pela entrega estao fora do bundle (`research/tarefas/T-095/outbox/resultado.md`,
`research/schemas/execucao.schema.md`, `research/ferramentas/harness/motor.py`,
`SRC-BRAIN-REGISTRY-036C032F.md`, `research/evidencias/brain/C-074/evidencia.md`) —
conferido por `find`, zero resultados. O motivo do evento registra a saida bloqueada por
grafo: *"Nao devolvi porque 'em_revisao' nao tem aresta para 'devolvida'"*.

O custo de nao decidir e o mesmo que `OP-081` mediu para `bloqueada`: quando a unica saida
disponivel nao e a saida certa, a tarefa sai por uma porta que endereca o problema ao papel
errado. `bloqueada` manda a tarefa ao `diretor` para decompor ou reescopar; defeito formal e
trabalho de EXECUTOR, e foi exatamente por isso que `T-070` trocou o alvo da devolucao de
`resultado_entregue` para `devolvida`. Aqui o efeito se repete um degrau antes.

O contra-argumento tem lastro igual e precisa ser julgado junto: `devolvida` foi desenhada
como saida do RITO (`OP-077`, `em_conformidade`), e `em_revisao` e o degrau do MERITO,
servido ao `revisor-critico` (`research/ferramentas/despertar.js:217-222`). Abrir a aresta
da ao critico um poder que `revisor-integrador.md` secao 7 hoje atribui so ao integrador.
Isso e redistribuicao de autoridade entre papeis, nao conserto de codigo.

## Custo estimado

Pequeno no codigo, medio na norma. A aresta e uma linha em `tarefas.js` proxima a `:74`. O
que a encarece: `exigirSeparacao` (`tarefas.js:836-838`) ja tranca `em_revisao` contra quem
devolveu, e a excecao de separacao da devolucao (`:746-751`) foi escrita supondo devolucao
vinda de `em_conformidade` — abrir a aresta exige reler as duas guardas. Alem disso a
mudanca alcanca `revisor-critico.md`, `revisor-integrador.md` secao 7, `FLUXO.md` secao 5 e
`estados.md`, que sao do dono (`escalada-ao-dono.md` secao 1).

## Critério de morte

A tarefa derivada FALHA — e o desfecho negativo e resultado legitimo, nao erro — se, varrendo
o ledger de todas as tarefas que passaram por `em_revisao`, `T-126` for o UNICO caso em que
um defeito formal foi medido nesse degrau. Um caso nao sustenta uma aresta nova num grafo que
`OP-077`, `OP-081` e `T-070` ja mexeram tres vezes; a decisao correta passa a ser declarar
`bloqueada --oportunidade` como a saida canonica no papel do critico, e o conserto vira
documental.

Falha tambem se abrir a aresta fizer `exigirSeparacao` deixar `em_revisao` sem nenhum ator
elegivel em alguma tarefa do historico — foi o segundo caso que `OP-404` mediu em
`em_conformidade`, e e regressao conhecida deste grafo.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `devolv|em-revisao|aresta` em 2026-09-01.
Doze resultados, nenhum cobre esta aresta:

- `OP-077` abriu `em_conformidade -> devolvida` (rito), nao `em_revisao`;
- `OP-081` abriu `em_revisao -> bloqueada`, que e a saida que `T-126` acabou usando;
- `OP-214`, `OP-242`, `OP-316`, `OP-338`, `OP-387`, `OP-512` tratam de GUARDAS sobre a
  devolucao ja existente, nao da existencia da aresta;
- `OP-219`, `OP-405`, `OP-448` tratam do degrau `em_revisao` sob outros eixos (quem fecha,
  quem executa, portao de outbox);
- `OP-288` e ciencia, sem relacao.

`OP-556`, criada na mesma rodada de `T-126`, cobre o achado 2 de `RC-T-126` (o controle do
harness), que e cientifico e distinto deste.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
**Aceita em 2026-09-01.** Conferido antes de decidir: `OP-195` (citada como vizinha) trata de
outra aresta (`em_conformidade -> devolvida`, eixo do rito, já resolvida por `T-070`) — não é
duplicata, a própria oportunidade já tinha distinguido certo. Rodei o critério de morte contra
o ledger: `grep` por "em_revisao" e "aresta" nos eventos de tarefa encontra também
`research/tarefas/T-038/eventos/000009-*.md` ("bloqueada nao e aresta de em_revisao, OP-081")
e `research/tarefas/T-067/eventos/000010-*.md` (que cita esta mesma lacuna via `OP-195` em
passagem, mas para um motivo de bloqueio diferente do de `T-126`). `T-126` não é o único caso
de uma tarefa presa em `em_revisao` sem saída limpa, o que pesa contra "declarar `bloqueada`
canônica e fechar por documentação" — mas decidir se a aresta nova existe, e quem ganha a
autoridade de devolver por defeito formal (`revisor-critico` vs `revisor-integrador`), é
redistribuição de autoridade entre papéis: alcança `tarefas.js`, `revisor-critico.md`,
`revisor-integrador.md` §7, `FLUXO.md` §5 e `estados.md`, todos reservados ao dono
(`escalada-ao-dono.md` §1, e `research/governanca/` como um todo por convenção desta sessão).
Não é conserto que eu deva aplicar; fica registrada com a evidência reunida (incluindo os dois
casos anteriores) para quando o dono decidir.
