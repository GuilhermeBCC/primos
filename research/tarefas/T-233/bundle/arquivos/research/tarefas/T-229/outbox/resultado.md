---
id: RES-T-229
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-229
ator: cientifico-T229-s1
bundle_id: bundle:a5fe97ae-0ff1-429a-a890-956253c5eeee
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# RES-T-229 — Corolário 1.2 de openai/math 003 (n(p) ≤ C(log p)^A) contra as afirmações do projeto sobre o menor não-resíduo

**Estado de execução: `passou`** — o critério de morte pré-registrado não disparou (§5). Rigor
alcançado: **R1** (leitura de literatura com trechos conferidos verbatim por script; um teste
numérico lateral sobre código do projeto, §6). `passou` não quer dizer que 003a esteja correto:
**toda classificação abaixo é condicional à correção do manuscrito**, que esta tarefa não julga.

A hipótese testada é de Guilherme Farias Lima (via `OP-879`): se o Corolário 1.2 vale, alguma
afirmação do projeto sobre `n(p)` é superada, contradita ou perde precedência.

**O que a evidência sustenta: a hipótese não se confirma.** Nenhuma das 11 afirmações
pré-registradas fica `superada`, `contradita` ou `perde-precedencia`: das 14 classificações da tabela
§3 (13 linhas, A-11 dividida), 7 são `complementada` e 7 `intocada`. A razão é de direção: tudo o que o projeto afirma sobre `n(p)`
é cota **inferior** (de `n(p)` e, via `n(p)`, de `ω(P_p)`), e o Corolário 1.2 é cota **superior**
de `n(p)`.

**Predição** (escrita depois de ler o corolário na etapa 0, então não serve de teste): nada
superado nem contradito; o corolário só limita por cima o que a cadeia `ω ≥ n(p)` pode render.

## 1. O que o manuscrito declara `[LIDO — 003a excerto, §1 Corolário 1.2, l.285-308]`

Enunciado (`Q01`-`Q04`, verbatim, `outbox/tabelas/verifica-trechos.txt`):

> Corollary 1.2. There are absolute constants A, C > 0 such that, for every odd prime p, the
> least positive quadratic nonresidue n(p) satisfies n(p) ≤ C(log p)A.
> In particular, n(p) ≪δ pδ for every δ > 0, proving Vinogradov’s least quadratic nonresidue
> conjecture [26, Conjecture 1.1]. [...] there is a deterministic algorithm, with running time
> polynomial in log p, that returns a square root of a or reports that none exists.

(`(log p)A` é o expoente `A` achatado pelo `pdftotext`.) Prova, em resumo: o semiplano 7/8 do
Teorema 1.1 põe os zeros em `1/16 < ℜs < 15/16` e satisfaz a hipótese weak-GRH de
Bhargava–Ivanyos–Mittal–Saxena [2] com `ϵ = 7/16` (`Q05`); "for example with A = 32" (`Q06`). O
algoritmo varre `2, 3, ...` até um não-resíduo e usa Tonelli–Shanks (`Q07`, `Q08`). O que [2] e
[10] provam não está no bundle: vale **segundo 003a**.

**Atribuição** `[LIDO — 003b excerto, §1, l.81-84]`: o companheiro 003b dá a mesma consequência e a
atribui ao "method originating with Rodosski˘ı [42], in the form recorded in [33, Theorem 13.12]"
(`Q09`), com [33] = Montgomery–Vaughan (`Q10`). Então só o semiplano livre de zeros é novo; a
passagem semiplano → `n(p)` polilogarítmico é clássica segundo o próprio release.

**Estado de verificação.** `lean-docs/003.md` l.12: "The paper's later applications are not
included." (`Q11`). `formalization-extrato.yaml` l.26: `status: unchecked` (`Q12`). O Corolário 1.2
**não** está formalizado, e o release não declara revisão externa.

**Bibliografia de 003a** (lista inteira no excerto): não lista Graham–Ringrose, Burgess, Ankeny nem
Linnik. No **texto integral**, a varredura da montagem dá zero hits para `Graham`, `Ringrose`,
`Burgess`, `Ankeny`, `Linnik`, `Paley` e `clique`, com o controle `Vinogradov` reencontrado
(`portao-t229.md` §4, motor ripgrep 14.1.1, sensível a caixa). É busca por termo, não leitura: uma
palavra hifenizada pelo `pdftotext` escaparia. `Corollary 1.2` aparece uma vez só no integral
(l.420): nenhuma outra seção de 003a o usa.

## 2. Por que a direção decide (demonstração curta, AGENTS.md §2.3)

Sejam (P) `ω(P_p) ≥ n(p)` (projeto: `{0,…,n(p)-1}` é clique), (GR) `n(p) ≥ c·log p·log log log p`
para infinitos `p` (Graham–Ringrose, citado e **nunca lido na fonte**, `OP-333`) e (K) `n(p) ≤
C(log p)^A` para todo `p` ímpar (Corolário 1.2, se correto).

1. **(K) não contradiz (GR).** Com `A ≥ 2`, `log log log p ≤ (log p)^{A-1}` para `p` grande, então
   `c·log p·log log log p ≤ C(log p)^A` a partir de algum `p`. As duas cotas coexistem. Logo a
   conclusão "ω = O(log p) é falso por citação" (P+GR) não muda.
2. **(K) não prova o alvo `ω = O(polylog p)`.** (K) limita `n(p)`, que é cota inferior de `ω`.
   Cota superior de uma cota inferior não limita `ω`: a tabela de `MED-C081` §9 já tem `ω(P_853) =
   13` com `n(853) = 2`.
3. **O que (K) acrescenta.** Por (P), o melhor que a rota do segmento inicial rende é `ω ≥ n(p) ≤
   C(log p)^A`. Então nenhuma refutação de `ω = O(polylog p)` pode vir dessa rota. A afirmação do
   projeto de que a conjectura polilog "sobrevive intacta" (`Q16`) passa a ter, para essa rota, uma
   razão provada (condicional a 003a) além da ausência de refutação.

## 3. Tabela afirmação × Corolário 1.2

A mesma tabela em `tabelas/afirmacao-x-corolario.csv`. Todos os trechos foram conferidos verbatim,
na linha declarada, sobre as cópias de `bundle/arquivos/` (`verifica-trechos.js`: 32 trechos, 0
falhas).

| id | afirmação do projeto (arquivo:linha, trecho) | classe | por quê |
|---|---|---|---|
| A-01 | F-03, `REGISTRY.md:30`: "~~provar bound formal ω(P_p) = O(log p)~~ ⚠️ **enunciado falso por citação** (Graham–Ringrose via ω ≥ n(p))" e "O alvo vivo é ω(P_p) = O(polylog p)" (`Q13`, `Q14`) | complementada | §2.1: o "falso por citação" fica de pé. §2.2: o alvo continua aberto. §2.3: (K) fecha a rota do segmento inicial como meio de refutá-lo |
| A-02 | C-081, `REGISTRY.md:130`: "ω(P_p) ≥ n(p) (segmento inicial é clique, 0 violações em 116 primos)"; "Essa cota é o **estado da arte publicado** para cliques de Paley, não achado do projeto. Sobrevive intacta a conjectura ω = O(polylog p)." (`Q15`, `Q16`) | complementada | a "cota" que a célula chama de estado da arte é a cota **inferior** de GR, e (K) não a melhora nem a nega (§2.1). "Sobrevive intacta" ganha razão para a rota `n(p)` (§2.3). Precedência: a célula já se declara literatura, logo não perde nada |
| A-03a | `MED-C081` §2 l.49: "**0 violações em 116 primos**" (`Q18`) e §9 l.173: "`n(p)` = menor não-resíduo quadrático, a cota inferior da §6." (`Q20`) | intocada | verificação finita (`p ≤ 1493`). (K) tem `A, C` não explicitados ("for example with A = 32", sem `C`), então não é testável em nenhum `p` finito. A coluna `n(p)` (máximo 11 em `p = 1009`, §9) não conflita com nada |
| A-03b | `MED-C081` §6 l.130: "**Precedência: a cadeia acima é literatura, não achado desta medição.**" (`Q19`) | complementada | mesma análise de A-02. A cadeia não é reivindicada como original, então não há precedência a perder |
| A-04 | `n-menor-nao-residuo.js:14`: "// omega(P_p) >= n(p) — a cota inferior usada em MED-C081 secao 2 e secao 6." (`Q21`) | intocada | o script calcula `n(p)` por peneira de resíduos (custo `O(p)`) só para `p ≤ 1493`. A correção dele não depende de (K) |
| A-05 | `ramsey-paley-clique/lab.md:47`: "mais fraca omega(P_p) = O(polylog p) continua INTOCADA" (`Q22`) | complementada | igual a A-01: o encerramento por GR fica de pé, e o lab declara que não persegue o polylog (que segue aberto, §2.2) |
| A-06 | C-076, `REGISTRY.md:125`: "Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p)" (`Q17`); `OP-178:32`: "que `OP-106` mediu **falsa por citação**" (`Q23`) | intocada | a condição é sobre `ω` (e `σ*`), não sobre `n(p)`. (K) não limita `ω` (§2.2) |
| A-07 | `PREPRINT_DRAFT.md:373`: "1. **The Paley Clique Conjecture**: Is $\omega(P_p) = O(\log p)$?"; `:376`: "4. **Burgess improvement**: Can $\sigma^* = O(p^{3/8+\varepsilon})$ be proven using Burgess bounds?" (`Q24`, `Q25`) | intocada | `σ*` é o orçamento de saltos do BacktrackGreedy, não `n(p)`. (K) não toca `ω`. A referência [GR90] do rascunho não está na bibliografia de 003a (§1) |
| A-08 | `preprint_paley_clique_ramsey.tex:146`: "to be close to $2\log_2 p$, the value expected of a random graph of the"; `:857`: "\item \textbf{Conditional} (assuming $\omega(P_p) = O(\log p)$):" (`Q26`, `Q27`) | intocada | o preprint não menciona `n(p)`: a única ocorrência de "non-residue" no portão (l.125) é a autocomplementaridade. Anomalia fora do corolário: as duas linhas repetem o que A-01/A-02 registram como falso por citação (proposta 2) |
| A-09a | `m2_ec_fast.cpp:1`: "// m2_ec_fast.cpp — V9 otimizado: Cornacchia O(log p) + M₂ até 10⁹"; `:21`: "// Find cube root of unity: g^((p-1)/3) where g is non-residue"; `:22`: "i64 g=2; while(powmod(g,(p-1)/2,p)!=p-1)g++;" (`Q28`-`Q30`) | complementada | o laço da l.22 faz `n(p) − 1` testes de Euler que falham antes de parar. Se (K) vale, isso é polinomial em `log p` sem hipótese, mas não `O(log p)`: com (GR), para infinitos `p` o laço faz mais de `c·log p·log log log p` exponenciações. (K) não sustenta o rótulo do cabeçalho, e o rótulo também não é desmentido por (K): é (GR) que o desmente. Anomalia medida na §6 |
| A-09b | `m2_ec_fast.cpp:110`: "i64 z=2;while(powmod(z,(p-1)/2,p)!=p-1)z++;" (Tonelli–Shanks, `Q31`) | complementada | é o algoritmo do próprio Corolário 1.2 (varredura determinística seguida de Tonelli–Shanks, `Q07`). Se (K) vale, ele é polinomial em `log p` sem hipótese. O código não reivindica nem custo nem originalidade |
| A-10 | `OP-333:29`: "Graham-Ringrose nao foi lido na fonte por ninguem desta cadeia." (`Q32`); `OP-209` (mesmo vão) | intocada | 003a não cita Graham–Ringrose (bibliografia inteira, mais zero no integral com controle, §1). 003b cita Rodosskii e Montgomery–Vaughan, que tratam de cota superior. Nada no release fecha o vão de `OP-209` |
| A-11 | `OP-105:55-57`, `OP-106:42-45` (cadeia `ω ≥ n(p)` + GR); `OP-206` (produtor da coluna `n(p)`) | complementada (105, 106) / intocada (206) | 105 e 106 repetem A-02, ver §2. 206 trata de reprodutibilidade, como A-04 |

**Varredura do REGISTRY e das retratações** (`verifica-trechos.js`, regex JavaScript
`n\(p\)|n[aã]o.?res[ií]duo|nonresidue|non-residue|Ringrose|Vinogradov|menor n[aã]o`, sem distinguir
caixa). `REGISTRY.md`: 286 linhas, hits nas l.30, 127 e 130. A l.127 é falso positivo: `n(p)` dentro
de `ln(p)`, em C-078. `RETRACTIONS.md`: 22 linhas, zero hits. O controle positivo (o regex casa a
l.130 do REGISTRY) passou. Ele prova que o instrumento lia o REGISTRY, mas não há controle dentro de
`RETRACTIONS.md`. Portanto vale "zero hits para este regex em 22 linhas", não "nenhuma retratação
toca `n(p)`".

**Afirmações não encontradas.** O portão da montagem (`portao-t229.md` §3: 4418 arquivos, 82
não-UTF-8 ignorados, 8 controles reencontrados) dá zero hits para `Ankeny`, `weak GRH` e `Bhargava`.
`least quadratic` só aparece na referência [GR90] do rascunho e em texto de terceiros
(Kiritchenko et al.). Nenhum desses três zeros tem controle da mesma palavra. Então vale "zero hits
para estas consultas", não "o projeto nunca tratou a conjectura de Vinogradov como aberta".
Tentativa de refutar o zero fora do instrumento: a leitura integral de F-03, C-081, `MED-C081` e
`lab.md` (no bundle) não achou, em prosa, cota superior de `n(p)` tratada como aberta ou como alvo.

## 4. Contagem por classe

`superada` 0 · `contradita` 0 · `perde-precedencia` 0 · `complementada` 7 (A-01, A-02, A-03b, A-05,
A-09a, A-09b, A-11 para OP-105/OP-106) · `intocada` 7 (A-03a, A-04, A-06, A-07, A-08, A-10, A-11 para
OP-206). Contagem feita à mão sobre as 13 linhas da tabela (A-11 recebe duas classes) e conferível
em `tabelas/afirmacao-x-corolario.csv` (`codigo/tabela.js` imprime a contagem). Nenhuma classificação
muda o status canônico de claim algum.

## 5. Critério de morte

Texto (de `tarefa.md`, sem reescrita): *"a tarefa falha se nenhuma afirmacao do projeto sobre n(p)
existir alem de citacao de literatura (Graham-Ringrose em C-081), medido com controle positivo
(fonte: saida do portao de precedencia congelada no bundle)"*.

Medido. Pela operacionalização de `instrucoes.md` §3 (enunciado que usa `n(p)` e não se reduz a
reproduzir GR), passam pelo menos quatro afirmações:

1. a verificação própria `ω ≥ n(p)` em 116 primos (`Q15`, `Q18`);
2. a coluna `n(p)` de `MED-C081` §9 (`Q20`);
3. o produtor `n-menor-nao-residuo.js` (`Q21`);
4. as duas varreduras determinísticas de não-resíduo em `m2_ec_fast.cpp` (`Q30`, `Q31`).

O portão da montagem reencontrou os controles `não-resíduo::MED-C081`, `nao-residuo::lab.md`,
`Graham-Ringrose::C-081/evidencia.md` e `Tonelli::m2_ec_fast.cpp` (`portao-t229.md` §3). **O
critério não disparou.**

Ressalva honesta: o critério mede **existência** de afirmação, não a hipótese. A hipótese
(superada/contradita/perde-precedência) **não** se confirmou (§3).

## 6. Anomalia (papel §7): `cornacchia` de `m2_ec_fast.cpp` quase nunca segue o caminho anunciado

- **Esperado:** o cabeçalho anuncia "Cornacchia O(log p)" (`Q28`). A l.21 pressupõe que `g`
  (o menor não-resíduo **quadrático**, l.22) gera uma raiz cúbica primitiva da unidade.
- **Observado:** a função `cornacchia` foi copiada verbatim da cópia congelada (linhas 1-67, sha256
  `4a367ad3...`), compilada com g++ 15.2.0 `-O2` e rodada sobre os primos `p ≡ 1 (mod 3)`,
  `7 ≤ p ≤ 10^6` (`codigo/a09-gera-cornacchia-verbatim.js`, saída em
  `tabelas/a09-cornacchia-verbatim.txt`, ground truth `π(10^6) = 78498` OK):
  - são **39231** primos;
  - `cornacchia` devolve `false` em **33553** (fração 0,8553, `33553/39231`);
  - em **13042** desses casos `g` é cubo mod `p` (`w = 1`, então `r = 3` e `r² ≢ −3`);
  - os outros **20511** falham por causa não diagnosticada na redução euclidiana.

  Um porte independente em JavaScript (`codigo/a09-cubo-do-nao-residuo.js`, ground truth
  `π(10^6)`, `n(7)`, `n(13)`, `n(73)`, `n(1009)` OK) dá os mesmos 13042 e 20511
  (`tabelas/a09-cubo-do-nao-residuo.txt`). O maior `n(p)` na faixa é 37, em `p = 515761`.
- **Por que é estranho:** quando `cornacchia` falha, o chamador cai em `eisenstein_bf`, que é
  `O(√p)`. Então o custo anunciado vale para cerca de 15% dos primos medidos.
- **O que distingue bug de fenômeno:** a parte "g é cubo" é aritmética: um não-resíduo quadrático é
  cubo com densidade de cerca de 1/3, e a fração medida é 0,3324 (`13042/39231`). Os 20511 restantes
  pedem diagnóstico da redução (não feito). Não foi medido se `eisenstein_bf` acerta. Isto não muda
  a classificação de A-09 frente ao Corolário 1.2. Virou a proposta 1 (`propostas.md`).

## 7. Errata da montagem (bundle congelado, não reescrito)

Na tabela `## Arquivos` de `manifesto-montagem.md`, a finalidade de `EXT-OAM-003b` diz "IK [33, Thm
13.12]". Está errado: [33] em 003b é Montgomery–Vaughan, *Multiplicative Number Theory I* (`Q10`). O
texto de `instrucoes.md` §2 cita certo ("[33, Theorem 13.12]", sem nome). O erro é só de rótulo e
não afeta classificação nenhuma.

## 8. Limitações

- Leitura de **excerto** para 003a e 003b. O corolário e a prova estão inteiros no excerto; o corpo
  das seções 2+ só foi visto pela varredura por termo da montagem.
- [2] BIMS, [10] Galbraith, [33] Montgomery–Vaughan e [42] Rodosskii não foram lidos: o que provam
  vale "segundo 003a/003b".
- Graham–Ringrose continua não lido (`OP-209`). As classificações que o usam (§2.1, A-09a) herdam
  esse vão.
- Afirmação do projeto fora das 8 raízes do portão, ou em arquivo não-UTF-8, não foi vista.

## 9. Transferência

**Sim, com custo baixo e risco declarado.** A estrutura abstrata é "cota superior incondicional de
um parâmetro que o projeto só usa como cota inferior de outro objeto: limita o alcance de uma rota
de refutação, sem decidir o alvo". Frentes candidatas: qualquer uso do projeto em que o menor
não-resíduo ou o menor gerador primitivo seja testemunha inferior. Exemplo: cliques de Paley
generalizados no `LAB-SATO-TATE-VERTICAL-CLIQUES`, cujas cotas inferiores não estão no bundle e por
isso não foram conferidas. Custo: uma leitura do mesmo porte. Risco de falsa analogia: o Corolário
1.2 é sobre o caráter quadrático. Para cliques de ordem `k` vale o análogo para `k`-ésimos
não-resíduos, que 003a não enuncia.
