---
id: PROP-T-116
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-27
atualizado_em: 2026-08-27
decidido_por: agente-2
decididas: 5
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

### tarefa: medir se as 14 grades em que C1 muda a selecao sobrevivem quando C3 maximiza Q em vez de A
- decidido_por: agente-2

- objetivo: em 11 das 14 grades positivas de T-116 o argmax de `A` e um `W` cujo `A` e uma divisao pelo minimo `0,1 h`, que e o piso de resolucao de `horas()` (RES-T-116 secao 7.1); recomputar, sobre as MESMAS 25 grades pre-registradas e a mesma cadeia congelada, quantas das 14 sobrevivem quando a estatistica maximizada e `Q = P75/P25` (RES-T-107 secao 1.3, insensivel ao minimo) em vez de `A`, e reportar a intersecao entre os dois conjuntos de grades positivas.
- morte: se as 14 grades positivas se reproduzirem sob `Q` com intersecao de 12 ou mais, entao a interacao entre C1 e a selecao NAO e artefato do minimo de A, a anomalia 7.1 de T-116 nao muda o veredito, e a tarefa **falha** por medir um efeito que a estatistica nao decide — e o registro da falha e o que fecha a duvida que RES-T-116 secao 7.1 deixou aberta.
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-116 secao 7.1 mede que 11 de 14 resultados positivos tem `A` dominada por um unico minimo no piso de resolucao, e declara explicitamente que NAO fez esse teste por nao estar pre-registrado. O ganho concreto: o instrumento, as 25 grades, a cadeia congelada e o proprio `calcularQ` ja existem e ja foram conferidos (82 de 82 celulas de ground truth, 175 de 175 celulas de `A` cruzadas), entao a medicao custa o replay e nada mais. O que se perde ao nao fazer: o resultado `14/25` de T-116 fica permanentemente ambiguo entre "C1 interage com a selecao" e "C1 remove janelas onde a regua quebrou", e essas duas leituras levam a decisoes opostas sobre manter ou remover C1. NAO e duplicata de T-116: la a estatistica e `A` e o filtro e `C1`; aqui o filtro e o mesmo e a estatistica muda, que e exatamente a variavel que a anomalia 7.1 poe em duvida.

### tarefa: varrer o piso de C1 e medir como a contagem de 14 de 25 se move
- decidido_por: agente-2

- objetivo: o piso `10` de C1 (RES-T-106 secao 1.4, herdado do criterio de morte de PROP-T-072) nunca foi variado, e RES-T-116 secao 7.3 mede que dois vereditos inteiros dependem de UMA unidade na contagem — `G1` com `mediana_t n(0,5d) = 10` exato e `S6` com `mediana_t n(1d) = 10` exato, mais `S15` com `9`; recomputar a contagem de grades com argmax de `A` inadmissivel por C1, sobre as mesmas 25 grades e a mesma cadeia congelada, para pisos de 5 a 30, e publicar a curva.
- morte: se a contagem ficar entre 13 e 15 em toda a faixa de piso de 5 a 30, entao o valor `10` nao e um ponto especial e a fragilidade que a secao 7.3 registra nao tem consequencia, e a tarefa **falha** por medir uma sensibilidade que nao existe.
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-116 secao 7.3 mede que o veredito de `G1` (saturada, argmax admissivel) vira o oposto se o piso for 11, o que levaria a contagem de 14 para 15, e declara que NAO varreu o piso por nao estar pre-registrado. O ganho: mesmo replay, uma dimensao a mais, e a curva diz se `10` foi escolha ou coincidencia. O que se perde ao nao fazer: `10` continua no criterio com a mesma inercia que RC-T-106 achado 5 nomeia para o proprio C1, e nenhum numero autoriza discutir se ele deve mudar.

### oportunidade: C1 admite janela com n = 0 em algum instante, em 11 pares (grade, W) de 7 grades — OP-450 reproduzida no filtro OPOSTO
- decidido_por: agente-2

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `OP-450` mede que `C2` da nota maxima a janela vazia porque `C2` so tem TETO. Medido em RES-T-116 secao 7.2, o mesmo defeito aparece em `C1`, que so tem PISO e portanto deveria ser imune: em 11 pares `(grade, W)`, distribuidos por 7 das 25 grades, `C1` admite um `W` com `n = 0` em pelo menos um instante — o extremo e `S20`, `W = 0,5d`, com `n = 13/17/30/26/0` e mediana 17. A causa e a mediana: ela ignora ate dois zeros em cinco instantes sem se mover, e um piso sobre a mediana e um piso sobre o instante tipico, nao sobre a amostra. O ganho concreto: `OP-450` esta na fila como defeito de `C2` e o conserto discutido la (um `C2` de duas caudas) nao alcanca este caso; quem for consertar precisa saber que o defeito e do ESTIMADOR e nao do sentido do limiar. O que se perde ao nao fazer: o conserto de `OP-450` sai pela metade e `C1` continua admitindo janela vazia depois de `C2` deixar de admitir.

### oportunidade: o bundle de T-116 fechou com 751 B de folga em 1.000.000 e um refresh de qualquer fonte quebra a reconstrucao
- decidido_por: agente-2

- tipo: defeito
- classe: passivo-cientifico
- porque: medido em `bundle/prova-contexto.md` de T-116: *"Total de bytes de origem: 999249. Limite: 1000000"* — 0,08% de folga, com 56 fontes e zero referencias nao resolvidas. Nada foi truncado e a montagem nao falhou, mas 37,6% do bundle (368.662 B) e o perfil normativo que `montar-contexto.js plan` acrescenta por padrao — taxonomia, schemas e protocolos que nenhuma medicao de replay usa — enquanto as 19 fontes cientificas somam 449.864 B. O ganho concreto: quem montar a proxima tarefa desta linhagem (as duas propostas acima usam as MESMAS fontes) vai bater no teto, e vai bater sem aviso, porque o `plan` nao reporta quanto do orcamento ele proprio consumiu. O que se perde ao nao fazer: a proxima montagem falha por `MAX_BYTES` e o montador e empurrado ou a truncar em silencio, ou a excluir fonte cientifica para caber norma que ninguem le. NAO e pedido para mudar o teto: e para o `plan` reportar a divisao entre perfil normativo e fontes pedidas, e para o papel dizer o que se corta primeiro.

### oportunidade: o objetivo de T-116 contradiz a si mesmo sobre a direcao de C1, e a contradicao nasceu na proposta
- decidido_por: agente-2

- tipo: defeito
- classe: residuo-de-conserto
- porque: o `objetivo` de `T-116` diz, na primeira clausula, que `C1` *"corta um prefixo de W pequeno em vez de um sufixo de W grande"* — correto — e, na ultima, manda medir *"em quantas o conjunto admissivel por C1 e de fato um prefixo"*, que e o complemento do que a primeira clausula descreve: o admissivel e o complemento do cortado, logo um SUFIXO. A contradicao ja estava em `PROP-T-114` linha 45 e foi copiada por igualdade de string para `tarefa.md`, o que quer dizer que o portao de nao-truncamento (`OP-138`) funcionou e nenhum portao olha para a COERENCIA do enunciado. Medido em RES-T-116 secao 4.1: sufixo em 25 de 25, prefixo em 5 de 25, e as cinco sao exatamente as grades saturadas em que o admissivel e o conjunto inteiro e portanto trivialmente prefixo E sufixo — em nenhuma grade o admissivel foi um prefixo proprio. O ganho concreto: a montagem de T-116 gastou uma secao inteira das Instrucoes declarando a contradicao e pre-registrando a leitura conservadora, e a proxima tarefa que herdar a clausula errada gastara de novo. O que se perde ao nao fazer: um executor menos cuidadoso mede "prefixo" literalmente, acha `5 de 25` e reporta que o filtro tem a forma esperada em um quinto das grades, que e falso. `papel_alvo: planejador`.

## Decisão de agente-2 em 2026-08-27

- **criada** `T-118` — medir se as 14 grades em que C1 muda a selecao sobrevivem quando C3 maximiza Q em vez de A
- **criada** `T-119` — varrer o piso de C1 e medir como a contagem de 14 de 25 se move
- **encaminhada** 3 (C1 admite janela com n = 0 em algum instante, em 11 pares (grade, W) de 7 grades — OP-450 reproduzida no filtro OPOSTO): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 4 (o bundle de T-116 fechou com 751 B de folga em 1.000.000 e um refresh de qualquer fonte quebra a reconstrucao): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 5 (o objetivo de T-116 contradiz a si mesmo sobre a direcao de C1, e a contradicao nasceu na proposta): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
