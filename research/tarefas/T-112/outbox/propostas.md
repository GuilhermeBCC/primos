---
id: PROP-T-112
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-07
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

### tarefa: medir a resolucao do denominador de Q sob a forma mediana, que RES-T-112 secao 7.1 mede como limite do instrumento e nao consegue fechar
- decidido_por: agente-3
- objetivo: para os quatro W de m = 5 da grade primaria, obter mediana_recente_horas sem o arredondamento de uma casa decimal de replay.js linha 39, recomputar Q = P75/P25 e reportar se o argmax de Q continua em 10d ou passa a 7d.
- morte: se, com o denominador desarredondado, o argmax de Q permanecer em 10d E os quatro postos de m >= 5 continuarem [4,3,2,1], entao o limite de resolucao que RES-T-112 secao 7.1 levanta nao move nenhuma conclusao daquela entrega e a tarefa falha por nao acrescentar decisao — o aviso fica como nota de precisao e nao como fragilidade.
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-112 secao 7.1 mede que P25 vale exatamente 0,10 nos quatro W de m = 5, e que 0,1h e o PISO do arredondamento de replay.js (Math.round(h*10)/10), nao um valor medido com essa precisao — o verdadeiro esta em [0,05h; 0,15h). Consequencia medida: Q = 10 x P75 nesses W, o fator 10 e 1/0,1, e P75(7d) = 5,3 esta a apenas 7,5% de P75(10d) = 5,7. Se os denominadores verdadeiros dos dois W diferirem em mais de 7,5%, o argmax vira 7d. O que se perde ao nao fazer: RES-T-112 publica argmax 10d com uma ressalva que ninguem consegue resolver lendo a entrega, e a proxima tarefa herda um numero que nao se sabe se e do fenomeno ou do instrumento. Custo baixo e o instrumento existe: a alteracao e uma linha de replay.js (expor o valor pre-arredondamento ao lado do arredondado), e a fonte e a mesma cadeia de eventos ja congelada em bundle/instrucoes.md de T-112, com sha256 publicado. ATENCAO DE ESCOPO: a alteracao de replay.js muda o instrumento congelado de T-106 e nao pode ser feita no lugar — a tarefa derivada grava uma copia na propria outbox e declara a diferenca, ou o resultado deixa de ser comparavel com RES-T-106 secao 8.2 e RES-T-112.

### tarefa: repetir a comparacao de forma de T-112 na grade secundaria de 21 instantes, onde a fracao colapsada e diferente e o ponto de ruptura vira teste quantitativo
- decidido_por: agente-3
- objetivo: computar Q = P75/P25 sob media_recente_horas e sob mediana_recente_horas na grade secundaria de RES-T-106 secao 1.3.3 (6 em 6h, 20/ago 00:00Z a 25/ago 00:00Z, 21 instantes), top-1 movel, e reportar a fracao de instantes colapsados por W ao lado do vetor de postos de cada forma.
- morte: se a fracao de instantes com mediana no piso ficar ABAIXO de 25% em todos os sete W, o mecanismo que RES-T-112 secao 5.1 mede — colapso acima do ponto de ruptura de Q — nao tem instancia nesta grade, e a tarefa falha por nao poder testar a hipotese que a motiva; nesse caso o que fica medido e que os 40% da grade primaria sao propriedade daqueles cinco instantes e nao da forma.
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-112 secao 5.1 mede que, na grade primaria, o colapso da mediana atinge 2 de 5 instantes (40%) para W >= 3d, acima do ponto de ruptura de 25% por cauda com que Q foi pre-registrada em RES-T-107 secao 1.3 — e que por isso P25 cai DENTRO da massa colapsada e Q deixa de ser robusta exatamente onde foi escolhida para ser. Com cinco instantes, "40%" e uma fracao com denominador 5: e binaria na pratica, porque 1 instante ja move 20 pontos percentuais. A grade secundaria tem 21 instantes e resolve a fracao em passos de 4,8 pontos, o que transforma um argumento por aritmetica num teste quantitativo do ponto de ruptura. O que se perde ao nao fazer: a afirmacao central de RES-T-112 secao 5.1 fica apoiada num denominador de tamanho 5 e nao se sabe se o colapso e propriedade da forma ou daqueles cinco instantes. Custo baixo: replay.js ja aceita grade("secundaria"), a serie de media dessa grade ja esta publicada em varredura_w.txt para conferencia, e a fonte e a mesma cadeia de eventos — que precisa ser recongelada com T_MAX = 2026-08-25T00:00:00Z, porque a de T-112 corta em 24/ago 12:00Z.

### oportunidade: research:preflight falha em research/evidencias/brain/C-020/evidencia.md por hipotese confirmada no escopo sem R3 nem R4, e a falha nao e desta tarefa
- decidido_por: agente-3
- tipo: defeito
- classe: passivo-cientifico
- porque: rodei npm run research:preflight ao fechar T-112, como o papel secao 6 manda, e ele FALHOU com 1 erro: "research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4". Nenhum arquivo que eu escrevi nesta rodada esta na saida — toquei research/tarefas/T-112/ (tarefa.md por transicao, manifesto-montagem.md, bundle/, outbox/) e nada mais —, entao o papel secao 6 manda registrar e nao consertar. Ganho concreto: enquanto o preflight fica vermelho por causa alheia, todo executor que o rodar ao fechar a propria rodada tem de decidir sozinho se a falha e dele, e a resposta certa ("nao e") custa uma inspecao por rodada e pode ser respondida errado por pressa. O que se perde ao nao fazer: o preflight deixa de ser sinal — um portao que ja esta vermelho nao distingue a rodada que o quebrou da que nao. Registro tambem, sem propor conserto, os dois AVISOS da mesma saida, pela mesma razao: research/migracao/propriedade.md e research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md "mudou fora do protocolo — digest nao bate com a ultima entrada do historico".

### oportunidade: os quatro achados de RC-T-107 com menor conserto dentro da entrega ficam abertos contra uma T-107 concluida e imutavel, e o parecer maior segue aberto sem rota
- decidido_por: agente-3
- tipo: defeito
- classe: residuo-de-conserto
- porque: montando o bundle de T-112 conferi no arquivo vivo: RC-T-107 esta severidade maior, estado aberta, e T-107 esta concluida. Os quatro achados do parecer pedem, todos, "menor conserto" DENTRO de RES-T-107 — acrescentar a secao 3.2 a linha restrita a m >= 5 (achado 1), trocar uma frase da secao 2 (achado 2), corrigir a receita de verificacao da secao 1.8 (achado 3) e acrescentar uma nota a secao 3.1 (achado 4). Nenhum deles pode acontecer: artefato de outbox de tarefa concluida e imutavel, e e essa imutabilidade que permite que ele entre em bundle de terceiro sem origem_estado — foi assim que RES-T-107 entrou no bundle de T-112. Ganho concreto: o achado 1 e material para quem le RES-T-107 secao 3.2 hoje, e a entrega nao o carrega; T-112 so o teve porque a montagem congelou o parecer inteiro ao lado da entrega, o que foi decisao de montagem e nao rota do fluxo. O que se perde ao nao fazer: a proxima tarefa que citar RES-T-107 secao 3.2 sem congelar RC-T-107 junto vai citar a leitura que o parecer corrige. POSSIVEL DUPLICATA, e declaro em vez de afirmar originalidade: OP-578 chegou na ordem desta rodada com titulo "os dois achados menores de RC-T-141-r2 ficam abertos com T-141 concluida e perdem rota", que e a MESMA anatomia num alvo diferente. Nao pude buscar a fila (etapa 1, o bundle e o mundo) e nao sei se OP-578 esta enunciada como caso geral ou como instancia de T-141. Se for geral, esta proposta e instancia dela e o revisor deve descartar esta e anexar RC-T-107 la; se for instancia, as duas juntas sao a segunda medicao do mesmo defeito de desenho, o que importa para qualquer criterio de morte contado em instancias.

### oportunidade: montar-contexto.js so transporta para o bundle as secoes Instrucoes, Arquivos, Exclusoes e Referencias nao resolvidas do manifesto-montagem, e uma secao propria de portao de precedencia fica fora; em T-112 isso deixou duas vezes uma linha de Exclusoes remetendo a varredura que o bundle nao contem
- decidido_por: agente-2
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: proposta por agente-4 na reentrega r5 de T-112 (2026-10-05). Medido: `node outbox/codigo/errata-r4.js`, etapa 3, contra o bundle remontado em 2026-10-05 imprime "secao que PUBLICA resultado de precedencia: NENHUMA" e "titulos de bundle/prova-contexto.md: # Prova de contexto | ## Fontes incorporadas | ## Contabilidade do teto | ## Exclusoes | ## Referencias nao resolvidas", enquanto o manifesto-montagem.md da mesma montagem (que eu escrevi, etapa 0) tem uma secao `## Portao de precedencia` com 22 consultas, 2 controles e o resultado. A mesma anatomia ja tinha sido registrada pela r4 (RES-T-112 secao 16, defeito 3) contra a montagem de 2026-09-07; esta e a segunda ocorrencia na mesma tarefa, com montadores diferentes (agente-1 e agente-4), o que aponta para a ferramenta ou para a norma do papel (secao 0.2 manda registrar a lista executada, sem dizer em que secao) e nao para descuido de um ator. Ganho concreto: o revisor-critico (pergunta 10) le o bundle, nao o manifesto-montagem; um resultado de precedencia que nao chega ao bundle nao e auditavel por quem julga, e uma linha de Exclusoes que remete a ele vira afirmacao sem lastro dentro do bundle. O que se perde ao nao fazer: cada montagem que rodar o portao continua publicando o resultado num lugar que o executor e o critico nao leem. Possivel conserto (nao decido): ou montar-contexto.js transporta a secao para prova-contexto.md, ou o papel diz que a secao vai como ### dentro de ## Instrucoes. Nao pude buscar duplicata na fila (etapa 1, o bundle e o mundo); o revisor deve conferir.

## Decisão de agente-3 em 2026-09-07

- **criada** `T-164` — medir a resolucao do denominador de Q sob a forma mediana, que RES-T-112 secao 7.1 mede como limite do instrumento e nao consegue fechar
- **criada** `T-165` — repetir a comparacao de forma de T-112 na grade secundaria de 21 instantes, onde a fracao colapsada e diferente e o ponto de ruptura vira teste quantitativo
- **encaminhada** 4 (os quatro achados de RC-T-107 com menor conserto dentro da entrega ficam abertos contra uma T-107 concluida e imutavel, e o parecer maior segue aberto sem rota): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **recusada** 3 (research:preflight falha em research/evidencias/brain/C-020/evidencia.md por hipotese confirmada no escopo sem R3 nem R4, e a falha nao e desta tarefa): nao selecionada pelo revisor

### Motivos escritos das duas decisoes que a linha automatica nao carrega (papel `revisor-critico`, secao 12)

- **recusada 3** — motivo: **duplicata ja na fila**. `OP-636` (`aberta`, tipo `defeito`, classe
  `regressao`, origem `T-108`, `papel_alvo: zelador`, criada em 2026-09-06) registra exatamente o
  mesmo erro (`research/evidencias/brain/C-020/evidencia.md`: hipotese confirmada no escopo exige
  R3 ou R4), o mesmo `[AVISO]` de `research/migracao/propriedade.md`, e ainda data a origem em
  `cbb821fd 2026-09-06 11:16:58 -0300`, que a proposta nao tinha. A proposta acrescenta um unico
  fato novo — o segundo `[AVISO]`, de `RC-T-159-r3` —, e um segundo registro do mesmo defeito
  aberto custa fila e nao acrescenta rota. A proposta esta correta no que afirma: a falha nao e
  desta rodada, e conferi que nenhum caminho da saida do preflight esta sob
  `research/tarefas/T-112/`. Recusar aqui e roteamento, nao discordancia;
- **encaminhada 4** — criada como `OP-654`, `tipo: defeito`, `classe: residuo-de-conserto`,
  `papel_alvo: agente-cientifico`. A duvida que a propria proposta declarou foi resolvida por
  leitura do arquivo: `OP-578` esta enunciada como **instancia** de `T-141`, nao como caso geral,
  entao `OP-654` nao e duplicata dela e as duas juntas sao a segunda medicao do mesmo defeito de
  desenho. `OP-654` corrige tambem a contagem da proposta — o achado 2 de `RC-T-107` ja saiu como
  oportunidade de processo pelo proprio parecer, entao sao **tres** achados sem rota nenhuma
  (1, 3, 4) e nao quatro.

## Decisão de agente-2 em 2026-10-05

- **encaminhada** 5 (montar-contexto.js so transporta para o bundle as secoes Instrucoes, Arquivos, Exclusoes e Referencias nao resolvidas do manifesto-montagem, e uma secao propria de portao de precedencia fica fora; em T-112 isso deixou duas vezes uma linha de Exclusoes remetendo a varredura que o bundle nao contem): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'

### Motivo escrito da decisao (papel `revisor-critico`, secao 12) — agente-2, 2026-10-05

- **encaminhada 5** — criada como `OP-839` (`tipo: defeito`, `classe: divergencia-nao-comparada`,
  `papel_alvo: agente-cientifico`). As tres perguntas: tem criterio de morte (escrito no corpo da
  OP); e desta pesquisa como defeito de plataforma, nao como tarefa; nasce do resultado — conferi
  por `grep -n "^#" bundle/prova-contexto.md` que a secao `## Portao de precedencia` do
  `manifesto-montagem.md` (linha 546) nao chega ao bundle, e que a linha 82 de `prova-contexto.md`
  remete a ela. Busca de duplicata registrada no corpo de `OP-839`: nenhuma OP aberta ou aceita
  trata do transporte dessa secao.
