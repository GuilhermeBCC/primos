---
id: RES-T-228
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-228
ator: cientifico-T228-s1
bundle_id: bundle:73b58266-1a7e-4cb2-91fc-aa272a50285e
criado_em: 2026-10-09
atualizado_em: 2026-10-10
---

# RES-T-228 — Notas datadas sobre σ > 7/8 (openai/math 003) para os cinco textos do Objetivo 6, com o lugar de aplicação de cada uma

**Estado de execução: `passou`.** O critério de morte pré-registrado não disparou (§3). Rigor
alcançado: **R1**. É um registro com trechos conferidos verbatim; nada foi medido além de
presença. `passou` não quer dizer que o manuscrito 003 esteja correto. Cada nota abaixo é
condicional à correção dele, e esta tarefa não julga isso.

**Esta entrega não aplica nada.** As notas saem prontas, com o lugar exato de cada uma. Quem
aplica é o `revisor-integrador`, depois da barra de `AGENTS.md` §2.5. Das cinco notas, **quatro
têm superfície de escrita identificada** (A2–A5). Em duas delas (A3 e A5) há um limite de
ferramenta que o integrador precisa resolver (§4.3). **A nota A1, sobre o texto do próprio
Objetivo 6, não tem superfície viva** (§4.1).

A hipótese de fundo, a de que o texto do Obj 6 fica superado na sub-faixa σ > 7/8, é de
Guilherme Farias Lima (via `OP-876` e `OP-878`). RC-T-225 A2 a julgou em mérito. Esta tarefa só
a registra.

**Predição** (escrita antes de aplicar o critério sobre as cópias congeladas, mas depois da
conferência de rede da etapa 0, então não serve de teste): 003 continua publicado e sem retirada.
O campo `status.scope: "Partial progress."` é do catálogo inteiro, e por isso não dispara o
critério. O texto do README não tem onde receber nota.

## 1. Bundle e aceite

- Bundle `bundle:73b58266-1a7e-4cb2-91fc-aa272a50285e`, com `totalBytes` 797390 e teto 1000000
  (`bundle/prova-contexto.md`, "Contabilidade do teto") [relato: saida de `montar-contexto.js build`, tabela de prova-contexto].
- Aceite: `node research/tarefas/T-228/outbox/codigo/verif-bundle.js` deu
  `64 linhas; conferem 64; divergem/ausentes 0` (`tabelas/verif-bundle.txt`).
- Trechos: `node research/tarefas/T-228/outbox/codigo/verifica-trechos.js`
  (`tabelas/verifica-trechos.txt`).
  - `trechos: 36; ausentes: 0`.
  - Controle negativo: o trecho fabricado `has no zero in ℜs > 3/4.` dá 0.
  - Controle positivo: `7/8` em 003a aparece em 10 linhas.
  - Quatro linhas estruturais dos pontos de inserção conferem por igualdade exata.
  - Motor: node v26.7.0, com `String.prototype.includes` e `RegExp.test` por linha.

Toda citação abaixo tem o identificador de `verifica-trechos.js` entre colchetes, por exemplo
`[M-102]`. As linhas são as dos arquivos congelados em `bundle/arquivos/`.

## 2. Estado de openai/math 003 e do Lean em 2026-10-09

A conferência foi feita na etapa 0, com rede; as instruções §2 têm os comandos. Saídas
congeladas, conferidas pelo trecho:

- **Commit.** `main` = `fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb` (2026-10-08T05:20:00Z), o mesmo
  commit de T-225: `main == commit de T-225: SIM` [O-main].
- **Bytes.** `comparados: 9; iguais: 9; diferentes: 0` [O-iguais]. Os nove são `CONTENTS.md`,
  `README.md`, `lean/formalization.yaml`, `lean/docs/003.md`, os dois `.lean` do comparator e os
  três PDFs da família 003. Todos voltaram com HTTP 200 e o mesmo `sha256` congelado por T-225
  (`tabelas/oam-conferencia-2026-10-09.txt`). Por isso as cópias de `fontes-t225/openai-math/`
  valem como estado de 2026-10-09.
- **003 continua publicado.** O extrato do `CONTENTS` (l.2) ainda diz *"is zero-free in
  $`\Re s\gt 7/8`$, resolving the quasi-Riemann hypothesis."* [C-003]. O PDF principal tem o
  mesmo `sha256` (`8fe93046…`).
  - O Teorema 1.1 diz *"has no zero in ℜs > 7/8."* (`003a.excerto:102`) [M-102], seguido de
    *"The same holds for every Dirichlet L-function, including ζ(s)."* (l.103) [M-102b].
    [LIDO — excerto de 003a: §1–§2 + referências + janelas]
  - O próprio manuscrito limita o alcance: *"The theorem does not establish the Riemann
    hypothesis or its generalized versions"* (l.109) [M-109].
- **Lean dos dois enunciados.**
  - O escopo declarado (`lean-docs/003.md:10`) é *"The formalization gives $\theta=7/8$ for the
    Riemann zeta function and every Dirichlet $L$-function"* [L-gives].
  - O que fica de fora é declarado à parte: *"The paper's later applications are not
    included."* (l.12) [L-apps].
  - O catálogo de hoje traz as duas declarações em `main_results`:
    - `OAI.riemannZeta_ne_zero_of_seven_eighths_lt_re`, catálogo l.1522 [F-qrh];
    - `OAI.DirichletCharacter.LFunction_ne_zero_of_seven_eighths_lt_re`, l.1182 [F-dir].
  - O bloco de revisão diz `status: unchecked` (l.1778) [F-rev].
  - Nenhuma linha do catálogo contém `sorry`: `linhas com 'sorry': 0` [F-sorry].
    - Denominador: 1784 linhas [relato: `linhas: 1784`, cabecalho de `oam-formalization-status-2026-10-09.txt`].
    - Controle positivo: 200 linhas com `comparator_config:` e 200 com `declaration:`
      (`tabelas/oam-formalization-status-2026-10-09.txt`).
  - Os `.lean` do comparator têm `sorry`, e isso é de propósito: são os enunciados-desafio. O
    schema diz que `sorry_count` é contado *"excluding deliberate placeholders in Comparator
    challenge modules"* [S-sorry].
  - O README do Comparator usa justamente `QuasiRiemannHypothesis.json` como exemplo de
    verificação [K-main]. A lista de "supporting-result comparisons" [K-supp], que verificam
    resultados de apoio e não o teorema principal, não inclui nenhuma das duas.
  - **O Lean não foi compilado nem rodado por esta tarefa.** "Completo" quer dizer
    "declarado completo pelo release", e nada além disso.
- **Revisão externa.** O release não declara nenhuma. O README diz *"This collection includes
  results at different stages of verification."* (l.7) [R-ver].

## 3. Critério de morte, aplicado como escrito

> a tarefa falha se 003 tiver sido retirado ou refutado no release openai/math, ou se o Lean de
> QuasiRiemannHypothesis/DirichletSevenEighths estiver declarado incompleto, na data da montagem

1. **Retirado?** Não. O commit é o mesmo, o PDF tem o mesmo `sha256` e a entrada 003 continua no
   `CONTENTS` (§2).
2. **Refutado?** Não há declaração disso nas fontes congeladas.
   - Varredura: `/retract|withdraw|errat|refut|incorrect|flaw/i` por linha.
   - Arquivos: `CONTENTS-familias.txt` (33 linhas), `README-openai-math.md` (52) e
     `lean-docs/003.md` (26).
   - Resultado: `[]` nos três.
   - Controle positivo pelo mesmo caminho: `/quasi-riemann/i` em `CONTENTS-familias` →
     `[2,3,4,5,6]`.
   - Limite: o controle prova que o instrumento lia. Não prova que uma refutação escrita com
     outras palavras seria pega. Também não é varredura do repositório inteiro do release, só
     destes três arquivos e do extrato da família.
3. **Lean declarado incompleto?** Não. A única ocorrência de "partial" está no extrato do
   catálogo, na l.2, e é `status: scope: "Partial progress."`. No catálogo integral de hoje ela
   está na l.970 [F-scope], dentro do bloco `status` do arquivo.
   - O schema congelado define esse campo como *"describe the scope of the project"* [S-scope]:
     é o projeto inteiro (o catálogo do release todo), e não um
     resultado.
   - As duas entradas de `main_results` não trazem `sorry_count` nem qualquer marca de
     incompletude.
   - `lean-docs/003.md` declara o 7/8 formalizado para ζ e para todo Dirichlet, e põe fora só
     as "later applications".
   - Varredura `/sorry|incomplete|partial/i` em `lean-docs/003.md`: `[]`. Controle positivo:
     `/sorry/i` no comparator QRH → `[7]`.

**Leitura rival que dispararia o critério.** Ler `scope: "Partial progress."` como declaração
sobre estas duas formalizações. Rejeito essa leitura porque o schema atribui o campo ao projeto,
e o campo não nomeia resultado nenhum. Ela fica registrada para a pergunta 10 do crítico. Se o
crítico a adotar, o critério dispara e a tarefa vira `falhou`. As notas continuariam
redigíveis, mas sem a frase "Lean do enunciado-alvo".

**O critério não disparou.** Estado: `passou`.

## 4. As cinco notas e onde cada uma se aplica

A norma de base está em `FONTES-E-ESCRITA.md` §2. Para o legado: *"sem reescrita; apenas
overlay/relacao"*. O registro canônico é escrito pelo `revisor-integrador`. A propriedade de cada
entidade está resolvida nas instruções §3 (`propriedade.md`, linhas 251 e 253). Nenhuma nota toca
`fontes-legadas/`, que é cópia byte a byte. Nenhuma nota retrata nem enfraquece implicação
condicional: RC-T-225 diz que o texto fica *"superada **na faixa**, não na afirmação inteira."*
(l.31) [RC-A2], e que o resultado de mérito é *"texto do Obj 6 superado na sub-faixa", e não
"afirmação do Obj 6 derrubada"* (l.142) [RC-rival].

**Núcleo comum.** As cinco notas compartilham o texto abaixo; a frase específica de cada uma vem
depois, por alvo:

> **Nota datada — 2026-10-09 (T-228; origem OP-878; base RES-T-225 e RC-T-225).** O release
> público `openai/math` (commit `fd4aeeb2`, família 003, manuscrito *The Quasi-Riemann Hypothesis:
> A Zero-Free Half-Plane ℜs > 7/8*) declara provar, sem hipótese condicional, que ζ(s) e toda
> L-função de Dirichlet não têm zero em ℜs > 7/8 (Teorema 1.1: *"has no zero in ℜs > 7/8."*
> [LIDO — excerto de 003a: §1–§2 + referências + janelas, l.102]). Estado de verificação
> declarado em 2026-10-09: os dois enunciados-alvo (ζ e Dirichlet, 7/8) constam de `main_results`
> do catálogo Lean do release; o catálogo declara `review: status: unchecked` e não declara
> `sorry_count` para elas (não declarado incompleto não é o mesmo que declarado sem `sorry`); o Lean
> não foi compilado nem verificado por este projeto; nenhuma revisão externa declarada. O manuscrito não afirma a Hipótese de Riemann (l.109). {FRASE ESPECÍFICA}
> Esta nota não retrata nem enfraquece nenhuma implicação condicional deste texto (RC-T-225 A2:
> superado só na sub-faixa σ > 7/8; a faixa 1/2 < σ ≤ 7/8 fica exatamente como está). Tudo acima
> é condicional à correção do manuscrito, que o projeto não julgou. Registro histórico: o texto
> acima desta nota não foi alterado.

### 4.1 A1 — Objetivo 6 do README do brain (`brain-README.md:83`)

Trecho-alvo: *impede um "Falso Zero" na reta não-crítica ($\sigma > 1/2$)* [A1-a]… *Isto é um
framework **condicional**.* [A1-b]

{FRASE ESPECÍFICA}: *Para este texto: a exclusão de um "Falso Zero" com σ > 1/2, apresentada
como framework condicional, passa a ter, na sub-faixa σ > 7/8, declaração incondicional de fonte
externa.*

**Onde aplicar: não há superfície viva.** O que foi medido na etapa 0 (instruções §3, A1):

- `legacy/brain/README.md` saiu com `legacy/` em 2026-08-26.
- Não é origem declarada em `propriedade.md`.
  - Busca: `busca-literal.js`, termo `brain/README.md`, sobre `propriedade.md` e
    `fontes-legadas/`. Deu 8 hits, todos citações em prosa e nenhum em `propriedade.md`
    (`tabelas/busca-propriedade-brain-readme.json`).
  - Motor: ripgrep 14.1.1 pela rota do harness. Denominador: 705 arquivos, 65 ilegíveis [relato: campos `motor_versao`, `arquivos_varridos` e `arquivos_ilegiveis` do json].
  - Controle positivo da mesma consulta: os hits em `fontes-legadas/README.md`.
- As duas cópias no disco não aceitam escrita:
  - `fontes-t225/git/brain-README.md` é só leitura nesta ordem, com o defeito `OP-881` aberto;
  - o bundle congelado de T-044 é imutável.
- Varredura de `Falso Zero` sobre `fontes-legadas`, `artigos`, `research/linhagens` e
  `fontes-t225/git` (1875 arquivos, 82 ilegíveis [relato: campos `arquivos_varridos` e `arquivos_ilegiveis` de `busca-falso-zero.json`]): só a cópia de git e o `pt/main.tex:77`
  (`tabelas/busca-falso-zero.json`).

**Recomendação ao integrador.** Não aplicar em nenhuma das duas cópias. O texto da nota fica
registrado como **relação**, no lugar em que `OP-878` for encerrada (motivo do encerramento ou
seção Decisão), com ponteiro para este §4.1. É a forma "overlay/relação" que `FONTES-E-ESCRITA.md`
§2 admite para o legado quando não há documento onde ancorar. A falta de superfície para o texto
dos objetivos vai como proposta (§7, proposta 1). Não decido aqui onde esse texto deve viver.

### 4.2 A2 — `paper_primorial_dilation.md:14`

Trecho-alvo: *é geometricamente proibida pela estrutura matricial do Teorema do Resto Chinês
(CRT).* [A2]. O resumo do mesmo arquivo (l.5) diz *"Estabelecemos um Teorema Condicional"*
[A2-abs].

{FRASE ESPECÍFICA}: *Para este texto: a proibição de um zero com σ > 1/2 é aqui consequência do
Teorema Condicional do resumo; na sub-faixa σ > 7/8 a ausência de zeros passa a ter declaração
incondicional de fonte externa, independente da condição conjectural deste artigo.*

**Onde aplicar.** No arquivo
`artigos/_outros-do-legado/brain/objetivos/obj_6_riemann_hypothesis/analises/paper_primorial_dilation.md`,
entre a l.14 e a l.15. A l.15 está em branco e a l.16 é `---`; as duas foram conferidas por
igualdade exata em `verifica-trechos.js`.

- Operação: acrescentar uma linha em branco e o bloco de citação (núcleo + frase), sem alterar
  nenhuma linha existente.
- Base: `artigos/` é "nascido neste repositório", fora do ledger de migração. A superfície é o
  próprio arquivo (instruções §3, A2).
- Ressalva: `artigos/` não aparece na tabela de `FONTES-E-ESCRITA.md` §2, e o arquivo não tem
  `.log.md`. O motivo vai no evento de integração (proposta 3).

### 4.3 A3 — `artigo_final_primorial_dilation.md:230` e A5 — `teoria_rh/RESUMO.md:62`

Trechos-alvo:

- A3: *é satisfeita $\forall N$ **se e só se** $\sigma \leq 1/2$.* [A3].
- A5: *provar que CRT/IE restringe variância mais que Vinogradov-Korobov* [A5].

{FRASE ESPECÍFICA} de A3: *Para este texto: a desigualdade $N^\sigma \le \sqrt N \ln N$ continua
caracterizando σ ≤ 1/2 como está escrito; o que muda é que a ausência de zeros com σ > 7/8 deixa
de depender deste argumento, segundo a fonte externa.*

{FRASE ESPECÍFICA} de A5: *Para este texto: o item 7 toma Vinogradov–Korobov como o termo a
superar. O manuscrito 003 diz das regiões livres de zeros clássicas para L-funções de Hecke que
elas "approach the line ℜs = 1" e não dão exclusão uniforme num semiplano fixo (003a, l.93); que a
região de Vinogradov–Korobov para ζ tem essa mesma forma é leitura do projeto, não frase de 003.
O release declara o semiplano fixo ℜs > 7/8 (l.102). Se 003 estiver correto, Vinogradov–Korobov deixa de ser o termo de comparação
do estado da arte, e quem retomar o item 7 precisa reescrever a meta contra 7/8. Esta nota não
reescreve o item.* [M-093] [M-102]

A frase sobre Vinogradov–Korobov entra só em A5. Uma varredura de `Vinogradov` e `Korobov` nos cinco arquivos-alvo congelados (`busca-literal.js`, ripgrep 14.1.1, 5 arquivos, 0 ilegíveis, 3 hits; `tabelas/busca-vk-alvos.json`) acha o termo como comparação só em `RESUMO.md:62`. O outro hit é uma entrada de bibliografia, `paper_primorial_dilation.md:228` (Vinogradov 1965, hipótese de densidade), que não é termo de comparação.

**Onde aplicar.** As duas entidades estão na fase `validada` (`PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION`,
`propriedade.md` l.253; `PSQ-TEORIA-RH-RESUMO`, l.251). O legado continua autoritativo e
`fontes-legadas/` não se edita. O overlay vai na **cópia preparada em `research/linhagens/psq/`**,
como bloco de citação de cabeçalho. A estrutura foi medida na etapa 0 (instruções §3, A3 e A5):

| alvo | arquivo de aplicação | inserir | frase-alvo no corpo verbatim | histórico |
|---|---|---|---|---|
| A3 | `research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md` | depois do bloco de cabeçalho (l.10–29) e antes do `---` da l.31: linha `>` em branco e o núcleo + frase, prefixados com `> ` | l.261 (= l.230 da origem) | nova linha em `PSQ-artigo-final-primorial-dilation.log.md`, motivo "nota datada T-228/OP-878: σ > 7/8 declarada incondicional por openai/math 003; overlay, sem reescrita" |
| A5 | `research/linhagens/psq/PSQ-teoria-rh-resumo.md` | idem (cabeçalho l.10–29, `---` na l.31) | l.93 (= l.62 da origem) | linha #3 em `PSQ-teoria-rh-resumo.log.md`, mesmo motivo mais "troca do termo de comparação VK" |

O precedente de forma é o bloco "Classificação proposta", inserido no mesmo cabeçalho em
2026-08-31 pelo arquiteto, por ordem do dono (instruções §3).

**Limite que o integrador precisa resolver.** O integrador escreve em `research/linhagens/` por
`preparar-linhagem.js aplicar` (`revisor-integrador.md` §1-bis). Essa ferramenta **recusa**
destino existente (*"destino ja existe ... nada foi movido"*, instruções §3). Não há rota de
ferramenta para overlay em documento preparado que já existe. As duas saídas:

- (a) o integrador aplica por edição direta, que é o caminho do precedente de 2026-08-31, se
  julgar que a ordem do dono cobre isso;
- (b) registra A3 e A5 como relação em `OP-878`, como em A1, e o defeito segue como proposta 2.

Não escolho entre as duas: é ato de integração, e não meu.

### 4.4 A4 — `artigos/05_riemann_geometric_constraint/en/main.tex:99`

Trecho-alvo: o teorema `\begin{thm}[Geometric Contradiction --- Conditional on $C_k = O(k)$]`
(l.97) [A4-thm], que diz *"no non-trivial zero $\rho_0$ can exist with $\text{Re}(\rho_0) >
1/2$."* (l.99) [A4].

**Onde aplicar.** No mesmo arquivo, entre a l.100 (`\end{thm}`) e a l.101 (`\begin{proof}`),
conferidas por igualdade exata. O regime é o mesmo de A2: nascido no repositório, superfície é o
arquivo, sem `.log.md`. A nota vai em inglês, como o artigo, e fica visível no PDF, porque o
motivo de `OP-878` é o texto que for a público. Bloco pronto:

```latex
% --- nota datada T-228 / OP-878 (2026-10-09); acrescimo, nada acima foi alterado ---
\noindent\emph{Dated note (2026-10-09; T-228, from OP-878).} The public release
\texttt{openai/math} (commit \texttt{fd4aeeb2}, family 003, ``The Quasi-Riemann Hypothesis:
A Zero-Free Half-Plane $\mathrm{Re}(s) > 7/8$'') states an unconditional proof that $\zeta(s)$
and every Dirichlet $L$-function have no zero with $\mathrm{Re}(s) > 7/8$; its Theorem~1.1 reads
``has no zero in $\Re s > 7/8$.'' [read: excerpt of 003a, \S1--\S2 + references + keyword
windows, line 102; not the full text]. Declared verification status on 2026-10-09: Lean
formalizations of the two target statements are listed among the release's main results; the
catalogue's review status is ``unchecked'' and it declares no sorry count for them; the Lean was
not compiled or checked by this project; no external review is declared. The manuscript does not claim the Riemann hypothesis. For this
theorem: in the sub-range $\mathrm{Re}(\rho_0) > 7/8$ the exclusion no longer depends on the
conditional hypothesis above, according to that external source; for
$1/2 < \mathrm{Re}(\rho_0) \le 7/8$ nothing changes. This note does not retract or weaken the
conditional implication stated in Theorem~\ref{thm:collapse}, and everything in it is
conditional on the correctness of the cited manuscript, which this project has not assessed.
\par
% --- fim da nota datada T-228 ---
```

A citação no bloco é o trecho verbatim *"has no zero in ℜs > 7/8."* (`003a.excerto:102`) [M-102], transliterado para LaTeX (`ℜs` vira `\Re s` em modo matemático). O marcador `[read: excerpt ...]` é a forma em inglês de `[LIDO — excerto de 003a: §1–§2 + referências + janelas, l.102]`.

Fora do objetivo: `pt/main.tex` tem o teorema correspondente na l.97, e a l.77 tem `Falso Zero`
(instruções §3, A4). Vai como proposta 4.

## 5. Limitações

- **Corpo lido de 003a.** É excerto (§1–§2, referências e janelas), não o texto completo. As
  notas citam só o Teorema 1.1, l.93 e l.109, todas dentro do excerto.
- **Lean.** Não foi compilado. "Declarado" é o que o release diz.
- **"Não refutado".** Vale para três arquivos do release e um padrão de seis palavras (§3). Não
  cobre comentários públicos fora do repositório `openai/math`, que esta tarefa não buscou.
- **A1.** Fica sem aplicação física até alguém decidir onde vivem os textos dos objetivos.
- **A3 e A5.** Dependem da escolha (a) ou (b) do integrador (§4.3).
- **Atribuição da frase sobre CRT.** RES-T-225 lê que 003 vem "por método que não usa CRT". Essa
  frase não entrou nas notas, porque o bundle desta tarefa não tem o trecho do manuscrito que a
  sustente.

## 6. Como regenerar

- Etapa 0, com rede: as instruções §2 têm os `curl`. Depois:
  `node research/tarefas/T-228/outbox/codigo/conferir-oam.js <dir-dos-downloads>`. A saída
  esperada começa com `main=fd4aeeb2...; comparados 9, iguais 9`.
- Etapa 1, sem rede:
  - `node research/tarefas/T-228/outbox/codigo/verif-bundle.js` deve dar `conferem 64`;
  - `node research/tarefas/T-228/outbox/codigo/verifica-trechos.js` deve dar `trechos: 36;
    ausentes: 0` e terminar com código 0.

**Nota sobre `conferir-oam.js`.** A cópia congelada no bundle (sha256 `f1776fd8…`) é a versão da etapa 0. A versão da outbox (sha256 `51284578…`) só embrulha o mesmo corpo em `main()`, com `module.exports` e `require.main === module`, porque o portão `CODIGO_SEM_INTERFACE` de `tarefas.js` exige isso. Rodada de novo sobre os mesmos downloads, ela regenerou os quatro `tabelas/oam-*.txt` byte a byte iguais às cópias do bundle (conferido com `cmp`). Os outros dois scripts receberam o mesmo embrulho, e as saídas, comparadas com `diff`, ficaram idênticas.

## 6-bis. Reentrega (2026-10-10, devolução do evento 000010 e RC-T-228)

- **(1) e RC-T-228 (4):** o bloco LaTeX de A4 passou a trazer o enunciado verbatim do Teorema 1.1, com linha e marcador de profundidade (§4.4).
- **RC-T-228 (2):** o núcleo comum e o bloco de A4 agora dizem que o Lean não foi compilado nem verificado por este projeto. Dizem também que o catálogo não declara `sorry_count` para as duas entradas: "não declarado incompleto" não é "sem sorry".
- **RC-T-228 (3):** em A5, a frase de 003a l.93 fica atribuída a L-funções de Hecke. A ponte para Vinogradov–Korobov aparece marcada como leitura do projeto.
- Nada mais mudou. O critério de morte, os lugares de aplicação e o estado (`passou`, R1) ficam como estavam. `verifica-trechos.js` foi rodado de novo, com a saída em `tabelas/verifica-trechos.txt`.

## 7. Propostas (em `propostas.md`)

1. **defeito:** o texto dos 6 objetivos (README do brain) não tem superfície viva de escrita.
2. **defeito:** não há rota de ferramenta para overlay datado em documento `preparada`/`validada`
   que já existe.
3. **defeito:** `artigos/` não está na tabela de `FONTES-E-ESCRITA.md` §2, e os arquivos não têm
   `.log.md`.
4. **registro:** aplicar a mesma nota (A4) em `artigos/05_riemann_geometric_constraint/pt/main.tex`
   (l.97).

## 8. Transferência

**A estrutura abstrata se aplica a outra frente? Sim.** A estrutura é esta: um resultado externo
declarado supera uma sub-faixa de uma afirmação condicional do projeto, e a resposta é uma nota
datada, sem retratação, no lugar que a norma de escrita autoriza.

- **Frente candidata:** `OP-877`, sobre K_crit ~ 0,43·π(B)² contra openai/021. Lá a relação é
  de contradição como lei assintótica, e não de superação de sub-faixa.
- **Custo:** uma sessão.
- **Risco de falsa analogia:** em 021 a afirmação do projeto não é condicional, e a nota seria
  rebaixamento, não overlay neutro.
