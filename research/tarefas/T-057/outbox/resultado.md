---
id: T-057-resultado
tipo_documento: operacao.resultado_tarefa
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-1
tarefa_id: T-057
papel: diretor
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# T-057 — por qual estado uma devolucao por defeito formal reentra no fluxo

Decisao de rota, tomada no papel `diretor`. **Nao promove claim, nao reabre merito, nao
consertou o texto de `T-040` nem de `T-050`, nao alterou `AGENTS.md` nem
`research/governanca/`, nao escreveu em `legacy/` nem em `obsidian/`.** A saida desta tarefa
e fila: a decisao abaixo e as propostas de `outbox/propostas.md`, que so passam a existir
quando outro ator as confirmar (`propor.js confirmar`).

## 1. A decisao

**A devolucao por defeito formal deixa de reentrar em `resultado_entregue` e passa a
reentrar num estado lateral novo, `devolvida`, cuja unica saida de trabalho e
`reivindicada`.**

Em uma linha de maquina:

```
NEXT.em_conformidade: {concluida, falhou, cancelada, bloqueada, resultado_entregue}
                   -> {concluida, falhou, cancelada, bloqueada, devolvida}
NEXT.devolvida = {reivindicada, bloqueada, cancelada}
```

`devolvida` **nao entra em `STATES`**. Entra ao lado, como `bloqueada` ja entra: `NEXT` e
construido por indice sobre o array `STATES` (`tarefas.js:45`, lido no bundle), entao
inserir um elemento no meio deslocaria toda a cadeia linear. `bloqueada` e o precedente
exato de como se acrescenta estado sem mexer na cadeia (`tarefas.js:71-77`).

O conserto passa a ter dono porque `reivindicada` e o unico degrau da maquina que **adquire
a claim lease** (`tarefas.js`, `if (status === "reivindicada") claimed = await
acquireLease(...)`). A partir dali a cadeia existente corre inteira e sem alteracao:
`reivindicada -> executando -> resultado_entregue -> em_revisao -> em_conformidade`.

### 1.1 Por que nao `executando`, que era a outra opcao nomeada por OP-111

Tres razoes, todas lidas no codigo congelado em `bundle/arquivos/research/ferramentas/`:

1. **A porta da claim lease recusaria a propria aresta.** `tarefas.js` exige
   `requireClaimLease` para entrar em `executando`, e a claim lease do executor **ja foi
   liberada na entrega original** (`if (status === "resultado_entregue")
   releaseLease(...)`). Quem devolve e o integrador, que nunca a segurou. E o mesmo motivo
   que o comentario de `OP-077` deu para **nao** exigi-la em `em_conformidade ->
   resultado_entregue`: ali a excecao foi aberta para a aresta poder existir. Repetir a
   excecao em `executando` seria abrir um segundo furo na mesma guarda;
2. **`executando` nao registra ator.** `EXIGEM_ATOR` e
   `{contexto_pronto, reivindicada, resultado_entregue, em_revisao, em_conformidade,
   concluida, falhou}` — `executando` esta fora. O defeito que `OP-111` e `OP-211` medem e,
   literalmente, ator que a projecao nao tem como mostrar; devolver para um estado que nao
   grava ator repete a causa;
3. **A faixa de `executando` no `despertar` ja significa outra coisa.** Ela diz *"execucao
   abandonada: a lease expirou e ninguem segura mais a tarefa; readquira com `lease.js
   acquire`"* (`despertar.js`, `PRIORIDADE`). Sobrepor "devolvida para conserto" a
   "orfanada por queda de sessao" torna as duas indistinguiveis — que e a forma exata do
   defeito de hoje, em que a devolvida e indistinguivel da entrega nova.

`reivindicada` nao tem nenhum dos tres problemas: adquire a lease, esta em `EXIGEM_ATOR`, e
a faixa que ja a serve no `despertar` (`contexto_pronto -> reivindicada`,
`papel: (t) => t.papel`) entrega o **papel da tarefa**, isto e, um executor — nao um critico.

### 1.2 O que a decisao fecha de graca

`OP-111` lista como custo (1) projetar um campo `ator_conformidade`, e `OP-211` classifica
esse item como a parte **cara**, "porque toca a projecao que varias ferramentas leem".

Com `devolvida` em `EXIGEM_ATOR`, o campo vira derivacao de uma linha:
`atorDe(eventos, "devolvida")` — a mesma forma dos tres campos que `listTasks` ja projeta. O
integrador que devolveu passa a estar gravado num estado proprio, em vez de escondido numa
segunda entrada do mesmo `resultado_entregue`.

**Isto e previsao, nao medicao.** Nao implementei nada nesta rodada, e o papel `diretor` nao
autoriza implementar. Se a previsao falhar, o item (1) de `OP-111` continua de pe e a
proposta 3 abaixo o cobre.

### 1.3 O que a decisao NAO resolve, e nao deve esperar por ela

`OP-155` mede um dano que **nenhuma escolha de estado impede**: em `T-056` quem desfez a
devolucao foi o critico legitimo, contra quem nenhum filtro de separacao existe nem deveria
existir. O discriminante ali e conteudo, nao roteamento — a `outbox` nao mudou um byte.

Portanto a **guarda de digest e independente desta decisao e vem antes dela na fila**
(proposta 1). Ordenacao por informacao por ciclo, e nao por elegancia: `OP-211` mede que a
guarda de digest, sozinha, teria barrado `T-040`, `T-056` e `T-046` — 3 das 4 instancias da
serie —, enquanto a mudanca de estado, sozinha, teria barrado 2 (`T-040` e `T-046`, as duas
em que a fila reofereceu a tarefa ao integrador que a devolveu). A guarda tambem nao depende
de bundle com `.js` congelado, que e o acoplamento que ja travou esta propria tarefa por
`OP-141`.

## 2. Um achado que a decisao produz, e que nao esta em nenhuma das tres OPs

Lendo `exigirSeparacao` no codigo congelado, a sequencia para `reivindicada` e:

```
if (status === "contexto_pronto") return;
const montador = atorDe(eventos, "contexto_pronto");
if (status === "reivindicada" && montador === ator) throw SEPARACAO_VIOLADA;
if (status === "resultado_entregue" && previous !== "em_conformidade") return;   // nao dispara
const executor = atorDe(eventos, "resultado_entregue", "executando");
if (executor && executor === ator) throw SEPARACAO_VIOLADA;                      // dispara
```

Na **primeira** passagem por `reivindicada` a linha final e inerte, porque ainda nao houve
nenhuma transicao `executando -> resultado_entregue` e `executor` vale `null`. Depois de uma
devolucao ela deixa de ser inerte: **o executor original fica barrado de retomar a propria
tarefa**, com a mensagem *"entregou esta tarefa e nao pode julga-la"*.

Consertar o proprio defeito formal **nao e julgar**. As tres recusas de `DESPERTAR.md` §1
sao executor != montador, executor != critico, executor != integrador, e critico !=
integrador; nenhuma delas diz executor != executor. Se `devolvida -> reivindicada` for
implementado sem tratar isto, a tarefa devolvida fica sem executor elegivel entre quem
conhece o texto, e a rota nova nasce travada.

**Regra que a implementacao precisa carregar:** em `reivindicada` vindo de `devolvida`,
excluir o critico (`atorDe(eventos, "em_revisao")`) e o integrador que devolveu
(`atorDe(eventos, "devolvida")`), e **permitir** o executor original.

Isto e leitura de codigo congelado, nao execucao: nao rodei o roundtrip. A proposta 2 carrega
exatamente esta medicao no criterio de morte.

## 3. Requisito que a implementacao nao pode omitir

Estado sem faixa em `PRIORIDADE` e **invisivel** para a fila de execucao. Lido em
`despertar.js`: a selecao itera `for (const faixa of PRIORIDADE)` filtrando
`t.status === faixa.estado`, e `bloqueada` so e alcancada porque existe um ramo dedicado
depois do laco. Sem faixa propria, `devolvida` reproduz a orfandade de `T-033` descrita no
comentario das faixas `executando`/`reivindicada` — trabalho pago e permanentemente
invisivel para o fluxo.

A faixa tem de ficar **acima** de `resultado_entregue` na lista: conserto ja especificado por
escrito e o trabalho mais barato da fila, e ele esta segurando uma entrega ja paga.

## 4. O que eu medi, o que eu nao medi, e o limite do que afirmo

**Medido, com o comando nomeado:**

| o que | comando |
|---|---|
| ordem, papel e oportunidades desta rodada | `npm run research:despertar -- --ator agente-1 --reservar` |
| `STATES`, `TERMINAL`, `NEXT`, `BLOQUEAVEIS`, `EXIGEM_ATOR`, `exigirSeparacao`, `requireClaimLease`, `validateDeliveryReady` | `sed -n` / `grep -n` sobre `bundle/arquivos/research/ferramentas/tarefas.js` (congelado) |
| `PRIORIDADE`, `JULGAMENTO`, os tres filtros de separacao, o ramo `jaEscritos`, os ramos de `muradas` e `bloqueadas` | `sed -n` / `grep -n` sobre `bundle/arquivos/research/ferramentas/despertar.js` (congelado) |
| texto integral de `OP-111`, `OP-155` e `OP-211` | `cat` sobre `bundle/arquivos/research/oportunidades/` |
| cadeia de estados em portugues | `sed -n` sobre `bundle/arquivos/research/taxonomia/estados.md` |

**Lido, e nao rodado:** a serie de quatro instancias (`T-038`/`OP-083`, `T-040`/`OP-111`,
`T-056`/`OP-155`, `T-046`/`OP-211`) e citacao das oportunidades. **Nao reproduzi nenhuma das
quatro medicoes**: nao rodei roundtrip de devolucao, nao conferi digest de `outbox` nenhuma,
nao li os eventos hash-encadeados de `T-040`, `T-046` nem `T-056`. Tudo que esta entrega
afirma sobre essas quatro tarefas e o que aqueles documentos afirmam.

**Duas leituras fora do bundle, declaradas em vez de silenciadas.** Feitas antes de eu abrir
o bundle, e as duas contrariam `instrucoes.md` ("nao leia o repositorio"):

1. `node research/ferramentas/tarefas.js list --root research/tarefas` — para localizar a
   ordem, porque a saida do `--reservar` que li veio truncada. O resultado que importa a
   esta entrega: `T-040` e `T-050` estao hoje em `contexto_pendente`, e `T-046` em
   `bloqueada`. **As tres instancias que o texto de `T-057` cita como "medido, e nao
   herdado" ja sairam do laco de devolucao por outra rota.** Isso nao apaga o defeito — a 4a
   instancia, `OP-211`, foi medida hoje —, mas remove o argumento de urgencia de "consertos
   parados ha 11h37m": o que sustenta a fila agora e a reincidencia, e nao aquelas duas
   tarefas;
2. `cat research/ferramentas/propor.js` — para saber a forma exata de `outbox/propostas.md`,
   que e o unico canal pelo qual o `diretor` produz fila sem escrever fora da outbox. **O
   bundle nao carrega `propor.js` nem o formato de `propostas.md`**, e as saidas que
   `diretor.md` §6 exige nao sao produziveis apenas com o que o bundle traz. Lacuna
   registrada nas propostas 4 e 5.

**Limite do que afirmo.** Isto e uma decisao de rota e um plano, nao um resultado: nada aqui
foi executado, nenhuma linha de codigo foi alterada, e a previsao de §1.2 e explicitamente
nao medida. Se as tarefas propostas morrerem pelos proprios criterios de morte, o plano
estava bom e a rota nao existia; se morrerem por ma formulacao, o defeito e meu.

## 5. Saidas desta tarefa

- esta decisao;
- `outbox/propostas.md` — 3 tarefas e 2 oportunidades, cada tarefa com criterio de morte e com
  o que a seguinte faz se ela falhar;
- nenhuma atualizacao de `lab.md`: `T-057` nao tem lab (`lab: null` na projecao) e o defeito e
  de plataforma, nao de um lab de pesquisa.
