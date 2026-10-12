---
id: OP-893
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-229 proposta 1, diagnostico em RC-T-229 (critico-T229-s1)
criado_em: 2026-10-10
atualizado_em: 2026-10-11
---

# OP-893 — m2_ec_fast.cpp cornacchia devolve false em 33553 de 39231 primos p=1 mod 3 ate 1e6 por dois defeitos de codigo (g quadratico tomado como nao-residuo cubico; candidato u=2b ausente) e cai no fallback O(sqrt p)

## Oportunidade

A função `cornacchia` de `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp`
(sha256 `4a367ad3ab25...`, l.17-67) devolve `false` em **33553 de 39231** primos `p ≡ 1 (mod 3)`,
`7 ≤ p ≤ 10^6`, e as falhas se explicam por **dois defeitos de código**, não por entrada fora do
domínio (o domínio da função é exatamente `p ≡ 1 mod 3`):

1. **13042** falhas: l.21-23 tomam o menor não-resíduo **quadrático** `g` como se fosse
   não-resíduo **cúbico**; quando `g` é cubo, `w = g^((p-1)/3) = 1` e `r = 3` não é `√-3`.
2. **20511** falhas (todas as restantes): a redução euclidiana chega a um `b` com
   `p = b² + 3y²`, mas o laço de candidatos testa `u ∈ {b, p-b, 2p-b}` (e o resto anterior `a`)
   contra `4p = u² + 3v²` e **nunca testa `u = 2b`**, que é a solução.

Falseável: se o Cornacchia padrão (raiz `√-3` correta, redução até `√p`, teste
`(p-b²)/3 = y²`) falhar em algum desses 33553 primos, o diagnóstico 2 está errado.

Medido (`critico-T229-s1`, 2026-10-10, g++ 15.2.0 `-O2`): `diag.cpp` = l.1-79 da cópia congelada
em `research/tarefas/T-229/bundle/arquivos/...` + um `main` de contagem transcrito em `RC-T-229`.
Saída: `total=39231 fail=33553 failCube=13042 failNonCube=20511`; `okCube=0 okNonCube=5678`;
`failNonCube: p=b^2+3y^2 com b da reducao do codigo=20511`; `falhas onde Cornacchia padrao tambem
falha=0`; `eisenstein_bf correto=39231 incorreto_ou_false=0`.

## Por que vale

O cabeçalho (l.1) anuncia "Cornacchia O(log p)"; na faixa medida o caminho anunciado vale para
14,5% dos primos (5678/39231) e o resto cai em `eisenstein_bf`, `O(√p)`. O fallback acerta nos
39231, então o **valor** de `(s,t)` não fica errado nesta faixa — o que fica errado é qualquer
afirmação de custo ou tempo de parede das corridas M2 até `10^9`. Complementa `OP-329`
(`corn_ok`/`corn_fail` declarados e nunca contados): esta é a contagem que aquele contador teria
dado até `10^6`.

## Custo estimado

Baixo para medir (segundos). O conserto exige editar `m2_ec_fast.cpp`, que só existe em
`fontes-legadas/` (dono-exclusivo, como `OP-329` já registrou) — o conserto possível é uma cópia
corrigida fora de `fontes-legadas/`, ou anotação de custo.

## Critério de morte

Morre se uma cópia com os dois consertos (não-resíduo cúbico em l.22; candidato `u = 2b`) ainda
devolver `false` em algum primo `p ≡ 1 (mod 3)` até `10^6`, ou se o tempo de parede medido de
`m2_ec_fast` até `10^8` não mudar mais de 10% com o conserto (o defeito seria real e irrelevante).

## Busca de duplicata

`grep -l -i -E "cornacchia" research/oportunidades/*.md` (GNU grep do Git Bash): `OP-152`
(sentinela 0 em `m2_ec_psie.cpp`), `OP-326` e `OP-329` (contador `corn_fail` abandonado). Nenhuma
mede a taxa de falha nem a causa. Não é duplicata; é complemento de `OP-329`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
