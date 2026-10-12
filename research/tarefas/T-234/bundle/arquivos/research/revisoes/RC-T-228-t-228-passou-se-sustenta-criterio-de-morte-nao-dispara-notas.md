---
id: RC-T-228
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-228
ator: critico-T228-s1
severidade: menor
estado: resolvida
origem: T-228
criado_em: 2026-10-10T10:50:06-03:00
atualizado_em: 2026-10-10T10:56:45-03:00
---

# RC-T-228 — T-228 passou se sustenta: criterio de morte nao dispara; notas atribuem ao release, com quatro ressalvas menores

## Contrato e execução

Prometido (tarefa.md, instrucoes §4–§5): cinco notas datadas, prontas para aplicar, dizendo que a
faixa σ > 7/8 é declarada incondicional por openai/math 003 (Lean do enunciado-alvo, review
unchecked), que Vinogradov–Korobov deixou de ser termo de comparação, sem retratar implicação
condicional; lugar de aplicação de cada uma; critério de morte aplicado sobre as cópias congeladas.

Medido e reconferido por este crítico (2026-10-10):

- `node research/tarefas/T-228/outbox/codigo/verifica-trechos.js` → `trechos: 36; ausentes: 0`,
  controle negativo 0, controle positivo 10, saída 0. Os trechos citados nas notas (Teorema 1.1
  l.102, l.93, l.109; A1..A5; RC-A2, RC-rival) conferem verbatim.
- `node research/tarefas/T-228/outbox/codigo/verif-bundle.js` → `64 linhas; conferem 64; divergem/ausentes 0`.
- Leitura direta de `bundle/arquivos/fontes-t225/openai-math/excertos/003a.excerto.txt` l.93–109
  [LIDO — excerto, l.85–112]: Teorema 1.1 e a ressalva de que não estabelece RH estão lá como citados.

Lacuna: nenhuma que derrube a conclusão. Rigor declarado R1 cabe no que foi feito (presença verbatim).

## Achados

**(1) Critério de morte — não disparou, e a leitura de `status.scope` está certa.** Lendo
`outbox/tabelas/oam-schema-v04-status-review.txt` l.236–240: o bloco `status` é "project status" e
`scope` é "describe the scope of the project"; o bloco está no nível do arquivo
(`oam-formalization-status-2026-10-09.txt`, l.969–972, antes de `main_results`), e o catálogo tem
200 `main_results` (contagem `comparator_config:` = 200 na mesma tabela) cobrindo o release inteiro.
Evidência a favor que a entrega não usou: o README do release diz que o repositório tem "~42%
top-line results formalized" (`README-openai-math.md` l.19, lido) — exatamente o que "Partial
progress" no nível do projeto descreveria. A leitura rival (scope sobre as duas declarações) não
tem apoio no schema nem no texto. Não é achado; é o que sobreviveu.

**(2) menor — as notas não dizem que o projeto não compilou nem verificou o Lean.** O resultado §2
diz "O Lean não foi compilado nem rodado por esta tarefa", mas o núcleo comum e o bloco LaTeX de A4
dizem só que os enunciados "constam de `main_results`" / "are listed among the release's main
results". Leitor do texto anotado não vê que essa verificação é declaração do release, não do
projeto. Note ainda que o catálogo não declara `sorry_count` em lugar nenhum (`linhas com 'sorry': 0`),
logo "não declarado incompleto" ≠ "declarado com zero sorry". Menor conserto: acrescentar ao núcleo e
ao LaTeX "o Lean não foi compilado nem verificado por este projeto".

**(3) menor — atribuição em A5 estica a fonte.** A nota A5 diz "Segundo 003, as regiões livres de
zeros clássicas 'approach the line ℜs = 1' (003a, l.93)". A l.93 fala de "Classical zero-free regions
for Hecke L-functions" e não nomeia Vinogradov–Korobov. A ponte VK (ζ, região
σ > 1 − c(log t)^{-2/3}(log log t)^{-1/3}) → "encosta em σ = 1" é verdadeira, mas é leitura do
projeto, não frase de 003. A troca do termo de comparação em si está certa: o item 7 de `RESUMO.md`
mira controlar variância/erro (bloqueador l.66 fala em O(X^{1/2})), e um semiplano livre fixo em 7/8
daria erro O(x^{7/8+ε}), abaixo de qualquer ganho VK. Menor conserto: "003 diz isto das regiões
clássicas para L-funções de Hecke (l.93); para ζ, a região de Vinogradov–Korobov tem a mesma forma
(leitura do projeto)".

**(4) menor — A4 (LaTeX) sem citação verbatim nem marcador de profundidade**, que as instruções §4(i)
pedem em cada nota; e a versão `pt/main.tex` fica sem nota (coberta só pela proposta 4). Menor
conserto: incluir no bloco LaTeX a frase do Teorema 1.1 entre aspas com "(excerpt read: §1–§2)".

**(5) menor — escopo da varredura "não refutado" e de "VK só em A5".** (a) A varredura de
retirada/refutação roda sobre o extrato de 33 linhas do CONTENTS, não sobre o `CONTENTS.md` integral
(719 manuscritos; excluído do bundle, e `fontes-t225/openai-math/integral/` não tem cópia dele —
`ls` neste ato), onde uma família posterior corrigindo 003 apareceria. A limitação está declarada
(§3.2, §5), por isso é menor. (b) `tabelas/busca-vk-alvos.json` tem `controle_positivo: null`;
reconferi a afirmação com GNU grep 3.0,
`grep -n -i -E 'vinogradov|korobov|zero-free|livre de zeros|regi(ã|a)o livre|de la vall|estado da arte'`
sobre os cinco arquivos-alvo do bundle (5 arquivos, 1061 linhas, `wc -l`): VK só em `RESUMO.md:62` e
na bibliografia de `paper_primorial_dilation.md:228`; nenhuma comparação com região livre de zeros
nos outros três. Controle positivo: `riemann` (-i -E) acha 7/10/13/6 linhas em quatro dos cinco.
A afirmação (3) da ordem — troca de VK só em A5 — **se sustenta**.

**(6) Lugares de aplicação — legítimos.** Lendo `FONTES-E-ESCRITA.md` §2 ("legado: sem reescrita;
apenas overlay/relação") e `propriedade.md` l.251/l.253 (as duas entidades em `validada`, cópia em
`research/linhagens/psq/`): A3/A5 como overlay de cabeçalho antes do `---` não tocam o corpo verbatim
nem `fontes-legadas/`; A1 como relação em OP-878 é a forma admitida quando não há documento; A2/A4
em `artigos/` são superfície própria (nascido no repositório), com a ausência de norma declarada
como proposta. Se a ferramenta permite o overlay é eixo do integrador, não meu.

## Explicação rival

A mais barata: "003 está declarado no release, mas o próprio release não sustenta a formalização
que a nota invoca" (scope parcial, sem `sorry_count`). Excluída para o que a nota afirma: a nota só
diz que os enunciados constam de `main_results` (schema: "declaration proving this main result") e que
a revisão é `unchecked`; `lean-docs/003.md` l.10 declara o θ = 7/8 formalizado para ζ e Dirichlet.
Não excluída para o que um leitor pode inferir — daí o achado (2). Segunda rival: as notas
retratarem implicação condicional por tabela. Excluída: núcleo e LaTeX dizem que (1/2, 7/8] fica
intocada e citam RC-T-225 A2.

## O que não caiu

- Critério de morte aplicado como escrito; não disparou. `passou` se sustenta.
- Nenhuma nota diz "provado"/"resolvido" como voz do projeto; tudo é atribuído ao release, com
  `review unchecked`, sem revisão externa, condicional à correção do manuscrito, e com a ressalva de
  que 003 não afirma RH (l.109). A frase "resolving the quasi-Riemann hypothesis" do CONTENTS ficou
  fora das notas.
- 36 trechos verbatim, 64 linhas de bundle.
- Troca de Vinogradov–Korobov só em A5.
- Pergunta 10: as exclusões do bundle (cópias em `research/linhagens/`, CONTENTS integral, PDFs) não
  mudam a conclusão; a do CONTENTS integral limita "não refutado" e está declarada (achado 5a).
- Nenhuma afirmação de ausência sobre fonte externa sem profundidade declarada (§5 da entrega declara
  excerto de 003a).

## Oportunidades

- As quatro propostas do executor foram aceitas por `propor.js confirmar` (OP-889, OP-890, OP-891, OP-892).
- Os achados (2)–(4) são consertos de redação que o integrador pode aplicar ao texto das notas antes
  de gravá-las; nenhum exige nova execução.
