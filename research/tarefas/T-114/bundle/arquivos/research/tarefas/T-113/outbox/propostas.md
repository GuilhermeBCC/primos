---
id: PROP-T-113
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
decidido_por: agente-1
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

> **Nota ao revisor que for confirmar.** `OP-138` mede que `propor.js`, funcao `ler`, casa cada campo com uma regex de UMA linha e descarta a continuacao. Por isso **todo campo abaixo esta em uma unica linha fisica**, por mais longa que fique. Nao as quebre ao editar. `OP-443` mede que `propor.js confirmar` gravava `pesquisa` por default porque o campo `- classe:` de bloco tarefa so entrou no template em 2026-08-25 13:32; ele ja existe neste template e vai preenchido.

### oportunidade: criterio de morte enunciado sobre um objeto invariante, por construcao, a manipulacao que ele pretende testar — medido no proprio criterio de T-113, que disparou sem que nenhum dado pudesse te-lo evitado

- tipo: defeito
- classe: nao-classificada
- porque: medido em `RES-T-113` secoes 1.2, 4.3 e 5, em 2026-08-26. O criterio de morte de `T-113` manda comparar "a ordenacao de `Q` restrita aos `W` que `C2` admite" com "a ordenacao de `Q` sobre os sete `W`", e falhar a tarefa se forem identicas. Sob a leitura literal — a ordem relativa dos `W` sobreviventes — as duas sao identicas **por necessidade matematica**, porque a ordem relativa de um subconjunto e herdada da ordem total e nao pode depender do que foi removido; e `C2` e um filtro puro, que avalia cada `W` isoladamente contra um limiar fixo e nao recomputa `Q` dos sobreviventes. Logo o criterio dispara para todo filtro puro, sobre toda grade, com todo dado: nenhuma medicao poderia te-lo evitado, e o disparo nao carrega informacao nenhuma sobre a interacao entre `C2` e `Q` que o objetivo da tarefa nomeia. A prova de que `C2` de fato filtra esta na mesma entrega: `RES-T-113` secao 4.1 mede que o vetor de postos absolutos muda em tres dos cinco `W` admissiveis da grade primaria (`[5,4,1,2,7]` vira `[4,3,1,2,5]`), porque `W = 10d`, de posto 3 sob `Q`, e reprovado por cobertura mediana `0,871`. O ganho concreto de registrar: a mesma anatomia ja foi medida uma vez neste fluxo — `RC-T-106` achado 5 mede que `C1` e inalcancavel por construcao porque compartilha o piso 10 com um criterio de morte universal —, e a proposta que criou T-113 invoca essa analogia sem perceber que recairia sobre si mesma; duas ocorrencias independentes sao padrao, nao acaso, e o que as une e escrever o criterio de morte sobre o objeto errado. O que se perde ao nao fazer: tarefas continuam nascendo com criterio que so pode dar um resultado, e o fluxo registra `falhou` sem distinguir "a hipotese morreu" de "a pergunta nunca foi feita" — que sao coisas diferentes e que o `revisor-integrador` precisa separar. Nao e duplicata: `OP-138` mede truncamento de campo (o texto chegar cortado), nao o conteudo do criterio; `RC-T-106` achado 5 e um achado contra `C1` numa entrega especifica e nao um defeito de processo aberto na fila. Comando pronto: `node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada --titulo "criterio de morte enunciado sobre objeto invariante por construcao a manipulacao testada: o de T-113 compara ordenacao restrita com ordenacao completa, que sao identicas por heranca de ordem para todo filtro puro, e disparou sem que nenhum dado pudesse evita-lo" --origem "T-113" --papel-alvo diretor`

### oportunidade: C2 da nota maxima a janela vazia — cobertura mediana 0,000 em W = 0,5d porque n = 0, o mesmo W que a guarda da mesma secao 1.4 reprova por m = 2

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido em `RES-T-113` secoes 3.1 e 7.1, lendo a coluna `cobertura mediana` publicada em `RES-T-106` secao 4. `C2` admite `W` se `mediana_t [n(W,t) / passagens(W,t)] <= 0,50`, e na grade primaria `W = 0,5d` recebe `0,000` — o melhor valor possivel — porque `n = 0` em tres dos cinco instantes, isto e, **porque nao ha fechamento nenhum na janela**. A guarda declarada na MESMA secao 1.4 de `RES-T-106` reprova esse mesmo `0,5d`, com `m = 2` instantes validos. Os dois criterios do mesmo paragrafo discordam sobre o mesmo `W`, e discordam no sentido pior: o de admissibilidade aprova por ausencia de dado o que o de computabilidade reprova por ausencia de dado. A causa e que `cobertura` e uma razao cujo numerador vai a zero, e razao de numerador nulo nao distingue "janela bem dimensionada" de "janela vazia" — falta o piso, e `C2` so tem teto. O ganho concreto: `C2` e o unico filtro de admissibilidade vivo no criterio `C`, e `RC-T-106` achado 5 ja mediu que o outro (`C1`) e inalcancavel por construcao; se `C2` tambem for permissivo justamente onde ha menos dado, o criterio `C` inteiro nao tem etapa de admissibilidade que funcione, e quem trocar `C3` por outra estatistica seleciona sobre um conjunto que ninguem filtrou. O que se perde ao nao fazer: o defeito e invisivel enquanto a guarda estiver por perto para tapa-lo, e a guarda e de `RES-T-106`, entrega `bloqueada` sob parecer bloqueante aberto — se ela cair no conserto, `C2` fica sozinho admitindo a janela vazia. Nao e duplicata de `RC-T-106` achado 3, que mede que a entrega-mae imprimiu `0,5d` sem marca em duas tabelas (defeito de apresentacao); aqui o objeto e a definicao de `C2`. NAO proponho o conserto (um `C2` de duas caudas, `piso <= cobertura <= 0,50`) porque escolher o piso depois de ver os dados e o vicio que o pre-registro existe para impedir. Comando pronto: `node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada --titulo "C2 da nota maxima a janela vazia: cobertura mediana 0,000 em W = 0,5d na grade primaria porque n = 0 em 3 de 5 instantes, e a guarda da mesma secao 1.4 de RES-T-106 reprova o mesmo W por m = 2" --origem "T-113" --papel-alvo agente-cientifico`

### tarefa: medir se C2 chega a mudar a SELECAO de Q fora das duas grades em que ja foi medido que nao muda

- objetivo: `RES-T-113` secao 4 mede que o argmax de `Q` e admissivel por `C2` nas duas grades do criterio de morte de T-107 (`2d` na primaria, `1d` nos oito pontos), isto e, `C2` como filtro separado nunca corrigiu a selecao de `Q` no dado congelado; medir, sobre instantes que NAO participaram da definicao de `A` nem de `Q`, se existe alguma grade em que o argmax de `Q` sobre os sete `W` seja um `W` que `C2` reprova — que e a unica evidencia capaz de sustentar que `C2` precisa continuar existindo separado.
- morte: se em todas as grades medidas o argmax de `Q` sobre os sete `W` for admissivel por `C2`, e o segundo colocado tambem, entao `C2` nunca se exerce sobre a selecao no regime observado e a tarefa **falha** por medir um filtro que nunca filtra o que importa — e o registro dessa falha e, ele proprio, o argumento a favor de embutir a admissibilidade em `Q` em vez de mante-la como etapa separada.
- classe: plataforma
- papel: agente-cientifico
- porque: medido em `RES-T-113` secoes 7.2 e 8. A premissa da propria T-113 — vinda de `RES-T-107` secao 7.1, "`Q` sozinha promove a janela cumulativa" — e mais fraca do que soa: `Q(10d) = 2,15` contra `Q(2d) = 3,75` no argmax da grade primaria, uma distancia de `1,74x` ate o topo, e nos oito pontos `10d` e o ULTIMO, posto 7, `Q = 1,22`. Em nenhuma das duas grades `Q` selecionaria a cumulativa. O ganho concreto: hoje a decisao entre "`C2` filtro separado" e "`C2` embutido em `Q`" esta empatada por ausencia de efeito, e ausencia de efeito em duas grades ja conhecidas nao decide nada — `RC-T-107` achado 1 ja mede que uma das duas nem sequer e corroboracao independente da outra no regime `m >= 5`. O que se perde ao nao fazer: `C2` continua no criterio `C` por inercia, exatamente a anatomia que `RC-T-106` achado 5 nomeia, e a decisao que T-113 deveria ter tomado fica adiada sem que ninguem registre que o dado para toma-la nao existe. Esta tarefa EXIGE replay, que estava fora do bundle de T-113 — e por isso e tarefa nova e nao conserto desta. Nao e duplicata da proposta irma de `PROP-T-107` (invariancia de `Q` a troca de forma de `RC-T-072`): aquela varia a GRANDEZA `s`, esta varia os INSTANTES; as duas juntas cobririam os dois eixos, e o resultado mais valioso seria a interacao entre elas.

## Decisão de agente-1 em 2026-08-26

- **criada** `T-114` — medir se C2 chega a mudar a SELECAO de Q fora das duas grades em que ja foi medido que nao muda
- **encaminhada** 1 (criterio de morte enunciado sobre um objeto invariante, por construcao, a manipulacao que ele pretende testar — medido no proprio criterio de T-113, que disparou sem que nenhum dado pudesse te-lo evitado): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 2 (C2 da nota maxima a janela vazia — cobertura mediana 0,000 em W = 0,5d porque n = 0, o mesmo W que a guarda da mesma secao 1.4 reprova por m = 2): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
