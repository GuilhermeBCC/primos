---
id: RC-T-243
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-243
ator: critico-T243-s1
severidade: menor
estado: aberta
origem: T-243
criado_em: 2026-10-13T17:38:12-03:00
atualizado_em: 2026-10-13T17:38:12-03:00
---

# RC-T-243 — T-243 sobrevive: causa de T-234 e do manifesto, nenhum bloqueio; lacunas declaradas (## em Instrucoes, CRLF) viram OP-922/OP-923

## Contrato e execução

Prometido: instrucoes sem corte (OP-901) e porta nascido-no-repositorio recusando fonte sem cabecalho (OP-908), sem quebrar remontagem. Medido por mim em copia temporaria (git clone -s do HEAD 6f1d43b2, checkout LF por .gitattributes; node v26.7.0): sha256 do candidato (b315784b) e do teste (02b09c80) conferem com resultado.md secao 5; montar-contexto.test.js 11/11; operacao.test.js 198/198; npm test 444 testes, 436 pass, 0 fail, 8 skip (com a linha em test/run.js). remontar-comparar.js (copia da outbox) sobre T-225..T-234 e T-238 na copia LF: T-225, 226, 227, 228, 229, 232, 233 identicos; T-230, T-231, T-238 diferem (linha nova em test/run.js, explicada pelo executor); T-234 recusado com INVALID_MANIFEST (a correcao). demonstrar-truncamento.js no candidato recusa com INVALID_MANIFEST: reproduz. Lacuna: nao refiz a amostra de 40 manifestos.

## Achados

1. (menor) Causa 'nao e a ferramenta': bem sustentada, nao provada. Medido: bundle/instrucoes.md de T-234 contem 'titula Conditional on $C_k = O(k)---' seguido de 'id: montagem:T-234...' (inicio do proprio manifesto); o manifesto tem dois '## Instrucoes' (linhas 19 e 77); e a assinatura de dollar-crase em String.replace. Busca por dollar-crase e dollar-apostrofo em research/ferramentas/*.js: so escapes de regex; refresh usa RegExp com grupos e sha hex. O script que escreveu o replace segue desconhecido (resultado.md secao 1 admite), entao 'provado' e forte demais. Conserto: manter 'hipotese forte'.
2. (maior em risco; nao bloqueia; OP-922) Linha '## X' dentro das instrucoes continua encerrando section() em silencio. Reproduzi a regex de section() com corpo plantado ('## Instrucoes', 'linha A', '## Nota interna', 'linha B final'): devolve 'linha A' e perde 'linha B final' sem erro. O candidato cobre so titulo canonico repetido (dollar-crase e dollar-apostrofo injetam um canonico). Corrige o caso real, nao a classe 'instrucoes cortadas sem aviso'; o executor declara em secao 6, entao nao ha conclusao inflada. Menor conserto: recusar '## ' nao canonico dentro da regiao de Instrucoes.
3. (menor) Limite CRLF nao e bloqueante para instalar. Medido: em clone limpo LF, node research/ferramentas/validar.js JA falha na ferramenta anterior com 10 erros ('copia de fonte externa mudou de bytes' nos 10 integral/*.layout.txt), defeito pre-existente que o executor so inferiu por leitura (OP-923; proposta 1 do executor confirmada). Nenhum bundle existente inclui integral/ (T-225 lista o diretorio como excluido por tamanho em prova-contexto.md); T-225, T-226 e T-229 remontam identicos em clone LF. O teste 'caso real' absorve os 20 arquivos divergentes por contagem e por isso passa em clone limpo sem cobrir esses arquivos: fraqueza do teste.
4. (menor) Coerencia com FONTES-E-ESCRITA.md: secao 8 item 3 fixa o padrao fontes-tNNN, itens 2 e 4 exigem sidecar com alvo_sha256 conferido, e a secao 7 declara artigos/, AGENTS.md, package.json e test/run.js como nascido no repositorio sem cabecalho. A decisao do executor segue a norma. O resto do repositorio fora de fontes-* segue sem exigencia de cabecalho, o que o titulo de OP-908 nao deixa claro; confirmar com o dono e decisao dele, nao achado.

## Explicação rival

Rival A: o corte nasce de interpretacao de dollar na ferramenta. Excluida: o controle plan->build passa na ferramenta anterior (executor) e a duplicata contem o inicio do arquivo, que so um replace externo explica. Rival B: o executor de T-234 editou o manifesto com outra ferramenta viva (sobrepor-nota.js): li os replace de sobrepor-nota.js e nenhum usa texto dinamico como segundo argumento; nao excluido por execucao.

## O que não caiu

Reproducao da demonstracao; 11/11, 198/198, 444/436/0 em copia limpa; recusa de T-234 e remontagem de T-225..T-233 identica em clone LF; porta fontes-tNNN conforme secao 8; instalacao com sha256 antes da escrita (secao 5) correta contra os digests que conferi.

## Oportunidades

OP-922 (linha ## em Instrucoes) e OP-923 (digests CRLF; validar.js falha em clone limpo). Proposta 1 do executor equivale a OP-923.
