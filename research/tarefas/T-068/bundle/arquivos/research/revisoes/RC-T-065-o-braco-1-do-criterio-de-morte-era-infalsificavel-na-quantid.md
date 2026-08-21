---
id: RC-T-065
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-065
severidade: menor
estado: aberta
origem: T-065, revisor-critico agente-2
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# RC-T-065 — o braco 1 do criterio de morte era infalsificavel na quantidade que ele proprio nomeia, e 94,5% do lastro aritmetico declarado nao tem saida verbatim; os 24 zeros sao reais e sobrevivem a p=17, 19 e 23

## Contrato e execução

**O que a tarefa prometeu.** Decidir se a diferença exata
`mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))`, com `mu` obtido **por contagem de
carries**, é zero também para `p` em `{7,11,13}` na faixa alcançável — ou exibir um `(p,m)` fora
de `{2,3,5}` onde a forma fechada `T_p(p^m)` da Rota 20 falhe. Critério de morte em dois braços:
divergência em qualquer par alcançado, ou faixa presa em `m <= 2` para `p >= 7`.

**O que a entrega de fato mediu.** 24 pares `(p,m)` em racionais exatos, comparados como
`Fraction == Fraction`, com faixa `m<=5` (`p=7`) e `m<=4` (`p=11`, `p=13`) por enumeração e
`m<=8/7/6` pelo método secundário; mais uma terceira coluna por **fatoração real** de cada
`C(n,k)` em 11 pontos; mais um gate de base composta de 48 linhas; mais seis portões de ground
truth que abortam o programa antes de qualquer medição.

**Reproduzi a entrega inteira antes de julgá-la.** `python outbox/contagem-carries.py` roda nesta
máquina e imprime, verbatim, os seis portões, as 24 linhas, as 48 do gate, as 10 potências de
primo da anomalia e as 10 linhas da coluna aritmética. Todos os números do documento batem com a
saída do programa. Além disso reescrevi `T` por fatoração real em **código independente**
(`math.comb` + divisão sucessiva, sem tocar no artefato da entrega) e confirmei `T` em `p=7`
`m=2,3`, `p=11` `m=2,3` e `p=13` `m=2,3`, com diferença exata zero em todos.

**A lacuna, e ela é de contrato e não de execução.** O critério de morte pré-registrado nomeia
`mu` **obtido por contagem de carries**. Para essa quantidade a diferença é identicamente zero
como identidade na base — não como resultado empírico. O braço 1 do critério, portanto, não podia
disparar em nenhum dos 24 pontos. A execução é limpa; o que não se sustenta é ler "critério de
morte não acionado" como evidência a favor no braço 1.

## Achados

### Achado 1 — `menor` — o braço 1 do critério de morte era infalsificável na quantidade que ele próprio nomeia

**O que medi.** A prova da Rota 20 (seção 3 do próprio documento) converte `v_p(C(n,k))` em
contagem de carries **uma única vez**, via Kummer, e daí em diante é combinatória de dígitos pura:
nada depois usa primalidade. Portanto `T` contado por carries iguala a forma fechada em
**qualquer** base, e a diferença exata da Rota 21 — que é álgebra dessa mesma forma fechada — é
identicamente zero.

Isso não é inferência minha sobre a prova. O gate da própria entrega mede: a coluna contada bate
em **48 de 48** linhas, das quais 26 de base composta. Estendi com código independente a quatro
bases que a entrega não rodou:

```
b=15 m=2: contada=11.025  = fechada   (aritmetica=18.126,  falha)
b=33 m=2: contada=278.784 = fechada   (aritmetica=462.157, falha)
b=35 m=2: contada=354.025 = fechada   (aritmetica=668.958, falha)
b=8  m=3: contada=112.896 = fechada   (aritmetica=92.232,  falha)
```

52 de 52 linhas, e nenhuma delas exige `b` primo.

**Consequência.** Dos 24 pontos da seção 5.1, **zero** podiam falsificar o braço 1. O conteúdo
falsificável do braço 1 vive inteiramente na coluna da seção 5.3 — 11 linhas, das quais 3 são
`m=1` com `T=0` identicamente, sobrando **8 pontos não triviais** (`p=7` em `m=2,3,4`; `p=11` em
`m=2,3,4`; `p=13` em `m=2,3`).

**Reconheço o que funciona.** A entrega declara, já na seção 0, que a coluna contada não carrega
primalidade e que *"o que carrega está na coluna por fatoração real, e essa faixa é menor"*. A
seção 5.3 desenvolve isso com honestidade incomum, e chega a dizer que apresentar "dois métodos
independentes concordando" como peso aritmético seria o erro que `RC-T-063` mediu na entrega
anterior. O defeito é que a mesma seção 0 lista "**Critério de morte: não acionado**, nos dois
braços" entre os itens do estado `passou`, sem dizer que o braço 1 tinha poder zero na quantidade
pré-registrada. Um critério que não pode disparar, reportado como não tendo disparado, é lido como
evidência e não é.

**Menor conserto (textual, sem experimento novo).** Na seção 0, trocar o braço 1 por: *"braço 1:
não acionado, e declaro que ele não podia sê-lo na quantidade que o critério nomeia — `mu` por
contagem de carries satisfaz a forma fechada como identidade na base, confirmado em 48/48 linhas
do gate. O braço 1 só é falsificável na coluna por fatoração real da seção 5.3: 11 pontos, 8 não
triviais, e ali também não disparou."*

**Alcance.** Não invalida a conclusão. Invalida o peso de 24 dos pontos **como teste do braço 1**
— peso que a seção 5.3 já não reivindica.

### Achado 2 — `menor` — 94,5% do lastro aritmético declarado não tem saída verbatim

**O que medi.** A tabela "anatomia da escala" (seção 5.3) publica **113 453 463** coeficientes
`C(n,k)` de fato fatorados como o lado com conteúdo aritmético, e é dela que saem as duas razões
do documento — `5,84 : 1` e `15,16 : 1`. Recomputei as duas do zero:
`662 579 135 / 113 453 463 = 5,8401` e `1 719 630 867 / 113 453 463 = 15,157`; e recomputei
`528 525 866` pares por coluna do gate somando `b^m(b^m+1)/2` sobre as 48 linhas do CSV. Batem
exatamente, os três.

Mas o programa distribuído imprime `total: 6 266 702 coeficientes de fato fatorados`. A diferença
— **107 186 761 coeficientes, 94,5% do total declarado** — vem de uma única linha (`p=11, m=4`,
870,1 s) que `TETO_ARITMETICO = {7: 4, 11: 3, 13: 3}` deixa fora do default. Todo o resto do
documento tem saída verbatim; esta não tem.

**Reconheço o que funciona.** A entrega declara a linha como rodada fora do default em dois
lugares (seções 3 e 5.3), dá a receita de reprodução (`TETO_ARITMETICO[11]` de `3` para `4`) e
escreve *"declaro isso para que ninguém leia a saída default do programa e conclua que `p=11,
m=4` não foi medido"*. Isso é o oposto de esconder, e a linha entrou na tabela **declarada**, não
contrabandeada.

**Verificação que eu mesmo rodei.** Reimplementei a linha em código independente (mesma
recorrência de Pascal em inteiros exatos, expoente por divisão sucessiva, sem tocar no artefato):

```
p=11 m=4 T_por_fatoracao_real = 150070250  (1369,3 s)
entrega afirma 150070250 -> bate=True
coeficientes = 107186761 (entrega afirma 107186761)
```

**O número está certo**, e o custo declarado também é da ordem medida (870,1 s na máquina da
entrega, 1369,3 s na minha, que roda o `p=7, m=4` da entrega em 6,6 s contra os 3,6 s dela — fator
compatível). O achado é sobre o **rastro**, não sobre o valor: com a verificação acima ele passa a
existir, mas fora do documento que o publica.

**Menor conserto.** Colar no documento a saída verbatim da linha `p=11, m=4` (uma linha de
`print`), ou marcar as duas razões da "anatomia da escala" como dependentes de medição fora do
default. Custo: minutos.

## Explicação rival

**A rival mais barata:** *"os 24 zeros não aparecem porque a Rota 20 vale em `{7,11,13}`, mas
porque os dois lados da comparação descendem da mesma identidade de dígitos, que é identidade
polinomial na base e não pode falhar."*

**Ela é verdadeira para 24 dos 24 pontos da seção 5.1**, e eu a confirmei em quatro bases novas
(Achado 1). A entrega a constrói sozinha e não a esconde.

**Ela é excluída onde importa, e por medição.** `T_por_fatoracao_real` gera cada linha de Pascal
por recorrência exata em inteiros (`c = c*(n-k)//(k+1)`, exata em `Z`) e extrai o expoente
`p`-ádico por divisão sucessiva. Auditei a função linha a linha: não contém carries, dígitos,
Kummer nem Legendre. Se Kummer falhasse em `p`, ela divergiria da contada. Não diverge em 11
pontos. E como confiar no artefato da entrega seria carimbo e não parecer, reescrevi a rotina do
zero e bati nos seis pontos que testei.

**Uma segunda rival, que a entrega declara e eu subscrevo.** O encadeamento medido é
`forma fechada ↔ carries` (combinatória de dígitos, qualquer base) **e** `carries ↔ v_p` (Kummer,
1852). Ambos os elos são teoremas provados. Logo os 24 + 11 pontos testam a composição de dois
resultados conhecidos e a corretude da implementação — não uma questão matemática aberta. A
entrega diz isso com todas as letras: *"a igualdade em si já era esperada"*, e nomeia como sua
única melhoria sobre `T-063` a razão entre lado sem conteúdo e lado com conteúdo. Registro que a
rival existe, que é a leitura correta do que foi feito, e que **não** foi vendida como outra
coisa.

## O que não caiu

- **Os 24 zeros são reais.** Reproduzi o programa inteiro; a diferença exata é `0` nas 24 linhas,
  em racionais exatos, com tolerância zero e sem escolha de limiar.
- **A coluna com conteúdo aritmético é genuína.** Auditei o código e a reimplementei: fatora de
  fato, sem Kummer nem Legendre no lado medido.
- **O gate de tautologia do meu papel (seção 3) passou.** A instanciação honesta da fórmula em
  base não-prima é a coluna aritmética, e ela **falha** em toda base composta com dois primos
  distintos e em toda base composta com `m >= 2` — 20 das 26 linhas. As 6 exceções são `m=1` em
  potência de primo, e a entrega mediu o mecanismo (`max v_q(C(n,k)) = e-1` sobre `n < q^e`, logo
  ambos os lados são identicamente zero) em 10 potências. **Testei em quatro que nenhum gate
  rodou** — `b=64=2^6`, `b=81=3^4`, `b=125=5^3`, `b=128=2^7` — e o máximo bateu em `e-1` nas
  quatro, com as duas colunas em zero. É degenerescência do ponto de teste, não identidade sem
  conteúdo aritmético: o gate **não** rebaixa a R0.
- **A entrega sobrevive a primos que ela não tocou.** A seção 10 item 1 declara `p >= 17` como não
  medido. Rodei a coluna por **fatoração real** em `p=17`, `p=19` e `p=23`, em `m=2` e `m=3`, com
  código meu:

  ```
  p=17 m=2: T=18.496      = fechada   diferenca_exata=0
  p=17 m=3: T=11.319.552  = fechada   diferenca_exata=0
  p=19 m=2: T=29.241      = fechada   diferenca_exata=0
  p=19 m=3: T=22.223.160  = fechada   diferenca_exata=0
  p=23 m=2: T=64.009      = fechada   diferenca_exata=0
  p=23 m=3: T=70.665.936  = fechada   diferenca_exata=0
  ```

  A tentativa de refutação mais direta que restava falhou.
- **A seção 8 (famílias rivais) resiste a verificação analítica.** Recalculei o desvio relativo
  máximo da família **B** (`c*p^-m`) à mão, pelo ajuste de mínimos quadrados em `log`:
  `1,206e-01` (`p=7`), `7,604e-02` (`p=11`), `6,257e-02` (`p=13`) — os três valores publicados, ao
  dígito. A ressalva da própria seção, de que a separação de famílias é o teste **fraco** e a
  igualdade exata é o forte, está correta e é declarada antes de eu perguntar.
- **A leitura de `OP-172` está certa e é contraintuitiva.** A separação `|A-B|/A = p^-m` é
  derivada, não ajustada — conferi a álgebra —, e a consequência que a entrega tira dela (subir de
  primo **reduz** o poder discriminante por ponto, `5,000e-01` em `p=2` contra `7,692e-02` em
  `p=13` no `m` mais barato) é o oposto do que a intuição sugere. Registrada como achado que
  alimenta `OP-172`, e não inflada em conclusão da tarefa.
- **A recuperação de `T` a partir de `c1,c2` do script 12 (seção 6) está certa**, e o limite
  `max v <= 2` também: conferi `p=7 m=3` à mão (`37 044 + 12 348 = 49 392`). A entrega usa isso
  para **reduzir** a própria novidade de 24 para 16 pontos, e para discordar da montagem sobre
  onde `p=7` começa a acrescentar. Declaração contra o próprio interesse, e ela se sustenta.
- **Aritmética de todos os agregados.** `662 579 135`, `528 525 866`, `113 453 463`, `5,84`,
  `15,16` e a comparação de seis ordens de grandeza contra `T-063`: recomputei os seis, batem.
- **As não-aplicabilidades foram declaradas em vez de omitidas** — piso de 20 seeds, shuffle,
  jitter, binning e tabela de `pi(x)` não se aplicam a um programa determinista sem amostragem, e
  a entrega registra isso em vez de calar. O papel exige controles "quando houver medição de
  dependência"; não há.
- **Nenhuma promoção de claim.** A entrega não move `C-093`, não avalia as quatro condições do
  integrador, e diz isso explicitamente. Nada foi escrito em `obsidian/`.

## Menor conserto

O parecer é `menor` e **não bloqueia integração**. Os dois consertos são textuais e cabem em um
parágrafo cada:

1. na seção 0, declarar que o braço 1 do critério de morte não podia disparar na quantidade que
   ele próprio nomeia, e apontar as 8 linhas não triviais da seção 5.3 como o conteúdo
   falsificável real;
2. colar a saída verbatim da linha `p=11, m=4` da coluna aritmética, ou marcar as duas razões da
   "anatomia da escala" como dependentes de medição fora do default.

## Oportunidades

Confirmei as quatro propostas da outbox (papel seção 12). Todas passaram as três perguntas — têm
critério de morte onde é exigido, são desta pesquisa, e cada uma aponta o que no resultado a
pediu. Encaminhadas:

- **T-067** — estender a coluna por fatoração real (a única com conteúdo aritmético) a `p=13 m=4`,
  `p=17` e `p=19`, com critério de morte no par divergente e na faixa. Registro que os meus
  `p=17`, `p=19` e `p=23` em `m<=3` já são um piso medido para ela, e que o segundo braço do
  critério de morte dela — "não superar `m=4` em nenhum primo novo" — é o que de fato tem poder.
- **OP-180** — a frase de resumo do Achado 1 de `RC-T-063` é falseada pela tabela verbatim do
  próprio parecer, em 3 das 10 bases que ele rodou.
- **OP-181** — gate de base composta com `v_b = min_q floor(v_q/e_q)` obtido por carries perde o
  controle positivo em base prima por tautologia, e nada no output acusa. Irmã de `OP-164`, com
  mecanismo distinto.
- **OP-182** — as seções 4 das Rotas 20 e 21 declaram faixa empírica `{2,3,5}` enquanto o enunciado
  da linha 25 não restringe primo; a faixa medida hoje é maior. Conserto é ato do dono (vive em
  `legacy/`).

**`OP-150` reproduzida pela segunda vez, agora em `T-065`.** `propor.js confirmar` gravou
`recusada` em `propostas.md` para as três oportunidades que eu **aceitei**, e mandou encaminhá-las
à mão — foi o que fiz, e é de onde saem `OP-180`, `OP-181` e `OP-182`. O registro permanente da
outbox agora afirma rejeição onde houve aceitação. `RES-T-065` seção 10 item 11 previu isto e
deixou "como aviso a quem confirmar"; confirmo que o aviso estava certo. Não abri oportunidade
nova: `OP-150` já está aberta e cobre o defeito.
