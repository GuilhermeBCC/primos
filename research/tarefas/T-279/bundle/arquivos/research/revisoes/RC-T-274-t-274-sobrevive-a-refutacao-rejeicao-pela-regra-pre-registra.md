---
id: RC-T-274
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-274
ator: critico-T274-s1
severidade: menor
estado: aberta
origem: revisao critica de T-274
criado_em: 2026-10-27T23:30:57-03:00
atualizado_em: 2026-10-27T23:30:57-03:00
---

# RC-T-274 — T-274 sobrevive a refutacao: rejeicao pela regra pre-registrada reproduz; X mede restricao de identidade, nao atraso

## Contrato e execução

A entrega promete: a comparacao BASE/N/A foi feita pela regra pre-registrada e decidiu BASE (A rejeitada em R1, X/G=0.793 > 0,5); tarefas.js intacto. Conferido por mim, com comandos (motor node v26.7.0):

- `node research/tarefas/T-274/outbox/codigo/medir_aresta_t274.js --saida <tmp>/m.json` imprime `E=42 G1=30 G=29 X=23 X/G=0.793 ctrl=true`; `diff` (CRLF normalizado) contra `outbox/tabelas/medir_aresta_t274.json`: IGUAL. Controle positivo (RC-T-272 reencontrado como parecer de T-272) verdadeiro.
- `sha256sum outbox/tabelas/pre-registro-escolha.txt` = e7a74d6d25ce90cfa207a1f5400501075d29855d4810658f487ae662197aa95c, igual ao declarado. `git log --diff-filter=A`: pre-registro entrou em fc8eacc3 (commit 23:25:32; mtime do arquivo 23:25:27), o script de medida em 80ff57b0 (23:26:40) e o JSON depois; o arquivo do pre-registro e anterior a qualquer script de medida. O texto fixa R0 (G>=18), R1 (X/G<=0,5) e a regra de decisao antes dos numeros.
- Premissa central, lida em `research/ferramentas/tarefas.js` `exigirSeparacao` (linhas 1081-1083, `grep -n devolveram`): `devolveram = atoresDe(eventos,"devolvida")` SEM filtro de estado de origem; `status==="em_revisao" && devolveram.includes(ator)` lanca SEPARACAO_VIOLADA. Logo, sob A, o critico que devolvesse por em_revisao->devolvida entraria em `devolveram` e ficaria barrado de abrir o em_revisao da volta seguinte. Hoje o devolvedor e o integrador (em_conformidade->devolvida), que nao esta em `atoresDe(...,"em_revisao")`, e o mesmo critico reabre sem barreira — confirmado pela medicao (23 de 29, e 12 de 12 entre os 12 casos com critico no formato `critico-T*-s1`, calculado por mim reutilizando `medir()`). A razao escrita na mensagem da guarda e que quem devolveu por defeito formal nao da o merito do conserto que exigiu; a rejeicao decorre dessa guarda como esta.

## Achados

1. **menor** — X mede "um segundo ator de identidade distinta seria exigido", nao atraso nem trabalho extra, e a entrega ja o declara em Limites (§6). A pergunta 4 (a metrica mede o avanco real?) tem resposta parcial: o ganho prometido e uma ordem de integrador por ciclo (em_conformidade->devolvida deixa de existir; 29 casos, 24 tarefas), e a unidade de custo e outra (identidade de ator). Rodadas, por caso em G, recalculado a partir da estrutura de eventos: integrador 2 -> 1 (-1); ordens de critico 2 -> 2 (iguais; em X o segundo e uma identidade nova em vez da mesma); transicoes -1. Liquido: -29 ordens de integrador e 23 trocas de identidade de critico. A troca e barata onde as identidades sao por tarefa (`critico-T270-s1`, `critico-T265-s1`...) e o bundle ja nao inclui o historico do critico anterior (papel §1). Isto nao derruba a rejeicao: o limiar 0,5 e escolha pre-registrada e declarada, e o resultado e robusto a ele (qualquer limiar abaixo de 0.79 decide igual; G1=30 em vez de 29 nao muda nada). Menor conserto: nenhum obrigatorio; quem decidir sobre a variante deve ler X/G como "frequencia da barreira", nao como custo medido.
2. **menor** — a alternativa N (so norma) tem ganho 0 "por construcao". E juizo declarado, aceitavel: o integrador precisa de uma ordem para devolver em qualquer redacao do papel, e nao ha transicao a eliminar sem mudar a maquina. Nao e medicao e a entrega a rotula como juizo.
3. **menor (linguagem)** — o texto diz "rejeitada pela regra pre-registrada" e "rejeitar e resultado valido", nao "inutil": adequado. Nenhum "trivial/obvio" encontrado.

## Explicação rival

Rival 1: a regra pre-registrada foi desenhada para rejeitar. Excluida: o limiar 0,5 e anterior as medicoes, e o resultado (0.79; 12/12 nos recentes) esta longe dele. Rival 2: contagem de X inflada por classificar tarefas de epoca em que so havia poucos atores. Excluida parcialmente: nas 6 tarefas nao-X (T-064, T-077, T-084, T-120, T-175, T-180) outro ator abriu o em_revisao, entao o pool permitiu alternancia, mas nas epocas recentes (identidades por tarefa) o mesmo critico reabriu sempre; a rejeicao nao depende da epoca. Rival 3: que a guarda possa distinguir "devolveu por forma" de "julgou merito" e assim dispensar a troca. Verificado em codigo: `atoresDe(eventos, estadoDestino, estadoOrigem)` aceita origem, entao a guarda poderia contar como devolvedores so os de `em_conformidade`; isso e exatamente a variante que relaxa a separacao (nivel DEC-010) e que a entrega registra como proposta, nao como implementacao. Nao decido norma aqui.

## O que não caiu

A reproducao integral (E, G1, G, X, X/G, controle positivo), o sha e a anterioridade do pre-registro, a leitura de `exigirSeparacao` (o devolvedor por em_revisao seria barrado de em_revisao), o arquivo `tarefas.js` fora do conjunto tocado (`git status` nao o lista como modificado), a decisao BASE pela regra, e a linguagem. Nenhum bloqueante: a conclusao "nao implementar" cabe na evidencia, que e contagem de historia e leitura de codigo, rotuladas como tais.

## Oportunidades

A proposta 1 de propostas.md (variante em que o devolvedor por em_revisao pode reabrir o proprio conserto quando citou RC proprio) e aceita como registro tipo pesquisa: tem criterio de morte, nasce de X/G, e e desta frente. Fica explicito que implementa-la exigiria mudar norma de separacao, com o quorum de DEC-010, e que a confirmacao nao autoriza editar tarefas.js.
