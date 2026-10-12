---
id: RES-T-233
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-233
ator: cientifico-T233-s1
bundle_id: bundle:02abb42e-cd29-42c0-9749-39065f0126df
criado_em: 2026-10-11
atualizado_em: 2026-10-12
---

# RES-T-233 — Notas datadas para OP-894 (preprint 09) e OP-895 (F-03 e C-081), com o lugar exato de aplicação de cada uma

**Estado de execução: `passou`.** O critério de morte pré-registrado não disparou (§2). Rigor
alcançado: **R1**: é um registro com trechos conferidos verbatim; nada foi medido além de
presença de texto. `passou` não quer dizer que `openai/math` 003a esteja correto, nem que
Graham–Ringrose tenha sido lido: as notas abaixo são condicionais a 003a e carregam a ressalva
de que a perna Graham–Ringrose do projeto segue contestada (`OP-209`, `OP-333`).

**Esta entrega não aplica nada.** As notas saem prontas, com o lugar exato de cada uma. Quem
aplica é o `revisor-integrador`, depois da barra de `AGENTS.md` §2.5.

As hipóteses de fundo são de Guilherme Farias Lima (via `OP-105`/`OP-106` para `ω = O(log p)`
falso por citação, via `OP-879` para o Corolário 1.2); `OP-894` e `OP-895` as aplicam a superfícies
que ainda não as carregam.

**Predição** (escrita depois de ler as células-alvo na etapa 0, então não serve de teste): nenhum
dos alvos tem aviso nem anotação. O que o teste mede é se isso se mantém numa busca com controle
e numa leitura das regiões-alvo fora do instrumento.

## 1. Bundle e aceite

- Bundle `bundle:02abb42e-cd29-42c0-9749-39065f0126df`, `totalBytes` 823548, teto 1000000
  (`bundle/prova-contexto.md`, "Contabilidade do teto") [relato: linha `totalBytes comparado ao teto` de `bundle/prova-contexto.md`, impressa por `grep -n totalBytes` na etapa 1].
- Aceite: `node research/tarefas/T-233/outbox/codigo/verif-bundle.js` deu
  `65 linhas; conferem 65; divergem/ausentes 0` (`tabelas/verif-bundle.txt`).
- Trechos e criterio de morte: `node research/tarefas/T-233/outbox/codigo/verifica-trechos.js`
  (`tabelas/verifica-trechos.txt`; sai com código 0):
  - `trechos: 31; ausentes: 0`: cada trecho citado abaixo foi conferido com
    `String.prototype.includes` na **linha declarada** do arquivo congelado;
  - `linhas estruturais: 8; divergentes: 0`: as linhas de inserção (§4) conferem por igualdade
    exata (a linha em branco é de fato vazia; o fim do parágrafo e o fim do ambiente são os
    declarados);
  - controle negativo: o trecho fabricado `Corollary 1.2. n(p) <= log p` dá 0 linhas em 003a.
- Toda citação abaixo leva o identificador do trecho (`[A-285]` etc.) entre colchetes, o mesmo de
  `verifica-trechos.js`. As linhas são as dos arquivos congelados em `bundle/arquivos/`.

## 2. Critério de morte, aplicado como escrito

> a tarefa falha se o preprint 09 ja trouxer aviso sobre omega = O(log p) ser falso, ou se
> F-03/C-081 ja trouxer a anotacao do Corolario 1.2, medido por busca com controle positivo

**Motor:** `busca-literal.js` (cópia do bundle), motor `rg-harness`: não há binário `rg`; é uma função de shell que reinvoca `claude.exe` com `ARGV0=rg`, e o ripgrep que responde é o embutido nele, versão 14.1.1 [relato: campos `motor_versao` e `motor_porque` do json de busca de T-228 e `motor_versao` impresso por `verifica-trechos.js`]; rota frágil, versionada pelo harness
(`tabelas/verifica-trechos.txt`). **Denominador:** 1 arquivo por varredura, 0 ilegíveis, em cada
uma das três (preprint `.tex`; `REGISTRY.md` inteiro; dossiê `C-081`). A cópia preparada
`SRC-BRAIN-REGISTRY.md` não está no bundle (exclusão por dual-write): o resultado dela é o da
etapa 0 (`tabelas/busca-src-brain-registry-etapa0.json`, 1 arquivo, 0 ilegíveis, motor node
v26.7.0; 2 hits, l.179 e l.192, em células de C-112 e C-109).

| varredura (sem caixa) | termos | hits | controle positivo, mesmo arquivo e motor |
|---|---|---|---|
| preprint 09 `.tex` | `Ringrose`, `n(p)`, `nonresidue`, `non-residue`, `OP-106`, `OP-894`, `T-233`, `contested`, `false by`, `disproved`, `retract`, `Dated note`, `polylog`, `Ankeny`, `Burgess`, `registry` (16) | só `non-residue`, l.125 (`replacing "quadratic residue" by "non-residue" yields an isomorphic`, a autocomplementaridade, alheia ao tema) | `Hanson` -> l.968 |
| `REGISTRY.md` inteiro | `003a`, `openai`, `Ankeny`, `Corolário 1.2`, `Cor. 1.2`, `Corollary`, `C(log p)`, `(log p)^A`, `Vinogradov`, `n(p) ≤`, `n(p) <=`, `incondicional`, `Rodosski` (13) | só `incondicional`, l.155 (célula de C-109, `F–M Thm 1.2 dá, incondicionalmente...`, alheia) | `Graham–Ringrose` -> l.30 e l.130 |
| dossiê `C-081` | os mesmos 13 | zero | `Graham–Ringrose` -> l.40 e l.46 |

**Tentativa de refutar o zero fora do instrumento** (o instrumento só vê as palavras buscadas):

1. **Células-alvo lidas por inteiro.** `verifica-trechos.js` imprime toda ocorrência de `n(p)` e de
   `polylog` com contexto, em `REGISTRY.md` l.30 e l.130. A l.30 (340 caracteres) tem **1**
   `n(p)` (`ω ≥ n(p)`) e **1** `polylog` (`O alvo vivo é ω(P_p) = O(polylog p)`). A l.130 (1304
   caracteres [relato: `comprimento` impresso por `verifica-trechos.js`]) tem **4** `n(p)`: dois dentro de `ω₀/ln(p)`, um em `ω(P_p) ≥ n(p)` e um em
   `n(p)=Ω(log p·log log log p)`; e **1** `polylog` (`Sobrevive intacta a conjectura ω =
   O(polylog p)`). Nenhuma das duas diz que `n(p)` tem cota **superior**, nem cita 003a, nem
   `openai/math`, nem Ankeny. Leitura direta confirma o que a varredura diz.
2. **Aviso em prosa no preprint.** Nas janelas l.140-150 e l.850-865 do `.tex`, lidas na etapa 1
   (`verifica-trechos.js` as imprime com a lista de palavras de ressalva `however|but|although|
   caveat|note that|conjectur|unproven|open`): **0** linhas com ressalva. O texto da l.142-147
   ("This spectral gap forces the clique number to be close to $2\log_2 p$") e o da l.855-858
   ("Conditional (assuming $\omega(P_p) = O(\log p)$)") não trazem qualificação
   [T1-forces] [T1-146] [T2-857] [T2-858].
3. **A hipótese oposta também falha:** a perna "o dossiê já cobre o aviso de falsidade" é
   verdadeira para o **dossiê**, não para o preprint. O dossiê `C-081` l.46 já diz *"O rótulo
   `ω = O(log p)` é falso por citação (Graham–Ringrose, via ω ≥ n(p))."* [D-lim] e *"Retratação
   não executada"* [D-ret]. Isso é para a OP-894 irrelevante (o alvo é o preprint) e para a OP-895
   é só o aviso de falsidade, não a anotação do Corolário 1.2.

**Limite do zero:** é "zero hits para estas consultas, nestes arquivos". O controle prova que o
instrumento lia; não prova que uma anotação escrita com outras palavras seria pega. A leitura
(1)-(2) cobre exatamente esse ponto para as quatro regiões-alvo. Fora delas não há afirmação.

**O critério não disparou.** Estado: `passou`.

## 3. Estado de openai/math na data

Etapa 0, com rede (`tabelas/oam-commit-2026-10-11.txt`): `curl` da API do GitHub em
2026-10-11T21:30Z, HTTP 200; `main = fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb`, o mesmo commit em
que T-225 congelou `fontes-t225/openai-math/` e que T-228 reconferiu em 2026-10-09
(`main_igual_ao_de_T-225: SIM`). Nada além do JSON do commit foi baixado. Por isso as cópias
congeladas valem como estado de 2026-10-11. Não foi reconferido arquivo a arquivo (só o commit):
um commit igual implica conteúdo igual no repositório.

## 4. As quatro notas e onde cada uma se aplica

Norma: `FONTES-E-ESCRITA.md` §2. Legado: "sem reescrita; apenas overlay/relação". Registro
canônico: escrito pelo `revisor-integrador`. Nenhuma nota toca `fontes-legadas/`. Nenhuma nota
retrata implicação: a implicação condicional do preprint fica de pé, e `ω = O(log p)` segue
registrado como falso **por citação**, com a ressalva da perna contestada.

### 4.1 N1 — preprint 09, l.145-147 (`OP-894`)

**Trecho-alvo** [T1-forces] [T1-146]: *"essentially the Weil bound.  This spectral gap forces the
clique number"* / *"to be close to $2\log_2 p$, the value expected of a random graph of the"* /
*"same density."* (l.145-147).

**Onde aplicar.** Em `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex`, entre a
l.147 (`same density.`) e a l.148 (linha em branco), que antecede `\subsection{Our contribution}`
(l.149). Conferido por igualdade exata (`E-tex-147`, `E-tex-148`, `E-tex-149`). Operação:
acrescentar uma linha em branco e o bloco abaixo, sem alterar linha existente.

**Regime de escrita.** `artigos/` é nascido neste repositório: fora do ledger de migração; a
superfície é o próprio arquivo, que não tem `.log.md` (mesmo regime de A2/A4 de T-228, cuja
`RES-T-228` §4.2 e §4.4 estão no bundle). O motivo vai no evento de integração. O `.pdf` ao lado
só muda se recompilado, e isso é do dono.

**Língua:** inglês, como o artigo; ASCII, como o arquivo (o arquivo é ASCII: `file` diz
`ASCII text`, e `grep -c` de CR deu 0).

```latex
% --- nota datada T-233 / OP-894 (2026-10-11); acrescimo, nada acima foi alterado ---
\noindent\emph{Internal dated note (2026-10-11; T-233, from OP-894); the preprint is on hold, so remove or rewrite this note before any submission.} The last sentence above, that the
spectral gap ``forces the clique number to be close to $2\log_2 p$,'' implies
$\omega(P_p) = O(\log p)$. The project's registry records that bound as false by citation. The
chain is $\omega(P_p) \ge n(p)$, where $n(p)$ is the least positive quadratic nonresidue (the
registry reports no violation on 116 primes), together with the Graham--Ringrose lower bound
$n(p) = \Omega(\log p\,\log\log\log p)$ for infinitely many $p$. Two caveats, both from the
same registry: the Graham--Ringrose step is cited and was never read in the source by this
project, so that leg is recorded as contested and not as an executed retraction; and the
best proved upper bound for $\omega(P_p)$ that the project's notes cite is
$\sqrt{p/2}\,(1+o(1))$ (Hanson--Petridis~\cite{HP2021}; cited, not read). This note does not
alter or retract the sentence above.
\par
% --- fim da nota datada T-233 ---
```

Marcadores de profundidade do bloco: *registry* = `REGISTRY.md` l.30 e l.130 [R-30a] [R-130a]
(lidas); Graham–Ringrose = `[NÃO LIDO — citado por MED-C081 §6 e REGISTRY l.130]`
(`OP-209`, `OP-333`); Hanson–Petridis = `[NÃO LIDO — citado por lab.md l.29]` [LAB-29]; a chave
`HP2021` existe no `.tex` (l.967-968) [T-HP]. A frase *"best proved upper bound ... that the
project's notes cite"* repete `lab.md` l.29 (*"o estado da arte provado é `sqrt(p/2)(1+o(1))`,
Hanson-Petridis 2021"*): é afirmação do lab, não minha.

### 4.2 N2 — preprint 09, l.857 (`OP-894`)

**Trecho-alvo** [T2-857] [T2-858]: *"\item \textbf{Conditional} (assuming $\omega(P_p) =
O(\log p)$):"* e *"the algorithm runs in time $O(p(\log p)^2)$."* (l.857-858), item (ii) da
`prop:complexity` (l.853). O item (i) é incondicional [T2-855].

**Onde aplicar.** No mesmo arquivo, entre a l.860 (`\end{proposition}`) e a l.861 (linha em
branco), que antecede `\begin{remark}` (l.862). Conferido por igualdade exata (`E-tex-860`,
`E-tex-861`, `E-tex-862`). Mesmo regime e mesma língua de N1.

```latex
% --- nota datada T-233 / OP-894 (2026-10-11); acrescimo, nada acima foi alterado ---
\noindent\emph{Internal dated note (2026-10-11; T-233, from OP-894); the preprint is on hold, so remove or rewrite this note before any submission.} Item~(ii) assumes
$\omega(P_p) = O(\log p)$. The project's registry records this hypothesis as false by citation,
by the same chain as in the dated note in the introduction ($\omega(P_p) \ge n(p)$ together with
the Graham--Ringrose bound, the latter cited and never read in the source by this project, so
that leg is recorded as contested and not as an executed retraction). This note does not
retract the implication in item~(ii), which is stated as conditional. It records that, if the
registry is right, the premise does not hold, so no bound follows from this premise: an implication with a false premise is vacuous, and
this note does not claim that the algorithm fails to run in that time. Item~(i), which is unconditional, is not affected. The weaker hypothesis
$\omega(P_p) = O((\log p)^c)$ for some constant $c$ is recorded by the project as open.
\par
% --- fim da nota datada T-233 ---
```

*"recorded by the project as open"* repete `REGISTRY.md` l.30 (*"O alvo vivo é ω(P_p) =
O(polylog p)"*) e l.130 (*"Sobrevive intacta a conjectura ω = O(polylog p)"*) [R-30b] [R-130b].

### 4.3 N3 — dossiê preparado de C-081 (`OP-895`, célula `REGISTRY.md` l.130)

**Entidade:** `C-081` (fase `preparada`, `propriedade.md` l.138 [relato: instruções §3, N3]);
origem autoritativa `fontes-legadas/brain/REGISTRY.md` l.130, que não se edita.

**Onde inserir.** Em `research/evidencias/brain/C-081/evidencia.md`, uma nova seção de nível 2
entre o fim do parágrafo `⚠️ **O número transcrito não regenera.**` (l.46, que termina em
*"**Retratação não executada** — pendente do rito de `AGENTS.md §2.5` por [[...OP-105...]]."*) e
`## Proveniência e reprodução` (l.48). As l.47 e l.49 são linhas em branco (`E-dos-47`,
`E-dos-49`). `atualizado_em` do front matter passa a `2026-10-11`; nenhum outro campo muda
(`estado_epistemico`, `rigor`, `legado_status` ficam). O modelo é a seção 3 de
`research/tarefas/T-227/outbox/nota-datada.md` (overlay da célula de C-020).

**Texto:**

```markdown
## Nota datada 2026-10-11 — a cota superior de n(p) e a rota ω ≥ n(p) (T-233)

`T-233`, origem `OP-895`, base `RES-T-229` e `RC-T-229`. Não toca o claim C-081, nem
`estado_epistemico`, `rigor` ou `legado_status`, nem a retratação pendente de `OP-105`: só
registra o que a cadeia `ω(P_p) ≥ n(p)` citada na célula (`REGISTRY.md:130`) pode e não pode
render, depois de `openai/math` 003a.

- **O que 003a declara, condicional à sua correção.** *"Corollary 1.2. There are absolute
  constants A, C > 0 such that, for every odd prime p, the least positive quadratic nonresidue
  n(p) satisfies n(p) ≤ C(log p)A."* [LIDO — excerto de 003a, §1, l.285-288; a prova do
  corolário, l.295-300, também lida; os resultados de Bhargava–Ivanyos–Mittal–Saxena que ela
  invoca NÃO foram lidos] (`(log p)A` é o expoente `A` achatado pela extração de texto; a
  prova dá "for example with A = 32", l.299).
- **Consequência para a rota.** Se o corolário vale, a cota inferior `ω(P_p) ≥ n(p)` nunca
  passa de `C(log p)^A`. Logo a rota do segmento inicial **nunca refuta** `ω = O(polylog p)`, o
  alvo vivo que a célula e `F-03` declaram intocado. Antes desta nota, a célula dizia que a
  conjectura "sobrevive intacta"; para essa rota passa a haver uma razão (condicional a 003a)
  além da ausência de refutação.
- **O que a nota NÃO faz.** (a) Não muda que `ω = O(log p)` está registrado como falso por
  citação: a cota superior de 003a e Graham–Ringrose (`n(p) = Ω(log p·log log log p)` para
  infinitos `p`) coexistem, pois com `A ≥ 2` vale `log log log p ≤ (log p)^(A-1)` a partir de
  algum `p` (`RES-T-229` §2.1). A perna Graham–Ringrose segue contestada, nunca lida
  (`OP-209`, `OP-333`). (b) Não limita `ω(P_p)` por cima: cota superior de uma cota
  inferior não limita `ω`; `MED-C081` §9 tem `ω(P_853) = 13` com `n(853) = 2`
  (`RES-T-229` §2.2).
- **Sob GRH, a mesma conclusão já valia.** `RC-T-229` A2: a cota de Ankeny sob GRH,
  `n(p) = O(log² p)`, dá a mesma consequência para a rota `ω ≥ n(p)` [NÃO LIDO — conhecimento
  geral do revisor; nem Ankeny nem Bach estão no bundle de T-229]. O que 003a acrescenta, se
  correto, é torná-la **incondicional**, não criá-la. O próprio 003a chama estas
  consequências de clássicas (*"the following classical consequences unconditional"*, l.282) e
  o companheiro 003b atribui a passagem do semiplano livre de zeros a `n(p)` polilogarítmico
  ao *"method originating with Rodosskiĭ [42], in the form recorded in [33, Theorem 13.12]"*
  (l.81-82), com [33] = Montgomery–Vaughan [LIDO — excerto de 003b, §1, l.80-84]. O release atribui a passagem a Rodosskiĭ; o que ele apresenta como
  novo é o semiplano livre de zeros (Teorema 1.1). Que só isso seja novo é leitura do projeto, não frase de 003b.
- **Estado de verificação em 2026-10-11.** `lean-docs/003.md` l.12: *"The paper's later
  applications are not included."* O catálogo declara `review: status: unchecked`
  (l.26), e `README-openai-math.md` l.7 e l.9 dizem que a coleção tem resultados "at different
  stages of verification" e que alguns não formalizados "could have issues". O Corolário 1.2
  não está formalizado em Lean. Esta nota não julga se 003a está correto, e nenhum Lean foi
  compilado por este projeto.
- **Se o corolário for retirado ou contestado pelos autores, esta nota cai.** `main` de
  `openai/math` = `fd4aeeb2` em 2026-10-11.
```

**Entrada de histórico** (acrescentar em `research/evidencias/brain/C-081/evidencia.log.md`, que
hoje tem 7 entradas, a última de 2026-08-31; o `digest_depois` é calculado por quem aplica):

```markdown
| 8 | 2026-10-11 | revisor-integrador | T-233 (OP-895, RC-T-229) | extensao | a celula do legado (REGISTRY:130) apoia a conjectura polilog na cadeia omega >= n(p) sem dizer que, condicional a openai/math 003a (Corolario 1.2, n(p) <= C (log p)^A), essa rota nunca refuta omega = O(polylog p); secao nova registra isso com a ressalva de RC-T-229 A2 (sob GRH, Ankeny ja dava a conclusao; 003a a torna incondicional), o estado de verificacao (Corolario fora do Lean, review unchecked) e que o falso por citacao de O(log p) e a perna contestada de Graham-Ringrose nao mudam; claim C-081, estado, tipo, rigor e legado_* intocados | <calcular> |
```

### 4.4 N4 — cópia preparada de `SRC-BRAIN-REGISTRY` (`OP-895`, F-03 e C-081)

**Entidade:** `SRC-BRAIN-REGISTRY` (fase `preparada`). `F-03` é uma **seção** do `REGISTRY`
(l.30 da origem, "Próximos passos"), não um claim: não tem dossiê. A superfície é a cópia
preparada `research/linhagens/src/SRC-BRAIN-REGISTRY.md`, **que não está no bundle** (incluí-la
junto da ponta autoritativa seria dual-write, papel §0.1). A estrutura vem da medição da etapa
0 [relato: instruções §3, N4; sha256 do arquivo `69e7ff03...`; **não reconferida na etapa 1**, por
isso o integrador confere antes de aplicar]: front matter l.1-8; bloco de citação de cabeçalho
l.10-34 (a última linha começa por `> - **verificação pendente:** documento de referência/compilação`);
l.35 em branco; `---` na l.36; `### F-03` na l.63; a linha "Próximos passos" na l.67 (= l.30 + 37);
a célula de C-081 na l.167 (= l.130 + 37). Histórico `SRC-BRAIN-REGISTRY.log.md` (sha256
`b291fa0b...`), última entrada #2, 2026-08-31.

**Onde inserir.** Rota (a) de `RES-T-228` §4.3, a adotada por `integrador-T228-s2` em T-228: no
fim do bloco de cabeçalho da cópia preparada, entre a l.34 e a l.35, uma linha `>` em branco e o
bloco abaixo, prefixado por `> `. Nenhuma linha do corpo (l.37 em diante) muda. A escolha entre
esta rota e a rota (b), registrar como relação na `OP-895`, é ato de integração; não escolho.

**Texto** (cada linha com `> `):

```markdown
> **Nota datada 2026-10-11 (T-233; origem OP-895; base RES-T-229 e RC-T-229).** Sobre `F-03`
> ("Próximos passos", corpo l.67) e a célula de `C-081` (corpo l.167). Condicional à correção do
> manuscrito `openai/math` 003a, Corolário 1.2 (*"for every odd prime p, the least positive
> quadratic nonresidue n(p) satisfies n(p) ≤ C(log p)A."* [LIDO — excerto de 003a, §1,
> l.285-288]), a cota inferior `ω(P_p) ≥ n(p)` citada nas duas passagens nunca passa de
> `C(log p)^A`: a rota do segmento inicial **nunca refuta** `ω = O(polylog p)`, o "alvo vivo" de
> `F-03`. Sob GRH a mesma conclusão já valia pela cota de Ankeny, `n(p) = O(log² p)` [NÃO LIDO
> — conhecimento geral do revisor de T-229, RC-T-229 A2]; 003a a torna **incondicional**, não a
> cria, e o release atribui a passagem a Rodosskiĭ / Montgomery–Vaughan [LIDO — excerto de
> 003b, l.80-84]. Estado: o Corolário está fora do Lean (`lean-docs/003.md` l.12; `review:
> status: unchecked`). **Não muda** que `ω = O(log p)` está registrado como falso por citação
> (cota superior e Graham–Ringrose coexistem; a perna Graham–Ringrose segue contestada,
> `OP-209`/`OP-333`) e **não limita** `ω(P_p)` por cima. Detalhe e overlay da célula:
> `research/evidencias/brain/C-081/evidencia.md`. Registro histórico: o texto abaixo desta nota
> não foi alterado.
```

**Entrada de histórico** (acrescentar em `research/linhagens/src/SRC-BRAIN-REGISTRY.log.md`,
que hoje tem 2 entradas):

```markdown
| 3 | 2026-10-11 | revisor-integrador | T-233 (OP-895, RC-T-229) | extensao | F-03 (corpo l.67) e a celula de C-081 (corpo l.167) tratam omega >= n(p) e omega = O(polylog p) sem registrar que, condicional a openai/math 003a Corolario 1.2 (n(p) <= C (log p)^A), a rota do segmento inicial nunca refuta o alvo polilog; nota datada no fim do bloco de cabecalho da copia preparada (rota (a) de RES-T-228 4.3), com a ressalva de RC-T-229 A2 (Ankeny sob GRH; 003a torna incondicional), o estado de verificacao e que o falso por citacao de O(log p) nao muda; nenhuma linha do corpo alterada | <calcular> |
```

## 5. Limitações

- **003a é excerto.** O Corolário 1.2 e sua prova (l.280-300) estão no excerto e foram lidos; o
  texto integral de 003a e as referências [2] (Bhargava–Ivanyos–Mittal–Saxena) e [10] não foram
  lidos nesta tarefa. A varredura de `Ankeny` etc. no integral de 003a é de T-229, não minha.
- **Ankeny, Graham–Ringrose, Hanson–Petridis: nenhum lido.** Entram só como citações com o
  marcador de profundidade de quem as trouxe. A cadeia `ω ≥ n(p)` + Graham–Ringrose (`OP-209`)
  continua dependendo de leitura que ninguém fez.
- **N4: estrutura da cópia preparada não reconferida na etapa 1** (fora do bundle por desenho).
- **Lean não compilado.** "Declarado" é o que o release diz.
- **"Zero hits"** vale para as consultas da §2, nesses arquivos. Não é "o tema não aparece".
- **Escolha de rota em N4** (a) × (b) é do integrador.
- **Numeração de seção do preprint.** O bloco N2 diz "the dated note in the introduction" sem
  número de seção, de propósito: não conferi a numeração compilada.

## 6. Como regenerar

Sem rede (etapa 1), da raiz do repositório:

- `node research/tarefas/T-233/outbox/codigo/verif-bundle.js` deve dar `65 linhas; conferem 65;
  divergem/ausentes 0`;
- `node research/tarefas/T-233/outbox/codigo/verifica-trechos.js` deve dar `trechos: 31;
  ausentes: 0`, `linhas estruturais: 8; divergentes: 0` e `RESULTADO: ok`, com código 0.

Etapa 0 (com rede), o comando da conferência de `main` está na primeira linha de
`tabelas/oam-commit-2026-10-11.txt`.

## 7. Propostas

Nenhuma nova. Os defeitos de superfície que esta entrega reencontra (sem rota de ferramenta para
overlay em documento `preparada` que já existe; `artigos/` fora da tabela de `FONTES-E-ESCRITA.md`
§2 e sem `.log.md`) já foram propostos por T-228 e aceitos (`OP-889..892`, evento de T-228).

## 8. Transferência

**A estrutura abstrata se aplica a outra frente? Sim.** A estrutura é: um resultado externo
condicional limita por cima uma cota que o projeto usa como degrau, e a resposta é uma nota datada
(sem retratação) que diz o que o degrau passa a não poder render, mais a ressalva de que a mesma
conclusão já valia sob uma hipótese clássica. Candidata: qualquer célula do registro que apoie
uma conjectura "intacta" numa rota de cota inferior (custo: uma sessão por célula). Risco de falsa
analogia: aqui a cota superior e a inferior coexistem sem tensão; em outra frente o resultado
externo pode contradizer a afirmação, e a nota seria rebaixamento, não overlay neutro.
