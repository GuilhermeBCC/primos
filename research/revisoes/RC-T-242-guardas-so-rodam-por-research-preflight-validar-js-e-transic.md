---
id: RC-T-242
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-242
ator: critico-T242-s1
severidade: menor
estado: aberta
origem: T-242
criado_em: 2026-10-13T12:45:57-03:00
atualizado_em: 2026-10-13T12:45:57-03:00
---

# RC-T-242 — guardas so rodam por research:preflight; validar.js e transicoes nao as chamam (declarado)

## Contrato e execução

Prometido (criterio de morte): cada controle plantado faz `research:preflight` falhar; nenhum teste existente passa a falhar. Medido pelo executor: 9 controles, 8 falham no candidato e passam no atual; mutacoes 19/19; copia 458/448/2 com os mesmos 2 fail pre-existentes (git show sem .git). Reproduzi em copia exclusiva no temporario (`%TEMP%\crit242`), instalando na ordem do resultado.md §1: preconditions sha256 de historico.js, metadata.js, test/run.js e package.json batem; sha256 de modulo e suite batem; `node research/ferramentas/guardas-superficie.js` = PASSOU (51 arquivos varridos, 0 ignorados, 3 com nota datada, bloco do dono conferido); `npm run research:preflight` com a linha nova do package.json = PASSOU (validar.js + superficies); suite 25/25. Sondas proprias: raiz `fontes-t999` sem tarefa reprova; arquivo `a.md` sem sidecar em `fontes-t241` reprova.

## Achados

1. (menor) As guardas so rodam por `npm run research:preflight`. `grep -n "validar\|validateResearch"` em despertar.js e tarefas.js nao acha chamada de validacao; so migrar.js chama `validateResearch`. Logo `npm run research:validate` e as transicoes do fluxo nao passam pelas guardas. Declarado em resultado.md §1 e propostas.md; nao e buraco escondido, mas a protecao depende de o integrador rodar o preflight. Menor conserto: uma linha em validateResearch (nivel 3, decisao do dono) ou a norma mandar o integrador citar o preflight completo.
2. (menor) Guarda (b) ignora silenciosamente arquivo `*.meta.md` sem alvo (`return` em conferirSidecar). Sonda: `fontes-t241/evil.meta.md` com front matter passa a guarda; `validar.js` o pega ("sidecar orfao, alvo inexistente"), entao o preflight completo fecha. Fica uma dependencia entre duas ferramentas que a guarda deveria declarar; `npm run research:superficies` isolado nao a fecha.
3. (observacao) Cobertura de (b) na arvore real = 0 raizes (a unica e a excecao fontes-t225); so os fixtures exercitam (b). Declarado pelo executor.

## Explicação rival

"Guardas decorativas": a guarda (a) so compara sha256 contra pino que o proprio agente pode escrever, e (b) confia em `ator` autodeclarado. Nao cai: a rival e verdadeira para falsificacao deliberada (declarado), mas a unica ameaca documentada em OP-907/909 era edicao silenciosa/esquecimento; a edicao do bloco sem entrada de historico, a troca de bytes com sidecar e a nota sem historico reprovam de fato (controles e minhas sondas). Nao e decorativa; e detector de deriva, nao de fraude, e o texto diz isso.

## O que não caiu

(2) O digest da entrada 1 (blob cb2f8206) reproduz: sha256 de `git show cb2f8206:...` bate 116620ceecbb (05 en); retirando os blocos entre marcadores, 05 en e 05 pt reproduzem o blob byte a byte, e o 09 reproduz com +2 bytes (linhas em branco), como o historico declara. Ordem de instalacao e a arvore real passam (4). Nenhum processo node ou arquivo pendente do executor em `%TEMP%\t242` ou tarefa T-242 (5); os node em execucao pertencem a outras tarefas (t243, npm test).

## Oportunidades

Item 1 e as lacunas de norma (FONTES-E-ESCRITA ainda diz "nao ha guarda de codigo"; AGENTS.md §3 sem research:superficies) ja estao em propostas.md do executor; confirmo-as. Nao bloqueia.
