---
id: OP-337
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-068 (agente-2, montador-contexto)
papel_alvo: planejador
criado_em: 2026-08-21
atualizado_em: 2026-08-31
---

# OP-337 — o braco 2 do criterio de morte de T-068 mede "6 horas de CPU" e a unica alavanca medida para caber no orcamento (paralelismo por linha de Pascal, ate 12x, RES-T-067 10.3) empurra a metrica para cima enquanto divide o tempo de parede: as duas leituras dao vereditos opostos perto de 5 h de trabalho serial

## Oportunidade

O braco 2 do criterio de morte de `T-068` — *"falha tambem se a rodada exceder **6 horas de
CPU** sem completar"* — nao diz se `CPU` e tempo de parede de um processo ou soma do tempo de
CPU sobre todos os processos, e as duas leituras divergem por um fator da ordem do numero de
processos, exatamente na alavanca que a propria linhagem de tarefas nomeia como o caminho para
caber no orcamento.

Falseavel: se existir, em `tarefa.md`, no bundle ou na norma, uma definicao operacional de
*"horas de CPU"* que fixe uma das duas leituras, este achado morre.

## Por que vale

**Medido na montagem de `T-068` (2026-08-21), a partir de numeros de terceiros.**

O criterio de morte foi herdado literal da terceira proposta de `PROP-T-067` e congelado em
`research/tarefas/T-068/tarefa.md`. O ponto alvo (`p=13, m=4`, `407 879 641` coeficientes por
fatoracao literal) tem as seguintes medicoes publicadas, todas **single-thread**:

| ancora | fonte | tempo serial estimado | horas |
|---|---|---:|---:|
| taxa em `N=14641` | `RES-T-065` 5.3 (`870,1 s`) | 3 311 s | 0,92 |
| taxa em `N=14641` | `RES-T-067` 7.1 (`954,2 s`) | 3 632 s | 1,01 |
| piso declarado | `RES-T-067` 10.3 | 5 052 s | 1,40 |
| extrapolacao pelo expoente da propria serie (`N^-1,06`) | `RES-T-067` 10.1 | 8 862 s | 2,46 |
| se a taxa cair com o quadrado do numero de bits | leitura da montagem | 12 589 s | 3,50 |
| **limite inferior observado** | `RES-T-067` 10.4 (interrompida sem concluir) | **> 5 490 s** | **> 1,52** |

E a alavanca, nomeada pela mesma entrega: `RES-T-067` secao 10.3 registra que o paralelismo por
linha de Pascal *"e real e daria no maximo 12x nesta maquina"* e que **nunca foi medido** — o
nivel A rodou em 1 thread nas duas entregas anteriores.

**O efeito, e ele e o veredito.** Sob a leitura (a) — parede de um processo, onde CPU e parede
coincidem — o paralelismo so ajuda. Sob a leitura (b) — `user + sys` somados, que e o que `time`
reporta — o paralelismo **nao** reduz o numerador: ele o **aumenta** pelo overhead de
particionamento e sincronizacao, enquanto divide a parede por ate 12.

| trabalho serial | leitura (a), 12 proc | leitura (b), 12 proc, +30% de overhead | vereditos |
|---:|---:|---:|---|
| 2,5 h | ~0,21 h de parede: **passa** | ~3,3 h de CPU: **passa** | concordam |
| 3,5 h | ~0,29 h: **passa** | ~4,6 h: **passa** | concordam |
| **5,0 h** | ~0,42 h: **passa** | **~6,5 h: FALHA** | **opostos** |

Na faixa central da montagem (`~2,5 h`) as duas leituras concordam. **Elas divergem perto de
`5 h` de trabalho serial** — e `5 h` esta dentro da faixa que os proprios numeros publicados
admitem, porque o unico dado duro sobre este ponto e *"mais de 1,52 h, sem conclusao"* e a taxa
ainda estava caindo quando a rodada foi interrompida.

**O que se perde ao nao consertar.** Nao e um criterio insatisfazivel — e um criterio que
**penaliza o conserto**. O executor que usar a unica alavanca medida para caber no orcamento
empurra a metrica (b) para cima exatamente na rodada em que a metrica (a) o aprova com folga de
uma ordem de grandeza. Ou ele nao usa a alavanca, e arrisca a rodada; ou usa, e o veredito do
braco 2 passa a depender de quem for revisar ter escolhido a mesma leitura que ele. **Criterio
cujo valor muda conforme a implementacao escolhida nao e falseavel** — e a formulacao e da
segunda proposta de `PROP-T-067`, escrita pelo mesmo executor sobre o criterio de `T-067`, que
foi recusada e virou `OP-193`. O defeito atravessou a fronteira da tarefa e ninguem o pegou.

**Agravante de linhagem.** A metrica errada tem custo assimetrico: `falhou` pelo braco 2 e um
desfecho de execucao que o proprio criterio manda documentar com *"a fracao de linhas de Pascal
concluidas e a taxa medida"*. Um `falhou` disparado por contabilidade de relogio, e nao por
limite fisico, gasta a rodada e nao mede nada novo.

**Mitigacao aplicada em `T-068`, e ela nao substitui o conserto.** O bundle (secao 7) declara as
duas leituras, obriga o executor a **pre-registrar** qual adota antes de qualquer numero medido
— espelhando o que `RES-T-067` secao 12.1 fez com as duas leituras do braco 2 daquela tarefa — e
exige que **os dois relogios** sejam gravados por rodada no `progresso.csv`, para que quem
revisar possa aplicar a outra leitura sem pedir rodada nova. Isso torna o veredito auditavel;
nao torna o criterio univoco.

## Custo estimado

**Muito baixo.** Uma frase no criterio de morte: trocar *"6 horas de CPU"* por *"6 horas de
tempo de parede"* ou por *"6 horas de CPU somadas sobre todos os processos"*, e — se a intencao
era limitar consumo de maquina e nao latencia — declarar o teto de processos junto.

O que **nao** e barato, e por isso esta OP e do `planejador` e nao do montador: o criterio ja
esta congelado em `tarefa.md` e no bundle de `T-068`. Reescreve-lo agora e ato de quem tem
autoridade de reescopo, e reescrever criterio de morte de tarefa ja montada tem o custo de
invalidar o bundle. **A saida provavelmente certa e nao mexer em `T-068`** — a mitigacao do
bundle cobre esta rodada — e sim fixar o vocabulario para as proximas: uma linha em
`planejar.js` ou na norma que produza criterio de tempo sempre com a unidade nomeada.

Ordem de grandeza: paragrafo de norma, mais uma validacao opcional em `planejar.js`.

## Critério de morte

A tarefa derivada **falha** se:

1. for encontrada, em `research/`, definicao operacional vigente de *"horas de CPU"* que fixe uma
   das duas leituras — o defeito seria de leitura do montador, nao do criterio;
2. a divergencia numerica nao reproduzir: medir a rodada de `T-068` em 12 processos e observar
   que `user + sys` fica **igual ou abaixo** do tempo serial de 1 processo, o que significaria
   que o overhead de paralelismo e desprezivel e as duas leituras nunca divergem o bastante para
   trocar o veredito;
3. o conserto proposto (nomear a unidade) produzir criterio que nenhuma implementacao razoavel
   satisfaz, ou que qualquer implementacao satisfaz — trocar ambiguidade por trivialidade;
4. ficar demonstrado que o braco 2 nao decide nada nesta tarefa porque o braco 1 decide antes em
   todo cenario — o que tornaria a ambiguidade inofensiva **nesta** tarefa, sem torna-la
   inofensiva nas proximas.

## Busca de duplicata

| busca | achado |
|---|---|
| `horas de CPU`, `CPU-hora`, `tempo de parede`, `wall`, `paralelismo` em todos os corpos de `research/oportunidades/` | **um unico acerto**: `OP-193` linha 73, que cita *"ordem de horas de CPU pela curva de RES-T-067 secao 10"* de passagem, ao estimar custo. Nao mede a ambiguidade da unidade |
| `criterio de morte` + `insatisfazivel` | `OP-132`, `OP-250`, `OP-254`, `OP-258`, `OP-292`. **Mesma familia, mecanismo diferente**: todas medem criterio que **nao pode disparar** (insatisfazivel por construcao) ou que **e satisfeito por qualquer coisa**. Aqui o criterio pode disparar e e falseavel — o defeito e que ele tem **dois valores** conforme a unidade lida |
| `OP-190` (criterio de morte herdado literal da oportunidade de origem) | **adjacente e relevante**: e o mesmo mecanismo de transmissao — o criterio de `T-068` foi herdado literal da terceira proposta de `PROP-T-067` sem revisao de unidade. Nao e duplicata: `OP-190` e sobre a heranca, esta e sobre o conteudo herdado |
| `OP-167` (criterio de morte de T-062 afirma que a falha derrubaria os...) | sobre o que a falha **estabeleceria**, nao sobre a metrica que a dispara |
| `OP-104` (criterio de morte de bundle mede objeto diferente do que a fonte...) | **mais proxima em forma**: criterio medindo objeto diferente do pretendido. Ali o objeto e outro documento; aqui e a unidade de uma so grandeza. Complementares |
| `unidade`, `metrica`, `ambigu` nos corpos | nenhum acerto sobre unidade de tempo |

Nenhuma cobre: **criterio de tempo cuja unidade nao esta nomeada, e cuja ambiguidade penaliza a
unica alavanca medida para satisfazer o proprio criterio.**

## Decisão

Consertado em 2026-08-31, seguindo exatamente a saída que o próprio achado recomendava: **não
mexi em `T-068`** (bundle já congelado, a mitigação da seção 7 já cobre a rodada corrente) e
fixei o vocabulário para as próximas tarefas.

Adicionei ao item 5 de `research/governanca/papeis/planejador.md` ("O que você escreve"), no
ponto sobre critério de morte, a regra: critério que mede tempo tem de nomear a unidade sem
ambiguidade — parede de um processo ou `user+sys` somado sobre todos os processos — porque as
duas leituras podem divergir por um fator da ordem do número de processos exatamente na faixa
em que paralelizar (a alavanca óbvia para caber no orçamento) empurra uma leitura para baixo e
a outra para cima ao mesmo tempo. O próprio caso de `T-068` (6 horas de CPU, divergência perto
de 5h de trabalho serial) ficou como exemplo. Histórico registrado em
`research/governanca/papeis/planejador.log.md`.

Não fiz a validação opcional em `planejar.js` que o "Custo estimado" também sugeria — o próprio
achado a marca como extra, não como parte do conserto mínimo, e o parágrafo de norma já
resolve o defeito descrito no critério de morte da oportunidade.
