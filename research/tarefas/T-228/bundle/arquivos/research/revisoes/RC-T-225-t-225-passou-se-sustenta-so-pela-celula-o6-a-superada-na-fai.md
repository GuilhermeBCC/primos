---
id: RC-T-225
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-225
ator: critico-T225-s1
severidade: maior
estado: resolvida
origem: T-225
criado_em: 2026-10-09T10:55:54-03:00
atualizado_em: 2026-10-09T11:07:00-03:00
---

# RC-T-225 — T-225 passou se sustenta so pela celula O6-a superada na faixa sigma maior que 7/8; as 3 contradicoes do Obj 1 nao contam (frentes C e G fora dos objetivos)

## Contrato e execução

**Prometido** (`tarefa.md`, critério de morte): ler o corpo das seis famílias e classificar
afirmações canônicas do projeto sob os objetivos 1, 5 e 6. A tarefa falha se nenhuma ficar
superada, contradita ou perde-precedencia, ou se mais de duas famílias ficarem sem corpo lido.
As classes e a regra de empate estão pré-registradas em `bundle/instrucoes.md` §4.

**Entregue** (`RES-T-225`): 5 células superadas (Obj 6) e 3 contraditas (Obj 1\*), com 0 de 6
famílias sem corpo lido. Estado `passou`, rigor R1. O próprio §6 avisa que a conclusão depende
de duas leituras: superada só na faixa σ > 7/8, e a atribuição contestável ao Obj 1.

**Lacuna.** A contagem que sustenta `passou` é menor que a declarada. Das 8 células, as 3 do
Obj 1\* não contam (A1). Das 5 do Obj 6, só **O6-a** é afirmação canônica no sentido de
`tarefa.md` (A2). O `passou` sobrevive, mas apoiado numa única célula, e essa célula é
superada **na faixa**, não na afirmação inteira.

## Achados

### A1 — `maior` — a atribuição de O1-b…O1-h ao Obj 1 não se sustenta pelo texto do projeto

O `brain-README.md` congelado (`bundle/arquivos/fontes-t225/git/brain-README.md`) diz, na l.142,
que as frentes são *"áreas de vanguarda não consolidadas em objetivos fixos"*. A Frente C (NP,
SAT→UNSAT, l.148) e a Frente G (gaps, l.153) não citam nenhum objetivo. A Frente H (l.154) é a
única que se declara *"Extensão prática do Objetivo 6"*. O Objetivo 1 (l.50-54) trata só de
desempenho de crivo. No `REGISTRY.md` congelado, F-03 (l.26) e F-06 (l.54) são entradas
separadas de O-01 (l.74). Os números de linha vêm de `grep -n -E` sobre esses dois arquivos.

A única base da atribuição é `OP-876`, que não é texto do projeto e cujo próprio título mapeia
por lab. Pela regra de `instrucoes.md` §3, uma afirmação que não se deixa atribuir a nenhum dos
três objetivos é registrada e **não conta** para o critério.

**Efeito.** As 3 contraditas (O1-b, O1-e, O1-f) e as 4 complementadas O1-\* saem da contagem do
critério. Elas continuam válidas como achado de literatura sobre as frentes C e G. O executor já
tinha declarado a atribuição contestável e mostrado que o critério não depende dela (§4). Por
isso este achado não derruba `passou`. Ele derruba a frase "8 células nessas classes" (§6, ramo 1).

**Menor conserto.** Reclassificar a coluna `objetivo` dessas linhas como "frente C/G, sem
objetivo (registrada, não conta)", e reescrever o ramo 1 com a contagem que sobra.

### A2 — `maior` — o critério se apoia numa única célula, superada só na faixa σ > 7/8

**A classe superada em O6-a se sustenta, mas pelo empate, não pela leitura direta.** O texto do
objetivo (`brain-README.md:83`) trata como *condicional* a exclusão de zeros com σ > 1/2. Já
`003a:102` (excerto, Teorema 1.1, conferido verbatim) declara incondicional a exclusão em
σ > 7/8. Pela definição de superada (instruções §4: o manuscrito *"declara provar algo que a
afirmação do projeto trata como aberto, conjectural"*), "algo" alcança a sub-faixa. Pela de
complementada (*"não muda o status da afirmação"*), o status da implicação condicional sobre
σ > 1/2 fica igual, e o próprio executor escreve *"A implicação condicional continua de pé"*. O
trecho sustenta as duas leituras, e a regra de empate pré-registrada manda ficar com a mais
conservadora para o projeto, que é **superada**. Então a classe não cai. Mas ela só vale com o
escopo "na faixa σ > 7/8" colado a ela, como já está no CSV.

**Só O6-a é afirmação canônica.** `tarefa.md` define o objeto como *"afirmacao canonica do
projeto (claim C-NNN, retratacao ou texto de objetivo)"*. O6-b (preprint), O6-c e O6-f
(artigos) e O6-i (item de "Próximos Passos" de um RESUMO) não são nenhum dos três. A lista das
instruções §3 os incluiu antes da leitura, então não houve redefinição depois de ver o
resultado. Mesmo assim, a contagem "5 superadas canônicas" é maior do que a definição da
tarefa permite.

**A conclusão está mais forte que a evidência.** O enunciado da hipótese diz que a afirmação
*"deixa de estar de pé"*. O que a evidência sustenta é mais fraco: se 003a estiver correto, a
parte σ > 7/8 da conclusão do Obj 6 deixa de depender do framework CRT. Nenhuma afirmação do
Obj 6 fica falsa, e a própria entrega diz isso (§8). `passou` é estado de execução sob o
critério formal, e não confirma a hipótese no sentido forte.

**Menor conserto.** No topo de `resultado.md` e no §6, trocar "ao menos uma afirmação deixa de
estar de pé" por "uma afirmação canônica (texto do Obj 6) fica superada na sub-faixa σ > 7/8;
nenhuma fica falsa". Marcar O6-b, O6-c, O6-f e O6-i como "fora da definição de canônica de
`tarefa.md`, listadas pelas instruções".

### A3 — `menor` — a "leitura estrita dupla" do §6 está mal descrita

O §6 afirma que, com as duas leituras estritas juntas, o critério dispararia. Isso não decorre
assim. A célula O6-i é superada pela **segunda** cláusula da definição: o manuscrito *"declara
cota estritamente melhor que a que a afirmação apresenta como estado da arte"*. O item 7 de
`teoria_rh/RESUMO.md:62` tem Vinogradov–Korobov como a barra a vencer, e `003a:93` mostra que
as regiões clássicas *"approach the line ℜs = 1"*. Essa cláusula não depende de o manuscrito
cobrir a afirmação inteira, então a leitura estrita da faixa não rebaixa O6-i.

O que faria o critério disparar é um **terceiro** recorte: estrito na faixa, sem o Obj 1\* **e**
restrito à definição de canônica de `tarefa.md`, que tira O6-i da contagem. Esse terceiro
recorte não está pré-registrado e contraria a regra de empate (ver A2).

**Menor conserto.** Reescrever a ressalva do §6 com os três recortes, dizendo qual deles
dispara e por que nenhum está pré-registrado.

### A4 — `menor` — "contradita" (O1-e, O1-f) omite a leitura em que 021a confirma

Há uma leitura rival de *"escala quadrática … validado analiticamente"*: "K_crit tem cota
superior de ordem π(B)²". Nessa leitura, 021a **confirma** a afirmação. O manuscrito se
apresenta como *"an affirmative answer"* à pergunta de Jacobsthal h(k) ≪ k² (`021a.excerto:61`;
integral l.116-119).

A leitura assintótica do executor ("K_crit ~ 0,43·k²") é a mais literal por causa do "≈" com
constante. Nessa leitura a contradição procede: K_crit = j(P_k) − 1 ≤ h(k) − 1, e o cociente
k²/(log log 3k)² sobre k² vai a zero. O escopo "só como lei assintótica" já está declarado. A
classe fica, mas a nota precisa dizer que, sob a leitura de cota superior, 021a sustenta a
"escala quadrática".

Há também um ponto que a entrega toca de leve: segundo 021a (excerto l.79; integral l.137),
Iwaniec deu ordem k² log² k para os k primeiros primos. Então a "validação analítica" do projeto
nunca foi sustentada pela fonte que ele próprio cita, nem antes de 021a. Pelo achado A1, isso
fica fora do critério. A proposta 2 cobre o rebaixamento.

**Menor conserto.** Uma frase na nota de O1-e e O1-f.

### A5 — `menor` — o critério de morte da proposta 1 tem um ramo errado

A proposta diz que *"se j(P_25) − 1 != 257, o K_crit(97) >= 257 do CP-SAT fica em conflito"*. Só
há conflito se j(P_25) − 1 < 257. Se o valor publicado for maior, o CP-SAT, que deu TIMEOUT em
258, apenas não chegou lá. O critério é de quem propôs, e não o reescrevo. A proposta foi
aceita mesmo assim (ver Oportunidades), e o defeito fica registrado aqui para quem a executar.

## Explicação rival

A explicação mais barata para `passou` é esta: o critério pré-registrado é largo, a ponto de
"superada" alcançar uma sub-faixa de uma afirmação condicional. Com essa largura, qualquer
avanço parcial publicado sobre a região livre de zeros "superaria" o texto do Obj 6. Isso vale
até para Vinogradov–Korobov, que já existia e já excluía zeros numa região vizinha de σ = 1 sem
o framework do projeto.

Essa rival **não está excluída**. Ela é o motivo de A2 ser `maior` e não `menor`. Ela não chega
a `bloqueante` por três razões: a regra de empate foi escrita antes da leitura; a diferença
entre região que encosta em σ = 1 e semiplano fixo é real (`003a:93` contra `003a:102`); e a
entrega declara o escopo em cada célula. O resultado de mérito que fica é "texto do Obj 6
superado na sub-faixa", e não "afirmação do Obj 6 derrubada".

**O critério de morte NÃO disparou** no juízo deste revisor. A célula O6-a (texto de objetivo,
canônica por `tarefa.md`) é superada pela regra de empate pré-registrada. O ramo 2 também não
dispara: 0 de 6 famílias ficaram sem corpo lido, na definição de "corpo lido" fixada nas
instruções §5.

## O que não caiu

- **Trechos verbatim.**
  - `node research/tarefas/T-225/outbox/codigo/verifica-trechos.js` deu `trechos: 46; ausentes: 0`.
    Controle negativo n=0 e controle positivo `Jacobsthal` n=13 em 021a.
  - Conferi também com um script próprio (node v26.7.0, `String.prototype.includes` por linha,
    no scratchpad). Os 9 trechos amostrados estavam todos presentes: 003a:102, 003a:93,
    021a:87, 007a:77, `README-openai-math.md:9`, `teoria_rh/RESUMO.md:62`,
    `conexao_cramer_crt.md:38`, `Bacias…:613`, e o enunciado de `lean-docs/021.md:9`, este lido
    na tela. Um trecho fabricado deu 0.
- **As exclusões e os excertos não mudam nenhuma célula intocada** (pergunta 10). Comparei os
  8 textos integrais de `fontes-t225/openai-math/integral/` (003a, 003b, 007a, 011a, 011b, 011c,
  012a, 021a) com as faixas omitidas que cada excerto declara.
  - Varredura: 31 expressões regulares, com motor node v26.7.0 e `RegExp.test` por linha.
    Entre elas: Möbius, `M(x)`, Nicolas, Robin, Bombieri, Elliott, Halberstam, Poisson, GUE,
    Montgomery, `ψ(x)`, primorial, Ziller, 257/258, totient, GRH e Lindelöf.
  - Controles positivos: `jacobsthal` com 13 linhas em 021a (bate com o do executor) e
    `mertens` com 14 em 012a.
  - Resultados:
    - `M(x)`: 0 linhas nos 8 textos.
    - `257`/`258`: 0 linhas.
    - `ψ(x)` em 003a: 6 linhas, todas em faixa omitida. Inspecionadas uma a uma, são caracteres
      aditivos (l.814-817 e l.8341-8363), não a função de Chebyshev.
    - Möbius em 003a: 19 linhas omitidas, vistas por `grep -n`, todas internas à prova.
    - Os blocos de 021a sobre o caso primorial e Ziller (integral l.130-185) estão inteiros
      dentro do excerto, com 0 linhas omitidas.
  - `003b` (11/12) é estritamente mais fraco que 7/8 e não muda nada. `011a` (fibras do
    totiente) não tem linha sobre entropia ou termodinâmica além da citação de Tao (l.124).
  - **Limite:** é varredura por termo, não leitura integral. Um enunciado sem nenhum desses
    termos escaparia.
- **Leitura dos Obj 5/6 e famílias 007, 011, 012.** Nada que encontrei move qualquer uma para
  fora de intocada. A ausência de PD(1), Dickman, Liouville e Chowla no projeto está declarada
  com o limite correto (§5): os controles provam leitura, e não a grafia dos ausentes.
- **Pergunta 9.** Toda ausência sobre manuscrito está declarada sobre o excerto (§2 e §5), e
  "revisão externa: nenhuma" está limitada ao release.
- **O6-i superada** (cláusula 2), **O1-c, O1-d, O1-g e O1-h complementadas**, o estado de
  verificação por família (§2) e as duas divergências de Lean (§7) ficam de pé. O §7 já declara
  que as divergências não são decidíveis no bundle.

## Oportunidades

Confirmação das propostas do executor (`propor.js confirmar`):

| # | proposta | decisão | motivo |
|--:|---|---|---|
| 1 | tarefa: conferir K_crit(97) contra j(P_k) publicado | aceita | tem critério de morte, é pesquisa e nasce de O1-d. Ramo defeituoso registrado em A5 |
| 2 | registro: rebaixar "0,43·π(B)², validado analiticamente" | aceita | nasce de O1-e e O1-f. Quem registrar deve incluir a leitura de cota superior (A4) |
| 3 | registro: anotar a faixa σ > 7/8 e a troca do termo VK nos textos do Obj 6 | aceita | nasce de O6-a e O6-i |
| 4 | pesquisa: Corolário 1.2 de 003 contra o menor não-resíduo | aceita | nasce da leitura de 003a. F-03/C-081 usa n(p) como cota inferior de ω, e uma cota superior polilog de n(p) é material relevante, fora dos Obj 1/5/6 |
| 5 | defeito: `portao-precedencia.js` descarta o comparador | aceita | defeito concreto e reproduzível na montagem. Registrar não é criar plataforma (DEC-012) |
