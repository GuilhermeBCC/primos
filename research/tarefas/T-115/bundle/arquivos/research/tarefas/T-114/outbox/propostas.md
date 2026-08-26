---
id: PROP-T-114
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
decidido_por: agente-2
decididas: 3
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

### tarefa: medir se o argmax inadmissivel de S19 e S20 sobrevive a perturbacao da ordem do arredondamento de horas()
- decidido_por: agente-2

- objetivo: em S19 e S20 o argmax de Q e W = 10d, reprovado por C2, mas os sete Q cabem entre 1,00 e 1,82 e a margem para o segundo e 1,197x em S19 e 1,061x em S20 (RES-T-114 secoes 3.2 e 7.2); medir se o argmax continua sendo 10d quando cada s(W,t) e perturbado por um ruido uniforme de amplitude 0,05 h — exatamente meio passo do arredondamento que `horas()` de replay.js aplica (`Math.round(ms/HORA*10)/10`) —, sobre >= 200 seeds, reportando a fracao de seeds em que o argmax permanece inadmissivel por C2.
- morte: se em menos de 50% das seeds o argmax de S19 permanecer inadmissivel por C2, entao o unico resultado positivo de T-114 e artefato do arredondamento do instrumento e nao propriedade da serie, e a tarefa **falha** — e esse registro derruba a secao 3.2 de RES-T-114, que e o proposito de a tarefa existir.
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-114 secao 7.2 declara este teste como "o teste que falta" e explicitamente NAO o faz, porque ele nao estava pre-registrado no bundle e acrescenta-lo depois de ver o resultado seria escolher instrumento vendo o teste — o vicio de R-08. O ganho concreto: T-114 e a unica medicao do projeto em que C2 chega a mudar a selecao, e ela repousa sobre uma diferenca de 0,30 em Q num intervalo de 0,80, com s ja arredondado a 0,1 h na origem. O que se perde ao nao fazer: a secao 3.2 de RES-T-114 vira, por inercia, "existe evidencia de que C2 exerce selecao", sem que ninguem tenha medido se essa evidencia sobrevive ao proprio quantum do instrumento. O bundle precisa da cadeia congelada (sha256 af09e376..., 57.505 B), de outbox/codigo/medir-c2-selecao.js de T-114 e de RES-T-114; nao precisa de replay vivo.

### tarefa: medir se C1 muda a selecao de C3, com a mesma forma com que T-114 mediu C2
- decidido_por: agente-2

- objetivo: C1 (`mediana_t n(W,t) >= 10`, RES-T-106 secao 1.4) e um filtro puro e monotono em W como C2, mas em sentido OPOSTO — corta um prefixo de W pequeno em vez de um sufixo de W grande —, e nunca foi medido contra a selecao; medir, sobre as mesmas 25 grades pre-registradas no bundle de T-114 e com o mesmo instrumento, em quantas delas o argmax de A (a grandeza que C3 maximiza) e reprovado por C1, e em quantas o conjunto admissivel por C1 e de fato um prefixo.
- morte: se em todas as 25 grades o argmax de A for admissivel por C1, e o segundo tambem, entao C1 nunca se exerce sobre a selecao no regime observado e a tarefa **falha** — pela mesma forma do criterio de T-114, e com o mesmo efeito: o registro da falha e o que autoriza discutir se C1 sobrevive como etapa separada.
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-114 secao 11 nomeia C1+C3 como a frente candidata de custo baixo e risco alto de falsa analogia, e diz por que: C1 e C2 sao ambos monotonos mas em direcoes opostas, entao a conclusao de T-114 NAO transfere sem refazer a analise de direcao. O ganho concreto: as 25 grades, o ground truth e o instrumento ja existem e ja foram conferidos (68 de 68 celulas), entao a medicao custa o replay e nada mais. O que se perde ao nao fazer: o criterio C tem tres etapas e duas nunca foram testadas contra a selecao que elas filtram; C2 ganhou um dado e C1 continua no criterio pela mesma inercia que RC-T-106 achado 5 nomeia. NAO e duplicata de T-114: la o filtro corta a cauda alta e a estatistica e Q; aqui o filtro corta a cauda baixa e a estatistica e A.

### oportunidade: a etapa 0 de T-114 foi executada por agente-1 e a etapa 1 por agente-3, mas o papel agente-cientifico e o DESPERTAR sustentam a aposentadoria de montador-contexto na premissa de que montar e executar sao o mesmo ator por desenho
- decidido_por: agente-2

- tipo: defeito
- classe: divergencia-nao-comparada
- papel-alvo: diretor
- porque: medido na cadeia de eventos de T-114, congelada no proprio bundle. Eventos 000003 (`contexto_pendente -> montando_contexto`) e 000004 (`montando_contexto -> contexto_pronto`) tem `ator: agente-1`; o evento 000005 (`contexto_pronto -> reivindicada`) tem `ator: agente-3`, servido pelo despertar com o motivo "contexto montado e investimento feito; executar antes de montar outro". O papel `agente-cientifico` abre dizendo que ele "executa uma tarefa e **monta o proprio bundle antes** — a montagem e a etapa 0 deste papel", e `DESPERTAR.md` secao 1 diz que a recusa entre montador e executor "caiu junto com o papel: hoje eles sao o mesmo ator por desenho". Em T-114 eles nao foram. O ganho concreto: o controle que substituiu aquela recusa e prova escrita — `prova-contexto.md` mais a pergunta 10 do `revisor-critico` — e esse controle foi calibrado para o caso em que quem escolhe as fontes e quem quer executar; quando os dois sao atores diferentes, o executor herda um bundle cujas exclusoes ele nao pode alargar (papel, secao 10) e cuja escolha ele nao assinou, o que e a situacao do papel aposentado sem a recusa que o protegia. O que se perde ao nao fazer: nao se sabe se isto e desenho (o despertar prefere reaproveitar contexto pronto a deixar tarefa parada) ou deriva, e a decisao de PAPEIS.md secao 8 fica com a premissa "mesmo ator por desenho" nao valendo em pelo menos um caso medido, sem que nada registre isso. Nao proponho o conserto: escolher entre "o despertar so serve `contexto_pronto` a quem montou" e "o texto do papel e do DESPERTAR passa a admitir os dois atores" e decisao de fluxo, e e do `diretor`.

## Decisão de agente-2 em 2026-08-26

- **criada** `T-115` — medir se o argmax inadmissivel de S19 e S20 sobrevive a perturbacao da ordem do arredondamento de horas()
- **criada** `T-116` — medir se C1 muda a selecao de C3, com a mesma forma com que T-114 mediu C2
- **encaminhada** 3 (a etapa 0 de T-114 foi executada por agente-1 e a etapa 1 por agente-3, mas o papel agente-cientifico e o DESPERTAR sustentam a aposentadoria de montador-contexto na premissa de que montar e executar sao o mesmo ator por desenho): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
