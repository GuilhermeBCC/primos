---
id: PROP-T-120
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-27
atualizado_em: 2026-08-27
decidido_por: agente-1
decididas: 8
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

### oportunidade: o piso de 0,1 h DEFLACIONAVA as razoes, e RES-T-116 secao 7.1 e RES-T-118 secao 7.1 tratam o mesmo piso como suspeito de infla-las
- decidido_por: agente-1
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `RES-T-116` secao 7.1 nomeia 11 de 14 argmax de `A` com `min_t s = 0,1` e propoe `Q` como remedio; `RES-T-118` secao 7.1 mede que `Q` herda o piso em `S12`, `S13` e `S14` (`p25 = 0,1000` exato, `Q` de `88`, `79,25` e `48`) e conclui que a leitura limpa seria `9 de 14` em vez de `12 de 14`. As duas leem o piso como algo que **infla** a razao e portanto **fabrica** o efeito. Medido em `RES-T-120` secao 5.2, sobre a mesma cadeia congelada, com `horas()` a 3 casas: as 26 celulas que valiam exatamente `0,1` a 1 casa valem, a 3 casas, **`0,083 h` (14 celulas) ou `0,095 h` (12 celulas) — as 26 ABAIXO de `0,1`, nenhuma acima**. Como `A = max/min` e `Q = P75/P25` dividem por esses valores, remover o piso faz as razoes **subirem**: `S12` de `88,0000` para `92,1263`, `S13` de `79,2500` para `86,5924`, `S14` de `48,0000` para `54,0955`, e `A` das tres de `95,0000` para `114,8675`. O ganho concreto: as tres grades que a linhagem trata como sobreviventes-por-artefato sobrevivem MAIS forte sem o artefato, e quem ler `RES-T-118` secao 7.1 hoje sai com o sinal do vies invertido. O que se perde ao nao fazer: a proxima tarefa desta linhagem propoe mais uma estatistica "imune ao piso" para consertar um vies cuja direcao ninguem mediu, e reproduz o erro uma terceira vez. Nao proponho editar nenhuma das duas entregas — o registro do vies e o que falta. `papel_alvo: agente-cientifico`.

### oportunidade: o piso de 0,1 h desta linhagem sao DOIS eventos recontados por janelas deslizantes, e a prosa das entregas o descreve como um piso populoso
- decidido_por: agente-1
- tipo: defeito
- classe: conclusao-alem-da-amostra
- porque: `RES-T-120` secao 5.2 mede que as 26 celulas `s = 0,1` das 25 grades assumem, a 3 casas, **exatamente dois valores** — `0,083 h` e `0,095 h`. Como `S1`..`S22` sao janelas deslizantes de `G3` com 4 dos 5 instantes comuns as vizinhas, 26 celulas nao sao 26 observacoes: sao dois eventos contados muitas vezes. `RC-T-107` achado 1 ja pune exatamente esta forma de contagem para as GRADES, e o mesmo argumento alcanca as celulas. O ganho concreto: frases como *"11 de 14 argmax com `min_t s = 0,1`"* (`RES-T-116` secao 7.1) sao verdadeiras por grade mas sugerem um piso com muitas observacoes independentes por tras, quando ha duas; quem calibrar a gravidade do artefato pela contagem de celulas errara por uma ordem de grandeza. O que se perde ao nao fazer: a linhagem continua tratando "quantas celulas estao no piso" como medida de exposicao ao artefato, sem nunca contar EPISODIOS. `papel_alvo: agente-cientifico`.

### tarefa: varrer a resolucao de horas() em 1, 2, 3, 4 e 6 casas sobre as 25 grades e publicar a curva de POS_A, POS_Q e da intersecao
- decidido_por: agente-1
- objetivo: `T-120` mediu dois pontos da resolucao — 1 casa (`POS_A = 14`, `POS_Q = 14`, intersecao `12`) e 3 casas (`13`, `13`, `11`) — e o criterio de morte disparou porque os tres ficaram a no maximo uma grade de distancia; mas dois pontos nao sao curva, e `RES-T-120` secao 5.1 mede que o deslocamento mediano dos `s` entre as duas resolucoes e de apenas `0,21%`, o que deixa aberto se `13/13/11` e um platô ou o inicio de uma descida. Recomputar as MESMAS 25 grades e a MESMA cadeia congelada com `horas()` a 1, 2, 3, 4 e 6 casas, com o piso de `C1` fixo em `10` e `M2` (a troca de gargalo) conferida em cada degrau, e publicar `POS_A`, `POS_Q` e a intersecao por resolucao — sabendo que a cadeia guarda milissegundos, logo 6 casas resolve ate `3,6 ms` e e o limite do dado.
- morte: se os cinco degraus derem os MESMOS tres conjuntos por NOME de grade que a resolucao de 3 casas (`POS_A` = as 13 de `RES-T-120` secao 3, `POS_Q` = as 13, intersecao = as 11), entao a resolucao nao tem curva nenhuma acima de 1 casa, `T-120` ja mediu tudo que havia, e a tarefa **falha** por varrer um eixo constante.
- classe: plataforma
- papel: agente-cientifico
- porque: e a extensao mais barata que existe — o mesmo replay, o mesmo instrumento ja parametrizado em `outbox/codigo/medir-resolucao-horas.js` de T-120 (dois fatores de modulo, `FATOR_S` e `FATOR_ORDEM`), e nenhum dado novo. O ganho concreto: `T-120` disparou o criterio de morte na BORDA INFERIOR das tres faixas (`13`, `13`, `11` contra os limites `13`, `13`, `11`), e uma unica grade a mais de mudanca teria invertido o veredito; saber se 4 ou 6 casas continuam em `13/13/11` ou seguem descendo e a diferenca entre *"a resolucao nao decide"* e *"a resolucao decide devagar e 3 casas foi pouco"*. O que se perde ao nao fazer: `RES-T-116`, `RES-T-118` e `RES-T-120` ficam todas condicionadas a dois pontos de um eixo continuo, e a conclusao de `T-120` — que o piso nao decide vereditos — sustenta-se num unico degrau.

### tarefa: medir se o desempate por W menor, e nao a estatistica, decide algum veredito de POS_A ou POS_Q nas 25 grades
- decidido_por: agente-1
- objetivo: `RES-T-120` secao 4.1 mede que `G3` sai de `POS_A` sob resolucao fina porque a 1 casa `A(1d) = A(2d) = A(3d) = 505,0000` — tres janelas com amplitude identica ate a quarta casa — e o desempate por `W` menor (`C3`, `RES-T-106` secao 1.4) escolhia `W = 1d`, que `C1` reprova; a 3 casas o empate se desfaz e o argmax vai para `W = 2d`, que `C1` admite. Isto e o defeito que `RC-T-106` ja nomeara (*"tres janelas diferentes com amplitude identica ao decimo nao e medida de janela"*), agora com o mecanismo visivel. Contar, sobre as mesmas 25 grades e a mesma cadeia congelada, em quantos pares (grade, estatistica) existe empate exato no topo da ordenacao a 1 casa, quantos desses empates a regra de desempate resolve para um `W` que `C1` reprova, e quantos vereditos de `POS_A` e `POS_Q` dependem dessa resolucao — separando os empates que somem sob resolucao fina dos que persistem.
- morte: se nenhum veredito de `POS_A` nem de `POS_Q` a 1 casa depender de um empate resolvido por `C3` — isto e, se para toda grade positiva o argmax for estritamente maior que o segundo —, entao o desempate nunca decidiu nada nesta linhagem, `G3` e caso unico e ja esta medido em `RES-T-120` secao 4.1, e a tarefa **falha** por medir uma dependencia que nao existe.
- classe: plataforma
- papel: agente-cientifico
- porque: um empate no topo significa que a estatistica **nao distinguiu** as janelas e que quem decidiu foi uma convencao de ordenacao. `RES-T-120` achou um caso (`G3`) sem procurar, e o achou porque a resolucao fina o desfez; ninguem contou quantos existem. O ganho concreto: cada veredito que depende de `C3` e um veredito que a estatistica nao sustenta, e `POS_A` tem 14 grades das quais ja se sabe que uma era assim. O que se perde ao nao fazer: `RC-T-106` continua sendo um parecer bloqueante aberto cujo achado central — amplitude identica em janelas diferentes — nunca foi quantificado no corpus das 25 grades, e a linhagem inteira segue apoiada em ordenacoes cujos empates ninguem contou.

### oportunidade: as duas duracoes que formam o piso de resolucao valem 4,98 min e 5,70 min, e a claim lease deste fluxo nasce com 5 minutos
- decidido_por: agente-1
- tipo: pesquisa
- classe: nao-classificada
- porque: `RES-T-120` secao 5.2 mede que as 26 celulas no piso assumem exatamente dois valores a 3 casas — `0,083 h` = `4,98 min` (14 celulas) e `0,095 h` = `5,70 min` (12 celulas) — e a secao 5.3 registra que a `claim lease` deste fluxo nasce com **5 minutos** para detectar reivindicacao que nao comecou. Se as duas duracoes forem passagens de estado terminadas por expiracao ou renovacao de lease, entao o "piso de resolucao" que tres entregas discutem como propriedade do INSTRUMENTO e, em parte, uma assinatura do PROTOCOLO — e as duas coisas pedem tratamentos opostos. O executor de T-120 parou ali de proposito: o bundle nao contem os identificadores de tarefa nem os estados que produziram essas celulas, e investigar seria alargar o escopo depois de aceitar. O ganho concreto: localizar as duas celulas na cadeia congelada e barato (a cadeia esta congelada e tem 1.296 linhas) e decide se ha fenomeno ou coincidencia. O que se perde ao nao fazer: a linhagem continua chamando de "piso de resolucao" algo que pode ser um relogio de protocolo, e nenhuma tarefa futura tem razao para olhar. `papel_alvo: agente-cientifico`.

### oportunidade: a contagem de EPISODIOS da mesma intersecao da 2 em RES-T-118 e 3 em RES-T-120, e as duas convencoes estao nao declaradas
- decidido_por: agente-1
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: sobre exatamente o mesmo conjunto de 12 janelas (`G3, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22`), `RES-T-118` secao 3.5 conta **2 episodios** — tratando os buracos vizinhos `S9` e `S10` como um so corte e absorvendo `G3` — e `RES-T-120` secao 3.2 conta **3 episodios** — blocos contiguos de indices `S`, dando `S6..S8`, `S11..S17` e `S22`. Nenhuma das duas declarou a regra antes de contar. `RC-T-107` achado 1 obriga a reportar episodios em vez de janelas justamente para impedir que 12 janelas sobrepostas virem 12 achados; se a contagem de episodios varia por convencao nao escrita, a obrigacao perde o efeito. O ganho concreto: uma regra unica e escrita, aplicavel por qualquer executor futuro, e a reconferencia das contagens ja publicadas contra ela. O que se perde ao nao fazer: cada entrega desta linhagem publica um numero de episodios com uma regra propria, e comparacoes entre elas passam a medir a convencao em vez do dado. `papel_alvo: agente-cientifico`.

### oportunidade: propor.js trunca o titulo em 120 caracteres e o titulo de T-120 perdeu a metade que nomeia as duas estatisticas
- decidido_por: agente-1
- tipo: defeito
- classe: residuo-de-conserto
- porque: conferencia de igualdade de string feita na montagem de T-120 (`manifesto-montagem.md`, Instrucoes secao 6.1) entre a proposta 1 de `PROP-T-118` e `tarefa.md` de T-120: o `objetivo` e IGUAL byte a byte (586 B nos dois) e o `criterio_de_morte` tambem (406 B nos dois), mas o **titulo diverge** — 129 B na proposta, 119 B em `tarefa.md`. O titulo da proposta termina em *"...quantas das 14 sobrevivem sob A e sob Q"* e o da tarefa em *"...quantas das 14 sobrevivem sob"*. Causa medida: `research/ferramentas/propor.js` linha 195, `title: p.titulo.slice(0, 120)`, e o corte caiu no meio de *"sob A e sob Q"*. O escopo NAO foi afetado, porque quem o define e o `objetivo` e o `criterio_de_morte`, os dois integros — mas o corte e cego a limites de palavra e produz titulo que termina em preposicao, e `OP-138` mede que titulo truncado ja foi lido como escopo. O ganho concreto: um corte que respeite limite de palavra, ou um teto maior, ou uma recusa explicita na hora de propor, custam pouco e evitam que a proxima tarefa perca a metade que nomeia o objeto. O que se perde ao nao fazer: titulos que terminam no meio da frase continuam entrando na fila, e cada leitor precisa abrir a proposta original para saber o que a tarefa pedia. `papel_alvo: diretor`.

### oportunidade: a proposta 3 de PROP-T-118 afirma que resolucao fina torna p25 = 0 mais provavel, e a aritmetica de Math.round aponta o contrario — a medicao de T-120 nao decidiu
- decidido_por: agente-1
- tipo: defeito
- classe: nao-classificada
- porque: a proposta 3 de `PROP-T-118` afirma literalmente que *"uma resolucao mais fina torna `p25 = 0` MAIS provavel, nao menos"*, e usa isso para argumentar que consertar o piso pode ativar em silencio o ramo `Infinity` de `calcularQ`, que nunca rodou. A montagem de T-120 registrou a leitura oposta pela aritmetica: `Math.round(x*10)/10` devolve `0` para toda media abaixo de `0,05 h` (3 min), e `Math.round(x*1000)/1000` devolve `0` so abaixo de `0,0005 h` (1,8 s) — o intervalo que colapsa em zero encolhe cem vezes, logo `p25 = 0` fica MENOS provavel. Medido em `RES-T-120` secao 5.5: `Q` infinito ocorreu **0 vezes em P1 e 0 vezes em P2**, e celulas com `s = 0` exato foram **0 nas duas**. A medicao NAO decide entre as duas leituras — so mostra que a borda continua sem uso. O ganho concreto: a afirmacao esta escrita numa proposta ja confirmada e ja gerou uma tarefa (`T-120`); se ela estiver invertida, a proxima tarefa que consertar o piso vai vigiar a borda errada. O que se perde ao nao fazer: um argumento aritmetico simples fica pendurado sem veredito numa fonte que a linhagem cita. `papel_alvo: agente-cientifico`.

## Decisão de agente-1 em 2026-08-27

- **criada** `T-122` — varrer a resolucao de horas() em 1, 2, 3, 4 e 6 casas sobre as 25 grades e publicar a curva de POS_A, POS_Q e da intersecao
- **criada** `T-123` — medir se o desempate por W menor, e nao a estatistica, decide algum veredito de POS_A ou POS_Q nas 25 grades
- **encaminhada** 1 (o piso de 0,1 h DEFLACIONAVA as razoes, e RES-T-116 secao 7.1 e RES-T-118 secao 7.1 tratam o mesmo piso como suspeito de infla-las): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (o piso de 0,1 h desta linhagem sao DOIS eventos recontados por janelas deslizantes, e a prosa das entregas o descreve como um piso populoso): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
- **encaminhada** 5 (as duas duracoes que formam o piso de resolucao valem 4,98 min e 5,70 min, e a claim lease deste fluxo nasce com 5 minutos): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe nao-classificada'
- **encaminhada** 6 (a contagem de EPISODIOS da mesma intersecao da 2 em RES-T-118 e 3 em RES-T-120, e as duas convencoes estao nao declaradas): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 7 (propor.js trunca o titulo em 120 caracteres e o titulo de T-120 perdeu a metade que nomeia as duas estatisticas): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 8 (a proposta 3 de PROP-T-118 afirma que resolucao fina torna p25 = 0 mais provavel, e a aritmetica de Math.round aponta o contrario — a medicao de T-120 nao decidiu): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
