---
id: RC-T-128
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-128
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-08-31
atualizado_em: 2026-09-03T15:10:11-03:00
---

# RC-T-128 — a guarda pos-escrita nunca dispara: validateResearch RETORNA o veredito e promoteEntity descarta o retorno, entao promocao que invalida o repositorio nao e desfeita

## Contrato e execução

**Prometido.** `tarefa.md` item 4, textualmente: *"Rode `validar.js` depois de escrever; se ele
reprovar por causa da promocao, DESFACA a escrita e devolva o erro"*. E o critério de morte (b):
*"a prova e um teste que TENTA cada um dos tres e espera recusa"* — os três sendo `compare-claim`
não-`ok`, parecer bloqueante aberto, e fase fora de `preparada`/`validada`.

**Medido.** O comando `migrar.js promote` existe, escreve as duas colunas juntas na linha exata, e
os quatro portões estão no código. Mas:

1. a guarda pós-escrita **não confere o veredito do validador**. `validateResearch`
   (`validar.js:744`) **retorna** `{ ok, issues, warnings, files, ids }` e não lança em reprovação;
   `migrar.js:322-328` chama a função dentro de um `try` e **descarta o retorno**, de modo que só um
   erro de runtime dispara o rollback. Repositório inválido passa;
2. o portão 2 (`DOSSIE_DIVERGE`) **não é exercitado por nenhum teste**, e o rollback
   (`PROMOCAO_INVALIDA`) tampouco. `grep -rn "PROMOCAO_INVALIDA\|DOSSIE_DIVERGE" research/testes/`
   devolve vazio.

**A lacuna.** A entrega afirma em §6 que *"os quatro portões recusam, e a recusa de cada um é
exercitada por teste"*. A própria §3 da entrega contradiz isso: a coluna "onde foi exercitado" do
portão 2 diz **"produção"**, não "teste". Duas afirmações do mesmo documento sobre o mesmo fato, e a
mais forte é a que subiu ao veredito.

## Achados

### 1 — `bloqueante` — a guarda pós-escrita é código morto: o veredito do validador é descartado

`migrar.js:322-328`:

```js
try {
  const { validateResearch } = require("./validar.js");
  validateResearch(projectRoot);          // <- retorno descartado
} catch (erro) {
  atomicWrite(ownershipPath, antes);
  throw migrationError("PROMOCAO_INVALIDA", ...);
}
```

`validateResearch` **retorna** `{ ok: issues.length === 0, issues, ... }` (`validar.js:744`) e só
lança em erro de runtime. O `catch` nunca vê uma reprovação de validação, logo `atomicWrite(antes)`
nunca roda por esse motivo.

**Reproduzido**, na mesma raiz temporária que o teste do próprio commit monta:

```
validateResearch ANTES  -> ok: false  issues: 8
promoteEntity           -> ok: true  de: preparada  para: migrada
validateResearch DEPOIS -> ok: false  issues: 8
linha gravada: | TST-001 | research | ... | migrada | ... |
ESCRITA FOI DESFEITA? NAO
```

O comando devolveu `ok: true` e deixou o manifesto canônico escrito contra um repositório que o
validador reprova com 8 erros. Isto é exatamente o que o item 4 da `tarefa.md` proíbe, e a §4 da
entrega descreve o comportamento oposto ao implementado.

**Menor conserto:** ler o retorno —
`const r = validateResearch(projectRoot); if (!r.ok) throw new Error(r.issues.slice(0,5).join("; "));`
dentro do `try`, mantendo o `catch` que já desfaz. Mais um teste que promove numa raiz que o
validador reprova e espera `PROMOCAO_INVALIDA` **com a linha de volta em `preparada`**.

### 2 — `bloqueante` — o portão 2 tem cobertura zero, e a causa é estrutural, não esquecimento

O portão 2 está atrás de `if (/^C-[0-9]+$/.test(entityId))` (`migrar.js:292`). **Todas** as
entidades do teste são `TST-001`, `TST-002` e `TST-404`, que não casam com o padrão — então o portão
é pulado em cada caso, inclusive no caminho feliz. Consequência verificável: **remover o portão 2
inteiro deixa `npm test` verde**. O mesmo vale para o rollback do achado 1.

O critério de morte (b) pediu nominalmente um teste por recusa. A entrega substituiu o teste do
portão 2 por uma execução ad-hoc em produção (`C-073`). Essa execução **é verdadeira** — eu a
reproduzi, ver *O que não caiu* — mas execução manual não é regressão: ela não roda amanhã.

**Menor conserto:** um caso com entidade `C-NNN` cujo dossiê diverge do REGISTRY congelado da raiz
temporária, esperando `DOSSIE_DIVERGE`; e um caso feliz com `C-NNN` convergente, para que o portão 2
também seja atravessado no verde.

### 3 — `maior` — o portão 3 não enxerga parecer de alvo em faixa, e o backstop tem o mesmo furo

`bloqueios()` (`revisao-critica.js:100-108`) indexa por igualdade exata de `p.alvo`, e
`promoteEntity` faz `bloqueios(projectRoot).get(entityId)`. Mas o repositório suporta alvo em faixa:
`alvoCobre` (`revisao-critica.js:69`) existe para isso e `pareceresDe` o usa — o comentário da linha
55 cita `REVISAO-T008-T015.md` com alvo `T-008..T-015`. Um parecer aberto e bloqueante contra
`C-070..C-080` **não** seria visto pelo portão.

E não há rede: `validateCriticalReviews` (`validar.js:530`) faz `abertos.get(record.entidade)` — a
mesma chave exata. Portão e backstop compartilham o ponto cego.

Mitigação medida: hoje **nenhum** parecer usa alvo em faixa sobre entidade
(`grep -rn "^alvo_entidade:.*\.\." research/revisoes/` devolve vazio), então nada está desprotegido
neste instante. É `maior`, não `bloqueante`: a garantia declarada é mais larga que a entregue, mas o
escopo real hoje é o exato.

**Menor conserto:** trocar o `get` exato por `bloqueios` filtrado com `alvoCobre`, nos dois lugares —
ou expor de `revisao-critica.js` um `bloqueiosDe(projectRoot, id)` que já aplique `alvoCobre`, para
que portão e validador não voltem a divergir.

### 4 — `menor` — o portão 2 é pulado para dezenas de entidades, e só retratação foi declarada

A entrega justifica o `if` do portão 2 com *"retratação não tem `compare-claim`"*. Mas
`propriedade.md` não tem só `C-` e `R-`: tem `STV-*`, `IPR-*`, `CCL-*`, `MER-*`, `ICG-*` e outras
formas de linhagem — 70 linhas `C-`, 13 `R-`, e dezenas fora dos dois. Todas passam pelo portão 2 sem
serem comparadas, e o resultado devolve `comparacao: null` sem nada dizendo *"o portão 2 não se
aplicou"*.

**Menor conserto:** devolver `comparacao: { aplicavel: false, motivo: "..." }` em vez de `null`, e
declarar na §7 da entrega quais famílias de entidade o portão não cobre.

### 5 — `menor` — falha de histórico é engolida em silêncio

`migrar.js:336` fecha o `appendHistory` com `catch { }` vazio. A decisão de **não** desfazer a
promoção por histórico ausente está declarada na §5 da entrega e é defensável — desfazer ato
canônico correto por causa de um log seria trocar defeito por defeito. Ser silencioso sobre isso não
é: `ok: true` volta idêntico, sem campo no retorno nem aviso em `stderr`.

**Menor conserto:** `catch (e) { resultado.historico = { gravado: false, erro: e.message } }` mais um
`console.warn`.

## Explicação rival

A explicação mais barata para o verde de `npm test` não é *"o comando está correto"* — é **"a guarda
está inerte"**, e ela é a certa.

O teste do caminho feliz monta uma raiz temporária com um `evidencia.md` de duas linhas de front
matter. Eu medi essa raiz: `validateResearch` a reprova com **8 erros** (`campo obrigatorio ausente:
tipo_documento`, `estado_documental`, `autoria`, …). Se a guarda pós-escrita conferisse o veredito —
que é o que a `tarefa.md` mandou e o que a §4 da entrega afirma —, esse teste lançaria
`PROMOCAO_INVALIDA` e **falharia**.

Ou seja: o teste só passa porque o defeito existe. A evidência central do ramo (c) — *"npm test 238
passando"* — é indistinguível do que um comando quebrado produz, e a entrega a leu como confirmação.
Essa alternativa não foi excluída em lugar nenhum do documento. Por §6 do papel, rival mais barata
não excluída é achado bloqueante.

## O que não caiu

Bastante coisa, e a maior parte do trabalho sobrevive. Verificado por mim, não aceito da entrega:

- **ramo (a) do critério de morte.** Não existia rota. Conferi de forma independente: `grep` por
  `migrada` em `recertificar.js`, `evidencia.js`, `preparar-linhagem.js` e `projetar.js` devolve
  apenas prosa, filtros de leitura (`projetar.js:77,200`) e comentários. Nenhuma ferramenta
  **atualiza** a coluna `Fase`; as três escritas são de inserção e gravam `preparada`. A §1 da
  entrega está correta e o ramo (a) de fato não disparou;
- **o portão 2 funciona em produção.** Rodei `promote --entidade C-073 --ator agente-3 --seco true` e
  recebi `[DOSSIE_DIVERGE] C-073 diverge do legado ... enunciado legado diverge`. O portão existe e
  morde; o que falta é o teste, não o portão;
- **a atomicidade das duas colunas está certa, e não é cosmética.** `propriedade.js` exige
  `origem_atual: research` na fase `migrada`; mudar só a fase derrubaria o validador. O teste afirma
  as duas células e ainda `doesNotMatch(/obsidian/)`;
- **a reescrita por célula na linha exata é correta.** Conferi contra a linha real de `C-074`
  (`propriedade.md:110`): o `split("|")` dá 9 células, `findIndex` com `.trim() ===` resolve fase→4 e
  origem→2 sem colidir, e `celulas[length-2]` é de fato `Atualizado em`. Regex global teria atingido
  outras linhas;
- **`--seco` não escreve**, e o teste afirma isso explicitamente;
- **as guardas de chamada são reais e testadas**: sem `--ator` e com `--motivo` abaixo de 30
  caracteres o comando recusa;
- **nenhuma entidade de produção foi promovida.** `C-074` segue `preparada` em `propriedade.md:110`,
  e `git status --porcelain` ficou vazio depois das minhas medições;
- **pergunta 10 do papel (seleção de fontes).** A tabela de exclusões de `bundle/prova-contexto.md`
  está **vazia**, e a de referências não resolvidas também. Nenhuma exclusão pode ter mudado a
  conclusão, porque não houve nenhuma. Registro adjacente, que não é achado porque não é exclusão
  declarada: as ferramentas nomeadas como *entradas por caminho* na `tarefa.md` — `validar.js`,
  `propriedade.js`, `recertificar.js`, `migrar.js` — não foram congeladas no bundle e foram lidas ao
  vivo. Vale notar porque o achado 1 é precisamente sobre o contrato de retorno de `validar.js`;
- **os números da entrega estavam certos quando escritos, e não são achado.** Hoje medi `npm test`
  **241 testes, 239 passando, 0 falhando, 2 skipped** e `validar.js` **PASSOU: 4525 documentos**,
  contra 238 e 4514 declarados. O repositório cresceu entre a entrega e este parecer (`T-131`
  entrou). O ramo (c) continua não tendo disparado.

## Oportunidades

Registradas nesta rodada, das propostas da outbox e da própria crítica:

- **OP-529** (`defeito`, `divergencia-nao-comparada`, `papel_alvo: diretor`) — `T-130` e `T-128` têm
  o mesmo objeto e nasceram por dois canais de admissão que não se consultam. Vem da proposta 1 da
  outbox. **Cancelar `T-130` é ato de diretor, não meu**;
- **Z-023** (zeladoria, `migrar.js`) — `promote` não tem chamador: o `despertar` não oferece a
  promoção como ordem a papel nenhum, e as 70 linhas de claim seguem em `preparada`. Vem da proposta
  2 da outbox;
- **Z-024** (zeladoria, `propor.js`) — `propor.js:242` só recusa proposta quando `--aceitar` está
  preenchida, então **omitir a flag aceita todas** e não existe forma de recusar todas. Isto é o
  inverso do que a §12 de `revisor-critico.md` declara (*"recusar é o caso comum"*). **Medido em
  mim**: rodei `confirmar` sem `--aceitar` pretendendo não selecionar a proposta 3, e `T-132` nasceu
  assim mesmo.

E uma consequência a nomear, que não é oportunidade nova mas precisa ficar escrita: **`T-132` — a
primeira promoção real do repositório, sobre `C-074` — foi criada por esse efeito**, e o critério de
morte que ela declara (*"se ao promover o validador reprovar e a escrita for desfeita por
`PROMOCAO_INVALIDA`"*) **é inalcançável enquanto o achado 1 estiver aberto**: esse caminho é código
morto. Promover `C-074` hoje escreveria a fase `migrada` sem que ninguém confira se as regras plenas
que voltam em `migrada` mordem a entidade. `T-132` não deveria ser executada antes do conserto do
achado 1.
