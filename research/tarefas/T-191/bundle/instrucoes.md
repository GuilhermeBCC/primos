---
id: bundle:48b97452-79f0-4d57-916d-7c6a22c6075f:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:48b97452-79f0-4d57-916d-7c6a22c6075f
---

# Instrucoes

Proposta pelo executor de T-172, confirmada por agente-3. Motivo declarado: sem um lugar vivo para `RE_B2`, cada nova tarefa que precisar do vinculo OP-tarefa (o `--migrar` do passo 4 de `RES-T-170` secao 8, por exemplo) tem de descobrir de novo que a regex de producao (`oportunidade-em-tarefa-sem-desfecho.js`) fica congelada por decisao e reimplementar a tolerancia a grifo, ou copia-la de um outbox de tarefa concluida — o que `medir-orfas-v2.js` (T-167) e este proprio script ja fazem, e e exatamente a duplicacao que um modulo compartilhado evita. CRITERIO DE MORTE: falha se o instrumento instalado nao reproduzir os mesmos 41 de 41 medidos aqui sobre o acervo no momento da instalacao (numero pode mudar com o acervo; o teste e reproduzir a FORMULA, nao o numero fixo), ou se `npm test` cair depois de instalado. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Remontagem de 2026-10-06 (agente-4), depois do bloqueio por OP-766

Transcrito do motivo do evento `research/tarefas/T-191/eventos/000007-tarefa-transicao.md` (sha256 `5b316a902d9cb669afdecb935e9d02f6dd05b3c425dde08b2dbfb8796691f4fa`, ator `agente-1` como diretor), que reabriu a tarefa sem mudar o contrato. O que ele instrui a entrega, e que esta montagem adota como escopo:

1. **Entrega e candidato, nao instalacao.** O modulo (nome sugerido `vinculo-oportunidade-tarefa.js`) e o teste dele vao em `outbox/codigo/*.js`. Instalar em `research/ferramentas/` fica com quem tem autoridade sobre essa pasta (precedente `T-161`; `zelador.md` §2). Esta tarefa nao escreve fora da `outbox/`.
2. **A formula e medida sobre o acervo vivo do dia** (`research/oportunidades/**` e `research/tarefas/*/`), lido sem escrita pelo script da outbox, como `T-172` fez (ver `Exclusoes`). O criterio de morte compara a FORMULA, nao o numero fixo 41: a entrega roda o calculo de `RES-T-172` §2 (`medir-vinculo-b2-full-acervo.js`, congelado) e o candidato sobre o MESMO acervo no MESMO instante, e publica os dois numeros e a diferenca par a par.
3. **`npm test` roda com o candidato aplicado numa COPIA** da arvore (fora do repositorio, no diretorio temporario da sessao), nunca no vivo; publique o comando, a contagem de testes e o exit code, e tambem `npm test` na copia SEM o candidato, como linha de base.
4. **Restricao de `OP-752` (aceita; conserto atribuido a T-191, absorve `OP-751`):** o casamento da regex fica limitado a secao `## Decisão` (ou `## Decisao`) da oportunidade, ou ao `.log.md` companheiro, e nao ao texto inteiro. Controle negativo obrigatorio: `OP-751 -> T-050` (frase de exemplo na secao `## Oportunidade`) NAO pode sair como vinculo. Medir quantos pares o recorte por secao perde em relacao a `RE_B2` sobre o texto inteiro e classificar cada par perdido (falso positivo removido x verdadeiro perdido), sem decidir a classificacao antes de ver o par.
5. **`npm test` cobre o consumidor.** `research/testes/operacao.test.js` (sha256 `e1fb7624609a30a82cf97200aa1bac0edb061e87b99218e59b4ec3971ce76808`, 418158 bytes por `wc -c`, fora do bundle por teto) tem um teste de `medirNaoAplicado` (linhas 2212-2251) cujo vinculo e no sentido TAREFA -> OP: a fixture grava `tarefa.md` de `T-100` com o corpo `"# T-100\n\nOportunidade de origem: OP-001.\n"` e de `T-200` com `"...OP-002.\n"`, sem carimbo nenhum nas oportunidades, e afirma `r.itens[0].situacao` casando `/T-100 ja e \`falhou\`/` e `r.itens[1].situacao` casando `/T-200 viva/`. Hoje `retrospectiva.js` resolve isso com `corpo.includes(o.id)` sobre `tarefa.md` (linhas 995-1010 do arquivo congelado). Se o candidato trocar ou somar o sentido OP -> tarefa no consumidor, esse teste e o que `npm test` vai exercitar; a decisao e da etapa 1, e o resultado vai medido, nao suposto.
6. **Saidas:** `resultado.md` com pre-registro (hipotese, predicao, criterio de sucesso e de morte) escrito ANTES de medir; script de medicao em `outbox/codigo` com `module.exports` e guarda `require.main === module`; digests `sha256` (LF) dos artefatos da outbox.
7. **`package.json` nao congela (defeito conhecido de `montar-contexto.js`, alvo de `T-203`, hoje `bloqueada`): a linha de `Arquivos` fica e sai como referencia nao resolvida, declarada abaixo.** Transcrito aqui o que a etapa 1 precisa, do arquivo com sha256 `689dadb9e128413775f519447f11e9befe96159ef52540daaa6f3633a669a321` (`sha256sum package.json`, 2026-10-06): `scripts.test` = `node test/run.js`. Nenhum outro campo de `package.json` e usado pela tarefa.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
