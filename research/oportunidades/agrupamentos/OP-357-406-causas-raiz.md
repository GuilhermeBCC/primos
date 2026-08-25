---
id: AUD-OP-357-406-CAUSAS-RAIZ
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-357–406 — agrupamento por causas-raiz

Auditoria operacional do intervalo `OP-357` a `OP-406`, feita no papel `arquiteto`. O
documento organiza fila; nao julga merito cientifico, nao promove entidade e mantem pesquisa
nova congelada.

## Universo e saldo

O comando

```powershell
node -e "const {listOpportunities}=require('./research/ferramentas/oportunidades'); /* filtrar IDs >= 357 e contar estado/tipo */"
```

mediu **50 oportunidades** no corte: **39 abertas**, **10 encerradas** e **1 recusada**;
por tipo, **45 defeitos**, **4 registros** e **1 pesquisa**.

Nesta triagem, `OP-385`, `OP-386`, `OP-388`, `OP-398`, `OP-405` e `OP-406` foram
absorvidas pela causa-raiz anterior `OP-220`; `OP-401` foi encerrada porque o proprio
registro realiza sua correcao; `OP-402` foi encerrada depois de
`node research/ferramentas/historico.js deriva` devolver zero divergencias. `OP-357` e
`OP-360` ja estavam encerradas, e `OP-368` ja estava recusada.

## Grupos restantes

| # | causa-raiz | OPs abertas | tratamento conjunto |
|--:|---|---|---|
| 1 | memoria e separacao de atores incompletas | `OP-383`, `OP-387`, `OP-390` | corrigir junto de `OP-220`; `OP-354` e a guarda contra deadlock |
| 2 | concorrencia e reserva sem exclusao efetiva | `OP-358`, `OP-376`, `OP-381` | uma politica de lease para os degraus de julgamento e execucoes longas |
| 3 | parecer sem identidade ou sem vinculo ao blob julgado | `OP-379`, `OP-380`, `OP-384` | versionar parecer por rodada/blob e impedir parecer vazio ou ambiguo |
| 4 | ciclo de vida de `labs.js` | `OP-391`, `OP-392`, `OP-393`, `OP-395` | uma mudanca transacional: historico pareado, estado guardado e origem correta |
| 5 | bundle incompleto ou recorte silencioso | `OP-367`, `OP-372`, `OP-377`, `OP-394` | tornar dependencias e exclusoes parte verificavel da montagem |
| 6 | semantica de estado, briefing e admissao | `OP-361`, `OP-362`, `OP-366`, `OP-370`, `OP-374` | reconciliar tarefa com mundo atual e fechar portas que prometem transicao inexistente |
| 7 | residuo factual em entrega | `OP-359`, `OP-369`, `OP-375`, `OP-396`, `OP-397`, `OP-399`, `OP-400` | devolver somente o texto afetado; nao abrir tarefa de pesquisa |
| 8 | interpretacao de instrumento ou tempo | `OP-371`, `OP-373`, `OP-382`, `OP-389` | corrigir o que a medicao permite afirmar; nao repetir experimento por padrao |
| 9 | defeitos locais de ferramenta | `OP-363`, `OP-403` | regressao pequena e conserto isolado |
| 10 | pesquisa nova congelada | `OP-365` | nenhuma execucao enquanto `OP-378` estiver aberta |
| 11 | regra vigente de congelamento | `OP-378` | manter aberta ate o dono retirar a restricao ou o passivo operacional zerar |

## Ordem de escoamento

1. Corrigir os dois defeitos locais (`OP-363`, `OP-403`).
2. Devolver os residuos factuais sem nova medicao (`OP-359`, `OP-396`, `OP-397`,
   `OP-399`, `OP-400`).
3. Fechar a familia de parecer (`OP-379`, `OP-380`, `OP-384`).
4. Implementar a familia `OP-220` com `OP-354` no mesmo patch.
5. Tratar concorrencia, montagem e `labs.js` como tres lotes independentes.
6. Manter `OP-365` congelada.

## Limite

Agrupamento nao equivale a afirmar que todos os IDs de um grupo sao duplicatas. So foram
encerrados por absorcao os itens que convergem no mesmo defeito e no mesmo conserto. Itens
que compartilham area mas exigem criterios de morte diferentes permanecem abertos.
