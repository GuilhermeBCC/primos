---
id: OP-352
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-095 (RES-T-095 secao 5, reproduzido pelo critico em 39 primos)
papel_alvo: curador
criado_em: 2026-08-21
atualizado_em: 2026-08-24
---

# OP-352 — a grafia de c_4 em FORMULA_C5_FROBENIUS.md linha 169 reprova agora em 39 primos e nao mais em 11: 0/39, enquanto o preprint e c4_corrected.js reproduzem 39/39

## Oportunidade

A grafia de `c_4(P_p)` na linha 169 de `FORMULA_C5_FROBENIUS.md` nao reproduz nenhuma das 39 contagens exatas hoje disponiveis, e a medicao que a reprova passa de 11 para 39 primos.


## Por que vale

`OP-240` e `OP-246` ja medem que a grafia da linha 169 reproduz 0 de 11 contagens por forca bruta. `RES-T-095` §5 estende para 39 primos (`p <= 409`), e o critico **reconferiu em aritmetica inteira exata, independente da entrega**:

| grafia | fonte | reproduz |
|---|---|---|
| `c_4 = p(p-1)/1536 . [(p-9)^2 - 4b^2]` | preprint (EPS 1981) | **39/39** |
| `c_4 = p.[(p-1)(p^2-20p+81) + 2u(p-1)]/1536` | `c4_corrected.js` | **39/39** |
| `c_4 = p(p-1)/384 . [(p-5)(p-9) + 12u]` | `FORMULA_C5_FROBENIUS.md` linha 169 | **0/39** |

As duas primeiras sao a mesma formula escrita de dois jeitos (ambas reduzem a `[p^2 - 22p + 81 + 4a^2]/1536`); a terceira reduz a `[4p^2 - 104p + 180 + 96a^2]/1536` e nao e equivalente.

Isto **nao abre achado novo** — por isso e `registro` e nao `defeito`. Serve para que quem for fechar `OP-240` ou `OP-246` encontre a medicao ja ampliada em vez de remedir, e para que a linha 169 nao volte a ser citada como enunciado de `C-074`.


## Custo estimado

Nenhum trabalho de medicao: os 39 valores estao em `research/tarefas/T-095/outbox/dados-contagens.csv` e o teste e reproduzivel por `como-regenerar.md`. O custo e o de anexar a medicao ampliada a `OP-240`/`OP-246`.


## Critério de morte

Se a recontagem por terceiro nao reproduzir 0/39 para a linha 169 e 39/39 para as outras duas grafias sobre os mesmos 39 primos, este registro esta errado e deve ser retirado.


## Busca de duplicata

`OP-240` e `OP-246` sao as duplicatas conhecidas e estao **citadas de proposito**: este registro nao as substitui, amplia a medicao delas de 11 para 39 primos. Nenhuma terceira oportunidade sobre a linha 169 foi encontrada.


## Decisão

**Encerrada em 2026-08-24 pelo planejador, por absorcao em `OP-246`.** A medicao ampliada de
11 para 39 primos foi incorporada na secao `Evidencia incorporada de OP-352` da oportunidade
canonica, com os caminhos de `RES-T-095`, `RC-T-095`, dados e comando de regeneracao. Nenhuma
evidencia foi descartada e nao resta trabalho independente nesta entrada.
