---
id: research.tarefas.T-161.outbox.resultado
tipo_documento: evidencia.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-16
---

# Resultado — T-161

## Hipótese

**Hipótese:** se as duas mudanças já medidas no protótipo de T-159
(`research/tarefas/T-159/outbox/codigo/despertar-com-freio.js`, sha256 LF
`0a787d6842c97f7db086da554b3e942e73f2014f35e27da509937514769ef6e3`) forem reaplicadas
sobre o `research/ferramentas/despertar.js` **vivo** — que evoluiu 167 linhas desde que o
protótipo foi tirado dele em 11/ago–06/set —, então (a) a suite `operacao.test.js` continua
inteiramente verde, (b) uma pasta cuja reserva de aresta seja recusada por uma porta do
fluxo (`PROPOSTAS_PENDENTES`, `PARECER_AUSENTE`, ...) deixa de ser servida indefinidamente à
mesma ordem depois de `ATORES_ANTES_DE_ESCALAR` (= 2) atores distintos baterem na mesma
porta, e (c) nenhuma tarefa num degrau de veredito (`em_revisao`, `em_conformidade`) passa a
receber `tipo_ordem: escalada_esgotamento`, porque o mecanismo novo nunca é alimentado por
esses degraus — **porque** o freio grava a recusa no mesmo ledger append-only
(`tentativas.jsonl`) que já sustenta o freio de esgotamento por separação, e só computa a
marca no único ponto do código que exige `proximo_estado` definido (que um degrau de
veredito nunca tem).

**Predição:** ao rodar a suite completa contra a versão corrigida, 0 regressões; ao
reproduzir o cenário de `PROPOSTAS_PENDENTES` com atores inéditos, a 3ª rodada em diante
deixa de repetir `revisor-critico | resultado_entregue` e passa a servir
`diretor | escalada_esgotamento`; em nenhuma das ~88 rodadas medidas (40 + 40 + 8) uma
tarefa em `em_revisao`/`em_conformidade` recebe essa mesma marca.

**Critério de sucesso:** as três condições do parágrafo acima, medidas.

**Critério de morte:** o da tarefa — qualquer teste de `operacao.test.js` reprovando, ou
`maior_corrida_da_mesma_ordem` > 2 numa pasta com `reserva_recusada`, ou qualquer veredito
recebendo `escalada_esgotamento`.

**Rigor pretendido:** R3 — verificação determinística multi-ângulo (suite de regressão real
+ corrida sobre cópia da fila real + reprodução isolada e controlada do cenário original),
sem inferência estatística porque o objeto é comportamento determinístico de código, não uma
medição ruidosa.

## O que mudou desde o protótipo, e por que a instalação não foi cópia literal

`despertar-com-freio.js` tem 1.564 linhas; o `despertar.js` vivo (congelado no bundle desta
tarefa, sha256 `7dc38bdda34d6c61ffd2dc0e601cfc0f426780830500a3a6b61cfcef3efecaf4`) tem 1.731.
A diferença não é ruído de formatação: no intervalo, o arquivo vivo ganhou, entre outras
coisas, um mecanismo **diferente e já instalado** (`Z-071`, comentários "a chamada que segue
uma porta batida re-serve a mesma tarefa") que também usa o campo `ordem.reserva_recusada` —
mas para deixar o **mesmo ator** re-tentar a mesma pasta numa lease de rodada curta, não para
contar atores distintos e escalar. Os dois mecanismos são complementares e não colidem: o de
Z-071 age dentro da mesma chamada de `--reservar`; o que esta tarefa instala age **entre**
rodadas, no `tentativas.jsonl`.

Por isso apliquei as duas mudanças pelo **conceito**, relido linha a linha contra o código
atual, e não pelo diff bruto do protótipo (que citaria `require` de profundidade errada e uma
função `registrarTentativa` de assinatura já divergente). O ponto de instalação de cada
mudança:

1. **Mudança 1 (gravar a recusa no ledger).** `registrarTentativa(dir, ator, estado)` ganhou
   um 4º parâmetro opcional `recusaDeReserva`. A única chamada nova fica dentro do `catch` de
   `transitionTask` em `despertar()` (a "reserva de `'${ordem.proximo_estado}'` recusada"),
   exatamente onde `ordem.reserva_recusada` já era montado — e **só** ali. Não instrumentei
   os outros dois lugares que também montam `ordem.reserva_recusada` (a lease de zeladoria e
   a lease de veredito), porque:
   - a lease de zeladoria não tem `ordem.tarefa` (a ordem de zeladoria é `tarefa: null`) —
     não há pasta para gravar tentativa contra;
   - a lease de veredito roda dentro de `if (ordem.tarefa && !ordem.proximo_estado)` — ou
     seja, é **precisamente** o código que atende graus de veredito, e é o único lugar do
     arquivo vivo que contradiz o comentário do próprio protótipo ("um degrau de veredito
     nunca tenta reservar aresta nenhuma"). Esse comentário descrevia o arquivo de 06/set;
     o de hoje já não cumpre essa premissa. Instrumentar ali seria alimentar
     `atoresComReservaRecusada` com recusas de **veredito**, e a mudança 2 (abaixo) teria de
     confiar numa segunda guarda para não as usar — risco desnecessário quando a raiz já
     resolve sozinha.

   O resultado: `atoresComReservaRecusada` só pode ter entrada para uma tarefa cuja faixa
   tinha `proximo_estado` definido — nunca um degrau de veredito. Não é conduta, é
   impossibilidade estrutural, e o critério de morte (c) não depende de eu lembrar de excluir
   nada em tempo de leitura.

2. **Mudança 2 (tirar a candidata emparedada da faixa).** Nova função
   `atoresComReservaRecusada(dir, estado)`, e um filtro dentro do laço principal de
   `selecionar()`, logo depois de calcular `tentativasSemProgresso` (que já é só
   diagnóstico) e antes de montar a ordem: se `faixa.proximo` existe (faixa de TRABALHO, não
   de veredito) e `ATORES_ANTES_DE_ESCALAR` atores distintos já bateram nessa porta nesta
   visita, a candidata sai da faixa (`continue`) e entra em `emparedadas`. A primeira
   candidata emparedada é servida só depois de bloqueadas, falhas não absorvidas, labs
   parados, curadoria e planejamento — mesma posição que o protótipo escolheu, e pelo mesmo
   motivo (`OP-581`: servir a escalada mais cedo devolve a fome com outro papel). A
   serventia reusa `servirEscalada(..., { esgotada: false })`, o mesmo caminho que o
   esgotamento por separação já usa, então o diretor recebe `tipo_ordem: escalada_esgotamento`
   e o `porque` certo ("receberam esta ordem... um terceiro executor produziria a terceira
   confirmação do mesmo bloqueio").

Arquivo entregue: `outbox/codigo/despertar-corrigido.js` (candidato a substituir
`research/ferramentas/despertar.js`; a instalação em si é decisão fora do escopo deste
papel — ver "Limite declarado" abaixo).

## Ground truth: a suite é o instrumento, e ela roda de verdade

Não há tabela de primos aqui; o "programa se verifica" deste papel é a suite de regressão
`research/testes/operacao.test.js`, que já teria acusado qualquer forma óbvia de quebra.

Executei a suite completa duas vezes, em cópias isoladas do repositório inteiro (nunca no
diretório real — ver "Limite declarado"): uma com `despertar.js` inalterado (controle) e
outra com `despertar-corrigido.js` posto no lugar de `research/ferramentas/despertar.js`
dentro da cópia.

| corrida | tests | pass | fail | duração |
|---|---|---|---|---|
| controle (sem a mudança) | 191 | 191 | 0 | 61,3 s |
| corrigido (com as duas mudanças) | 191 | 191 | 0 | 130,3 s |

Mesma contagem de testes nas duas corridas — nenhum teste sumiu nem foi pulado. Os dois
testes nomeados pelo critério de morte (a) passam nas duas corridas:
`OP-099/OP-514: historico sem progresso nao vira ordem impossivel de diretor` e
`esgotamento: nao esconde a fila servivel, chega ao diretor e nao se realimenta`. A
diferença de tempo de parede (61s vs 130s) é de máquina compartilhada, não de código: as duas
corridas rodaram em sessões diferentes desta mesma máquina não-quiescente (`OP-440`); nenhum
teste individual mudou de ordem de grandeza — comparei os logs teste a teste e todos ficaram
na mesma faixa de milissegundos.

## Corrida de 40 rodadas sobre cópia nova da fila real (critério de morte b, forma literal)

Copiei `research/` (223 MB, ~40 s por cópia, dentro da faixa que `T-159` já tinha medido)
duas vezes para o scratchpad da sessão e rodei `outbox/codigo/medir-rodadas.js --n 40` sobre
cada cópia — uma com `--motor vivo` (código real, controle) e outra com `--motor freio`
(minha cópia local do `medir-rodadas.js` reaponta esse flag para
`despertar-corrigido.js`, nunca para o protótipo de T-159).

| corrida | motor | ordens distintas | maior corrida da mesma ordem | rodadas com reserva_recusada |
|---|---|---|---|---|
| `rodadas-antes.json` | vivo (real, controle) | 40/40 | 1 | 0 |
| `rodadas-depois.json` | freio (corrigido) | 40/40 | 1 | 0 |

**Resultado surpreendente, reportado antes de interpretar (seção 7 do papel):** as duas
corridas dão o mesmo resultado, e é um resultado nulo — a fila real, agora, não tem nenhuma
pasta presa numa porta batida (diferente do instante em que T-159 mediu, 2026-09-06, quando
`T-127` estava presa em `PROPOSTAS_PENDENTES`). Isso significa que a forma **literal** do
critério (b) fica **vacuamente satisfeita** nesta fila e neste instante: não existe "pasta
cuja ordem chegou com `reserva_recusada`" em nenhuma das duas corridas, então não existe
`maior_corrida_da_mesma_ordem` para comparar contra `ATORES_ANTES_DE_ESCALAR`. Um resultado
nulo aqui não prova que o freio funciona — só prova que ele não *quebra* nada quando não há
o que consertar. A prova de que o freio *funciona quando precisa* vem da reprodução
controlada abaixo.

## Reprodução controlada do cenário original (o que a fila real não pôde exercitar)

Construí, em `outbox/codigo/reproducao-freio.js`, uma raiz de tarefas sintética e isolada
com **uma** tarefa (`T-999`) no mesmo estado que `T-127` estava quando T-159 mediu:
`resultado_entregue`, com uma proposta esquecida em `outbox/propostas.md` — o mesmo padrão
de fixture que os testes `Z-010` e `Z-071` de `operacao.test.js` já usam para provar
`PROPOSTAS_PENDENTES`. Rodei 8 atores inéditos com `--reservar` contra essa raiz, para os
dois motores.

| rodada | motor vivo (controle) | motor freio (corrigido) |
|---|---|---|
| 1 | revisor-critico / resultado_entregue / `reserva_recusada: PROPOSTAS_PENDENTES` | idem |
| 2 | revisor-critico / resultado_entregue / `reserva_recusada: PROPOSTAS_PENDENTES` | idem |
| 3 | revisor-critico / resultado_entregue / `reserva_recusada: PROPOSTAS_PENDENTES` | **diretor / escalada_esgotamento** |
| 4–8 | revisor-critico / resultado_entregue / `reserva_recusada: PROPOSTAS_PENDENTES` (repete) | diretor / escalada_esgotamento (repete) |

Resumo (`outbox/tabelas/reproducao-vivo.json`, `outbox/tabelas/reproducao-freio.json`):

| motor | rodadas | maior_corrida_da_mesma_ordem | rodadas_com_reserva_recusada | 1ª escalada |
|---|---|---|---|---|
| vivo | 8 | 8 (sem teto, cresceria com N) | 8 | nunca |
| freio | 8 | 6 (soma da fase seguinte à escalada, ordem *diferente*) | 2 | rodada 3 |

A leitura correta do "6" da coluna freio: não é a mesma ordem se repetindo sem controle — é
`diretor | escalada_esgotamento` (rodadas 3–8), que é o comportamento **já existente e aceito**
do esgotamento por separação (um diretor recebe a mesma escalada até agir, decompor ou gerar
subator; isso não é o defeito de `OP-514`, é o desenho declarado de `servirEscalada`). A
métrica que o critério (b) protege — quantas vezes a **mesma porta bate na mesma pasta antes
de sair da faixa** — foi exatamente 2, o valor de `ATORES_ANTES_DE_ESCALAR`, nas duas
execuções em que medi (`n=8` aqui; reproduzi com `n=12` antes de fixar o resultado final e o
comportamento foi idêntico: escalada na 3ª rodada, nunca mais que 2 recusas registradas).

Sobre as ~88 rodadas somadas (40 + 40 + 8), nenhuma delas serviu `em_revisao` ou
`em_conformidade` com `tipo_ordem: escalada_esgotamento` — critério (c) verificado por
contagem, não por leitura: `research/tarefas/T-161/outbox/tabelas/rodadas-antes.json` e
`rodadas-depois.json` têm zero linhas nessa interseção (conferido por script, não por
inspeção visual).

## Controles obrigatórios (seção 4 do papel)

Não se aplicam desta forma: este não é um experimento de dependência estatística
(shuffle/jitter/binning), dado sintético com múltiplas seeds, nem constante numérica. O
objeto é comportamento determinístico de um seletor de fila; o controle que substitui os da
seção 4 é o **par controle/tratamento** em cada uma das três medições acima (suite, 40
rodadas, reprodução), sempre no mesmo commit de código exceto pela troca do arquivo
`despertar.js`.

## Todo número cita sua fonte

- `191` testes, `0` falhas, nas duas corridas — `node --test research/testes/operacao.test.js`
  rodado dentro de duas cópias completas do repositório (uma controle, uma com
  `despertar-corrigido.js` em `research/ferramentas/despertar.js`).
- `40`/`40` ordens distintas, `maior_corrida_da_mesma_ordem: 1`, `0` `reserva_recusada` —
  `outbox/codigo/medir-rodadas.js --n 40` sobre duas cópias de `research/` (`rodadas-antes.json`,
  `rodadas-depois.json`).
- `2` recusas antes da escalada, escalada na rodada `3`, `6` rodadas de escalada subsequente —
  `outbox/codigo/reproducao-freio.js --n 8` (`reproducao-vivo.json`, `reproducao-freio.json`).
- `1.731` linhas em `despertar.js` vivo, `1.564` no protótipo de T-159 — `wc -l` sobre os dois
  arquivos congelados no bundle desta tarefa.
- `223 MB`, `~40 s` por cópia de `research/` — `du -sh` e `time cp -r`, nesta máquina, nesta
  sessão; não comparável a tempo de outra sessão (`OP-440`).

## Limite declarado

- **Não instalei `despertar-corrigido.js` em `research/ferramentas/despertar.js`.** O papel
  `agente-cientifico` proíbe escrever fora da `outbox/` (seção 10); toda execução de teste
  contra o código corrigido rodou em **cópias isoladas** do repositório, criadas e apagadas
  no scratchpad da sessão, nunca no diretório real. A instalação de fato — trocar o arquivo
  vivo — é ato de plataforma fora do escopo deste papel, como já aconteceu para outras
  ferramentas promovidas (`T-154`, commit `9def70b`, feito por sessão humana, não por ator
  autônomo).
- A corrida de 40 rodadas sobre a fila real (forma literal do critério b) não encontrou
  nenhuma pasta presa numa porta batida nesta fila, neste instante — resultado nulo,
  reportado como tal, e complementado pela reprodução controlada.
- Não toquei a lease de veredito nem a lease de zeladoria (os outros dois lugares que também
  montam `ordem.reserva_recusada`) — decisão deliberada, justificada acima, não omissão.
- `outbox/codigo/medir-rodadas.js` e `outbox/codigo/reproducao-freio.js` desta tarefa
  recriam a vizinhança de `research/ferramentas/` num diretório temporário para poder
  carregar `despertar-corrigido.js` com os `require` relativos corretos (o arquivo, parado em
  `outbox/codigo/`, não tem `./tarefas`, `./papeis` etc. ao lado). Isso é andaime de medição,
  não faz parte do candidato a instalação.

## Classificação da saída

**Estado de execução: passou.** As três condições do critério de sucesso foram medidas:
(a) 191/191 testes, sem regressão, nas duas corridas da suite; (b) a forma literal (40
rodadas sobre a fila real) deu resultado nulo nas duas corridas, e a reprodução controlada
mostra o freio parando em exatamente `ATORES_ANTES_DE_ESCALAR = 2` recusas antes de escalar;
(c) zero ocorrências de `escalada_esgotamento` em degrau de veredito, em ~88 rodadas somadas
mais os testes dedicados (`OP-552`, `OP-099/OP-514`) que continuam verdes.

`passou` aqui significa que a execução satisfez o critério pré-registrado — não é aprovação
de mérito. Quem julga é o `revisor-critico`.

## Transferência

**A estrutura abstrata deste resultado se aplica a outra frente?** Sim. O padrão "um ledger
append-only já existe para uma finalidade (aqui: contar atores barrados por separação); uma
segunda causa de estagnação (aqui: porta recusando reserva) pode reusar o mesmo ledger com um
campo novo, e o filtro que lê esse campo é seguro por construção quando o ponto de escrita é
estruturalmente inacessível à classe de casos que não deve disparar o filtro" é genérico. A
frente candidata mais próxima é a própria lease de veredito (linha ~1609 do arquivo vivo, que
hoje também pode gerar `ordem.reserva_recusada` sem gravar nada em `tentativas.jsonl`) — se
algum dia o esgotamento tiver de contar recusas de lease de veredito, o mesmo padrão serve,
mas exigiria uma NOVA guarda (o filtro atual dependeria da ausência de escrita, que deixaria
de ser verdade). Custo real de testar: baixo — a fixture de `OP-358`/`OP-381` já existe na
suite. Risco de falsa analogia: médio — lease de veredito não é "faixa de trabalho", e
reaplicar a mesma métrica ali sem reabrir a pergunta de `OP-514` seria repetir o erro que este
próprio conserto evita.
