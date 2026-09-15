---
id: RC-T-160
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-160
ator: agente-3
severidade: bloqueante
estado: aberta
origem: T-160
criado_em: 2026-09-15T20:56:47-03:00
atualizado_em: 2026-09-15T20:56:47-03:00
---

# RC-T-160 — docs/CONJECTURA_REPULSAO_FORMAL.md e os tres artefatos de C-044 estao recuperaveis via git show 329f324e^, RC-T-127 ja previa esta recorrencia se T-160 nao buscasse git history

## Contrato e execução

**Prometido.** `tarefa.md`: localizar em disco `docs/CONJECTURA_REPULSAO_FORMAL.md` (C-083) e o
artefato de "Framework completo" de C-044; se nenhum existir, "declarar por medição que os dois
claims não têm evidência localizável" (`criterio_de_morte`, que alcança explicitamente "nem no
restante do repositorio", não só `fontes-legadas/`).

**Medido pela entrega.** Zero ocorrências em `find` (nome de arquivo) e 609 ocorrências só de
citação em `busca-literal.js` (termo exato), ambas sobre o working tree hoje. Conclusão: os dois
artefatos "não existem em nenhum lugar do repositório hoje"; critério de morte disparado; C-083
ganha `tipo_enunciado` fechado (via leitura da própria célula, sem precisar do artefato); os
quatro campos restantes ficam `NÃO-DERIVÁVEL`.

**Conferido por mim, nesta data, fora do bundle (autorizado — sou revisor-crítico, não
executor):**

- `git show 329f324e^:legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md`
  devolve 212 linhas: `### Teorema (Identidade da Variância de Extensão)` com secção `*Prova*`
  completa, `## 2. Verificação Numérica de Alta Precisão (E2b)` com tabela de 9+ primos, e uma
  seção intitulada literalmente `Validação Multiescala (Nível de Rigor R3)`;
- `git ls-tree -r --name-only 329f324e^` lista os três artefatos-fonte de C-044 —
  `legacy/brain/codigo/shared/algoritmos/em_validacao_3/entropia_salto_quadratico.js`,
  `legacy/brain/objetivos/obj_5_fisica_termodinamica/README.md`,
  `legacy/brain/objetivos/obj_5_fisica_termodinamica/analises/horizonte_eventos_primos.md` —
  todos existentes no commit imediatamente anterior a `329f324e` ("legacy/ excluída: 3.695
  entradas saem"), todos recuperáveis com `git show 329f324e^:<caminho>`;
- reproduzi as duas buscas que a entrega usou (`find` + `busca-literal.js`) e bati zero/609,
  confirmando que a medição em si foi executada como descrita — **o defeito não é na execução do
  comando, é no escopo do comando**: nenhum dos dois cobre histórico de git, só o working tree.

**A lacuna.** A conclusão "não existem em nenhum lugar do repositório hoje" e "o critério de
morte da tarefa disparou" tratam "repositório" como sinônimo de "working tree atual". Não são a
mesma coisa quando um commit já removeu o caminho: o git ainda guarda o blob, e `git show
<rev>:<caminho>` é uma leitura, não uma reconstrução. Os quatro artefatos que decidiriam `rigor`
e `modo_sustentacao` de C-083 e C-044 existem no repositório — só não no estado do working tree
em que as duas buscas de T-160 operam.

## Achados

### Achado 1 — `bloqueante` — os quatro artefatos que decidiriam rigor e modo_sustentacao existem no repositório (git history) e são recuperáveis por um comando; a conclusão de "evidência não localizável" não se sustenta

Ver medição na seção anterior. `docs/CONJECTURA_REPULSAO_FORMAL.md` (C-083) declara exatamente
os dois campos que a entrega marcou não-deriváveis: `modo_sustentacao` (`demonstracao_formal` —
Teorema + Prova completa na seção 1; `evidencia_computacional` — verificação numérica na seção
2) e `rigor` (a própria seção 5 se autodeclara "Nível de Rigor R3"). Os três artefatos de C-044
(`entropia_salto_quadratico.js`, `horizonte_eventos_primos.md`,
`obj_5_fisica_termodinamica/README.md`) também existem e são exatamente os arquivos que a
proposta P-015 — já lida e citada pela própria entrega em §4 — usa para derivar o expoente
correto (2, não 3) da 4ª lei; a entrega leu uma *análise sobre* esses artefatos (P-015) sem
notar que os próprios artefatos analisados estão a um `git show` de distância.

**Isto não é achado novo em substância — é uma recorrência que já tinha sido prevista e nomeada
por escrito.** `RC-T-127` achado 1 (bloqueante, 2026-09-06) mediu exatamente esta mesma lacuna
para C-083 contra a busca de T-127 (que rodava só sob `fontes-legadas/`), e o fechamento daquele
parecer (log, entrada 3, 2026-09-06T22:29:04-03:00) registrou: *"o conserto que o achado 1
prescreve para C-083 é integralmente o conteúdo de T-160 ... cujo `criterio_de_morte` já alcança
explicitamente 'nem no restante do repositório' e portanto não repete o erro de medir só sob
`fontes-legadas/`"*. A previsão presumia que ampliar o escopo do `find` bastaria. Não bastou:
"todo o repositório" continuou significando "todo o working tree" nas duas buscas de T-160 (a de
montagem e a de execução), e nenhuma delas rodou `git log --all --diff-filter=ADR` ou
equivalente. `RC-T-127` nomeou o comando exato de recuperação para C-083 no próprio texto — quem
montou T-160 tinha o comando à mão e não o executou nem o bundle inclui `RC-T-127` como fonte.

**Por que isto passa pela pergunta 9 do papel e não vira `menor` por ser plausível.** A entrega
afirma ausência ("não existem em nenhum lugar do repositório hoje") sem conferir o corpo da
fonte que a refutaria — aqui a "fonte congelada" que já registrava o fato é o próprio `RC-T-127`,
que nem entrou no bundle como referência (a tabela de exclusões de `prova-contexto.md` está
vazia: o parecer não foi considerado nem excluído com motivo, apesar de ser a origem declarada da
tarefa, citada literalmente em `instrucoes.md`: "Proposta pelo executor de T-127, confirmada por
agente-3"). Pergunta 10 (seleção de fontes exclui algo que mudaria a conclusão) também dispara:
excluir `RC-T-127` do bundle excluiu precisamente o documento que nomeava o comando de
recuperação.

**Menor conserto:** não é pequeno o suficiente para chamar de "menor" — decide o mérito. O
conserto é reabrir a derivação com os quatro artefatos na mão: `git show
329f324e^:legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md` para C-083
(deriva `modo_sustentacao` e possivelmente `rigor`, sujeito a auditoria — o "R3" ali é
autoavaliação do documento, não veredito automático) e os três `git show 329f324e^:<caminho>` de
C-044 contra a leitura já feita de P-015 (que cita linhas exatas desses arquivos). Registrado
como `OP-742` para que o trabalho não se perca na pasta desta tarefa.

## Explicação rival

**A explicação mais barata não é descuido do executor da etapa 1 — é um limite de ferramenta que
a montagem herdou e não checou contra o próprio motivo da tarefa.** T-160 nasceu como o conserto
nomeado por `RC-T-127`; a instrução de "buscar todo o repositório" foi escrita para resolver
literalmente este achado. Só que "buscar todo o repositório" foi implementado como `find` sobre
caminhos do disco + grep sobre conteúdo do disco — nenhuma das duas ferramentas do bundle
(`busca-literal.js`) toca objetos do git. A montagem (mesmo ator que executou, `agente-2`) leu
`RC-T-127`? Não há evidência de que leu: o bundle não inclui o arquivo, e `instrucoes.md` cita
"T-127" só pela tarefa/entrega/proposta, nunca pelo parecer que a bloqueou. Se a montagem tivesse
incluído `RC-T-127` como fonte, o comando de recuperação estaria a uma leitura de distância.

**Isto não salva a entrega.** Um erro com causa clara (ferramenta sem cobertura de git history)
continua sendo o erro que decide o mérito: a conclusão que chega ao dono ("os dois claims não têm
evidência localizável, decida você") é falsa nos quatro campos que a evidência recuperável
decidiria, e o custo de propagar essa falsa negativa cai sobre quem for usar esta classificação
depois.

**O que tentei e não consegui derrubar:** procurei se `329f324e^` poderia estar corrompido, órfão
de um rebase, ou fora do alcance normal do repositório (o que tornaria "recuperável" teórico e
não prático). Não é o caso — reproduzi os dois `git show`/`git ls-tree` nesta máquina, no
repositório de trabalho corrente, sem flags especiais nem `--all` incomum além do already-padrão
`git log --all`.

## O que não caiu

- **A execução dos dois comandos de busca reportados é fiel.** Reproduzi `find` (zero hits) e
  `busca-literal.js` (609 hits, todos citação) e bati os mesmos números. O defeito é de escopo da
  ferramenta, não de execução falsa;
- **A leitura de P-015 (seção 4, C-044) é fiel ao documento** — conferi a proposta arquivada
  linha a linha contra o que a entrega cita, e as três razões que a entrega dá para não fechar
  `tipo_enunciado`/`rigor`/`modo_sustentacao` de C-044 a partir só de P-015 (pacote de 4 leis sob
  1 ID, retratação mede correção de expoente e não grada o claim, leitura documental não é o
  artefato) são internamente consistentes — só ficam derrubadas porque os artefatos que P-015
  discute deixaram de ser "ausentes" com a medição desta seção;
- **O fechamento de `tipo_enunciado` para C-083** (via leitura da própria célula do REGISTRY,
  independente do artefato) está bem fundado: a definição de `conjectura_matematica` em
  `research/taxonomia/enunciados.md` ("afirmação matemática formal ainda não demonstrada") casa
  literalmente com a célula, e `T-127` já tinha registrado isso "para que o próximo não refizesse
  o trabalho" — não é invenção da etapa 1;
- **A tabela de rigor de F-08/F-09 foi conferida por mim contra o `REGISTRY` congelado** (linha
  35 sem grade nominal para C-083, linha ~70/71 gradando C-092/093/094 nominalmente) e bate
  exatamente com o que a entrega descreve;
- **A entrega não escondeu o próprio raciocínio nem inventou número.** Toda afirmação de estado
  do repositório veio com o comando que a produziu, e a lacuna que este parecer aponta é sobre o
  **escopo** do comando, não sobre honestidade na hora de reportar o resultado dele.

## Oportunidades

- **`OP-742`** (`papel_alvo: diretor`, classe `conclusao-alem-da-amostra`) — registrado nesta
  rodada: a busca de existência de T-160 nunca cobre git history, os quatro artefatos de C-083 e
  C-044 são recuperáveis em `329f324e^`, e isto é recorrência não consertada de `RC-T-127` achado
  1. Soma a `OP-576` (mesma causa, outros dois arquivos) em vez de duplicar.
