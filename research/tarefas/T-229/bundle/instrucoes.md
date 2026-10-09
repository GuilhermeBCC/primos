---
id: bundle:a5fe97ae-0ff1-429a-a890-956253c5eeee:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:a5fe97ae-0ff1-429a-a890-956253c5eeee
---

# Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-09 ('pode seguir' sobre a lista de pendencias da T-225); urgente. Origem: OP-879 (ler inteira). Modelo de entrega: T-225 (research/tarefas/T-225/outbox/). Fontes externas ja extraidas em fontes-t225/openai-math (003a); rede so na etapa 0. Nao julgar a correcao do manuscrito. Ausencia exige controle positivo (AGENTS.md 2.10). NAO promover nem retratar claim; propostas em outbox/propostas.md. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T229-s1`, 2026-10-09, etapa 0)

Tarefa de literatura, nao experimento numerico: ler o Corolario 1.2 de `openai/math` 003 (manuscrito
`003a`, "The Quasi-Riemann Hypothesis: A Zero-Free Half-Plane Re(s)>7/8", commit
`fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb`, proveniencia em `fontes-t225/README.md`) e classificar cada
afirmacao do projeto sobre o menor nao-residuo quadratico `n(p)`. O mesmo ator monta e executa; nao
julga a entrega. Edicao autorizada: somente `research/tarefas/T-229/outbox/`. Obrigatorias:
`resultado.md` (com a tabela afirmacao x Corolario 1.2) e `como-regenerar.md`. Opcionais:
`tabelas/*.csv|*.txt|*.json`, `codigo/*.js`, `propostas.md` (via `node research/ferramentas/propor.js`).

### 2. FONTE EXTERNA E PROFUNDIDADE DE LEITURA

O bundle congela `fontes-t225/openai-math/excertos/003a.excerto.txt` (regra mecanica de T-225: §1-§2,
referencias inteiras, janelas por termo). O Corolario 1.2 esta INTEIRO nele: enunciado e prova nas
linhas 285-308 do excerto (= linhas 420-442 do texto integral `integral/003a.layout.txt`, que NAO esta
no bundle por tamanho, 738292 bytes). Marcador obrigatorio (AGENTS.md 2.11): `[LIDO — 003a excerto,
§1 Corolario 1.2, l.x]`; nunca "texto completo". A bibliografia esta inteira no excerto: "a bibliografia
de 003a nao lista X" e afirmacao sobre a secao completa. Para ausencia no CORPO de 003a, o bundle traz a
varredura do texto integral feita na montagem (`research/tarefas/T-229/fontes-externas/portao-t229.md`
§4, `busca-literal.js`, controle `Vinogradov`): o executor pode citar esses zeros COMO saida da montagem,
com o limite de que sao busca por termo (sensivel a caixa; hifenizacao do pdftotext escapa), nao leitura.
As duas fontes citadas pela prova — [2] Bhargava-Ivanyos-Mittal-Saxena (Conjecture 6.3, Theorem 6.7) e
[10] Galbraith — NAO estao no bundle: o que elas provam so pode ser afirmado como "segundo 003a".
Estado de verificacao: `lean-docs/003.md` ("The paper's later applications are not included") e
`formalization-extrato.yaml` (`review: status: unchecked`); `README-openai-math.md` para a ressalva do
release. Registrar o que essas fontes declaram, e mais nada.

O bundle congela tambem `fontes-t225/openai-math/excertos/003b.excerto.txt` (companheiro da familia 003,
prova alternativa de Re s > 11/12): a montagem achou nele (l.80-90 do excerto = l.80-90 do integral
`003b.layout.txt`, `grep -n`) a MESMA consequencia para o menor nao-residuo, atribuida ao metodo de
Rodosskii [42] "in the form recorded in [33, Theorem 13.12]" e a BIMS [3, Theorem 6.7]. Isso e material
de atribuicao (classe perde-precedencia / complementada) e o executor o le com o mesmo marcador.

### 3. AFIRMACOES DO PROJETO A CLASSIFICAR (lista minima pre-registrada)

O executor classifica no minimo as afirmacoes abaixo e varre o `REGISTRY.md` inteiro e
`RETRACTIONS.md` em busca de outras sobre `n(p)` (afirmacao acrescentada declara onde foi achada):

- (A-01) F-03, `REGISTRY.md` l.30: proximo passo `ω(P_p) = O(log p)` riscado como "falso por citacao
  (Graham–Ringrose via ω ≥ n(p))" e "O alvo vivo e ω(P_p) = O(polylog p)".
- (A-02) C-081, `REGISTRY.md` l.130: `ω(P_p) ≥ n(p)`, Graham–Ringrose, "estado da arte publicado",
  "Sobrevive intacta a conjectura ω = O(polylog p)".
- (A-03) `MED-C081-omega-exato-ate-1493.md` §2 (cota `ω ≥ n(p)`, 0 violacoes em 116 primos), §6 (cadeia
  e precedencia), §9 (coluna `n(p)`).
- (A-04) `research/evidencias/n-menor-nao-residuo.js` (cabecalho: `{0,...,n(p)-1}` e clique, logo
  `ω ≥ n(p)`; produtor da coluna `n(p)`).
- (A-05) `research/labs/ramsey-paley-clique/lab.md` (criterio de encerramento resolvido por Graham–Ringrose;
  `O(polylog p)` intocada).
- (A-06) C-076, `REGISTRY.md` l.125 (`O(p^1.88)` condicional) e `OP-178` (a condicao real inclui
  `ω = O(log p)`).
- (A-07) `PREPRINT_DRAFT.md` do lab arquivado (Paley Clique Conjecture aberta; problema 4, Burgess para
  `σ*`; referencia [GR90]).
- (A-08) `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex`: o executor le e lista o que
  ele afirma sobre `n(p)`, `ω(P_p)` e cotas de cliques de Paley.
- (A-09) `m2_ec_fast.cpp` l.1 e l.16-22 (comentarios "Cornacchia ... O(log p)" com busca deterministica
  `g=2,3,...` de nao-residuo) e l.106-112 (Tonelli-Shanks com busca deterministica `z=2,3,...`).
- (A-10) `OP-209` e `OP-333` (Graham–Ringrose nunca lido na fonte): o executor diz se 003a altera algo
  nisso (bibliografia inteira no excerto).
- (A-11) `OP-105`, `OP-106`, `OP-206`: o que afirmam sobre `n(p)`.

"Afirmacao do projeto sobre n(p) alem de citacao de literatura" (operacionalizacao do criterio de
morte, fixada aqui): enunciado do projeto cujo conteudo usa `n(p)` (desigualdade, definicao aplicada,
computacao, custo de algoritmo que depende de `n(p)`) e que nao se reduz a reproduzir o enunciado de
Graham–Ringrose. O executor decide por afirmacao, com trecho verbatim e linha.

### 4. CLASSES (pre-registro; nao se redefinem depois de ler)

Toda classificacao e CONDICIONAL a correcao do manuscrito ("se 003a estiver correto").
- **superada**: 003a declara provar algo que a afirmacao trata como aberto, conjectural ou alvo, ou
  declara cota estritamente melhor que a que a afirmacao apresenta como estado da arte.
- **contradita**: o enunciado de 003a, se correto, implica a negacao da afirmacao.
- **perde-precedencia**: a afirmacao reivindica originalidade de um resultado que 003a enuncia, ou que a
  bibliografia de 003a atribui a trabalho anterior.
- **complementada**: 003a da resultado relacionado que nao muda o status da afirmacao.
- **intocada**: nenhuma relacao logica com o Corolario 1.2.
Empate: vale a mais conservadora para o projeto so se o trecho sustentar as duas; senao, a que o trecho
sustenta. ATENCAO de direcao: `ω ≥ n(p)` e Graham–Ringrose sao cotas INFERIORES; o Corolario 1.2 e cota
SUPERIOR de `n(p)`. O executor demonstra em poucas linhas, para cada classe diferente de `intocada`,
qual implicacao liga os dois enunciados (AGENTS.md 2.3: sem "obvio").

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese (de OP-879):** se o Corolario 1.2 vale, alguma afirmacao do projeto sobre `n(p)` e
  superada, contradita ou perde precedencia, porque o projeto usa `n(p)` como cota inferior de `ω(P_p)`
  e mira `ω = O(polylog p)`.
- **Predicao:** escrita pelo executor no inicio de `resultado.md`, antes da tabela.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** a tarefa falha se nenhuma afirmacao do projeto
  sobre `n(p)` existir alem de citacao de literatura (Graham-Ringrose em C-081), medido com controle
  positivo (fonte: saida do portao de precedencia congelada no bundle = `portao-t229.md` §3). A entrega
  conta as afirmacoes que passam pela operacionalizacao da §3 e declara o numero ao lado do criterio.
- **Rigor pretendido:** R1 (leitura de literatura com trechos verificaveis).
- **Estado de execucao:** `passou` se o criterio de morte nao disparar; `falhou` se disparar. Nenhuma
  classe da tabela entra no criterio: uma tabela toda `complementada`/`intocada` e resultado valido.

### 6. CONTROLES

- Controle de leitura: o enunciado do Corolario 1.2 reproduzido LITERALMENTE do excerto, com linha,
  conferido por `research/ferramentas/busca-literal.js` sobre a copia em `bundle/arquivos/` (rodar a
  ferramenta pelo caminho e permitido; ler fonte fora do bundle nao). Publicar comando e saida.
- Controle de classificacao: para cada classe diferente de `intocada`, trecho de 003a E trecho do
  projeto, ambos verbatim, com arquivo e linha, conferidos por script (modelo:
  `research/tarefas/T-225/outbox/codigo/verifica-trechos.js`, NAO congelado aqui; reescrever).
- Ausencia sobre o PROJETO: so com motor, denominador e controle positivo. A saida da montagem
  (`portao-t229.md`: 4418 arquivos, 82 nao-UTF-8 ignorados, 8 controles reencontrados) pode ser citada
  como tal; a etapa 1 pode rodar `busca-literal.js` sobre `bundle/arquivos/`.
- Anomalia (papel §7): se o executor achar defeito em artefato do projeto (por exemplo, em A-09), reporta
  antes de interpretar e, se precisar de teste numerico, roda codigo proprio em `outbox/codigo/` (sem
  rede, sem ler fora do bundle) e propoe oportunidade em `propostas.md`.

### 7. PORTAO DE PRECEDENCIA (resultado da montagem, para citacao)

`portao-t229.md` (congelado). Consulta 2: 4418 arquivos sob oito raizes (§1 do arquivo); hits:
`não-resíduo` 32 (casa tambem "nao residuo" = sobra, falsos positivos em OP-014/316/641/644, CES-N-001),
`nonresidue` 12, `non-residue` 7, `Graham–Ringrose` 55, `Ringrose` 56, `Burgess` 2, `Linnik` 5 (metodo
de dispersao, nao n(p)), `least quadratic` 3, `Tonelli` 3; zero hits para `Ankeny`, `weak GRH`,
`Bhargava` nestas consultas (sem controle da mesma palavra). `n(p)` e `Vinogradov` so na consulta 1, por
ruido (OP-880: o portao normaliza `n(p)` para `n p` e descarta comparadores). Isto e "zero hits para
estas consultas", nao ausencia de precedente.

### 8. PROIBICOES

Sem rede. Nao julgar se 003a esta correto. Nao promover nem retratar claim; rebaixamento ou retratacao so
como proposta em `outbox/propostas.md` via `propor.js`. Nao escrever em `fontes-legadas/`,
`research/evidencias/`, REGISTRY, `artigos/`, `fontes-t225/`. Nao usar `grep -i -F` juntos. Nao dizer
"descobri"; autoria de toda hipotese do projeto e de Guilherme Farias Lima. Nao tocar nas pastas de
T-226, T-227, T-228, T-230 (rodam em paralelo). Claim token: `lease/lease.md`, unica leitura operacional
fora do bundle.

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
