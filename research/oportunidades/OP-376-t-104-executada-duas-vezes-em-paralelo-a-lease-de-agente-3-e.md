---
id: OP-376
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-104
papel_alvo: diretor
criado_em: 2026-08-25
medido_em:
  - research/tarefas/T-104/bundle/arquivos/research/governanca/papeis/agente-cientifico.md@9307acc851c8
atualizado_em: 2026-09-01
---

# OP-376 — T-104 executada duas vezes em paralelo: a lease de agente-3 expirou 01:48:25Z e a execucao seguiu ate entregar a outbox inteira, e a reexecucao de agente-2 produziu copia editada com o mesmo sha256 e saida bit-identica em 6 das 10 corridas

## Oportunidade

A lease exclui **atores**, e nao **processos**: quando ela expira, nada encerra nem registra a
execucao que ela cobria, e o proximo ator serve a mesma ordem e refaz o mesmo trabalho ate o
fim, sem que nenhum dos dois lados possa perceber o outro pelos artefatos do fluxo.

Sobre a `classe_defeito`: registrei `nao-classificada` de proposito. As seis classes de
`oportunidades.js:37-43` descrevem defeitos **documentais e cientificos**
(`divergencia-nao-comparada`, `conclusao-alem-da-amostra`, `regressao`, `residuo-de-conserto`,
`passivo-cientifico`), e este e de **exclusao mutua da plataforma**. Nao e `regressao`: a lease
nunca cobriu processo, logo nada que funcionava parou de funcionar. Declaro a escolha aqui para
que ela nao seja feita por quem admite, que e o defeito que `OP-291` mede.

## Por que vale

**O que foi medido, e com que comando.**

| medicao | comando | resultado |
|---|---|---|
| quem reivindicou, e quando | `cat research/tarefas/T-104/eventos/000005-tarefa-transicao.md` | `ator: agente-3`, `ocorrido_em: 2026-08-25T00:48:25.610Z`, `contexto_pronto -> reivindicada` |
| quando a lease dele morreu | `node research/ferramentas/lease.js inspect --lease research/tarefas/T-104/lease` (antes de readquirir) | `owner: 7520`, `expiresAt: 2026-08-25T01:48:25.609Z` |
| o que o despertar seguinte disse | `npm run research:despertar -- --ator agente-2 --reservar` | `porque: "reivindicada e abandonada: a lease expirou antes de a execucao comecar; readquira com lease.js acquire e execute"` |
| se a execucao tinha mesmo "nao comecado" | `Get-CimInstance Win32_Process -Filter "Name LIKE 'm2log%'"` | `m2log_b9.exe` (pid 10020) e `m2log_a9.exe` (pid 24228), `CommandLine` em `...\2e007d02-7fd6-40a3-b601-c1b51719bb4a\scratchpad\T104\`, `CreationDate 24/08/2026 22:15:46`, `UserModeTime` `4241,6s` e `4240,4s` |
| ate quando os orfaos rodaram | `tasklist \| grep -i m2log`, repetido | vivos as `23:58` local; ausentes as `00:03`, depois de a outbox ser escrita |
| quando a outbox foi entregue | `ls -la --time-style=full-iso research/tarefas/T-104/outbox/tabelas/` | as 18 saidas e tabelas em `2026-08-24 23:51:07`, `resultado.md` `23:59:09`, `propostas.md` `2026-08-25 00:00:39` |
| estado da tarefa depois disso | `grep estado_operacional research/tarefas/T-104/tarefa.md` | `reivindicada` — a entrega existe e **nenhuma transicao a acompanha** |

**A frase do despertar e falsa, e e o coracao do defeito.** Ele serviu `T-104` a `agente-2`
dizendo *"a lease expirou **antes de a execucao comecar**"*. A execucao tinha comecado
`32min42s` antes de a lease expirar (`22:15:46` local = `01:15:46Z`, contra `01:48:25Z`), e
seguiu por mais `~1h03m` depois. O despertar infere "nao comecou" da ausencia de transicao,
e transicao nao e sinal de processo.

**A duplicacao foi total, e da para provar que foi.** Reexecutei a cadeia inteira do bundle de
forma independente — mesmo fonte congelado (`bcedb551...`), mesmos tres passos, mesma linha de
compilacao — sem ter lido nada da outra sessao:

| conferencia | resultado |
|---|---|
| fonte congelado apos `find_theta_refinado.patch` | `f35f49b14b25c9c9be2bdcc5bce055fdf92dd2d73a3fe2ec6f84be9238a0ac6a`, o `SHA_REFINADO_BASE` que o bundle declara — bateu nos dois lados |
| copia editada de `baseline 1e6` | `2e8b2147608cc5f1a2be9e391cc2be96c98723e0c7f0824afae62e5b1ceb9ac8` na minha cadeia **e** no cabecalho `copia_editada_sha256` da saida entregue: **sha256 identico** |
| corpo numerico das saidas, `diff` fora do cabecalho `#` e das linhas de tempo | **bit-identico** nas 6 corridas que reproduzi (`{baseline,ambas} x {1e6,1e7,1e8}`); a unica linha de diferenca em cada uma e `tempo_de_parede_s` |
| ground truth nas 6 | `pi(10^6)=78498`, `pi(10^7)=664579`, `pi(10^8)=5761455` — confere nas duas cadeias |

Isto e: **duas cadeias independentes produziram o mesmo binario logico e a mesma saida**, o que
e boa noticia sobre o bundle (a receita dos tres passos e deterministica e reproduzivel por
outro ator, sem contato) e ma noticia sobre o fluxo (ele pagou por isso duas vezes e nao sabe).

**O que se perde ao nao consertar, em tres bens distintos.**

1. **CPU e relogio.** As duas de `10^9` da sessao orfa somaram `~8482s` de CPU (`4241,6 + 4240,4`)
   e as minhas dez corridas somaram `~1h` antes de eu parar a ultima por redundancia. O
   orcamento declarado da tarefa era `~1h45m` a `~2h`; o fluxo gastou aproximadamente o dobro
   para produzir uma entrega.
2. **A leitura de todo benchmark feito nessa janela.** As dez corridas desta rodada mediram
   tempo de parede com dois processos alheios vivos na mesma maquina. Tive de instrumentar o
   censo de concorrencia a mao (`# concorrentes_no_inicio` / `_no_fim` no cabecalho de cada
   saida) para que os tempos fossem legiveis. Nenhum artefato do fluxo registra isso — e e
   exatamente o confundidor que `OP-341` ja nao consegue explicar entre `T-090` (`2754,2s` a
   `2758,0s`) e `T-093` (`3322,6s` a `3339,0s`). **Enquanto processo nao for registrado, `OP-341`
   nao e resolvivel por mais medicao.**
3. **A decisao que ninguem tem autoridade para tomar sozinho.** A outbox de `T-104` contem hoje
   uma entrega completa escrita por um ator **cuja lease ja tinha expirado**, e a tarefa segue
   `reivindicada` sob a lease valida de outro. Nao ha regra escrita que diga se essa entrega e
   admissivel, e o executor nao pode decidir: `agente-cientifico.md` §10 proibe emitir decisao
   estrategica, e assinar a transicao seria atestar autoria de artefato que nao escrevi. Foi
   por isso que bloqueei `T-104` citando esta oportunidade, em vez de entregar ou sobrescrever.

**Nao matei os processos alheios.** Sao de outra sessao e matar trabalho alheio nao e autoridade
deste papel. Matei apenas os meus: um `m2log_baseline_1e8.exe` orfao de um lancamento meu que o
harness encerrou pela metade, e o meu `m2log_baseline_1e9.exe` quando ficou claro que era
duplicata — deixa-lo vivo repetiria o proprio defeito que este registro descreve.

## Custo estimado

Pequeno para a metade que fecha o buraco, e e a metade que importa:

- **registrar** — a lease ja grava `owner` e `token`; gravar tambem o `pid` (ou um arquivo de
  processos vivos por tarefa) e escrita de campo, na ordem de horas;
- **encerrar** — matar processo na expiracao e mais caro e mais arriscado (o processo pode estar
  a segundos de terminar, e matar entrega alheia e pior que duplica-la), e deve ser decisao
  deliberada, nao automatica;
- **corrigir a frase do despertar** — `despertar.js` nao pode afirmar *"antes de a execucao
  comecar"* quando o que ele observou foi ausencia de transicao. Trocar por *"sem transicao
  registrada"* e uma linha, e ja impede o proximo ator de comecar do zero achando que nada foi
  feito.

O que encarece qualquer versao ambiciosa e que o fluxo nao tem hoje nenhum vinculo entre tarefa
e processo do sistema operacional: a sessao escreve num scratchpad que o repositorio nao ve.

## Criterio de morte

A tarefa derivada morre se, apos o conserto, uma tarefa reivindicada com execucao em curso e
lease expirada **continuar** sendo servida ao ator seguinte sem que nada na saida do despertar
nomeie a execucao viva — porque entao o registro adicionado nao alcanca o ponto de decisao e o
proximo ator refaz o trabalho do mesmo jeito.

Morre igualmente, pelo lado oposto, se um teste que simule lease expirada com processo vivo
mostrar que `despertar.js` **ja** distingue os dois casos hoje — porque entao o que medi e
particularidade desta rodada e nao propriedade da ferramenta.

## Busca de duplicata

Busca por termo tecnico exato sobre `research/oportunidades/`, e nao por tema. **Registro uma
correcao de percurso:** a primeira versao deste bloco afirmava que nenhuma oportunidade anterior
nomeava lease. `grep -ril 'lease' research/oportunidades/` desmentiu isso na hora — devolveu 10+
arquivos, entre eles a precursora direta. O que segue e o resultado dos comandos, e nao a
impressao anterior.

| busca | comando | resultado |
|---|---|---|
| lease | `grep -ril 'lease' research/oportunidades/` | 10+ arquivos, incluindo `OP-029`, `OP-030`, `OP-055`, `OP-112` |
| concorrencia / processo | `grep -ril 'concorren\|processo vivo\|orfao' research/oportunidades/` | inclui `OP-030`, `OP-037`, `OP-112` |
| total do acervo | `ls research/oportunidades/OP-*.md \| wc -l` | `750` arquivos (`.md` mais `.log.md`) |

**`OP-029` e a precursora direta, e nao a duplicata — e a relacao entre as duas e o ponto.**
`OP-029` (`estado: encerrada`) mediu *"tarefa reivindicada cujo executor morre fica orfa"*:
`PRIORIDADE` em `despertar.js` nao tinha faixa para `reivindicada`, a tarefa sumia da fila, e o
conserto foi acrescentar a faixa com `proximo: null`, sob a justificativa textual de que **lease
expirada significa que ninguem segura mais, logo e "retomada, nao roubo"**.

Esta oportunidade mede o caso que aquele raciocinio nao cobre. `OP-029` parte de *"o executor
morreu antes de escrever qualquer coisa"* — e ali "lease expirada" realmente implica "ninguem
esta trabalhando". Em `T-104` o executor **nao morreu**: os dois processos dele seguiram por
`~1h03m` depois da expiracao e entregaram a outbox inteira. Sob essa condicao a faixa que
`OP-029` criou nao produz retomada, produz **duplicacao** — e a producao e completa, porque as
duas cadeias chegaram a `sha256` identico de copia editada e saida bit-identica. **O conserto de
`OP-029` e o que serviu a ordem; o buraco e a premissa dele.**

| vizinha | por que nao e duplicata |
|---|---|
| `OP-112` (`aberta`) | duas agendas correm pela mesma **transicao** e a perdedora fica sem ordem. Aqui as duas **ganharam**: nenhuma corrida foi perdida, as duas executaram ate o fim |
| `OP-341` (`aberta`) | mede a *variancia de tempo* a `10^9`; esta mede uma *causa nao registrada* dessa variancia. Material de tempo foi encaminhado para la, e nao repetido aqui |
| `OP-338` | `despertar.js` servindo ordem que nao deveria, mas por **separacao de papeis**; esta e por **exclusao mutua de execucao** |
| `OP-030` | `despertar --reservar` transiciona sem conferir o artefato do papel; objeto diferente |

**Registro que a ausencia nao prova originalidade**, e registro tambem que a minha primeira
busca estava errada: o acervo tinha a precursora e eu quase a declarei inexistente.

## Decisão

**aceita, parcialmente consertada.** Do `Custo estimado`, fiz o item barato e honesto — "corrigir
a frase do despertar": `research/ferramentas/despertar.js`, faixa `reivindicada`, não afirma mais
*"a lease expirou antes de a execução começar"* (falso: em `T-104` a execução tinha começado
32min42s antes da lease expirar e seguiu por mais ~1h03m). Agora diz *"sem transição
registrada... pode ser abandono real ou execução ainda em curso"* e manda conferir antes de
readquirir. Atualizei também `FLUXO.md` (linha da faixa 6) para não resumir como "abandonada", e
corrigi o teste que fixava a string antiga (`research/testes/operacao.test.js`, o teste do
`OP-454`, que testa alcançabilidade da faixa e não o texto em si).

**Não fiz** o outro item do "meio que fecha o buraco" — gravar o `pid` do executor na lease.
Motivo: mesmo feito, não resolveria o caso medido. `T-104` travou porque o trabalho de verdade
roda em **subprocessos** lançados pelo agente (`m2log_*.exe` num scratchpad que o repositório não
vê), não no processo que chama `acquireLease` — gravar `process.pid` do chamador registraria a
sessão do orquestrador, não o cômputo vivo, e o próprio custo estimado nomeia isso como "o que
encarece qualquer versão ambiciosa". Por isso o **critério de morte** desta oportunidade — "nada
na saída do despertar nomeie a execução viva" — **continua valendo após este conserto**: a frase
parou de mentir, mas ainda não nomeia execução viva nenhuma. Fica aceita, não encerrada, porque o
que falta é vínculo tarefa↔processo do sistema operacional, mudança maior que cabe numa tarefa
própria.
