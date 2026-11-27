---
id: RC-T-308
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-308
ator: critico-t308
severidade: menor
estado: aberta
origem: T-308
criado_em: 2026-11-27T20:20:14-03:00
atualizado_em: 2026-11-27T20:20:14-03:00
---

# RC-T-308 — o diff aplica, reproduz 559/547/1/11 (o 1 fail e T-242 de copia incompleta) e sete mutantes mortos; nenhuma escrita previa de estado aceita; 3 achados menores; nenhum bloqueante

## Contrato e execução

Prometido (`tarefa.md`): (1) diff de `oportunidades.js` com `aceitar` (recusa fora de `aberta`, sem `--motivo`, papel diferente de `planejador`, parecer bloqueante aberto; estado, `atualizado_em` e `.log.md` no mesmo ato; uso atualizado); (2) teste novo; (3) diff de texto do protocolo §5 e do `planejador.md`. Parte (b) da Z-109 fora de escopo. Entregue: quatro diffs, `resultado.md`, teste, `mutar-aceitar.js`, `medir-escritores-aceita.js`. Os três itens estão cumpridos pela letra; a lacuna está nos achados 1 a 3.

**Profundidade da leitura (AGENTS 2.11):** só fonte interna, lida inteira: `resultado.md`, os quatro diffs, o trecho de teste, os dois scripts, `oportunidades.js` (`pareceresBloqueantesDaOrigem`, `encerrarOportunidade`), `planejar.js` (`marcarEmTarefa`, candidatos), `OP-1018` §Decisão, `DEC-004` §5, `planejador.md` §§2-3. Sem fonte externa; perguntas 9 e 10 sem objeto novo (a entrega não alega ineditismo; a exclusão de bundle declarada não muda a conclusão).

**Comandos** (motor: node v26.7.0, GNU grep 3.0, git sem `-i -F`; sem commit; nada escrito fora de `research/revisoes/` e dos eventos da tarefa):
- **Critério de morte.** `node research/tarefas/T-308/outbox/codigo/medir-escritores-aceita.js .` exit 0: 52 `.js`, 0 ilegíveis, controles positivos 2/1/1, escritores de `estado: aceita` = 0. Conferência independente, `grep -rn -E "estado: aceita|\"aceita\"" research/ferramentas lib` (59 arquivos varridos, `-E` sem `-i`/`-F`): só leitores (`despertar.js`, `planejar.js:231`, `propor.js`, `retrospectiva.js`, `validar.js:259`, conjuntos de estados); controle positivo `estado: em_tarefa` achou `planejar.js:418`. `criar` grava `estado: aberta` fixo (`oportunidades.js:186`). O critério não dispara; a entrega não vira nota.
- **Diffs.** Cópia nova `git archive HEAD research lib test package.json brain.js server.js fontes-legadas public AGENTS.md` em `scratchpad/rc308`; `git -c core.autocrlf=false apply` nos quatro: 4 de 4 ok, 0 byte `\r`; `sha256sum` dos quatro `.diff.txt` bate com `diffs-sha256.txt`; o resultado é byte a byte igual a `scratchpad/novo/` (`cmp`).
- **Teste e suíte.** `node --test --test-name-pattern="T-308|T-307" research/testes/operacao.test.js`: tests 2, pass 2, fail 0. `node test/run.js` na cópia: **tests 559, pass 547, fail 1, skipped 11**, exit 1; o único `fail` é `T-242` (guarda sobre árvore real; a cópia não traz `artigos/` nem `fontes-t*/`). Igual ao declarado em `resultado.md` §3. Não rerrodei a base nem o T-242 na árvore viva; fico com o relato do cientista nesses dois pontos.
- **Mutantes.** `T308_SCRATCH=<scratchpad> node mutar-aceitar.js`: sete mortos, `fail=1` cada, `restaurado: true`.
- **Recusas, por CLI.** `scratchpad/rc308-smoke.js` sobre a cópia, com `sha256` de arquivo e `.log.md` antes e depois: as cinco origens (`aceita`, `em_tarefa`, `sem_desfecho`, `recusada`, `encerrada`), sem motivo, motivo `true`, papel `revisor-integrador`, sem papel, id fora de formato e id inexistente: **11 de 11 saem com 1 e os dois arquivos intactos**. Caminho feliz (`OP-1013`, `aberta`): exit 0, `estado: aceita`, linha do histórico `planejador | oportunidades.js aceitar | reclassificacao`, e um `|` dentro do `--motivo` saiu escapado (`\|`); repetir recusa com `aceita -> aceita`.
- **Validador.** `node research/ferramentas/validar.js` na cópia com `OP-1013` aceita pelo comando: `PASSOU: 9493 documentos`, exit 0, 240 avisos; nenhum aviso toca `OP-1013` (o digest do `.log.md` bate). Os avisos de `protocolos/oportunidades.md` e `papeis/planejador.md` ("digest não bate") são esperados: a entrada de histórico desses dois é do integrador. Não rodei `research:superficies` (a segunda metade de `preflight`).
- **Alcance do portão de parecer.** `scratchpad/rc308-portao.js` sobre o repositório vivo, só leitura: 123 `aberta`, 108 com tarefa na `origem`, **1 barrada** (`OP-845`, `RC-T-155-r2`).

## Achados

1. **menor — o portão de parecer é mais estrito que o caminho irmão.** `planejar.js --criar` leva `aberta → em_tarefa` sem consultar parecer (`grep -n "bloqueante" research/ferramentas/planejar.js` só acha um comentário), e `aceitar` consulta. Quem quer evitar o contorno `--mesmo-com-parecer` pode criar a tarefa. O efeito medido é pequeno (1 de 123 abertas) e a tarefa pedia o portão ("recusa com parecer bloqueante aberto se encerrar recusa"), então a entrega cumpre o contrato; é assimetria de desenho, não defeito. Menor conserto: nenhum agora; registrar a assimetria no `resultado.md` §2 ou como oportunidade.
2. **menor — o papel é rótulo.** `--papel planejador` é comparado como texto e qualquer ator o escreve; a entrega e o texto do protocolo dizem isso ("não autentica", como `encerrar`). A frase da tarefa "só pode ser chamado pelo planejador" é, portanto, convenção com rastro, não controle. Não enfraquece nenhuma condição de AGENTS §2.5 (aceitar não promove nada ao canônico). Menor conserto: nenhum; a separação real continua no rito.
3. **menor — o teste cobre a função, não a CLI.** O ramo de `main` (`options.id !== "true"`, `options.motivo !== "true"`, leitura de `--mesmo-com-parecer`) só foi exercido pela fumaça do cientista e pela minha; nenhum teste o trava. O teste de `encerrar` (T-307) tem a mesma forma. Menor conserto: um caso de `main(["aceitar", ...])` no teste, se o integrador quiser.

Nenhum achado muda a conclusão. Nenhum é bloqueante.

## Explicação rival

A mais barata: "não precisa de `aceitar`, basta `planejar.js --criar` ou editar `estado` à mão". A mão é o defeito (estado sem rastro); `--criar` só serve quando a tarefa nasce na hora, e `planejar.js` só aceita candidata `aberta`/`aceita` para transformá-la em `em_tarefa`, nunca para parar em `aceita`. A norma §5 escreve a aresta `aberta → aceita` e `DEC-004` a atribui ao planejador, sem comando. Rival excluída. Segunda rival: o teste passaria por artefato de implementação? Os sete mutantes (papel, origem, motivo, portão, estado gravado, `atualizado_em`, histórico) morrem, e o teste confere que cada recusa deixa estado, data e `.log.md` intactos; o artefato não se sustenta.

## O que não caiu

- Critério de morte: não disparou (duas medições, motor e denominador declarados, controle positivo).
- Os quatro diffs aplicam, os digests batem, a suíte reproduz 559/547/1/11 e o único `fail` é o de cópia incompleta que o cientista já declarou.
- As seis recusas pedidas e mais cinco funcionam por CLI sem tocar arquivo nem histórico; o caminho feliz escreve estado, data e histórico juntos e o validador aceita a origem nova `oportunidades.js aceitar`.
- **Escolhas de `resultado.md` §2.** (1) *Não marcar "Aceita pelo planejador" no corpo*: defensável. `planejar.js` só escreve a marca ao levar a `em_tarefa`; `planejar.js:231` aceita `aceita` como candidata sem ler o corpo; o rastro da decisão e o critério ficam no `.log.md` (`motivo`, `papel`, `origem`), que é o que a validação lê; marcar no corpo mexeria em leitores de terceiros (`planejar.test.js`, evidência `oportunidade-em-tarefa-sem-desfecho`). (2) *Portão de parecer*: defensável pelo contrato e pelo molde de `encerrar`, com a ressalva do achado 1. (3) `aceita → aceita` recusa com mensagem de aresta: defensável, consistente com `encerrar`.
- **Texto da norma.** O bullet novo do protocolo §5 e a subseção de `planejador.md` dizem o mesmo que o código (as recusas, o papel declarado, o contorno, o caminho `planejar.js`), e a afirmação factual sobre `marcarEmTarefa` confere (`planejar.js:421-424`). Coerente com `DEC-004` §5 (planejador decide, critério declarado, dono pode reverter) e com a leitura C de `OP-1018` (a leitura C trata `encerrada`; `Z-109` nasceu dela como item separado e não bloqueia). Nenhuma das quatro condições de AGENTS §2.5 é enfraquecida: não há promoção, parecer, nem barra tocada. A catraca de `DEC-010` e o nível do protocolo não foram conferidos por mim; o integrador roda `research:preflight`.
- A Z-109 não fecha inteira sem a parte (b); `resultado.md` §4 diz isso.

## Oportunidades

- Registrar (não decidir) a assimetria de portão entre `aceitar` e `planejar.js --criar`, se o dono ou o planejador quiserem uniformizar. Não registro aqui; fica para o integrador ou o diretor.
- `aberta → recusada` segue sem comando próprio, por afirmação do cientista não medida; a medição custa uma execução de `medir-escritores-aceita.js` com `recusada` no lugar.
