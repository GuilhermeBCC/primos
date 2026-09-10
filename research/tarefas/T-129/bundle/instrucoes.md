---
id: bundle:45d6ff9c-e399-4ccb-be0a-a9694f9306c7:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:45d6ff9c-e399-4ccb-be0a-a9694f9306c7
---

# Instrucoes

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

## Equivalencias de caminhos legados

- `legacy/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/pesquisas/ponte_mat_cs/17_fatos.md` -> `fontes-legadas/brain/pesquisas/ponte_mat_cs/17_fatos.md` (sha256 `3cc43c39321e417d3d94fb01d348676ec84fcc81dfd5b57b8be636c481eca3c1`)
- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `obsidian/brain/.research/STATE.md` -> `fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md` -> `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md` (sha256 `39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390`)
- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` -> `fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` (sha256 `62a1e2b203458f32eda4da9353ba8fad22d19d2571914f088ab53e36cef34549`)
- `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md` -> `fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-003-e6-varredura-y-pipeline-original.md` (sha256 `17dca15ae7625a37074674028e09949ce4abc6de377070f265e38b4310a59172`)
- `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md` -> `fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-004-e7-primos-versus-p2.md` (sha256 `12b333c6bc6da6e8c3d18627074364d75bd7a5f6e6811ac214ffcd9dd167bb1e`)
- `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md` -> `fontes-legadas/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md` (sha256 `2bf83ebea6f30ed8ef62d75e14f900b54e8a86fbbbc0d9a2275e599b997ec949`)
- `obsidian/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/B-001-normalizacao-v2-precedente-c075.md` -> `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/B-001-normalizacao-v2-precedente-c075.md` (sha256 `5818e6fc6f1a874b0fbce82548164cb6c9a1762b28e61262335ae19a9ce26a38`)
- `obsidian/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md` -> `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md` (sha256 `014d558fa9edcbef63e5276a20bf6dd0f84555fe163623085e95c1f383d11b39`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
