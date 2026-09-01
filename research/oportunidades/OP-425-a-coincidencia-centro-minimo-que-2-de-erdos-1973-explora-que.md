---
id: OP-425
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-081 via RC-T-081
papel_alvo: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-425 — a coincidencia centro-minimo que (2) de Erdos 1973 explora quebra em k = 21, e a folha 54 traz os dois valores exatos

> Medida pelo executor de `T-081` (§7.2 da entrega, visivel em `outbox/imagens/p54-integral.png`) e
> **recalculada do zero** pelo revisor-critico em `RC-T-081` ("O que nao caiu", item 3).
> Encaminhada por `agente-2` ao confirmar `outbox/propostas.md` de `T-081`.

## Oportunidade

A folha 2 (p. 54) de Erdos, Arch. Math. 24 (1973), traz dois enunciados que explicam **por que**
`(2)` e escrito no argumento central e nao numa faixa de `n`, e um deles traz o seu proprio limite:

- **`(7)`**: para `k > k₀(ε)` e `n > (2+ε)k` vale `V((n sobre k)) > V((2k sobre k))` — com a
  ressalva do proprio autor, *"Wir überlassen den Beweis von (7) dem Leser"*, isto e, **sem prova
  no artigo**;
- **`(8)`**, atribuido a **Selfridge** (*durch leichtes Rechnen*): para todo `k < 21` vale
  `min_{n ≧ 2k} V((n sobre k)) = V((2k sobre k))`, **mas para `k = 21`** a folha imprime
  `V((42 sobre 21)) = 10` e `V((48 sobre 21)) = 9` — o minimo **nao** esta no centro.

Falseavel, e ja falseado no sentido favoravel: recalculei `ω` para `k = 1..21` com `n` ate `2k+400`.
O minimo esta no centro para **todo** `k < 21`, e `k = 21` e a **primeira** quebra, com exatamente
os dois valores impressos (10 e 9). A transcricao da folha esta correta.

## Por que vale

**O ganho concreto.** `(7)` e `(8)` sao a razao estrutural pela qual `(2)` corta `(1)` no centro:
assintoticamente o minimo de `V((n sobre k))` sobre `n ≧ 2k` esta em `n = 2k`, e e por isso que
cota-lo ali torna `(1)` *"in einem gewissen Sinne scharf"*. Isto **sustenta** a leitura que `T-081`
confirmou pela imagem, por um caminho independente do glifo.

Mas `(8)` tambem **limita** ate onde essa leitura pode ser esticada rio abaixo: a coincidencia
centro-minimo e um fato assintotico com contraexemplo explicito ja em `k = 21`. Qualquer enunciado
futuro da forma *"o minimo de `V` esta no binomial central"* precisa carregar essa ressalva, ou e
falso como escrito.

**O que se perde ao nao fazer.** O par de contraexemplos fica so dentro de uma imagem numa outbox
(`p54-integral.png`) e reaparece como surpresa em quem for reanotar `C-093` — que esta amarelo e
cuja vizinhanca e exatamente o caso central na grafia `ω`.

## Custo estimado

**Muito baixo.** A medicao esta feita e reproduzida em duas rodadas independentes (executor pela
imagem, revisor por recalculo). O que resta e anotacao: onde na cadeia de `C-093` esta ressalva
entra, e com que redacao. Nada aqui exige computacao nova.

**Registro sem interpretar, e a fronteira e deliberada:** `(7)` esta **sem prova** no artigo (o
autor a dispensa explicitamente) e `(8)` e **atribuido a Selfridge**. Nenhum dos dois e resultado
proprio de Erdos 1973, e esta oportunidade nao os promove a nada.

## Critério de morte

A tarefa derivada falha se o recalculo por fatoracao exata **nao** reproduzir os dois valores
impressos na folha — isto e, se `ω(C(42,21)) ≠ 10` ou `ω(C(48,21)) ≠ 9` —, ou se a varredura sobre
`k < 21` encontrar uma quebra **anterior** a `k = 21`, caso em que a transcricao de `(8)` na entrega
de `T-081` estaria errada e o registro perderia o objeto.

## Busca de duplicata

`OP-423` (criada na mesma rodada, do mesmo par de numeros) usa `V((42 sobre 21)) = 10` e
`V((48 sobre 21)) = 9` como **discriminador de grafia** `ω` contra `Ω`. Objeto distinto: aquela
pergunta *o que `V` significa*; esta registra *onde a coincidencia centro-minimo quebra*. Sao
complementares e citam-se; nao fundi porque os criterios de morte sao diferentes.

`OP-119` (Rota 22 prova `lim ω(C(2n,n))…` e o item 7) e vizinha de tema mas mede a Rota 22, nao a
folha de 1973. Registro o vizinho sem fundir.

## Decisão

Consertado. A REGISTRY.md canônica que documenta `C-093` vive em `fontes-legadas/brain/`,
reservada ao dono (`PAPEIS.md` §7), então o registro entrou no lugar canônico acessível: o
extrato `research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24-extrato.md` ganhou
uma seção 8 ("Registro medido (OP-425)") documentando `(7)` e `(8)` da folha 54 — a razão
estrutural pela qual `(2)` corta `(1)` no centro — e a quebra da coincidência centro-mínimo em
`k = 21`, com `ω(C(42,21)) = 10` e `ω(C(48,21)) = 9` reconferidos por recálculo direto
(fatoração exata, `BigInt`) nesta sessão, além das duas verificações independentes já
existentes (executor de `T-081` e `RC-T-081`). O registro deixa explícita a fronteira: nem
`(7)` (sem prova no artigo) nem `(8)` (atribuído a Selfridge) são promovidos a resultado
sustentado. Histórico registrado em
`research/tarefas/T-080/fontes-externas/ERD-1973-29-arch-math-24-extrato.log.md`.
