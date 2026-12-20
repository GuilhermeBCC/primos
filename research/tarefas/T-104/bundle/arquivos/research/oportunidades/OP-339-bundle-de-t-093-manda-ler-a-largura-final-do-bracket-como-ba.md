---
id: OP-339
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-093
papel_alvo: montador-contexto
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-093/bundle/instrucoes.md@0cad7a50c606
atualizado_em: 2026-08-31
---

# OP-339 — bundle de T-093 manda ler a largura final do bracket como barra de erro do minimizador e ela e 1.110e-16, epsilon do double, contra incerteza real de 2e-9 medida por tres pares bit-identicos e derivada da curvatura da bacia

## Oportunidade

`bundle/instrucoes.md` de `T-093` manda declarar a largura final do bracket e diz,
textualmente, que *"e ela, e nao a contagem de iteracoes, que da a barra de erro do numero que
a tarefa entrega"*. Nao da: nas quatro corridas de 10⁹ a largura final e `1.110e-16` e a
incerteza real do minimizador e `~2e-9`, sete ordens de grandeza acima.

## Por que vale

Texto do executor de `T-093`, preservado verbatim (`outbox/propostas.md`, proposta 1):

> Medido nas quatro corridas de 10⁹ (linhas `REFINO` de `tabelas/saida_*.txt`): o bracket
> final e `1.110e-16` — o refinador contraiu ate o epsilon do `double` e as ultimas iteracoes
> compararam ruido de arredondamento, nao a funcao. A incerteza real do minimizador e `~2e-9`,
> sete ordens acima, e esta medida tres vezes de forma independente nesta mesma entrega:
> `|baseline - grade| = 1.679e-9`, `|amostras - ambas| = 3.720e-10`,
> `|leitura1 - leitura2| = 2.051e-9` — todas entre pares que rodam sobre dados bit-identicos e
> deveriam concordar exatamente. O valor `2e-9` tambem e **derivavel**, e nao so observado:
> ajustando `CV = c*(alpha-alpha_min)^2` nos 201 pontos centrais de `tabelas/curva_cv.txt` da
> `c = 5.877e+1`, e com ruido `delta ~ eps*CV` (`eps = 2.220446049250313e-16`) a resolucao
> esperada e `sqrt(delta/c) = 1.599e-9`, que reproduz as tres medicoes. O ganho de corrigir a
> instrucao e que a proxima tarefa que refinar minimizador nao publique uma barra de erro sete
> ordens otimista; o que se perde ao nao fazer e que `1.110e-16` entre no corpus como precisao
> de `theta`, que e exatamente o defeito que `OP-331` registra na sua forma quantizada — a
> mesma doenca com o sinal invertido. A receita certa esta em `T-093:resultado` §9 e custa uma
> varredura densa que a tarefa ja produzia por outro motivo.

**Correcao do revisor, sobre a contagem de medicoes.** As **tres** separacoes acima nao sao
tres medicoes independentes: `2.051e-9 = 1.679e-9 + 3.720e-10` exatamente, por identidade
(`leitura1 - leitura2 = (grade - baseline) + (amostras - ambas)`), reconferida em `node` pelo
revisor. Ha **duas** independentes. Isso nao muda o achado — `1.679e-9` e `3.720e-10` ja
distam do bracket por seis e sete ordens de grandeza —, mas a instrucao corrigida nao deve
herdar a contagem errada. Ver `RC-T-093` Achado 2.

O revisor tambem mediu o ruido de `CV` diretamente, o que a entrega nao fez: quarta diferenca
finita sobre os `1201` pontos de cada variante de `tabelas/curva_cv.txt` da
`sigma = 1.57e-16` a `1.77e-16`, contra `eps*CV = 1.50e-16` assumido. A premissa
`delta ~ eps*CV` esta certa a 5–18%.

## Custo estimado

Uma frase de `bundle/instrucoes.md` do montador. A receita substituta ja existe escrita em
`T-093:resultado` §9 e usa uma varredura densa que a montagem ja pede por outro motivo
(`curva_cv.txt`). Custo de medicao: zero adicional.

## Critério de morte

Morre se, num refinador cuja tolerancia final fique **acima** do piso aritmetico do `double`
(por exemplo secao aurea parada em bracket `1e-10`, ~32 iteracoes), a largura final do bracket
reproduzir a concordancia entre pares bit-identicos dentro de um fator 10 — porque entao a
instrucao esta certa no regime em que foi escrita e o defeito e so a falta da condicao de
parada, ja registrada em `OP-340`.

## Busca de duplicata

`grep -lie "secao aurea|golden|bracket|60 iteracoes|epsilon do double|barra de erro"` sobre
`research/oportunidades/*.md`: um acerto, `OP-288`, que mede `compute_ap` devolvendo `0` em
caminhos de falha — outro objeto. `OP-330` (tolerancia de criterio de morte abaixo do quantum
de leitura) e `OP-331` (quarta casa de `theta_EC` e arredondamento de ponto de rede) medem
quantizacao **grossa**; esta mede o extremo oposto, precisao publicada fina demais. Nenhuma
duplica.

## Decisão

Consertado em 2026-08-31. Não reescrevi `T-093` (já `concluída`, bundle congelado); segui a
mesma saída de `OP-337`: fixar a instrução para as próximas montagens.

Adicionei à seção 0.3 de `research/governanca/papeis/agente-cientifico.md` ("O que entra no
bundle") a regra: quando `instrucoes.md` manda ler a largura final de um bracket como barra de
erro do minimizador, quem monta confere antes que a busca parou acima do piso aritmético do
tipo usado (`double`, `eps ≈ 2.22e-16`) — abaixo disso o bracket mede ruído de arredondamento
comparando consigo mesmo, não a função. Nomeei as duas fontes de incerteza real que `T-093`
mediu (concordância entre pares bit-idênticos; curvatura da bacia) e o próprio caso como
exemplo (`1.110e-16` contra `~2e-9`, sete ordens). Histórico registrado em
`research/governanca/papeis/agente-cientifico.log.md`.
