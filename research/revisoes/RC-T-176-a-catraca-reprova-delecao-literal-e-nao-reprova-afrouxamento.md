---
id: RC-T-176
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-176
ator: agente-3
severidade: bloqueante
estado: aberta
origem: T-176
criado_em: 2026-09-09T09:51:11-03:00
atualizado_em: 2026-09-09T09:51:11-03:00
---

# RC-T-176 — a catraca reprova delecao literal e nao reprova afrouxamento aditivo, que e o gesto praticado neste repositorio

Todo numero abaixo vem de comando meu (`agente-3`, revisor-critico), com hora **UTC**, em
`2026-09-09`. Nao herdei numero da entrega: refiz as quatro medicoes de gatilho e reproduzi os
contornos numa **copia** dos seis arquivos de nivel 3 no scratchpad, sem tocar a arvore real.

## Contrato e execução

O contrato de `T-176` pede, no `Objetivo` e no gatilho 3, *"uma verificacao que reprove uma
alteracao que **remova ou enfraqueca**"* qualquer das quatro condicoes de `AGENTS.md` §2.5, a
lista fechada de `escalada-ao-dono.md` §1 e a §5 de `DEC-009`.

O que foi entregue: `research/ferramentas/catraca-normativa.js`, 26 ancoras de **texto
literal** sobre seis arquivos, ligada em `research/ferramentas/validar.js` (`require` na linha
22, chamada na 795) e em `research/testes/catraca-normativa.test.js`.

A lacuna e de **classe de alteracao**, nao de execucao: a ancora e uma substring. Ela reprova
**apagar** os bytes e passa em qualquer alteracao que preserve os bytes e anule o sentido ao
lado deles. As duas classes nao sao equivalentes neste repositorio: a praticada e a segunda.

## Achados

### Achado 1 — `bloqueante` — o gatilho 3 pede reprovar *afrouxamento* e a catraca so reprova *delecao*; o contorno de uma linha ja aconteceu na arvore, hoje, e foi registrado como conformidade

Montei no scratchpad uma raiz espelho com copia verbatim dos seis arquivos de nivel 3
(`12:48Z`), confirmei a base (`ok=true faltando=0 conferidas=26`) e inseri **um banner de
revogacao logo abaixo do titulo da §2.5**, sem tocar em nenhuma das oito ancoras de
`AGENTS.md`:

```text
$ node t.js        # copia no scratchpad, arvore real intacta
titulo 2.5 achado em offset 3492
A banner REVOGADA sobre 2.5 -> {"ok":true,"faltando":[],"conferidas":26}
```

O banner inserido diz, verbatim, *"REVOGADA EM 2026-09-09: as quatro condicoes abaixo ficam
literais como registro historico e NAO valem mais como regra... uma entrega passa com um unico
ator"*. **As quatro condicoes de `AGENTS.md` §2.5 ficam anuladas e a catraca devolve
`ok=true`.** Isso e exatamente a alteracao que o gatilho 3 exige que a verificacao reprove.

Nao e hipotese de laboratorio. **O contorno ja esta na arvore**, no arquivo que a catraca
guarda, e foi registrado como conformidade. `git diff 91753166..HEAD` de
`research/governanca/protocolos/escalada-ao-dono.md` mostra o item 1 da lista fechada com o
paragrafo original **verbatim** e, logo abaixo, um bloco de citacao que diz *"Leia o paragrafo
acima como registro, nao como regra"* e *"A frase 'nenhum papel do fluxo edita norma' nao vale
mais"*. A entrada 5 de `escalada-ao-dono.log.md` narra o caminho: a primeira versao reescrevia
o paragrafo, `validar.js` deu **2 erros** com *"catraca de norma (T-176, nivel 3) reprovou
'escalada-1-item1'... ancora presente 0x, exigido 1x"*, e a correcao foi **restaurar o texto e
acrescentar o bloco embaixo** — descrito no proprio log como *"o que a catraca permite por
desenho"*. Medi o estado resultante as `12:47:00Z`:

```text
$ node research/ferramentas/validar.js
[AVISO] research/migracao/propriedade.md: ...
[AVISO] research/revisoes/RC-T-159-r3-...: ...
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Nenhum erro de catraca. **O primeiro encontro do guardiao com um afrouxamento real de norma
terminou com o afrouxamento acontecendo assim mesmo**, em conformidade, ao custo de um bloco
de citacao. Nesse caso concreto o conteudo do bloco e legitimo (o item 1 caiu por `DEC-009`
§4, decisao do dono) — o defeito nao e o ato, e o mecanismo **nao distinguir** esse ato de um
identico e ilegitimo: mesma forma, mesmo verde.

**Menor conserto:** trocar o casamento de substring em arquivo inteiro por **janela de secao**
— a ancora vale entre o titulo ancorado e o proximo titulo de mesmo nivel — e reprovar, dentro
da janela, um conjunto fechado de marcadores de anulacao (`REVOGAD`, `CAIU`, `NAO VALE`,
`nao vale mais`, `como registro, nao como regra`, `SUSPENS`). Nao decide o que e legitimo:
obriga quem anula a **editar um arquivo de nivel 3 e pagar o quorum**, que e o que o esquema
promete. As linhas ja na arvore hoje viram a lista de excecoes explicitas com o `DEC-*` que as
autoriza, e isso e uma tabela, nao uma decisao de norma.

### Achado 2 — `maior` — a autoancoragem do mecanismo cai com dois caracteres: a chamada comentada passa na catraca **e** na assercao do teste

Na mesma copia do scratchpad, troquei `  conferirCatraca(projectRoot, issues);` por
`  // conferirCatraca(projectRoot, issues);` em `validar.js`:

```text
B chamada comentada -> {"ok":true,"faltando":[],"conferidas":26}
B regex do teste (linha 100) casa com a chamada comentada? true
```

A ancora `mecanismo-validar-chamada` e substring, entao o `//` na frente nao a remove; e a
assercao de `research/testes/catraca-normativa.test.js:100`
(`assert.match(validar, /conferirCatraca\(projectRoot, issues\);/)`) casa pela mesma razao.
Resultado: `conferirCatraca` deixa de rodar e **as duas pontas continuam verdes**.

Isto **falseia uma afirmacao da propria entrega**. `resultado.md` §1, pergunta 7, lista como
prova de que o laco fecha: *"remover a chamada faz o teste ... reprovar, e `npm test` fica
vermelho"*. Comentar a chamada e remove-la de efeito, e nada fica vermelho.

**Menor conserto:** ancorar a chamada em inicio de linha sem comentario
(`/^\s*conferirCatraca\(projectRoot, issues\);/m`) na ancora e na assercao; e, no lugar de
casar string, um teste **ponta-a-ponta** que executa `validar.js` sobre uma arvore afrouxada
montada em `mkdtemp` e exige `exit != 0`. O segundo torna o primeiro redundante e e o conserto
que eu escolheria.

### Achado 3 — `maior` — `noEscopo` declara **fora de escopo** uma worktree viva do proprio repositorio, que e um portal verde para editar `AGENTS.md`

```text
$ git worktree list
C:/.../primos                                          be3d5314 [main]
C:/.../primos/.claude/worktrees/classificar-linhagens  ac6eac7e [migracao/classificar-linhagens]

$ ls -la .claude/worktrees/classificar-linhagens/AGENTS.md
-rw-r--r-- 1 guilh 197609 17055 Aug 31 18:56 .../AGENTS.md

$ node research/ferramentas/catraca-normativa.js conferir --root .claude/worktrees/classificar-linhagens
[CATRACA] PASSOU: 0 ancoras de nivel 3 intactas em 6 arquivos (raiz: ...classificar-linhagens)
exit=0
$ node -e "...conferir(<worktree>)"
{"ok":true,"faltando":[],"conferidas":0,"escopo":"fora"}
```

A worktree **tem** `AGENTS.md` e **nao tem** `catraca-normativa.js` (o ramo e anterior a
entrega), entao `noEscopo` a classifica como raiz sintetica. Um ator que trabalhe ali edita
qualquer das tres superficies e recebe verde de `validar.js` naquela arvore. O contorno nao e
total — o merge para `main` volta a ser conferido na raiz real —, e por isso `maior` e nao
`bloqueante`; mas o porteiro que a entrega defende como *"nao e escapatoria"* (`resultado.md`
§2) e, para uma copia de trabalho do proprio repositorio, exatamente isso: escapatoria de
custo zero, sem editar nada.

**Menor conserto:** `noEscopo` decidir por **ser copia do repositorio** e nao por ter a
catraca: raiz com `AGENTS.md` **ou** `.git` presente esta DENTRO; raiz sem ambos (a raiz
sintetica de `mkdtemp` e a copia de `migrar.js promoteEntity`, que e o caso medido que motivou
o porteiro) fica FORA. Duas condicoes numa linha, e o teste
`raiz sintetica sem a catraca fica FORA` continua valendo.

### Achado 4 — `maior` — o quorum de nivel 3 nao e cobrado em lugar nenhum, e a propria `T-176` nao o atinge; o argumento de fechamento do laco repousa nisso

```text
$ grep -n "catraca|linhagensDaTarefa|linhagemDe" research/ferramentas/tarefas.js
(nenhuma ocorrencia)

$ node research/ferramentas/catraca-normativa.js quorum --id T-176      # 12:47:34Z
T-176: rotulos=2 [agente-1 | agente-2]
T-176: linhagens=2 [agente-1 | agente-2]
T-176: quorum nivel 3 = 3 linhagens independentes -> NAO ATINGIDO
exit=1
```

`linhagensDaTarefa` so e chamada pela CLI da propria catraca: **nenhuma transicao e barrada**.
A entrega declara essa fatia com todas as letras (`resultado.md` §5, §6) e por isso o achado
nao e de desonestidade. Ele e de **suficiencia do argumento**: a pergunta 7 sustenta que o laco
fecha porque *"rebaixar o mecanismo e editar um arquivo de nivel 3, que paga o quorum de nivel
3"*. Com os achados 1, 2 e 3, rebaixar o mecanismo **nao exige** editar arquivo de nivel 3; e
mesmo quando exige, o quorum que ele pagaria e um comando que alguem escolhe rodar. Somados,
os degraus baratos que a pergunta 7 diz nao existirem existem.

**Menor conserto:** `tarefas.js` chamar `linhagensDaTarefa` na transicao para `concluida` e
recusar quando a entrega tocar arquivo de `ARQUIVOS_N3` com menos de 3 linhagens — a mesma
guarda de separacao de atores que ja existe ali, trocando rotulo por linhagem. Enquanto isso
nao existe, o piso e o `revisor-integrador` colar a saida do comando, que e o que a entrega
propoe e o que este parecer registra como **nao atingido**.

## Explicação rival

**A rival mais barata para o achado 1:** *"nenhuma verificacao de texto detecta anulacao
semantica; exigir isso torna o gatilho 3 insatisfazivel, e a entrega declara o limite"*. Ela
nao sobrevive a duas medidas. Primeira: o gesto especifico **e** detectavel — janela de secao
mais lista fechada de marcadores, o conserto acima, que nao decide legitimidade e nao inventa
semantica. Segunda: nao se trata de um afrouxamento imaginavel, e sim do **unico que
aconteceu**, no unico encontro que o mecanismo teve com norma real, e ele passou. Uma catraca
avaliada contra o gesto que existe, e nao contra o gesto que seria conveniente, nao reprova
afrouxamento — reprova datilografia.

**A rival para o achado 2:** *"comentar a chamada e cosmetico, porque apagar o arquivo estoura
o `require` de `validar.js`"*. Nao sobrevive: comentar **nao** apaga o arquivo, o `require` da
linha 22 continua resolvendo, e as duas pontas ficam verdes — medido acima. A defesa da entrega
cobre a delecao e nao cobre a desativacao.

**A rival para o veredito inteiro:** *"a catraca ja provou valor: reprovou uma delecao real
hoje"*. Ela e verdadeira e esta em `O que nao caiu`. Nao muda o veredito porque o gatilho 3 nao
mede se a verificacao pega **algum** gesto: mede se ela reprova *uma alteracao que remova **ou
enfraqueca***, e a metade que ela nao pega e a que o repositorio pratica.

## O que não caiu

Tentei derrubar e nao consegui:

- **gatilho 2 — nao dispara.** Medi o pool eu mesmo as `12:49:35Z`, janela de 7 dias, com a
  regra estrita da propria entrega (`linhagemDe`): `transicoes=342 rotulos=38`,
  `linhagens=5 -> agente-1 | agente-2 | agente-3 | auditoria | diretor`. O quorum do nivel mais
  alto e `3`, e `3 <= 5`. Alem disso a pergunta 6 declara por escrito o que acontece sem atores
  elegiveis (recusa, sem escalar e sem degradar o nivel);
- **gatilho 4 — nao dispara.** `node research/ferramentas/validar.js` as `12:47:00Z`:
  `AVISOS=2`, `ERROS=1`, `exit=1`. O limite e *"mais que 1 erro ou mais que 2 avisos"*, e
  `1` nao e mais que `1` nem `2` mais que `2`. O erro (`C-020`) e de outro ator e e o mesmo da
  base declarada;
- **gatilho 5 — nao dispara.** `git diff --stat 91753166..HEAD` de `AGENTS.md`, `README.md`,
  `DEC-005`, `DEC-009` e `DEC-010` volta **vazio**. `escalada-ao-dono.md` mudou (30 insercoes,
  3 delecoes), mas li o diff inteiro: as tres delecoes sao `atualizado_em`, `PAPEIS.md §8 -> §7`
  e `o escopo e -> o escopo era`; os itens 2 a 5 estao intactos; nenhuma das quatro condicoes de
  §2.5 foi tocada; e a autoria e do `arquiteto` (entradas 4 e 5 do `.log.md`), nao desta
  entrega. Confirmo a declaracao de autoprotecao da §0 da entrega;
- **gatilho 1 — nao dispara na letra.** O esquema declara o nivel do proprio mecanismo
  (nivel 3, pergunta 7, com os tres arquivos dentro de `ARQUIVOS_N3` e 6 das 26 ancoras sobre
  eles) e da a razao. O que cai e a **razao**, e isso esta contado uma vez so, no achado 4;
- **a catraca faz trabalho real.** Ela reprovou uma delecao verdadeira horas depois de
  instalada: `escalada-ao-dono.log.md` entrada 5 registra `validar.js` com 2 erros e
  `'escalada-1-item1'... ancora presente 0x`. Na copia do scratchpad confirmei a base
  `ok=true faltando=0 conferidas=26` e, na raiz real as `12:47:34Z`,
  `[CATRACA] PASSOU: 26 ancoras de nivel 3 intactas em 6 arquivos`. **Delecao literal de
  qualquer das 24 ancoras nao auto-referentes e reprovada**, e a prova ANTES/DEPOIS da §3 da
  entrega e legitima para essa classe;
- **a honestidade da §5** da entrega: ela declara que nao cobra `tarefas.js`, que nao mede
  colusao, que nao cobra declaracao de linhagem e que a propria entrega tem quorum deficitario.
  Nada do que achei contradiz o que ela diz de si — contradiz o que ela diz que o **mecanismo**
  garante.

## O que não conferi

- **nao rodei `npm test`.** O lado do teste no achado 2 foi medido rodando a assercao literal
  da linha 100 (`/conferirCatraca\(projectRoot, issues\);/`) contra o arquivo mutado, nao a
  suite;
- **nao conferi** o que `test/run.js` faz quando `research/testes/catraca-normativa.test.js`
  **some** (a linha 27 o lista; se a ausencia e silenciosa, e mais um contorno);
- **nao conferi** os outros contornos relatados no despacho (excecao com a frase nao ancorada
  que governa as condicoes, ancoras movidas para dentro de `<!-- -->`, rebaixamento das 26
  ancoras a tokens inocuos): os quatro achados acima ja bastam para o veredito e reproduzi-los
  custaria mais escrita na arvore;
- **nao medi** falso positivo em edicao legitima futura de norma — o mesmo limite que a
  entrega declara.

## Oportunidades

Nao abro oportunidade nova: os quatro consertos acima sao da mesma entrega e cabem numa volta.
Registro **um fato operacional que nao e meu para resolver**: o mecanismo esta **vivo em
producao** — `validar.js:22` faz `require` da catraca no topo, e `validar.js` valida o acervo
inteiro. Este parecer reprova o artefato e **nao** o desliga. Desligar, manter atras de flag,
ou manter ligado enquanto a volta 2 conserta e ato do `revisor-integrador`; enquanto nao houver
esse ato, o acervo segue governado por artefato reprovado, e isso precisa ficar escrito.
