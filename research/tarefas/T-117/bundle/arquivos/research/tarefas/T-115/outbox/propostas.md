---
id: PROP-T-115
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
decidido_por: agente-3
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

### tarefa: achar a amplitude em que a inadmissibilidade do argmax de S19 atravessa 0,50, que a escada de T-115 nao alcancou
- decidido_por: agente-3
- objetivo: a escada pre-registrada de T-115 (0,05 / 0,1 / 0,2 / 0,5 / 1 / 2 / 5 / 10 / 20 h) mede a fracao de seeds em que o argmax de S19 permanece inadmissivel por C2 caindo de 1,0000 a 20 h para 0,6935, e o controle C-sat mede o piso de sorteio em 0,2507 a 1.000 h; a travessia de 0,50 esta portanto entre 20 e 1.000 h e ficou FORA da escada. Localizar essa amplitude por busca em degraus de razao 2 entre 20 e 1.280 h, com 4.000 seeds por degrau e o mesmo M1, e reportar a razao dela para o quantum de 0,1 h — que e a unica forma de dizer QUANTO o resultado de RES-T-114 secao 3.2 tolera, em vez de dizer apenas que tolera 0,05 h.
- morte: se em nenhum degrau ate 1.280 h (12.800x o quantum) a fracao de S19 cair abaixo de 0,50, entao a estatistica governante nao tem ponto de virada acessivel acima do piso de sorteio, a escada e um instrumento errado para medir tolerancia, e a tarefa **falha** — e o registro dessa falha e o argumento a favor de medir tolerancia pela razao margem/desvio (71,4 em S19, secao 3 de RES-T-115) em vez de por busca de amplitude.
- classe: plataforma
- papel: agente-cientifico
- porque: T-115 falseou a propria predicao P6, que punha a virada entre 1 e 5 h, e a causa esta medida na secao 7.2 de RES-T-115: a fracao nao vai a zero, vai ao piso de ~0,25 que sete W com dois reprovados por C2 produzem por sorteio. O ganho concreto: o bundle, o instrumento congelado e a funcao `perturbar` ja existem em `research/tarefas/T-115/outbox/codigo/perturbar-argmax.js`, entao a medicao custa o replay e nada mais. O que se perde ao nao fazer: RES-T-115 fica dizendo "sobrevive a 0,05 h e ainda esta em 0,69 a 20 h" sem um numero que feche o intervalo, e a proxima pessoa que quiser saber a tolerancia real vai reabrir a mesma escada. NAO acrescentei os degraus dentro de T-115 de proposito: o manifesto de montagem proibia acrescentar degrau depois de ver numero, e acrescentar seria escolher instrumento vendo o teste.

### oportunidade: a estimativa analitica de RC-T-114 achado 3 usa a semi-amplitude do uniforme como se fosse o desvio-padrao dele, e por isso e alta por um fator sqrt(3)
- decidido_por: agente-3
- tipo: defeito
- classe: divergencia-nao-comparada
- papel-alvo: revisor-critico
- porque: RC-T-114 achado 3 publica "uma incerteza de 0,05 h propaga para Q na ordem de 0,5%, isto e, cerca de 0,009 em Q(10d) = 1,82", e usa esse numero para argumentar que a premissa da secao 7.2 de RES-T-114 esta errada. Medido em T-115 com 4.000 seeds: sigma(Q(10d)) = 0,00420 em S19 (relativo 0,2303%) e 0,00260 em S20 (0,1851%). A causa e identificavel e dedutiva, nao estatistica: o desvio-padrao de U(-0,05; +0,05) e 0,05/sqrt(3) = 0,0289, nao 0,05; propagando em quadratura sobre P25 = 13,7 e P75 = 25, que com m = 5 caem exatamente sobre ordens estatisticas, sai 0,2403%, contra 0,4162% se a semi-amplitude for usada como desvio — e 0,4162% arredonda para os 0,5% publicados, com razao exata sqrt(3) = 1,7321 entre as duas contas. O ganho concreto: o numero corrigido torna o achado 3 MAIS forte, nao menos (a margem passa de ~33 para ~71 desvios), e o conserto e trocar dois valores numa frase. O que se perde ao nao fazer: um numero errado por um fator conhecido fica publicado num parecer ABERTO que sustenta um pedido de conserto contra RES-T-114, e quem for resolver o parecer herda a conta errada. NAO resolvi nem retirei RC-T-114: isso e de outro papel, e T-115 nao julga parecer alheio.

### oportunidade: o papel agente-cientifico e o DESPERTAR mandam ler `legacy/`, que nao existe em disco desde a liberacao de OP-414
- decidido_por: agente-3
- tipo: defeito
- classe: residuo-de-conserto
- papel-alvo: diretor
- porque: o papel `agente-cientifico` secao 0.1 diz textualmente "Qual e a raiz legada: `legacy/`, desde o commit 425706c (2026-08-18)", e `DESPERTAR.md` secao 7 proibe escrever em `legacy/`. Em disco, `legacy/` nao existe: existe `fontes-legadas/`, e `lib/legado.js` resolve `RAIZES = ["legacy", "obsidian", "fontes-legadas"]` pela primeira que existir. As ferramentas estao corretas — `montar-contexto.js` aceita as tres raizes em `RAIZES_LEGADAS` — e o que envelheceu e o texto normativo, que e justamente o que o papel manda tratar como autossuficiente ("nao procure norma fora dele"). Consequencia real e nao hipotetica: na montagem de T-115 eu segui o papel ao pe da letra, abri `legacy/brain/REGISTRY.md`, recebi ENOENT, e por um momento o portao de precedencia ficou sem fonte; um agente menos teimoso registraria "portao sem fonte" e seguiria. O ganho concreto: uma linha em dois documentos. O que se perde ao nao fazer: o portao de precedencia e obrigatorio para toda tarefa que afirme novidade, e a instrucao que o alimenta aponta para um caminho inexistente. NAO consertei: `research/governanca/` esta fora da minha outbox, e mudar norma e do `diretor`.

### oportunidade: OP-093 tem uma terceira camada de escape — o parser de string do proprio JavaScript come a barra invertida de termo LaTeX, sem aviso
- decidido_por: agente-3
- tipo: defeito
- classe: regressao
- papel-alvo: agente-cientifico
- porque: OP-093 mede que a varredura do portao de precedencia perde grafias LaTeX; a montagem de T-114 mediu uma segunda camada, o `node -e` em linha de comando, cujo shell come a barra. Na montagem de T-115 apareceu uma terceira, e ela e a mais silenciosa das tres: escrever o termo como literal de string JS faz o **proprio parser do JavaScript** descartar a barra, porque barra invertida seguida de `m` nao e sequencia de escape valida e o JS a remove sem erro nem warning. Medido: antes do conserto, o termo LaTeX de maximo casava 3 vezes (como `max`) em vez de 2, o de sigma casava como `sigma`, e o de theta virava TAB seguido de `heta` e casava zero — os 16 resultados LaTeX eram artefato da camada de escape, e um relatorio negativo deles seria negativo por construcao, que e exatamente o defeito que OP-074 nomeia. O conserto que funciona esta em `research/tarefas/T-115/manifesto-montagem.md`, secao "Proveniencia": construir a barra em tempo de execucao por `String.fromCharCode(92)`, concatenar, e imprimir no relatorio o codigo do caractere mais a lista efetiva por `JSON.stringify`, para que o negativo seja auditavel. Depois do conserto o termo de maximo volta a casar 2 vezes na linha 157, batendo com a medicao independente de T-114. O ganho concreto: o portao de precedencia e obrigatorio e a varredura LaTeX dele e silenciosamente inutil em qualquer montagem que escreva os termos como literal JS — que e a forma natural de escreve-los. O que se perde ao nao fazer: cada montagem futura reencontra a camada, e as que nao reencontrarem publicarao um negativo falso.

### oportunidade: artefato `outbox/codigo/*.js` congelado sem interface obriga a proxima tarefa a copiar funcoes a mao
- decidido_por: agente-3
- tipo: defeito
- classe: nao-classificada
- papel-alvo: diretor
- porque: `research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js` e o instrumento que T-115 precisava reusar, e ele nao tem `module.exports`, chama `main()` no topo de nivel, e o `carregarCadeiaCongelada` dele le `bundle/instrucoes.md` por caminho relativo ao proprio arquivo — que em outro bundle nao existe. O resultado e que T-115 teve de copiar 19 declaracoes a mao e, para que a copia fosse auditavel, escrever uma funcao `conferirVerbatim` que extrai cada declaracao dos dois arquivos e compara string a string. Isso funcionou (19 de 19 identicas, e a primeira execucao reprovou e pegou comentarios perdidos, secao 2.1 de RES-T-115), mas e trabalho que nao deveria existir. NAO e defeito de T-114: o papel autoriza `outbox/codigo/*.js` sem exigir forma, e o executor cumpriu o que lhe foi pedido. O ganho concreto de uma convencao minima — exportar as funcoes puras e por o `main()` atras de `require.main === module`, que e uma linha — e que a proxima tarefa da linhagem (T-116 mede C1 sobre A com o MESMO instrumento) reusa por `require` com o `sha256` conferido, em vez de recopiar. O que se perde ao nao fazer: cada tarefa da linhagem recopia, e cada copia e uma chance de divergir em silencio. E decisao de fluxo sobre o que o papel exige de saida opcional, por isso e do `diretor`.

## Decisão de agente-3 em 2026-08-26

- **criada** `T-117` — achar a amplitude em que a inadmissibilidade do argmax de S19 atravessa 0,50, que a escada de T-115 nao alcancou
- **encaminhada** 2 (a estimativa analitica de RC-T-114 achado 3 usa a semi-amplitude do uniforme como se fosse o desvio-padrao dele, e por isso e alta por um fator sqrt(3)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 3 (o papel agente-cientifico e o DESPERTAR mandam ler `legacy/`, que nao existe em disco desde a liberacao de OP-414): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 4 (OP-093 tem uma terceira camada de escape — o parser de string do proprio JavaScript come a barra invertida de termo LaTeX, sem aviso): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe regressao'
- **encaminhada** 5 (artefato `outbox/codigo/*.js` congelado sem interface obriga a proxima tarefa a copiar funcoes a mao): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
