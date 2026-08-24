---
id: montagem:T-071:49a38cdd-43b1-40f3-862c-2c109c0f87cc
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-24
atualizado_em: 2026-08-24
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-071
papel: agente-cientifico
tarefa_sha256: 0578716351c7639e796331ffbe69f5e416f30e645407028e20a3058e868845fc
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/operacao.test.js, tabelas/saida_testes_antes.txt, tabelas/saida_testes_depois.txt]
---

# Plano automático de contexto — T-071

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 46d1d07e25884b403c8c3e936591cafd7c88a70686b76a48b84fad3856d3bae3 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 7fcd35698fcbd69100190abe21508e97d8cab19254d9bd5f69c38a0c9ab13e80 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | c05e2537a0bc681649bd3388eb36df2d206ab246576975c03e093f7b8ff93e38 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| research.testes.operacao | research/testes/operacao.test.js | 97977386848266ca7b9a099c4b5b21f535eb989d286dd77b63f47ad83f1de215 | O ARQUIVO A EDITAR. Os tres testes nomeados estao em :169, :749 e :1455; o require de lib/legado.js em :20 |
| STV-AUDITORIA-PROMOCAO-S512-C3-K5-V1 | legacy/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md | 4dbdcf90c8defd20937e7d70955dba55dbe3cdead1d1ca2347efe841e18b341a | fixture que o teste 3 (:1455) le do disco; fase preparada, logo legacy/ e a origem autoritativa |
| research.ferramentas.projetar | research/ferramentas/projetar.js | 1515a229941adeb34d50c9c669fd383b5bdda541da95923189aa6c5b7a9c5054 | produtor do ENOENT do teste 2: buildGraph le o REGISTRY em :230-233, hoje por caminhoLegado |
| research.ferramentas.preparar-linhagem | research/ferramentas/preparar-linhagem.js | 4c2c0886c62a272a41c40488d0b1c85ab2a95317607e2e83155489360853acb6 | dono de transcrever(), a funcao sob teste em :1455 |
| research.ferramentas.montar-contexto | research/ferramentas/montar-contexto.js | 509e48ade7932a9c622fcaeb07a0113069f65457450369227864a25e85b3c0e9 | escreve a linha `SRC-BRAIN-REGISTRY \| <raiz>/brain/REGISTRY.md` que a asercao do teste 1 casa |

## Exclusoes

| caminho | motivo |
|---|---|
| lib/legado.js | fonte dos tres caminhos de hoje, e IRRESOLVIVEL por construcao: montar-contexto.js so aceita fonte sob research/ ou raiz legada, e o arquivo nao tem bloco research-meta, logo nao tem id para casar. Mesma classe de OP-176. Transcrito integral na secao Instrucoes |
| research/ferramentas/tarefas.js | a tarefa proibe explicitamente mexer nele (O QUE NAO FAZER). Fora do bundle de proposito, para que a proibicao nao dependa so da prosa |
| research/ferramentas/despertar.js | idem |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
