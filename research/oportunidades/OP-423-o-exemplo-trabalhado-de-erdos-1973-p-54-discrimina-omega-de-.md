---
id: OP-423
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: RC-T-081
papel_alvo: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-423 — o exemplo trabalhado de Erdos 1973 p.54 discrimina omega de Omega numericamente: a folha imprime 10 e 9, que sao omega(C(42,21)) e omega(C(48,21)); sob Omega seriam 12 e 13

## Oportunidade

O `V` de Erdos, Arch. Math. 24 (1973), e `ω` (primos **distintos**) **pelo exemplo numerico
trabalhado do proprio artigo**, e nao apenas pela frase de definicao da primeira linha do corpo.
A folha 2 (p. 54), no enunciado `(8)` atribuido a Selfridge, imprime dois valores exatos:
`V((42 sobre 21)) = 10` e `V((48 sobre 21)) = 9`. Esses sao exatamente `ω`; sob `Ω` (com
multiplicidade) os mesmos binomiais dao **12 e 13**.

Falseavel: recalcule `ω` e `Ω` de `C(42,21)` e `C(48,21)`. Se `Ω` reproduzisse 10 e 9, esta
oportunidade cai.

## Por que vale

**O ganho concreto.** A lacuna `ω` contra `Ω` e a lacuna principal de `T-080` §5 e esta hoje sob
parecer bloqueante em `OP-278` — que mede, precisamente, que a ausencia de `Ω` foi *afirmada* sobre
tres documentos com dois deles lidos so em trechos, e que o OCR de `[Erd79]` torna a contagem
**por grafia** nao confiavel. Este registro contorna exatamente o obstaculo que `OP-278` nomeia:
ele nao depende de contar grafias num OCR corrompido, nem de ler o corpo inteiro de terceiros.
Depende de dois inteiros impressos na folha e de uma fatoracao que qualquer maquina refaz em
milissegundos. E evidencia **positiva** sobre o significado de `V` em `[Erd73]`, do tipo que
`OP-278` diz faltar.

Ha um segundo dente, mais forte que o primeiro: sob `Ω` a estrutura do proprio contraexemplo
**quebra**. O ponto de `(8)` e que o minimo de `V((n sobre k))` sai do centro em `k = 21`, com
`n = 48` abaixo de `n = 42`. Sob `Ω` a desigualdade **inverte** (13 > 12) e nao haveria
contraexemplo nenhum a registrar. Isto e, `(8)` so e um enunciado verdadeiro sob a leitura `ω` —
a grafia nao e convencao de notacao, e carga do resultado.

**O que se perde ao nao fazer.** O discriminador fica sepultado dentro da secao 7.2 de
`T-081/outbox/resultado.md`, sob um documento cuja secao 8 se intitula "o que esta tarefa NAO
decide" — e `T-081` fez certo em nao decidir, porque nao era o objeto dela. Quem for atacar
`OP-278` recomeca da contagem por grafia, que e a rota que `OP-278` ja mediu como nao confiavel.

## Custo estimado

**Baixo, e o essencial ja esta feito.** A medicao existe e esta reproduzida em `RC-T-081`
("O que nao caiu" item 3, e "Oportunidades" item 1): varredura de `ω` para `k = 1..21` com `n` ate
`2k+400`, confirmando que `k = 21` e a **primeira** quebra e que `k < 21` batem todos. O que resta
e trabalho de anotacao, nao de descoberta: decidir onde este fato entra na cadeia `ω`×`Ω` e se ele
altera o estado de `OP-278`.

O que a torna cara, se ficar cara: ela **encosta** em `C-093`, que esta amarelo, e em `PREC-C093` e
`OP-274` (atribuicao). Este registro **nao** promove nada e nao decide atribuicao — decidir isso e
do `revisor-integrador` pela barra de `AGENTS.md` §2.5, e nao desta oportunidade.

## Critério de morte

A tarefa derivada falha se, recalculados `ω` e `Ω` de `C(42,21)` e `C(48,21)` por fatoracao exata,
os valores impressos na folha 2 (10 e 9) **nao** distinguirem as duas leituras — isto e, se `Ω`
tambem produzir 10 e 9, ou se a leitura dos dois numeros na imagem da folha 2 nao se sustentar sob
o mesmo controle de legibilidade que `T-081` §5 pre-registrou. Nesse caso o registro nao tem
conteudo discriminante e sai da fila sem substituto.

## Busca de duplicata

Varri `research/oportunidades/` por `omega` (case-insensitive) e li os titulos dos vizinhos
plausiveis:

- **`OP-278`** — *a secao 5 de T-080 afirma a ausencia de Omega … com dois deles lidos so em
  trechos*. **Nao e duplicata, e complementar:** `OP-278` e um parecer sobre uma afirmacao de
  **ausencia** feita sem lastro; esta e uma afirmacao de **presenca**, com lastro numerico, sobre
  um documento so (`[Erd73]`). Uma nao substitui a outra, e esta e insumo para resolver aquela;
- **`OP-106`** — `ω(p) = p^o(log p)` e falso por citacao Graham-Ringrose. Outro objeto;
- **`OP-119`** — Rota 22 prova `lim ω(C(2n,n))/…` e o item 7. Vizinha de tema (o item 7 na grafia
  `ω`), mas mede a Rota 22 e nao a fonte de 1973. Registro o vizinho sem fundir.

Nao encontrei oportunidade que ja registre o exemplo trabalhado de `(8)` como discriminador
numerico de grafia.

## Decisão

**Consertado — verificado de forma independente em 2026-09-01, e o critério de morte NÃO
derrubou o achado.** Recalculei `ω` e `Ω` de `C(42,21)` e `C(48,21)` por fatoração exata
(`sympy.factorint`), sem depender da medição prévia de `RC-T-081`:

```
python -c "
from sympy import factorint, binomial
for n,k in [(42,21),(48,21)]:
    v = binomial(n,k); f = factorint(v)
    print(n,k,'omega=',len(f),'Omega=',sum(f.values()))
"
42 21 omega= 10 Omega= 12
48 21 omega= 9 Omega= 13
```

Bate exatamente com a leitura da folha 2 (`V(C(42,21))=10`, `V(C(48,21))=9`) só sob `ω`; sob
`Ω` os valores seriam 12 e 13, que não reproduzem os números impressos. O critério de morte
("se `Ω` também produzir 10 e 9... esta oportunidade cai") não se aplica — o fato sobrevive.

O fato já estava registrado de forma durável em `RC-T-081` ("O que não caiu" item 3,
"Oportunidades" item 1); esta verificação é uma segunda confirmação independente, por rota
própria (fatoração direta, não a varredura `k=1..21` de `T-081`). Não decidi atribuição nem
mexi em `OP-278`/`C-093`/`PREC-C093` — a própria oportunidade reserva essa decisão ao
`revisor-integrador` sob `AGENTS.md` §2.5, fora do escopo deste registro.
