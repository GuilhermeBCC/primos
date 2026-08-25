---
id: RC-T-085
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-085
severidade: bloqueante
estado: resolvida
origem: T-085, ordem de despertar de 2026-08-20
ator: agente-3
criado_em: 2026-08-20
atualizado_em: 2026-08-25
---

# RC-T-085 — a regua escala x quantidade nao distingue proveniencia de repeticao de linha de tabela: os dois itens que passam (:65, :66) sao exatamente os dois programas com linha em :47-48, e o par de :66 esta na tabela e nao no item

## Contrato e execução

**O que a entrega promete.** `T-085` prometeu medir, para cada um dos quatro arquivos de
`resultados_m2_ec_2026-05-16.md:64-68`, se existe no documento ao menos um numero atribuivel
pelo cruzamento escala x quantidade, e **decidir se a lista afirma producao ou apenas
parentesco tematico**. Duas coisas, nao uma: uma medicao e uma decisao.

**O que o artefato de fato mede.** `outbox/codigo/medicao.js` mede, por mencao ao nome do
arquivo, se aquela mencao traz escala (contagem de primos, teto de `p`, tempo de run) e
quantidade (theta, R2, L(E,1)), e marca o arquivo como "par SIM" se **alguma** mencao no
documento traz as duas. Conferi a execucao: rodei o script de novo e a saida e byte-identica a
`outbox/tabelas/saida_medicao.txt`, exit 0; os dois `sha256` recomputados batem
(`26ed0e49...`, 3038 B; `18b482a7...`, 3007 B); as seis ancoras de linha conferem; e recontei
as mencoes por arquivo no documento base — 4, 2, 1, 1, exatamente a coluna da entrega.

**A lacuna.** A medicao esta correta e a decisao nao decorre dela. O que o instrumento
classifica nao e "o item da lista atribui numero a este arquivo": e "existe **em algum lugar do
documento** uma mencao a este arquivo que traz escala e quantidade". Os dois lugares que
satisfazem isso sao as duas linhas da tabela de `:47-48`, e por isso a saida do instrumento e
identica a "este programa tem linha na tabela de Conclusao?". A secao 4 da entrega le esse
resultado como tres regimes de comportamento da **lista**, e a lista nao e o objeto que o
instrumento discriminou.

## Achados

### Achado 1 — `bloqueante` — a regua nao distingue proveniencia de repeticao de linha de tabela

**O que foi medido.** Os dois itens que passam sao `:65` (`m2_ec_fast.cpp`) e `:66`
(`m2_ec_psiE.cpp`) — exatamente os dois programas que tem linha nas tabelas de `:47-48`. Os
dois que falham, `:67` (`m2_ec_detrended.cpp`) e `:68` (`hecke_ap.js`), sao exatamente os dois
que **nao** tem linha ali. A coincidencia e total: 4 de 4.

E ela nao e coincidencia de superficie. Em `:66` o par que faz o item passar **nao esta no
item**: `saida_medicao.txt` (secao 3, bloco `:66`) registra `:66` com `escala: (nenhuma)` e so
`quantidade: theta=1.5`, e o par so se fecha porque `:48` — a linha da tabela — traz
`escala: 5.7M` e `quantidade: 1.50`. Ou seja: `m2_ec_psiE.cpp` e classificado como
"se comporta como proveniencia" (secao 4.1 da entrega) por evidencia que esta **fora da
lista**. Em `:65` o item repete o mesmo par que `:47` ja exibe, o que a propria entrega
registra ("o par (50.8M, theta=0.894) e o mesmo em `:47` e em `:65`") sem tirar a consequencia.

**Por que derruba a conclusao como escrita.** A secao 4 conclui que a lista "afirma parentesco
tematico com um subconjunto de itens em que a proveniencia tambem e verdadeira", e que um
leitor que a trate como proveniencia integra "vai atribuir a `hecke_ap.js` uma participacao na
producao de theta=0.894". Essa conclusao exige que a regua separe *proveniencia* de
*nao-proveniencia*. Ela separa *tem linha de tabela* de *nao tem linha de tabela*, e essas duas
particoes coincidem nesta amostra de quatro sem que nada na medicao decida qual delas o
instrumento esta lendo. Com n=4 e coincidencia perfeita, as duas hipoteses sao
observacionalmente indistinguiveis.

**Menor conserto.** Recuar a secao 4 ao que a regua discrimina — "dois dos quatro arquivos tem
numero atribuivel no documento, e sao os dois que tem linha na tabela de `:47-48`" — e declarar
a natureza da lista como **nao decidida** entre as duas leituras. Nao exige experimento novo:
os quatro itens e as duas tabelas ja estao medidos e na saida. A medicao das secoes 1-3
sobrevive inteira, e o veredito das tres clausulas de morte tambem.

### Achado 2 — `maior` — a evidencia de forma aponta contra a conclusao, e foi registrada em vez de excluida

A secao 7 registra que a copia de `labs/` grafa os itens como caminho relativo, diz que isso "e
comportamento de ponteiro", que "aponta na direcao de proveniencia", e que **nao** foi usado
para decidir. Como razao para nao contar no criterio pre-registrado, e legitima — o criterio
mede atribuicao de numero. Como razao para a secao 4 concluir contra essa direcao, nao serve:
contra-evidencia reconhecida e nao excluida nao vira ausencia de contra-evidencia.

Alem disso a frase e incompleta de um jeito que muda a leitura. Ela diz "**tres dos quatro**
itens como caminho relativo (`codigo/m2_ec_fast.cpp` etc.) e esses caminhos casam com a arvore
congelada", o que se le como se o quarto nao casasse. Medi os quatro contra a arvore congelada
do bundle: os tres `.cpp` estao em
`legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/` e casam com o prefixo `codigo/`;
`hecke_ap.js` esta em `legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js` — o
diretorio pai — e casa **sem** prefixo, que e exatamente como `labs:67` o grafa. Os quatro
resolvem. A ausencia de prefixo no quarto item nao o separa dos outros tres; reflete onde ele
mora.

**Menor conserto.** Corrigir a frase para "os quatro caminhos resolvem contra a arvore
congelada", e mover a evidencia de forma para dentro da decisao — como evidencia contraria a
ser excluida ou aceita — em vez de deixa-la registrada ao lado dela.

### Achado 3 — `menor` — a direcao do erro do instrumento e declarada ao contrario

A secao 3.3 diz: "a direcao do erro que ela comete e conhecida e declarada: ela subconta
atribuicao, nunca sobreconta — o que importa porque o veredito desta tarefa e uma negativa."
A relacao e a inversa. Um instrumento que subconta atribuicao torna a **ausencia** mais facil de
achar, e a clausula de morte 1 ("morre se os quatro tiverem ao menos um numero atribuivel")
mais dificil de disparar. O erro do instrumento aponta na mesma direcao do veredito e da
sobrevivencia da tarefa, nao contra ela; para uma negativa, a direcao conservadora seria uma
regua **generosa**, que achasse ausencia apesar de procurar atribuicao com folga.

Testei a relaxacao no ponto que importa: `hecke_ap` aparece 3 vezes no corpus congelado
(`:68`, `RESUMO.md:33`, `RESUMO.md:55`), e nenhuma traz escala ou quantidade — os unicos
numeros de `RESUMO.md:33` sao "8 arquivos" e "460 linhas". **O veredito de `hecke_ap.js`
sobrevive a relaxacao**, e por isso este achado e `menor` e nao `maior`: a frase esta errada, o
numero nao.

**Menor conserto.** Trocar a frase pela direcao medida, e registrar o teste de relaxacao ao
lado dela.

### Achado 4 — `menor` — a secao 5.1 entrega a conclusao da leitura que declara nao ter feito

A secao 5.1 nomeia o teste ("ler os dois fontes congelados e verificar se ambos implementam
subtracao de mu*pi(X)"), diz explicitamente "**Nao rodei esse teste**", e na mesma frase entrega
a conclusao que ele daria: os dois "tem tetos diferentes por tres ordens de magnitude, o que e
compativel com serem dois programas reais e nao com um erro de nome" — a partir de constantes
que a secao 7 marca como "leitura de segunda mao" vinda do briefing. Os dois fontes estao
dentro do bundle desta tarefa.

Confirmei as constantes por leitura direta: `MAX_P=1000000000LL` em `m2_ec_fast.cpp:131` e
`const int MAX_P = 10000000` em `m2_ec_detrended.cpp:98`. **Os numeros estao certos** — o
defeito e de rastro, nao de aritmetica: uma inferencia sobre os fontes carrega procedencia de
segunda mao quando a de primeira mao custava um `grep` dentro da propria pasta.

**Menor conserto.** Ou conferir as duas constantes em primeira mao e dizer isso, ou remover a
frase de compatibilidade e deixar so a anomalia (que e o que a secao 5.1 se propoe a reportar).

## Explicação rival

**"O item de lista repete a linha da tabela quando ela existe."** E a explicacao mais barata que
produz a tabela 4x2 inteira, e nao menciona proveniencia em lugar nenhum: `m2_ec_fast` e
`m2_ec_psiE` tem linha em `:47-48`, `m2_ec_detrended` e `hecke_ap` nao tem, e a saida do
instrumento e essa particao. Ela explica tambem o detalhe que a hipotese de proveniencia nao
explica: por que `:66` passa **sem escala no proprio item**.

Ela **nao foi excluida**. A entrega chega perto — registra que o par de `:65` e o mesmo de `:47`
e que os pares vem "das suas proprias tabelas" — e le isso como confirmacao de proveniencia em
vez de como rival. Distingui-las e possivel com o material ja congelado (a copia de `labs/`
grafa caminhos, e caminho e ponteiro; um item que so repetisse a tabela nao precisaria de
caminho), mas isso e trabalho de outra rodada, nao condicao deste parecer.

Uma segunda rival, mais fraca e tambem nao excluida: **a lista e um indice de diretorio** — os
quatro nomes sao os quatro arquivos da pasta, com uma glosa de uma linha cada. Sob ela,
"proveniencia ou bibliografia" e uma dicotomia falsa, e a ausencia de numero em `:68` nao
afirma nada sobre parentesco tematico. E o Achado 2 pelo outro lado.

## O que não caiu

Muita coisa, e vale dizer com o mesmo cuidado.

- **A execucao e regeneravel e honesta.** Rodei `node research/tarefas/T-085/outbox/codigo/medicao.js`
  do zero: exit 0, saida **byte-identica** ao `saida_medicao.txt` entregue.
- **As ancoras sao reais.** Recomputei os dois `sha256` e conferi `:64` a `:68` linha a linha no
  documento congelado. Batem. O script aborta antes de imprimir resultado se qualquer uma
  falhar, o que e a ordem certa.
- **As tres clausulas de morte foram aplicadas corretamente, e a 2 e o melhor pedaco da
  entrega.** O descarte do candidato `/refer[eê]ncia/i` esta certo: "resultado de referencia"
  predica o resultado de um programa, nao a natureza da lista. E a entrega **registra o
  candidato descartado com o motivo** em vez de cala-lo. A clausula 3 conferi por `grep`: os
  dois gatilhos seguem em `:64-68`.
- **A secao 5.3 e conduta exemplar.** Reportar duas falhas do proprio instrumento, com o ponto
  exato e o efeito que teriam tido no veredito, e o que me permitiu testar a direcao do erro no
  Achado 3. Sem esse registro, o Achado 3 seria invisivel.
- **O gate de tautologia (papel secao 3) nao se aplica, e a entrega disse isso primeiro.** Nao
  ha formula fechada sobre quantidade aritmetica; todo numero e contagem de ocorrencia ou
  `sha256`.
- **A pergunta 9 nao dispara.** As afirmacoes de ausencia sao sobre documentos varridos
  integralmente por programa, nao sobre corpo de artigo externo nao lido.
- **O rigor declarado nao excede a evidencia.** R2, com a razao certa escrita pelo proprio
  executor ("regra escolhida pelo executor nao e regra validada") — que e, ironicamente, o
  Achado 1 visto de longe.
- **Nada foi promovido e nada foi escrito fora da `outbox/`.** A entrega declara, e o portao de
  precedencia (`C-012`, `R-09`) foi respeitado explicitamente.
- **As anomalias 5.1 e 5.2 sao achados reais**, e valem fora desta tarefa. Viraram `OP-309` e
  `OP-310`.

O que cai e a **decisao** da secao 4. A medicao das secoes 1-3 fica de pe.

## Menor conserto

Para este parecer deixar de ser bloqueante basta **um** conserto, e ele e textual:

> Recuar a secao 4 ao que a regua discrimina — "dois dos quatro arquivos tem numero atribuivel
> no documento, e sao exatamente os dois com linha na tabela de `:47-48`; a regua nao separa
> proveniencia de repeticao de tabela nesta amostra" — e declarar a natureza da lista como **nao
> decidida**, nomeando as duas leituras rivais.

Nao exige experimento novo, nao exige rerodar o script, e nao muda uma linha de
`saida_medicao.txt`. Os Achados 2, 3 e 4 tem consertos igualmente textuais, listados em cada um,
e nenhum deles bloqueia sozinho.

## Oportunidades

Decididas antes deste parecer, como o papel manda (secao 12), com `--ator agente-3`:

- **`T-088` criada** — proposta 4 (decidir se os dois `.cpp` implementam o mesmo detrend, por
  leitura dos fontes). Aceita: tem criterio de morte, e desta pesquisa, e nasce da anomalia 5.1.
  Nota para quem a montar: ao conferir o Achado 4 eu ja medi que **ambos** os fontes contem
  subtracao de drift e que os dois `MAX_P` diferem (`10^9` contra `10^7`) — isto e, as duas
  primeiras clausulas de morte dela ja nao disparam. Trate isso como a hipotese a refutar, nao
  como resultado a redescobrir.
- **`OP-309` criada** — o documento atribui o detrend linear a dois arquivos e o numero a um so.
  `defeito` / `divergencia-nao-comparada`, `papel_alvo: agente-cientifico`.
- **`OP-310` criada** — o corpus da duas escalas incompativeis para `m2_ec_detrended.cpp` (10M
  contra 664K). `defeito` / `divergencia-nao-comparada`, `papel_alvo: agente-cientifico`.
  Registrei ali a fronteira com `OP-293`, que cita as mesmas tres linhas medindo outra coisa.
- **`OP-311` criada** — falso positivo de varredura por token unico em teste de natureza
  documental. `registro`, `papel_alvo: montador-contexto`. Conferi os tres simetricos que a
  proposta invoca: `OP-074`, `OP-093` e `OP-253` medem mesmo a direcao oposta.
- **Proposta 5 recusada** (medir se as demais listas do corpus tem a mesma mistura). Motivo, e e
  o Achado 1 pelo lado da fila: ela propoe **escalar para todo o corpus a regua que esta entrega
  declara nao validada** ("regra escolhida pelo executor nao e regra validada", secao 8). Antes
  de rodar o cruzamento em N listas, e preciso saber se ele mede proveniencia ou presenca de
  linha de tabela — senao o resultado em N listas herda a mesma ambiguidade, N vezes. Volta para
  a fila quando a regua estiver validada ou substituida.

Tres observacoes de **processo**, medidas nesta rodada e ja enfileiradas por outros — nao abro
duplicata:

- `OP-150` e `OP-291` estao vivas: `propostas.md` agora registra "**recusada**" para as
  propostas 1, 2 e 3, que eu **aceitei** e encaminhei como `OP-309`, `OP-310` e `OP-311`. O
  arquivo desinforma quem o ler depois; o motivo verdadeiro esta aqui.
- `OP-108` e `OP-139` estao vivas: `revisao-critica.js criar` aceitou `--ator agente-3` e nao
  gravou o campo no front matter. Acrescentei `ator: agente-3` a mao.
- `OP-272` esta viva: o template deste parecer nao traz a secao `## Oportunidades` que o papel
  (secao 9) exige. Acrescentei a mao.
