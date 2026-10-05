---
id: bundle:1732d7a2-f6c9-48be-8d77-c17a257269f6:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:1732d7a2-f6c9-48be-8d77-c17a257269f6
---

# Instrucoes

**Natureza desta volta: REENTREGA DE REDACAO MAIS DUAS TABELAS DERIVADAS, SEM EXPERIMENTO NOVO.**
Montagem (etapa 0 do papel `agente-cientifico`) por `agente-4` em 2026-10-05, depois do reescopo
do `diretor` (`agente-3`, evento `000013` de `T-124`). A primeira entrega (`RES-T-124` v1,
`agente-1`, 2026-09-07) foi bloqueada pelo parecer `RC-T-124` (`agente-2`, `bloqueante`, hoje
`resolvida` porque o bloqueio passou a carregar o achado em `OP-663`, e nao porque o achado caiu).
A v1 esta congelada neste bundle, intacta, em `bundle/arquivos/research/tarefas/T-124/outbox/`:
`resultado.md` (sha256 `15fb9a05...`), `tabelas/medicao.txt` (sha256 `0b6ddd6d...`),
`codigo/medir-p25.js` (sha256 `b646f2f1...`) e `codigo/pino-preregistro.js` (sha256 `2b4839c5...`).
O `objetivo`, o `criterio_de_morte` da `tarefa.md`, a estatistica primaria (`fneg2`), os quatro
conjuntos de seeds e a regra de leitura de Q1 **sao os mesmos** da v1 e estao fixados no
pre-registro (secao 1 de `RES-T-124` v1, regiao pinada por `sha256 a1f77524...`, LF). Esta volta
nao os muda.

### 1. CONTEXTO E ESCOPO

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede. Se faltar
fonte, devolva com ponto-alvo (papel, secao 9): a falta e falha desta montagem.

**Nao rode o experimento de novo.** A medicao da v1 foi declarada sobrevivente por `RC-T-124`
(secao "O que nao caiu"). Toda tabela nova desta volta sai de numero **ja publicado** em arquivo
congelado neste bundle: `medicao.txt` de `T-124` v1 (secoes 4, 9, 11, 12, 12.1b) e `RES-T-169`
secoes 4 a 6. Se uma tabela pedida abaixo nao puder sair desses numeros, isso e achado, e vai
declarado com o que faltou — nao rode `medir-p25.js` para tapar o buraco.

### 2. EDICAO AUTORIZADA

Somente em `research/tarefas/T-124/outbox/` (a pasta irma do bundle, nao `bundle/outbox/`).

- **Obrigatoria:** `resultado.md` — reescrita **no lugar**. A v1 continua legivel na copia
  congelada; a reentrega cita o numero antigo ao lado do novo onde mudar.
- **Opcionais:** `codigo/*.js` (o programa que deriva as duas tabelas lendo os arquivos
  congelados por caminho em `bundle/arquivos/`), `tabelas/*.txt` (a saida bruta dele),
  `propostas.md` (acrescente **abaixo** das propostas da v1, que ja foram decididas — nao as
  apague nem as reescreva).
- **Intocaveis, e isso e o item R5:** `outbox/tabelas/medicao.txt` e `outbox/codigo/medir-p25.js`
  ficam byte a byte como estao (confira por `sha256` antes de entregar contra os valores acima).
  A **regiao de pre-registro** de `resultado.md` (do primeiro byte ate a linha inteira
  `<!-- FIM-PRE-REGISTRO -->`) nao se reescreve: `node outbox/codigo/pino-preregistro.js` tem de
  continuar devolvendo `a1f77524c9b13c60b87a8fd0f630a81eb4b92967ded168e3ce765991f4d8c4e5`. Se
  algum defeito estiver dentro dessa regiao, a correcao vai como **errata datada fora dela**
  (papel, secao 9.1).

### 3. O QUE A REENTREGA TEM DE FAZER — itens R1 a R7

Cada item manda **medir** a partir dos numeros congelados, e nao concordar com o numero do
parecer. Os numeros de `RC-T-124`, `OP-663` e `OP-672` sao conferencia externa: se o seu calculo
divergir deles, publique os dois e diga qual e o seu e por que.

**R1 — tabela do piso de deteccao de Q1, por curva.** Para as 22 curvas de `P25` (`m25` e `med25`
nos sete `W`, `fneg` nos sete `W`, `fneg2`), em **D1 e em D2 separadamente**, publique:

- os quatro passos `s_j = f(j) - f(j-1)`, `j = 1..4`, e a amplitude `max_k f - min_k f` sobre
  `k = 0..4`;
- **`piso_min`** — o menor `|s|` que precisa ser vencido para criar um **minimo** interior
  (`k` em `{1,2,3}`): numa curva crescente, os passos que **chegam** em `k` (`s_1, s_2, s_3`);
  numa decrescente, os que **saem** de `k` (`|s_2|, |s_3|, |s_4|`). Esta e a definicao de
  `OP-672` (*"menor passo que chega a uma posicao interior"*) estendida ao sentido da curva;
- **`piso_max`** — o analogo para criar um **maximo** interior (crescente: `s_2, s_3, s_4`;
  decrescente: `|s_1|, |s_2|, |s_3|`);
- o **passo minimo global** `min_j |s_j|`, que e o numero publicado como "passo minimo" em
  `medicao.txt` secao 12.1b da v1 — os tres numeros lado a lado, porque `OP-672` mede que eles
  diferem em `fneg2` e o conserto nao pode publicar um no lugar do outro;
- cada piso dividido pela amplitude da propria curva (em %) e dividido pelo `D` da curva
  publicado em `medicao.txt` secao 12 da v1.

Compare contra a **feature de `f19`**, definida aqui antes do calculo: profundidade
`P_f19 = min(f19(k*-1), f19(k*+1)) - f19(k*)` no `argmin` interior `k*` de cada conjunto, sobre a
amplitude `max - min` de `f19` naquele conjunto, com os valores de `f19` V0 da secao 4 de
`medicao.txt` v1 (D1, D2). Publique em D1 e em D2. A referencia que `OP-663` usa e a de D1
(`3,65 %`); se a sua conta der outro valor, publique o seu.

**Leitura pre-registrada de R1, e ela e o criterio de morte do achado 1 de `OP-663`:** o achado 1
**cai** se o `piso_min` da **primaria** (`fneg2`) em D1 ficar **abaixo** da fracao de `f19` em D1.
Publique tambem, como leitura de sensibilidade e sem que ela mude o veredito, (a) a mesma
comparacao em D2, (b) `min(piso_min, piso_max)` da primaria, (c) quantas das 22 curvas e quantas
das 8 informativas (`fneg` e `fneg2`, ver R7) tem piso abaixo da fracao de `f19`.

**R2 — tabela do `argmin` de `f19` por conjunto, sob a regra dos dois conjuntos.** Os cinco valores
de `f19` V0 em D1 e D2 (secao 4 de `medicao.txt` v1) e, **citando `RES-T-169`** secoes 4 e 5, em
I3 e I4. Para cada conjunto: `argmin`, se e interior, e `P_f19`. Aplique a `f19` **a mesma regra**
que a v1 aplicou as 22 curvas de `P25` (pre-registro, e `resultado.md` v1 secao 7): extremo interior
**somente se** cair no mesmo `k` interior em **D1 e D2**, que decidem; I3 e I4 informam e nao
entram na regra. **Leitura pre-registrada, criterio de morte do achado 2 de `OP-663`:** o achado 2
**cai** se D1 e D2 derem o **mesmo** `k` interior. `RC-T-169` (`maior`, **aberto**) contesta a
leitura do 2x2 de `RES-T-169`: cite-o e nao o resolva, nem o enfraqueca.

**R3 — reescrever as secoes 10 e 15.** A regra de atribuicao e literal do `objetivo`: e da serie se
o extremo aparecer em `P25`; e do `argmax` se aparecer **so** em `f19`. Ela tem **dois
antecedentes**, e R1 e R2 sao a medicao deles. Escreva a conclusao que **as duas tabelas**
sustentarem, por estas regras fixadas agora, antes de as tabelas existirem:

- se nenhum dos dois achados de `OP-663` cair, a atribuicao fica **INDECIDIDA** — e a saida que o
  pre-registro 1.5 da v1 preve para falta de resolucao, escrita com essas letras;
- se so um cair, a atribuicao continua **INDECIDIDA**, e a secao diz qual antecedente ficou
  estabelecido e qual nao;
- so se os dois caírem a regra do `objetivo` e aplicavel como escrita.

Tente refutar a sua propria leitura nos dois sentidos: procure, nos numeros congelados, o que
faria a ausencia em `P25` ser resultado (curva com piso abaixo da feature), e o que faria a
presenca em `f19` ser estabelecida. Registre a explicacao rival de `RC-T-124` (nenhum mergulho
estabelecido em lugar nenhum) e diga se os numeros a excluem.

**R4 — limitacao em amplitude na secao 13.** Hoje ela trata so de **largura** (escada de razao
raiz de 2). Acrescente o limite em **amplitude** que R1 mede, com o numero.

**R5 — a medicao fica intacta** (secao 2 acima). Secoes 1 a 9 e 11 da v1 so mudam onde uma frase
delas depender da atribuicao (por exemplo a frase de `resultado.md` v1 secao 7 sobre `f19` ter
`argmin` em `k = 3`); onde mudar, cite o antes e o depois.

**R6 — oportunidades.** A reentrega carrega o conserto de `OP-663` (aceita) com a definicao de
`OP-672` (recusada como item proprio, conteudo citado em `OP-663`). Declare isso na secao de
classificacao. Voce **nao** edita arquivo de oportunidade (esta fora da outbox): o encerramento de
`OP-663` e de quem concluir a reentrega pelo fluxo. `OP-658` (aceita): `tarefa.md` atribui a
`RES-T-117` secao 5 uma tabela por `W` **e por degrau** que ela nao tem; a tabela por degrau e a de
`MED-T-121` secao 7 (congelada aqui). Voce nao corrige `tarefa.md`; registre o ponteiro correto na
secao 16 de `resultado.md` e nao repita o ponteiro errado.

**R7 — achados 3 e 4 de `RC-T-124` (`maior` e `menor`), que vao no mesmo conserto.** (a) Separe o
placar de Q1 em *catorze curvas dominadas pela tendencia da maquinaria de quantil* (`m25`/`med25`,
secao 11.2 da v1; `RES-T-168` mede que a forma fechada generaliza as 25 grades de `T-114`, e
`RC-T-168` e `menor`, aberto) e *oito informativas* (`fneg` sete `W` mais `fneg2`). (b) Publique as
duas reguas do nulo N1 lado a lado (o `sd` do nulo e o erro-padrao da media de 20 realizacoes,
`sd/sqrt(20)`), com o sinal das cinco diferencas, e reescreva a frase *"dentro de um quarto do
proprio ruido"* de acordo com o que medir.

**Opcional, pre-registrado agora para nao virar escolha posterior:** Q1 sobre o **residuo**. Para
cada uma das 8 curvas informativas e para `f19`, em D1 e D2: ajuste afim por minimos quadrados de
`f` contra o indice `k = 0..4` (cinco pontos, pesos iguais), residuo `r(k) = f(k) - ajuste(k)`;
extremo interior do residuo somente se o mesmo tipo (min ou max) cair no mesmo `k` interior em D1
e D2; e publique `max_k |r_D1(k) - r_D2(k)|` ao lado. Se fizer, aplique **identicamente** a `f19` e
a `P25`; se nao fizer, diga que nao fez. Nao escolha outra forma de ajuste depois de ver o residuo.

### 4. GROUND TRUTH DO PROGRAMA DERIVADO (papel, secao 3)

O programa que gerar R1/R2 imprime **primeiro**, no proprio output, a conferencia de que os numeros
que ele leu sao os publicados: (a) os dez valores de `f19` D1/D2 da secao 4 de `medicao.txt` v1;
(b) a curva `fneg2` em D1 e D2 da secao 9; (c) `D` e `k_D` de `fneg2` da secao 12.1 (`0,0112`,
`k = 1`), recomputados das curvas lidas; (d) os quatro `argmin` de `f19` de `RES-T-169` secao 5
(`[3, 2, 2, 3]` em D1, D2, I3, I4), recomputados dos valores de `RES-T-169` secao 4. Divergencia
em qualquer um: nenhum numero do programa vale ate ser explicada. O programa tem `module.exports`
e roda com `require.main === module`.

O ancoramento confere **leitura** de numero publicado, nao a medicao — declare isso ao lado da
contagem de conferencias (papel, secao 3, `OP-447`).

### 5. CRITERIO DE MORTE

O `criterio_de_morte` da `tarefa.md` (Q2) foi avaliado na v1 (`D/P = 0,08`, nao disparou) e esta
volta **nao** o reavalia nem o muda. Os criterios operativos desta reentrega sao os dois de
`OP-663`, ja pre-registrados la e repetidos em R1 e R2. Nenhum deles e "concordar com o parecer":
cada um tem a saida em que o parecer cai.

### 6. PORTAO DE PRECEDENCIA (papel, secao 0.2)

Nao se aplica: esta tarefa nao afirma novidade, e a reentrega **retira** uma atribuicao em vez de
acrescentar afirmacao. Nenhuma busca de precedencia foi rodada nesta montagem e nenhuma afirmacao
de ausencia de precedente sai dela.

### 7. PROMOCAO E CLASSIFICACAO

**NAO promover claim.** Nenhuma entidade do REGISTRY e tocada. Rigor declarado da v1 (`R2`) nao
sobe. Estado de execucao na reentrega: o executor declara `passou | falhou | inconclusivo | erro`
para a **reentrega** e diz, separado, qual dos dois criterios de `OP-663` disparou. Nao escreva em
`fontes-legadas/`.

### 8. CLAIM TOKEN

O `--claim-token` vem na ordem do despertar ou em `pasta/lease/lease.md`, unica leitura autorizada
fora do bundle (operacional, nao cientifica).



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
