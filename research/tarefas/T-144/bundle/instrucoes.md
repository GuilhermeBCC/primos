---
id: bundle:a27de9e0-10cd-4d92-bcfc-5a94f2491d40:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:a27de9e0-10cd-4d92-bcfc-5a94f2491d40
---

# Instrucoes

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

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)
- `obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` -> `fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` (sha256 `62a1e2b203458f32eda4da9353ba8fad22d19d2571914f088ab53e36cef34549`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
