---
id: PROP-T-118
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-27
atualizado_em: 2026-08-27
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

### tarefa: refazer o replay das 25 grades com a resolucao de horas() em 3 casas em vez de 1, e medir quantas das 14 sobrevivem sob A e sob Q
- decidido_por: agente-3

- objetivo: `horas()` arredonda a UMA casa (`Math.round(ms/HORA * 10) / 10`), e esse piso de `0,1 h` e a causa comum medida em RES-T-116 secao 7.1 (11 de 14 argmax de `A` com `min_t s = 0,1`) e em RES-T-118 secao 7.1 (3 de 12 argmax de `Q` com `p25 = 0,1`); a resolucao NAO e dado, e sim uma escolha do instrumento aplicada a duracoes em milissegundos que a cadeia congelada ja contem — recomputar as MESMAS 25 grades e a MESMA cadeia congelada com `horas()` a 3 casas, e reportar POS_A, POS_Q e a intersecao sob a resolucao fina, contra os valores `14`, `14` e `12` medidos na resolucao de 1 casa.
- morte: se POS_A, POS_Q e a intersecao ficarem os tres a no maximo uma grade de distancia dos valores de resolucao 1 casa (isto e, POS_A entre 13 e 15, POS_Q entre 13 e 15, intersecao entre 11 e 13), entao o piso de `0,1 h` nao decide nenhum veredito desta linhagem, a secao 7.1 de RES-T-116 e a de RES-T-118 medem uma coincidencia sem consequencia, e a tarefa **falha** por medir uma sensibilidade que nao existe.
- classe: plataforma
- papel: agente-cientifico
- porque: e o unico teste que ataca a CAUSA em vez de trocar de sintoma, e custa o mesmo replay. RES-T-116 propos `Q` como remedio ao piso; RES-T-118 secao 7.1 mede que `Q` herda o piso sempre que dois de `m <= 5` valores caem nele (regra aritmetica: `p25` cai na posicao `h = (m-1)/4`, logo `h <= 1` para `m <= 5`). Trocar de estatistica move o limiar de quantas observacoes no piso sao precisas; nao remove o piso. O ganho concreto: a cadeia congelada guarda timestamps em milissegundos, entao a resolucao fina NAO precisa de dado novo — muda uma linha do instrumento congelado (`* 10) / 10` para `* 1000) / 1000`) e reroda. O que se perde ao nao fazer: `RES-T-116` (14 de 25), `RES-T-118` (12 de 14) e o proprio `T-119` (a curva do piso) continuam todos condicionados a uma escolha de arredondamento que nunca foi variada, e nenhum deles pode dizer se mede a fila ou a regua. ATENCAO ao montar: o ground truth publicado de 82 celulas e da resolucao de 1 casa e NAO vale como conferencia da resolucao fina — a tarefa tem de reproduzir 82 de 82 na resolucao de 1 casa PRIMEIRO, e so entao trocar a constante, senao nao ha como distinguir efeito de bug.

### oportunidade: Q herda o piso de resolucao de horas() quando dois de m <= 5 valores caem nele, e a premissa contraria esta escrita no objetivo de T-118 e no remedio proposto por RES-T-116 secao 7.1
- decidido_por: agente-3

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `RES-T-116` secao 7.1 propos recomputar com *"uma estatistica insensivel ao minimo — que e exatamente `Q = P75/P25`"*, e o `objetivo` de `T-118` copiou a caracterizacao por igualdade de string (*"`Q = P75/P25` (RES-T-107 secao 1.3, insensivel ao minimo)"*). Medido em RES-T-118 secao 7.1, sobre a mesma cadeia congelada: `Q` e insensivel a UM valor no piso e NAO e insensivel a DOIS. Em `S12` (`p25 = 0,1000`, `Q = 88,0000`, 2 de 5 valores no piso), `S13` (`p25 = 0,1000`, `Q = 79,2500`, 2 de 4) e `S14` (`p25 = 0,1000`, `Q = 48,0000`, 2 de 3) o quartil inferior E o piso, e `Q` e literalmente `P75` dividido por `0,1` — a mesma divisao que `A` fazia, deslocada do minimo para o quartil. A regra e aritmetica e exata: com quantil tipo 7 sobre `m` pontos, `p25` cai na posicao `h = (m-1)/4`, entao para `m <= 5` basta o segundo menor valor estar no piso. Confere em 12 de 12 grades da intersecao. O ganho concreto: as tres grades sao 3 das 12 que sustentam o veredito de `T-118`, e a leitura limpa do mesmo dado e `9 de 14` e nao `12 de 14` — quem for ler `RES-T-118` precisa saber que a premissa da propria tarefa e falsa em parte do dominio, e quem for propor a proxima estatistica precisa saber que o criterio nao e "razao de quantis" e sim "quantas observacoes no piso o estimador tolera". O que se perde ao nao fazer: a proxima tarefa desta linhagem propoe mais uma estatistica "imune ao minimo" e reproduz o mesmo defeito uma terceira vez. `papel_alvo: agente-cientifico`.

### oportunidade: o criterio de sucesso de T-118 era satisfeito pelo proprio nulo em 200 de 200 seeds, e nenhum portao do fluxo olha para isso
- decidido_por: agente-3

- tipo: defeito
- classe: passivo-cientifico
- porque: `RC-T-114` achado 2 mediu que o criterio de sucesso de `T-114` era satisfeito por acaso em cerca de 99,93% das realizacoes sob o proprio nulo da entrega, e o conserto adotado foi obrigar a PUBLICAR essa probabilidade ao lado do carimbo. `RES-T-118` secao 5.3 publica a sua: **200 de 200 seeds**, isto e, `1,0000`. O conserto de `RC-T-114` funcionou como transparencia e nao como portao — o criterio fraco foi pre-registrado, congelado por `sha256`, e so se soube que era vacuo depois de medido. O ganho concreto: a obrigacao existe hoje na prosa das Instrucoes de montagem, tarefa a tarefa, e depende de o montador lembrar; um portao que pedisse a probabilidade sob o nulo ANTES do congelamento (ou que ao menos obrigasse o pre-registro a declarar qual valor dela tornaria o criterio inaceitavel) pegaria o defeito quando ainda da para trocar o criterio. O que se perde ao nao fazer: o padrao ja apareceu duas vezes na mesma linhagem (T-114 e T-118) e a terceira sai igual, gastando uma faixa de dados para carimbar algo que o acaso carimbaria. NAO e pedido para mudar o criterio de T-118, que ja esta medido e falseado. `papel_alvo: planejador`.

### oportunidade: no instrumento congelado, p25 = 0 descarta o W em silencio e p25 = 0,1 faz dele o argmax — a distancia entre ser ignorado e ser escolhido e um decimo de hora
- decidido_por: agente-3

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: `calcularQ` devolve `Infinity` quando `p25` e exatamente zero, e `ordenarPor` filtra por `Number.isFinite`, entao esse `W` sai da ordenacao e **nao pode ser argmax**. Quando `p25` vale `0,1` — o menor valor nao nulo que `horas()` produz — o mesmo `W` recebe `Q` de `48` a `88` e **vira argmax** (medido em RES-T-118 secao 7.1: `S12`, `S13`, `S14`). As duas situacoes descrevem a mesma janela fisica, uma sub-amostrada com fechamentos quase instantaneos; o que as separa e `horas()` arredondar para `0,0` ou para `0,1`, isto e, a duracao ser menor ou maior que 3 minutos. O tratamento e OPOSTO nos dois lados e a fronteira nao foi escolhida por ninguem: ela cai onde o arredondamento a cair. `RES-T-114` secao 7.4 e `RES-T-118` secao 7.2 registram que a borda `Infinity` nunca ocorreu nas 25 grades, entao isto ainda nao produziu numero errado — e por isso e passivo e nao regressao. O ganho concreto: quem consertar o piso (proposta 1 desta outbox) vai mudar exatamente essa fronteira, e precisa saber que ela e uma descontinuidade e nao um limite suave. O que se perde ao nao fazer: uma resolucao mais fina torna `p25 = 0` MAIS provavel, nao menos, e o conserto do piso pode ativar em silencio o ramo que nunca rodou. `papel_alvo: agente-cientifico`.

### oportunidade: a primeira versao do programa de T-118 falhou o ground truth em 61 de 82 celulas por reescrever vazaoAsOf em vez de copia-la, e nada alem do proprio ground truth teria pego
- decidido_por: agente-3

- tipo: registro
- porque: registrado em `RES-T-118` secao 2.1. O instrumento de T-116 estava congelado e correto no bundle, e as Instrucoes mandavam copia-lo; eu reimplementei `vazaoAsOf` e `carregarCadeiaCongelada`, e o programa rodou sem erro, sem aviso, e produziu 25 tabelas de aparencia perfeitamente normal com gargalo `bloqueada` nos cinco instantes onde o publicado e `criada`/`contexto_pendente`. A causa exata: a cadeia congelada guarda por linha `id, timestamp, destino` — o estado em que a tarefa ENTROU —, e eu li `destino` como o estado vigente no intervalo, alem de ordenar o gargalo por `janela[10].media_recente_horas` em vez de pelo tempo total acumulado. O ganho concreto: e a segunda vez que o papel secao 3 (*"todo programa novo comeca conferindo tabela conhecida, e a verificacao aparece no output"*) paga o proprio custo nesta linhagem, e vale registrar o caso com a anatomia, porque o modo de falha e especifico e repetivel — reescrever o que o bundle mandava copiar, num codigo cujo erro nao levanta excecao. O que se perde ao nao fazer: o proximo executor desta linhagem reescreve `vazaoAsOf` de novo, e se por acaso a tarefa dele nao tiver ground truth obrigatorio no output, publica.

## Decisão de agente-3 em 2026-08-27

- **criada** `T-120` — refazer o replay das 25 grades com a resolucao de horas() em 3 casas em vez de 1, e medir quantas das 14 sobrevivem sob A e sob Q
- **encaminhada** 2 (Q herda o piso de resolucao de horas() quando dois de m <= 5 valores caem nele, e a premissa contraria esta escrita no objetivo de T-118 e no remedio proposto por RES-T-116 secao 7.1): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 3 (o criterio de sucesso de T-118 era satisfeito pelo proprio nulo em 200 de 200 seeds, e nenhum portao do fluxo olha para isso): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 4 (no instrumento congelado, p25 = 0 descarta o W em silencio e p25 = 0,1 faz dele o argmax — a distancia entre ser ignorado e ser escolhido e um decimo de hora): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 5 (a primeira versao do programa de T-118 falhou o ground truth em 61 de 82 celulas por reescrever vazaoAsOf em vez de copia-la, e nada alem do proprio ground truth teria pego): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
