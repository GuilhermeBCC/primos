---
id: RC-T-202
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-202
ator: codex-ator-d
severidade: maior
estado: resolvida
origem: T-202
criado_em: 2026-09-24T23:19:49-03:00
atualizado_em: 2026-09-25T03:53:32-03:00
---

# RC-T-202 — A guarda nao aceita todo nome que nomearSubator produz

## Contrato e execução

O objetivo de `research/tarefas/T-202/tarefa.md` pede que o subator cunhado para um pai nao `agente-*` atravesse `--tarefa`, sem admitir ator comum. As instrucoes acrescentam a alternativa de aceitar exatamente os nomes que `nomearSubator` produz. A entrega em `outbox/resultado.md` mede o caso `sub-codex-ator-d-a`, atores comuns sem `sub-` e uma amostra de pais alfanumericos. O comando `node --test --test-name-pattern "T-202" research/testes/frente-cientifica.test.js` passa nos dois testes dirigidos; isso sustenta o caso de origem OP-767. Nao sustenta a equivalencia geral entre alocador e guarda anunciada no titulo e no codigo.

## Achados

**Maior — a familia de nomes aceitos e menor que a familia gerada.** `nomearSubator` em `outbox/codigo/despertar.js:570` aceita qualquer `pai` nao vazio que nao comece com `sub-`. A nova `RX_NOME_DE_SUBATOR` em `:586` exige que o pai tenha apenas letras ASCII, algarismos e hifens. Reproducao independente com o codigo aplicado: `node -e "const d=require('./research/ferramentas/despertar.js'); const n=d.nomearSubator('research/tarefas/nao-existe','agente_1'); console.log(JSON.stringify({gerado:n,aceito:d.ehNomeDeSubator(n)}));"` imprimiu `{"gerado":"sub-agente_1-a","aceito":false}`. A guarda de `despertar()` em `:1605` continua recusando um nome efetivamente cunhado, antes da lease. O resultado ja declara esse limite, mas continua dizendo que a guarda aceita a forma *exata* produzida pelo alocador. Menor conserto: fazer alocador e guarda compartilharem uma restricao de nome de pai, testada nos dois lados, ou conferir a alocacao da ordem; em alternativa, reduzir explicitamente o contrato para os pais validos e demonstrar que todos os atores que recebem ordem obedecem essa restricao. A entrega deve deixar de reivindicar equivalencia universal se optar pelo escopo menor.

## Explicação rival

A explicacao mais barata para os testes verdes e que todos os pais escolhidos neles pertencem a `[a-z0-9-]`. A amostra de propriedade de `outbox/tabelas/propriedade-nomes.json` usa seis pais dessa classe. O contraexemplo acima nao pertence a ela. Logo, os testes confirmam o reparo do incidente `codex-ator-d`, mas nao a equivalencia geral; a entrega reconhece parcialmente esse limite em `## O que nao foi medido`.

## O que não caiu

O caso de origem `sub-codex-ator-d-a` atravessa a nova guarda na fixture S1, e S2 conserva a recusa de ator comum sem prefixo `sub-`, conforme `outbox/tabelas/teste-depois.txt`. O diff limita a mudanca a predicado, guarda e export em `despertar.js`. Nao ha alegacao de ausencia em fonte externa na entrega. A exclusao de `test/run.js` no bundle nao afeta este contraexemplo, que usa o alocador e a guarda entregues.

## Oportunidades

Nenhuma oportunidade separada: o achado e lacuna do proprio contrato T-202 e fica neste parecer para reentrega.
