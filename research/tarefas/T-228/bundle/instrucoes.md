---
id: bundle:73b58266-1a7e-4cb2-91fc-aa272a50285e:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:73b58266-1a7e-4cb2-91fc-aa272a50285e
---

# Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-09 ('pode seguir' sobre a lista de pendencias da T-225); urgente. Origem: OP-878 (ler inteira). Entradas: research/tarefas/T-225/outbox/resultado.md (celulas O6-*), RC-T-225, fontes-t225/openai-math (003). Antes de anotar, conferir no repositorio openai/math (rede so na etapa 0) se 003 continua publicado e se o Lean de QuasiRiemannHypothesis/DirichletSevenEighths segue completo. Registro historico nao se reescreve: nota datada. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T228-s1`, 2026-10-09, etapa 0)

Tarefa de registro, nao experimento: redigir, prontas para aplicar, as notas datadas pedidas por
`OP-878` sobre cinco textos do Objetivo 6, e dizer para cada uma o LUGAR EXATO de aplicacao segundo
`FONTES-E-ESCRITA.md` e `propriedade.md`. O executor NAO aplica nada: escreve so na outbox; quem
aplica e o `revisor-integrador`, depois da barra de `AGENTS.md` §2.5. O mesmo ator monta e executa;
nao julga a entrega.

Edicao autorizada: somente `research/tarefas/T-228/outbox/`. Obrigatoria: `resultado.md` (as cinco
notas, o lugar de cada uma, o estado de 003 e do Lean na data, o criterio de morte aplicado e o
comando de regeneracao). Opcionais: `propostas.md` (via `node research/ferramentas/propor.js`),
`codigo/*.js`, `tabelas/*.txt|json`. Os arquivos `outbox/codigo/conferir-oam.js` e
`outbox/tabelas/oam-*.txt`, `busca-*.json` foram escritos NA ETAPA 0 (estado `montando_contexto`) e
entram no bundle como fonte congelada; o executor nao os reescreve.

### 2. ESTADO DE openai/math NA DATA (medido na etapa 0, unica fase com rede)

Comandos (2026-10-09T22:53Z, diretorio vazio do scratchpad, nada baixado foi executado):
`curl https://api.github.com/repos/openai/math/commits/main` e `curl` de
`raw.githubusercontent.com/openai/math/main/<caminho>` para `CONTENTS.md`, `README.md`,
`lean/formalization.yaml`, `lean/docs/003.md`, `lean/ComparatorChallenges/{QuasiRiemannHypothesis,DirichletSevenEighths}.lean`,
`lean/ComparatorChallenges/README.md`, `lean/README.md` e os tres PDFs da familia 003 (todos HTTP 200);
schema `mathlib-initiative/formalization.yaml@main schema/v0.4.schema.json` (HTTP 200).
Depois: `node research/tarefas/T-228/outbox/codigo/conferir-oam.js <dir>`. Saidas congeladas:
`tabelas/oam-conferencia-2026-10-09.txt` (main = `fd4aeeb2...`, o mesmo commit de T-225; 9 de 9
downloads com `sha256` igual ao congelado por T-225, inclusive os tres PDFs de 003),
`tabelas/oam-formalization-status-2026-10-09.txt` (bloco `status` do catalogo, entradas
`main_results` das duas declaracoes, `review`, contagens com controle positivo),
`tabelas/oam-comparator-readme-2026-10-09.txt` (integral) e `tabelas/oam-schema-v04-status-review.txt`
(semantica dos campos `status.scope`, `sorry_count` e `review.status`). Como o `sha256` de hoje
iguala o de T-225, as copias de `fontes-t225/openai-math/` (CONTENTS-familias, lean-docs/003.md,
comparator/*.lean, formalization-extrato.yaml, README-openai-math.md, excerto de 003a) valem como
estado de 2026-10-09 e entram no bundle por esse caminho. O `CONTENTS.md` integral (638727 bytes, `wc -c` no download) e o
`formalization.yaml` integral (79482 bytes, `wc -c` no download) nao entram: o primeiro esta representado pelo extrato
de T-225 (mesmo `sha256` de origem), o segundo pelo extrato de status de hoje.

### 3. OS CINCO TEXTOS E A SUPERFICIE DE ESCRITA DE CADA UM (resolvido na etapa 0)

Norma: `FONTES-E-ESCRITA.md` §2 — legado: "sem reescrita; apenas overlay/relacao"; registro
canonico: escrito pelo `revisor-integrador`. Propriedade: `propriedade.md` (lido na montagem;
linhas citadas abaixo). Linha do texto-alvo = linha no arquivo congelado do bundle.

- **A1 — Objetivo 6 do README do brain** (`OP-878`: "brain README l.83"). Texto congelado:
  `fontes-t225/git/brain-README.md:83` (= `git show 329f324e^:legacy/brain/README.md`). Superficie
  viva: NENHUMA medida. `legacy/brain/README.md` saiu com `legacy/` em 2026-08-26; nao e origem
  declarada em `propriedade.md` (`busca-literal.js`, termo `brain/README.md`, sobre
  `propriedade.md` + `fontes-legadas/`: 8 hits, todos citacoes em prosa em `fontes-legadas/README.md`
  e em duas PROPOSTA.md, nenhum em `propriedade.md`; saida integral em
  `tabelas/busca-propriedade-brain-readme.json`); `ls fontes-legadas/brain/README.md` falha. As
  unicas copias no disco sao `fontes-t225/git/brain-README.md` (so leitura nesta ordem; diretorio
  com defeito aberto `OP-881`) e `research/tarefas/T-044/bundle/arquivos/obsidian/brain/README.md`
  (bundle congelado, imutavel) — `fontes-legadas/README.md` §4.1 declara esta ultima como a copia
  byte a byte que sobrevive. Varredura `busca-literal.js` do termo `Falso Zero` em `fontes-legadas`,
  `artigos`, `research/linhagens`, `fontes-t225/git` (`arquivos_varridos` 1875, `arquivos_ilegiveis` 82, campos do proprio json): 2 hits,
  `fontes-t225/git/brain-README.md:83` e `artigos/05_riemann_geometric_constraint/pt/main.tex:77`
  (`tabelas/busca-falso-zero.json`). O executor decide e justifica o lugar desta nota sabendo disso.
- **A2 — `paper_primorial_dilation.md:14`** (`artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/`).
  `artigos/` e "nascido neste repositorio" (porta de `montar-contexto.js`, comentario `OP-609/OP-771`):
  fora do ledger de migracao, logo a superficie e o proprio arquivo. `artigos/` nao aparece na
  tabela de `FONTES-E-ESCRITA.md` §2. O arquivo nao tem cabecalho de `research/` nem `.log.md`.
- **A3 — `artigo_final_primorial_dilation.md:230`** (`fontes-legadas/brain/pesquisas/teoria_rh/`).
  Entidade `PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION`, fase `validada` (`propriedade.md`, linha 253):
  legado autoritativo, `fontes-legadas/` e copia byte a byte e nao se edita. Copia preparada em
  `research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md` (NAO entra no bundle: incluir a
  mesma entidade pelos dois lados e dual-write, papel §0.1). Estrutura medida na montagem
  (`node` lendo o arquivo): front matter l.1-8; bloco de citacao de cabecalho l.10-29 (aviso de
  fase `preparada` e "Classificacao proposta" inserida em 2026-08-31 pelo arquiteto, por ordem do
  dono); `---` na l.31 abre o corpo verbatim; a frase-alvo esta na l.261 (= l.230 da origem + 31).
  Historico companheiro: `PSQ-artigo-final-primorial-dilation.log.md`. Limite de autoridade:
  `revisor-integrador.md` §1-bis diz que o executor nao escreve em `research/linhagens/` e que o
  integrador aplica por `preparar-linhagem.js aplicar`, ferramenta que recusa destino existente
  ("destino ja existe ... nada foi movido", l.415 da ferramenta).
- **A4 — `artigos/05_riemann_geometric_constraint/en/main.tex:99`**. Mesmo regime de A2 (nascido no
  repositorio). Teorema `thm:collapse`, l.97-100; `\begin{proof}` na l.101. A versao
  `pt/main.tex` tem o teorema correspondente (l.97) e esta FORA do objetivo (nao listada em `OP-878`).
- **A5 — `teoria_rh/RESUMO.md:62`** (`fontes-legadas/brain/pesquisas/teoria_rh/`). Entidade
  `PSQ-TEORIA-RH-RESUMO`, fase `validada` (`propriedade.md`, linha 251). Mesmo regime de A3. Copia
  preparada `research/linhagens/psq/PSQ-teoria-rh-resumo.md`: mesma estrutura (cabecalho l.10-29,
  `---` na l.31), frase-alvo na l.93 (= l.62 + 31); historico `PSQ-teoria-rh-resumo.log.md`
  (ultima entrada #2, 2026-08-31, arquiteto).

### 4. CONTEUDO OBRIGATORIO DE CADA NOTA

Datada (2026-10-09), assinada pela tarefa (`T-228`, origem `OP-878`, base `RES-T-225` e `RC-T-225`),
e dizendo: (i) a faixa sigma > 7/8 e declarada incondicional por `openai/math` familia 003 —
citar o enunciado verbatim do excerto congelado de `003a` com linha e marcador de profundidade
`[LIDO — excerto ...]` (AGENTS.md §2.11); (ii) estado de verificacao declarado na data: Lean do
enunciado-alvo nos `main_results` do catalogo, `review: status: unchecked`, sem revisao externa
declarada; (iii) que a nota NAO retrata nem enfraquece nenhuma implicacao condicional do texto
(RC-T-225 A2: superada so na sub-faixa sigma > 7/8; a faixa (1/2, 7/8] fica intocada); (iv) em A5
(e onde o texto o use), que Vinogradov-Korobov deixou de ser o termo de comparacao, porque as
regioes classicas encostam na reta Re s = 1 e 003 declara semiplano fixo (citar `003a:93` e
`003a:102`); (v) que tudo e condicional a correcao do manuscrito, que esta tarefa nao julga.
Nao escrever "provado", "resolvido" ou "fato" como voz do projeto; atribuir ao release.

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese:** se em 2026-10-09 a familia 003 continua publicada sem retirada nem refutacao e o
  Lean das duas declaracoes nao esta declarado incompleto, entao as notas podem afirmar "declarada
  incondicional por openai/math 003 (Lean do enunciado-alvo, review unchecked)" sem exceder a fonte.
- **Predicao:** escrita pelo executor no inicio de `resultado.md`.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** a tarefa falha se 003 tiver sido
  retirado ou refutado no release openai/math, ou se o Lean de QuasiRiemannHypothesis/
  DirichletSevenEighths estiver declarado incompleto, na data da montagem (fonte: copia congelada
  do CONTENTS.md e do catalogo Lean no bundle). O executor aplica o criterio sobre as fontes
  congeladas, e trata explicitamente o campo `status.scope: "Partial progress."` do catalogo:
  diz se ele e declaracao sobre estas duas declaracoes ou sobre o projeto inteiro, citando o
  schema congelado. Nao pre-julgado aqui.
- **Rigor pretendido:** R1 (registro com trechos verificaveis; nada e medido alem de presenca).
- **Estado de execucao:** `passou` se o criterio nao disparar; `falhou` se disparar.

### 6. CONTROLES

- Todo trecho citado (do manuscrito, do catalogo, dos cinco textos) e conferido VERBATIM por script
  na outbox (`String.prototype.includes` por linha, sem grep), com controle negativo (trecho
  fabricado da zero) e controle positivo; o comando e a saida vao para `tabelas/`.
- Afirmacao de ausencia (ex.: "nenhuma linha do catalogo declara sorry nas duas entradas") so com
  motor, denominador e controle positivo, sobre os arquivos congelados.

### 7. PROIBICOES

Sem rede. Nao aplicar nenhuma nota. Nao escrever em `fontes-legadas/`, `fontes-t225/`, `artigos/`,
`research/linhagens/`, `research/evidencias/`, REGISTRY, nem em pastas de T-226, T-227, T-229,
T-230. Nao criar pasta na raiz (`OP-881`). Nao retratar implicacao condicional nenhuma. Nao julgar
se o manuscrito esta correto. Nao usar `grep -i -F` juntos. Autoria de toda hipotese do projeto:
Guilherme Farias Lima. Claim token: `lease/lease.md`, unica leitura operacional fora do bundle.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
