---
id: montagem:T-144:66d7d12c-8773-4587-8b14-bb76b9005902
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-11
atualizado_em: 2026-09-11
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-144
papel: agente-cientifico
tarefa_sha256: f469eb4dcb5c784b2e48117bbd8e6459df31aad2c72657c990dabb07605a7f6b
tarefa_contrato_sha256: 92a11162606ac2fe86d7f11e2381bd414ce333bd34e4080bf18dcf15203ac25a
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-144

## Instrucoes

ORIGEM: proposta pelo executor de `T-139`, confirmada por `agente-3`. Motivo declarado: `T-139`
mediu que 60 dos 80 claims tem forma executavel e so 5 tem artefato em disco. Nao e falta de claim
avaliavel: e falta de dado. Enquanto isso nao for decidido, qualquer linguagem de asercao avalia 5
claims. E ha um agravante de conduta declarado pelo proponente: em 21/ago ele nomeou
`np_cm_transition.cpp` na celula de `C-020` e recompilou `auditoria_r_crivo.cpp` para fechar
`RC-C-043`, declarando os dois regeneraveis; em 26/ago os dois sairam. Tipo: defeito, classe
passivo-cientifico.

CRITERIO DE MORTE, como esta na `tarefa.md` e nao se reescreve aqui: se a decisao for recuperar do
git, a tarefa falha se algum arquivo recuperado nao bater com o digest que o registro declarava,
porque ai o que se recupera nao e o que foi citado; se a decisao for nao recuperar, a tarefa entrega
isso escrito e as celulas de Evidencia afetadas passam a dizer que o artefato vive so no historico
— e isso e desfecho legitimo, nao fracasso.

NAO promover claim. NAO escrever em `legacy/` nem em `fontes-legadas/`. Escrever so na `outbox/`.

---

### O QUE A MONTAGEM MEDIU, e muda a leitura da tarefa

Cinco medicoes, todas de comando meu (`agente-3`) em `2026-09-11`, todas contra a arvore de
trabalho daquele instante. Elas nao decidem nada — a decisao e do executor — mas quatro delas
contradizem premissas que a `tarefa.md` escreveu em 01/set, e entregar o bundle sem elas seria
entregar a tarefa contra um mundo que nao existe mais.

#### M1 — o `REGISTRY` nao declara digest nenhum, e o ramo 1 do criterio de morte fica sem operando

```
$ grep -c "sha256\|SHA256\|digest\|Digest" fontes-legadas/brain/REGISTRY.md
0
```

O ramo 1 diz *"nao bater com o digest que o registro declarava"*. **O registro nao declara digest.**
A celula `Evidencia` traz nome de arquivo e, as vezes, um numero de resultado; nunca um hash. O
arquivo esta no bundle (`fontes-legadas/brain/REGISTRY.md`): confira voce mesmo antes de aceitar
esta linha.

Isto **nao** anula o criterio de morte — anula uma leitura dele. Ha pelo menos tres leituras vivas,
e o executor tem de **nomear qual usa, antes de medir**, e dizer por que:

1. **vacua** — sem digest declarado, o ramo 1 nunca dispara, e a tarefa so pode morrer pelo ramo 2;
2. **por rota dupla** — e a leitura que `T-173` de fato usou: o digest do que o git devolve, conferido
   por `git show` e por `git cat-file blob`, tem de coincidir; divergencia entre as duas rotas
   significa conversao de fim de linha no caminho de leitura, e ai o que se recupera nao e o que
   estava la. Ver `pedido.md` §2, no bundle;
3. **por conteudo citado** — o arquivo recuperado tem de sustentar a afirmacao que a celula faz
   dele (o `printf` certo, a saida certa). E a leitura mais cara e a mais fiel ao "nao e o que foi
   citado".

Escolher a leitura depois de ver o resultado e exatamente o vicio que o pre-registro existe para
impedir. **Escreva a escolha antes.**

#### M2 — `fontes-legadas/` tem 5 arquivos de codigo hoje, nao 1

```
$ find fontes-legadas -type f \( -name "*.cpp" -o -name "*.py" -o -name "*.js" -o -name "*.sh" \
    -o -name "*.c" -o -name "*.h" \) | wc -l
5
```

Os cinco: tres `.cpp` e um `.js` em
`fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/`, e um `.py` em
`fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/`. A `tarefa.md` diz "1 arquivo de
codigo", numero de `T-139` em 31/ago. A frase da tarefa nao se reescreve; o executor e que nao deve
repeti-la como atual. **Isto tambem e evidencia a favor de um dos ramos**: ja existe precedente de
codigo morando em `fontes-legadas/`, logo "codigo nao cabe la" nao e argumento disponivel.

#### M3 — `T-173` esta `concluida` e ja fez parte do que `T-144` ia fazer

```
$ grep -m1 estado_operacional research/tarefas/T-173/tarefa.md
estado_operacional: concluida
```

`T-173` (`OP-669`) entregou, e esta inteira no bundle: **(a)** o censo das citacoes de arquivo nas
72 linhas de claim sustentadas do `REGISTRY`, separando `presente` / `ausente_recuperavel_do_git` /
`ausente_irrecuperavel`, com a regra de resolucao pre-registrada e controle positivo que passou; e
**(b)** o dossie de restauracao de `auditoria_r_crivo.cpp` — arquivo extraido byte a byte, digest
conferido por duas rotas, destino proposto e linha de manifesto que passou no portao de
`propriedade.js`.

**O que `T-173` explicitamente NAO fez, e continua sendo a pergunta de `T-144`:** decidir o
**destino** dos artefatos. `T-173` preparou UM caso e pediu; nao decidiu a politica para os outros
40, nem aplicou nada. `pedido.md` e explicito: *"Este documento pede; nao aplica."*

**Isto e conflito de escopo, e eu nao o resolvo — nao sou `diretor`.** Registro-o aqui porque o
executor tem de decidir, com isto na mao, se `T-144` ainda tem objeto proprio (a **decisao de
politica**, que ninguem tomou) ou se virou duplicata. As duas saidas sao legitimas e as duas sao
resultado. Se for duplicata, isso se entrega escrito e se propoe o cancelamento — nao se fabrica
trabalho para a tarefa parecer viva.

#### M4 — minha contagem independente, e ela NAO bate com a de `T-173`

Rodei um instrumento proprio, sem olhar o de `T-173` antes, sobre as **80** linhas de claim do
`REGISTRY` (universo diferente do de `T-173`, que usou as **72** sustentadas), extraindo todo token
entre crases com extensao de arquivo:

```
artefatos_citados: 56
ausentes_hoje: 47
ausentes_hoje_recuperaveis (em 329f324e~1): 40
ausentes_hoje_irrecuperaveis: 7
```

`T-173`, pelo seu universo: `presente` 12, `ausente_recuperavel_do_git` 48 ocorrencias / 41 caminhos,
`ausente_irrecuperavel` 9 ocorrencias / 8 caminhos.

**Os dois conjuntos de numeros estao no bundle e nenhum e "o certo" por decreto.** Eles medem
populacoes diferentes (80 linhas contra 72 sustentadas) por regras de casamento diferentes (o meu
exige extensao de arquivo; o de `T-173` casa por sufixo de caminho ou basename). O executor
**reconcilia ou escolhe, e diz qual e por que** — media entre os dois nao e resposta, e repetir um
dos dois sem dizer qual universo ele mede repete o defeito que `T-139` ja cometeu ao publicar
"3.697 arquivos" contra os "3.695" da propria mensagem de `329f324e`.

**Dois defeitos do MEU instrumento, que eu declaro em vez de esconder:**

- dos meus 7 "irrecuperaveis", **um e lixo de parser**: o token `.md`, extraido de `C-097`, nao e
  nome de arquivo. Os irrecuperaveis reais que eu achei sao **6**, todos `.py`
  (`algebraic_hierarchy.py`, `find_cubic_threshold.py`, `proof_phase1_exhaustive.py`,
  `proof_phase1_n8.py`, `test_srg.py`, `verify_fast.py`);
- meu casamento e por **basename**, entao ele conta como "presente" um arquivo que so existe dentro
  de `bundle/arquivos/` de outra tarefa — congelado, nao vivo. `T-139` ja tinha notado isso do
  proprio instrumento dele (§7, "a coluna do dado e proxy").

**Controle positivo que eu rodei, e passou:** a busca de historico
(`git log --all --diff-filter=A -- "*/<nome>"`) reencontra `auditoria_r_crivo.cpp` em tres commits.
A mesma receita da zero para os 6 `.py`. Logo o zero deles e zero medido, nao pathspec quebrado.

#### M5 — a citacao que sustenta "nenhum papel escreve em `fontes-legadas/`" esta obsoleta; a regra, nao

`pedido.md` de `T-173` ancora a frase *"nenhum papel do fluxo escreve em `fontes-legadas/`"* em
`research/governanca/papeis/revisor-integrador.md:109`. Medido hoje:

```
$ grep -n "fontes-legadas" research/governanca/papeis/revisor-integrador.md
(nenhuma saida)
$ grep -rn 'escrever em `fontes-legadas' research/governanca/ AGENTS.md
research/governanca/DESPERTAR.md:388
```

**A regra esta viva** — `DESPERTAR.md` §7, primeiro item, e vale para todo papel. **O ponteiro e que
mudou de lugar.** `DESPERTAR.md` esta no bundle para o executor ler a regra sem sair dele.

A consequencia operacional e a mesma e e dura: **se a decisao for "recuperar", nenhum ator deste
fluxo pode executa-la.** A recuperacao vira um **pedido ao dono**, no formato que `T-173` ja provou
que passa no portao. Uma entrega de `T-144` que diga "recuperar" e nao produza o pedido nao entregou
a decisao, entregou uma intencao.

---

### O QUE ENTREGAR

Um `outbox/resultado.md` com, no minimo:

1. **a leitura do ramo 1 do criterio de morte, nomeada antes de qualquer medicao** (M1), com a razao
   da escolha;
2. **o veredito sobre o escopo**, dado M3: `T-144` tem objeto proprio, ou e duplicata de `T-173`?
   Qualquer das duas, sustentada. Se duplicata, propor cancelamento por `propostas.md` — nao
   cancelar (nao e seu papel);
3. **a reconciliacao de M4**, ou a escolha explicita de um dos dois universos, com a razao;
4. se o veredito for que ha objeto proprio: **a decisao de destino**, e ela e uma politica para os
   ~41 caminhos, nao um caso. Os ramos possiveis, que o executor pode ampliar: recuperar todos para
   `fontes-legadas/` por pedido ao dono; recuperar um subconjunto nomeado, com o criterio do corte
   escrito; nao recuperar e marcar as celulas de `Evidencia` como "vive so no historico", com o
   comando de recuperacao ao lado; ou um hibrido. **O ramo escolhido tem de nomear quem executa
   cada passo**, dado M5;
5. **os 6 `.py` irrecuperaveis tratados a parte**: nenhum ramo que dependa do git os alcanca. O que
   acontece com as celulas de `C-095`–`C-099` e pergunta separada, e "recuperar do git" nao e
   resposta para ela.

### CRITERIOS DE ACEITACAO — medir, nunca concordar

- **cada numero republicado nomeia o universo que mede** (80 linhas ou 72 sustentadas) e o comando
  que o produziu. Numero sem universo e nao-verificado, mesmo estando certo;
- **a entrega tenta refutar os zeros que herda.** Os 6 `.py` irrecuperaveis sao zero por instrumento
  (`git log --all` com casamento por basename). Antes de escrever "nao existem", tente pelo menos
  uma rota que o instrumento nao cobre — por exemplo, se alguma prosa do `REGISTRY` ou do
  `censo.md` declara onde esses arquivos viveram, ou se o nome citado e apelido de outro caminho. Se
  a rota alternativa nao mudar o zero, **isso** e o que se escreve, com a rota nomeada. E **proibido**
  escrever "zero conferido" so porque o instrumento deu zero duas vezes;
- **o instrumento de `T-173` esta no bundle inteiro** (`gerador/`), com o runbook e os defeitos
  conhecidos dele em `COMO-RODAR.md`. Reexecutar e permitido e preferivel a acreditar. **Atencao ao
  defeito que o proprio runbook declara** (§3.1): a varredura inclui `research/tarefas/*/outbox/`,
  entao rodar o censo **depois** desta `outbox` existir mede uma populacao contaminada pela propria
  entrega. Se voce reexecutar, declare isso e trate o delta;
- **nada de promover claim.** Citacao ausente nao rebaixa nem levanta claim. Nenhum status se move
  nesta tarefa — `censo.md` §5 ja diz isso do censo, e vale igual aqui.

### PORTAO DE PRECEDENCIA — por que nao rodei o instrumento, e o que rodei no lugar

`portao-precedencia.js` existe para tarefa que **afirma novidade cientifica**, e busca por constante
e termo tecnico exato. `T-144` nao afirma novidade cientifica: e decisao operacional sobre o destino
de arquivos. Rodar o portao aqui produziria uma lista de termos que nao mede nada do objeto.

A precedencia que **importa** para esta tarefa e precedencia de **trabalho**, e essa eu busquei e
achei: e `T-173`, em M3. O comando foi o casamento por basename dos artefatos citados contra a
arvore inteira, que devolveu `auditoria_r_crivo.cpp` dentro de
`research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/` — foi assim que a sobreposicao
apareceu, e nao por eu ter procurado por ela. Declaro o limite: **nao varri as 188 tarefas** atras de
outras sobreposicoes. Pode haver mais, e se o executor topar com uma, ela e achado, nao ruido.

---

Use somente o bundle. Nao leia o repositorio nem escreva fora da `outbox/`. Se faltar contexto,
devolva com ponto-alvo (papel §9) ou bloqueie com oportunidade — nao pesquise por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| research.governanca.despertar.v1 | research/governanca/DESPERTAR.md | 0b6b3cece5028caeb3893e9acec25a888e28956ccb7741b41d81342d2019da4a | a regra viva que proibe todo papel de escrever em fontes-legadas/ (secao 7); esta no bundle porque a decisao de recuperar depende dela e o ponteiro que T-173 citou ficou obsoleto (M5) |  |
| research.ferramentas.propriedade | research/ferramentas/propriedade.js | e57af4eb63c69eead3e4f57f0f1710fc093eaff2f9f73e6cc70313eb52ba2a29 | o portao que qualquer linha de manifesto de restauracao tem de passar; e o instrumento que torna um pedido de recuperacao verificavel em vez de opinativo |  |
| RES-T-139 | research/tarefas/T-139/outbox/resultado.md | 8513280547d846dac20b927d8c736949a5ba337195fe32812aa0680c8959e640 | a entrega que PROPOS T-144: 60 de 80 claims com forma executavel e so 5 com artefato em disco, e a tabela que nomeia os .cpp/.js fora da arvore | bloqueada |
| T-139-propostas | research/tarefas/T-139/outbox/propostas.md | b69aa9994887090f134c598ad0d7538a4842af03046041d9d90578b9b32d509c | a proposta literal de onde T-144 nasceu, com o criterio de morte como foi escrito antes de virar tarefa | bloqueada |
| RES-T-173 | research/tarefas/T-173/outbox/resultado.md | 791b71d94966e061b6f95928e0b7f0d52a5ce6440e4021b69fca5141ae7db946 | entrega concluida que ja mediu o censo e preparou a restauracao de um dos arquivos: e o estado do mundo que T-144 herda (M3) |  |
| T-173-pre-registro | research/tarefas/T-173/outbox/pre-registro.md | 94484eb0c1390e21d75a0ddd886ccce14332a008624b3749d50c9573f6fb0460 | a regra de resolucao presente/recuperavel/irrecuperavel, declarada ANTES de medir |  |
| T-173-censo-md | research/tarefas/T-173/outbox/censo-citacoes-registry/censo.md | 8d81020e9cbadedf2d7857fad129328bef574eef2acd1b481ca49c5d038f1bcd | o censo: 12 presente, 48 recuperaveis (41 caminhos distintos), 9 irrecuperaveis (8 caminhos), com controle positivo que passou |  |
| T-173-censo-csv | research/tarefas/T-173/outbox/censo-citacoes-registry/censo.csv | cf22046395ec45730c9569383585a8166c43dc860f6072e1ef53d5aac1957748 | a tabela linha a linha do censo, um par claim x caminho por linha: e o dado sobre o qual a decisao de destino se aplica |  |
| T-173-pedido-restauracao | research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/pedido.md | 76ff90e74f996f27a95e2e74b2d82022e9a643278f9769d7d45cfffa1be638cd | o precedente operacional de UMA restauracao: digest conferido por duas rotas, destino proposto, linha de manifesto, e a declaracao de que nenhum papel escreve em fontes-legadas |  |
| T-173-auditoria-r-crivo-cpp | research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp | 62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 | o unico artefato citado que ja saiu do historico para o disco; a montagem reconferiu o digest e ele bate com o que pedido.md declara |  |
| T-173-gerador-comorodar | research/tarefas/T-173/outbox/gerador/COMO-RODAR.md | dc2a99b725ae3db3611c94429586705aa69b177fcc73282716844c5b6fa88cdf | o runbook do instrumento do censo, com os defeitos conhecidos dele, inclusive a contaminacao por outbox da secao 3.1 |  |
| T-173-gerador-censo-js | research/tarefas/T-173/outbox/gerador/censo.js | 63883c99560f4e21b8a9d954f2ae7e3f662bfec3ef32d31fcc243a58ff8d3740 | o instrumento do censo byte a byte como rodou, para o executor reexecutar em vez de acreditar |  |
| T-173-gerador-atrib-js | research/tarefas/T-173/outbox/gerador/atrib.js | 10f0a99507b24489f6dec24610f76ae93ea1687537c9278c3ee0163c4d52694b | atribui cada recuperavel ao commit que a apagou; produziu o 48/41 de um commit so |  |
| T-173-gerador-derivados-js | research/tarefas/T-173/outbox/gerador/derivados.js | 90f9b79f8e186147f2c3166214890309f8610eedc1ebb93f1d92c471f26415f4 | derivados por claim do censo (quantos claims tem alguma citacao ausente, quantos tem todas) |  |
| T-173-gerador-derivados2-js | research/tarefas/T-173/outbox/gerador/derivados2.js | d1d58498d12e2f60607c04f8fbfa377c27dcd67a51c2090cd806047566ab0471 | segundo derivado do censo |  |
| T-173-gerador-gerar-js | research/tarefas/T-173/outbox/gerador/gerar.js | 211cd738b3e7dd56d4641be9c1fe920d6fe6ca664e79058e0c08a32d336fd36e | gera censo.md e censo.csv a partir de censo.json: fecha a cadeia do dado ate a tabela publicada |  |
| T-173-gerador-portao-js | research/tarefas/T-173/outbox/gerador/portao.js | e69e154580476f443cbdcef361839cb140f955229f3daed8d6de1117fd0aab43 | roda propriedade.js contra a linha de manifesto proposta: e o teste que uma restauracao tem de passar |  |
| T-173-gerador-dumps-sh | research/tarefas/T-173/outbox/gerador/dumps.sh | bea6f0e2a6657b1e6bbf217d5fc79405c7576413356365ff6bc50cafc2a80894 | os tres dumps de entrada do censo: sem eles a reexecucao nao parte do mesmo lugar |  |
| T-173-gerador-censo-json | research/tarefas/T-173/outbox/gerador/censo.json | 0ba5ce77f5c33a5541fb298a8419c99b7ea5d35b591421dbb7932a28480d82d2 | o intermediario do censo: veredito por par claim x caminho, com commit, revisao e comando de recuperacao de cada recuperavel |  |
| T-173-gerador-manifesto-teste | research/tarefas/T-173/outbox/gerador/manifesto-teste.md | 9289dff2e3e6e17b9721cfffde106c00162c45ed30aeade50f83467783c7c30e | a linha de manifesto de propriedade gerada para a restauracao, que passou no portao |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/ (3 .cpp e 1 .js) e fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/ (1 .py) | sao os 5 arquivos de codigo que M2 conta em fontes-legadas/. A decisao de T-144 usa a CONTAGEM deles como precedente ('codigo ja mora la'), nao o conteudo; congelar 55 KB de fonte que ninguem vai ler seria custo sem uso. Quem quiser conferir a contagem tem o comando em M2 |
| research/tarefas/T-173/bundle/ e research/tarefas/T-139/bundle/ (series inteiras) | sao os bundles congelados DAQUELAS tarefas, nao deste. As entregas delas entram por outbox/, que e o que T-144 precisa; o contexto que elas consumiram e historia delas |
| research/tarefas/T-NNN/outbox/ de todas as outras 186 tarefas (serie inteira) | excluida em bloco. Entram somente T-139 (que propos T-144) e T-173 (que mediu o objeto de T-144). Nao varri as 188 tarefas atras de outras sobreposicoes, e M3 declara esse limite: se houver terceira tarefa tocando o assunto, esta montagem nao a achou |
| research/oportunidades/ (serie inteira, inclusive OP-669 que originou T-173) | excluida em bloco. As oportunidades relevantes ja estao citadas pelo texto das entregas que entram; incorporar a fila inteira e a falha de instrumentar tudo e nao olhar nada |
| research/revisoes/ (serie inteira, inclusive RC-T-173) | excluida em bloco. RC-T-173 achado 1 esta CITADO e RESUMIDO dentro de censo.md secao 4, que entra no bundle; o executor le o achado pela boca da propria entrega que ele corrigiu. Declaro o limite: ele NAO le o parecer integral, e se a decisao depender do texto exato do parecer isso e devolucao legitima por falta de contexto |
| research/projecoes/retrospectiva-*.md (serie inteira) | excluida em bloco. Mede o fluxo, nao o objeto desta tarefa |
| .claude/worktrees/ (arvore inteira) | copias de trabalho paralelas, nao fonte autoritativa. O casamento por basename de M4 as exclui explicitamente |
| research/entregas/, research/evidencias/, research/linhagens/, research/labs/, research/avaliacoes/ (series inteiras) | excluidas em bloco. Nenhuma e nomeada pelo objetivo nem pelo criterio de morte de T-144. research/entregas/T-011-c-097.md e research/evidencias/omega-paley-exato.c aparecem como 'presente' na medicao M4 e continuam fora: M4 precisa da CONTAGEM de presentes, nao do conteudo de cada um |
| o historico do git (329f324e e seu pai 4dcad5c4) | nao e arquivo e nao entra em bundle. As medicoes M4 e M5 que dependem dele estao TRANSCRITAS aqui com o comando que as produziu, e o censo.json congelado traz o comando de recuperacao de cada caminho. O executor que quiser reexecutar contra o git esta SAINDO do bundle: isso e etapa 0, acabou, e se for necessario a saida certa e devolver a tarefa (papel secao 9), nao abrir o repositorio |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
