---
id: bundle:cb5abbb4-719d-4b76-9e13-85b1eb5171fa:prova-contexto
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:cb5abbb4-719d-4b76-9e13-85b1eb5171fa
tarefa_sha256: e7fcdac8cadccb3b4761dd4796de47c5a00b235d187eafa2fbdf7d9825cfb0d8
tarefa_contrato_sha256: 672b162cc44643b24d5eb1a0634ebd343a2b3e14611e76bdb2cf0b2bdab61198
manifesto_propriedade_sha256: cb3b4fc9c5a5dd1465aa53712e209b99f72bc20efa561ee3eb6ef45dbe49f27d
contexto_sha256: 569be9163a0dc1a454a3265afc6db7d2b12b133aacf4127600d89f2ead40d7ae
---

# Prova de contexto

## Fontes incorporadas

| entidade | path | origin | origin_state | sha256 | bytes |
|---|---|---|---|---|---|
| RES-T-114 | research/tarefas/T-114/outbox/resultado.md | research | concluida | 85e57edee21c448d0ba4608185f8462cacf06d7c31c8425c3e7c875c68f09bfc | 36480 |
| MED-T-114 | research/tarefas/T-114/outbox/tabelas/medicao.txt | research | concluida | 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964 | 36708 |
| CADEIA-T-114 | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | research | concluida | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | 57505 |
| COD-T-114 | research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js | research | concluida | 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452 | 21352 |
| PROP-T-114 | research/tarefas/T-114/outbox/propostas.md | research | concluida | 75a5980e800e5cdddd15d413a9e28d6fd277514c896a07a195c5ba6630b60978 | 7292 |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | research |  | f73a0769fb879875fe54164c9036630ca19532cfa6a2a9ab25858c67dd798159 | 16294 |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | research |  | 91eb30e9a11b39a1191fb231a07c2f8c266dc4edfd6b53dc13fe213656d3bbfa | 17450 |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-114/bundle/ (19 arquivos, inclusive `instrucoes.md` com o bloco `csv` da cadeia) | copia congelada mais antiga das mesmas fontes. O `bundle/instrucoes.md` de T-114 contem a cadeia como bloco `csv` embutido, e o `.csv` da outbox tem o MESMO `sha256 af09e376...`: servir os dois seria dois caminhos para os mesmos bytes no mesmo bundle. Escolhi o `.csv`, que e a forma direta e nao exige o `awk` de extracao que `RES-T-114` secao 0 descreve. Nao ha perda |
| research/tarefas/T-106/outbox/codigo/replay.js | o instrumento original. Esta transcrito VERBATIM dentro de `COD-T-114` (bloco "BLOCO VERBATIM — replay.js de T-106", com o `sha256 dd7b0433...` da fonte declarado la), que ESTA congelado aqui. Alem disso T-106 esta `bloqueada` e a porta `artefatoOutboxConcluida` o recusaria (`OP-445`). Nao ha perda: `COD-T-114` carrega a copia com proveniencia declarada |
| research/tarefas/T-113/, T-107/, T-106/, T-072/, T-047/ (entregas) | a linhagem que define `Q`, `C2`, `C3`, o quantil tipo 7, a leitura top-1 movel e as grades. Todas essas definicoes chegam a T-115 por DUAS vias ja congeladas: `RES-T-114` secao 1.3 as enuncia operacionalmente, e `COD-T-114` as implementa. T-115 nao redefine nenhuma delas e nao mede nenhuma delas — ela perturba a saida de uma medicao ja feita. Congelar cinco entregas para reproduzir definicoes que o bundle ja traz duas vezes custaria mais de 200 KB e convidaria a reconciliar veredito alheio, que nao e esta tarefa. **O que se perde, declarado:** o executor nao pode auditar se `RES-T-114` leu a linhagem corretamente. Nao precisa: o ground truth de nivel 3 confere a saida contra `MED-T-114`, e a auditoria da linhagem ja foi feita por `RC-T-114` numa terceira implementacao |
| research/revisoes/RC-T-113, RC-T-107, RC-T-106, RC-T-072 | pareceres abertos contra ANCESTRAIS de T-114, nao contra a fonte que T-115 usa. `RES-T-114` secao 1.7 ja declara a dependencia deles e o que ela custa, e essa secao esta congelada aqui. Excluidos por redundancia declarada, nao por esquecimento — foi a omissao SILENCIOSA que `OP-367` mediu contra a montagem de T-072 |
| research/tarefas/*/eventos/*.md (a cadeia viva, 1.329 arquivos em 2026-08-26, contra os 1.296 eventos da projecao congelada) | a cadeia congelada e a projecao `(tarefa, instante, estado_destino)` dela, e `vazaoAsOf` le apenas `at` e `destino` — conferido no codigo de `COD-T-114`. A viva ja andou desde `2026-08-26T14:05:36.457Z`, inclusive com os eventos desta tarefa: usa-la mudaria o objeto e tornaria a comparacao com `RES-T-114` impossivel. `RC-T-114` mediu a fidelidade da projecao dia a dia e a declarou fiel |
| research/ferramentas/retrospectiva.js e os `require` relativos dele | o codigo vivo que herdaria a decisao sobre `C2`. Entrou em T-114 como LEITURA de significado; aqui nao acrescenta nada, porque T-115 nao decide sobre `C2` — mede a estabilidade numerica de um resultado. `OP-394` mede que o congelamento nao fecha os `require` dele, e fechar a transitividade custaria a cadeia inteira de ferramentas para arquivos que ninguem vai executar |
| research/migracao/propriedade.md | nenhuma das sete entidades deste bundle aparece nele, conferido por busca literal por `T-114`, `T-115`, `RES-T-114`, `RC-T-114`, `agente-cientifico`, `cadeia_congelada` e `medir-c2` — zero linhas. Ele e lido para VALIDAR a montagem e o `sha256` dele fica em `prova-contexto.md`; nao e fonte desta tarefa |
| research/oportunidades/OP-074, OP-093, OP-105, OP-138, OP-143, OP-147, OP-179, OP-247, OP-253, OP-266, OP-336, OP-367, OP-377, OP-394, OP-414, OP-443, OP-445, OP-446, OP-450, OP-458, OP-461 | achados de processo, todos resumidos nas Instrucoes ou neste manifesto com o numero que os sustenta e com o que fazer a respeito — que e, em quase todos, nao abrir duplicata. Congelar 21 integrais convidaria a reconciliar defeito de fluxo alheio, que nao e esta tarefa |
| fontes-legadas/ (todo o corpus, exceto as duas fontes do portao) | o objeto e a estabilidade numerica de uma selecao de parametro de instrumento de fluxo, nao corpus aritmetico. `REGISTRY.md` e `RETRACTIONS.md` foram LIDOS para o portao e o resultado esta na secao propria; nenhum dos dois entra no bundle, porque o que T-115 precisa deles sao quatro licoes de metodo (`R-05`, `R-08`, `R-01`, `R-13`), ja transcritas nas Instrucoes com o ID e o motivo integral que as sustenta |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| a serie de `s(W,t)` ANTES do arredondamento de `horas()` | e a referencia que resolveria a tarefa por medicao direta em vez de por reconstrucao: com as medias em `ms` nao arredondadas, a pergunta "o argmax muda?" teria resposta exata e sem seed. NAO SUPRIDA. A cadeia congelada tem os instantes com milissegundo, entao em principio `vazaoAsOf` PODERIA devolver a media sem arredondar — mas `horas()` esta embutida dentro dele, e alterar o instrumento seria medir outro objeto e romper o ground truth de nivel 3. Consequencia declarada: T-115 mede a **robustez a uma incerteza reconstruida sob prior plano**, e nao a diferenca entre o valor arredondado e o verdadeiro. Uma tarefa que instrumentasse `vazaoAsOf` para devolver `media_recente_ms` e comparasse com o replay arredondado responderia a pergunta exatamente, e ela nao existe |
| o modelo de erro de arredondamento correto quando `n(W,t)` difere mas os conjuntos se sobrepoem parcialmente | M2 cobre o caso de conjunto IDENTICO, que e dedutivel do encaixe das janelas. Quando `n` difere, as medias sao numeros diferentes e os arredondamentos sao independentes **so se** as partes fracionarias forem independentes, o que nao e demonstravel deste bundle. NAO SUPRIDA. Consequencia: M1 e M2 sao os dois extremos — independencia total e identidade sob `n` igual — e o modelo verdadeiro esta entre eles. Reporte os dois e nao interpole |
| replicacao do episodio de `S19`/`S20` em outro periodo | `RES-T-114` secao 7.5 e limitacao 1 ja declaram que o dado congelado tem exatamente um episodio, e `RC-T-114` achado 1 mede que ele e a recuperacao de uma parada de 64,04 h da propria agenda. NAO SUPRIDA e nao suprivel: a cadeia termina em 26/ago. **Nao alcanca T-115**, que pergunta sobre estabilidade numerica e nao sobre generalidade do episodio — mas limita o que a entrega pode concluir, e a classificacao tem de dizer isso |
| `n(W,t)` e `passagens(W,t)` como quantidades incertas | esta tarefa perturba `s` e **nao** perturba `n`, `passagens` nem a cobertura, porque essas sao contagens inteiras e exatas: nao passam por `horas()` e nao tem quantum. Logo `C2`, o conjunto admissivel e o corte ficam FIXOS em toda seed, em todo modelo e em toda amplitude da escada. Isto nao e referencia faltando, e uma propriedade do objeto — declaro aqui para que ninguem a leia como omissao |

Total de bytes de origem: 276578. Limite: 1000000.
