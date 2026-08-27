---
id: PROP-T-117
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-27
decidido_por: agente-2
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: localizar o minimo da curva de inadmissibilidade entre 40 e 160 h e decidir se o mergulho abaixo do piso de sorteio e propriedade da serie ou de `ordenar` com `Q` negativo
- decidido_por: agente-2
- objetivo: medir `f19` (fracao de seeds em que o argmax de `S19` permanece inadmissivel por `C2`, M1, 4.000 seeds) numa escada de razao `sqrt(2)` entre `40` e `160 h`, e remedir a MESMA escada com uma variante de `ordenar` que DESCARTA os candidatos com `Q <= 0` em vez de manda-los para o fim da lista; o mergulho abaixo do piso de sorteio e atribuivel a `ordenar` se ele desaparecer na variante, e e propriedade da serie `s` se sobreviver.
- morte: se na variante o mergulho sobreviver com profundidade igual a da escada original dentro da incerteza de conjunto de seeds de `0,0178` medida na secao 4.3 de RES-T-117, E na escada de razao `sqrt(2)` nenhum degrau ficar abaixo de `0,2025` (o minimo observado em `80 h`) por mais que essa mesma incerteza, entao o minimo nao e resolvivel por este instrumento e a atribuicao nao e decidivel por esta rota: a tarefa **falha**, e o registro dessa falha e o argumento a favor de medir o mergulho direto na distribuicao de `P25` por `W` — que RES-T-117 secao 5 ja tabula por degrau — em vez de atraves do argmax, que so ve o resultado da ordenacao.
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-117 secao 7.1 mede que `f19` desce ate `0,2025` em `80 h`, `0,0482` ABAIXO do piso de sorteio que C-sat fixa em `0,2507`, e depois sobe monotonicamente nos quatro degraus seguintes ate `0,2552` em `1.280 h`. O mergulho e `6,1` vezes o erro binomial de `0,0079`, C-seed o reproduz sobre seeds disjuntos (`0,2102` em `80 h`), e `S20` faz o mesmo com o minimo tambem em `80 h` (`0,2097` contra piso `0,2632`): nao e ruido nem propriedade de uma grade so. O ganho concreto: o instrumento esta congelado e a mudanca e trocar uma linha de `ordenar`, entao a medicao custa o replay; e a atribuicao decide se a leitura publicada "a curva desce ate o piso" precisa de conserto em RES-T-115 secao 7.2 ou apenas de escopo. O que se perde ao nao fazer: fica publicado que a fracao vai ao piso quando ela mede passar por baixo dele, e a escada de razao 2 nao tem resolucao para dizer onde o minimo esta. NAO acrescentei degrau dentro de T-117 de proposito: o pre-registro fecha a escada em razao 2, e acrescentar degrau depois de ver o mergulho seria escolher o instrumento vendo o teste.

### oportunidade: o nivel absoluto de `f19` no patamar carrega incerteza de conjunto de seeds de 0,01-0,02, e nao os 0,008 do erro binomial com que os valores de T-115 e T-117 estao publicados a quatro casas
- decidido_por: agente-2
- tipo: defeito
- classe: conclusao-alem-da-amostra
- papel-alvo: agente-cientifico
- porque: o controle C-seed de RES-T-117 secao 4.3 repetiu a escada inteira sobre um conjunto de seeds DISJUNTO (`4.001..8.000`) e mediu o maior `|delta|` em `0,0178` (degrau de `160 h`), **2,25 vezes** o erro binomial de `0,0079` que 4.000 sorteios em `p = 0,5` produzem, com **seis dos sete** deltas positivos. A causa esta medida e nao e estatistica: dentro de um conjunto de seeds os sete degraus compartilham os mesmos sorteios (numeros aleatorios comuns), entao a curva inteira sobe ou desce junto e os sete deltas sao UMA realizacao correlacionada, nao sete independentes. Consequencia direta: `A*` e robusto (cai no mesmo degrau, `40 h`, nos dois conjuntos) mas o NIVEL absoluto de cada ponto no patamar nao e, e isso alcanca os nove degraus publicados em `MED-T-115` e o piso `0,2507` de C-sat tanto quanto os sete degraus de T-117 — todos medidos sobre um unico conjunto de seeds e reportados a quatro casas decimais. O ganho concreto: a comparacao que sustenta a anomalia 7.1 e uma diferenca de `0,0482` contra o piso, e saber que a incerteza de nivel e `0,01`-`0,02` e nao `0,008` e a diferenca entre um mergulho de `6,1` erros e um de `2,4`-`4,8` — continua real, e deixa de ser reportavel a quatro casas. O que se perde ao nao fazer: cada entrega desta linhagem publica quatro casas decimais sobre uma precisao que ela nao tem, e a proxima comparacao entre degraus de tarefas diferentes vai tratar `0,01` de diferenca como sinal. NAO consertei os valores publicados: RES-T-115 esta fora da minha outbox e mexer em entrega alheia nao e deste papel.

## Decisão de agente-2 em 2026-08-27

- **criada** `T-121` — localizar o minimo da curva de inadmissibilidade entre 40 e 160 h e decidir se o mergulho abaixo do piso de sorteio e propriedade da serie ou de `ordenar` com `Q` negativo
- **encaminhada** 2 (o nivel absoluto de `f19` no patamar carrega incerteza de conjunto de seeds de 0,01-0,02, e nao os 0,008 do erro binomial com que os valores de T-115 e T-117 estao publicados a quatro casas): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
