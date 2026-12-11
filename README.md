# primos

Pesquisa em **teoria dos números com validação computacional e formal**, de **Guilherme Farias Lima** (autor intelectual de toda
ideia, hipótese, prova, experimento e código). O repositório guarda o que a pesquisa produz, a regra que decide o que conta como
resultado, e as ferramentas que fazem essa regra valer.

> Uma ideia só vira avanço quando sobrevive à validação. Antes de defender uma hipótese, tente refutá-la.

**Em uma frase:** nada entra como conhecimento sem um artefato regenerável, sem um parecer que tentou refutá-lo e falhou, e sem uma
terceira conferência de rito, feitos por atores distintos. `PASSOU` quer dizer *o teste rodou*, não *a hipótese está provada*.

---

## 1. O que há aqui

| você quer… | vá para |
|---|---|
| saber **o que a pesquisa quer e onde está** | [`research/objetivos/OBJETIVOS.md`](research/objetivos/OBJETIVOS.md) (13 objetivos, cada um com status e fonte) |
| a **regra do jogo** (barra de evidência, o que é só do dono) | [`AGENTS.md`](AGENTS.md) |
| como o trabalho **anda**: papéis, tarefas, oportunidades, legado | [`research/governanca/FLUXO.md`](research/governanca/FLUXO.md) |
| o mapa de leitura de cima para baixo | [`FUNCIONAMENTO.md`](FUNCIONAMENTO.md) |
| de onde cada regra veio (`DEC-001` a `DEC-015`) | [`research/governanca/DECISOES.md`](research/governanca/DECISOES.md) |
| os **claims** e sua evidência | [`research/evidencias/brain/`](research/evidencias/brain/) (`C-NNN/evidencia.md`) |
| as **frentes de pesquisa** (labs) | [`research/labs/`](research/labs/) |
| a **verificação formal em Lean** | [`lean/README.md`](lean/README.md) |
| os preprints e artigos | [`artigos/INDEX.md`](artigos/INDEX.md) |

### Números (cada um com o comando que o produziu, `AGENTS.md` §2.10)

| quantidade | valor em 2026-12-08 | comando |
|---|--:|---|
| tarefas | 324 | `ls -d research/tarefas/T-* \| wc -l` |
| oportunidades (OP) | 1070 | `ls research/oportunidades/OP-*.md \| grep -v '\.log\.md' \| wc -l` |
| labs | 20 | `ls -d research/labs/*/ \| wc -l` |
| dossiês de claim `C-NNN` | 78 | `ls -d research/evidencias/brain/C-* \| wc -l` |
| pareceres críticos (`RC-*`) | 405 | `ls research/revisoes/*.md \| grep -v '\.log\.md' \| wc -l` |
| artigos em `artigos/` | 10 | `ls -d artigos/[0-9]* \| wc -l` |
| arquivos rastreados pelo Git (antes da reorganização da raiz) | 30325 | `git ls-files \| wc -l` |

---

## 2. A pesquisa, em uma página

Os objetivos completos, com status e ressalvas, estão em [`research/objetivos/OBJETIVOS.md`](research/objetivos/OBJETIVOS.md). Resumo,
**sem promover nada além do que lá está**:

| # | frente | estado hoje |
|--:|---|---|
| 1 a 3 | crivos primoriais, primalidade O(1) por CRT, fatoração híbrida de semiprimos | motores de engenharia; números do README legado **não regenerados** e código citado **ausente** do repositório |
| 4 | topologia aplicada ao ECDLP (puzzles de Bitcoin) | as duas rotas estruturais (`caminho-b`, `ecdlp-orbit`) foram **medidas e fechadas**; ganho do motor é fator constante |
| 5 | termodinâmica e entropia dos primos | modelo empírico, não causal |
| 6 | Hipótese de Riemann, framework de dilatação primorial | rota de prova **reavaliada**: `C-109` (circular), `C-110` (refutada), `C-111` (condicional) |
| 7 | **clique máximo** (algoritmo polinomial, o objetivo do dono) | em pesquisa; `C-114` apoia ω(C1000.9) ≤ 114 (R3, condicional, originalidade não avaliada) |
| 8 | fórmulas fechadas das camadas de clique do grafo de Paley | `c₃` a `c₅` com fórmula; `c₆`, `c₇` abertas |
| 9 | ruído e carries de Kummer no binomial central | `C-091` (valor exato, k = 2), `C-113` (forma geral, condicional a Sander) |
| 10 | espectro de coprimalidade, oscilações de Mertens, informação do crivo | núcleo conhecido (Zagier 2017); nenhuma estatística separa primos de pseudo-primos |
| 11 | ressonância de curvas elípticas com fatores primoriais | instrumento até a precedência ser conferida |
| 12 | rota até o enunciado oficial de um problema do milênio | pergunta aberta, sem alvo escolhido (`DEC-011`) |
| 13 | **verificação formal em Lean** | infraestrutura pronta; 6 teoremas verificados; **1** claim `C-NNN` ligado (`C-109`, só a identidade de Parseval, resultado conhecido) |

**Como o progresso se mede** (`AGENTS.md` §2.13, `DEC-015`): só conta o que muda o **estado da arte publicado** (resolver ou refutar
enunciado que a literatura declara aberto, melhorar número publicado, prova nova ou contraexemplo). Reproduzir ou medir objeto que só
o lab define é **instrumento**. Linha nova escreve `fronteira.md` antes do primeiro experimento (hoje: clique e curvas elípticas).

**A publicação está retida** até um problema do milênio resolvido (`DEC-011`). Pesquisar, revisar e integrar não esperam por isso.

---

## 3. A regra: três diretrizes e uma barra

**Diretrizes** (`AGENTS.md` §2.0): (1) o fim é pesquisa científica de ponta, e toda a plataforma é meio; (2) toda decisão registrável
declara como serve à diretriz 1; (3) nada se cumpre por meio que dependa de decisão humana.

**A barra de evidência** (`AGENTS.md` §2.5) é o gate. Nada entra na superfície canônica sem as quatro condições **ao mesmo tempo**:

1. **artefato regenerável**: script, comando e saída; ou prova formal completa; ou fonte publicada;
2. **nenhum parecer crítico bloqueante aberto** contra a entidade;
3. **parecer de mérito** do `revisor-critico`, ator distinto do executor, instruído a refutar e tendo falhado;
4. **conformidade** verificada pelo `revisor-integrador`, ator distinto do crítico e do executor.

Nenhum ator dispensa uma delas, **inclusive o dono**: ele veta e não promove por assinatura. A condição 1 admite *prova formal
completa*, e é nela que o Lean entra (seção 6).

**Vocabulário que a regra proíbe** (§2.1 a §2.3): "descobri", "nossa teoria"; "trivial", "óbvio", "claramente". Hipótese, evidência,
proposição, teorema, conjectura e resultado experimental **não trocam de nome**. Todo número cita o script e a quantidade exata que
representa (§2.4); afirmação sobre o repositório cita o comando (§2.10); afirmação sobre fonte externa cita a profundidade da leitura,
como `[LIDO — §3, Teorema 4.1]` (§2.11).

---

## 4. Como o trabalho anda

Um **agente orquestra** o fluxo e entrega cada etapa a um **subagente** com o arquivo do papel dele (`DEC-013`). O código cobra a
separação de atores: o orquestrador não dá veredito por ninguém.

```text
oportunidade ──planejador──▶ tarefa ──agente-cientifico──▶ entrega ──revisor-critico──▶ parecer
                                                                                    │
                           claim / registro canônico ◀──revisor-integrador◀─────────┘
```

| papel | o que faz |
|---|---|
| `planejador` | transforma oportunidade em tarefa (critério de morte, artefato, duplicata); recusa por padrão |
| `curador` | abre **lab** quando a oportunidade é grande demais para uma tarefa |
| `diretor` | por lab: objeto, critério de encerramento, plano |
| `agente-cientifico` | monta e congela o bundle (etapa 0) e executa (etapa 1) |
| `revisor-critico` | julga **mérito**, constrói a explicação rival mais barata |
| `revisor-integrador` | julga **conformidade** e integra a transição canônica |
| `zelador` | drena a fila de `research/zeladoria/` |

Arquivos dos papéis em [`research/governanca/papeis/`](research/governanca/papeis/). **Oportunidade** é o que vale fazer e ninguém
pediu: registra-se (`npm run research:oportunidade`), e quem detecta não decide se vale (`AGENTS.md` §2.9).

**O que é só do dono** (lista fechada, `AGENTS.md` §2.12): originalidade final e publicação; intenção irreconstruível; veto e
reversão; o texto dos objetivos. Fora disso decide o papel competente, com o critério escrito no histórico. *"Aguardando o dono" não é estado.*

---

## 5. Mapa do repositório

```text
primos/
├── AGENTS.md              a norma (nível 3: protegida por catraca)
├── README.md              este arquivo
├── FUNCIONAMENTO.md       mapa de leitura de cima para baixo
├── package.json           todos os comandos (npm run ...)
│
├── research/              a camada de pesquisa (persistência canônica: Markdown + YAML + wikilinks)
│   ├── objetivos/         OBJETIVOS.md: o que a pesquisa quer
│   ├── governanca/        FLUXO.md, DECISOES.md, papeis/
│   ├── labs/              20 frentes de pesquisa (lab.md, fronteira.md, estados, dados)
│   ├── evidencias/        brain/C-NNN (claims), externas/, dados, código de medição
│   ├── tarefas/           T-NNN: bundle congelado, outbox, eventos
│   ├── oportunidades/     OP-NNN
│   ├── revisoes/          pareceres críticos RC-*
│   ├── linhagens/         entidades migradas do legado, com classificação
│   ├── migracao/          propriedade.md: o ledger do legado
│   ├── schemas/ taxonomia/ contratos e vocabulários
│   ├── ferramentas/       o fluxo em código (validar, tarefas, despertar, ...)
│   ├── testes/            testes do fluxo
│   └── projecoes/         saída GERADA (pode ser apagada e reconstruída)
│
├── lean/                  projeto Lean 4 + Mathlib: provas verificadas por máquina (ver lean/README.md)
├── artigos/               preprints e textos autorais nascidos aqui (INDEX.md)
├── docs/historico/        documentos datados que saíram da raiz (README.md traduz os caminhos antigos)
│
├── fontes/                (movidas da raiz por T-328, 2026-12-10; nomes internos preservados)
│   ├── fontes-legadas/    547 origens do legado, cópia byte a byte; ninguém escreve aqui
│   └── fontes-tNNN/       cópias verbatim de fonte externa, uma raiz por tarefa; depois, imutáveis
│
├── brain.js server.js lib/ public/ test/    o app "Segundo Cérebro" e a tabela de primos (npm start, npm test)
├── vendor/primesieve/     clone do primesieve (repositório Git próprio, gitlink) usado como referência de desempenho
└── bin/                   executáveis compilados (ignorados pelo Git)
```

**`fontes/` e por que `lib/`, `brain.js`, `server.js` e `test/` ficam na raiz.** As sete raízes `fontes-tNNN/` e a `fontes-legadas/` saíram da raiz
para `fontes/` em 2026-12-10, por pedido do dono (`T-328`, que reverte a decisão de 2026-12-08), com renome puro e nome interno preservado (991 arquivos, mesmo sha256). O único
padrão que `montar-contexto.js` e `guardas-superficie.js` reconhecem agora é `fontes/fontes-tNNN/` (`FLUXO.md` §10; `fontes/<outra-coisa>/` é recusado, e a exceção histórica
`fontes-t225` segue nomeada), e `AGENTS.md` §4 e o ledger declaram `fontes/fontes-legadas/`. Citação antiga (`fontes-legadas/...`, `fontes-tNNN/...`) em registro datado não se reescreve e
resolve por `lib/legado.js`. Já `lib/`, `brain.js` e `test/` são requeridos por caminho relativo por
`research/ferramentas/{projetar,migrar,auditar-escala,montar-contexto,comparar-ledger-retracoes}.js` e por testes. Mexer nisso é mudar
ferramenta do fluxo, e ferramenta passa por tarefa e parecer (registrado como oportunidade; ver seção 8).

---

## 6. Verificação formal em Lean

[`lean/`](lean/README.md) é um projeto Lake (Lean 4 `v4.34.0-rc2`, Mathlib de mesma versão) que torna **regenerável** a modalidade
*prova formal completa* da condição 1. Estado: 6 teoremas verificados (`piloto`, `c₃` do grafo de Paley em duas formas, e três de `C-109`), zero `sorry`,
axiomas só os padrão, e **um dossiê `C-NNN` ligado**: `C-109`, cujo campo `verificacao_formal` cobre **só a identidade exata de Parseval** (a primeira frase da afirmação),
não a equivalência com RH/GRH, nem a unitariedade primorial, nem a originalidade (resultado conhecido; `T-330`).

```powershell
$env:PRIMOS_LEAN_PACKAGES = "<.../.lake/packages de um Mathlib já compilado>"   # ou: npm run lean:preparar -- --baixar
npm run lean:preparar     # liga o Mathlib e confere as 9 revisões contra lake-manifest.json
npm run lean:verificar    # build + varredura de fonte + #print axioms; grava lean/verificacao.json
npm run lean:controle     # controle negativo: um teorema com sorry TEM de reprovar
npm run lean:inventario   # regenera lean/INVENTARIO.md (78 claims, triagem por classe)
```

O Lean prova que **o enunciado Lean** vale; que o enunciado seja **o claim** é conferência do `revisor-critico` (o que `verificacao.json`
guarda para isso é a saída de `#check @teorema`). O contrato completo e o passo a passo estão em [`lean/README.md`](lean/README.md).

---

## 7. Como começar

Requisitos: **Node.js** (sem dependências npm: `package.json` não declara nenhuma) e **Git**. Lean é opcional e só para `lean/`.
No Windows, as ferramentas foram exercitadas em Git Bash e PowerShell.

```powershell
npm run research:preflight   # o portão da camada: valida cabeçalhos, schemas, históricos, links, propriedade, catraca, testes de quórum
npm run research:despertar   # pega a próxima ordem do fluxo
npm test                     # testes do app e do parser do REGISTRY
npm start                    # tabela e gráfico da acumulação de total_inf para primos, na porta 3000 (PORT=...)
npm run research:painel      # painel local de atividade do fluxo
```

Se o preflight falhar, **não integre nada**: corrija ou registre o impedimento.

| comando | para quê |
|---|---|
| `npm run research:task` | ciclo de vida de tarefa |
| `npm run research:oportunidade` | registra oportunidade e regenera a fila |
| `npm run research:historico` | cria e acrescenta entrada de histórico (`X.md` ⇒ `X.log.md`, com o **porquê**) |
| `npm run research:context` | monta e congela bundle |
| `npm run research:buscar` | busca literal que recusa `-i` com `-F` e não devolve zero sem controle positivo |
| `npm run research:project` | regenera as projeções |
| `npm run lean:*` | seção 6 |

**Armadilhas deste ambiente** (medidas, `OP-598`, `OP-599`): `grep` com `-i` e `-F` juntos aborta calado, às vezes com status `0` e zero
linhas. Use `grep -i -E` com o padrão escapado, ou `npm run research:buscar`. Afirmar **ausência** exige o motor, o denominador e um
controle positivo (`AGENTS.md` §2.10). Em `node -e` pelo Bash, barras invertidas se colapsam: scripts com escape vão para arquivo `.js`.

**Todo `X.md` sob `research/` tem um `X.log.md` append-only** com o motivo de cada mudança. Mudança sem entrada é defeito.

---

## 8. Pendências conhecidas da organização

- ~~**Integrar o Lean ao rito**~~ **feito em `T-326`** (`OP-1074`): o dossiê declara `verificacao_formal` e `validar.js` o confere contra `lean/verificacao.json` e o digesto do `.lean`, sem rodar o Lean (limite em [`lean/README.md`](lean/README.md) §6). O primeiro claim `C-NNN` formalizado é `C-109` (`T-330`, só a identidade de Parseval); o digesto não cobre módulos `Primos.*` importados (`OP-1081`).
- **Mover o app da raiz** (`brain.js`, `server.js`, `lib/`, `test/`, `public/`) para uma pasta própria: exige editar ferramentas do fluxo e
  testes; registrado como [`Z-115`](research/zeladoria/Z-115-o-app-da-raiz-brain-js-server-js-lib-public-test-fica-na-rai.md) (fila de zeladoria, porque é ferramenta do fluxo). (A parte de `Z-115` sobre as raízes `fontes-tNNN/` foi superada por `T-328`: elas já estão em `fontes/`.)
- **Proteção fora da máquina**: Git local é o mecanismo de recuperação; o repositório está em `github.com/GuilhermeBCC/primos` (público,
  por decisão do dono), e o autocommit **não** dá push.

## 9. Autoria

Toda ideia, hipótese, prova, experimento, código e derivação é de **Guilherme Farias Lima**. Agentes organizam, testam, implementam,
criticam e documentam; não assumem autoria. Escreve-se *"a hipótese do Guilherme sugere"* e *"o teste computacional indica"*, nunca
*"eu descobri"*.
