---
id: montagem:T-129:3b921bf3-1c5c-47eb-9153-c8b761f83a93
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-10
atualizado_em: 2026-09-10
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-129
papel: agente-cientifico
tarefa_sha256: a048dbfa11bb26b27f6de12c690938b71540d089663693458c4ecfce8bb8f4bb
tarefa_contrato_sha256: 3f6cbcc57ad8c3a65282dae1055c15ac564d6e4e3b550e49a83b1a92b2fbffa1
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-129

## Instrucoes

Proposta pelo executor de T-126 (`PROP-T-126`, primeira entrada), confirmada por `agente-2` em
2026-08-31. Montagem (etapa 0 do papel `agente-cientifico`) por `agente-1` em 2026-09-10. Esta
tarefa **conta por leitura**. Ela nao roda artefato, nao edita dossie e nao promove nada.

### 0. O QUE OUTRAS TAREFAS JA MEDIRAM — e o que nenhuma mediu

Lendo as duas entregas abaixo (congeladas integralmente), parece que:

- `RES-T-141` (`concluida`, R2) mediu se os artefatos citados pelas celulas `Evidencia` **existem**
  hoje, sao **recuperaveis** do commit anterior a exclusao de `legacy/`, ou **irrecuperaveis**. A
  tabela por artefato e `artefatos-citados.tsv`. A secao 2.4 lista 7 claims com codigo
  irrecuperavel. O denominador dela e "existe fora do ledger operacional": copia dentro de bundle
  congelado de outra tarefa **nao** conta como existente (secao 7.4);
- `RES-T-173` (`concluida`, R2) fez o censo das citacoes de arquivo nas linhas de claim com status
  sustentado: `presente`, `ausente_recuperavel_do_git`, `ausente_irrecuperavel`, por citacao, em
  `censo.csv`. Ali `presente` **inclui** copia congelada em bundle (secao 3, item 2). A secao 6
  diz: nao conferiu se os arquivos recuperaveis reproduzem os numeros dos claims.

**Nenhuma das duas pergunta o que esta tarefa pergunta.** Existir, ou ser recuperavel, nao e ter
sido reexecutado ou reproduzido. Use as duas como insumo, nunca como resposta.

`RES-T-126` e `PROP-T-126` estao no bundle: sao a origem. `RES-T-126` secao 4 diz que `C-074` tinha
`T-095` atras dele e que "a maioria dos 69 nao tem" — isto e a **hipotese** que motivou a tarefa,
nao um dado. Nao a adote.

Portao de precedencia (papel secao 0.2): **nao se aplica**, porque a tarefa nao afirma novidade.
A montagem procurou se alguem ja fez esta contagem: `grep -i` por
`evid[eê]ncia pr[oó]pria|reexecu[tç]|nunca rodad|nunca reexecut` em `research/`, fora de `bundle/`,
`eventos/`, `rodadas/` e `linhagens/`, devolveu 430 ocorrencias em 210 arquivos. **A montagem nao leu
os 210 um a um.** Leu os que tratam dos dossies e das celulas `Evidencia` (T-126, T-141, T-173,
OP-593), e nenhum deles faz esta contagem. Isto e "zero hits lidos para esta pergunta", nao "zero
precedentes".

### 1. A POPULACAO — fixada pela montagem; confira voce

Os 69 sao os dossies `research/evidencias/brain/C-NNN/evidencia.md` com pelo menos uma das 7 secoes
obrigatorias de `evidencia.schema.md` faltando, criados antes de 2026-09-01. Medido pela montagem em
2026-09-10: existem 76 dossies de claim; 1 esta completo (`C-074`); 75 estao incompletos; 6 deles
foram criados por T-127 em 2026-09-06 (`C-020`, `C-043`, `C-092`, `C-093`, `C-094`, `C-112`), depois
da proposta que fixou o numero 69. 75 - 6 = 69. Os 69 estao congelados integralmente, e todos os 69
faltam as mesmas 5 secoes: `Enunciado-alvo`, `Escopo`, `Evidencias`, `Controles e ground truth`,
`Resultado esperado e obtido`. A lista esta na secao `Populacao` de `fontes/indice-linhas.txt`.
**Reconte a partir dos dossies congelados antes de usar a lista.**

O dossie e o **objeto** medido. Ele esta em fase `preparada`, e nessa fase quem e autoritativo
sobre o claim e o `REGISTRY` (congelado). Se o dossie e a celula divergirem sobre o claim, vale a
celula.

Tres fatos da populacao que mudam a conta:

- 3 dos 69 sao claims **retratados** no `REGISTRY` (`C-004`, `C-034`, `C-046`, status `❌`). A
  celula deles descreve a evidencia da retratacao;
- 23 dos 69 nao citam arquivo nenhum na celula. A celula e prosa ("Programas CRT decorrelacao",
  "Compilacao de testes"). Para esses, o indice so buscou pelo ID do claim;
- a celula de `C-046` e de `C-082` tem `|` nu dentro dela, e isso desloca as colunas se voce ler por
  indice fixo (RES-T-141 secao 4.1). Leia a celula ancorando na coluna de status.

### 2. AS AMBIGUIDADES — resolva cada uma por escrito, no pre-registro, antes do primeiro numero

Nao ha resposta minha a copiar.

**2.1 O que conta como "reexecutou ou reproduziu".** Decida, caso a caso, pelo menos estes: (a) uma
tarefa rodou o **mesmo** artefato citado e publicou a saida; (b) uma tarefa reimplementou de forma
independente e reencontrou o numero ou a forma do claim; (c) uma tarefa so conferiu que o artefato
**existe** ou e recuperavel; (d) uma tarefa **transcreveu** um documento legado; (e) um parecer
(`RC-*`) rodou algo durante a revisao; (f) uma oportunidade registra um comando executado e a saida
dele; (g) a reproducao cobre **parte** de um claim com varias afirmacoes.

**2.2 "Desta camada".** A montagem leu isso como `research/`. `artigos/` e `fontes-legadas/` ficaram
fora (ver Exclusoes). Se voce ler de outro jeito, diga como e o que muda.

**2.3 Duas categorias, e o que nao cabe em nenhuma.** O objetivo pede "a contagem nas duas
categorias". O ramo 2 do criterio de morte fala em "depender de reexecutar artefato legado nunca
rodado nesta camada". Ha claims que talvez nao caibam em nenhuma das duas: celula sem artefato,
artefato irrecuperavel (RES-T-141 secao 2.4), evidencia que e prova ou documento e nao programa.
**Declare como conta esses casos.** Se precisar de uma terceira coluna, publique-a. Nunca a absorva
calada numa das duas.

**2.4 A unidade e o claim, nao o artefato.** Decida o que vale para um claim que cita 3 artefatos e
tem 1 reproduzido.

**2.5 O criterio de morte, lido ao pe da letra.** "Mais da metade dos 69" = 35 ou mais. Os dois
ramos nao cobrem todos os casos (2.3). Reporte o ramo literal e a contagem que o decide. Voce nao
pode reescrever o criterio (papel secao 10).

### 3. O INSTRUMENTO — `fontes/indice-linhas.txt`

As linhas de `research/` que citam um dos 69 (ou o controle) estao em centenas de arquivos que
somam MB, acima do teto de 1.000.000 B do bundle. A montagem gerou um indice mecanico e o congelou.
O indice guarda **cada linha** que contem o ID do claim ou um artefato que a celula cita para ele.
Cada linha vem verbatim, com o numero da linha e o `sha256` (LF) do arquivo de origem. Os numeros
da geracao sao:

- 3.202 arquivos varridos; 640 com pelo menos um hit;
- 349 arquivos no indice de linhas (2.011 linhas);
- 207 excluidos por classe (plano de montagem, transcricao de legado, projecao, ledger, norma,
  metrica, plataforma), listados arquivo a arquivo com a classe;
- 7 indices de maquina (tabela que cita 15 ou mais dos 69), listados com `sha256`;
- 77 congelados integralmente neste bundle;
- 4 classes de grafia do ID foram buscadas. `hifen_unicode` teve **0** linhas, entao nao tem
  controle. As outras tres tem, e a tabela `grafia` do indice mostra.

**O que o indice NAO faz, e e o limite mais importante desta tarefa:**

- ele nao decide nada. Decidir se uma linha registra reexecucao e o seu trabalho;
- ele mostra so a linha do hit, sem as vizinhas. Se a linha nao basta, o caso e **"indecidivel
  pelo bundle"**. Conte esses a parte. Nao os conte como zero;
- ele nao afirma ausencia. Claim sem linha de reproducao no indice quer dizer "zero hits para
  estes termos e estas raizes". Nunca quer dizer "nenhuma tarefa reexecutou". Uma reproducao que
  nao nomeia nem o ID nem o artefato e invisivel ao indice;
- **tente refutar cada zero fora do instrumento.** Para cada claim sem linha de reproducao, leia o
  dossie e a celula (os dois congelados). Veja se ha prosa que declara uma reproducao que o indice
  nao pegou. Atencao: a propria celula pode dizer "reproduzido". A celula e da era legada. Decida,
  e diga, se isso conta como "nesta camada".

### 4. CONTROLE POSITIVO — `C-074`

`C-074` e o unico dossie completo. A secao `Evidencias` dele cita `T-095`. As linhas que citam
`C-074` estao no indice, marcadas. **Aplique a sua regra da secao 2 a `C-074` antes de contar os
69.** Se a regra nao classificar `C-074` como evidencia propria ja produzida, a regra esta errada.
Conserte antes de contar. `C-074` **nao** entra nos 69.

Se a sua regra puser os 69 todos na mesma categoria, confira a mao dois casos que ficariam na outra
categoria antes de publicar.

### 5. FONTES QUE PEDEM CUIDADO

- `OP-593` (aberta, congelada integralmente) afirma que os geradores de `OP-591`/`T-148` reproduzem
  o resultado de `C-090`. A propria OP declara que o autor e parte interessada. E afirmacao, nao
  medicao conferida. Leia as linhas de `T-148` e dos pareceres dela no indice antes de usar;
- `OP-578` (na ordem, fora do bundle) aponta dois menores abertos contra numeros **agregados** de
  `RES-T-141`: 1.582 contra 1.584 arquivos de codigo, e ambiguidade 19 de 43 contra 20 de 44. Esta
  tarefa usa o estado **por artefato** do `.tsv`. Se voce citar esses agregados, cite com a
  ressalva;
- `RES-T-141` secao 7.4 e `RES-T-173` secao 3 discordam sobre copia congelada em bundle contar como
  "existe". Se isso importar para a sua regra, diga qual leitura usa;
- ha tarefas **vivas** entre as linhas do indice (por exemplo `T-175`, `T-182`, `T-139`, `T-066`).
  A linha e fotografia de estado mutavel. Diga o estado da tarefa quando o caso depender dela.

### 6. O QUE ENTREGAR

`outbox/resultado.md`, com:

1. o pre-registro (papel secao 2), com as resolucoes da secao 2 acima, escrito antes de contar;
2. o controle da secao 4;
3. a tabela por claim, 69 linhas: claim, categoria, e o que sustenta a categoria (`arquivo:Lnn` do
   indice, ou "zero hits para estes termos", ou "indecidivel pelo bundle");
4. a contagem por categoria, com o denominador;
5. o ramo do criterio de morte, literal;
6. as limitacoes, e a pergunta de transferencia (papel secao 8).

Opcionais: `outbox/tabelas/por-claim.csv`, `outbox/propostas.md`.

Esta tarefa conta por leitura. Os controles da secao 4 do papel (shuffle, jitter, binning) nao se
aplicam, e voce diz isso. O rigor possivel e baixo: uma leitura, um indice, sem metodo
independente. Declare o que alcancou.

### 7. NUNCA

Promover claim. Retratar claim. Editar dossie ou celula. Rodar artefato — esta tarefa conta, nao
executa. Escrever fora de `outbox/`. Consultar fonte fora do bundle depois de aceito. Tratar a
secao 0 ou a secao 5 desta instrucao como conclusao.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
devolva com ponto-alvo (papel secao 9): a falta e falha desta montagem, nao sua.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa: a celula Evidencia de cada claim |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel: define as 7 secoes que decidem a populacao |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md: le caminho legado antigo nas linhas do indice |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.tarefas.t-129.indice-linhas | research/tarefas/T-129/fontes/indice-linhas.txt | 4b23d6b55b0d70f33891d66d3c7563b0db6aa4dcd8bc4cf279c75521a8a3f8ca | O INSTRUMENTO (Instrucoes secao 3): derivado da montagem, toda linha de research/ com hit para os 69 e o controle |  |
| EVD-A-BRAIN-C-074 | research/evidencias/brain/C-074/evidencia.md | 779bff69c03666189b8ec462d04be4c48378dfe0383a1416a1bd66e9de3f32b9 | CONTROLE POSITIVO (Instrucoes secao 4): unico dossie completo; NAO entra nos 69 |  |
| RES-T-126 | research/tarefas/T-126/outbox/resultado.md | 2f9740d638b74f79859d1855743d3703ee7dc8708f3759c28c0d41772970a980 | ORIGEM: a medicao de 1 dossie e a hipotese da secao 4 dela. T-126 `cancelada`: imutavel |  |
| PROP-T-126 | research/tarefas/T-126/outbox/propostas.md | 63dca172c4df978b86018d5edb898a167f1037520e0eadac69ec4ac4a33d0aa7 | ORIGEM: texto integral da proposta que virou T-129, com a decisao de agente-2. T-126 `cancelada` |  |
| RES-T-141 | research/tarefas/T-141/outbox/resultado.md | ef92e77518c736f55bc5db00f6c4674efe169b1fbba0e7c75bad47235b0cb468 | INSUMO (Instrucoes secao 0): existe / recuperavel / irrecuperavel por artefato; 2.4 os irrecuperaveis; 4.1 a celula com pipe nu; 7.4 copia em bundle. T-141 `concluida` |  |
| T-141.outbox.artefatos-citados | research/tarefas/T-141/outbox/tabelas/artefatos-citados.tsv | abfaa7f1911910a19a64b26eada56a7549849819f9441fb20bf4f55cd234aa5a | INSUMO: a tabela por artefato de RES-T-141. T-141 `concluida` |  |
| RES-T-173 | research/tarefas/T-173/outbox/resultado.md | 791b71d94966e061b6f95928e0b7f0d52a5ce6440e4021b69fca5141ae7db946 | INSUMO (Instrucoes secao 0): o censo de citacoes e o que ele nao conferiu (secao 6). T-173 `concluida` |  |
| T-173.outbox.censo-csv | research/tarefas/T-173/outbox/censo-citacoes-registry/censo.csv | cf22046395ec45730c9569383585a8166c43dc860f6072e1ef53d5aac1957748 | INSUMO: o censo por citacao, com o veredito e o caminho de recuperacao. T-173 `concluida` |  |
| OP-593 | research/oportunidades/OP-593-c-090-esta-confirmed-em-r3-por-evidencia-computacional-e-o-u.md | 37c730ec773644aa821e87568872117fc70e736fd56172e07cbe39de653ce2ad | CUIDADO (Instrucoes secao 5): afirma reproducao de C-090 por geradores de OP-591; aberta; autor parte interessada |  |
| EVD-A-BRAIN-C-001 | research/evidencias/brain/C-001/evidencia.md | 648fad1a02a02b5ae2526a3e9304debe1b43e175676fc2f5331392df12802f92 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-002 | research/evidencias/brain/C-002/evidencia.md | 70195b73c42082efb5e445c985798383aebf76d45feae6111ebd51e14087004e | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-003 | research/evidencias/brain/C-003/evidencia.md | a1c0d8041b4ba14a145886cebf952b4391c728af40fe6243aea21bbe8d53c840 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-004 | research/evidencias/brain/C-004/evidencia.md | fe6a1f944a7a00579fbd9b4b862a7002ea52d9a497652543a7ed65ab73489ca3 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-010 | research/evidencias/brain/C-010/evidencia.md | 1225ffc3c38d6d6eadcb75bb0c3ba6cc341b370665272c8f69b535d5e250b9be | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-011 | research/evidencias/brain/C-011/evidencia.md | eb8332d75803ac5cb4b7b90029157789a11d908e3c7631cb39141c10d622fa48 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-014 | research/evidencias/brain/C-014/evidencia.md | 47a48e835652b172da0ccdafc3912c7ebcad80b197e1c5e26ad9b8d74fc108b2 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-015 | research/evidencias/brain/C-015/evidencia.md | 1ed0359518ff457eae49543e77e6410489c11b1dc1a66bbd4d71e3b89e4bf6aa | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-016 | research/evidencias/brain/C-016/evidencia.md | 5fd44b79d76feed09823c4d61992c3bbdc44c0e58e1ca847d293825df6b63e38 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-017 | research/evidencias/brain/C-017/evidencia.md | 76987d4b97a4ec2c134eb2db64e84aeca5035def456974bf7bb1dc5f4f2f1343 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-018 | research/evidencias/brain/C-018/evidencia.md | fefdecf53f03cadfe4d09d9b7172e941c8181a30fa8172d38b46bafd2e77c511 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-019 | research/evidencias/brain/C-019/evidencia.md | 81299eaa1d5b0ab980dac39c6c7d281a255550c4e31db5db7701e1d3e67c0714 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-021 | research/evidencias/brain/C-021/evidencia.md | f346a352a02baa7c4cc4f987d5bb6c6568678041a9de158433c9b4ed9c01d7b3 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-030 | research/evidencias/brain/C-030/evidencia.md | 71e30a0ff66aed12d78ef8f606cf3fb85088ff8d89dcda1074e4ca8ba463ca34 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-031 | research/evidencias/brain/C-031/evidencia.md | a42a4e7e068c408fd827b8cfbe0f4c46e56a1623b26fb0dcd079042481bc9328 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-032 | research/evidencias/brain/C-032/evidencia.md | d064ad57d4a5e8b727b9339a623da510e036c3696883e33b19f9e10db974797e | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-033 | research/evidencias/brain/C-033/evidencia.md | b48e8009a3c0ede4ef2b986a0cb9dce9f0f06472f21dd47e7895dc5b0b5e3d10 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-034 | research/evidencias/brain/C-034/evidencia.md | 81e7ed09b012331db85a7f93f345243ec5b56c0fe2b250dbf022457eee38559a | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-040 | research/evidencias/brain/C-040/evidencia.md | 435b5033c145a7a25f4d0677d02834c57a56e733046bc1a93905f80c22a2cb65 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-041 | research/evidencias/brain/C-041/evidencia.md | 7f161c5fe2d8b3f7b7b57c2fd97ee01a28cae92845ae7959e51cb8ee2935e138 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-042 | research/evidencias/brain/C-042/evidencia.md | cd51bfef7ee06bdb930ecd93e69eef35a10e8ec980da4bc1bd116006a4e8a5fd | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-045 | research/evidencias/brain/C-045/evidencia.md | 69a77c6ab4fc5afe022283838df758d24a2cc03efc0d45444a6d699c26bc8d5e | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-046 | research/evidencias/brain/C-046/evidencia.md | 26fe0a86d0e1787f9a4b25cab0755c5921dfd252421f22fa71d9cb2ab6500812 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-050 | research/evidencias/brain/C-050/evidencia.md | 6f0751a8cd975ffb99ebcb41d1029db3a43821a6e1f5d6ac209a6fa7941eb136 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-051 | research/evidencias/brain/C-051/evidencia.md | 526df8b604fbedea02a594eb9d4f75eeeeab9ffa624b048b4982ed4f1466c915 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-060 | research/evidencias/brain/C-060/evidencia.md | 731681252a4fd9c758fb8bfd2e708795314e1b7a600faabd17c1345c6f564d78 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-061 | research/evidencias/brain/C-061/evidencia.md | 2da287390c5477bb4397cae04fff60880642a578c2b8c12df12d09c7d0fb51fc | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-062 | research/evidencias/brain/C-062/evidencia.md | 13513c1f08ff615589b8392cc72c800066c118280b984310c6765bcaa17cc552 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-063 | research/evidencias/brain/C-063/evidencia.md | e03a9c283d53c61a1eb2f054f6ff9440658b72d5575199ecc03d65360621a5e5 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-064 | research/evidencias/brain/C-064/evidencia.md | 166f1978690f373b82e3cc92283bf159aaa96d39e5a0c0681afbaabbaf73e79d | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-065 | research/evidencias/brain/C-065/evidencia.md | bbb80a7fab32a04e08c49c4f62e9ad67a61cafa39191b74e03951184967f875e | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-066 | research/evidencias/brain/C-066/evidencia.md | a108d85e71bc1c1e36535fc591c0765b62ea12cf70501e58f811fa98a7b7e25d | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-067 | research/evidencias/brain/C-067/evidencia.md | a292d92cf672ff33e9b0fdaf5a6f3b37d7010fd80fd8349375be4c813f839c8a | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-068 | research/evidencias/brain/C-068/evidencia.md | 211d4eeadbaba26fa890ad25c08997ff0001d3eb58c7cc2b4824b02552c7dae9 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-069 | research/evidencias/brain/C-069/evidencia.md | 241cd57ee8492da5cf1ab049b4d68f50d4ab448fdc045d611e506da438575548 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-070 | research/evidencias/brain/C-070/evidencia.md | 2fccce639afce40628e7d8756e2a9c25dc7daa7796864e4b15c7ee0933d4eb39 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-071 | research/evidencias/brain/C-071/evidencia.md | ecf537957384774dfe02b2aa90859dc18614f22ead37a71c649caa1272580cac | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-072 | research/evidencias/brain/C-072/evidencia.md | 81c0afdd8e0fc65d505a42e7299231d9c62b5a0a47c186ff5dddd2ac0063e536 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-073 | research/evidencias/brain/C-073/evidencia.md | ce792e79373cee78613fafdaf25e4c1655652b4cc5e85bd2aad8d62fb07f3f46 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-075 | research/evidencias/brain/C-075/evidencia.md | 4d3902db256860d52ebb65f3a7f55c69ab0a65206cce31c842ddde94b5da3f8e | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-076 | research/evidencias/brain/C-076/evidencia.md | 5f869fc0ec097458bbd73576d0be4785c9000087594cde8ef7cef012f7585c5a | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-077 | research/evidencias/brain/C-077/evidencia.md | f77c78fc1ff49cee650509519f8a03dab59b966a81e1fc26dd9f9b17545203af | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-078 | research/evidencias/brain/C-078/evidencia.md | 6fee654debd4406c748691bb0ab613ad6e1feaab65daaced62790769bf4bb4db | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-079 | research/evidencias/brain/C-079/evidencia.md | 1d11acb6b68f6960725679e25ba2f86f606d1abbe11d6049e86cb1b2a4333895 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-080 | research/evidencias/brain/C-080/evidencia.md | 976295f7bb3eb230041f1321171788730a3f6ad449d098e8f69df795e2710bef | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-081 | research/evidencias/brain/C-081/evidencia.md | de149197062f0f08abab06a632f4facdcf20053ca067cbfa2b061281e7adc275 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-082 | research/evidencias/brain/C-082/evidencia.md | 5376cbc17044f874d79e7c5d271d1e08730f699c8730fcb2652ff5514607ea5e | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-084 | research/evidencias/brain/C-084/evidencia.md | d6f70da154e8f6a5c301bad77396ca95d99aa0a1657f88d7f4f3fc536caffc18 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-085 | research/evidencias/brain/C-085/evidencia.md | 6525688de85ec12733a3b9731743ca974d7eeb1e4635583a629bcc18143665d6 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-086 | research/evidencias/brain/C-086/evidencia.md | 2ed268e135c92b4b1c4cf7ad22e6bf5ee5731b10b8bef29b6da3632b98a1328f | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-087 | research/evidencias/brain/C-087/evidencia.md | c7e0f65589296273288a081a85ac608948100f54b026578df92121ae85961675 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-088 | research/evidencias/brain/C-088/evidencia.md | 149587b20073d45d342f35ef0bb24e4370aef5237d058e2c4108285132a86959 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-089 | research/evidencias/brain/C-089/evidencia.md | be4948195da4f63de2211351dd6ee684060717b755092c32dad5b32cf62e76cb | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-090 | research/evidencias/brain/C-090/evidencia.md | fb284453f1e6c45b1b5a718c62b37e8d6d5b9ab9e7fb50d2ca62c4b99f34a0d1 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-091 | research/evidencias/brain/C-091/evidencia.md | 2dbef971275056d85994ad7248874b61167511a2c5ae939829455e448afa0461 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-095 | research/evidencias/brain/C-095/evidencia.md | 7b42d1ba654f3ee0372db713fafecca533cca1e932188af73ab2994d05acdb88 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-096 | research/evidencias/brain/C-096/evidencia.md | f74047e9ccdc1cfc1e0215997aace937b72c8b784f0789352795750fcef9603c | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-097 | research/evidencias/brain/C-097/evidencia.md | 4a666506ee314bfe60401fc05e04138e26498ecab0c9fa4dad9a76d0f4b76c2c | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-098 | research/evidencias/brain/C-098/evidencia.md | b1dc9600f3686affde2d455377c7c8a53284069b9400c94f2605f15f6076c087 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-099 | research/evidencias/brain/C-099/evidencia.md | 536bdfe6e5c4209e77374a9c238f7f66d5ae439d801351feac8270539c5c0f74 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-100 | research/evidencias/brain/C-100/evidencia.md | 5c84557da836fb7ec6ccc337c99c8cfa3643762a75fa00f13845470ef0dcc6e4 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-101 | research/evidencias/brain/C-101/evidencia.md | f618eb403ab939d4901fa42b230563fd5d939e4e277dad8de7f829d287a4a54b | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-105 | research/evidencias/brain/C-105/evidencia.md | 4f2e9d57bdf4b8abe60279ad915b5242fe08152ed53b1e58677d70c69c3781cc | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-106 | research/evidencias/brain/C-106/evidencia.md | a8c102e2d20da04daf3076819998fe8060cf905aec618f879571f8727f744cff | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-107 | research/evidencias/brain/C-107/evidencia.md | 9d72e5195b6bb9ce31e2ff8492254d9cf7d8bf1130d061cd52a6a812ae7bcabb | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-108 | research/evidencias/brain/C-108/evidencia.md | c97b016535b4f2405d83e3b9e81cb4e38c57fb0625960315f81958bb15cbe0d7 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-109 | research/evidencias/brain/C-109/evidencia.md | 53c6d9936555e175f81120955e27764eb7903487710d3014857786c979c32dfb | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-110 | research/evidencias/brain/C-110/evidencia.md | e2f81661d1c7089f25e703b07625cc6476fa13f2a000c5e965d225cdab920c10 | O OBJETO: dossie da populacao |  |
| EVD-A-BRAIN-C-111 | research/evidencias/brain/C-111/evidencia.md | ca0fba67a640cb064ef48e07a56d5a854d38d73107dcd93bd140a3452ec6a61a | O OBJETO: dossie da populacao |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/governanca/PAPEIS.md | norma dos papeis do fluxo (Wikilink de `MANIFESTO.md`). O executor age so como `agente-cientifico`, cujo papel esta integral no bundle e e autossuficiente. Nao muda nenhuma conclusao |
| research/ferramentas/extrair-declaracao-js.js | ferramenta do papel para comparar codigo copiado verbatim. Esta tarefa nao compara codigo. Nao muda nenhuma conclusao |
| research/governanca/papeis/aposentados/montador-contexto.md | papel aposentado (Wikilink do papel). A etapa 0 esta integral no papel `agente-cientifico`. Nao muda nenhuma conclusao |
| research/migracao/propriedade.md | ~193 kB. Todas as entidades da populacao estao em fase `preparada`, e isso ja esta dito nas Instrucoes secao 1 e em cada dossie. Lido pela ferramenta de montagem para resolver propriedade. **O que se perde:** conferir a fase linha a linha |
| research/governanca/papeis/planejador.md | papel que nao executa esta tarefa (Wikilink de `PAPEIS.md`). Nao muda nenhuma conclusao |
| research/governanca/papeis/curador.md | idem |
| research/governanca/papeis/diretor.md | idem |
| research/governanca/papeis/revisor-critico.md | idem. A pergunta 10 dele le estas Exclusoes; o executor nao age nesse papel |
| research/governanca/papeis/revisor-integrador.md | idem |
| research/governanca/papeis/zelador.md | idem |
| research/governanca/protocolos/melhoria-continua.md | norma de fluxo. O que o executor precisa para propor esta no papel secao 9.5. Nao muda nenhuma conclusao |
| research/governanca/protocolos/pulso-da-pesquisa.md | idem |
| research/governanca/protocolos/oportunidades.md | idem |
| research/schemas/oportunidade.schema.md | idem |
| research/governanca/protocolos/historico-de-arquivo.md | norma de historico de arquivo. Nao muda nenhuma conclusao |
| research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | norma de convivencia com o legado (Wikilink de `MAPEAMENTO-LEGADO.md`). Nao muda nenhuma conclusao |
| research/migracao/equivalencias.md | idem |
| research/evidencias/brain/C-020/evidencia.md, research/evidencias/brain/C-043/evidencia.md, research/evidencias/brain/C-092/evidencia.md, research/evidencias/brain/C-093/evidencia.md, research/evidencias/brain/C-094/evidencia.md, research/evidencias/brain/C-112/evidencia.md | dossies criados por T-127 em 2026-09-06, depois da proposta que fixou os 69: fora da populacao pelo objetivo. As linhas deles que citam um dos 69 estao no indice de linhas |
| research/evidencias/brain/*/evidencia.log.md | historico de arquivo dos dossies. Nao registra medicao |
| research/evidencias/brain/R-01/ a research/evidencias/brain/R-13/ | dossies de retratacao, nao de claim: fora da populacao. Os 3 claims retratados que estao nos 69 (C-004, C-034, C-046) entram pelo dossie de claim e pela celula |
| os 349 arquivos listados na secao `Indice de linhas` de research/tarefas/T-129/fontes/indice-linhas.txt | entram so pelas linhas com hit, verbatim, com numero de linha e `sha256` (LF). Integrais somam varios MB, acima do teto. **O que se perde:** as linhas vizinhas. Caso que a linha nao decide e "indecidivel pelo bundle" (Instrucoes secao 3) |
| os 207 arquivos listados na secao `Excluidos por classe` de research/tarefas/T-129/fontes/indice-linhas.txt | citam um dos 69, mas sao plano de montagem de outra tarefa, transcricao de legado (inclusive `outbox/linhagens/` de tarefa), projecao, ledger, norma, metrica ou plataforma: nenhum registra execucao nesta camada. A classe de cada um esta la. **O que se perde:** se um desses registrar execucao contra a classe dele, o indice nao mostra |
| os 7 arquivos listados na secao `Indices de maquina` de research/tarefas/T-129/fontes/indice-linhas.txt | tabelas que citam 15 ou mais dos 69 (inventarios de T-141, varredura de T-066, portao de T-148, `censo.json` de T-173). Os dois censos que importam estao integrais (`artefatos-citados.tsv`, `censo.csv`). Nao muda nenhuma conclusao |
| research/tarefas/T-129/fontes/gerar-indice-linhas.js | o gerador do indice. Caminho e `sha256` estao no cabecalho do indice. O executor nao regenera; o revisor pode |
| research/tarefas/T-173/outbox/censo-citacoes-registry/censo.md | a versao em prosa do censo. O dado por citacao esta em `censo.csv` (no bundle); as linhas de `censo.md` que citam os 69 estao no indice de linhas |
| research/tarefas/T-173/outbox/gerador/, research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/, research/tarefas/T-173/outbox/pre-registro.md | gerador do censo, dossie de restauracao de `auditoria_r_crivo.cpp` (C-043, fora da populacao) e pre-registro de T-173. Os numeros estao em `RES-T-173` e `censo.csv`. Nao muda nenhuma conclusao |
| research/tarefas/T-141/outbox/codigo/, research/tarefas/T-141/outbox/tabelas/medicao-artefatos.json, research/tarefas/T-141/fontes/, research/tarefas/T-141/outbox/propostas.md | gerador, saida bruta, inventarios e propostas de T-141. O estado por artefato esta no `.tsv` (no bundle). **O que se perde:** reconferir o `.tsv` contra os inventarios |
| research/tarefas/T-095/outbox/ | a evidencia propria de `C-074` (o controle). As linhas que citam `C-074` ou `C-075` estao no indice. **O que se perde:** ler `RES-T-095` inteiro para confirmar o controle |
| research/tarefas/T-127/outbox/, research/tarefas/T-131/ | tarefas irmas: T-127 preparou os 6 dossies fora da populacao; T-131 mexeu na projecao. As linhas que citam os 69 estao no indice. Nao muda nenhuma conclusao |
| research/oportunidades/OP-578-os-dois-achados-menores-de-rc-t-141-r2-ficam-abertos-com-t-1.md | na ordem por `papel_alvo`. Trata de dois numeros agregados de `RES-T-141`; esta tarefa usa o estado por artefato. A ressalva esta nas Instrucoes secao 5 |
| research/oportunidades/ (as outras 10 da ordem: OP-522, OP-594 a OP-597, OP-603, OP-605 a OP-608; e as 57 omitidas) | chegaram por `papel_alvo: agente-cientifico`. As que citam um dos 69 estao no indice de linhas. Nao muda nenhuma conclusao |
| research/tarefas/*/bundle/ | copias congeladas de fontes de outras montagens; a fonte viva foi varrida |
| research/linhagens/src/ | instantaneos verbatim do `REGISTRY`: casariam todo claim por construcao. O `REGISTRY` esta no bundle |
| artigos/, fontes-legadas/ (exceto `brain/REGISTRY.md` e `brain/.research/`) | fora de `research/`, logo fora "desta camada" pela leitura da Instrucoes secao 2.2. `RES-T-141` secao 2.3 registra um artefato citado que existe hoje em `artigos/`. **O que se perde:** se voce ler "camada" de outro jeito, esses caminhos nao foram varridos |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
