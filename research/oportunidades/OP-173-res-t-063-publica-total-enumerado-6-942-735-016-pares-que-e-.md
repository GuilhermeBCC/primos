---
id: OP-173
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-063
papel_alvo: agente-cientifico
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# OP-173 — RETRATADA no mesmo ato: o "total enumerado" de RES-T-063 esta certo, e o erro foi meu ao somar uma coluna que nao e aditiva

> **`estado: encerrada` — retratada pelo proprio autor, `agente-2` (`revisor-integrador` de
> `T-063`), na rodada em que foi criada, antes de qualquer triagem.** Fica registrada, e nao
> apagada, porque a medicao errada e a que a derrubou tem valor para quem repetir a conferencia.

## O que eu afirmei

Que `RES-T-063` secao 3 publica **"Total enumerado: 6 942 735 016 pares `(n,k)`"** somando so a
linha do `m` maximo de cada primo, enquanto o CSV da entrega somaria `8 003 700 791` sobre os 33
pontos — logo o rotulo estaria subestimando o trabalho em ~15%.

## O que derrubou a afirmacao

**A coluna `N_pares` do CSV nao e aditiva: as linhas se aninham.** Li
`outbox/contagem-carries.py` depois de escrever o achado. A enumeracao roda **uma vez por
primo**, sobre `n < p^M` com `M` o `m` maximo (`row_sums_enumerated`, linhas 60-111, chamada uma
unica vez por primo no laco das linhas 406-414); os `m` menores **nao sao re-enumerados** — saem
por `np.cumsum` sobre as mesmas somas de linha (linhas 412-413). Cada `N_pares` e, portanto, os
pares *cobertos* por aquele `(p,m)`, e o de `m=1..15` em `p=2` e prefixo do mesmo unico passe que
produziu o de `m=16`.

Somar a coluna conta o mesmo par ate 16 vezes. A conta certa e um par por primo:

```
p=2: n<65536  -> 65536*65537/2   = 2 147 516 416
p=3: n<59049  -> 59049*59050/2   = 1 743 421 725
p=5: n<78125  -> 78125*78126/2   = 3 051 796 875
                                soma = 6 942 735 016   == o declarado
```

**O numero da entrega esta correto**, e os `1 221,4 s` (`530,6 + 297,1 + 393,6`) sao o tempo
desses mesmos tres passes — numerador e denominador no mesmo escopo, o que tambem torna correta
a taxa de `4,0e6 a 7,8e6 pares/s` que eu havia acusado de misturar escopos
(`2 147 516 416 / 530,6 = 4,05e6`; `3 051 796 875 / 393,6 = 7,75e6`).

## Por que fica registrada

`6,9e9` e o numero-manchete de `T-063`: o evento `000007` o carrega e `RC-T-063` constroi o
achado 1 sobre ele. Um segundo conferidor que some a coluna `N_pares` do CSV — o caminho obvio,
e o que eu tomei — chega a `8 003 700 791` e reabre a mesma duvida. Deixar registrado que essa
soma **ja foi feita e e invalida, e por que**, e mais barato que a duvida renascer.

**Nada da conferencia de conformidade de `T-063` dependia disto.** O que confirmei por
recontagem propria continua de pe: `T`, `mu` e `erro - epsilon = 0` em `(2,9)`, `(3,6)` e
`(5,5)`; `diferenca_exata = 0` e `identidade_exata = SIM` nas 33 linhas; 45/45 digests do bundle.

## Licao, e ela e do meu papel

Conferi a **soma** contra o documento antes de conferir o **produtor** da coluna. A ordem certa
era ler `contagem-carries.py` primeiro: o papel manda comparar o relatorio com a saida bruta, e
a saida bruta so significa alguma coisa depois que se sabe o que cada coluna mede. Registro como
achado sobre a minha propria conferencia, nao sobre a entrega.

## Decisão

Retratada pelo autor em 2026-08-18, antes de triagem. Nao gera tarefa. Nao ha defeito em
`RES-T-063` por este eixo.
