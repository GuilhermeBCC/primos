---
id: OP-129
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-043 proposta do executor (agente-3), confirmada por agente-2 (revisor-critico)
criado_em: 2026-08-16
atualizado_em: 2026-08-31
---

# OP-129 — a celula de C-108 credita ao shuffle secao 27 uma confirmacao de invariancia que o shuffle nao produz

## Oportunidade

A linha 110 do `REGISTRY` afirma `Invariancia a ordem confirmada por shuffle (§27)`, e o §27
mede `theta` de `S(X) = soma a_p/sqrt(p)` real contra embaralhado — outra quantidade que nao
`soma a_p^2/p`.

## Por que vale

A invariancia a ordem de uma **soma de quadrados** e verdadeira por construcao: nao ha
experimento que possa falha-la. `REV-T-033` secao 2.4 ja classificou esse controle como um
que *"nao pode falhar"*, e esta e a **segunda** vez que ele e contado como evidencia — agora
creditado a um programa que mede outra coisa.

Severidade baixa em consequencia: nenhum numero muda. O que se perde ao nao fazer e a
contagem de evidencia — um claim que parece ter um controle a mais do que tem.

## Custo estimado

Trivial: e uma frase. Mas vive em `obsidian/`, intocavel pelo fluxo — decisao do dono.

## Critério de morte

Ler o §27. Se ele computar `soma a_p^2/p` embaralhada em algum ponto, o credito e correto e
esta oportunidade morre. Morre tambem se a celula for reescrita para creditar a invariancia a
construcao, e nao ao shuffle.

## Busca de duplicata

Buscado por `shuffle`, `§27` e `C-108` na fila. `OP-127` trata de **onde a celula aponta**;
esta trata de **o que a celula credita**. Distintas, e ambas na mesma linha 110.

## Decisão

**Recusada pelo planejador em 2026-08-31** (revertido no mesmo dia — ver parágrafo seguinte).
O conserto é uma frase dentro de `fontes-legadas/brain/REGISTRY.md` (linha 110), que a própria
oportunidade classifica como intocável pelo fluxo — severidade já declarada baixa (nenhum
número muda), sem conserto executável por um papel do fluxo agora.

**Reclassificada de `recusada` para `aceita` em 2026-08-31**, mesma razão de `OP-127`:
`PAPEIS.md` §7 reserva escrita em `fontes-legadas/` ao dono, é barreira de governança real, não
falta de vaga. Achado correto (o §27 mede `theta` de outra quantidade, não a soma de quadrados
que a linha credita ao shuffle); conserto é trocar o crédito da invariância para "à construção",
não ao shuffle.
