---
id: OP-237
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-053
papel_alvo: montador-contexto
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-237 — a coluna zeros das tabelas de estratos congeladas e constante zero por construcao do dominio nos 20 primos de T-053: a estratificacao (zeros, negs) e so por negs e o ramo sign==0 de elementary_coeffs e codigo morto

## Oportunidade

A coluna `zeros` das tabelas de estratos congeladas e constante zero por construcao do dominio: a estratificacao `(zeros, negs)` e, de fato, so por `negs`.

## Por que vale

Medido nos 20 primos enumerados em T-053 (`p = 13` a `p = 197`, `= 1 mod 4`): `zeros = 0` em
toda linha, sempre. A razao e estrutural e nao empirica -- nenhum dos 14 fatores (`x_i`,
`x_i - 1`, `x_i - x_j`) pode anular-se num dominio que exclui `0`, `1` e repeticoes. Foi
registrada como predicao **antes** de medir, em `outbox/hipotese-pre-registrada.md`, e
confirmou-se: o histograma vive inteiramente em `{-1,+1}^14`, com no maximo `2^14 = 16384`
padroes ocupados.

Duas consequencias concretas:

1. o ramo `if (sign == 0) continue;` de `elementary_coeffs` em
   `granular_p97_estratos_sinais.cpp` e codigo morto;
2. `OP-116` e inteiramente sobre `negs` -- nao ha um segundo eixo.

**Ao nao fazer:** a proxima montagem trata `zeros` como eixo com informacao e gasta contexto
descrevendo uma dimensao constante.

## Custo estimado

Minimo. E registro: uma nota na descricao das tabelas de estratos, e a marcacao do ramo morto
no script congelado (sem editar o congelado -- apenas anotando na montagem que ele e
inalcancavel).

## Critério de morte

Nao aplicavel na forma usual: e `tipo: registro`, nao hipotese. A falseacao do fato
registrado, se alguem quiser conferi-la, e exibir um unico ponto de `D4` em qualquer primo
`= 1 mod 4` em que algum dos 14 fatores se anule -- o que exigiria `x_i in {0,1}` ou
`x_i = x_j`, ambos excluidos pela definicao do dominio.

## Busca de duplicata

Buscado em `research/oportunidades/` por `zeros`, `estratos`, `(zeros, negs)`,
`elementary_coeffs`. `OP-116` trata de estratos ausentes por primo (`primos_presentes`), eixo
distinto e explicitamente esclarecido -- nao substituido -- por este registro. Nao encontrei
duplicata.

## Decisão

**Encerrada em 2026-08-31.** Conferido que o fato ainda vale (nenhum dos 14 fatores pode se
anular no domínio que exclui `0`, `1` e repetições) e que nenhum documento vivo registrava
isso ainda. Registrei em `research/labs/sato-tate-vertical-cliques/lab.md`, seção "Dados a
conferir": a coluna `zeros` das tabelas de estratos de S1-309/S1-311 é constante zero por
construção do domínio, não achado empírico; a estratificação `(zeros, negs)` é, de fato, só
por `negs`; e o ramo `if (sign == 0) continue;` de `elementary_coeffs` em
`granular_p97_estratos_sinais.cpp` é código morto. Futuras montagens que leiam essas tabelas
agora encontram a nota antes de gastar contexto tratando `zeros` como dimensão informativa.
Não editei o script congelado (é histórico de tarefa fechada) — só anotei, exatamente como o
"Custo estimado" da oportunidade já previa.
