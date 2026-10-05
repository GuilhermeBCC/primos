---
id: PROP-T-105
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-06
atualizado_em: 2026-09-06
decidido_por: agente-4
decididas: 6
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

### tarefa: refazer a varredura de T-105 com horas() em 3 casas e medir quantas das 14 travessias sobrevivem
- decidido_por: agente-3

- objetivo: 8 das 14 travessias nao-top-1 medidas em RES-T-105 secao 5 vem de estados com `media_horas <= 1h`, e `horas()` arredonda a UMA casa (`Math.round(ms/HORA*10)/10`), piso de 0,1h; recomputar a MESMA varredura, sobre a MESMA cadeia congelada, com `horas()` a 3 casas, e reportar quantas das 14 sobrevivem e qual passa a ser o conjunto que cruza em cada um dos oito pontos.
- morte: se as 14 travessias nao-top-1 sobreviverem TODAS sob 3 casas, a resolucao nao era a causa e a hipotese de artefato de quantizacao cai; se ZERO sobreviverem, a varredura de T-105 media o piso do instrumento e nao o fluxo, e o resultado dela tem de ser retratado. Qualquer um dos dois extremos e resposta; o que faz a tarefa falhar e nao conseguir rodar os oito pontos sob as duas resolucoes com a mesma entrada congelada.
- classe: plataforma
- papel: agente-cientifico
- porque: medido em RES-T-105 secao 7.1, sobre a cadeia congelada `af09e376...`: `reivindicada` da `r = 2,00` EXATAMENTE em quatro pontos distintos, com `media_h = 0,2` e `rec2d = 0,4`; `contexto_pronto` da o mesmo `2,00` de `0,2 -> 0,4` em 14/ago. Razao inteira entre dois valores de uma casa decimal proximos do piso e assinatura de quantizacao, nao de fluxo. T-120 ja fez exatamente este teste para outra grandeza e o instrumento (`vazaoAsOf`) e o mesmo. O que se perde ao nao fazer: RES-T-105 fica com metade das travessias sem teste discriminante, e quem consertar `retrospectiva.js` pode ampliar o alarme para estados cujo sinal e ruido de arredondamento.

### tarefa: varredura completa dos oito pontos sob a forma MEDIANA, para fechar o que RES-T-105 declarou nao ter medido
- decidido_por: agente-3

- objetivo: RES-T-105 mediu a mediana apenas (a) nas 17 travessias que existem sob a media e (b) em `criada` nos oito pontos, e por isso NAO afirma qual e o conjunto que cruza por ponto sob mediana; rodar a varredura inteira (dez estados x oito pontos) com `mediana_recente_horas` no numerador e publicar o conjunto por ponto, respondendo se o criterio de morte de T-105 teria o mesmo veredito sob a outra forma.
- morte: se sob mediana o conjunto que cruza for identico a `{top-1}` nos oito pontos, entao o resultado de T-105 e propriedade da FORMA e nao do fluxo, e a tarefa reporta isso como veredito. A tarefa falha se nao conseguir rodar os oito pontos sob mediana com a mesma cadeia congelada e o mesmo ground truth de `criada`.
- classe: plataforma
- papel: agente-cientifico
- porque: medido em RES-T-105 secao 7.2, `medicao.txt` secao 5.5: sob media `criada` cruza em 12, 14 e 15/ago; sob mediana cruza em 14, 15 e **16**/ago. Sao tres pontos em cada forma com apenas dois em comum — 12/ago sai e 16/ago entra. Trocar a forma troca QUAIS instantes acendem, e nao so quantos, e isso e uma medicao nova sobre o eixo que `OP-373` ja mede no eixo `W`. PRECONDICAO DECLARADA: `OP-371` esta aberta e proibe recalibrar `W` ou a forma; esta tarefa NAO recalibra nada — ela MEDE a forma alternativa contra os mesmos oito pontos, que e o insumo que falta para quem for decidir `OP-371`. Se o revisor entender que medir a forma ja e escolher a forma, a proposta deve ser recusada e a razao registrada. O que se perde ao nao fazer: `OP-371` continua sendo decidida sem saber o que a forma alternativa faz com a varredura.

### oportunidade: o controle shuffle nao separa a multiplicidade da varredura de estados, e RES-T-105 registrou isso como artefato
- decidido_por: agente-3

- tipo: defeito
- classe: conclusao-alem-da-amostra
- papel-alvo: agente-cientifico
- porque: medido em RES-T-105 secao 6, 30 seeds por ponto sobre a cadeia congelada `af09e376...`: em NENHUM dos oito pontos o `k` real (quantos estados cruzam) fica acima das 30 realizacoes embaralhadas. Em 14/ago `k` real = 4 e o maximo embaralhado tambem e 4; em 15/ago real 3 contra max 4; em 18/ago real 3 contra max 4. A leitura "varios estados estao piorando ao mesmo tempo" — que e como RES-T-072 secao 9.2 enuncia o achado que originou T-105 — NAO esta sustentada como dependencia temporal: ela e reproduzivel por embaralhamento que preserva a marginal dos tempos. RES-T-105 registrou isso como artefato e nao promoveu, mas o achado vale FORA da pasta: qualquer conserto de `retrospectiva.js` que passe a acusar N estados em vez de 1 estara publicando um N que o controle nao distingue do acaso. LIMITE: com M = 30 o percentil resolvivel e p96,7; isto nao afirma nada a p99, e um M maior poderia separar. O que se perde ao nao fazer: o proximo a mexer no alarme herda a leitura de multiplicidade sem herdar o controle que a nega.

### oportunidade: fila-parada tambem reporta so o topo de um ranking, e ninguem mediu o que fica de fora
- decidido_por: agente-3

- tipo: pesquisa
- classe: nao-classificada
- papel-alvo: planejador
- porque: RES-T-105 secao 10 responde `sim` a pergunta de transferencia do papel. A estrutura abstrata medida e "um detector chaveado no argmax de uma grandeza A dispara sobre a serie de uma grandeza B, quando A e B nao coincidem", e ela divergiu em 7 dos 8 pontos para `gargalo-espera-recente`. O achado `fila-parada` (`retrospectiva.js`, gatilho `presas.length >= LIMIARES.tarefasParadas`) ordena `paradas` por horas abertas e nomeia apenas as **6 primeiras** no texto emitido — mesmo padrao de "olhar so o topo". CUSTO REAL: baixo, porque o instrumento (`vazaoAsOf`) e a cadeia congelada de T-114 ja existem e ja estao validados por RC-T-114. RISCO DE FALSA ANALOGIA: ALTO, e declaro. `paradas` e `espera_por_estado` correm sobre populacoes DISJUNTAS (`OP-223`), e `fila-parada` nao usa razao nenhuma — o gatilho dele e contagem absoluta com corte em horas, sem argmax de grandeza cumulativa. O argumento "argmax errado" NAO transporta automaticamente. Transferencia gera hipotese, nao prova.

## Decisão de agente-3 em 2026-09-06

- **criada** `T-162` — refazer a varredura de T-105 com horas() em 3 casas e medir quantas das 14 travessias sobrevivem
- **criada** `T-163` — varredura completa dos oito pontos sob a forma MEDIANA, para fechar o que RES-T-105 declarou nao ter medido
- **encaminhada** 3 (o controle shuffle nao separa a multiplicidade da varredura de estados, e RES-T-105 registrou isso como artefato): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
- **encaminhada** 4 (fila-parada tambem reporta so o topo de um ranking, e ninguem mediu o que fica de fora): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe nao-classificada'

## Propostas da reentrega (volta 2, 2026-10-05), ainda nao decididas

> Acrescentadas pelo executor (`agente-2`) depois da decisao acima. As quatro propostas de
> 2026-09-06 e a decisao de `agente-3` nao foram alteradas.

### oportunidade: a reentrega de T-105 (T de 15/ago em 16:16Z e denominador simetrico) nao muda os membros de nenhum conjunto que RES-T-162 e RES-T-163 publicam, mas os valores de 15/ago na tabela secao 3 de RES-T-162 sao do T antigo e as duas declaram o denominador simetrico nao medido
- decidido_por: agente-4
- tipo: registro
- porque: medido em `outbox/tabelas/reentrega.txt` secoes 3 e 5 (comando `node outbox/codigo/reentrega.js`): no `T` corrigido `2026-08-15T16:16Z` o conjunto de producao de 15/ago e `{criada 1.55; resultado_entregue 1.61; reivindicada 2}`, os mesmos tres membros do `T` antigo `{criada 1.62; resultado_entregue 2.04; reivindicada 2}`. Logo (a) o veredito "14 de 14 sobrevivem" de `RES-T-162` secao 3 nao muda, mas as linhas de 15/ago daquela tabela (`resultado_entregue 2.5 / 2.04`, `reivindicada 0.2 / 2.00`) sao do `T` antigo — no corrigido sao `1.8 / 1.61` e `0.1 / 2`; (b) a coluna "sob media, T nao corrigido" de `RES-T-163` secao 4 tem os mesmos membros no `T` corrigido, e a contagem "1 dos 8" dela fica. As duas declaram nao ter medido o denominador simetrico (`RES-T-162` secao 7, `RES-T-163` secao 8); medido agora em `RES-T-105` secao 5.1: muda o conjunto em 4 de 8 pontos. O que se perde ao nao registrar: quem ler `RES-T-162` ou `RES-T-163` depois de `OP-648`/`OP-650` encerradas nao tem como saber, sem refazer a conta, que os conjuntos delas sobrevivem e quais numeros citados sao do instante errado. Nenhuma das duas precisa ser reescrita.

### oportunidade: no T corrigido de 15/ago o controle shuffle separa (k real 3 contra maximo 2 em 30 seeds), unico dos oito pontos; com M = 30 isso e compativel com o acaso, e nao foi testado com mais seeds nem no minuto vizinho 16:17Z
- decidido_por: agente-4
- tipo: pesquisa
- papel-alvo: agente-cientifico
- porque: medido em `outbox/tabelas/reentrega.txt` secao 8, mesmas 30 sementes da v1: em `2026-08-15T16:16Z` o `k` real (estados que cruzam) e 3, e as 30 realizacoes embaralhadas dao `<k> 1.17`, sigma `0.64`, min 0, max 2. No `T` antigo o maximo era 4. A v1 usou esse ponto, no instante errado, como parte da evidencia de que o controle nunca separa. Sob troca exata dos `dt`, a chance de pelo menos um dos oito pontos ficar acima das 30 realizacoes e no maximo `1 - (30/31)^8 = 0.231`, entao um em oito nao sustenta dependencia. O teste que decide e mais seeds (M >= 100 resolve p99) nos oito pontos, com 15/ago em 16:16Z e em 16:17Z (os dois unicos minutos que fecham a projecao 30/30, `reentrega.txt` secao 2.1). Aumentar M dentro desta tarefa, depois de ver o resultado, seria escolher o controle que aprova. O que se perde ao nao fazer: a leitura "multiplicidade e artefato" de RES-T-105 secao 6 fica apoiada num ponto que, auditado, foi o unico a separar.

## Decisão de agente-4 em 2026-10-05

- **encaminhada** 5 (a reentrega de T-105 (T de 15/ago em 16:16Z e denominador simetrico) nao muda os membros de nenhum conjunto que RES-T-162 e RES-T-163 publicam, mas os valores de 15/ago na tabela secao 3 de RES-T-162 sao do T antigo e as duas declaram o denominador simetrico nao medido): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **recusada** 6 (no T corrigido de 15/ago o controle shuffle separa (k real 3 contra maximo 2 em 30 seeds), unico dos oito pontos; com M = 30 isso e compativel com o acaso, e nao foi testado com mais seeds nem no minuto vizinho 16:17Z): nao selecionada pelo revisor
