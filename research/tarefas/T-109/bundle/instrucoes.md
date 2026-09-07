---
id: bundle:d224b9f9-f78c-452e-a18c-782570275b84:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:d224b9f9-f78c-452e-a18c-782570275b84
---

# Instrucoes

CONTRATO E PROVENIENCIA. Esta e a volta 2 da etapa 0 de `T-109`. A volta 1 parou em
`bloqueada` (evento 000007, `OP-452`) porque `objetivo` e `criterio_de_morte` estavam
truncados no primeiro newline por um parser anterior a `88c1e76`. O `arquiteto` restaurou os
dois campos byte a byte da proposta congelada em `research/tarefas/T-086/outbox/propostas.md`
(evento 000008, `fonte_sha256: f4bfaccb312fdb33222b1cf32a3a413ba40f59ca44519e0dd4e66d88c8a48cca`,
conferido nesta montagem contra o arquivo em disco: confere) e reabriu a tarefa (evento
000009). O `## Objetivo` e o `criterio_de_morte` do front matter de `tarefa.md` HOJE sao o
contrato. O corpo `## Instrucoes` de `tarefa.md` NAO foi reparado e continua carregando tres
fragmentos truncados concatenados; ele nao e instrucao e nao deve ser lido como tal — a
instrucao e este documento. O residuo esta medido em `prova-contexto.md` e o executor deve
propor a oportunidade correspondente em `outbox/propostas.md` (§9.5 do papel), sem editar
`tarefa.md`, que esta fora da outbox e cujo digest de contrato o bundle protege.

OBJETIVO UNICO. Medir, para cada um dos 66 mutantes do `CATALOGO` de
`research/tarefas/T-083/outbox/enumeracao-mutantes.py`, se ele e ou nao INVISIVEL a um
comparador que so afere o predicado de suporte `v > 0`, em `p = 7` e `p = 11`, na faixa
`n` de 201 a 2000, todo `k` de 0 a `n` (1.982.700 pares por primo). A pergunta e se a cegueira
que `T-086` secao 7 mediu em `E10` — divergencia estritamente unilateral contra o lado (A) e
concordancia perfeita sobre `v > 0` — e propriedade de uma classe ou particularidade de `E10`.

O QUE CONTAR, por mutante `M` e por primo `p` em {7, 11}, na mesma passada:

- `pares[M,p]` — denominador, tem de fechar 1.982.700;
- `div[M,p]` = numero de pares onde `M(n,k,p) != a`, com `a = val_de_inteiro(math.comb(n,k), p)`,
  o lado (A) exato;
- `sobe[M,p]` = pares com `M > a`; `desce[M,p]` = pares com `M < a`; ambos so sobre pares
  terminantes;
- `suporte_dif[M,p]` = pares onde `(a == 0) != (M(n,k,p) == 0)`, so sobre pares terminantes;
- `estouro[M,p]` = pares onde o laco do mutante passou do teto `CAP = 64` e a funcao devolveu
  `None`.

A ARMADILHA DO SENTINELA, e ela e o motivo de `estouro` ser coluna propria. As funcoes do
catalogo devolvem `None` ao estourar `CAP` (`enumeracao-mutantes.py` linhas 145, 157, 169,
181, 193, 205, 217, 231, 246, 261, 276, 291). Em Python, `None != a` e verdadeiro e
`None == 0` e falso: um mutante que NAO TERMINA seria contado como divergente em todo par e
como discordante de suporte em todo par com `a == 0`, sem que nada disso seja propriedade
aritmetica do mutante — e ruido do sentinela. Por isso `sobe`, `desce` e `suporte_dif` sao
contados SOMENTE sobre pares terminantes, e os nao terminantes viram classe declarada. Em
`p = 7` e `p = 11` a populacao nao terminante ja esta medida por `T-083` secao 8.2 e tabela
5.1: `V11`, `C7` e `C8` estouram em todo o dominio nos cinco primos, e `C5`, `C6` e `E5` em
parte do dominio nos cinco primos — 6 dos 66. Os outros 6 estouros de `T-083` (`V7`, `C4`,
`E6`, `E10`, `S5`, `E17`) sao exclusivos de `p = 2` e nao alcancam esta faixa. Reproduza essa
particao; se ela nao reproduzir, isso e anomalia e vai para a secao de anomalia antes de
qualquer interpretacao (papel §7).

CLASSIFICACAO A PUBLICAR, uma linha por mutante, com os 66 somados sem sobra:

- classe N — NAO TERMINANTE: `estouro > 0` em `p = 7` ou `p = 11`. Fora do alcance do
  criterio, porque "diverge do lado (A)" nao esta definido para quem nao termina;
- classe 0 — NAO ACUSA: terminante e `div == 0` nos dois primos;
- classe I — INVISIVEL AO SUPORTE: terminante, `div > 0` em ao menos um dos dois primos, e
  `suporte_dif == 0` nos DOIS primos;
- classe V — VISIVEL AO SUPORTE: terminante, `div > 0`, e `suporte_dif > 0` em `p = 7` ou
  em `p = 11`.

Publique tambem a tabela por mutante e por primo com as seis colunas acima, para que as
classes sejam recomputaveis dela (papel §6).

O CRITERIO DE MORTE TEM DUAS LEITURAS, E VOCE REPORTA AS DUAS. PRE-REGISTRO, e ele esta aqui
porque foi escrito ANTES de a medicao rodar. O criterio gravado diz: "falha se **todo**
mutante do catalogo que diverge do lado (A) tambem discordar do predicado `v > 0` em pelo
menos um par, em `p=7` ou `p=11`, na faixa `n` de 201 a 2000; nesse caso `E10` e caso isolado".

- Leitura A, LITERAL: o "todo" quantifica sobre TODOS os mutantes divergentes, `E10`
  inclusive. `E10` diverge (13.320 pares em `p=7`, 3.690 em `p=11`) e NAO discorda de `v > 0`
  (0 e 0), medido em `T-086` `[3c]` e reproduzido por via independente em `RC-T-086-r2`. Sob esta
  leitura o antecedente e falso antes de a tarefa comecar, e o criterio nunca dispara: a
  tarefa nao pode falhar por ele, o que o papel §0.4 nao admite;
- Leitura B, CONSEQUENTE: o "todo" quantifica sobre os divergentes EXCETO `E10`, que e a
  unica leitura sob a qual a oracao consequente do proprio criterio ("nesse caso `E10` e caso
  isolado") faz sentido. Sob esta leitura o criterio dispara se e somente se a classe I tiver
  `E10` como unico membro.

Esta montagem NAO escolhe entre as duas e nao reescreve o criterio — reescopo e do `diretor`.
O que ela pre-registra e que a entrega publique o tamanho da classe I e o tamanho da classe I
sem `E10` lado a lado, na mesma tabela, para que as duas leituras sejam decididas pelo MESMO
numero e nenhuma seja escolhida depois de ver o resultado. Declare no veredito qual leitura
voce aplicou, que a outra existe, e o que cada uma daria. Se a classe I sem `E10` for vazia, a
leitura B mata a tarefa e o resultado e a contagem por classe, conforme o proprio criterio
manda. Registre a ambiguidade como proposta de oportunidade em `outbox/propostas.md`.

PORTAO DE CALIBRACAO — VALOR, pass/fail, rodado e impresso ANTES do resultado principal
(papel §3). Nenhum numero da passada principal vale se qualquer celula abaixo falhar:

- (a) `E10` em `p = 7`: `div = 13.320`, `sobe = 13.320`, `desce = 0`, `suporte_dif = 0`,
  menor par divergente `(243, 6)` com `1 -> 2`;
- (b) `E10` em `p = 11`: `div = 3.690`, `sobe = 3.690`, `desce = 0`, `suporte_dif = 0`,
  menor par divergente `(240, 10)` com `1 -> 2`;
- (c) `pares = 1.982.700` em cada primo, com `sum(n+1 for n in range(201, 2001))` recomputado
  no output;
- (d) os 66 valores de `div` em `p = 7` e os 66 em `p = 11` contra a tabela 5.1 de
  `research/tarefas/T-083/outbox/resultado.md` (colunas de divergencias absolutas, quarta e
  quinta posicao de cada linha), e os `estouro` contra a coluna de estouros da mesma tabela.

As celulas (a) e (b) sao a unica ancora INDEPENDENTE que existe para estes numeros: `RC-T-086-r2`
as recomputou por terceira via e nao so releu a entrega. A celula (d) e ancora de execucao
unica — `RC-T-086-r2` achado 1 mede que `RC-T-083` NAO executou `enumeracao-mutantes.py`, entao
a tabela 5.1 e uma corrida so, e reproduzi-la e conferencia contra si mesma de outra sessao,
nao segunda via. Declare essa diferenca de forca ao lado do placar; nao publique "66 de 66
conferem" como se fosse validacao independente.

LIMITE DO ANCORAMENTO, e ele e obrigatorio no texto (papel §3, `OP-447`). `div` e `estouro`
sao grandezas ANTIGAS, publicadas por `T-083`. `suporte_dif` e grandeza NOVA: nenhuma tarefa
desta linha a mediu para o catalogo inteiro — `T-086` a mediu so para `E10`. Reproduzir os 66
`div` NAO valida o contador de suporte, porque existe perturbacao que move `suporte_dif` e
deixa `div` fixo (trocar QUAIS pares divergem, preservando QUANTOS). Por isso o contador de
suporte precisa de portao proprio, com os dois sinais:

- controle NEGATIVO: `E10`, `suporte_dif = 0` nos dois primos (celulas (a) e (b));
- controle POSITIVO: ao menos um mutante que o mecanismo obriga a mover o suporte, escolhido
  e nomeado ANTES de rodar, com a razao aritmetica escrita. `E2` (`if val > 0`) e `E4`
  (`if val < p`) mudam o ramo que incrementa `carries` em pares onde o original nao
  incrementa nenhuma vez, logo levam `a = 0` a `M > 0`; `C2` (`carry = 0`) e candidato mais
  fraco e nao serve sozinho. Um contador que devolve `suporte_dif = 0` para TODOS os mutantes
  esta quebrado, e o controle positivo e o unico teste que separa isso de um achado.

`OP-284` esta no bundle porque mede exatamente esta doenca do outro lado: aptidao de controle
positivo hoje se julga por "acusa" e "nao e constante", e falta a TAXA. Um controle que
dispara em 100% dos pares prova pouco. Reporte a taxa do seu controle positivo.

CUSTO, e como reporta-lo. NAO modele o custo pelo laco original: `OP-300` mede que fazer isso
subestimou `T-083` por 2,77x, porque a populacao contem programas que nao terminam e o
original nunca esta nessa fracao. A base honesta e a medicao de `T-083` secao 9: passada
principal de 66 mutantes mais o lado (A) sobre 1.982.700 pares nos CINCO primos em 1.379,5 s,
Python 3.14.7, maquina unica. Esta tarefa usa DOIS dos cinco primos, e os primos que ela
descarta contem os estouros mais caros (`p = 2` tem 12 mutantes nao terminantes contra 6 em
`p = 7` e `p = 11`), portanto 2/5 de 1.379,5 s, ou 552 s, e TETO e nao estimativa central. Se
a corrida passar de 1.379,5 s, pare e procure erro de implementacao antes de documentar
(papel §5). Publique, junto do tempo de parede: o estado da maquina no instante da medicao
(percentual de CPU e memoria livre) e a razao `segundos_cpu_somada / segundos_parede` — tempo
de parede de outra sessao nao e denominador nesta maquina, que roda tres agendas concorrentes
(`OP-440`, papel §5). O tempo NAO e condicao de aprovacao do portao de calibracao; ele e
numero informativo reportado a parte (papel §0.4).

COMO ESCREVER O PROGRAMA. Escreva um programa novo em `outbox/codigo/` e IMPORTE o catalogo
da copia congelada em `bundle/arquivos/research/tarefas/T-083/outbox/enumeracao-mutantes.py`
— o arquivo tem guarda `if __name__ == "__main__"`, entao importa-lo nao dispara a passada de
23 minutos. Importar, e nao transcrever, e o que impede erro de copia nas 66 definicoes.
Reaproveite `val_de_inteiro`, `original` e `CATALOGO` de la; o contador de suporte e o laco de
duas colunas sao seus. `math.comb(n,k)` e caro e deve ser computado UMA vez por par e
reaproveitado pelos dois primos, como faz `passada_principal` de
`verificacao-kummer-estendida.py`, que esta no bundle como referencia de forma. Publique o
comando exato que gerou cada numero, no cabecalho do proprio fonte (papel §6), e grave a
tabela por mutante em `outbox/tabelas/` alem de no `resultado.md`.

CONTROLES DO PAPEL §4, aplicabilidade declarada. Esta medicao e ENUMERACAO EXAUSTIVA E
DETERMINISTICA sobre 1.982.700 pares por primo, sem amostragem, sem seed e sem dado
sintetico: `shuffle`, `jitter` e sensibilidade a binning nao se aplicam, e o piso de 20 seeds
nao se aplica. Diga isso explicitamente na entrega, com a razao, em vez de omitir a secao.

PROIBIDO nesta tarefa: promover claim; escrever fora de `research/tarefas/T-109/outbox/`;
escrever em `fontes-legadas/`; editar `tarefa.md`, `T-083`, `T-086`, os pareceres ou as
oportunidades congeladas; reescrever o criterio de morte; escolher uma das duas leituras sem
publicar a outra; contar mutante nao terminante como divergente ou como visivel sem a coluna
`estouro` ao lado; declarar "66 de 66 conferem" como validacao independente; ler o
repositorio depois que este bundle for congelado.

CRITERIO DE ACEITACAO. `outbox/resultado.md` entrega: (1) o portao de calibracao impresso
antes do resultado, com as celulas (a) a (d) e o placar; (2) a tabela por mutante e por primo
com `pares`, `div`, `sobe`, `desce`, `suporte_dif`, `estouro`; (3) a contagem por classe N, 0,
I e V somando 66; (4) o tamanho da classe I e o tamanho da classe I sem `E10` lado a lado, e o
veredito sob cada uma das duas leituras; (5) o limite do ancoramento escrito (o que a tabela
5.1 valida e o que ela nao valida), e o controle positivo do contador de suporte com a taxa
dele; (6) tempo de parede, estado da maquina e a razao cpu/parede, fora do portao; (7) estado
de execucao (`passou`, `falhou`, `inconclusivo` ou `erro`) e rigor R0-R4, sem promover; (8) a
resposta de transferencia do papel §8. Se a classe I tiver membros alem de `E10`, o resultado
e a contagem e a lista, nao a afirmacao de que "o comparador de suporte e cego a uma familia"
— essa e a leitura, e quem julga merito e o `revisor-critico`.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
