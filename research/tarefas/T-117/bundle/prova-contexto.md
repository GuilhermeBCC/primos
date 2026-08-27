---
id: bundle:efa10c84-bd5e-432e-b8c6-7b1b98d90012:prova-contexto
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:efa10c84-bd5e-432e-b8c6-7b1b98d90012
tarefa_sha256: aa67eb963a84403d4be706a4e6514459cb4f03fde5b73b3f10f1508f30b42d8c
tarefa_contrato_sha256: 22b6669b8def3029a429a72cd21c3653b09cf1620a928013bd6f527c366815cc
manifesto_propriedade_sha256: cb3b4fc9c5a5dd1465aa53712e209b99f72bc20efa561ee3eb6ef45dbe49f27d
contexto_sha256: a2ef0cc54c83e63482ad4233cbd34449deac5c9932c65c8324d8d42508a0ae30
---

# Prova de contexto

## Fontes incorporadas

| entidade | path | origin | origin_state | sha256 | bytes |
|---|---|---|---|---|---|
| CADEIA-T-114 | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | research | concluida | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | 57505 |
| COD-T-115 | research/tarefas/T-115/outbox/codigo/perturbar-argmax.js | research | concluida | 3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f | 34514 |
| MED-T-115 | research/tarefas/T-115/outbox/tabelas/medicao.txt | research | concluida | 43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2 | 5897 |
| RES-T-115 | research/tarefas/T-115/outbox/resultado.md | research | concluida | 37acb404721ca6b1e54e5cccf9a3c20a8aca5525d9cf4ff3622748151131bd87 | 40326 |
| RC-T-115 | research/revisoes/RC-T-115-o-resultado-governante-de-0-05-h-e-deterministico-por-aritme.md | research |  | f8c502eb2cd823f8b176416fad2f02f5866aac347fcc75360ca26d2294c6a325 | 12723 |
| PROP-T-115 | research/tarefas/T-115/outbox/propostas.md | research | concluida | c26262f0dc0e0758040dbc6c437b9d6cbf2f18bde7e3c0f7df5024d839ca79f2 | 10641 |
| COD-T-114 | research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js | research | concluida | 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452 | 21352 |
| MED-T-114 | research/tarefas/T-114/outbox/tabelas/medicao.txt | research | concluida | 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964 | 36708 |
| RES-T-114 | research/tarefas/T-114/outbox/resultado.md | research | concluida | 85e57edee21c448d0ba4608185f8462cacf06d7c31c8425c3e7c875c68f09bfc | 36480 |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | research |  | f73a0769fb879875fe54164c9036630ca19532cfa6a2a9ab25858c67dd798159 | 16294 |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | research |  | 91eb30e9a11b39a1191fb231a07c2f8c266dc4edfd6b53dc13fe213656d3bbfa | 17450 |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-115/bundle/ (7 arquivos congelados + contexto.md de 193.779 B) | copia congelada das MESMAS fontes de T-114 que este bundle ja serve direto, com o mesmo `sha256`. Servir os dois seria dois caminhos para os mesmos bytes no mesmo bundle. Escolhi a outbox de T-114, que e a forma direta. **O que se perde, declarado:** o `bundle/instrucoes.md` de T-115 traz o pre-registro que aquela tarefa recebeu; ele nao e necessario porque `RES-T-115` secao 1 o reproduz inteiro na entrega, e `manifesto-montagem.md` de T-115 (tambem excluido) e a fonte dele. Nao ha perda de numero |
| research/tarefas/T-115/manifesto-montagem.md (46.539 B) | o pre-registro de T-115. T-117 nao herda instrucao de T-115: herda o INSTRUMENTO (`COD-T-115`) e os NUMEROS (`MED-T-115`), os dois congelados aqui. Congelar o manifesto alheio convidaria o executor a seguir pre-registro que nao e o dele — o pre-registro desta tarefa e este documento. As duas regras de T-115 que continuam valendo em T-117 (M1 como governante e a proibicao de acrescentar degrau depois de ver numero) estao reescritas nas Instrucoes acima, com a razao |
| research/tarefas/T-114/outbox/propostas.md e research/tarefas/T-114/bundle/ | a proposta que gerou T-115 e o bundle dela. A conferencia `OP-138` de T-117 e contra `PROP-T-115`, que esta congelada aqui; `PROP-T-114` nao alcanca esta tarefa |
| research/tarefas/T-106/outbox/codigo/replay.js | o instrumento original, com o `horas()` cujo quantum de `0,1 h` e o denominador da resposta. Esta transcrito VERBATIM dentro de `COD-T-114` (bloco "BLOCO VERBATIM — replay.js de T-106", com o `sha256 dd7b0433...` da fonte declarado la), que ESTA congelado aqui, e por sua vez VERBATIM dentro de `COD-T-115`. T-106 esta `bloqueada` e a porta `artefatoOutboxConcluida` o recusaria (`OP-445`). Nao ha perda: a copia chega por duas vias com proveniencia declarada |
| research/tarefas/T-113/, T-107/, T-072/, T-047/ (entregas) e research/revisoes/RC-T-113, RC-T-107, RC-T-106, RC-T-072 | a linhagem que define `Q`, `C2`, `C3`, o quantil tipo 7, a leitura top-1 movel e as grades, e os pareceres abertos contra ela. Todas essas definicoes chegam a T-117 por TRES vias ja congeladas: `RES-T-114` secao 1.3 as enuncia operacionalmente, `COD-T-114` as implementa e `RES-T-115` secao 1.3 as reafirma. T-117 nao redefine nenhuma e nao mede nenhuma — ela localiza a amplitude em que a selecao ja medida se desfaz. `RES-T-114` secao 1.7 declara a dependencia e o que ela custa, e essa secao esta congelada aqui. **O que se perde, declarado:** o executor nao pode auditar se `RES-T-114` leu a linhagem corretamente. Nao precisa: o ground truth de nivel 4 confere a saida contra `MED-T-114`, e a auditoria da linhagem ja foi feita por `RC-T-114` numa terceira implementacao independente. Excluidos por redundancia declarada, nao por esquecimento — foi a omissao SILENCIOSA que `OP-367` mediu contra a montagem de T-072 |
| research/tarefas/*/eventos/*.md (a cadeia viva) | a cadeia congelada e a projecao `(tarefa, instante, estado_destino)` dela, e `vazaoAsOf` le apenas `at` e `destino`. A viva ja andou desde `2026-08-26T14:05:36.457Z`, inclusive com os eventos desta propria tarefa: usa-la mudaria o objeto, tornaria impossivel o ground truth de nivel 5 e quebraria a comparacao com T-115 e T-114. `RC-T-114` mediu a fidelidade da projecao dia a dia e a declarou fiel |
| research/oportunidades/OP-479, OP-480, OP-481, OP-482, OP-483 (e OP-074, OP-093, OP-105, OP-138, OP-143, OP-147, OP-179, OP-247, OP-253, OP-266, OP-336, OP-367, OP-377, OP-443, OP-445, OP-446, OP-450) | achados de processo. As cinco primeiras nasceram de T-115 e sao as que mais alcancam esta ordem; todas estao resumidas nas Instrucoes ou neste manifesto com o numero, o `papel_alvo` e o que fazer a respeito — que e, em todas, **nao abrir duplicata**. Congelar 22 integrais convidaria a reconciliar defeito de fluxo alheio, que nao e esta tarefa. `OP-483` e a unica cuja consequencia MUDA o bundle, e ela ja mudou: e por causa dela que o ground truth de nivel 5 le `MED-T-115` e nao a tabela incompleta da secao 5 de `RES-T-115` |
| research/migracao/propriedade.md | conferido por busca literal por `T-114`, `T-115`, `T-117`, `RES-T-11`, `RC-T-11`, `cadeia_congelada`, `medir-c2`, `perturbar-argmax` e `agente-cientifico`: **zero linhas**. Nenhuma das onze entidades deste bundle aparece no manifesto de propriedade, e as onze vivem sob `research/`, que e nativo e nao migrado. Ele e lido para VALIDAR a montagem e o `sha256` dele fica em `prova-contexto.md`; nao e fonte desta tarefa |
| fontes-legadas/ (todo o corpus, exceto as duas fontes do portao) | o objeto e a amplitude de ruido em que uma selecao de parametro de alarme de fluxo se desfaz, nao corpus aritmetico. `REGISTRY.md` e `RETRACTIONS.md` foram LIDOS para o portao e o resultado integral esta na secao propria; nenhum dos dois entra no bundle, porque o que T-117 precisa deles sao quatro licoes de metodo (`R-01`, `R-05`, `R-08`, `R-13`), ja transcritas nas Instrucoes com o ID e o motivo que as sustenta |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| a serie de `s(W,t)` ANTES do arredondamento de `horas()` | resolveria por medicao direta a pergunta de T-115, e por tabela a de T-117: com as medias em `ms` nao arredondadas, "a que amplitude o argmax muda" teria resposta exata e sem seed. NAO SUPRIDA, e a razao e a mesma de T-115: `horas()` esta embutida dentro de `vazaoAsOf`, e altera-la romperia o ground truth de nivel 4 e mudaria o objeto. Consequencia declarada: a amplitude que T-117 localiza e a de uma perturbacao **reconstruida**, e a resposta e sobre a estabilidade da selecao sob ruido uniforme, nao sobre a diferenca entre o valor arredondado e o verdadeiro |
| a amplitude de travessia em forma FECHADA, deduzida da geometria de `Q` em vez de medida por busca | seria a resposta forte: em vez de localizar a travessia por 7 degraus mais 4 bisseccoes sobre um conjunto de seeds, deduzi-la da distribuicao de `P75/P25` sob `s + U(-A, A)` com `m = 5`. NAO SUPRIDA e nao suprivel deste bundle: `RES-T-115` secao 7.4 registra que o mecanismo analogo na saturacao (a correlacao do argmax com `m`) foi observado e **nao** medido, e nada aqui traz a distribuicao de ordens estatisticas necessaria. Consequencia declarada: a resposta de T-117 e empirica e tem a resolucao do instrumento — um fator 2 pela escada, `4,43%` pelo refinamento, e o que C-seed mostrar de dispersao entre conjuntos de seeds. **Nao apresente a resposta como se fosse exata** |
| a distribuicao de `P75/P25` de amostras uniformes de tamanho 4 contra tamanho 5, sem cadeia envolvida | e o teste que `RES-T-115` secao 7.4 nomeia para distinguir bug de fenomeno na anomalia da saturacao, e ele NAO foi feito. NAO SUPRIDA. Nao alcanca o veredito de T-117 — a travessia e medida sobre a serie real, nao sobre uniformes —, mas alcanca a INTERPRETACAO do item 9: se o mecanismo (a) "sorteio" for o ativo no degrau da travessia, a nao uniformidade por `m` que a secao 7.4 mediu ja estara presente, e a entrega nao pode chamar a distribuicao de "uniforme" sem esse teste. Reporte a distribuicao observada; nao a rotule |
| `n(W,t)`, `passagens(W,t)` e a cobertura como quantidades incertas | esta tarefa perturba `s` e **nao** perturba `n`, `passagens` nem a cobertura, porque essas sao contagens inteiras e exatas: nao passam por `horas()` e nao tem quantum. Logo `C2`, o conjunto admissivel `{0,5; 1; 2; 3; 5}` e o corte `5d` ficam FIXOS em toda seed e em todo degrau, e o conjunto de `W` reprovados contra o qual a inadmissibilidade e medida — `{7d, 10d}` — nunca muda. Isto nao e referencia faltando, e propriedade do objeto, e ela e o que torna a fracao interpretavel: declaro aqui para que ninguem a leia como omissao |
| replicacao do episodio de `S19`/`S20` em outro periodo | `RES-T-114` secao 3.3 e limitacao 1 ja declaram que o dado congelado tem exatamente um episodio, e `RC-T-114` achado 1 mede que ele e a recuperacao de uma parada de `64,04 h` da propria agenda. NAO SUPRIDA e nao suprivel: a cadeia termina em `2026-08-26T14:05:36.457Z`. Nao alcanca a medicao de T-117 — que pergunta a que amplitude a selecao se desfaz nesta serie —, mas limita o que a entrega pode concluir, e a classificacao tem de dizer isso |

Total de bytes de origem: 398636. Limite: 1000000.
