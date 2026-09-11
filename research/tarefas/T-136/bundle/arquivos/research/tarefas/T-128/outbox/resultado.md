---
id: RES-T-128
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-128
ator: agente-1
criado_em: 2026-08-31
atualizado_em: 2026-09-09
---

# RES-T-128 — `migrar.js promote`, os quatro portões, e a cobertura que faltava no portão 2

**Estado de execução: `passou`. Rigor alcançado: R2** (medição reproduzível, com controle
positivo e negativo, sem promover entidade de produção).

Esta é a **segunda volta** de `T-128`. A primeira entregou o comando e foi devolvida por
`RC-T-128`, bloqueante. O achado 1 (`OP-530`, guarda pós-escrita que era código morto) foi
consertado e encerrado; o achado 2 (`OP-579`) sobreviveu e **é o objeto desta volta**: o portão
2 tinha cobertura zero em teste. Esta entrega mede o portão 2 nas duas direções e prova a
cobertura por mutação.

---

## 0. O que mudou nesta volta, e só isso

| arquivo | mudança | sha256 (LF; `.gitattributes` declara `text=auto eol=lf`) |
|---|---|---|
| `research/testes/nucleo.test.js` | **+63 linhas**: um bloco de teste novo | `0fd9dd9c395b34ad69e66eb9edff00628575541fc63482b6be856c0ab6ec7ae7` |
| `research/ferramentas/migrar.js` | **nenhuma** — intocado nesta volta | `9e299a42999e54af094385bd9022a329cf68d33d9ed324ae1c8441da853cce44` |

`git diff --stat` sobre a superfície de código desta rodada: `1 file changed, 63 insertions(+)`.
Nenhum dos dois arquivos contém CRLF (contagem medida: 0), então o digest bruto e o normalizado
coincidem.

---

## 1. Ramo (a) do critério de morte — DUPLICATA: **não disparou**

Refeito nesta volta, e o denominador é declarado: **47** arquivos `.js` sob
`research/ferramentas/` (`find research/ferramentas -name "*.js" -type f | wc -l`).

Desses, **10** mencionam `propriedade.md` e apenas **3** escrevem nele. O critério não foi
"tem uma escrita no arquivo", e sim uma chamada de escrita cujo alvo é a *variável do caminho do
ledger* — `atomicWrite|writeFileSync|appendHistory` aplicado a `OWNERSHIP` / `ownershipPath`:

| arquivo | o que faz com a coluna `Fase` |
|---|---|
| `research/ferramentas/migrar.js` | `prepare-claim` e `prepare-retraction` **inserem** linha nova com `preparada`; `promote` é o único que **atualiza** para `migrada` |
| `research/ferramentas/preparar-linhagem.js` | insere com `preparada` **fixa no literal** (`linhaPropriedade`) |
| `research/ferramentas/recertificar.js` | reescreve **só** a célula `hash_legado`; não toca `Fase` |

Os outros 7 que mencionam `propriedade.md` (`evidencia.js`, `montar-contexto.js`,
`projetar-espinha.js`, `projetar.js`, `propriedade.js`, `tarefas.js`, `validar.js`) apenas leem
ou validam. `grep` por `migrada` em `research/ferramentas/*.js` devolve **escrita** somente em
`migrar.js`; em `projetar.js` e `projetar-espinha.js` as ocorrências são leitura de fase.

**Não há rota duplicada, e o ramo (a) não disparou.** O denominador acima é sobre
`research/ferramentas/`, que é onde a `tarefa.md` mandou procurar — não é afirmação sobre o
repositório inteiro.

---

## 2. Ramo (b) — PORTÃO FROUXO: **não disparou**, e agora com a prova que faltava

O critério exige *um teste que TENTA cada um dos três e espera recusa*. Estado por portão
**depois** desta volta:

| # | portão | erro | recusa exercitada por teste | onde |
|--:|---|---|---|---|
| 1 | fase é `preparada` ou `validada` | `FASE_NAO_PROMOVIVEL` | **sim** — tenta com `migrada` e com `legado` | `nucleo.test.js`, bloco antigo |
| 2 | `compare-claim` devolve `ok` | `DOSSIE_DIVERGE` | **sim — novo nesta volta** | `nucleo.test.js`, bloco novo |
| 3 | nenhum parecer bloqueante aberto | `PARECER_BLOQUEANTE_ABERTO` | **sim** | `nucleo.test.js`, bloco antigo |
| 4 | `Destino` existe em disco | `DESTINO_AUSENTE` | **sim** | `nucleo.test.js`, bloco antigo |

Mais a guarda pós-escrita (`PROMOCAO_INVALIDA`, o conserto de `OP-530`) e as duas guardas de
chamada (`--ator` ausente; `--motivo` com menos de 30 caracteres), todas já cobertas.

### 2.1 Por que o portão 2 estava descoberto

`promoteEntity` põe o portão 2 atrás de `if (/^C-[0-9]+$/.test(entityId))`. Todas as entidades
do bloco antigo são `TST-001`, `TST-002`, `TST-003` e `TST-404`, e **nenhuma casa com esse
padrão**: `comparePreparedClaim` nunca era chamada de dentro de `promoteEntity` em teste — nem
no caminho de recusa nem no caminho feliz.

### 2.2 O teste novo, e por que ele atravessa nas duas direções

Só a recusa não bastaria: **um portão que recusasse tudo também passaria num teste que só mede
recusa.** Por isso o bloco tem os dois lados, sobre a mesma fixture — `obsidian/brain/REGISTRY.md`
copiado da raiz legada real, `propriedade.md` semeado com histórico companheiro, e `prepareClaim`
gravando os três digests legados que a comparação confere (escrever a linha do ledger à mão
pularia justamente o objeto do teste):

- **recusa** — o `REGISTRY` deriva *depois* da preparação (um byte acrescentado), então
  `legado_registry_sha256` para de bater. Medido: `DOSSIE_DIVERGE`, mensagem
  *arquivo REGISTRY mudou desde a preparacao*. O teste também assere que o ledger sai **byte a
  byte idêntico**: o portão recusa **antes** de escrever;
- **convergente** — sem deriva, `promote` atravessa e devolve `comparacao.aplicavel: true`,
  `comparacao.ok: true`, `issues: []`, e a linha vira `| migrada |` mais `| research |`.

O campo `aplicavel` é o que torna o verde verificável: sem ele, `comparacao: null` seria
indistinguível entre *comparou e passou* e *nem comparou* — que era exatamente o estado anterior.

### 2.3 A prova de que a cobertura é real: mutação

`OP-579` pré-registrou o próprio critério de morte: *se, com os dois casos escritos, remover o
portão 2 inteiro de `migrar.js` continuar deixando `npm test` verde, o diagnóstico está errado*.
Medido removendo as 6 linhas do portão em `migrar.js`, com o arquivo restaurado em seguida por
`git checkout --` e o digest conferido de volta:

| cenário | `research/testes/nucleo.test.js` |
|---|---|
| portão 2 presente, com o teste novo | **22 pass, 0 fail** |
| portão 2 **removido**, com o teste novo | **21 pass, 1 fail** — o teste novo mata o mutante |
| portão 2 **removido**, teste novo excluído por `--test-skip-pattern` — *isto é a suíte de antes* | **21 pass, 0 fail** — cega |

A terceira linha confirma o diagnóstico de `OP-579`; a segunda o fecha. `OP-579` também previa a
hipótese alternativa (*se `comparePreparedClaim` passar a ser chamada incondicionalmente, este
achado morre sozinho*) — não é o caso: o `if` continua lá, e o que mudou foi a cobertura, não o
portão.

---

## 3. Ramo (c) — REGRESSÃO: **não disparou**

### `npm test` (`node test/run.js`, 8 arquivos, `nucleo.test.js` incluído)

```
tests 340   pass 338   fail 0   skipped 2   duration_ms 90883.1175
```

Os 2 pulados são pulos declarados pela própria suíte, não falhas.

### `node research/ferramentas/validar.js` — **falha, e a falha não é minha**

```
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

**A medição que separa pré-existente de regressão** é o que fecha o ramo (c): com a minha mudança
**revertida** (`git checkout -- research/testes/nucleo.test.js`), `validar.js` devolve o **mesmo**
erro, no mesmo arquivo, com a mesma contagem de 1. A mudança foi restaurada em seguida e
`git diff --stat` volta a `63 insertions(+)`.

O arquivo que falha, `research/evidencias/brain/C-020/evidencia.md`, está **fora** da minha
superfície de escrita, que é um único arquivo de teste. O critério (c) diz *se passarem a falhar
por causa desta mudança*; a medição mostra que não.

O achado já tem rota própria: a ordem desta rodada o trouxe como `OP-627` — *preparar `C-020`
colide com `RC-C-020` achado 2: `estado_epistemico` é derivado do símbolo do `REGISTRY` e não
aceita flag, então `hipotese_experimental` + `confirmado_no_escopo` + rigor abaixo de R3 não tem
entrada honesta*. **Não abri oportunidade nova**, para não duplicar, e não consertei, porque
`DESPERTAR.md` §6 manda não consertar o que não é meu nesta rodada.

`validar.js` também emitiu 3 avisos de digest fora do protocolo
(`research/migracao/propriedade.md`, `OP-698`, `RC-T-159-r3`). Aviso não derruba `ok`, e nenhum
dos três arquivos é meu.

---

## 4. Ambiente da medição

O único número de tempo publicado aqui é o `duration_ms` de `npm test`, e ele é **informativo**,
nunca portão — nenhuma condição de aprovação desta entrega depende de tempo. Estado da máquina no
instante da corrida (`Get-CimInstance`): carga de CPU **15%**, memória livre **8.633 MB** de
**24.280 MB**, **12** núcleos. Esta máquina roda agendas autônomas concorrentes — durante esta
rodada havia outros atores escrevendo em `T-135` e `T-180` —, então **parede de uma sessão não é
denominador** (`OP-440`), e este número não serve de base de custo para outra tarefa.

---

## 5. O que o comando deliberadamente NÃO faz

Reafirmado por leitura do código nesta volta, sem mudança de comportamento:

- **não promove em lote.** Uma entidade por chamada, com `--motivo` próprio de no mínimo 30
  caracteres. Promoção em massa esconderia qual foi conferida;
- **não atribui classificação.** `rigor`, `estado_epistemico` e `originalidade` não são tocados:
  transferir autoridade não é reclassificar;
- **não escreve em `fontes-legadas/`**, e o `hash_legado` continua exigindo a origem viva mesmo
  depois de `migrada`;
- **não desfaz a promoção quando só o histórico falha.** Grava `historico.gravado: false` no
  retorno e avisa em `stderr`; desfazer ato canônico correto por causa de log ausente trocaria um
  defeito por outro;
- **não decide.** Recusa o que não pode passar e escreve o que pode. Quem decide **se** uma
  entidade deve ser promovida é o `revisor-integrador`;
- **e nesta volta nenhuma entidade de produção foi promovida.** Toda medição rodou em raiz
  temporária (`fs.mkdtempSync`), removida no `finally`.

---

## 6. Anomalias e limitações — nada silenciado

1. **`migrar.js` ficou mutado no disco vivo por cerca de 40 segundos** durante a medição da §2.3,
   e esta máquina tem agendas concorrentes. O arquivo foi restaurado por `git checkout --` e o
   digest conferido de volta em
   `9e299a42999e54af094385bd9022a329cf68d33d9ed324ae1c8441da853cce44`. Se outro ator tivesse
   chamado `promote` naquela janela, teria promovido sem o portão 2. Não há evidência de que
   ocorreu — nenhuma linha de `propriedade.md` mudou de fase —, mas a janela existiu e fica
   declarada. Mutar uma cópia isolada teria evitado o risco, e é o que eu faria de novo;
2. **o portão 2 vale só para `C-NNN`.** `propriedade.md` também tem linhas `R-`, `STV-`, `IPR-`,
   `CCL-`, `MER-` e `ICG-`, e para todas elas `comparacao.aplicavel` é `false`: promovem sem
   comparação de shadow read. Isso é desenho declarado no código (retratação não tem
   `compare-claim`), não defeito — mas significa que a proteção do portão 2 **não** cobre a maior
   parte das famílias de entidade, e o teste novo não muda isso;
3. **`bloqueios()` indexa parecer por igualdade exata de alvo** e ignora alvo em faixa
   (`OP-580`, roteada como objeto próprio no evento 000010 desta tarefa). O portão 3 herda esse
   ponto cego. Não é objeto desta tarefa e não foi tocado;
4. **`validar.js` falha por `C-020`** — §3, `OP-627`, pré-existente e medido como tal;
5. **achado da montagem que não conseguiu canal.** `validarFechoDependencias` de
   `montar-contexto.js` exige que toda dependência estática de código congelado esteja em
   `Arquivos` **ou** em `Exclusões`, mas `researchFrameworkSource` só resolve caminho que comece
   por `research/`. A consequência é estrutural: `lib/legado.js` e `lib/registry-parser.js` —
   dependências diretas de `migrar.js`, e é `parseRegistryFile` que o **portão 2 compara** — não
   podem entrar em bundle nenhum e caem obrigatoriamente em `Exclusões`. Quem executar uma tarefa
   sobre o portão 2 nunca vê o parser de que ele depende. Tentei registrar pelo canal do papel
   (§9.5) e ele recusou: `node research/ferramentas/propor.js iniciar --task-dir
   research/tarefas/T-128` devolve `ja existe: ...outbox/propostas.md`, porque o arquivo desta
   pasta já foi decidido por `agente-3` em 2026-08-31 e a ferramenta não reabre. Registro aqui
   para não silenciar; criar a oportunidade é ato de outro ator.

---

## 7. Veredito, ramo por ramo

| ramo | veredito | medição que sustenta |
|---|---|---|
| **(a) DUPLICATA** | **não disparou** | 47 `.js` varridos, 3 escritores do ledger, 1 único que grava `migrada` |
| **(b) PORTÃO FROUXO** | **não disparou** | 4 de 4 portões com recusa exercitada por teste; portão 2 provado por mutação — 1 fail com o mutante, 0 fail sem o teste novo |
| **(c) REGRESSÃO** | **não disparou** | `npm test` 338 pass / 0 fail; `validar.js` falha idêntica com e sem a mudança |

`passou` aqui significa **apenas** que a execução satisfez o critério pré-registrado. Não é claim
promovido, não é mérito julgado, e o comando continua sem jamais ter promovido uma entidade real.

---

## 8. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** A estrutura é: *um portão condicionado a um predicado de identidade
(`if (/^C-[0-9]+$/...)`) fica invisível a uma suíte cujas fixtures usam um vocabulário de
identidade diferente (`TST-NNN`) — e o verde da suíte passa a ser consequência do próprio ponto
cego, não evidência contra ele.*

Frentes candidatas nomeadas, todas dentro do que este bundle já contém:

- `validar.js` — `FASES_ISENTAS` e `validateCriticalReviews` são condicionados a valor de fase e
  a igualdade de alvo; `OP-580` já é uma instância desta mesma classe, com predicado de alvo
  exato contra alvo em faixa;
- `projetar.js` e `projetar-espinha.js` — ramos guardados por `fase === "migrada"` que, até hoje,
  **nenhuma entidade real jamais exerceu**, porque nenhuma esteve em `migrada`.

**Custo real de testar:** baixo, e medido aqui — o bloco desta volta custou 63 linhas e cerca de
250 ms, reusando fixture que já existia. **Risco de falsa analogia:** moderado. A receita só vale
onde o predicado guarda um portão *e* as fixtures compartilham um vocabulário estreito; onde o
ramo é inalcançável por razão de domínio, e não por escolha de fixture, escrever o teste não mede
nada, e o certo é declarar o ramo inalcançável. Transferência gera hipótese, não prova.
