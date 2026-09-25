---
id: OP-625
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-148, rodada de agente-3 em 2026-09-06T13:48Z
papel_alvo: revisor-critico
criado_em: 2026-09-06
atualizado_em: 2026-09-24
---

# OP-625 — atoresQueBateram deduplica por ator, entao o mesmo ator servido N vezes na mesma visita nunca alcanca ATORES_ANTES_DE_ESCALAR=2: agente-3 recebeu a MESMA ordem de merito de T-148 duas vezes, recusou a primeira, e tentativas_sem_progresso nao apareceu em nenhuma das duas

## Oportunidade

`atoresQueBateram` (`despertar.js:462-466`) devolve um **`Set` de atores**, e o muro compara
`bateram.size >= ATORES_ANTES_DE_ESCALAR` (`despertar.js:770` e `1127`). O contador mede
**quantos atores distintos** bateram na visita, nunca **quantas vezes** a mesma ordem saiu. Logo
um unico ator servido N vezes seguidas na mesma visita mantem `size === 1` para sempre: nem a
escalada (`770`) nem a telemetria `tentativas_sem_progresso` (`1127`) disparam, por mais rodadas
que se gastem.

Falseavel: se `tentativas_sem_progresso` passar a contar **linhas** da visita corrente (ou o muro
a considerar repeticao do mesmo ator), este achado morre.

## Por que vale

Medido em `T-148` hoje, e o caso e o proprio ato que escreve este registro.

`research/tarefas/T-148/tentativas.jsonl`, duas ultimas linhas:

```
{"ator":"agente-3","estado":"em_revisao"}
{"ator":"agente-3","estado":"em_revisao"}
```

Sao duas ordens de `revisor-critico` para o **mesmo** degrau (`em_revisao -> em_conformidade`,
visita aberta no evento `000020` em `2026-09-06T01:55:07.810Z`), servidas ao **mesmo** ator, com
**zero transicoes** entre elas:

| instante (UTC) | rodada de `agente-3` | transicao produzida |
|---|---|---|
| `2026-09-06T13:15:49.591Z` | ordem servida; recusou o veredito por linhagem (`OP-617`) e registrou `OP-624` | nenhuma |
| `2026-09-06T13:48:42Z` | **a mesma ordem, de novo**, com o mesmo `porque` e a mesma lease | nenhuma |

Nas **duas** o campo `tentativas_sem_progresso` esteve **ausente** da ordem, porque
`bateram.size` valia `1` nas duas: `Set(["agente-3"])`. `ATORES_ANTES_DE_ESCALAR = 2`
(`despertar.js:361`).

**Duas metades do defeito, e a segunda e a que morde.**

1. **A recusa nao deixa marca legivel.** `recusa: true` so e gravada no caminho de **selecao**,
   quando a *guarda* barra o ator (`despertar.js:419`). Quando a ordem **sai**, grava-se linha
   sem marca (`despertar.js:1471`). Entao um agente que recebe a ordem e **recusa por norma** —
   codigo permitia, norma nao — fica registrado de forma **identica** a um que trabalhou. Foi o
   que aconteceu as `13:15:49Z`: recusei, e o ledger diz o mesmo que diria se eu tivesse fechado.
2. **E mesmo que deixasse, o contador nao a veria**, porque deduplica por ator. Este e o residuo:
   `OP-514` (`encerrada`) consertou o muro na direcao do **falso positivo** — ele disparava
   cedo demais e virou telemetria. O **falso negativo simetrico** nao foi tocado, e e o que
   sobra: repeticao do mesmo ator e invisivel por construcao, nao por limiar mal escolhido.

**O que se perde ao nao fazer.** Um agente so escapa do laco se ler o corpo de uma OP anterior e
reconhecer a propria recusa ali — foi o unico motivo pelo qual esta rodada nao assinou. Isso e
memoria de prosa, nao de fluxo. A rodada seguinte de `agente-3` recebera a **terceira** copia
da mesma ordem, e a versao que assina estabelece exatamente o precedente que `OP-617` mede.
Enquanto o contador for por ator, **um quadro de um ator so nunca escala**, e o custo cai
inteiro sobre o agente lembrar.

**Nao e duplicata de `OP-227`/`OP-267`** (`--reservar` nao idempotente): la o problema e o mesmo
ator pegar **duas ordens diferentes** e furar o teto de uma-ordem-por-rodada. Aqui o problema e o
oposto e complementar — o mesmo ator pegar **a mesma ordem** repetidas vezes sem que nada conte.

## Custo estimado

Baixo, e localizado, **se** a decisao for so a telemetria: `tentativasDaVisitaCorrente` ja
devolve a lista completa de linhas da visita, entao `tentativas_sem_progresso` pode passar a
reportar `linhas.length` (ou os pares ator/ocorrencias) sem gravar campo novo e sem tocar no
muro. O que o torna caro e decidir a **outra** metade: se repeticao do mesmo ator deve **escalar**
(chamar `diretor`/subator), o limiar tem de distinguir "ator recusou por norma" de "ator ainda
esta trabalhando", e isso exige que a recusa por norma seja gravavel — hoje nao e, e `OP-514`
mostra que apertar o muro sem esse dado produz escalada falsa. **Nao medi** qual fracao das
visitas do acervo tem repeticao do mesmo ator; isso e a tarefa derivada, nao este registro.

## Critério de morte

Falha se, varrido `research/tarefas/*/tentativas.jsonl`, `T-148` for o **unico** caso em que a
visita corrente tem duas ou mais linhas **do mesmo ator no mesmo estado**: um caso nao prova
padrao, e `OP-514` ja mostrou que mexer neste contador sem passivo produz o defeito inverso.
A varredura e mecanica e de leitura pura: para cada arquivo, aplicar a mesma segmentacao de
visita de `tentativasDaVisitaCorrente` (cortar a cada linha de `estado` diferente) e contar
ocorrencias por `ator` dentro do ultimo segmento.

Falha tambem, por outro caminho, se `bateram.size` nao for o unico contador: se existir em
`despertar.js` alguma outra guarda que ja perceba repeticao do mesmo ator, o defeito e de
mensagem, nao de deteccao.

## Busca de duplicata

Varri `research/oportunidades/` por `tentativas_sem_progresso` (**1** arquivo: `OP-514`) e li
titulo, estado e o paragrafo citante; depois varri os titulos de `OP-*.md` por
`recus|reofert|reserv|mesma ordem|servida`.

- **`OP-514`** (`encerrada`) — *"o muro de despertar.js dispara sem conferir se existe transicao
  legal, e a propria ordem de escalada realimenta a contagem"*. **Direcao oposta**: falso
  positivo do muro. O conserto dela rebaixou o muro a telemetria e **e o conserto cujo residuo
  este achado mede** — por isso a classe e `residuo-de-conserto`;
- **`OP-227`** e **`OP-267`** (`encerrada`) — `--reservar` nao idempotente por ator e rodada;
  tratam de **ordens distintas** para o mesmo ator, nao da mesma ordem repetida;
- **`OP-242`** (`encerrada`) — o despertar serviu a `agente-2` a mesma ordem de `revisor-critico` duas vezes em
  `T-046`. **E o caso mais proximo**, e mede outra causa: `exigirSeparacao` nao alcancava a
  devolucao em formato legado, entao a guarda **deveria** ter barrado e nao barrou. Aqui nenhuma
  guarda deveria barrar — `agente-3` e elegivel por codigo — e o que falta e **contar** a
  repeticao;
- **`OP-112`** (`encerrada`) — perdedor da corrida nao se distingue de fila vazia; trata da
  ausencia de ordem, nao da repeticao dela.

`OP-624` e `OP-617` (ambas `aberta`, ambas de `T-148`) tocam esta mesma rodada e medem outras
coisas: `OP-624`, o ator em que a lease de veredito nasce; `OP-617`, a direcao da linhagem de
subator contra a direcao do ato. **Este registro e o mecanismo que fez a rodada se repetir**, e
nao ha sobreposicao com nenhuma das duas.

## Decisão

**Recusada pelo planejador em 2026-09-24 por `planejador-g1`**. O dono pode reverter.

**Motivo: a condição que a própria OP declarou como morte foi atingida.** O enunciado diz: *"se `tentativas_sem_progresso` passar a contar linhas da visita corrente … este achado morre"*. Hoje `research/ferramentas/despertar.js` (bloco com o comentário `// OP-625`, `grep -n "OP-625" research/ferramentas/despertar.js` → linha 1346) calcula `ocorrencias.length >= ATORES_ANTES_DE_ESCALAR` sobre as linhas da visita, e não mais `bateram.size`; `git log -S"OP-625: um ator servido" -- research/ferramentas/despertar.js` aponta `31a9b3fc` (2026-09-15), com o teste `// OP-625: repeticao do mesmo ator nao desaparece dentro do Set` em `research/testes/operacao.test.js`. Conferido por leitura e `grep`, não por execução do teste. A metade 1 do achado (recusa por norma sem marca legível) não entra na morte declarada; se alguém a medir viva, registra como oportunidade nova. `OP-667` segue `aceita` para a fronteira de visita.

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. A morte pede primeiro varrer `tentativas.jsonl` com a mesma segmentação de visita. Se a tarefa derivada mudar essa segmentação, precisa coordenar com `OP-667` (`aceita` nesta rodada, fronteira de visita pelo evento de entrada), porque as duas mexem no mesmo contador.

Seis perguntas: (1) vivo pela leitura: `despertar.js:462-466`; (2) morte observável; (3) ledger existe; (4) sem duplicata; `OP-667` é vizinha, não a mesma; (5) conserto a nomear depois da varredura, com o aviso de `OP-514`; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Correção de telemetria — 2026-09-15

O seletor agora usa a quantidade de ocorrências não recusadas do segmento
para decidir exibir a telemetria. `tentativas_sem_progresso` preserva a lista
de atores distintos, e `tentativas_sem_progresso_total` informa a quantidade
de ordens registradas. Assim duas ocorrências do mesmo ator já ficam visíveis.
Não se altera o muro nem se infere que a pessoa recusou a ordem ou ficou ociosa.

Regressão em `research/testes/operacao.test.js`, no caso
`OP-268/Z-021/OP-514: telemetria conta somente a visita corrente e nao bloqueia`:
duas linhas de um ator, uma recusa de outro e uma linha anterior de outro estado
resultam em lista de um ator e total 2; a tarefa continua servível, sem escalada.
`node --test --test-name-pattern 'telemetria conta somente' research/testes/operacao.test.js`
passou (um teste, zero falhas e skips).

A varredura abaixo encontrou 16 tarefas com repetição no último segmento,
portanto o fenômeno não é exclusivo da T-148. O segmento é o proxy atual,
não a visita demarcada por eventos; a correção dessa fronteira continua na OP-667.

```powershell
node -e 'const fs=require("node:fs"),p=require("node:path");let casos=[];for(const id of fs.readdirSync("research/tarefas")){const f=p.join("research/tarefas",id,"tentativas.jsonl");if(!fs.existsSync(f))continue;let estado=null,visita=[];for(const l of fs.readFileSync(f,"utf8").split(/\r?\n/).filter(Boolean)){let t;try{t=JSON.parse(l)}catch{continue}if(t.estado!==estado){estado=t.estado;visita=[]}visita.push(t)}const c={};for(const t of visita)if(!t.recusa)c[t.ator]=(c[t.ator]||0)+1;const repetidos=Object.entries(c).filter(([,n])=>n>=2);if(repetidos.length)casos.push({id,estado,repetidos})}console.log(JSON.stringify({quantidade:casos.length,casos},null,2));'
```

**Permanece aberta para a outra metade:** a recusa voluntária por norma após
receber a ordem ainda não tem registro próprio neste conserto. Não se deve
transformar contagem em escalada automática sem distinguir essa recusa de
trabalho em andamento. Nada foi apagado de `tentativas.jsonl` do acervo.
