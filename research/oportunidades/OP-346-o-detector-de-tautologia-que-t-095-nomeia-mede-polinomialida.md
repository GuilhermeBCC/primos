---
id: OP-346
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-095 (montagem, agente-3)
papel_alvo: planejador
criado_em: 2026-08-21
medido_em:
  - research/evidencias/detector-tautologia-v2.js@9f3377710c1d
  - research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js@57d84e662331
  - research/tarefas/T-095/bundle/arquivos/legacy/labs/sato_tate_vertical_cliques/DOSSIE_C6.md@6700f1b4bd94
  - research/tarefas/T-095/bundle/arquivos/research/evidencias/detector-tautologia-v2.js@9f3377710c1d
  - research/tarefas/T-095/bundle/arquivos/research/governanca/papeis/revisor-critico.md@6107f18ff7e9
  - research/tarefas/T-095/bundle/instrucoes.md@67febf92565c
atualizado_em: 2026-09-01
---

# OP-346 — o detector de tautologia que T-095 nomeia mede polinomialidade de coluna em p e nao a avaliacao da formula candidata em p nao-primo que o passo 5 exige, e a juncao dos dois no texto convida a registrar o gate como cumprido por ter rodado a ferramenta

## Oportunidade

O ramo (d) do criterio de morte de `T-095` — *"se qualquer polinomio candidato continuar
valendo avaliado em p NAO-PRIMO, ele e identidade formal vazia"* — **nao tem instrumento que o
execute neste repositorio para os candidatos que `T-095` vai produzir**, e a tarefa nomeia como
ferramenta a versao superada, nao a sucessora que o proprio fluxo ja entregou.

Tres medicoes, cada uma com o comando, 2026-08-21.

**(1) A ferramenta nomeada nao faz o teste.** `node legacy/labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js`
(sem argumento; dataset padrao `w3_invariants_34primes.json`, 34 primos 97..461): auto-teste
passa nos tres casos de ground truth da retratacao c7 (`O_256` grau 4 residuo 5.62e-16, `O_11`
grau 3 residuo 3.37e-16, `T[0]` grau 5 residuo 1.67e-15) e a saida classifica **colunas do
dataset** — `u`, `T5`, `I1`, `I2`, `I3`, todas verdes, `status_global: PASSOU`. O criterio esta
no cabecalho do proprio arquivo, linhas 17-20: *"Um campo e TAUTOLOGICO se um polinomio de grau
<= 6 em p o reproduz com residuo relativo < 1e-9"*. Nenhuma linha avalia formula candidata fora
dos primos. **Isto ja esta registrado: e `OP-004`**, decidida em 11/ago e encaminhada a `T-013`.
Esta oportunidade nao a repete.

**(2) A sucessora existe, esta concluida, e `T-095` nao a nomeia.** `T-013` esta `concluida`
(`node research/ferramentas/tarefas.js list --root research/tarefas`) e entregou
`research/evidencias/detector-tautologia-v2.js` (8.013 B, sha256
`9f3377710c1dc027766c5f4cdfd380e83d786d7764fae8a9a33abeef8a3c15d0`), que se declara em
comentario *"sucessor de ...detector_tautologia_polinomial.js, entregue por T-013 para resolver
OP-004"* e separa os regimes `DIRETO` e `INTERPOLADO`. As instrucoes de `T-095`, no passo 5,
apontam so para a legada. Um executor que siga a tarefa ao pe da letra roda a versao que
`OP-004` ja mediu como insuficiente, e nao a que o fluxo produziu para consertar exatamente
isso — a mesma classe de `OP-027`, entrega que existe e nao alcanca a proxima tarefa.

**(3) E a sucessora tambem nao decide os candidatos de `T-095`.** Lendo
`detector-tautologia-v2.js` linhas 87-91: a lista de formulas fechadas e um dicionario
**declarado no codigo**, com tres entradas — `O_256`, `O_11`, `T[0]` —, e o comentario diz
por que: *"A lista de formulas fechadas e DECLARADA, nao adivinhada: adivinhar dominio foi
justamente o que OP-004 proibe"*. Nao ha CLI para passar uma candidata. Campo fora do
dicionario cai em `regime: "INTERPOLADO"`, `decisivo: false`. Os candidatos de `T-095` —
`c_k(P_p)/(p(p-1))` para k=3..6 — nao estao no dicionario, logo sairiam todos nao-decisivos.
Editar o dicionario e escrita fora da outbox, que o papel do executor nao autoriza.

**Obstaculo de dominio, que e a raiz e ja esta escrito.** O ansatz e polinomio em `(p, a)` com
`p = a^2 + b^2`; `a` so esta definido por essa representacao para `p = 1 mod 4` **primo**.
`DOSSIE_C6.md` diz o mesmo de `u` e `T5`: o gate *"nao roda como escrito nesta classe de
formula: u e T5 nao estao definidos em p nao-primo"*. Logo o ramo (d) e decisivo apenas para
candidatas que se reduzam a polinomio em `p` sozinho; para as que usem `a` de verdade, ele
exige uma extensao de dominio declarada antes — que e precisamente o que `OP-004` recusou
adivinhar e o que `T-013` respondeu declarando o regime em vez de forcar o teste.

## Por que vale

**O risco e de leitura, e o desfecho errado e silencioso.** Um executor que leia as duas frases
do passo 5 juntas roda `node detector_tautologia_polinomial.js dados.json`, ve
`status_global: PASSOU`, e registra como cumprido o gate que a tarefa chama de **obrigatorio e
anterior a qualquer conclusao**. `T-013` mediu que, no dataset real do projeto, o detector
original imprime `conteudo aritmetico real` nos cinco campos e `PASSOU` — *"que se le como
liberacao"* — enquanto a leitura honesta e **zero vereditos decisivos**. `T-095` existe porque
`R-13` mostra que validacao out-of-sample nao pega erro semantico; passar no gate pelo proxy
seria o mesmo erro pelo lado da ferramenta.

**A correcao e barata e o efeito e permanente.** O passo 5 passa a dizer tres coisas em vez de
uma: rode a sucessora `research/evidencias/detector-tautologia-v2.js`; ela devolvera
`INTERPOLADO` para os seus candidatos, e isso e informacao, nao falha; a avaliacao em `p`
composto da candidata e **codigo seu**, na outbox, com o regime declarado. Qualquer tarefa
futura que pre-registre gate de tautologia herda a formulacao.

**O que se perde ao nao fazer.** O achado morre nesta pasta. A proxima tarefa que pre-registre
o gate volta a nomear a ferramenta legada, e a proxima montagem repete esta medicao — ou nao a
faz, e o bundle entrega a leitura errada. Esta montagem ja gastou uma secao inteira de
`instrucoes.md` consertando o texto da tarefa, como a montagem de `T-075` gastou com as duas
grafias de `c_4` (`OP-240`): duas montagens seguidas consertando enunciado e sinal de que o
conserto pertence a quem formula.

## Custo estimado

Baixo, e o baixo custo e o argumento. Tres saidas, e a escolha e do planejador:

- **so texto** — separar as duas frases do passo 5 e apontar a sucessora. Uma edicao, e resolve
  (2) e o convite de leitura de (1);
- **texto mais um verificador de candidata** — dar a `detector-tautologia-v2.js` uma entrada
  por arquivo para a formula candidata, em vez do dicionario embutido, com a extensao de
  dominio **declarada pelo chamador**. Ordem de uma sessao, e resolve (3);
- **nada, com regime declarado** — aceitar que o ramo (d) e nao-decisivo para candidata em
  `(p, a)` e exigir que a entrega o escreva assim. Custo zero e honesto; e o que `T-013` fez.

Nao pode ser feito editando o arquivo legado: escrita em `legacy/` nao e autorizada a papel
nenhum, e ele ja esta congelado por sha256 no bundle de `T-095`
(`d4441e83e84dd3dd99fae796db20ff06a7bf115c889965064f8cf013f95db07e`).

## Criterio de morte

- se um executor independente, lendo so o passo 5 de `T-095` **sem** o `instrucoes.md` desta
  montagem, rodar a sucessora e executar a avaliacao em `p` composto por conta propria, entao o
  convite de leitura e imaginado e nao medido, e (1) e (2) encerram;
- se `detector-tautologia-v2.js` tiver caminho de codigo que aceite candidata externa e esta
  leitura nao o alcancou, (3) cai por erro do observador;
- se ficar demonstrado que, para toda candidata em `(p, a)` usada no projeto, existe extensao
  de dominio canonica a `p` composto, o obstaculo de raiz cai e a oportunidade encerra inteira.

## Busca de duplicata

Buscado com `grep -ril "tautologi\|identidade formal\|nao-primo\|nao primo\|p composto\|detector_tautologia" research/oportunidades/`: 25 arquivos, dos quais quatro tratam do assunto.

- **`OP-004`** — *"detector de tautologia nao avalia p nao-primo"*, estado `em_tarefa`,
  encaminhada a `T-013`. **Cobre integralmente o item (1) desta oportunidade, e por isso (1)
  aqui e citacao, nao achado.** O que `OP-004` nao cobre, porque e anterior a `T-013` e anterior
  a `T-095`: que a sucessora existe e nao e nomeada pela tarefa nova (2), e que a sucessora
  tambem nao decide candidata fora do dicionario (3);
- **`OP-076`** — o gate de tautologia nunca foi exercido sobre a camada formal. Outro alvo:
  fala de onde o gate nao foi aplicado, nao de qual ferramenta o implementa;
- **`OP-286`** — o gate de tautologia de `revisor-critico.md` secao 3 e obrigatorio. Norma do
  revisor, nao instrumento;
- **`OP-250`/`OP-252`** — `gate_orbitas_s1_311.js`, outro arquivo e outro gate.

Relacionada por classe e nao duplicata: `OP-240` (fonte nomeada que nao sustenta o uso que a
tarefa lhe da) e `OP-027` (entrega que existe e nao alcanca a proxima tarefa).

## Decisao

Encerrada em 2026-08-31. Conferi `research/tarefas/T-095/bundle/instrucoes.md` antes de tocar
em qualquer coisa: a subseção "3. CONFLITO 2 — o ramo (d) do seu critério de morte não tem
ferramenta que o execute aqui" já contém as três medições completas (a), (b), (c) e a instrução
"use a v2, e não a legada, e cite as duas" — o próprio montador de `T-095` já aplicou o menor
conserto que este achado pedia, antes deste achado existir como documento. `T-095` está
`concluída`, bundle congelado, nada a reescrever ali.

O achado ainda apontava valor real na prevenção ("a próxima tarefa que pré-registre o gate
volta a nomear a ferramenta legada"), e não havia norma nenhuma escrita para isso — busquei em
`research/governanca/` por `detector_tautologia_polinomial`/`detector-tautologia-v2` e não
achei nenhum acerto. Adicionei a `research/governanca/papeis/agente-cientifico.md` §0.3 ("O que
entra no bundle") a checagem: antes de citar por caminho um script de `legacy/`, conferir se
`research/evidencias/` já tem sucessor declarado, com este caso nomeado como exemplo.

Não toquei em nenhuma outra tarefa. Não fiz a segunda saída do "Custo estimado" (dar à v2 uma
entrada de candidata por arquivo) nem editei o dicionário embutido — o próprio achado marca
isso como "ordem de uma sessão" e uma escolha de política que cabe a quem formula a próxima
tarefa que precisar de veredito decisivo, não um defeito a consertar agora.
