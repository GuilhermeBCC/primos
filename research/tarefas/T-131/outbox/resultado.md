---
id: RES-T-131
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-131
ator: agente-1
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# RES-T-131 — `projetar.js` enumera pela união e publica a distância entre as camadas

**Estado de execução: `passou`.** Os três ramos do critério de morte foram medidos e nenhum
disparou. **Reentrega** após devolução por defeito formal (evento `000010`, ator `agente-3`).

> **Esta reentrega não rejulga mérito.** O parecer `RC-T-131` (severidade `maior`, não
> bloqueante) segue como está. O que muda aqui é a forma da entrega, mais os dois defeitos de
> conteúdo que a devolução mandou levar junto.

---

## 0. O que a devolução cobrou, e onde está a resposta

| cobrança do evento `000010` | onde |
|---|---|
| FALTA 1 — `index.md` **antes e depois** | §2 |
| FALTA 2 — saída de `npm test` e de `validar.js`, com comando | §5 |
| defeito (i) — critério de encerramento mente no regime `so_legado=0, so_research>0` | §3 |
| defeito (ii) — `AGENTS.md` §2.4 é endereço errado da norma de autoridade | §4 |
| ATENDIDAS — reconciliação com números e lista dos 10; autoridade não mudou | §2, §6 |

**Sobre o texto sugerido pela devolução:** medi de novo antes de aplicar, como §9.1 manda. Os
dois defeitos reproduzem exatamente como descritos, com uma diferença que registro em §4: o
endereço `AGENTS.md` §2.4 vem do próprio `tarefa.md`/`instrucoes.md` (bundle congelado, item 3
das instruções), não foi inventado pela execução. Corrigi na projeção; o bundle não se
reescreve.

**Números da devolução que não reproduzem, e a razão é a que ela mesma dá.** A devolução mediu
`npm test` 242 passando de 244 e `validar.js` 4665 documentos; eu meço agora 245 de 247 e 4667.
O baseline sem os meus dois testes é 243 de 245 (§5). Os documentos crescem a cada rodada do
próprio fluxo — eventos, oportunidades, logs. **Por isso o número sem o comando ao lado não se
distingue de erro, que é exatamente o que a devolução reprovou.** Todos os números abaixo saem
com o comando que os produziu.

---

## 1. A troca cega foi recusada, e essa é a decisão da entrega

A tarefa pedia enumerar de `research/`. **Medido antes de codar:** o `REGISTRY` tem **80**
claims e `research/evidencias/brain/` tem **70** dossiês. Trocar a fonte publicaria 70 e sumiria
com **10** — `C-012`, `C-013`, `C-020`, `C-043`, `C-044`, `C-083`, `C-092`, `C-093`, `C-094` e
`C-112` — sem nenhum sinal para o leitor.

Projeção que encolhe sem se declarar é **pior** que projeção legada, porque parece completa. É o
ramo (a) do critério de morte, e ele existia justamente para impedir que eu fizesse o que foi
pedido literalmente.

**O que foi feito no lugar:** a lista passa a ser a **união** das duas camadas, cada claim
carrega `presente_em` (`ambos` | `so_legado` | `so_research`), e a projeção **publica a
distância**.

---

## 2. `index.md` antes e depois

**Comandos.** O commit que mudou `projetar.js` por `T-131` é `d14ff8ee`; o pai por extenso é
`8e2e963856ec3829a61acff4579a0f5ea817aa5c`. O SHA do pai foi obtido por
`git rev-list -1 --skip=1 d14ff8ee` e usado por extenso — **sem `^`** —, por `agente-cientifico`
§6.5.

```
git show 8e2e963856ec3829a61acff4579a0f5ea817aa5c:research/projecoes/index.md
node research/ferramentas/projetar.js
```

**Digests, `sha256` com `CRLF → LF`** (política `* text=auto eol=lf` de `.gitattributes`):

| versão | linhas | `sha256` (LF) |
|---|---|---|
| ANTES (`8e2e963856ec...:research/projecoes/index.md`) | 130 | `0b7a58ec4cce2f1a9a4e3ac8007d1463134a2ffa3923395b5a5ff5f6733ee552` |
| DEPOIS (disco, após este conserto) | 152 | `b6e8dd6dbff15baaad1b0b4f50376aa0376cf1a1db5e7569cf4d49666d4c1527` |

Comando dos digests:
`git show <sha>:research/projecoes/index.md | tr -d '\r' | sha256sum` e
`tr -d '\r' < research/projecoes/index.md | sha256sum`.

### ANTES — `git show 8e2e963856ec...:research/projecoes/index.md`, linhas 12–21

```
- Claims: 80
- Confirmados: 72
- Parciais: 4
- Retratados: 4
- Retratacoes registradas: 13
- **Contestados** (parecer critico bloqueante aberto): 0
- **Contradicao no REGISTRY** (prosa diz retratado, tabela diz outra coisa): 1
- **Com vizinhanca externa registrada**: 3

> `VIZINHANCA EXTERNA` aponta trabalho publicado FORA deste projeto que incide sobre o
```

`grep -c 'Reconcilia'` nessa versão devolve **0**: a seção não existia.

### DEPOIS — `research/projecoes/index.md`, linhas 18–42

```
- **Contradicao no REGISTRY** (prosa diz retratado, tabela diz outra coisa): 1
- **Com vizinhanca externa registrada**: 3

## Reconciliacao das duas camadas

> A lista acima e a UNIAO de `research/evidencias/brain/` com a tabela do `REGISTRY`, e nao
> uma nem outra. Ate 2026-08-31 ela saia so do legado; enumerar so de `research/` teria
> publicado menos claims sem dizer quais faltavam, que e pior — projecao que encolhe sem se
> declarar parece completa.

> **Isto nao e autoridade.** Enquanto a fase for `preparada`, o CONTEUDO do claim continua
> vindo do legado (`AGENTS.md`:252, sob "## 4. Onde esta a norma"; a tabela por entidade e
> `research/migracao/propriedade.md`). O que esta secao mede e quem esta na lista, nao de onde
> vem o texto de quem esta nela.

- nas duas camadas: **70**
- so no legado, ainda sem dossie em `research/`: **10** — C-012, C-013, C-020, C-083, C-112, C-043, C-044, C-092, C-093, C-094
- so em `research/`, sem linha no `REGISTRY`: **0**

> **Quando a leitura do legado pode cair:** quando as duas listas acima ficarem vazias
> E todas as entidades estiverem em fase `migrada`. As duas condicoes, nao uma. Hoje
> falta dossie em `research/` para 10 claim(s), e nenhuma das 630 entidades do manifesto alcancou a fase `migrada`
> — a promocao tem comando proprio desde 2026-08-31 (`migrar.js promote`) e e ato do
> revisor-integrador, nao desta projecao.
```

### O que o antes/depois mostra, e que só aparece com os dois lado a lado

**`- Claims: 80` é idêntico nas duas versões.** A contagem visível não mudou — o que mudou é
**de onde a lista sai** (união, não só o `REGISTRY`) e o fato de a distância entre as camadas
passar a ser **publicada**. Sem o "antes", a seção nova pareceria ter corrigido uma contagem
errada; ela não corrigiu contagem nenhuma. **Isso é o ramo (a) não disparando:** os 80 continuam
80 justamente porque a troca cega foi recusada.

---

## 3. Defeito (i) — o critério de encerramento mentia no regime que ele existia para tornar visível

**Reproduzido, não aceito por sugestão.** Antes do conserto, o ramo em `renderIndex` era
condicionado a `graph.meta.stats.claims_so_legado` **sozinho**. No regime `so_legado == 0` com
`so_research > 0` ele caía no ramo `else` e publicava *"As duas camadas enumeram o mesmo
conjunto"* **duas linhas abaixo** da linha que lista os claims que só existem em uma delas.

**Controle positivo:** o mesmo script, apontado para o `projetar.js` de `bfe85ba6` (antes do
conserto), tem de **falhar** — e falha exatamente no regime nomeado, e só nele.

```
git show bfe85ba6:research/ferramentas/projetar.js > research/ferramentas/projetar-antes-T131.tmp.js
node research/tarefas/T-131/outbox/codigo/regime-so-research.js research/ferramentas/projetar-antes-T131.tmp.js
rm -f research/ferramentas/projetar-antes-T131.tmp.js
```

Saída (código de saída `1`):

```
PASSOU  so_legado=10 so_research=0  (regime de hoje)
FALHOU  so_legado=0  so_research=3  (o regime que mentia)
        publica "As duas camadas enumeram o mesmo conjunto": true (esperado false)
        linha: > **As duas camadas enumeram o mesmo conjunto.** Falta so a fase: a leitura do legado
PASSOU  so_legado=4  so_research=3  (as duas divergem)
PASSOU  so_legado=0  so_research=0  fase incompleta
PASSOU  so_legado=0  so_research=0  fase completa

4/5 regimes corretos, 1 falhando
```

**Depois do conserto**, `node research/tarefas/T-131/outbox/codigo/regime-so-research.js`
(sem argumento, mede o `projetar.js` vivo), código de saída `0`:

```
PASSOU  so_legado=10 so_research=0  (regime de hoje)
PASSOU  so_legado=0  so_research=3  (o regime que mentia)
PASSOU  so_legado=4  so_research=3  (as duas divergem)
PASSOU  so_legado=0  so_research=0  fase incompleta
PASSOU  so_legado=0  so_research=0  fase completa

5/5 regimes corretos, 0 falhando
```

**O conserto:** o gatilho passou a ser `claims_so_legado + claims_so_research`, e o texto nomeia
**qual** das duas divergências está aberta (`descreveDivergencia`), em vez de assumir que é
sempre falta de dossiê. O script está em `outbox/codigo/regime-so-research.js` (§9.6 autoriza
`outbox/codigo/*.js`), e o regime foi ancorado em `research/testes/nucleo.test.js` para não
regredir — ver §5.

### Um terceiro enunciado da mesma classe, achado ao consertar (§7: anomalia não se silencia)

A **segunda metade** do mesmo critério dizia, em prosa fixa, *"a fase `migrada` ainda nao foi
alcancada por nenhuma entidade"*. Isso é literal, não medido: no dia da primeira promoção a
linha passaria a mentir do mesmo jeito, e no mesmo parágrafo que eu estava certificando.

**Declaro que ampliei o conserto para incluí-la**, porque é o bloco que a devolução mandou
consertar e deixar uma mentira conhecida ali dentro seria pior. `buildGraph` passou a publicar
`entidades_total` e `entidades_migradas`, contados de `research/migracao/propriedade.md`, e o
texto sai de `descreveMigracao`. **Hoje isso rende "nenhuma das 630 entidades do manifesto
alcancou a fase `migrada`"** — o mesmo fato de antes, agora contado. As 630 batem com
`AGENTS.md`:253 (*"as 630 estão nessas três fases, nenhuma chegou a `migrada`"*).

Isto **não** toca a autoridade: `applyResearchOwnership` segue intocado (§6). Contar em que fase
a entidade está é diferente de mudar de onde vem o conteúdo dela.

---

## 4. Defeito (ii) — `AGENTS.md` §2.4 é o endereço errado

**Conferido no corpo, não aceito por sugestão:**

```
grep -n '^### 2\.\|^## ' AGENTS.md
```

- `AGENTS.md`:66 → `### 2.4 Todo número cita sua fonte`;
- `AGENTS.md`:238 → `## 4. Onde está a norma`;
- `AGENTS.md`:251–255 → *"`legacy/` foi excluída em 2026-08-26 … O conteúdo legado que o
  manifesto declara continua autoritativo enquanto a entidade estiver em fase `legado`,
  `preparada` ou `validada` — as 630 estão nessas três fases, nenhuma chegou a `migrada`"*.

`grep -n '2\.4' research/ferramentas/projetar.js` achava o endereço errado em **duas**
ocorrências: `:245` (comentário) e `:432` (texto renderizado, que ia parar em `index.md`). As
duas foram corrigidas para `AGENTS.md`:252, sob `## 4. Onde está a norma`, mais o ponteiro para
`research/migracao/propriedade.md`, que é a tabela por entidade.

**Registro a procedência do erro, e ela não é da execução:** `AGENTS.md` §2.4 aparece como
endereço da norma de autoridade no item 3 do próprio `instrucoes.md` e do `tarefa.md`
(*"`applyResearchOwnership` ja faz isso e a regra e de `AGENTS.md` §2.4"*). A execução propagou
o endereço do bundle. **Não reescrevo o bundle congelado** — §9.1 é explícito, faixa autenticada
por `sha256` não se reescreve depois do resultado. Corrigi onde a projeção publica, que é a
superfície lida, e declaro aqui a origem para quem for consertar o texto da tarefa.

---

## 5. `npm test` e `validar.js` — as saídas, com os comandos

### `npm test`

```
npm test
```

Cauda da saída:

```
ℹ tests 247
ℹ suites 0
ℹ pass 245
ℹ fail 0
ℹ cancelled 0
ℹ skipped 2
ℹ todo 0
ℹ duration_ms 37736.5638
```

Os 2 `skipped` são declarados no próprio output e não são falha:
`frontend nao contem escrita nem segunda fonte estatica do grafo` e
`CLI retorna codigo diferente de zero para Registry invalido`, ambos com a justificativa
*"sai com a pasta"* (`legacy/`).

**Baseline, para o delta não ser afirmado sem medida.** Restaurei o `nucleo.test.js` de
`bfe85ba6` sobre o `projetar.js` já consertado e rodei de novo:

```
git show bfe85ba6:research/testes/nucleo.test.js > research/testes/nucleo.test.js
npm test
```

```
ℹ tests 245
ℹ pass 243
ℹ fail 0
ℹ skipped 2
```

**Delta = +2 testes, +2 passando, 0 falhando** — exatamente os dois que acrescentei
(`git diff --numstat bfe85ba6 HEAD -- research/testes/nucleo.test.js` → `44	0`, isto é 44
inserções e 0 remoções, nenhum teste existente afrouxado ou removido; o repositório tem hook de
autocommit, então o diff é contra `bfe85ba6` e não contra a árvore de trabalho). O `nucleo.test.js` foi restaurado ao meu conserto antes
da medição final acima.

Os dois testes novos, em `research/testes/nucleo.test.js`:

1. `criterio de encerramento nao declara coincidencia enquanto qualquer camada divergir` —
   percorre os quatro regimes, e não só o vivo. Foi por só o regime vivo ser exercível que o
   defeito (i) passou;
2. `a projecao cita a norma de autoridade no endereco que existe` — ancora `AGENTS.md`:66 como
   §2.4 e `AGENTS.md`:252 como a norma de autoridade, e recusa `AGENTS.md` §2.4 em `index.md`.

### `validar.js`

```
node research/ferramentas/validar.js
```

Saída completa (código de saída `0`):

```
[RESEARCH] PASSOU: 4667 documentos, 4667 IDs
```

### `projetar.js`

```
node research/ferramentas/projetar.js
```

```
[PROJECAO] PASSOU: 80 claims, 13 retratacoes
[PROJECAO] 3 claim(s) com vizinhanca externa registrada — selo neutro, nao e apoio nem contestacao.
[PROJECAO] AVISO: 1 claim(s) com contradicao no REGISTRY — a projecao marca, nao resolve: resolver e revisao cientifica sobre o registro canonico.
```

`sha256` (LF) de `research/ferramentas/projetar.js` após o conserto:
`32c39e5c820a159e04e6e4ccb68193de9cd093c3b25b700826bbed7482d43b13`
(`tr -d '\r' < research/ferramentas/projetar.js | sha256sum`).

---

## 6. Autoridade não mudou, e a entrega afirma isso explicitamente

`applyResearchOwnership` continua sobrepondo campos **apenas** em fase `migrada`
(`research/ferramentas/projetar.js`:77 — `if (!ownership || ownership.fase !== "migrada") return claim;`,
linha inalterada por esta tarefa e por este conserto). Enquanto a fase for `preparada`, o
conteúdo do claim segue vindo do legado, por `AGENTS.md`:252 — **não** por §2.4, ver §4.

**Enumerar é dizer quem está na lista; autoridade é dizer de onde vem o conteúdo de quem está
nela.** As duas se parecem e são coisas diferentes — o ramo (b) do critério de morte existia
para essa confusão, e não disparou.

O que o conserto acrescentou ao lado da autoridade — `entidades_total` e `entidades_migradas` —
é **leitura** do manifesto para uma frase de texto, não caminho de conteúdo: nenhum campo de
claim passa a vir de outro lugar por causa dele.

---

## 7. Veredito, ramo por ramo

| ramo | veredito | como foi medido |
|---|---|---|
| **(a) TRUNCAMENTO SILENCIOSO** | **NÃO DISPAROU.** A projeção publica 80 claims e nomeia os 10 que só existem no legado | `node research/ferramentas/projetar.js` → `80 claims`; `index.md` §Reconciliacao lista os 10 (§2) |
| **(b) AUTORIDADE TROCADA** | **NÃO DISPAROU.** `applyResearchOwnership` intocado; sobreposição só em `migrada` | `projetar.js`:77, linha inalterada (§6) |
| **(c) REGRESSÃO** | **NÃO DISPAROU.** `npm test` 245/247, 0 falhando; `validar.js` PASSOU com 4667 documentos; `projetar.js` regenera com 80 claims e 13 retratações | comandos e saídas em §5 |

---

## 8. O teste mudou de enunciado, e não foi afrouxado

`"projecao viva representa o REGISTRY completo"` afirmava `graph.claims.length ===
registry.claims.length`. Com a união, essa igualdade vale **só enquanto** não houver dossiê sem
linha no legado — ela viraria falsa exatamente no caso que a mudança existe para tornar visível.

Passou a afirmar a **relação**, que é verdadeira nos dois regimes:

- `claims.length === registry.claims.length + so_research.length`
- `ambos + so_legado.length === registry.claims.length`
- cada ID em `so_legado` sai marcado `presente_em: "so_legado"`
- `renderIndex` contém a seção de reconciliação — a distância tem de ser **publicada**, não só
  calculada

O piso `>= 79` do REGISTRY continua, pela razão que o comentário dele já declarava. Este
conserto **não** mexeu nesse teste: `git diff --numstat bfe85ba6 HEAD -- research/testes/nucleo.test.js`
devolve `44	0` — 44 inserções e 0 remoções (§5).

---

## 9. Oportunidades que a ordem roteou para esta rodada

- **`OP-534`** — *o bundle omite 4 das 5 `ENTRADAS POR CAMINHO`*. **Confirmo, e ela alcança
  este conserto:** `find research/tarefas/T-131/bundle/arquivos -type f` devolve 37 arquivos, e
  `projetar.js`, `projetar-espinha.js`, `research/evidencias/brain/` e `nucleo.test.js` **não
  estão entre eles**. Toda a §3, a §4, a §5 e a §6 foram medidas na cópia viva, pela mesma razão
  que a devolução declarou ao medi-las: o objeto da tarefa não está no bundle. **Declaro o
  conflito em vez de omiti-lo** (papel §0.5) — é defeito da montagem, já registrado, e não o
  conserto sozinho na outbox. A oportunidade fica aberta;
- **`OP-533`** — *`presente_em` e `graph.reconciliacao` existem no `graph.json` e nenhum
  consumidor os lê*. **Li; o arquivo é um registro sem corpo preenchido** (seções
  `## Oportunidade`, `## Por que vale`, `## Critério de morte` vazias). Não a resolvo aqui:
  o `CRITERIO DE ACEITACAO` de `T-131` não pede consumidor, e fazer `public/index.html` e a API
  de `brain.js` lerem o campo é trabalho de outra tarefa, com critério de morte próprio. Fica
  aberta;
- as outras 10 da ordem (`OP-236`, `OP-237`, `OP-247`, `OP-250`, `OP-252`, `OP-257`, `OP-259`,
  `OP-260`, `OP-266`, `OP-271`) chegaram por `papel_alvo declarado`, são sobre labs e bundles de
  `T-053`/`T-059`/`T-075`/`T-076`/`T-077`/`T-079`, e nenhuma toca `projetar.js` nem a projeção.
  Nada a fazer nesta rodada;
- `oportunidades_omitidas`: 81 de 93 ficaram fora do teto de 12. Registro que **não** as li —
  `node research/ferramentas/oportunidades.js listar --papel-alvo agente-cientifico --estado aberta`
  lista o resto.

---

## 10. O que isto NÃO resolve

**Não solta `fontes-legadas/`.** Este era o item 2 de três, e os outros dois seguem de pé:

1. faltam **10 dossiês** (`T-127` prepara 8; `C-012` e `C-013` ficam fora por contradição viva
   registrada em `OP-020`);
2. **630 linhas** de `propriedade.md` declaram `origem_legada` em `fontes-legadas/` com
   `hash_legado`, e `propriedade.js` exige o arquivo vivo e batendo **em toda fase, inclusive
   depois de `migrada`**. Nenhuma migração solta um byte dali. É decisão de norma, não conserto.

E não promove nada: as 70 entidades seguem em `preparada`, e promover é ato do
revisor-integrador com comando próprio (`migrar.js promote`, de `T-128`).

**Instrução 5 continua não executada**, como o parecer `RC-T-131` já registrou: não comparei
`projetar-espinha.js` com `enumerarClaims` para achar reuso, e as duas enumerações sobre
`research/evidencias/brain/` seguem separadas. Não a executo nesta rodada porque a devolução é
por **defeito formal** e o escopo dela são os dois defeitos nomeados mais a evidência faltante;
executar a instrução 5 agora seria trabalho novo sob uma devolução de forma. Fica para quem
julgar o mérito decidir se pede tarefa derivada.

---

## 11. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.**

**Estrutura abstrata:** *um mecanismo escrito para tornar um estado futuro visível é testado
apenas no estado presente, e por isso mente exatamente no dia para o qual foi escrito.* O ramo
`else` do critério de encerramento só era alcançável no regime que ainda não existe — então
nenhuma execução real jamais o exercitou, e ele saiu errado sem que nada apitasse.

**Frentes candidatas, todas neste repositório:**

- os ramos de `validar.js` e `propriedade.js` que só disparam em fase `migrada` — nenhuma
  entidade chegou lá, logo nenhum deles jamais rodou contra dado real;
- `migrar.js promote` (escrito por `T-128`), cujo caminho de sucesso nunca foi exercido por
  uma promoção de verdade;
- toda prosa gerada que afirma um estado global em literal em vez de contá-lo — a mesma classe
  do terceiro enunciado da §3.

**Custo real de testar:** baixo e conhecido — é o que fiz aqui: injetar o estado futuro num
grafo sintético e afirmar sobre o texto publicado. Os dois testes da §5 custaram 44 linhas.

**Risco de falsa analogia:** o padrão vale para **texto derivado de estado**, onde a saída é
inspecionável barato. Não se transfere para ramos cujo estado futuro exige migrar dados de
verdade: ali o teste sintético prova que o ramo renderiza, não que o dado real o alcança da
forma suposta. Confundir os dois compraria confiança sem medição — que é o defeito consertado
aqui, com outro nome.
