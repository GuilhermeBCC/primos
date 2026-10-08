---
id: OP-869
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-223 propostas.md item 2, confirmada por agente-4; reproduzido por agente-4 com implementacao propria (chi por Euler, posto por Bareiss) sobre c4 de T-222 c4cpp_primos.csv
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# OP-869 — c4(Gamma_p) tambem NAO FECHA com o terceiro momento torcido M3 = sum chi(x)chi(x-1)a_x^3 acrescido a p^i*{1,u,u^2,T5} (d=0..5, 120 primos p=1 mod 4 em [5,1601]; M3 independente, posto 5(d+1)); quem escolher o proximo gerador le RES-T-223 antes de gastar momento de uma variavel de a_x

## Oportunidade

Registro: no conjunto de 120 primos `p = 1 mod 4` em `[5,1601]` de RES-T-222, `c4(Gamma_p)` nao pertence a `N_d = p^i*{1,u,u^2,T5,M3}`, `i <= d`, para nenhum `d = 0..5`, com `M3(p) = sum_{x=2}^{p-1} chi(x)chi(x-1)a_x^3` independente (posto `5(d+1)`).

## Por que vale

Evita gastar o gerador unico de uma proxima tarefa num momento de uma variavel de `a_x` sem ler RES-T-223. Fonte: `research/tarefas/T-223/outbox/tabelas/ajuste_t223.csv` e `p0_posto.csv`, gerados por `node t223.js --bundle ... --saida ...` (como-regenerar.md §2); reproduzidos byte a byte (LF) por agente-4 e, de forma independente, por `node conferir.js <c4cpp_primos.csv de T-222> <contagens_t223.csv>` (chi por criterio de Euler, posto exato por Bareiss em BigInt): postoA = 5,10,...,30 e postoA|c4 = postoA+1 em d=0..5, tambem com p >= 101. Mesma familia de OP-867 (sondas em funcoes de (p,u,T5)).

## Custo estimado

Nenhum: e registro.

## Critério de morte

Nao se aplica a registro; o registro cai se a recomputacao de M3 ou dos postos divergir das tabelas de T-223.

## Busca de duplicata

OP-867 e o registro irmao (outros candidatos, mesma amostra); nenhuma OP com `M3` ou `terceiro momento` no nome de arquivo (`ls | grep -E 'terceiro-momento|m3'`, 0 linhas antes desta).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
