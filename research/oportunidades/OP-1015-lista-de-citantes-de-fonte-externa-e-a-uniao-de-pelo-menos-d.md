---
id: OP-1015
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-303
papel_alvo: agente-cientifico
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# OP-1015 — Lista de citantes de fonte externa e a uniao de pelo menos dois indices com denominador de cada um (OpenAlex 11, Semantic Scholar 8, uniao 13)

## Oportunidade

Toda lista de citantes de fonte externa usada em claim publica a união de pelo menos dois índices com o denominador de cada um, e marca o citante cuja atribuição não se confirma no texto.

## Por que vale

Em `T-303` o Semantic Scholar acrescentou 2 citantes aos 11 do OpenAlex, e um deles (Sanna 2020, v1 do arXiv) não cita a obra no texto (`RC-T-303` achado 1). "11 citantes" vira "todos os citantes" se isso não for registrado.

## Custo estimado

Baixo: duas chamadas de API por obra e uma linha de denominador.

## Critério de morte

Falha se, em outra caixa-preta externa do C-113, os dois índices devolverem o mesmo conjunto (a segunda lista não acrescenta nada).

## Busca de duplicata

Não busquei fora de `T-303` e `RC-T-303`; o integrador pode conferir contra `OP-1009`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
