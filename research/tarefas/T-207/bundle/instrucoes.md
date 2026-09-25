---
id: bundle:4bdf50d5-be2b-4703-bca8-4ffaeef98e12:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:4bdf50d5-be2b-4703-bca8-4ffaeef98e12
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-769-*.md (proposta 1 de T-187, confirmada por agente-5). Entradas: research/evidencias/brain/C-074/evidencia.md (linhas 64, 71, 163, 176 citam o script por `grep -n c5_frobenius`, 2026-09-24), a leitura datada do cabecalho em OP-675, e o cabecalho do script na sua origem declarada em fontes-legadas/. Saidas: a edicao proposta do dossie na outbox, com o cabecalho lido citado verbatim e o comando que o leu; entrada de historico com o motivo. NAO fazer: nao apagar nem parafrasear a transcricao da celula legada; nao reclassificar C-074 nem mudar rigor ou estado por inferencia do nome do script; nao mexer em T-132 (promocao de C-074, bloqueada). NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

ACRESCIMO DA MONTAGEM (agente-3, 2026-09-25). Nada abaixo e conclusao; sao fatos de montagem com o comando que os produziu, e os passos que a entrega tem de medir.

AUTORIDADE. O executor NAO escreve em `research/evidencias/` nem em nenhum `.log.md`: entrega em `outbox/dossie/evidencia.md` a versao integral proposta do dossie, e em `resultado.md` a linha proposta para `evidencia.log.md` (papel, origem `T-207`, `tipo_mudanca`, motivo, sem `digest_depois`). Quem aplica e o `revisor-integrador`. `C-074` continua em fase `preparada` (linha 131 de `research/migracao/propriedade.md`, `grep -n C-074`); `rigor`, `estado_epistemico` e `originalidade` nao mudam.

OBJETO VIVO. O dossie congelado aqui tem `sha256` bruto `b5b864eb3e86...` (`sha256sum` na montagem), posterior a `T-187` (entrada 9 do log) e a `T-188` (entrada 10). Os numeros de linha citados no objetivo (64, 71, 163, 176) foram medidos em 2026-09-24 por `grep -n c5_frobenius`; reconfira-os por conteudo no congelado, nao confie no endereco.

PREMISSA DAS INSTRUCOES QUE NAO SE SUSTENTA NO DISCO. As instrucoes mandam ler "o cabecalho do script na sua origem declarada em fontes-legadas/". Na montagem, `find fontes-legadas -name "c5_frobenius*"` devolveu zero linhas e `find fontes-legadas -path "*ramsey_paley*"` tambem zero: o script NAO e origem declarada e nao existe em `fontes-legadas/`. Existem copias congeladas nos bundles de `T-075` e `T-095` (ambas concluidas; mesmo `sha256` bruto `511ce91881b6...` por `sha256sum`, igual ao do blob `git show 329f324e^:legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js`, sendo `329f324e` o commit que excluiu `legacy/`), mas o `build` recusou a copia de `T-075` como referencia nao resolvida ("entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/"): o portao de propriedade aceita outbox de tarefa concluida, nao bundle. A copia NAO esta neste bundle. A leitura do cabecalho disponivel no bundle e a datada de `OP-675` (2026-09-08 12:58:36 UTC, citada verbatim ali). A entrega NAO pode apresentar leitura propria do cabecalho: cita a de `OP-675` como tal (quem leu, quando, e que nao foi reconferida nesta tarefa), declara a lacuna, e decide, dizendo por que, se isso satisfaz o criterio de morte ("se o cabecalho lido nao declarar c5"). Se julgar que nao satisfaz, devolve ou bloqueia pelo rito, sem ler fora do bundle. O vao (script citado por celula canonica do REGISTRY fora de `fontes-legadas/`; copia congelada inalcancavel pelo portao) e candidato a `propostas.md`.

CRITERIOS DE ACEITACAO, todos de medicao:

1. Citar verbatim a leitura do cabecalho registrada em `OP-675`, com o comando que extraiu a citacao do arquivo congelado. Se essa leitura NAO declarar `c5`, a premissa cai: registre isso como resultado pelo criterio de morte, sem editar o dossie.
2. Localizar, por conteudo, toda ocorrencia de `c5_frobenius_verify.js` no dossie congelado, com numero de linha e secao. Tentar refutar o conjunto lendo integralmente a secao `Evidencias` (pode haver mencao ao script sem o nome do arquivo, por exemplo "o script citado").
3. Conserto, e so ele: qualificar na secao `Evidencias`, onde a perna (1) cita o script, que o cabecalho declara uma verificacao de `c5` (T5 por tracos de Frobenius), nao de `c4`. Nao inferir do nome nem do cabecalho o que o script efetivamente computa alem do que o texto diz; se quiser afirmar mais, meca e declare o comando.
4. Criterio de morte, medido e nao declarado: a secao `Evidencia registrada no legado` (transcricao da celula) e o front matter identicos byte a byte ao congelado (salvo `atualizado_em`, se movido, declarado); ocorrencias fora de `Evidencias` (`Resultado esperado e obtido`, `Limitacoes`) nao editadas por esta tarefa, ou, se a entrega julgar que precisam da mesma ressalva, isso vira proposta em `propostas.md` com criterio de morte.
5. Verificacao mecanica por script em `outbox/codigo/`, lendo somente o bundle: diff congelado x proposto publicado em `resultado.md`, com `sha256` (LF, declarado) dos dois e as secoes fora do escopo identicas. O script tem de discriminar: publique ao menos uma mutacao que ele reprova (por exemplo, alterar um caractere da transcricao legada).
6. Para o integrador, em `resultado.md`: o `sha256` bruto do dossie congelado como pre-condicao de aplicacao.
7. `npm test` e `npm run research:preflight` rodados depois da mudanca, com a saida registrada (sao execucao, nao leitura fora do bundle).
8. Separacao, declarada: `agente-3`, que monta e executa, nao julgou `T-187` nem `T-207` (lido nos eventos de `T-207`: so `agente-3` transicionou, para `contexto_pendente` e `montando_contexto`). Nao e trabalho de novidade: o portao de precedencia nao se aplica e nao foi rodado.

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
