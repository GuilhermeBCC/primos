---
id: RES-T-234
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-234
ator: cientifico-T234-s1
bundle_id: bundle:416223c3-6d73-4148-9021-c5cdfe6c32ef
criado_em: 2026-10-12
atualizado_em: 2026-10-12
---

# RES-T-234 — Nota datada sobre σ > 7/8 (openai/math 003) para `pt/main.tex` (OP-892)

**Estado de execução: `passou`.** O critério de morte pré-registrado não disparou (§3). Rigor
alcançado: **R1** (registro com trechos conferidos verbatim; nada foi medido além de presença e de
igualdade de linhas). `passou` não quer dizer que o manuscrito 003 esteja correto: a nota é
condicional à correção dele, que esta tarefa não julga.

**Esta entrega não aplica nada.** O bloco sai pronto, com o lugar exato. Quem aplica é o
`revisor-integrador`, depois da barra de `AGENTS.md` §2.5.

A hipótese de fundo, a de que o texto do projeto fica superado na sub-faixa σ > 7/8, é de
Guilherme Farias Lima (via `OP-876`/`OP-878`/`OP-892`). Esta tarefa só a registra.

## 1. Onde aplicar

Arquivo: `artigos/05_riemann_geometric_constraint/pt/main.tex`. Inserir o bloco da §2 **entre a
l.98 (`\end{thm}`) e a l.99 (`\begin{proof}`)**, sem alterar nenhuma linha existente. Comando:
`node research/tarefas/T-234/outbox/codigo/verifica-nota.js`, que confere por igualdade exata as
l.95, 96, 98 e 99 (saída em `tabelas/verifica-nota.txt`, 14 linhas `OK`, `falhas: 0`, sobre
`pt/main.tex` com 147 linhas lidas, cópia congelada com sha256 conferido por `verif-bundle.js`:
52 de 52). Motor: `node` (`includes` e igualdade sobre UTF-8 decodificado), não `grep`.

"l.97" de `OP-892` e de T-228 é a linha do **enunciado** do teorema; o bloco do teorema é
l.95–98. O ponto de inserção é depois do `\end{thm}`, como em `en/main.tex` (T-228, evento 000016).

Regime: o mesmo de A2/A4 de T-228 — `artigos/` é "nascido neste repositório", a superfície é o
arquivo, sem `.log.md`; `artigos/` está fora da tabela de `FONTES-E-ESCRITA.md` §2 (vão aberto em
`OP-891`, não resolvido aqui).

- Eventos de T-228 citados (000010 = devolucao `em_conformidade`->`devolvida` por integrador-T228-s1; 000016 = `em_conformidade`->`concluida` por integrador-T228-s2): conferidos lendo as copias congeladas em `bundle/arquivos/research/tarefas/T-228/eventos/` (`ls` + `sed -n 1,25p` filtrado por `estado_anterior|estado_destino|ator|motivo`).

## 2. Bloco LaTeX pronto

```latex
% --- nota datada T-234 / OP-892 (2026-10-11); acrescimo, nada acima foi alterado ---
\noindent\emph{Nota datada (2026-10-11; T-234, de OP-892).} A versão pública
\texttt{openai/math} (commit \texttt{fd4aeeb2}, família 003, ``The Quasi-Riemann Hypothesis:
A Zero-Free Half-Plane $\mathrm{Re}(s) > 7/8$'') declara uma prova incondicional de que
$\zeta(s)$ e toda função $L$ de Dirichlet não têm zero com $\mathrm{Re}(s) > 7/8$. O Teorema~1.1
do manuscrito, no original: ``Every finite-order Hecke $L$-function over
$F = \mathbb{Q}(\sqrt{-3})$ has no zero in $\Re s > 7/8$. The same holds for every Dirichlet
$L$-function, including $\zeta(s)$. A pole at $s = 1$ for a principal character is allowed.''
[LIDO --- excerto de 003a: \S1--\S2, referências e janelas de palavras-chave, linhas 102--104;
não o texto completo; símbolos transliterados para LaTeX]. O mesmo manuscrito declara que o
teorema não estabelece a hipótese de Riemann (``The Riemann hypothesis remains open [5].'',
linha 110 do excerto). Estado de verificação declarado em 2026-10-09: as formalizações em Lean
dos dois enunciados-alvo constam entre os resultados principais da versão; o catálogo registra
o estado de revisão como ``unchecked'' e não declara contagem de \texttt{sorry} para elas; o Lean
não foi compilado nem verificado por este projeto; nenhuma revisão externa é declarada. Neste
artigo, o Teorema~\ref{thm:colapso} é enunciado sem hipótese, para todo
$\mathrm{Re}(\rho_0) > 1/2$. Segundo essa fonte externa, a sub-faixa $\mathrm{Re}(\rho_0) > 7/8$
já está excluída por um resultado independente do argumento deste artigo; para
$1/2 < \mathrm{Re}(\rho_0) \le 7/8$ nada muda. Esta nota não confirma, não retrata e não enfraquece
o enunciado nem a prova abaixo, não avalia o manuscrito citado, e tudo nela é condicional à
correção dele.
\par
% --- fim da nota datada T-234 ---
```

Notas de fidelidade ao modelo (A4 reentregue de T-228, §4.4 de `RES-T-228`, e ao que está em
`en/main.tex` entre `\end{thm}` e `\begin{proof}`):

- Teorema 1.1 verbatim, com linha e marcador de profundidade (`AGENTS.md` §2.11), como no bloco de
  T-228. Diferença em relação a T-228: o bloco de T-228 citava só a primeira frase; este traz o
  enunciado completo (três frases), porque o objetivo da tarefa pede "Teorema 1.1 verbatim". A
  igualdade com o excerto é conferida por `verifica-nota.js` (linhas 102–104 do excerto, juntadas
  por espaço; `OK`). O `√` de `Q(√−3)` está na linha 101 do excerto (`OK`) e vira `\sqrt{-3}`.
- Lean não compilado pelo projeto e `sorry_count` não declarado: presentes, na forma de A4
  (RC-T-228 achados 2 e 4; evento de devolução 000010 de T-228). "Não declarado" não é "sem sorry".
- A frase de T-228 sobre a hipótese condicional (`Conditional on $C_k = O(k)$`) **não foi
  transposta**: ver §4 (anomalia).
- O estado "main_results, `review: unchecked`, sem `sorry_count`" é atribuído à medição de T-228
  de 2026-10-09 (tabelas `oam-formalization-status-2026-10-09.txt`: `status: unchecked`, `linhas
  com 'sorry': 0`, conferido pelo comando daquela tarefa). Nesta tarefa, a etapa 0 reconferiu só o
  commit: `main = fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb` em 2026-10-11T21:29Z, igual ao de
  T-228 (`tabelas/oam-main-2026-10-11.txt`, gerado por `codigo/conferir-main.js`; comando de rede
  `curl -s -o commit-main.json https://api.github.com/repos/openai/math/commits/main`, HTTP 200).
  Nenhum arquivo do release foi baixado de novo.

## 3. Critério de morte aplicado

Pré-registrado: "a tarefa falha se `pt/main.tex` já contiver a nota sobre σ > 7/8 de
openai/math 003, medido por busca com controle positivo".

- **Motor:** `node`, `String.prototype.includes` sobre o texto UTF-8 de `pt/main.tex` (cópia
  congelada, 147 linhas; `verifica-nota.js`).
- **Denominador:** 1 arquivo (`pt/main.tex`), 147 linhas lidas, decodificação UTF-8 sem erro.
- **Controle positivo:** `nota datada T-228 / OP-878` **presente** em `en/main.tex` pelo mesmo
  caminho de leitura (`OK`).
- **Resultado:** `nota datada T-234`, `Nota datada (2026-10-11`, `openai/math` e `7/8` — **zero
  ocorrências** em `pt/main.tex` (4 `OK`). Zero para estas quatro consultas, não "zero
  precedentes". O critério **não disparou**.
- Tentativa de refutar o zero fora do instrumento: a nota poderia estar em prosa com outra grafia.
  Os termos `openai/math` e `7/8` são independentes da redação da nota; ambos ausentes.

## 4. Anomalia, não silenciada

`pt/main.tex` l.97 enuncia: *"Nenhum zero não-trivial ρ₀ pode existir com Re(ρ₀) > 1/2, provando
que θ = 1/2."* — **sem hipótese**, e o título do bloco é `Colapso Prematuro por Contradição`
(l.95). `en/main.tex` titula o mesmo teorema `Geometric Contradiction --- Conditional on
$C_k = O(k)$` e o enuncia com "Assuming the Tensorial Uniformity Conjecture" (leitura de
`en/main.tex` l.97–99 e do trecho de pt acima; comando: `verifica-nota.js` confere as linhas
de pt, a de en foi lida). As duas versões do artigo divergem em **status** (incondicional em
pt, condicional em en). Consequências para a nota:

1. A frase de A4 "a exclusão deixa de depender da hipótese condicional" **não se aplica** a pt,
   porque pt não declara hipótese; foi trocada por "enunciado sem hipótese, para todo Re(ρ₀) > 1/2".
2. A nota **não corrige** a divergência. Ela está fora do objetivo único da tarefa. Vai como
   proposta (`propostas.md`).
3. Um enunciado incondicional de Re(ρ₀) > 1/2 equivale a afirmar a hipótese de Riemann (para os
   zeros de ζ) e o manuscrito 003 diz expressamente que não a estabelece (excerto l.109–110). A
   nota registra as duas coisas lado a lado e não decide entre elas.

**Defeito do bundle.** O `bundle/instrucoes.md` ficou truncado no meio da §3 (linha 50, após
`Conditional on $C_k = O(k`), com o texto do plano de montagem colado em seguida: o `$` do texto
foi interpretado por um shell na montagem. O bundle está congelado e não foi alterado. A
anomalia foi reconstruída por medição direta de `pt/main.tex` e `en/main.tex` (cópias do bundle);
o que o trecho cortado dizia ficou como **não verificado**. Vai como proposta de defeito.

## 5. Limitações

- **Profundidade de leitura.** Do manuscrito 003a só o excerto congelado por T-225 (§1–§2,
  referências e janelas), não o texto completo. O Teorema 1.1 e as linhas 109–110 estão dentro do
  excerto. Nada foi afirmado sobre o que o corpo do manuscrito **não** trata.
- **Lean.** Não compilado; "declarado" é o que o release diz.
- **Estado de 2026-10-09.** O estado de revisão e a ausência de `sorry_count` vêm de T-228; esta
  tarefa só reconferiu o commit de `main` (igualdade com T-228 não prova igualdade de cada
  arquivo, mas o hash do commit determina a árvore).
- **PDF/compilação.** O bloco LaTeX não foi compilado (sem `pdflatex` no bundle). O risco é de
  sintaxe: usa os mesmos comandos do bloco de `en/main.tex`, mais `\sqrt`, `\mathbb`, `\ref` e
  `\S`; `\mathbb` exige `amssymb`/`amsfonts` e `\Re` é o comando padrão. Não verificado se o
  preâmbulo de pt carrega esses pacotes: o integrador deve compilar ao aplicar.

## 6. Como regenerar

- Etapa 0 (rede): `curl -s -o commit-main.json https://api.github.com/repos/openai/math/commits/main`
  num diretório vazio; `node research/tarefas/T-234/outbox/codigo/conferir-main.js <dir>`.
- Etapa 1 (sem rede):
  - `node research/tarefas/T-234/outbox/codigo/verif-bundle.js` → `52 linhas; conferem 52`;
  - `node research/tarefas/T-234/outbox/codigo/verifica-nota.js` → `falhas: 0`, saída 0.

## 7. Propostas (`propostas.md`)

1. **defeito:** `pt/main.tex` e `en/main.tex` divergem no status do Teorema (incondicional × condicional).
2. **defeito:** `bundle/instrucoes.md` de T-234 truncado por interpolação de `$` na montagem.

## 8. Transferência

**A estrutura abstrata se aplica a outra frente? Sim.** Estrutura: o mesmo teorema em duas
línguas recebe a nota datada de um resultado externo, e a tradução não é mecânica porque as
versões já divergem em hipótese. Frente candidata: qualquer par de versões de artigo em
`artigos/` (somente `05_riemann_geometric_constraint` foi medido). Custo de testar: comparar,
por comando, as linhas de enunciado de cada par. Risco de falsa analogia: outros artigos podem
divergir por motivos de tradução e não de status; só a medição par a par distingue.
