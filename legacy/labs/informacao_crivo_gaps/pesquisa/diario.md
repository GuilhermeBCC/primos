# Diario de pesquisa - `ICG`

Registro cronologico das decisoes do diretor neste lab. **O executor nunca escreve aqui.**

## 2026-08-02 — esqueleto criado (nao e ciclo de direcao)

Lab criado e inscrito em 02/ago por instrucao explicita do dono, por outro agente. A pasta
`pesquisa/` ficou **incompleta**: `estado.md` e `propostas/` existiam, mas `diario.md`,
`hipoteses.md`, `avancos.md` e `direcoes.md` estavam ausentes — e o `verificar-loop.js` exige
os quatro, de modo que o **preflight passou a FALHAR para o loop inteiro**, bloqueando todos
os labs, nao so este.

O diretor do ciclo do `SCH` (02/ago) criou os quatro em esqueleto neutro para destravar. **Isto
nao e um ciclo de direcao do `ICG`:** nenhuma tarefa foi delegada, nenhum briefing emitido,
nenhuma decisao cientifica tomada. A primeira tarefa do lab continua sendo a `E1`
(precedencia), como registrado em `estado.md` na inscricao, e ela **pode encerrar o lab**.

Quem estiver conduzindo a inscricao pode sobrescrever estes arquivos a vontade.

## 2026-08-02 — B-001 emitido: precedencia de `mask8`

O preflight obrigatorio passou com o Node 22 (ABI 127), compativel com o modulo
`better-sqlite3` instalado. Foi emitido o briefing bibliografico `B-001`, primeira
acao priorizada pelo estado do lab. A tarefa procura precedente primario exato ou
parcial para informacao de assinatura residual sobre a classe local do proximo
gap; nenhum experimento numerico foi autorizado neste ciclo.

## 2026-08-02 — N-001 processada e H1 fechada

A auditoria de oito fontes encontrou precedente parcial forte, mas nao o
enunciado literal do `B_excesso(mask8)`. A nota foi arquivada como levantamento
concluido, sem proposta numerica: Kim + Hardy--Littlewood/LOS passam a ser
baseline obrigatorio. O ciclo teve ganho por fechar H1 e eliminar a formulacao
ampla como possivel novidade. Proxima acao: `B-002`, hazard/survival verificavel.

## 2026-08-02 — B-002 emitido: hazard informacional

Foi pre-registrada uma exploracao R1 que converte `I(y)` em duas hazards:
Cramer crivado/Mertens e correcao finita de Buchstab. O desenho separa o teto
exato do crivo do regime probabilistico, usa tres janelas, cinco cortes da tabela,
ground truth obrigatorio e Red Team com 20 seeds. Nenhum parametro sera ajustado.

## 2026-08-02 — N-002 processada: Buchstab refutada, método operacional preservado

O runner avaliou 265.776 primos iniciais em três janelas e cinco cortes, com os
quatro ground truths passando. `h_B` não venceu `h_K` de forma robusta: perdeu
nos cortes pequenos e todos os ganhos positivos ficaram dentro dos 20 nulos
pareados. H2a foi arquivada como refutada/pivotar. Sobreviveu o uso conhecido de
`h_K=2^I(y)/ln(n)` sobre sobreviventes: em `10^10,y=30047`, top-1=82,66%,
top-3=99,47%, top-5=99,986%, sem interpretação de novidade.

## 2026-08-02 — N-003 processada: E6 inconclusiva por orçamento

O `C61` revelou-se apenas consolidador; o wrapper correto reutilizou
`C26/C41/C50/C53`. Ground truths até `pi(10^9)` e `pi(300M)` passaram. A
execução literal excedeu 4 GiB; o amostrador exato em dois passes ficou abaixo
do teto, mas cada célula custou 556 s. Apenas `y=47` fechou antes de a projeção
do grid ultrapassar 60 min: `B5=0,543267150`, `B10=0,549352688`. Sem regenerar
`y=11691`, H-A permanece indecidida. A nota foi arquivada ao atingir as duas
tentativas; próximo ciclo é o E7 corrigido. A estrutura de checkpoint/memória
transfere como aplicação de LT-009, mas não exige nova entrada transversal.

## 2026-08-02 — N-004 processada: nenhum residual local primo versus P2

O E7 processou a população completa de 17.181.417 sobreviventes `y`-rough em
`[700M,1B)`. Ground truth, equivalência com `C26`, 3.000 fatorações P2 e todos
os invariantes passaram. `mask8` perdeu de `dead_count` em todos os folds, mas
os 20 embaralhamentos estratificados reproduziram a penalidade: nas dez
combinações de bins/horizonte, o real ficou no range nulo e o maior excesso
absoluto foi `3,6320e-5` bit/candidato, muito abaixo do limiar `0,001`.

H4 foi fechada por critério de morte como apoio exploratório ao baseline, R1.
O ganho do ciclo é uma eliminação: a configuração fina dos resíduos pequenos não
fornece o separador procurado nessa escala. O próximo alvo será uma taxa de
convergência em coorte comum ao variar `y` e escala, ligada explicitamente à
teoria de crivos/paridade. Nenhum claim do `brain/` foi criado ou alterado.

## 2026-08-03 — N-005 processada: origem e limite de `1/ln x`

O ciclo separou a pergunta conceitual em duas camadas. A exclusão por primos até
`sqrt(x)` e Mertens produzem a ordem `1/ln x`, mas o produto marginal converge
para `2e^-gamma` vezes essa escala. Em `10^9`, o produto já deu `1,1225135`
contra o alvo `1,1229190`, enquanto os sobreviventes exatos deram `1,0536565`
e convergem lentamente para 1.

Todos os gates `pi(10^6..10^9)` e as três enumerações diretas passaram. A razão
exato/produto moveu-se de `0,967464` em `10^6` para `0,938658` em `10^9`, na
direção de `e^gamma/2=0,890536`. O resultado foi arquivado como sanity check R1
de teoria conhecida, não prova do PNT.

Red Team: a função de Buchstab em `u=2` organiza a correção, mas usar sua
assintótica nessa borda para provar `pi(x)~x/ln x` seria circular. O passo global
é `psi(x)~x`; RH só controla o erro. Foi detectada uma formulação forte demais em
`brain/shared/teorias/implicacoes_teoria_primos.md` (“Mertens dá exatamente o
PNT”). O lab registrou a inconsistência sem editar o `brain/`.

## 2026-08-03 — B-006 emitido: objeto coletivo e residual pós-Buchstab

O dono pediu que a síntese conceitual não permanecesse apenas no chat e entrasse
na pipeline processável. O preflight oficial passou com Node 22: reindexação,
auditoria, verificação do loop e detector de contradições terminaram sem erros.

Foi pré-registrada H6/E8 e emitido `B-006`. A tarefa separa três camadas que não
podem voltar a ser somadas como evidências independentes: o conjunto clássico de
números `y`-rough `Phi(x,y)`, a correção conhecida de Buchstab entre o período CRT
e a janela, e um possível residual local de `mask8` depois dos nulos. Nenhuma
faixa nova foi autorizada; a execução deve primeiro entregar um instrumento,
faixas limpas e termo explícito sem parâmetro livre. `T-006` ficou pendente para
o executor.

## 2026-08-04 — correcao operacional: `T-006` suspensa pelo Artigo 7.6

A pendencia `P-017` ja exigia decisao explicita do usuario, mas o estado a
declarava nao bloqueante e mantinha `T-006` pendente. Isso contradizia o Artigo
7.6. A tarefa foi marcada `bloqueada`, sem inicio e sem consumo de tentativa ou
ciclo executado. O diretor deve revalidar o escopo somente apos a decisao do
usuario.
