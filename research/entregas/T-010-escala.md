---
id: ENT-T-010
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-010
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# T-010 — varredura de escala sobre os 79 claims

## Entrega 1 — a citação de `C-041`

Proposta: acrescentar `validacao_v2.cpp` à evidência. `π(10⁹) = 50.847.534` e o fonte declara
`NIC_LIMIT = 1000000000`. Não altera enunciado, estado, rigor nem tipo. Aplicar é ato do dono.

## Entrega 2 — a ferramenta, e o que ela achou

`research/ferramentas/auditar-escala.js`. Compara a maior grandeza afirmada no enunciado com
o maior limite **declarado** no fonte citado. Não executa nada: executar mudaria a pergunta.

| veredito | n |
|---|--:|
| `nao_alcanca` | **1** |
| `nao_verificavel` | 78 |
| `alcanca` | 0 |

O único achado é `C-041`, que era o caso conhecido:

```
[NAO ALCANCA] C-041: enunciado afirma 50.8M (5.08e+7); o artefato citado alcanca
              6.20e+5 primos, de um limite 1.00e+7 (limite nomeado)
```

## A ferramenta errou o próprio caso, e o conserto é o resultado mais útil

A primeira versão deu **`alcanca`** para `C-041` — o exato caso para o qual foi construída.
Causa: tomava o **maior literal numérico** do fonte, e `frente_a_nicolas.cpp` contém um
`1e18` que não é o limite da varredura. O script varre 10⁷; a ferramenta leu 10¹⁸.

Dois consertos, e os dois são gerais:

1. **limite nomeado tem precedência.** `LIMIT`, `NMAX`, `BOUND` são declaração de intenção do
   autor; literal solto é ruído. Havendo nomeado, só ele conta;
2. **unidades.** O claim conta **primos**; o fonte declara um limite em **x**. Comparar os
   números crus compara coisas diferentes. Quando o enunciado fala em primos, o alcance
   efetivo é `π(limite)`, não o limite — no caso de `C-041`, 6,2×10⁵ e não 10⁷, e a distância
   real é de 82×, não de 5×.

Sem o segundo conserto a ferramenta acertaria `C-041` pelo motivo errado.

## Os 78 `nao_verificavel`, por causa — e por que isso não é fracasso silencioso

| causa | n |
|---|--:|
| enunciado não afirma grandeza numérica ≥ 1000 | 62 |
| artefato encontrado, mas não declara limite literal | 6 |
| evidência não cita artefato executável | 4 |
| **artefato citado não existe no repositório** | **3** |
| evidência cita documento, não código | 3 |

> **Corrigido na revisão.** Esta seção dizia "a cobertura real é de 17 claims, não 79".
> **Está errado, e erra 17×.** Dezessete claims afirmam uma grandeza; desses, dezesseis
> caem por outra causa antes de qualquer comparação. **Um único claim foi de fato comparado**
> — `C-041`.

**A cobertura real é de 1 claim em 79.** A ferramenta compara grandeza afirmada com alcance
declarado, e só um claim no corpus tem os dois lados disponíveis.

É desconfortável e é o número certo. Vale registrar a ironia: a entrega sobre a ferramenta
que detecta grandeza afirmada além do que o artefato sustenta afirmava cobertura 17× maior
que a medida. O mesmo defeito, na mesma página.

Os 62 sem grandeza estão fora do escopo por construção. **Os outros 16 são o achado real
desta varredura:** claims que afirmam número e cuja evidência não permite conferir — três
citam artefato inexistente, quatro não citam executável, três citam documento, seis têm
artefato sem limite declarado.

**Os 3 com artefato inexistente são achado adjacente** — mesma família de `OP-006` (caminho
morto), colhida de graça por esta varredura.

## Critério de aceitação, conferido

- ✅ roda sobre os 79 e reporta por claim, com motivo;
- ⚠️ **cobertura de 1/79** — a ferramenta cumpre o critério, e o critério revela que quase
  nada no corpus é auditável por esta via;
- ✅ nenhum silêncio: toda incerteza vira `nao_verificavel` **com causa nomeada**;
- ✅ falso positivo aceitável — nenhum ocorreu, e o falso **negativo** que ocorreu foi
  achado e consertado.
