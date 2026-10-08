---
id: RC-T-200
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-200
ator: codex-ator-d
severidade: maior
estado: resolvida
origem: T-200
criado_em: 2026-09-24T23:28:41-03:00
atualizado_em: 2026-10-07T23:28:31-03:00
---

# RC-T-200 — Reparo das portas deixa briefing e cancelamento terminal divergentes

## Contrato e execução

T-200 pede recusar `bloqueada` e `cancelada` sem ator, e impedir que o ator que abriu `em_revisao` feche `falhou` sozinho. `node research/tarefas/T-200/outbox/codigo/ensaio-tarefas.js` reproduziu as seis sondas da entrega: a copia corrigida retorna `ATOR_OBRIGATORIO` nas duas saidas sem ator, `QUORUM_INSUFICIENTE` para o juiz de merito em `falhou`, e preserva bloqueio por ator nomeado. O diff produzido por `git diff --no-index -- research/tarefas/T-200/bundle/arquivos/research/ferramentas/tarefas.js research/tarefas/T-200/outbox/codigo/tarefas.js` mostra que a guarda de quorum passou a incluir `falhou` e que a exigencia de identidade das saidas laterais foi acrescentada. Isso sustenta o resultado R2 nas portas sondadas. Nao sustenta que a copia ja possa orientar de modo coerente o encerramento de uma tarefa cujo criterio de morte disparou.

## Achados

**Maior — o briefing e a maquina passam a prescrever atos opostos.** `rg -n "REGRA_CRITERIO_MORTE" research/ferramentas/montar-contexto.js` localiza em `:504` a instrucao dada a todo executor: deixar o `revisor-critico` praticar `falhou --por-criterio-de-morte`. O ensaio acima mostra que a copia corrigida devolve `QUORUM_INSUFICIENTE` quando o juiz que abriu `em_revisao` tenta exatamente esse ato. `node --require ./research/tarefas/T-200/outbox/codigo/usar-copia.js --test --test-name-pattern='T-200|OP-362' research/testes/operacao.test.js`, com `T200_USE_COPY=1`, passou nos dois testes; o teste OP-362 so confere o texto do briefing e o parser, conforme leitura de `research/testes/operacao.test.js:925`, portanto nao detecta a contradicao. Menor conserto: alinhar o briefing com a autoridade escolhida para `falhou`, testar o caminho completo desde o disparo do criterio de morte e registrar a decisao normativa no fluxo apropriado. A instalacao da copia sem esse alinhamento recria a divergencia norma x maquina registrada em OP-362.

**Maior — a outra aresta terminal ainda permite fechamento solo.** Lendo `outbox/codigo/tarefas.js:83`, `em_revisao -> cancelada` continua em `NEXT`; lendo `:876-879`, `cancelada` so exige ator nao vazio e retorna antes das guardas de separacao e quorum, porque nao integra `EXIGEM_ATOR`. Assim, o mesmo juiz impedido de encerrar por `falhou` conserva `cancelada` como terminal possivel. O teste novo T-200 exercita `criada -> cancelada` sem ator e com ator, conforme `git diff --no-index` do teste da outbox contra o teste congelado; nao exercita `em_revisao -> cancelada` pelo juiz. OP-783 traz uma sonda dessa aresta; este parecer nao a toma como substituta de teste proprio, mas o fluxo do codigo ja mostra a lacuna de escopo. Menor conserto: decidir se essa aresta deve continuar disponivel ao juiz e, se nao, cobri-la na mesma guarda com fixture dirigida.

## Explicação rival

Os testes ficam verdes porque exercitam as tres portas nomeadas no contrato e testam OP-362 como texto, sem combinar a regra de briefing com a guarda alterada. A exclusao de `research/ferramentas/montar-contexto.js` em `bundle/prova-contexto.md` retirou precisamente a fonte que prescreve quem fecha por criterio de morte; a conclusao de instalacao coerente nao sobreviveria a sua inclusao. A errata da entrega corrige corretamente a interface do hook: `usar-copia.js` so instala a substituicao com `T200_USE_COPY=1`, e o teste dirigido foi executado com essa variavel.

## O que não caiu

As recusas de transicao sem ator e de `falhou` pelo juiz foram reproduzidas pelo comando `ensaio-tarefas.js`; o bloqueio com ator continuou acessivel na fixture. O diff do codigo entregue e pequeno e nao altera `NEXT`. A declaracao de R2 limita-se corretamente a fixture e nao afirma instalacao canonica. O parecer reduz o alcance do reparo, sem refutar essas medicoes.

## Oportunidades

OP-783 ja registra as duas lacunas, inclui Z-084 como duplicata operacional e aguarda decisao. Nenhuma nova oportunidade foi aberta para nao duplicar o mesmo defeito.
