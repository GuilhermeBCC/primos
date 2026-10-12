---
id: bundle:efdcf614-e4a6-4a33-96ba-8ae0425bf73e:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:efdcf614-e4a6-4a33-96ba-8ae0425bf73e
---

# Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-09: urgente, seguir ate a resolucao total. Origem: OP-876. Fontes externas: https://github.com/openai/math (CONTENTS.md e preprints/ das seis familias); os PDFs e o Lean das familias (lean/docs/NNN.md quando houver) sao baixados e congelados no bundle na etapa 0 - etapa 1 sem rede. Marcar profundidade de leitura por AGENTS.md 2.11; PDF nao extraivel vira vao registrado, nunca troca de corpo por resumo. Ausencia de afirmacao do projeto tocada exige controle positivo (AGENTS.md 2.10). Nao julgar se o manuscrito esta correto: registrar estado de verificacao declarado (Lean da afirmacao principal sim/nao, revisao externa sim/nao). NAO promover nem retratar claim, NAO escrever fora da outbox; o que for retratacao/rebaixamento vira proposta em outbox/propostas.md. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T225-s1`, 2026-10-09, etapa 0)

Tarefa de literatura, nao experimento numerico: ler o corpo congelado de seis familias do release
`openai/math` (commit `fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb`) e classificar afirmacoes do projeto
sob os objetivos 1, 5 e 6. Ordem direta do dono; origem `OP-876` (que leu so o resumo do
`CONTENTS.md`). O mesmo ator monta e executa; nao julga a entrega.

Edicao autorizada: somente `research/tarefas/T-225/outbox/`. Obrigatorias: `resultado.md` (com a
tabela familia x afirmacao) e `como-regenerar.md`. Opcionais: `tabelas/*.csv` (a mesma tabela em
CSV), `propostas.md` (via `node research/ferramentas/propor.js`), `codigo/*.js`.

### 2. AS FONTES EXTERNAS E A PROFUNDIDADE DE LEITURA QUE ELAS PERMITEM

O texto integral das seis familias excede o teto do bundle (`003a` sozinho: 738292 bytes em
`pdftotext -layout`, `wc -c`). Por isso o bundle congela EXCERTOS gerados por regra mecanica fixada
antes da etapa 1 (`fontes-t225/scripts/excerto.js`, `SECFIM=3`; regra integral em
`fontes-t225/README.md`, congelado): (A) 40 primeiras linhas; (B) secao 1 ate o inicio da secao 3;
(C) referencias inteiras; (D) janelas de +-6 linhas em torno de uma lista fixa de termos
(jacobsthal, primorial, cramer, riemann hypothesis, zero-free, vinogradov, korobov, mertens,
liouville, chowla, poisson-dirichlet, dickman, pomerance, entrop, lean, formaliz, referee,
peer review, acknowledg). Cada lacuna esta marcada no excerto com o intervalo de linhas omitido.
`003c` e `026a` entram inteiros.

Consequencia obrigatoria para a escrita (AGENTS.md 2.11): todo trecho de manuscrito citado leva o
marcador `[LIDO — <arquivo>, §x / linha n do excerto]`; leitura de excerto se declara como
`[LIDO — excerto: §1-§2 + referencias + janelas]`, NUNCA como `[LIDO — texto completo]`. Afirmacao
de AUSENCIA sobre o manuscrito ("o artigo nao cita X", "nao trata Y") so pode ser feita sobre o
excerto e se escreve assim: "o excerto (§1-§2, referencias e janelas) nao menciona X; as linhas
a-b do texto integral nao estao no bundle". Excecao: a lista de referencias esta inteira, entao
"a bibliografia nao lista X" e afirmacao sobre texto completo daquela secao.

Familias e manuscritos no bundle: 003 = `003a` (principal, 7/8) e `003c` (Landau-Siegel, inteiro);
`003b` (prova alternativa de 11/12) fica fora por orcamento, com resumo no `CONTENTS-familias.txt`.
007 = `007a`. 011 = `011b` (PD(1), principal) e `011c` (mu(p-1)=1); `011a` (fibras do totiente)
fora por orcamento, resumo no `CONTENTS-familias.txt`. 012 = `012a`. 021 = `021a`. 026 = `026a`
(inteiro). Estado de verificacao: `lean-docs/NNN.md` (escopo declarado da formalizacao; 011 nao
tem doc, HTTP 404 na montagem), `comparator/*.lean` (enunciados Lean),
`formalization-extrato.yaml` (catalogo: `scope: "Partial progress."`, `review: status: unchecked`;
lista quais declaracoes estao em `main_results`), `README-openai-math.md` (procedimento de
producao e ressalva de verificacao). Revisao externa: registrar o que essas fontes declaram, e
mais nada.

### 3. AFIRMACOES DO PROJETO A CLASSIFICAR (lista minima pre-registrada)

O executor classifica, para CADA familia, no minimo as afirmacoes abaixo, e varre o `REGISTRY.md`
inteiro (claims C-NNN, retratacoes R-NN, fronteiras F-NN) e o `brain-README.md` (6 objetivos) em
busca de outras sob os objetivos 1, 5 e 6 que a familia toque; afirmacao acrescentada declara
onde foi achada. Lista minima, com fonte congelada:

- Obj 6: (O6-a) texto do Objetivo 6 em `fontes-t225/git/brain-README.md` (~l.80-85: "validado
  matematicamente ... impede um Falso Zero ... sigma > 1/2"); (O6-b) `paper_primorial_dilation.md`
  (abstract e §1: teorema condicional, zero sigma > 1/2 "geometricamente proibido"); (O6-c)
  `artigo_final_primorial_dilation.md` (teorema condicional `N^sigma <= sqrt(N) ln N` violada para
  sigma > 1/2); (O6-d) `preprint_v1.0.tex` de coordenadas primoriais (equivalencia RH <=> entropia
  tensorial); (O6-e) C-109, C-110, C-111 e a fronteira F-04 no `REGISTRY.md`; (O6-f)
  `artigos/05_riemann_geometric_constraint/en/main.tex`; (O6-g) `17_fatos.md` (oscilacao de
  psi(x)-x, sigma > 1/2); (O6-h) `uniformidade_elliott_halberstam.md` (tipo BV para modulos
  primoriais, nivel 1-epsilon); (O6-i) `teoria_rh/RESUMO.md` item 7 (Vinogradov-Korobov) e
  `analise_gap_circularidade_completa` (Var(psi) = o(X^sigma), sigma > 1/2); (O6-j)
  `artigos/10_rh_primorial_obstructions/README.md` e `literatura_17.md`; (O6-k) lab
  `mertens-oscilacao-segunda-ordem` (`lab.md`, `MER-N-002`, `MER-P-003`).
- Obj 1: (O1-a) texto do Objetivo 1 no `brain-README.md`; (O1-b) C-020 Frente C
  (`K_crit ~ 0.43 pi(B)^2` "no Jacobsthal boundary": `REGISTRY.md` l.116, `EVD-A-BRAIN-C-020`,
  `resultados_np_cm_transition_2026-05-15.md`); (O1-c) `conexao_cramer_crt.md`
  (`A_c = gap_real / Jacobsthal ~ 12.5x`); (O1-d) `Bacias Compostas Induzidas por CRT.md` §11
  (relacao com Jacobsthal); (O1-e) `complexidade_np_bacias_crt/RESUMO.md` ("K_crit empiricamente
  alinhado com Iwaniec (1978)"); (O1-f) `primos_gaps/RESUMO.md` (comparar com Jacobsthal exatos e
  Ford-Green-Konyagin); (O1-g) fronteira F-06 e claims de gaps no `REGISTRY.md` (C-050, C-051,
  R-02, R-07); (O1-h) lab `informacao-crivo-gaps` (`lab.md`, `ICG-N-001`, `ICG-N-002`).
- Obj 5: (O5-a) texto do Objetivo 5 no `brain-README.md`; (O5-b) qualquer claim do `REGISTRY.md`
  sobre estatistica de fatores primos, entropia ou lei limite; (O5-c) `ICG-B-005` (ponte
  fatoracao 1/log).

Atribuicao de objetivo: o executor declara por qual texto cada afirmacao fica sob Obj 1, 5 ou 6.
Afirmacao que nao se deixa atribuir a nenhum dos tres e registrada, mas nao conta para o
criterio de morte.

### 4. CLASSES (pre-registro; nao se redefinem depois de ler)

Toda classificacao e CONDICIONAL a correcao do manuscrito ("se o manuscrito estiver correto").
- **superada**: o manuscrito declara provar algo que a afirmacao do projeto trata como aberto,
  conjectural ou como alvo/proximo passo, ou declara cota estritamente melhor que a que a
  afirmacao apresenta como estado da arte.
- **contradita**: o enunciado do manuscrito, se correto, implica a negacao da afirmacao.
- **perde-precedencia**: a afirmacao reivindica originalidade ou novidade de um resultado que o
  manuscrito enuncia, OU que a bibliografia do manuscrito atribui a trabalho anterior (citacao no
  manuscrito conta como literatura; registrar qual referencia).
- **complementada**: o manuscrito da resultado relacionado que nao muda o status da afirmacao.
- **intocada**: nenhuma relacao logica com o enunciado principal da familia.
Em empate entre duas classes, vale a mais conservadora para o projeto (a que mais rebaixa) somente
se o trecho citado sustentar as duas; senao, a que o trecho sustenta.

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese (de OP-876, do dono):** se as seis familias valem, ao menos uma afirmacao canonica do
  projeto sob Obj 1, 5 ou 6 deixa de estar de pe (superada, contradita ou perde-precedencia),
  porque 003 fixa um semiplano livre de zeros que o projeto pode tratar como aberto, e 021 fixa
  cota provada onde o projeto tem constante empirica de Jacobsthal.
- **Predicao (nao e criterio):** escrita pelo executor no inicio de `resultado.md`, antes da tabela.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** a tarefa falha se, lido o corpo das seis
  familias, nenhuma afirmacao canonica do projeto sob os objetivos 1, 5 ou 6 for classificada como
  superada, contradita ou perde-precedencia (fonte: tabela familia x afirmacao da outbox); falha
  tambem se mais de duas das seis familias ficarem sem corpo lido. "Corpo lido" nesta montagem =
  excerto §1-§2 + referencias + janelas, ou texto inteiro; a entrega declara isso ao lado do criterio.
- **Rigor pretendido:** R1 (leitura de literatura com trechos verificaveis; nada e medido).
- **Estado de execucao:** `passou` se o criterio de morte nao disparar; `falhou` se disparar.

### 6. CONTROLES

- Controle de leitura (por familia): o executor reproduz o enunciado principal LITERALMENTE do
  excerto, com linha, e confere com `busca-literal.js` (ou `node` sem `grep -i -F`) que o trecho
  existe verbatim no arquivo congelado; publica o comando.
- Controle de classificacao: para cada classe diferente de `intocada`, citar o trecho do
  manuscrito E o trecho do claim, ambos verbatim, com arquivo e linha.
- Afirmacao de ausencia sobre o PROJETO ("nenhuma afirmacao do projeto trata X"): so com motor,
  denominador (arquivos do bundle varridos) e controle positivo, rodados sobre `bundle/arquivos/`.
  As varreduras do portao feitas na montagem (secao 7) valem para o repositorio na montagem e
  podem ser citadas como tal.

### 7. PORTAO DE PRECEDENCIA (resultado da montagem, para citacao)

`node research/ferramentas/portao-precedencia.js buscar` sobre 405 arquivos (raizes:
`research/linhagens/psq`, `research/evidencias/brain`, `research/labs/mertens-oscilacao-segunda-ordem`,
`research/labs/informacao-crivo-gaps`, `fontes-legadas/brain/pesquisas/teoria_rh`,
`fontes-legadas/labs/mertens_oscilacao_segunda_ordem`, `fontes-legadas/labs/informacao_crivo_gaps`,
cinco arquivos de `artigos/`, `fontes-t225/git/brain-README.md`, `REGISTRY.md`, `RETRACTIONS.md`).
Consulta 2 (16 termos): zero hits para `zero-free`, `zero livre`, `livre de zeros`, `Chowla`,
`Liouville`, `Poisson-Dirichlet`, `Dickman`, `Pomerance`, `Landau-Siegel`, `quasi-Riemann`;
hits para `Jacobsthal` (16), `7/8` (16, todos numericos fora do contexto: tabelas `k=7,8`),
`sigma > 1/2` (32; o portao normaliza simbolos e casa tambem `sigma = 1/2`), `Vinogradov` (18),
`Korobov` (2); controles `Jacobsthal::REGISTRY.md`, `Mertens::research/labs/mertens.../lab.md`,
`σ > 1/2::brain-README.md`, `\sigma > 1/2::brain-README.md` reencontrados. Isto e "zero hits para
estas consultas", nao ausencia de precedente. Comandos exatos em `fontes-t225/portao/COMANDOS.md`; saidas integrais das consultas 1 e 2 congeladas (`t225-portao1.json`, `t225-portao2.json`); a consulta 3 (Poisson, Mertens, Cramer, Liouville, maior fator primo etc., 496 hits) tem so a contagem por termo em `COMANDOS.md` (saida integral fora do bundle por tamanho). ATENCAO: o zero de `Liouville` nao tem controle positivo da mesma palavra (ver `COMANDOS.md`).

### 8. PROIBICOES

Sem rede. Nao julgar se o manuscrito esta correto. Nao promover nem retratar claim; retratacao
ou rebaixamento so como proposta em `outbox/propostas.md` via `propor.js`. Nao escrever em
`fontes-legadas/`, `research/evidencias/`, REGISTRY, `artigos/`, `fontes-t225/`. Nao usar
`grep -i -F` juntos. Nao dizer "descobri"; autoria de toda hipotese do projeto e de Guilherme
Farias Lima. Claim token: `lease/lease.md`, unica leitura operacional fora do bundle.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
