---
id: bundle:692615e6-1657-49a7-b241-3315ba7a5745:prova-contexto
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:692615e6-1657-49a7-b241-3315ba7a5745
tarefa_sha256: b2e2e4801db5ba9e7396534658c3431f3b5657f29e971fa3f0c57d42d9c1539f
tarefa_contrato_sha256: 5d7a8da4db5217b56769c6b69d15d18d39155d9f7eb478094199994ecda96f08
manifesto_propriedade_sha256: cb3b4fc9c5a5dd1465aa53712e209b99f72bc20efa561ee3eb6ef45dbe49f27d
contexto_sha256: a51599e11ba4f70ef2000a84a6bd24bcaf90585f12372d963875c6bada884165
---

# Prova de contexto

## Fontes incorporadas

| entidade | path | origin | sha256 | bytes |
|---|---|---|---|---|
| RES-T-113 | research/tarefas/T-113/outbox/resultado.md | research | 9fbb2388621c3207d8dfb1938646b814982702140b300ce40fcd73bc8539961a | 33807 |
| RC-T-113 | research/revisoes/RC-T-113-a-unica-conclusao-positiva-contra-o-objetivo-secao-8-1-e-ofe.md | research | 750e787d4081c78466cbb36a0e1014b8fc4fcf6cd323f6a55e3c2510a5f3a2fb | 15840 |
| PROP-T-113 | research/tarefas/T-113/outbox/propostas.md | research | a8132061297f4a2bc2565d069277a5242ac0469f24db8158b58f419bf557d994 | 9914 |
| RES-T-107 | research/tarefas/T-107/outbox/resultado.md | research | 07a541baa778c26c5b17b2530344b72442d6a710fe509bc2c92021c8b7c1f4c0 | 32650 |
| RC-T-107 | research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md | research | ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b | 17283 |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | research | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | 27801 |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | research | ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4 | 18700 |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | research | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | 23228 |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | research | bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf | 18855 |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | research | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | 17016 |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | research | 5a7696111a43f2531a65bfa434fe5aa2a24c564095711bae9c216315c068ca90 | 46657 |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | research | 3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403 | 16920 |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-106/outbox/codigo/replay.js | irresoluvel pela ferramenta: sem front matter, `researchFrameworkSource` recusa, e `artefatoOutboxConcluida` exige `concluida` enquanto T-106 esta `bloqueada` (`OP-445`, que nomeia este arquivo). SUPRIDO por transcricao integral verbatim em "Dados transcritos 1", com `sha256 dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`, 7.260 B. Nao ha perda: o arquivo e o instrumento que a tarefa EXIGE |
| research/tarefas/T-106/outbox/tabelas/varredura_w.txt | mesma causa e mesma `OP-445`. SUPRIDO por transcricao integral INDENTADA em "Dados transcritos 3", `sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12`, 5.256 B. Indentado porque tem duas linhas iniciadas por `## ` que cortariam a secao `Instrucoes` — ver "Defeito herdado" |
| research/tarefas/T-113/outbox/codigo/reconciliacao.js e tabelas/ordenacoes_c2.txt | mesma irresolubilidade (T-113 em `em_conformidade`, `OP-458`), e excluidos POR ESCOLHA e nao por impedimento: `reconciliacao.js` implementa `L1`, `L2`, `L3` e o quantil tipo 7, e as definicoes estao em `RES-T-113` secao 1.3 e `RES-T-107` secao 1.3, que ESTAO congeladas. Reimplementar da definicao e reproduzir o ground truth e controle mais forte que copiar o codigo — o mesmo criterio que a montagem de T-113 aplicou a `estatistica.js` |
| research/tarefas/*/eventos/*.md (1.297 arquivos) | a cadeia viva de eventos. Nao congelavel como entidade: cada arquivo tem `id` de UUID, e declarar 1.297 entidades para entregar 57 KB de conteudo util seria absurdo antes de ser caro. SUPRIDA pela projecao `(tarefa, instante, estado_destino)` em "Dados transcritos 2", que e exatamente a estrutura que `carregarCadeias` de `replay.js` produz, com `sha256 af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 57.505 B, 1.296 linhas, 114 tarefas. A projecao descarta payload, hash de cadeia, ator e motivo — nada disso entra em `vazaoAsOf` |
| research/ferramentas/tarefas.js, metadata.js, lease.js, papeis.js, propor.js, revisao-critica.js, labs.js, oportunidades.js | os `require` relativos de `retrospectiva.js` e a dependencia de `carregarCadeias`. `retrospectiva.js` entra como LEITURA e nao como programa; fechar a transitividade (`OP-394`) custaria a cadeia inteira de ferramentas para arquivos que ninguem vai executar. `carregarCadeias` nao e usado na etapa 1 — a entrada e a cadeia congelada |
| research/projecoes/ (retrospectivas publicadas) | nenhuma tem coluna `media_recente_horas` — medido em `RES-T-106`, reconferido em `RC-T-106`, zero ocorrencias em nove arquivos — entao nao acrescentam a grandeza que `Q` ordena nem o `n` por `W`. Excluidas por redundancia declarada e nao por esquecimento: foi a omissao SILENCIOSA de projecao que `OP-367` mediu contra a montagem de T-072 |
| research/oportunidades/OP-074, OP-093, OP-118, OP-138, OP-143, OP-147, OP-179, OP-247, OP-253, OP-266, OP-336, OP-367, OP-377, OP-394, OP-443, OP-445, OP-446, OP-448, OP-450, OP-451, OP-458 | achados de processo, todos resumidos nas Instrucoes ou nesta secao com o numero que os sustenta e com o que o executor deve fazer a respeito — que e, em quase todos, nao abrir duplicata. Congelar 21 integrais convidaria a reconciliar defeito de fluxo alheio, que nao e esta tarefa |
| research/tarefas/T-107/bundle/, T-106/bundle/ e T-113/bundle/ | copias congeladas mais antigas das mesmas fontes. Usar as vivas evita servir dois `sha256` do mesmo arquivo no mesmo bundle |
| research/migracao/propriedade.md | nenhuma das doze entidades deste bundle aparece no manifesto de propriedade, conferido por busca literal por `RES-T-113`, `RC-T-113`, `PROP-T-113`, `RES-T-107`, `RC-T-107`, `RES-T-106`, `RC-T-106`, `RES-T-072`, `RC-T-072`, `RES-T-047`, `retrospectiva`, `agente-cientifico` e `T-114` — zero linhas em 691. Ele e lido para VALIDAR a montagem, e o `sha256` dele fica no `prova-contexto.md`; nao e fonte desta tarefa |
| research/tarefas/T-112, T-105 e demais tarefas irmas vivas | nenhuma toca `C2`, `Q` nem a selecao de `W`. Os eventos delas ESTAO na cadeia congelada, porque a vazao e medida sobre a fila inteira — o que esta excluido e o conteudo documental delas, nao a existencia delas no denominador |
| legacy/ (todo o corpus, exceto as duas fontes do portao) | o objeto e o criterio de admissibilidade de um parametro de alarme de fluxo, nao corpus aritmetico. `REGISTRY.md` e `RETRACTIONS.md` foram LIDOS para o portao de precedencia, e o resultado esta na secao propria; nenhum dos dois entra no bundle, porque o que T-114 precisa deles sao quatro licoes de metodo, ja transcritas nas Instrucoes com o ID que as sustenta |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| serie de `media_recente_horas` e `n` em qualquer instante posterior a 2026-08-26T14:05:36.457Z | e o fim do dado: o evento mais recente da cadeia congelada. G1 para em `2026-08-26T12:00Z` e G3 em `2026-08-26T09:00Z` justamente por isso. NAO SUPRIDA e nao suprivel: instante futuro nao existe. Consequencia declarada — a extensao temporal fora da amostra tem 6 instantes e nao mais, e nenhuma janela de 5 alcanca 26/ago inteiro |
| `n(W, t)` nos oito pontos para `W` = 0,5d, 1d, 3d, 5d e 10d | herdada de T-113. `RES-T-072` secao 5 publica `n` so para `2d` e `7d`, e o bracket de `RES-T-113` secao 3.2 e o que existe. NAO alcanca T-114: os oito pontos sao conjunto DEFINIDOR e estao proibidos como grade aqui. Entra so como contexto do que ja foi medido |
| cobertura por instante da grade secundaria de 21 instantes | nao publicada. A MEDIANA esta, em `varredura_w.txt` — que este bundle transcreve integralmente —, e `RC-T-113` achado 3 mede que `RES-T-113` errou ao declara-la indisponivel (`OP-451`). Nao prejudica: a grade secundaria e definidora e nao entra nas 25 |
| serie de `vazao.paradas` filtrada por estado ao longo do tempo | herdada de `RES-T-047` secao 5, `RES-T-072` secao 12 item 5, `RES-T-106` limitacao 4, `RES-T-107` limitacao 2 e `RES-T-113`. Continua nao resolvida em toda a linhagem, e nao alcanca o objeto de T-114 |
| o instrumento que produziu as colunas de `RES-T-072` secao 5 | `RC-T-072` achado 3 mede que "nao esta no repositorio nem na entrega". `replay.js` de T-106 e a reimplementacao dele e esta transcrita aqui, mas ela NAO reproduz os oito pontos — reproduz a grade primaria, que e o que a secao "Verificacao de integridade da montagem" confere. Os oito pontos entram por transcricao publicada, nunca por recomputacao |

Total de bytes de origem: 514177. Limite: 1000000.
