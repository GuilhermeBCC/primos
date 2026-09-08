---
id: T-173-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-173
ator: agente-2
papel: agente-cientifico
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# T-173 — resultado

**Estado de execução: `passou`. Rigor alcançado: R2.**

`passou` significa aqui, e só aqui, que a execução satisfez o critério pré-registrado — os
cinco gatilhos do `criterio_de_morte` de `tarefa.md`, congelado em `2026-09-08T00:34:03Z`,
antes do meu primeiro comando. Não promove claim, não fecha parecer, não move status.

As duas entregas ficam em `outbox/`:

- `outbox/restauracao-auditoria-r-crivo/` — `auditoria_r_crivo.cpp` (byte a byte) e
  `pedido.md` (destino proposto, linha de manifesto pronta para colar, saída literal do
  portão, quem aplica);
- `outbox/censo-citacoes-registry/` — `censo.md` e `censo.csv`;
- `outbox/gerador/` — **o instrumento**: os seis scripts que produziram todo número acima,
  byte a byte como rodaram, mais `dumps.sh`, `censo.json` e `COMO-RODAR.md`. Ver §0.

O pré-registro está em `outbox/pre-registro.md`, e declara na primeira seção a única
irregularidade de rito desta execução (ver §5 abaixo).

## 0. Rodada 2 — o que a devolução consertou

A rodada 1 foi **devolvida por defeito formal**: `AGENTS.md` §2.5 condição 1 (artefato
regenerável) não estava satisfeita — a entrega publicava as saídas e não os programas. Os
quatro consertos, e o que cada um custou:

| # | defeito | conserto | onde |
|---|---|---|---|
| 1 | **o instrumento não estava publicado** | publiquei os seis scripts, os dumps de entrada e o runbook; **reexecutei** e comparei | `outbox/gerador/` |
| 2 | o mecanismo do furo dito como **fato**, sendo inferência | virou hipótese, com a rival nomeada e o conserto que cada uma implica | `censo.md` §4 e §2 aqui |
| 3 | `Predição` e `Critério de sucesso` escritos depois da medição | marcados `escrito post-hoc — não pré-registrado`; `Critério de morte` marcado como congelado | `pre-registro.md` |
| 4 | `~9 h` comparava UTC com BRT | intervalo real **12 h 02 min**, com os dois carimbos em UTC | `pre-registro.md` |

**As três medições que derrubaram a rodada 1, refeitas em `2026-09-08T13:34:38Z`:**

```
$ find . \( -name "censo.js" -o -name "derivados.js" -o -name "derivados2.js" -o -name "atrib.js" \) \
       -not -path "./.git/*" -not -path "./.claude/*"
./research/tarefas/T-173/outbox/gerador/atrib.js
./research/tarefas/T-173/outbox/gerador/censo.js
./research/tarefas/T-173/outbox/gerador/derivados.js
./research/tarefas/T-173/outbox/gerador/derivados2.js
EXIT=0

$ node research/ferramentas/busca-literal.js buscar --termo "gerador" --em research/tarefas/T-173/outbox
"conclusao": "17 ocorrencia(s) para as consultas declaradas em 16 arquivo(s)"
```

O `find` do integrador dava vazio e a palavra `gerador` não aparecia na `outbox`. Agora os
quatro nomes resolvem para arquivo, e o gerador está nomeado. A `outbox` deixou de ter só
arquivos de saída.

**Defeito 1 — por que publiquei em vez de declarar `gerador_original: ausente`.** Os dois
ramos eram legítimos. Escolhi publicar por uma razão medida: o número que nenhum caminho
independente re-derivou é o **denominador** (`citacoes_ocorrencias 69` / `citacoes_distintas
61`). `RC-T-173` refez `80`/`72` com parser próprio e conferiu as 69 linhas já publicadas do
CSV, mas **não** refez a extração das citações a partir do `REGISTRY` — e o parecer declara
isso: *"não rodei o instrumento do executor"*. Falso negativo de extração é exatamente a
doença que esta entrega acusa em `329f324e`. Declarar o limite deixaria o denominador sem
programa; publicar o extrator é o que fecha a cadeia.

**Reexecutei, e um número mudou — e a mudança é achado.** Detalhe e saída literal em
`gerador/COMO-RODAR.md` §3. Em resumo: numa reexecução crua de hoje, **1 das 69** linhas muda
— `C-043 / auditoria_r_crivo.cpp` vira `presente`, porque a **própria entrega** gravou uma
cópia do arquivo na `outbox` e o hook de autocommit a commitou (`ca46a419`, `09:51:37` BRT).
O censo mede uma população que passou a incluir a sua própria saída, e o caso afetado é
justamente o **controle positivo** do gatilho 4.

Filtrando os caminhos sob `research/tarefas/T-173/outbox/` da árvore e do histórico, a
reexecução de hoje reproduz a entrega **exatamente**: `2026-09-08T13:28:09Z`,
`divergencias campo a campo (69 linhas x 6 campos): 0` e `resumo identico? true`; `atrib.js`
volta a dar `commits distintos de recuperacao: 1` e `distintas: 41`. **Não reescrevi número
nenhum**: os números publicados valem para a árvore e o histórico de `2026-09-08T12:40Z`,
antes de a `outbox` existir, e essa população agora está nomeada. A contaminação é do
instrumento, está nomeada em `COMO-RODAR.md` §3.1, e **não** a consertei no script — consertar
mudaria o programa que produziu os números publicados.

## 1. Os cinco gatilhos, um a um

| gatilho | resultado | onde está a prova |
|---|---|---|
| 1 — sha256 do `.cpp` recuperado | **não disparou** | `pedido.md` §2 |
| 2 — portão com zero erro e zero aviso | **não disparou** | `pedido.md` §5 |
| 3 — três campos por citação, vocabulário fechado, commit+caminho nos recuperáveis | **não disparou** | `censo.csv` e `censo.md` §8 |
| 4 — controle positivo reencontrado | **não disparou** | `censo.md` §3.1 |
| 5 — erro ou aviso novo em `validar.js` | **não disparou** | §4 abaixo |

### Gatilho 1 — sha256

Saída literal, `2026-09-08 09:37:08`:

```
$ git show 329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp | sha256sum
62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 *-
$ git cat-file blob 329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp | sha256sum
62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 *-
```

Bate com o valor exigido. Duas rotas de leitura, o mesmo digest.

### Gatilho 2 — portão

Linha proposta:

```
| PSQ-PONTE-MAT-CS-AUDITORIA-R-CRIVO-CPP | obsidian |  | legado | fontes-legadas/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp | 62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 | 2026-09-08T00:00:00-03:00 |
```

Saída literal contra raiz de teste no scratchpad, `2026-09-08 09:43:23`:

```
=== SAIDA LITERAL DO PORTAO ===
validateOwnership: RETORNOU SEM LANCAR
erros: 0
avisos: 0 -> []
registros validados: 1
```

E a contraprova que mostra por que zero aviso era a exigência certa:

```
=== CONTRAPROVA: mesma linha com hash zerado ===
erros: 0 (fase legado rebaixa divergencia de hash a aviso)
avisos: 1 -> ["manifesto-teste-hash-errado.md:3: origem legada mudou depois do hash registrado (fase legado: esperado, snapshot desatualizado)"]
```

### Gatilhos 3 e 4 — censo

Saída literal, `2026-09-08 09:41:52`:

```
sustentadas: 72
citacoes_ocorrencias: 69
citacoes_distintas: 61
tally_ocorrencias: presente 12 | ausente_recuperavel_do_git 48 | ausente_irrecuperavel 9
tally_distintas:   presente 12 | ausente_recuperavel_do_git 41 | ausente_irrecuperavel 8
```

Controle positivo (`C-043` / `auditoria_r_crivo.cpp`) reaparece como
`ausente_recuperavel_do_git`, com commit `329f324e` e caminho
`legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp` nomeados.

## 2. O achado, em uma frase

**Todas** as ocorrências recuperáveis do censo foram apagadas pelo **mesmo** commit
`329f324e`, cuja mensagem publica *"citacoes que viram ponteiro vazio: 1 (um .exe)"*. Saída
literal, `2026-09-08 09:43:54`:

```
ocorrencias recuperaveis: 48
commits distintos de recuperacao: 1
   48 329f324e
ocorrencias cujo caminho foi APAGADO por 329f324e: 48
distintas: 41
```

O defeito não é um arquivo azarado. É **furo de alcance no método de checagem daquele
commit** — e essa parte está medida.

**Qual é o furo, especificamente, é hipótese, não medição** (achado 1 de `RC-T-173`, aceito).
A mensagem de `329f324e` nomeia corpus para as outras cinco linhas do placar e **não nomeia
corpus** para a linha `citacoes que viram ponteiro vazio 1`; nenhum artefato desta entrega
mostra o método daquela checagem. Duas leituras ficam abertas, com consertos diferentes: **(A)**
a checagem conferiu as origens declaradas no manifesto de propriedade e o `REGISTRY` cita por
basename, fora dele — apoiada por nenhum dos 41 caminhos estar no manifesto; **(B)** a checagem
nunca leu `fontes-legadas/brain/REGISTRY.md`. Não distingo A de B e não escolho; o
desdobramento está em `censo.md` §4. O que sobrevive às duas é o diagnóstico abstrato da §7
abaixo.

## 3. Anomalia reportada antes de interpretada (§7 do papel)

Duas, as duas registradas em `censo.md`:

1. **Três linhas de claim do `REGISTRY` desalinham o parser de tabela** porque trazem `|` de
   notação matemática sem escapar (`C-020` L116, `C-082` L131, `C-046` L169). Lidas pelo
   índice fixo da coluna Status, devolvem lixo. O efeito medido: sem o conserto, `C-082` cai
   fora do universo e a contagem de sustentados vira 71 em vez de 72. Isto é defeito de dado,
   não da minha leitura — qualquer varredura futura do `REGISTRY` por coluna fixa erra nessas
   três linhas. **Não consertei o `REGISTRY`**: é `fontes-legadas/`, e ninguém escreve lá.

2. **Dois `presente` do censo só existem como cópia congelada de bundle**
   (`c5_frobenius_verify.js` em `C-074`, `c5_final_verify.js` em `C-075`): estão na árvore,
   mas só sob `research/tarefas/T-0xx/bundle/arquivos/legacy/…`. Pela regra declarada são
   `presente`; como artefato vivo, não são. Marcado no CSV.

## 4. Portão `validar.js` — base medida por mim, início e fim

Início, `2026-09-08 09:36:35`:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/revisoes/RC-T-159-r3-...md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Bate exatamente com a base declarada no `criterio_de_morte`: 1 erro
(`research/evidencias/brain/C-020/evidencia.md`, `OP-636`, outro ator) e 2 avisos.

Fecho, com as entregas todas gravadas, `2026-09-08 09:54:38`:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

**Idêntico à base**: mesmo erro único, mesmos dois avisos, mesmos caminhos. Nenhum erro e
nenhum aviso novo atribuível a esta entrega. Gatilho 5 não disparou.

### 4.1 Rodada 2 — a base remedida nas duas pontas

Antes de escrever qualquer conserto, `2026-09-08T13:27:21Z`:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Com os quatro consertos gravados e `gerador/` publicado, `2026-09-08T13:34:07Z`:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Idêntico à base nas duas pontas da rodada 2. Publicar oito arquivos novos em `outbox/gerador/`
não introduziu erro nem aviso. Gatilho 5 continua sem disparar.

## 5. O que eu NÃO fiz, e o que fiz fora do rito

**Não fiz:**

- não escrevi em `fontes-legadas/`, `research/migracao/`, `research/linhagens/` nem
  `obsidian/`. Tudo que gravei está sob `research/tarefas/T-173/`;
- não movi status de claim nenhum. `C-043` segue `✅` e `RC-C-043` achado 3 (`maior`) segue
  aberto;
- não reverti nem contestei o encerramento de `OP-018`;
- não toquei em `OP-545`, `OP-576`, `OP-632`, `RC-T-159-r2` nem `T-161`;
- não rodei `git commit`, `git add`, `git stash` nem `git checkout`. Só `git show`,
  `git cat-file`, `git log` e `git rev-list`, todos leitura;
- não apliquei a restauração. A tarefa entrega o pedido e para.

**Fora do rito, declarado em vez de escondido:** escrevi `pre-registro.md` **depois** de já
ter rodado as três medições, ainda dentro de `montando_contexto`. O critério que a etapa
protege não foi escolhido por mim nem depois do resultado — ele é o `criterio_de_morte` do
frontmatter, congelado às `2026-09-08T00:34:03Z`, e meu primeiro comando foi às
`2026-09-08 09:36:32`. A ordem de redação do arquivo, porém, não seguiu o rito, e está
declarada na primeira seção dele.

## 6. Limite do que afirmo

- o censo mede **citações de arquivo**, não "claims com evidência regenerável". Evidência
  descrita em prosa sem nome de arquivo não entra;
- `47` das `61` citações distintas são basename nu; nesses casos o casamento é por igualdade
  de basename e admite colisão em princípio. O CSV publica o caminho encontrado e uma coluna
  `match_por_basename_apenas` para cada linha que depende disso;
- **não conferi** se os arquivos recuperáveis, uma vez restaurados, **reproduzem** os números
  dos claims que os citam. Isso é medição nova, de outra tarefa;
- **não conferi** `OP-545` (não a abri): não posso afirmar nem negar que ela e `OP-669` medem
  o mesmo conjunto;
- **não conferi** se as citações de linhas de claim **não** sustentadas (`❌`, `⚠️`, `🟡`) e
  da tabela de retratações têm o mesmo problema — ficaram fora do universo por contrato;
- **não conferi** o `REGISTRY` de outras raízes que não `fontes-legadas/brain/REGISTRY.md`.

Acrescentado na rodada 2:

- **`derivados.js` imprime um número que é constante literal no fonte**, não contagem:
  `distintas apagadas por 329f324e (medido) = 41`, e a linha `razao medido/placar` é
  aritmética sobre ela. O `41` é legítimo — quem o computa é `atrib.js`, e a reexecução limpa
  de `13:28:09Z` o reconfirmou — mas quem auditar deve auditar `atrib.js`, não `derivados.js`.
  Declaro em vez de consertar: consertar mudaria o programa que produziu o número publicado;
- **o instrumento não exclui a própria saída da população que mede.** Está nomeado em
  `gerador/COMO-RODAR.md` §3.1, está marcado no dado (`so_copia_congelada` cobre `bundle/` e
  `outbox/`), e **não** está consertado no script, pela mesma razão;
- **não reexecutei `portao.js` nem `gerar.js`** nesta rodada. Reexecutei `censo.js`,
  `atrib.js`, `derivados.js` e `derivados2.js`. `gerar.js` escreve dentro da própria `outbox`
  e rodá-lo sobrescreveria `censo.csv`; `portao.js` depende de uma raiz de teste montada à
  mão, e `RC-T-173` já refez essa contraprova do zero, com raiz própria, e ela bateu;
- **não conferi** se as hipóteses A e B do §2 se distinguem por algum artefato que eu não
  tenha lido — li a mensagem de `329f324e` e não achei corpus declarado para a linha do
  placar, e parei aí. Distinguir A de B é medição nova.

## 7. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** A estrutura é: *um portão automatizado conferiu a população que ele conhece (as
origens declaradas no manifesto) e publicou o placar como se fosse a população inteira (todas
as citações do repositório)*. O nome do erro é **denominador do instrumento tomado como
denominador do mundo** — a mesma doença que `AGENTS.md` §2.10 documenta em outra forma.

Frentes candidatas, com o custo real de testar:

- **`validar.js` e o preflight**: eles varrem `research/`. Qualquer citação de arquivo em
  documento de `research/` que aponte para fora dessa raiz está no mesmo ponto cego. Custo:
  baixo — o instrumento desta tarefa (`censo.js`) roda sobre outra raiz trocando um caminho;
- **os bundles congelados**: `prova-contexto.md` afirma exclusões sobre o que a montagem viu;
  o mesmo padrão pode estar publicando "nada mais existe" quando o correto é "nada mais entrou
  na minha varredura". Custo: médio;
- **`portao-precedencia.js`**: já declara esse limite explicitamente ("zero hits para estas
  consultas", nunca "zero precedentes"). É o **controle positivo** de que a doença tem cura
  conhecida neste repositório — o conserto é textual, e é dizer o denominador em voz alta.

Risco de falsa analogia: nem todo portão que varre uma raiz **afirma** algo sobre outra. O
sintoma que distingue é o placar publicado em prosa com um número absoluto e sem denominador,
como o `1` de `329f324e`. Onde o número vem com denominador, a estrutura não se aplica.
