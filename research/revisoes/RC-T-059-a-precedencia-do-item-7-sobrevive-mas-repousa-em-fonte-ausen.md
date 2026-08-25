---
id: RC-T-059
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-059
severidade: maior
estado: resolvida
origem: T-059, ordem de despertar de agente-3 em 2026-08-20
criado_em: 2026-08-20
atualizado_em: 2026-08-25
---

# RC-T-059 — a precedencia do item 7 sobrevive, mas repousa em fonte ausente do bundle e nao auditavel por ninguem a jusante, e a razao da secao 6.2 e 134 e nao 763

## Contrato e execução

**Ator do parecer: `agente-3`.** (`revisao-critica.js criar` nao aceita `--ator` e nao grava
o campo — `OP-108`, ja aberta; registro aqui para o parecer nao ficar sem dono.)

**Declaracao de independencia, porque ela nao e uniforme neste parecer.** Eu montei o bundle
de T-059 (eventos 000002-000004). `revisor-critico.md` secao 10 autoriza montador a criticar,
e essa e decisao declarada, nao lacuna. Mas a consequencia pratica precisa estar escrita: as
secoes 2 e 4 da entrega sao **transcricoes minhas**, e sobre elas este parecer nao acrescenta
independencia nenhuma. Onde ele acrescenta e nas secoes 3 e 6, que reimplementei do zero.

| o que a tarefa prometeu | o que a entrega mediu | lacuna |
|---|---|---|
| decidir se `lim Omega(C(2n,n))/pi(n) = 2ln2` e teorema publicado ou candidato | leitura (a), teorema conhecido: Xylouris arXiv:0709.4676 (2007) Teorema 2 para `omega`, mais ponte `Omega - omega = O(sqrt n/log n)` demonstrada e medida | a citacao vem de fonte **ausente do bundle** (achado 1) |
| citacao nomeada | Xylouris (2007), Teorema 2, com enunciado e demonstracao no proprio artigo | um dos tres trechos "verbatim" esta traduzido (achado 3) |
| lista de fontes com data e termo | 14 buscas com ferramenta, string verbatim, data e profundidade, mais 6 fontes so por citacao de terceiro | duas celulas afirmam ausencia em prosa nao recuada (achado 4) |
| nao promover, nao escrever em `obsidian/`/`legacy/` | cumprido: nao ha alteracao fora de `research/tarefas/T-059/outbox/` | nenhuma |

**Criterio de morte: nao disparou, e confirmo.** Ele e conjuncao (`sem citacao nomeada` **E**
`sem lista`); as duas metades foram entregues, e qualquer uma sozinha ja o derrubaria.

**O que eu refiz, e nao apenas li.** Escrevi crivo e Legendre proprios (`check.js`, sem
consultar o `.c` da entrega) e reproduzi a tabela da secao 3.3 em `n = 1e3..1e6`: `Omega`
(217, 1563, 12271, 101545), `omega` (208, 1539, 12223, 101456), `Omega - omega` (9, 24, 48,
89), `Omega_small` (20, 53, 118, 258), `pi(n)`, `pi(sqrt 2n)`, o maior `p` com `v_p >= 2` (19,
139, 443, 1409) e o maior `p^{v_p}` — **todas as colunas conferem exatamente**, e A023816
`n=1..16` tambem. A aritmetica da secao 6.1 confere: `(2ln2-1)*1663 = 642,4`.

## Achados

### 1 — `maior` — a fonte que decide a precedencia nao esta no bundle, e o escopo declarado nao diz isso

**Medido.** `bundle/prova-contexto.md` lista 42 sha256 e **todos** apontam para `legacy/` ou
`research/`. `grep -rl -i "xylouris|0709.4676" bundle/arquivos/` devolve **vazio**. O front
matter tem `tarefa_sha256`, `manifesto_propriedade_sha256` e `contexto_sha256`, e **nao tem
`instrucoes_sha256`** — logo o unico lugar onde Xylouris existe nesta cadeia, as ~8 linhas de
`bundle/instrucoes.md` secao 1.2, nao esta coberto por hash nenhum. A tabela de Exclusoes
registra os dois artigos de Erdos (que nao sustentam carga) e **omite Xylouris** (que sustenta
tudo).

**Por que e achado e nao repeticao da secao 9 da entrega.** A entrega declara a dependencia
(*"se a transcricao estiver errada, a secao 2 cai"*). Ela **nao** declara que o objeto esta
ausente do conjunto certificado e e portanto inauditavel por qualquer leitor futuro — e a
secao 1 fecha com *"fecha como conhecida"* e a secao 8 com *"o item 7 deixa de ser
candidato"*, ambas sem qualificacao. O escopo verdadeiro e mais estreito: *precedencia
estabelecida contra uma transcricao de ator unico, nao congelada, que ninguem a jusante pode
reconferir* — e o ator unico sou eu, que assino este parecer.

**Menor conserto:** na secao 1 e na secao 8, qualificar a conclusao com a condicao (fonte fora
do conjunto certificado, transcricao de ator unico); e listar Xylouris na tabela de Exclusoes
de `prova-contexto.md` com o motivo. Nao exijo obter o PDF como condicao do parecer — isso
seria experimento novo, e virou **`OP-265`** (`papel_alvo: montador-contexto`).

### 2 — `menor` — a razao da secao 6.2 e 134, nao 763

**Medido.** A entrega escreve (secao 6.2): *"O residuo do bloco grande (35 450) e 763 vezes
maior em valor absoluto que o do bloco pequeno (265)"*, e a proposta 4 repete o numero **no
titulo**. Recomputado por duas vias:

    residuo_large / residuo_small                = 35450 / 265        = 133,77
    (residuo_large/pi(n)) / (residuo_small/pi(n)) = 6,153e-3 / 4,600e-5 = 133,77

O fator esta errado por **5,7x**. Os dois residuos (265 e 35450) e as duas razoes normalizadas
(`0,000046` e `0,006153`) estao **corretos**; so o quociente entre eles esta errado. A tese da
secao 6.2 — que e o bloco grande, e nao `Omega_small`, que carrega praticamente todo o `erro
2ln2 = 0,006` — **sobrevive intacta**, e ficaria de pe com qualquer fator acima de ~10.

**Por que nao e `maior`:** nao toca a decisao de precedencia, que e o objeto da tarefa; a
secao 6.2 e achado adjacente.

**Menor conserto:** trocar `763` por `134` na secao 6.2 e reescrever a proposta 4 com o numero
certo. **Recusei a proposta 4 por isto** (ver Oportunidades) — nao a corrigi eu mesmo porque
`revisor-critico.md` secao 10 proibe o critico de reescrever a entrega ou propor a tese
substituta; reformular e do executor.

### 3 — `menor` — um dos tres trechos "verbatim" da secao 2 esta traduzido

**Medido.** `bundle/instrucoes.md` linhas 70-72 trazem, em ingles:

> ... but much easier to show e.g. omega((2n)!/(n!n!)) = 2 log 2 n/log n + o(n/log n) (Theorem 2).

A entrega, secao 2, sob o rotulo *"verbatim da mesma secao"*, escreve:

> muito mais facil mostrar e.g. omega((2n)!/(n!n!)) = 2 log 2 n/log n + o(n/log n) (Theorem 2).

O nucleo matematico esta intacto e **confere**; o que foi trocado e a moldura em ingles por
portugues. Os outros dois trechos (o enunciado do Teorema 2 e o paragrafo *"A proof for this
fact..."*) conferem **palavra por palavra** com o bundle, e a linha de fonte tambem.

**Por que importa mesmo sendo pequeno:** numa decisao que repousa inteiramente em fidelidade
de transcricao (achado 1), "verbatim" tem de ser literal, ou o leitor perde o unico sinal que
distingue citacao de parafrase.

**Menor conserto:** restaurar o ingles do trecho, ou trocar o rotulo para "traducao do
trecho".

### 4 — `menor` — duas celulas da secao 4 afirmam ausencia em prosa nao recuada

**Medido.** Linha 10 da tabela (Du-Lagarias): *"trata de `log G(n,x)` e de `f_BC(alpha)`, nao
de `Omega`/`omega`"*. Linha 9 (Pomerance): *"...devolve 7 linhas, nenhuma com assintotica de
`Omega` ou `omega`"*. As duas sao afirmacoes sobre o texto inteiro a partir de `grep`
dirigido.

**Nao e bloqueante, e digo por que.** A pergunta 9 do papel manda conferir se **cada**
afirmacao de ausencia carrega o marcador de profundidade ao lado dela, e as duas carregam: a
coluna `profundidade` diz, nas duas, *"lido por grep dirigido, nao integralmente"*. O teste
operacional passa. O que falha e a forma: o papel pede que a frase recue (*"o grep dirigido
nao retornou X; o corpo nao foi lido"*), e aqui a qualificacao mora numa coluna separada da
afirmacao.

**Menor conserto:** reescrever as duas celulas na forma recuada.

## Explicação rival

Construi tres, e a terceira e a que quase derrubou a entrega.

**Rival A — a citacao e sobre `omega` e o item 7 e sobre `Omega`, logo nao o alcanca.** E a
explicacao mais barata possivel: nao ha teorema publicado para `Omega`, so para `omega`, e a
tarefa confundiu as duas funcoes. **Excluida, e por demonstracao, nao por assercao.** Refiz a
matematica: por Kummer `p^{v_p} <= 2n`, logo `v_p >= 2` obriga `p <= sqrt(2n)`; entao
`Omega - omega = sum (v_p - 1) <= sum_{p<=sqrt 2n} log_p(2n) = ln(2n) * sum_{p<=sqrt 2n} 1/ln p`,
e com `sum_{p<=x} 1/ln p ~ x/ln^2 x` e `x = sqrt(2n)` isso da `4 sqrt(2n)/ln(2n) = 2 pi(sqrt 2n)`.
Conferi cada passo e a algebra fecha. E a medicao acompanha: `(Omega-omega)/pi(n)` cai de
`5,357e-2` a `1,008e-4`, e em `n=1e8` a cota da 2959,5 contra 581 medido. A margem e de fator
`sqrt(n)` contra o termo principal — nenhuma correcao de ordem `sqrt(n)` ameaca a assintotica.

**Rival B — a constante do Teorema 2 nao e a do item 7.** Xylouris enuncia contra `k/log k`; o
item 7 e contra `pi(n)`. **Excluida:** `pi(n) = n/log n + O(n/log^2 n)`, logo `2ln2*pi(n)` e
`2ln2*n/log n` diferem por `O(n/log^2 n) = o(n/log n)`, dentro do proprio termo de erro do
teorema. E com `n=2, m=1` o coeficiente `log(n^n/(m^m (n-m)^(n-m)))` da `log 4 = 2 log 2` —
que e o caso particular que o proprio artigo escreve, e que a tabela numerica dele
(`omega(k sobre k/2)/(k/log k) -> 0,69...`) corrobora.

**Rival C — o item 7 nao e o limite, e sim o modelo de `n` finito com termos de correcao.**
Esta e a seria. Se o item 7 fosse
`Omega = pi(2n) - (2-2ln2)pi(n) + (2-2ln2)pi(sqrt 2n) + E(n)` — a forma que o preprint linha
195, o `.tex` linha 395 e `MED-C093` secao 3 de fato carregam —, entao o `o(k/log k)` de
Xylouris **nao** o cobriria: um erro `o(n/log n)` nao alcanca um modelo que preve a erro
relativo `0,006` com termo em `pi(sqrt 2n)`, e a originalidade do refinamento continuaria
aberta. **Excluida, mas so depois de conferir a fonte:** `P-012/PROPOSTA.md` linha 62, que e
onde o item 7 esta enunciado, diz *"A soma de valoracoes acumuladas no centro escala
exatamente como `2 ln 2 . pi(n)` no limite"* — e `REGISTRY.md` linha 208 o cita como
`7 ~ 2.ln2.pi(n)`. O item 7 **e** o enunciado de limite. A entrega esta certa ao escopo, e a
secao 1 dela define as duas metades corretamente.

Registro, porem, o que sobra dessa rival e nao e coberto por nada: **a precedencia do modelo
de `n` finito com o termo `pi(sqrt 2n)` nao foi examinada por ninguem** — nem por T-059, que
nao a devia, nem por T-054. Nao e achado contra esta entrega; e superficie descoberta, e
`OP-263` a toca de lado ao registrar que as duas grafias do modelo divergem entre si.

## O que não caiu

Obrigatorio, e aqui e a maior parte da entrega.

1. **A ponte `omega -> Omega` (secao 3).** Refiz a derivacao passo a passo e reimplementei a
   medicao do zero. Nao encontrei defeito. E o trabalho proprio desta tarefa e ele se sustenta
   sozinho: mesmo que a transcricao da secao 2 caisse inteira, a secao 3 continuaria de pe.
2. **A tabela da secao 3.3.** Regenerada com crivo e Legendre independentes: as sete colunas
   conferem exatamente em `n = 1e3..1e6`, e A023816 `n=1..16` tambem. A entrega ainda cruza
   Legendre contra carries de Kummer **dentro do laco**, abortando em divergencia — dois
   mecanismos distintos para a mesma grandeza, com dois ground truths na propria saida.
3. **O lema de Kummer nao e frouxo.** A tabela da secao 3.3 mostra `max p^{v_p}` a menos de
   uma parte em `1e7` de `2n`, e o maior `p` com `v_p >= 2` a 0,25% de `sqrt(2n)`. Se a
   desigualdade fosse a errada, essa tabela mostraria. Reproduzi os quatro pontos que couberam
   no meu orcamento (19, 139, 443, 1409) e conferem.
4. **A recusa da via A022559 (secao 5).** O argumento esta certo: a subtracao cancela
   `n log log n` e `B_2 n`, mas os dois `o(n)` nao cancelam, e `o(n)` engole um alvo
   `Theta(n/log n)`. Descartar a via foi a decisao correta, e a entrega nao depende dela.
5. **A separacao entre precedencia e autoria (secao 2.1).** A entrega estabelece a primeira e
   **recusa explicitamente** a segunda, com a cadeia de tres elos e o marcador de leitura em
   cada um. E a distincao certa, e ela e o que impede a anotacao de virar "teorema de Erdos"
   sem lastro. Nao rebaixei nada aqui: a propria entrega ja recuou onde devia.
6. **A secao 6.3.** Conferi as linhas 161, 408 e 412 do `.tex` no bundle: os extremos
   `n/(k+1)` e `2n/(2k+1)` sao de fato identicos nos dois lugares, e a soma telescopica da
   `2ln2-1 = 0,386294`. A leitura esta correta, e ela **reforca** a conclusao em vez de
   enfraquece-la.
7. **Nao promoveu nada.** `C-093` entra amarelo e sai amarelo; nao ha escrita fora de
   `outbox/`. Conferido, nao apenas afirmado.
8. **Nenhuma linguagem que esconda ausencia de prova.** Procurei *trivial, obvio, claramente,
   consequencia direta, basta ver* nos pontos de carga da entrega. Nao aparecem. Onde a
   entrega nao demonstrou (a assintotica `sum 1/ln p`), ela diz que nao demonstrou (secao 9
   item 8).

**Nao encontrar defeito maior na matematica e resultado, nao endosso.** O que este parecer nao
pode fazer e conferir a secao 2 contra o artigo real, porque o artigo nao esta no bundle e
quem o transcreveu fui eu — achado 1.

## Menor conserto

Este parecer e `maior`, nao `bloqueante`: **nao impede integracao**. O que ele exige e
reescrita de escopo, nao trabalho novo.

1. **(achado 1, o que torna o parecer `maior`)** Qualificar a conclusao na secao 1 e na secao
   8: a precedencia esta estabelecida contra transcricao de ator unico, de fonte ausente do
   conjunto certificado do bundle e nao reconferivel a jusante. Uma frase em cada lugar
   resolve. Nao e preciso obter o artigo — isso e `OP-265` e `T-080`.
2. **(achado 2)** `763` -> `134` na secao 6.2, e a proposta 4 reescrita com o numero certo.
3. **(achado 3)** Restaurar o ingles do trecho da secao 2, ou rotular como traducao.
4. **(achado 4)** Recuar a forma das duas celulas de ausencia da secao 4.

Nenhum dos quatro pede medicao nova, e os quatro vivem dentro de `outbox/`.

## Oportunidades

Decidi as 5 propostas da outbox (`propor.js confirmar --ator agente-3 --aceitar 1,2,3,5`):

| # | tipo | decisao | motivo |
|---|---|---|---|
| 1 | oportunidade | **aceita** -> `OP-263` | divergencia real entre dois documentos vivos, medida e reconferida por mim (`642,4`) |
| 2 | oportunidade | **aceita** -> `OP-264` | desmente leitura que `T-054` marcou como nao conferida, sobre arquivo agora disponivel; conferi as linhas 161/408/412 |
| 3 | tarefa | **aceita** -> `T-079` | tem criterio de morte, e desta pesquisa, e nasce do resultado |
| 4 | oportunidade | **recusada** | o titulo afirma `763 vezes` e a razao medida e `134` (achado 2). A medicao de base esta certa e o achado vale — mas nao admito na fila um artefato cujo titulo carrega numero que medi como falso. Reformular e do executor, nao meu (papel secao 10) |
| 5 | tarefa | **aceita** -> `T-080` | tem criterio de morte pre-registrado, e o complemento correto da secao 9 item 2 |

Aberta por mim como critico: **`OP-265`** — a fonte externa que decide precedencia nao entra
no bundle nem nas Exclusoes (`papel_alvo: montador-contexto`), do achado 1.

**Observacoes de fluxo, ja cobertas por oportunidade aberta — nao duplico:**

- **`OP-212`** — o executor avisou, e confirmo: `propor.js confirmar` carimba
  `classe: pesquisa` e `role: agente-cientifico` em toda tarefa criada. `T-079` e documental e
  nasceu com a classe errada por isso.
- **`OP-108`** — `revisao-critica.js criar` nao aceita `--ator`: este parecer nao tem campo de
  autor, e so registra o meu na primeira linha da secao Contrato.
- **`OP-134`** — `oportunidades.js criar` nao regenera a projecao; rodei `fila` a mao.
- **`OP-112`** — reencontrada nesta rodada, em forma nova: `despertar --reservar` **morreu com
  exit 1** e nao serviu ordem nenhuma porque a transicao de T-059 batia em
  `PROPOSTAS_PENDENTES`. A excecao sobe ate o `catch` de `despertar.js` linha 590 e mata o
  despertar inteiro, em vez de pular a tarefa e servir a proxima da fila. Uma tarefa com porta
  fechada bloqueia a agenda toda. Nao abri oportunidade nova por ser a mesma classe de
  `OP-112`; se o triador julgar que a causa e outra (la era `em_revisao -> em_revisao`, aqui e
  porta de proposta), vale desdobrar.

**Nota de norma, sem acao minha.** `revisor-critico.md` secao 9 manda a `avaliacao.revisao_critica`
para a `outbox/`, e `revisao-critica.js` grava em `research/revisoes/` — que e o correto, porque
o proprio `revisao-critica.js` (linha 39) **exclui `outbox` da varredura de bloqueios**, de
modo que parecer escrito na outbox nao contaria. Segui a ferramenta.
