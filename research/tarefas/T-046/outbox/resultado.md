---
id: RES-T-046
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-3
tarefa_id: T-046
bundle_id: bundle:a352bf0c-ef06-4230-818c-5a367a919f40
criado_em: 2026-08-18
atualizado_em: 2026-08-20
---

# RES-T-046 — quem verifica o gatilho da melhoria continua, e quem despacha o ato

## 0. Aceite do bundle (papel §1)

Conferi por `sha256sum`, de `bundle/arquivos/`, as 10 entradas que sustentam esta medicao
contra `bundle/prova-contexto.md`. **10 de 10 conferem**, byte a byte:

```
cd research/tarefas/T-046/bundle/arquivos && sha256sum \
  research/ferramentas/despertar.js research/ferramentas/planejar.js \
  research/ferramentas/retrospectiva.js research/ferramentas/tarefas.js \
  research/governanca/protocolos/melhoria-continua.md \
  research/governanca/protocolos/pulso-da-pesquisa.md \
  research/governanca/FLUXO.md research/governanca/DESPERTAR.md \
  research/projecoes/retrospectiva-2026-08-18.md \
  research/oportunidades/OP-054-*.md
```

Objetivo unico, criterio de morte presente, `outbox/MANIFESTO.md` declara `resultado.md` e
`propostas.md`. Aceito.

## 1. Hipotese pre-registrada (papel §2)

- **Hipotese:** se o gatilho por acumulo de `melhoria-continua.md` §1 nao esta inscrito em
  nenhuma condicao de despacho, entao nenhum ponto do sistema o verifica e nenhum ator e
  despachado para executar a retrospectiva, porque a unica via de despacho do fluxo e a
  escada de `despertar.js` e ela e indexada por **estado de tarefa**, e "10 terminais desde
  a ultima retrospectiva" nao e estado de tarefa.
- **Predicao:** ao varrer as fontes congeladas por termos do gatilho e ao rodar
  `despertar.js` em modo de inspecao, nao aparece condicao nem papel de retrospectiva.
- **Criterio de sucesso:** apoiada se a varredura nao achar condicao e a execucao nao
  despachar o ato.
- **Criterio de morte (pre-registrado, repetido da tarefa):** com 10+ tarefas terminais
  acumuladas desde a ultima retrospectiva, rodar o `despertar.js`: se ele nao despachar o
  papel que executa a retrospectiva, a tarefa derivada falhou. **Ver §6 — a polaridade
  deste criterio esta invertida em relacao ao escopo de T-046, e isso e achado.**
- **Rigor pretendido:** R2. Ressalva: a regua R0–R4 **nao esta congelada neste bundle** —
  nenhum dos 46 arquivos de `arquivos/` a define. Declaro o rotulo sem poder ancora-lo.

## 2. MARCO (passo 1 das instrucoes) — data e contagem

**Marco = `RETRO-2026-08-18`**, a retrospectiva mais recente congelada
(`research/projecoes/retrospectiva-2026-08-18.md`, sha256 `2ccf173d...a009f`).

Comando:

```
for d in 12 13 14 15 16 18; do f=research/projecoes/retrospectiva-2026-08-$d.md; \
  echo "### $f"; grep -nEi "periodo|período|terminais|pulso hipoteses" "$f"; done
```

| retrospectiva | periodo declarado | terminais no periodo (fonte: a propria projecao) | cruzou 10? |
|---|---|--:|---|
| 2026-08-12 | — (sem secao de pulso) | nao declarado | nao medivel |
| 2026-08-13 | — (sem secao de pulso) | nao declarado | nao medivel |
| 2026-08-14 | 2026-08-13 -> 2026-08-14 | `migracao` 11 + `pesquisa` 2 = **13** | sim |
| 2026-08-15 | 2026-08-14 -> 2026-08-15 | `migracao` 15 + `pesquisa` 1 = **16** | sim |
| 2026-08-16 | 2026-08-15 -> 2026-08-16 | `migracao` 6 = **6** | **nao** |
| 2026-08-18 | 2026-08-16 -> 2026-08-18 | `pesquisa` 6 + `migracao` 1 = **7** | **nao** |

Somas recomputaveis das parcelas da linha "tarefas terminais no periodo, por classe" de
cada projecao. Contagem, nao densidade.

**Acumulo DESDE o marco (2026-08-18 -> agora): NAO MEDIDO.** Contar tarefas terminais vivas
exigiria varrer `research/tarefas/` no repositorio, fora de `bundle/arquivos/`, e o bundle
autoriza exatamente um comando externo (§5). Nao forcei a medicao e nao inventei outro
marco. **Consequencia declarada:** a premissa "10+ terminais acumuladas" do criterio de
morte **nao esta estabelecida neste instante**. Ver §5 para por que isso nao derruba o
resultado.

## 3. Passo 2 — existe condicao de retrospectiva na escada de `despertar.js`?

Varredura (ausencia demonstrada pela varredura rodada e pela lista de termos que ela
cobriu, nao por impressao):

```
for f in research/ferramentas/despertar.js research/ferramentas/planejar.js \
         research/ferramentas/retrospectiva.js research/ferramentas/tarefas.js \
         research/governanca/FLUXO.md research/governanca/DESPERTAR.md; do \
  echo "### $f"; grep -nEi "retrospectiv|melhoria.continua|pulso|acumul|gatilh|terminai|10 tarefas|regraDoVazio" "$f"; done
```

Termos cobertos: `retrospectiv`, `melhoria.continua`, `pulso`, `acumul`, `gatilh`,
`terminai`, `10 tarefas`, `regraDoVazio` (case-insensitive).

**`despertar.js` — 2 ocorrencias, ambas comentario, nenhuma condicao:**

- linha 38 — `// achado a mao nao fecha o ciclo que 'melhoria-continua.md' descreve.`
  (prosa sobre roteamento de oportunidades);
- linha 91 — `// acumular estoque em processo.` (prosa sobre a ordem da escada).

Nenhuma outra ocorrencia. **Zero condicoes.**

Estrutura, medida com
`grep -nE "papel:|papel =|arquivoDePapel\(" research/ferramentas/despertar.js`:

- o array `PRIORIDADE` (linha 111) tem 9 faixas, **todas** indexadas pelo campo `estado`
  de uma tarefa: `resultado_entregue`(114), `em_conformidade`(120), `em_revisao`(126),
  `executando`(141), `reivindicada`(147), `contexto_pronto`(153),
  `montando_contexto`(159), `criada`(165), `contexto_pendente`(171);
- apos o array, 6 ramos de despacho: `diretor` (371, 394, 414, 435), `curador` (457),
  `planejador` (479).

Sao **15 sitios de despacho e 7 papeis distintos** — `revisor-critico`,
`revisor-integrador`, o papel escrito na tarefa, `montador-contexto`, `diretor`,
`curador`, `planejador`. Nenhum despacha retrospectiva.

Observacao estrutural, nao so contagem: "10 terminais desde a ultima retrospectiva" **nao
e estado de tarefa**, entao nao cabe no array `PRIORIDADE` sem mudar a forma do array. Os
6 ramos posteriores tambem sao todos disparados por objeto (tarefa bloqueada, lab sem
tarefa viva, oportunidade com destino lab, vaga na fila). Nao ha, na forma atual, ponto
onde uma condicao de sistema-inteiro caiba.

**`FLUXO.md` — 0 ocorrencias.** A tabela declarada (linhas 29-42) lista as condicoes 1..11
e a linha `— | nada atende | pare`. Nenhuma delas e retrospectiva. Codigo e norma
**concordam**: nao ha divergencia entre a escada declarada e a implementada quanto a este
ponto — ambas omitem.

## 4. Passo 3 — `planejar.js` e o elo intermediario

`planejar.js` **importa** `retrospectiva.js`, e isso muda a resposta o suficiente para ter
de aparecer aqui. Linhas 221-225:

```
// `require` tardio: `despertar.js` ja importa este modulo, e `retrospectiva.js` importa
// aquele — carregar no topo fecharia o ciclo.
const { regraDoVazio } = require("./retrospectiva.js");
...
const vazio = regraDoVazio();
```

Medido com `grep -n "require(" research/ferramentas/planejar.js` e
`sed -n '218,232p'`: o retorno alimenta `ordemEfetiva(..., vazio.emVigor)` na ordenacao
das candidatas (linha 229).

**Leitura:** `planejar.js` e **consumidor** de pulso, nao gatilho. `regraDoVazio()`
(retrospectiva.js linhas 187-191) le `research/projecoes/retrospectiva-*.md` ja escritas e
extrai a marca `<!-- pulso hipoteses_testadas=N -->`. Ele **le** o que a retrospectiva
deixou; nao a dispara, nao a agenda e nao verifica o gatilho de `melhoria-continua.md` §1.

Corolario medido, e ele agrava OP-054 em vez de aliviar: `regraDoVazio` exige **dois**
pulsos medidos e consecutivos com zero (linhas 188-189). Como nada emite pulso por gatilho,
a regra do vazio de `pulso-da-pesquisa.md` §3 so pode entrar em vigor se alguem tiver
rodado a ferramenta a mao nas datas certas. Nos dados congelados isso de fato ocorreu —
`08-15` (0) e `08-16` (0) sao dois zeros consecutivos — mas por emissao manual, nao por
gatilho.

`despertar.js` **nao** importa `retrospectiva.js`
(`grep -n "require(" research/ferramentas/despertar.js`, 8 requires, nenhum e
`./retrospectiva`).

## 5. Criterio de morte — a execucao

Comando autorizado pelas instrucoes do bundle, rodado uma vez, sem `--reservar`:

```
node research/ferramentas/despertar.js --ator agente-3
```

Saida (12.524 B de JSON, salva integra fora do repositorio):

- `ordem.tarefa`: `T-049`; `ordem.papel`: **`montador-contexto`**;
  `ordem.estado_atual`: `contexto_pendente`; `ordem.proximo_estado`: `montando_contexto`;
  `ordem.porque`: "contexto pendente de montagem";
- `recusadas`: 2 (`T-046` e `T-067`, ambas por lease viva);
- busca case-insensitive no JSON inteiro:
  `retrospectiv` -> **false**, `pulso` -> **false**, `melhoria` -> **false**.

**O despertar nao despachou o papel que executa a retrospectiva.** Despachou montagem de
contexto.

**O limite desta execucao, dito na cara:** ela nao satisfaz a premissa "10+ terminais desde
a ultima retrospectiva" (§2, nao medido). Uma execucao isolada, so por si, seria evidencia
fraca — poderia haver condicao que existe mas nao ativou.

O que fecha a lacuna nao e a execucao, e a varredura de §3: **nao existe, no codigo
congelado, ramo algum que possa despachar retrospectiva**, sob qualquer estado de fila. A
ausencia e propriedade da fonte, invariante ao acumulo. A execucao e a confirmacao
empirica de uma ausencia ja demonstrada estaticamente, nao a evidencia principal.

**Anomalia, reportada antes de interpretar (papel §7).** Medido com
`grep -n "function main|writeFileSync|retrospectiva-" research/ferramentas/retrospectiva.js`
e `tail -40`: `main()` (linha 570) chama `medir()` e escreve
`research/projecoes/retrospectiva-${m.data}.md` (linhas 579-581) **incondicionalmente** —
nao ha, em `main()`, nenhuma leitura do gatilho de `melhoria-continua.md` §1 antes de
emitir. Esperado: uma ferramenta cujo protocolo diz "roda por acumulo, nao por calendario"
checaria o acumulo. Observado: ela emite sempre que invocada, e o nome do arquivo de saida
e a **data local** (`dataLocal()`, linha 333), um arquivo por dia de calendario. Por que e
estranho: a forma do artefato e de calendario, exatamente o que §1 proibe. Teste que
distingue bug de fenomeno: as duas emissoes de §2 com terminais **6** e **7** (`08-16` e
`08-18`) mostram emissao com o limiar de 10 **nao cruzado** — se o gatilho governasse a
emissao, essas duas nao existiriam nessa forma. Nao consigo excluir que um dos outros tres
itens do gatilho (3 devolucoes, 1 bloqueante reincidente, 1 trava) tenha cruzado: **nenhuma
projecao registra qual item disparou**, e por isso essa alternativa fica aberta.

## 6. Anomalia na propria tarefa — polaridade do criterio de morte

Reporto antes de interpretar. **Esperado:** o criterio de morte de uma tarefa e a medicao
que a faz falhar. **Observado:** o criterio de T-046 diz "se ele nao despachar o papel que
executa a retrospectiva, **a tarefa derivada falhou**" — texto herdado literalmente de
OP-054 (secao "Criterio de morte", verificado no arquivo congelado). **Por que e estranho:**
em OP-054 esse texto e o teste de aceitacao do **conserto** (despachou => consertado). Em
T-046, cujo escopo declarado em `bundle/instrucoes.md` e "medir se o gatilho tem quem o
verifique", ele fica com a polaridade invertida: a leitura literal manda marcar `falhou`
justamente quando a medicao **confirma** o defeito que a tarefa foi criada para medir.

**Nao promovo conclusao sobre isso e nao altero o criterio** (papel §10). Declaro o estado
de execucao por §7 abaixo, registro a proposta em `propostas.md`, e deixo a decisao de
merito para o `revisor-critico`.

## 7. Classificacao

- **criterio de morte inaplicavel nesta rodada — antecedente nao estabelecida (§2), polaridade do consequente contestada (§6).** Significa apenas que o criterio
  pre-registrado de §1 nao pode ser aplicado nesta rodada — nao ha "passou" a declarar, e o que segue nao e hipotese provada nem claim confirmado.
- **Hipotese de §1: apoiada.** Nenhum ponto do sistema verifica o gatilho de
  `melhoria-continua.md` §1, e nenhum ator e despachado para executar o ato.
- **Rigor: R2**, com a ressalva de §1 (regua nao congelada).

## 8. O que foi medido, o que nao foi, e o limite do que afirmo

**Medido:**

1. integridade de 10 fontes congeladas por `sha256sum` — 10/10 conferem;
2. ausencia de condicao de retrospectiva em `despertar.js`, por varredura de 8 termos:
   2 ocorrencias, ambas comentario;
3. 15 sitios de despacho e 7 papeis em `despertar.js`, nenhum de retrospectiva;
4. concordancia entre `FLUXO.md` (tabela, 11 condicoes) e o codigo: ambos omitem;
5. o elo `planejar.js -> retrospectiva.js` e leitura de pulso passado, nao gatilho;
6. `retrospectiva.js main()` emite sem checar gatilho, com saida nomeada por data local;
7. periodo e terminais das 4 retrospectivas que declaram pulso: 13, 16, 6, 7;
8. uma execucao de `despertar.js --ator agente-3`: despachou `montador-contexto` para
   T-049; zero mencoes a retrospectiva/pulso/melhoria em 12.524 B de saida.

**NAO medido:**

1. **A metade `AGENTS.md` do objetivo de T-046.** O objetivo afirma tambem que "a tabela de
   comandos de `AGENTS.md` §3 nao lista o comando". `AGENTS.md` **nao pode ser congelado**
   por nenhuma das tres rotas do resolvedor (sem cabecalho, vive na raiz) e consta na tabela
   de Referencias nao resolvidas de `prova-contexto.md`, nao omitido. **Declaro esta metade
   como NAO MEDIDA.** Nao a substitui por leitura de memoria nem por inferencia. OP-176
   registra o defeito e segue aberta.
2. **O acumulo de terminais desde o marco 2026-08-18** (§2): exigiria varredura viva de
   `research/tarefas/`, fora da autorizacao do bundle.
3. **Qual item do gatilho disparou cada emissao existente**: nenhuma projecao registra isso;
   a hipotese de que `08-16` e `08-18` cruzaram um dos outros tres itens fica aberta.
4. `package.json` nao esta congelado. `prova-contexto.md` registra que o script npm
   `research:retrospectiva` existe, medido na montagem — **eu nao pude confirma-lo pelo
   bundle** e nao afirmo nada sobre ele.

**Limite do que afirmo.** Afirmo sobre o **codigo e a norma congelados neste bundle** e
sobre **uma execucao de inspecao** feita em 2026-08-18. Nao afirmo que a retrospectiva
nunca roda — as 6 projecoes provam que roda. Afirmo que **nada dentro do sistema medido a
dispara por gatilho**: quem a dispara esta fora do que este bundle congela. Nao investiguei
o que esta fora, por §9/§10 do papel, e registro a lacuna em vez de pesquisar por conta
propria.

**Oportunidades roteadas para esta ordem:** li a lista entregue com a ordem (29 itens no
despacho de inspecao). Nenhuma delas entrou como entrada de medicao — papel §1 e §10 me
prendem ao bundle, e os arquivos das oportunidades nao estao nele. Registro isso como
limite conhecido do roteamento, nao como omissao.

## 9. Registro da edicao de conformidade (rodada 2026-08-20, agente-1)

Esta secao e o unico acrescimo desta rodada. Ela existe porque o criterio de aceitacao de
`tarefa.md` exige que a entrega mostre as duas linhas antes e depois. As DUAS edicoes vieram
do 'Menor conserto' de RC-T-046, verbatim.

**Nenhuma medicao foi refeita.** Nao rodei nada, nao reabri a hipotese de §1, nao toquei nas
8 medicoes de §8, nao alterei severidade ou estado de RC-T-046, e nao reabri as quatro
propostas ja decididas em `outbox/propostas.md`.

### Edicao 1 — §7, linha 226

Antes:

```
- **Estado de execucao: `passou`.** Significa apenas que a execucao satisfez o criterio
```

Depois:

```
- **criterio de morte inaplicavel nesta rodada — antecedente nao estabelecida (§2), polaridade do consequente contestada (§6).** Significa apenas que a execucao satisfez o criterio
```

Texto de substituicao verbatim do bloco `## Menor conserto` de RC-T-046 (linhas 169-171),
inclusive a caixa baixa inicial e os simbolos `§2`/`§6` — `tarefa.md` transcreve os mesmos
como 'secao 2'/'secao 6' por normalizacao ASCII do proprio campo, e o documento editado usa
`§` em todas as demais referencias internas.

### Edicao 2 — §3, linha 117

Antes:

```
Sao **15 sitios de despacho e 6 papeis distintos** — `revisor-critico`,
```

Depois:

```
Sao **15 sitios de despacho e 7 papeis distintos** — `revisor-critico`,
```

A propria frase enumera 7 nomes (`revisor-critico`, `revisor-integrador`, o papel escrito na
tarefa, `montador-contexto`, `diretor`, `curador`, `planejador`). Correcao por leitura
direta, sem remedicao.

### Digests

| momento | sha256 de `outbox/resultado.md` | bytes |
|---|---|---|
| antes, congelado em `bundle/prova-contexto.md` como RES-T-046 | `6e21c913e29b5b9bf045eb7eb8807b4f7de3d6e49f807371cf33c259b86104f6` | 14649 |
| apos as duas edicoes de uma linha, antes desta §9 | `88897a04b980dcccfe9ec4a8ae057d6114f0c1cabdbfeb1fea0d0003dbe1e874` | 14746 |

Gerados por `sha256sum outbox/resultado.md` e `wc -c`. O digest final, com esta §9, e
posterior a este texto e por isso nao se auto-inclui — recomputavel pelo revisor.

### Duas anomalias que a edicao ordenada NAO cobre (papel §7)

Reporto antes de interpretar, e **nao consertei nenhuma das duas**: ambas caem fora das duas
edicoes que a ordem autoriza, e §10 do papel me proibe de alargar escopo aceito.

1. **A linha 226 ficou internamente contraditoria.** O 'Menor conserto' troca so a frase em
   negrito, e a oracao seguinte — *"Significa apenas que a execucao satisfez o criterio
   pre-registrado de §1"* — tinha `passou` como sujeito. Com o criterio agora declarado
   **inaplicavel**, a oracao afirma o contrario do negrito que a antecede. O conserto
   coerente exigiria mexer tambem na linha 227, que nem RC-T-046 ("Uma linha. Nada mais no
   documento muda.") nem `tarefa.md` autorizam. Decisao de merito do `revisor-critico`.
2. **O '6 papeis' sobrevive em §8, medicao 3, linha 239** — *"15 sitios de despacho e 6
   papeis em `despertar.js`"*. E o mesmo erro aritmetico da linha 117, no mesmo documento.
   RC-T-046 so pediu §3, e `tarefa.md` proibe explicitamente tocar nas 8 medicoes de §8.
   Fica registrado aqui em vez de silenciado.

Nao registrei nenhuma das duas em `outbox/propostas.md`: aquele arquivo esta com
`decidido_por: agente-1`, `decididas: 4` e um bloco `## Decisão de agente-1` fechado, e
acrescentar um quinto bloco reabriria a rodada de propostas que `tarefa.md` manda nao
reabrir. Ambas as anomalias sao internas a este artefato e chegam ao revisor por esta secao.

### Edicao 3 — as duas anomalias registradas acima, descarregadas por OP-243 (2026-08-31)

`OP-243` mediu que aplicar o `Menor conserto` de `RC-T-046` verbatim nao descarregava nenhuma
das duas anomalias que a `Edicao 3` acima ja documentava. Autorizacao explicita do dono para
consertar defeitos reais fora da fila (ver OP-243) cobre as duas linhas que `tarefa.md` e o
proprio `Menor conserto` deixavam sem dono:

1. **Linha 226 (agora corrigida).** A oracao que seguia a frase em negrito trocava de sujeito
   sem trocar de verbo — "a execucao satisfez o criterio" sobrevivia a um criterio que a mesma
   linha ja declarava inaplicavel. Reescrita para: "o criterio pre-registrado de §1 nao pode
   ser aplicado nesta rodada — nao ha 'passou' a declarar, e o que segue nao e hipotese provada
   nem claim confirmado." Nao mexi na frase em negrito nem em mais nada da linha.
2. **Linha 239 (agora corrigida).** "6 papeis" -> "7 papeis", mesma correcao aritmetica ja
   aplicada na `Edicao 2` (linha 117), pela mesma leitura direta (7 nomes na propria frase de
   §3): `revisor-critico`, `revisor-integrador`, o papel escrito na tarefa, `montador-contexto`,
   `diretor`, `curador`, `planejador`.

Nenhuma remedicao: as duas sao correcao de texto para que o documento pare de se contradizer,
nao mudanca de resultado. `RC-T-046` segue `aberta`/`maior` ate o revisor-integrador confirmar
que as duas edicoes bastam para levar o parecer a `resolvida` — decisao que este texto nao
toma por si.
