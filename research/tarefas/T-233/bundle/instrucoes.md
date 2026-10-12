---
id: bundle:02abb42e-cd29-42c0-9749-39065f0126df:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:02abb42e-cd29-42c0-9749-39065f0126df
---

# Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'. Origens: OP-894, OP-895 (ler inteiras). Entradas: T-229 (outbox, RC-T-229), memoria do projeto sobre omega(P_p) = O(log p) ser falso (OP-105/OP-106, MED-C081). Notas datadas: registro historico nao se reescreve (AGENTS.md 2.4); texto pronto na outbox com lugar exato de aplicacao segundo research/governanca/FONTES-E-ESCRITA.md e research/migracao/propriedade.md; quem aplica e o revisor-integrador. Toda referencia externa com marcador de profundidade (2.11). Modelo: T-227 e T-228. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T233-s1`, 2026-10-11, etapa 0)

Tarefa de registro, nao experimento: redigir, prontas para aplicar, as notas datadas pedidas por
`OP-894` (preprint 09) e `OP-895` (F-03 e C-081), com trecho verbatim do alvo e da fonte, e dizer
para cada nota o LUGAR EXATO de aplicacao. O executor NAO aplica nada: escreve so na outbox; quem
aplica e o `revisor-integrador`, depois da barra de `AGENTS.md` §2.5. O mesmo ator monta e executa;
nao julga a entrega.

Edicao autorizada: somente `research/tarefas/T-233/outbox/`. Obrigatoria: `resultado.md` (as notas,
o lugar de cada uma, o criterio de morte aplicado, as entradas de `.log.md` prontas onde o alvo tem
historico companheiro, e o comando de regeneracao). Opcionais: `propostas.md` (via
`node research/ferramentas/propor.js`), `codigo/*.js`, `tabelas/*.txt|json`. Os arquivos
`outbox/tabelas/oam-commit-2026-10-11.txt` e `outbox/tabelas/busca-src-brain-registry-etapa0.json`
foram escritos NA ETAPA 0 (estado `montando_contexto`) e entram no bundle como fonte congelada; o
executor nao os reescreve.

### 2. ESTADO DE openai/math NA DATA (medido na etapa 0, unica fase com rede)

`curl https://api.github.com/repos/openai/math/commits/main` em 2026-10-11T21:30Z: HTTP 200,
`main = fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb`, o mesmo commit em que T-225 congelou
`fontes-t225/openai-math/` e que T-228 reconferiu em 2026-10-09 (saida integral em
`tabelas/oam-commit-2026-10-11.txt`). Por isso as copias congeladas (`003a.excerto.txt`,
`003b.excerto.txt`, `lean-docs/003.md`, `formalization-extrato.yaml`, `README-openai-math.md`) valem
como estado de 2026-10-11. Nada alem do JSON do commit foi baixado.

### 3. OS ALVOS E A SUPERFICIE DE ESCRITA DE CADA UM (resolvido na etapa 0)

Norma: `FONTES-E-ESCRITA.md` §2 — legado: "sem reescrita; apenas overlay/relacao"; registro
canonico: escrito pelo `revisor-integrador`. Linha do texto-alvo = linha no arquivo congelado.

- **N1 e N2 — `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex`, l.146 e l.857**
  (`OP-894`). `artigos/` e nascido neste repositorio: fora do ledger de migracao, superficie e o
  proprio arquivo, sem `.log.md` (mesmo regime de A2/A4 de T-228, cujo `resultado.md` esta no
  bundle como modelo do bloco LaTeX). O executor mede por script as linhas exatas de insercao
  (fim do paragrafo da l.146; fim do ambiente `proposition` que contem a l.857) e a lingua da nota
  (a do artigo). O PDF ao lado do `.tex` nao entra: so muda se recompilado, e isso e do dono.
- **N3 — C-081, `REGISTRY.md` l.130** (`OP-895`). Entidade `C-081`, fase `preparada`
  (`propriedade.md`, linha 138), legado autoritativo em `fontes-legadas/brain/REGISTRY.md`, que nao
  se edita. Superficie de overlay: o dossie `research/evidencias/brain/C-081/evidencia.md` (no
  bundle), com historico `evidencia.log.md` (ultima entrada #7, 2026-08-31). Modelo: a secao 3 de
  `research/tarefas/T-227/outbox/nota-datada.md` (overlay da celula de C-020, aplicado por
  `integrador-T227-s2`).
- **N4 — F-03, `REGISTRY.md` l.30** (`OP-895`). F-03 e secao do REGISTRY, nao claim: nao tem dossie.
  A copia preparada da entidade `SRC-BRAIN-REGISTRY` e `research/linhagens/src/SRC-BRAIN-REGISTRY.md`
  (NAO entra no bundle: incluir as duas pontas da mesma entidade e dual-write, papel §0.1). Estrutura
  medida na montagem (`node` lendo o arquivo, sha256 `69e7ff032ca81158b808b87b61c0b4f8b8c119e979e2a1ef265d5ce2584c98f1`):
  front matter l.1-8; bloco de citacao de cabecalho l.10-34 (aviso de fase `preparada` e
  "Classificacao proposta" de 2026-08-31, ultima linha l.34 comecando por
  `> - **verificação pendente:** documento de referência/compilação`); l.35 vazia; `---` na l.36 abre
  o corpo verbatim; `### F-03` na l.63 e a linha de "Próximos passos" na l.67 (= l.30 da origem + 37);
  a celula de C-081 na l.167 (= l.130 + 37). Historico `SRC-BRAIN-REGISTRY.log.md` (sha256
  `b291fa0be5dbac84023c89ae8d4f2a5359dbbd5f58793259057e305196c07acb`), ultima entrada #2, 2026-08-31,
  arquiteto. Precedente de aplicacao: rota (a) de `RES-T-228` §4.3 (nota no fim do bloco de
  cabecalho da copia preparada + entrada no `.log.md`), adotada por `integrador-T228-s2` (evento de
  conclusao de T-228). Busca no arquivo inteiro na etapa 0 (`tabelas/busca-src-brain-registry-etapa0.json`,
  `busca-literal.js`, motor node v26.7.0, 1 arquivo, termos `Corol`, `003a`, `openai`, `Ankeny`,
  `Nota datada`, `T-229`, `OP-895`, `incondicional`, sem caixa): 2 hits, l.179 (C-112) e l.192
  (C-109), ambos no corpo e alheios ao tema; os hits provam que o instrumento leu o arquivo.
  Nenhum hit nas l.1-36.

### 4. CONTEUDO OBRIGATORIO DE CADA NOTA

Datada (2026-10-11), assinada pela tarefa (`T-233`, origem `OP-894`/`OP-895`, base `RES-T-229` e
`RC-T-229`). Nao escrever "provado", "resolvido" ou "fato" como voz do projeto.

- **N1/N2 (OP-894):** que o projeto registra `omega(P_p) = O(log p)` como falso POR CITACAO, pela
  cadeia `omega(P_p) >= n(p)` (verificada pelo projeto, `MED-C081`) + Graham-Ringrose; e, com a
  mesma forca, a ressalva de `OP-333`/`OP-209`: Graham-Ringrose nunca foi lido na fonte por esta
  cadeia, e a perna esta como contestada, nao como retratacao executada. Em N1: que "close to
  2 log2 p" implica `O(log p)` e cai sob o mesmo registro; o lab cita a cota superior provada
  `sqrt(p/2)(1+o(1))` (Hanson-Petridis 2021, citada pelo lab, nao lida). Em N2: que a nota nao
  retrata a implicacao condicional (premissa falsa nao invalida implicacao), mas registra que a
  premissa e a que o projeto marca como falsa, e que o item (i) incondicional nao e tocado.
- **N3/N4 (OP-895):** condicional a correcao de openai/math 003a (Corolario 1.2, l.285-308 do
  excerto, citado verbatim com `[LIDO — excerto de 003a ...]`), `n(p) <= C(log p)^A` para todo `p`
  impar, logo a rota `omega >= n(p)` nunca refuta `omega = O(polylog p)`; a ressalva de `RC-T-229`
  A2 com a forca dela: sob GRH a mesma conclusao ja valia por Ankeny [nao lido — conhecimento geral
  do revisor], e 003a a torna INCONDICIONAL, nao a cria (o proprio 003a l.282 chama as consequencias
  de "classical"); atribuicao de 003b l.81-84 a Rodosskii / Montgomery-Vaughan; estado de
  verificacao (Corolario fora do Lean, `lean-docs/003.md` l.12; `review: status: unchecked`); que
  "falso por citacao" de `O(log p)` nao muda (RES-T-229 §2.1) e que a nota nao limita `omega` por
  cima (RES-T-229 §2.2).

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese:** se nenhum dos alvos (preprint 09; celula C-081, F-03 e o dossie C-081) ja carrega
  o aviso ou a anotacao pedidos, entao as notas sao acrescimo e nao duplicata.
- **Predicao:** escrita pelo executor no inicio de `resultado.md`.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** "a tarefa falha se o preprint 09 ja
  trouxer aviso sobre omega = O(log p) ser falso, ou se F-03/C-081 ja trouxer a anotacao do
  Corolario 1.2, medido por busca com controle positivo". O executor mede sobre as copias
  congeladas com `busca-literal.js` (no bundle) e controle positivo por arquivo, E tenta refutar o
  zero fora do instrumento: le as regioes l.140-150 e l.850-865 do `.tex` e as celulas inteiras
  (aviso em prosa sem as palavras buscadas tambem conta). Nao pre-julgado aqui.
- **Rigor pretendido:** R1. **Estado:** `passou` se o criterio nao disparar; `falhou` se disparar.

### 6. CONTROLES

- Todo trecho citado (alvo e fonte) conferido VERBATIM por script na outbox
  (`String.prototype.includes` por linha, na linha declarada), com controle negativo (trecho
  fabricado da zero) e positivo; comando e saida em `tabelas/`.
- Afirmacao de ausencia so com motor, denominador e controle positivo, sobre os arquivos congelados.

### 7. PROIBICOES

Sem rede. Nao aplicar nenhuma nota. Nao escrever em `fontes-legadas/`, `fontes-t225/`, `artigos/`,
`research/linhagens/`, `research/evidencias/`, REGISTRY, nem em pastas de T-232, T-234..T-238. Nao
criar pasta na raiz. Nao retratar implicacao nenhuma. Nao julgar se 003a esta correto. Nao usar
`grep -i -F` juntos. Autoria de toda hipotese do projeto: Guilherme Farias Lima. Claim token:
`lease/`, unica leitura operacional fora do bundle.

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
