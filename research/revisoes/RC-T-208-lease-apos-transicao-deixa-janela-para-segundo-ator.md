---
id: RC-T-208
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-208
ator: codex-ator-d
severidade: maior
estado: aberta
origem: T-208
criado_em: 2026-09-25T09:22:51-03:00
atualizado_em: 2026-09-25T09:22:51-03:00
---

# RC-T-208 — Lease apos transicao deixa janela para segundo ator

## Contrato e execução

T-208 promete que X abra `em_revisao` por `despertar --reservar` com lease de veredito propria e que Y, despertando durante a visita, nao receba a ordem de merito nem consiga fecha-la. `node research/tarefas/T-208/outbox/codigo/sonda-par-xy.js` reproduziu a falha do codigo vivo (X sem token, Y com ordem e lease). Com `T208_USE_COPY=1`, `node --require ./research/tarefas/T-208/outbox/codigo/usar-copia.js --test research/tarefas/T-208/outbox/codigo/lease-abertura.test.js` passou: no par sequencial, X tem a lease, Y nao recebe T-880 e nao fecha sem o token. A prova sustenta essa ordem de chamada, mas nao a exclusao de Y quando os despertares concorrem.

## Achados

**Maior — a visita fica observavel sem lease entre duas operacoes.** `rg -n "await transitionTask|await acquireLease" research/tarefas/T-208/outbox/codigo/despertar.js` localiza a transicao em `:1792` e a aquisicao da nova lease em `:1807`. Lendo `bundle/arquivos/research/ferramentas/tarefas.js:1169-1173` e `:1416-1423`, a lease de mutacao que protege `transitionTask` e liberada no `finally` antes de a funcao retornar. Assim, depois do `await transitionTask` de X e antes do `await acquireLease` de X, Y pode ler `em_revisao` sem lease, adquirir a marca no bloco anterior de `despertar()` e receber a ordem. O `catch` novo em `outbox/codigo/despertar.js` conserva a transicao e devolve a ordem de X sem token quando essa aquisicao perde, confirmando o limite no proprio desenho. A entrega declara a corrida como nao medida; nao ha fixture concorrente que a exclua. Menor conserto: tornar a abertura da visita e a aquisicao da marca uma operacao indivisivel para a selecao, ou impedir que o segundo despertar adquira a marca enquanto a abertura ainda se completa; medir a disputa com X pausado exatamente depois da transicao e Y reservado nesse intervalo. Ate la, a conclusao cabe somente ao par sequencial, nao ao objetivo geral.

**Limite registrado, sem novo achado desta revisao:** `outbox/resultado.md` e OP-787 registram que 42 de 257 visitas medidas por `node research/tarefas/T-208/outbox/codigo/medir-visitas.js` duraram mais que o TTL de uma hora. A contagem e de duracao de visita, nao de trabalho do critico; o proprio resultado a qualifica. Nesses casos, a marca pode expirar durante a visita e a protecao prometida deixa de valer sem renovacao. OP-788 ja registra a porta manual que segue sem lease. Esses limites reforcam que a frase geral sobre toda a visita nao foi demonstrada, sem substituir o achado de concorrencia acima.

## Explicação rival

O teste verde pode decorrer so da serializacao X-depois-Y da fixture: quando Y roda, X ja terminou `acquireLease`. Esta explicacao reproduz a saida observada e nao exclui a janela entre transicao e aquisicao. O teste de todo `research/testes/` relatado na entrega cobre regressao serial, mas nao pausa X nessa janela. Lendo `bundle/prova-contexto.md`, `operacao.test.js` foi excluido pelo teto; os trechos de lease citados na montagem abrem `em_revisao` por `transitionTask` direto e, portanto, nao eliminam esta explicacao.

## O que não caiu

O conserto corrige a atribuicao da lease na ordem sequencial medida. A copia altera apenas o bloco apos a transicao, conforme `outbox/tabelas/despertar.diff.txt`, e o teste dirigido passou contra ela. A abertura manual e o TTL foram declarados como limites e encaminhados em OP-788 e OP-787. Nao ha alegacao de ausencia em fonte externa nesta entrega.

## Oportunidades

O defeito de concorrencia pertence ao proprio objetivo T-208 e fica neste parecer para reentrega. OP-787 e OP-788 ja carregam os limites laterais confirmados pelo executor; nao se abriu duplicata.
