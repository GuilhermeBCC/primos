---
id: bundle:e3a8507e-2e65-49df-a47a-2acfc69ee4d9:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:e3a8507e-2e65-49df-a47a-2acfc69ee4d9
---

# Instrucoes

Proposta pelo executor de T-056, confirmada por agente-1. Motivo declarado: `T-056` §6.1 mediu que o bundle traz dois dos quatro arquivos que `resultados_m2_ec_2026-05-16.md:64-68` nomeia, e que um dos ausentes e JS; a identificacao do produtor do `10^8` ficou "alta, nao fechada" por causa disso, e essa e a unica lacuna que impede fechar `T-056` com certeza total em vez de alta. CRITERIO DE MORTE: congelar `hecke_ap.js` e `m2_ec_detrended.cpp` num bundle e ler o tipo da multiplicacao; morre se `hecke_ap.js` nao multiplicar dois residuos `< p` (a formula `4p = L^2 + 27M^2` pode ser resolvida so por soma, comparacao e raiz verificada por igualdade inteira), ou se ele so rodar abaixo de `9,49e7`, ou se nenhum numero da tabela de `C-012` depender dele; morre tambem se os dois arquivos nao existirem mais no repositorio. NAO promover claim e nao escrever em obsidian/.

### Montagem — o que foi congelado, e por que os quatro

Medido com `find . -name` e `sha256sum`: os QUATRO arquivos tecnicos que o documento base
nomeia nas linhas 64-68 estao neste bundle, sob
`arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/`:

- `hecke_ap.js` — 8.626 B — **ALVO 1** do criterio de morte;
- `codigo/m2_ec_detrended.cpp` — 12.713 B — **ALVO 2**;
- `codigo/m2_ec_fast.cpp` — 13.159 B — ja medido em T-056;
- `codigo/m2_ec_psiE.cpp` — 13.023 B — ja medido em T-056.

Os dois ultimos nao sao pedidos pelo criterio de morte. Entram porque, sem eles, comparar o
tipo aritmetico dos quatro produtores exigiria dois bundles, e foi essa fratura que OP-151
registrou. **Atencao ao caminho:** `hecke_ap.js` NAO esta em `codigo/`; esta um nivel acima,
ao lado de `codigo/`. Ler o diretorio errado e confundir ausencia com inexistencia.

Entram tambem `codigo/formula_4p.js` (3.814 B) e `codigo/gerador_ap.js` (3.346 B), como
contraste: o proprio parentese do criterio de morte diz que `4p = L^2 + 27M^2` pode ser
resolvida so por soma, comparacao e raiz verificada por igualdade inteira. Se e assim, a
pergunta "quem multiplica dois residuos < p" tem de ser respondida contra os vizinhos do
mesmo diretorio, e nao so contra o arquivo nomeado.

### Portao de precedencia — C-012 esta RETRATADO

Medido com `grep -nEi "C[^A-Za-z0-9]{0,3}0*12([^0-9]|$)"` (regex de distancia, e nao lista de
grafias — OP-074, OP-093 e OP-253 mediram que lista de grafias produz negativo falso) sobre as
duas fontes-nucleo deste bundle:

- `RETRACTIONS.md` linha 14 — R-09, 17/mai/2026, retrata a soma, alvos `C-012, m2_generic_run.cpp`;
- `REGISTRY.md` linha 22 — "Claims retratados: C-012, C-013 (R-09, R-10)";
- `REGISTRY.md` linha 100 — a linha de C-012 sai riscada, marcada `❌ R-09`.

O papel `montador-contexto` §2 manda nao montar tarefa que **afirme novidade** sobre tema que
toca claim retratado. **A montagem seguiu, e a razao esta aqui para ser contestada:** T-061 nao
afirma novidade nenhuma. Ela le o tipo aritmetico de dois arquivos-fonte para fechar uma
identificacao que T-056 deixou "alta, nao fechada". Nenhuma leitura de `hecke_ap.js` ou de
`m2_ec_detrended.cpp` promove, restaura ou enfraquece R-09.

O que isso obriga voce a fazer: **o `resultado.md` fala de arquivos, nunca do merito de C-012.**
Se a medicao sugerir qualquer coisa sobre R-09 estar certo ou errado, isso e achado para
`oportunidades.js` — nunca conclusao na entrega.

### Proveniencia — o limite conhecido deste congelamento

Medido com `git log --oneline --follow`: o historico de `hecke_ap.js` tem dois commits —
`9110195` ("Commit inicial: baseline versionado do projeto primos", 2026-07-14) e `425706c`
(o autocommit de 2026-08-18 que renomeou `obsidian/` para `legacy/`, rename puro). Medido com
`ls -la`: os `.cpp` e `.js` daquele diretorio tem mtime 2026-08-12; os binarios `.exe` do
mesmo diretorio tem mtime 2026-05-16 e 2026-05-17.

Logo: **os bytes congelados aqui sao os de hoje, e o repositorio nao prova que sao os bytes que
rodaram em 16/mai/2026**, data do documento base de C-012. O baseline versionado e dois meses
POSTERIOR as corridas. E o que OP-153 mede, e alcanca este bundle em cheio.

Consequencia direta sobre o criterio de morte: a clausula "ou se ele so rodar abaixo de
`9,49e7`" so pode ser lida sobre a versao congelada aqui. Escreva
"na versao congelada neste bundle, sha256 `6ece5c5f...`" — e nao "na versao que produziu a
tabela". As duas frases nao sao a mesma, e so a primeira tem lastro.

### Copias duplicadas no legado, e qual prevaleceu

`find` acha DUAS copias de cada alvo: uma em `legacy/brain/...` e outra em
`legacy/labs/curvas_elipticas_schoof/codigo/...`. `diff` das duas e vazio e o `sha256sum`
coincide, nos dois arquivos — nao ha divergencia de conteudo a arbitrar.

O documento base, porem, **diverge** entre as duas copias: a de `brain/` tem H1
"C-012: M2 para L(E,s)" e a linha "Documento base para o claim C-012", e nomeia os quatro
arquivos por wikilink; a de `labs/` perde o H1 e os nomeia por caminho relativo. Foi congelada
a de `brain/`, que e a registrada em `propriedade.md` como `PSQ-RESULTADOS-M2-EC-2026-05-16`,
fase `validada`, com `hash_legado` conferido contra o arquivo vivo. As de `labs/` estao na
tabela de Exclusoes, com motivo.

### O que ja mediu estas fontes — leia antes de medir

`research/tarefas/T-056/outbox/resultado.md` esta congelado em `arquivos/`: e a entrega que
mediu `m2_ec_fast.cpp`, `m2_ec_psiE.cpp` e `m2_generic_run.cpp` e declarou a lacuna que T-061
fecha. `.../propostas.md` tambem esta, e e a proposta confirmada que gerou esta tarefa.

Os dois entram DENTRO do bundle, e nao como referencia no manifesto, porque OP-196 mediu que a
tabela de cruzamento vive fora do bundle e so alcanca o montador — o executor de T-032 concluiu
que um artefato nao existia enquanto a entrega que o localizava estava no repositorio ha dois
dias (OP-027). Remedir o que T-056 ja mediu e exatamente esse defeito.

### Modelo nulo (papel `montador-contexto` §4)

Esta tarefa nao propoe estatistica candidata: ela le tipo aritmetico e constantes de escala em
codigo-fonte. Por isso o bundle nao exige modelo nulo. Se voce produzir qualquer numero novo —
uma contagem, uma razao, um ajuste —, a exigencia de §4 volta a valer, e a tarefa deve parar e
registrar oportunidade em vez de entregar o numero sem nulo.

### Saidas — a allowlist deste bundle e maior que o padrao

Obrigatoria: `resultado.md`. Opcionais, e **ja autorizadas**: `propostas.md`,
`codigo/medicao.js` e `tabelas/saida_medicao.txt`. A lista esta em
`bundle/outbox/MANIFESTO.md`, marcada com "(opcional)".

Isto e dito explicitamente porque OP-251 mediu o contrario acontecendo: o montador PODE ampliar
a allowlist pelo front matter do manifesto, e as instrucoes de T-076 disseram ao executor que
nao podia. Voce pode. Se a medicao pedir um script, escreva-o em `codigo/medicao.js` e a saida
em `tabelas/saida_medicao.txt` — e melhor que prosa afirmando o que um script teria dito.

**Escreva em `research/tarefas/T-061/outbox/`, e nao em `bundle/outbox/`.** A allowlist mora em
`bundle/outbox/MANIFESTO.md`, mas a entrega e resolvida em `outbox/`, irma de `bundle/`; OP-179
mediu que escrever no caminho errado e indistinguivel de outbox vazia.

### Regra geral

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
