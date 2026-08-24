---
id: bundle:f9d24821-d061-4c6e-8589-6d8ac9ab0a1c:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:f9d24821-d061-4c6e-8589-6d8ac9ab0a1c
---

# Instrucoes

### LEIA ISTO ANTES DE QUALQUER COISA — o que esta montagem mediu, e por que nao consertou

O texto da tarefa que vem mais abaixo esta reproduzido **verbatim**, sem edicao, porque
reescrever objetivo de tarefa nao e autoridade do montador. Mas ele foi escrito em
2026-08-19 e esta montagem e de 2026-08-24, e **o repositorio andou no meio**. O que esta
montagem conferiu, por `grep` e por `git` — leitura, nao execucao da suite:

Os tres literais `obsidian/` que a tarefa manda trocar **nao estao mais no arquivo**. O
commit `2b5b4c8` (autocommit de 2026-08-21T00:29:28-03:00) ja os trocou, e pela segunda das
duas rotas que a propria tarefa oferece — a constante unica derivada. Linha por linha, como
o arquivo esta agora:

| # da tarefa | o que a tarefa diz esperar | o que `research/testes/operacao.test.js` tem hoje |
|---|---|---|
| 1 | asercao casando `SRC-BRAIN-REGISTRY \| obsidian/brain/REGISTRY.md` | `:179` `const raiz = raizLegada(PROJECT_ROOT);`, e a asercao de `:180` monta o RegExp com `${raiz}` no lugar do prefixo |
| 2 | `ENOENT` em `obsidian/brain/REGISTRY.md`, vindo de `buildGraph` | `projetar.js:230` le por `caminhoLegado(projectRoot, "brain", "REGISTRY.md")`; o teste de `:749` nao cita caminho nenhum |
| 3 | `ENOENT` em `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md`, na linha 1458 | `:1463` `caminhoLegado(PROJECT_ROOT, "labs", "sato_tate_vertical_cliques", "teorias", "auditoria_promocao_s512_c3_k5_v1.md")` |

Os comandos que produziram isto, para voce repetir se quiser:

```
git log -S'caminhoLegado' --oneline -- research/testes/operacao.test.js
git show 2b5b4c8 -- research/testes/operacao.test.js
grep -n obsidian research/testes/operacao.test.js
```

`grep -n obsidian research/testes/operacao.test.js` devolve 6 linhas e **nenhuma e uma das
tres**: `:133`, `:151`, `:153`, `:184` e `:1723` sao o VALOR DE ENUM `origem_atual` /
`origin` — `lib/legado.js` declara em prosa que nao normaliza esse rotulo, porque ele
significa "o lado legado" e nao um caminho — e `:742` e um `destinoCanonico` de fixture
dentro de outro teste, que a tarefa nao nomeia.

**O que isso significa para voce, e a ordem em que agir.** A tarefa ja traz o instrumento
certo: o `criterio_de_morte` do front matter manda rodar a suite ANTES de editar, e diz que
se a contagem nao for 54 passando / 3 falhando com exatamente esses tres nomes, "a medicao
que gerou esta tarefa nao se reproduz e ela morre como formulada". A leitura acima diz que e
isso que voce vai encontrar — mas leitura nao e execucao, e quem tem autoridade para fechar
esse criterio e voce, rodando. Entao:

1. rode `node --test research/testes/operacao.test.js` e registre a contagem e os nomes,
   guardando o stdout em `tabelas/saida_testes_antes.txt`;
2. **se nao reproduzir 54/3 com aqueles tres nomes**: pare. Nao edite nada. Isso e
   RESULTADO, e nao fracasso de execucao — escreva `resultado.md` com a contagem medida e
   com o diff que a leitura acima aponta, e feche a tarefa por `--por-criterio-de-morte`. O
   CRITERIO DE ACEITACAO abaixo ("nomeia a rota escolhida e o motivo") fica sem objeto neste
   ramo, porque nao ha rota a escolher: registre isso, em vez de fabricar uma escolha;
3. **se reproduzir**: a leitura desta montagem estava errada, o que ja e achado por si so —
   diga onde ela errou, e ai sim siga o texto da tarefa e conserte os tres.

Esta montagem NAO bloqueou a tarefa e NAO reescreveu o objetivo. Bloquear teria decidido por
leitura o que o criterio de morte manda decidir por execucao; reescrever o objetivo e
autoridade de reescopo, que o montador nao tem. A divergencia esta registrada em `OP-361`,
aberta nesta rodada, em
`research/oportunidades/OP-361-conserto-fora-do-fluxo-consumiu-o-residuo-de-t-071-e-nada-re.md`.

### `lib/legado.js` — no bundle nao esta, e nao por esquecimento

Os tres caminhos de hoje saem todos de `lib/legado.js`, e esse arquivo **nao pode ser
congelado**: `montar-contexto.js` so resolve fonte sob `research/` ou sob a raiz legada
(`resolveSources`, via `researchFrameworkSource` e `entidadeLegada`), e `lib/` nao e nenhuma
das duas — e o arquivo tambem nao tem bloco `research-meta`, entao nao teria `id` para casar.
Mesma classe de `OP-176`. Fica na tabela de Exclusoes, e o que voce precisa dele esta aqui,
transcrito verbatim dos 2.770 B do arquivo:

```js
const RAIZES = ["legacy", "obsidian"];

// A raiz que existe em disco. Sem nenhuma delas, devolve a preferida: quem chamar vai falhar
// ao ler, e falhar apontando para `legacy/` diz a verdade sobre o que se esperava encontrar.
function raizLegada(projectRoot) {
  return RAIZES.find((raiz) => fs.existsSync(path.join(projectRoot, raiz))) || RAIZES[0];
}

// Caminho absoluto dentro do legado: caminhoLegado(root, "brain", "REGISTRY.md").
function caminhoLegado(projectRoot, ...partes) {
  return path.join(projectRoot, raizLegada(projectRoot), ...partes);
}

// O mesmo, em forma relativa com barras normais — que e como o ledger e os dossies gravam.
function relativoLegado(projectRoot, ...partes) {
  return [raizLegada(projectRoot), ...partes].join("/");
}

module.exports = { RAIZES, caminhoLegado, raizLegada, relativoLegado };
```

E o `require` que o arquivo de teste usa, em `research/testes/operacao.test.js:20`:

```js
const { caminhoLegado, raizLegada } = require("../../lib/legado.js");
```

### Estado do disco, conferido nesta montagem

- `legacy/` existe; `obsidian/` **nao** existe (`ls -d obsidian` devolveu `No such file or
  directory`). Logo `raizLegada` devolve `"legacy"`;
- `legacy/brain/REGISTRY.md` existe, 35.690 B — a segunda clausula do `criterio_de_morte`
  ("se `legacy/brain/REGISTRY.md` nao existir, a causa nao e o rename") esta satisfeita, e
  portanto ela nao mata a tarefa;
- `legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md`
  existe, 5.916 B, e seu `sha256` bate digito a digito com o `hash_legado` que
  `propriedade.md:665` registra para `STV-AUDITORIA-PROMOCAO-S512-C3-K5-V1`
  (`4dbdcf90c8defd20937e7d70955dba55dbe3cdead1d1ca2347efe841e18b341a`).

Os dois arquivos estao congelados no bundle, em `arquivos/`: o teste 3 le o segundo do disco,
e o teste 1 depende de o primeiro estar declarado no ledger de propriedade.

### Portao de precedencia

Nao se aplica por conteudo, e fica registrado que foi olhado — ausencia de precedente nao
prova originalidade, mas esta tarefa nao afirma originalidade nenhuma. O objeto e um caminho
de arquivo dentro de um arquivo de teste; nenhum claim, confirmado ou retratado, e tocado. As
unicas mencoes a claim no caminho desta montagem sao as do `REGISTRY` que entra como
entidade-nucleo, e nada nesta tarefa as le.

### O texto da tarefa, verbatim a partir daqui

Origem do reescopo: decisao do arquiteto de 2026-08-19. O escopo antigo (os 3 testes da aresta legada) foi executado nesta mesma data e esta verificado; refaze-lo seria trabalho duplicado sobre codigo que ja passa.

OS TRES QUE FALHAM, com a causa medida:

1. `planejador monta automaticamente nucleo, papel, normas e fonte pedida` — a asercao espera `SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md` e o build produz `legacy/brain/REGISTRY.md`;
2. `vizinhanca externa marca o claim sem tocar em status, e denuncia entidade inexistente` — `ENOENT` em `obsidian/brain/REGISTRY.md`;
3. `OP-079: quando o rotulo casa sem valor na mesma linha, a transcricao busca o valor no bloco cercado logo abaixo` — `ENOENT` em `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md` (linha 1458 do arquivo de teste).

CONFERIDO ANTES DE ESCREVER ESTA TAREFA: os dois arquivos existem sob `legacy/` — `legacy/brain/REGISTRY.md` e `legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md`. Confira voce mesmo antes de editar; se um deles nao estiver la, a causa nao e o rename e esta tarefa esta mal formulada.

PRIMEIRO reproduza: rode `node --test research/testes/operacao.test.js` e confirme 54/3 com esses tres nomes. Depois decida, e diga qual escolheu: trocar o literal em cada asercao, ou derivar o caminho de uma constante unica no topo do arquivo — a segunda evita a terceira rodada deste mesmo conserto, e o repositorio ja tem `PROJECT_ROOT` no arquivo.

O QUE NAO FAZER: nao tocar nos testes da devolucao (`OP-077`, `devolucao por defeito formal ...`, `o integrador que devolveu ...`, `quem FECHA o degrau de merito ...`), nao mexer em `tarefas.js` nem em `despertar.js`, nao criar arquivo sob `obsidian/` para fazer o teste passar (seria fabricar a fixture em vez de consertar a referencia), nao promover claim e nao escrever em obsidian/.

CRITERIO DE ACEITACAO: a entrega mostra a contagem antes e depois, nomeia a rota escolhida e o motivo, e declara que nenhum teste alem dos tres foi tocado.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Como a linha logo acima se concilia com esta tarefa — leia, e nao devolva por isto

Aquela linha e o texto padrao que `planContext` acrescenta a TODA montagem. Ela foi escrita
para tarefa de leitura, e esta tarefa nao e: ela manda RODAR um comando e EDITAR um arquivo
de codigo. Sem esta secao voce teria duas ordens contraditorias no mesmo briefing, e o §1 do
seu papel mandaria recusar. Nao recuse — o conflito e conhecido e esta resolvido aqui, ponto
a ponto:

**Rodar `node --test research/testes/operacao.test.js` esta autorizado, e e obrigatorio.**
"Nao pesquisar o repositorio" proibe reconstruir contexto por conta propria, cacando fontes
que a montagem devia ter congelado. Nao proibe executar um comando que a propria tarefa
nomeia: o `criterio_de_morte` desta tarefa E esse comando, e um criterio de morte que nao
pode ser rodado nao e criterio. Se a leitura desta montagem for confirmada, esse comando e a
UNICA coisa que voce precisa rodar.

**Editar nao. Entregar o arquivo corrigido, sim — e na outbox.** Seu papel proibe escrever
fora da `outbox/`, e essa proibicao vale integralmente: **nao edite
`research/testes/operacao.test.js` no repositorio**. Se, e somente se, o defeito reproduzir,
escreva o arquivo JA CORRIGIDO em `codigo/operacao.test.js`, dentro da outbox — a allowlist
desta montagem o inclui exatamente para isto. Quem aplica ao repositorio e o
`revisor-integrador`, depois da revisao. E a mesma forma que `T-090` usou para entregar
codigo (`codigo/decompor-separacao.sh` na outbox, e nao edicao direta do fonte).

O texto da tarefa diz "trocar em operacao.test.js"; leia isso como o QUE tem de mudar, nao
como o ONDE voce escreve. O onde e a outbox, sempre.

**Se o defeito nao reproduzir — o ramo que a leitura desta montagem prevê — voce nao escreve
codigo nenhum.** Nesse ramo a outbox recebe so `resultado.md` e
`tabelas/saida_testes_antes.txt`, e `codigo/operacao.test.js` fica sem uso: ele e opcional na
allowlist justamente para nao te obrigar a produzir uma correcao que nao tem objeto.

**A allowlist completa, para voce nao ter de procurar:** `resultado.md` (obrigatoria);
`propostas.md`, `codigo/operacao.test.js`, `tabelas/saida_testes_antes.txt` e
`tabelas/saida_testes_depois.txt` (opcionais).

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
