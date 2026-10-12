---
id: RC-T-237
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-237
ator: critico-T237-s1
severidade: maior
estado: resolvida
origem: T-237
criado_em: 2026-10-12T11:01:00-03:00
atualizado_em: 2026-10-12T11:16:55-03:00
---

# RC-T-237 — T-237 sobrevive, mas o precedente fontes-t225 contradiz a classe nova, OP-889 e resolvida por declaracao e a nota em artigos/ e ambigua

## Contrato e execução

Prometido: texto de norma nivel 2 que de superficie de escrita e historico a OP-884, OP-889, OP-891 e OP-898, com `.log.md` e conferencia de que `validar.js` e a catraca aceitam. Medido por mim em copia **completa** (`research/`, `artigos/`, `fontes-*`, `lib/`, `test/`, `package.json`; sem `node_modules` nem `.git`) em `scratchpad/critico-t237/`: a aplicacao pelo script da outbox bate os dois sha256 do resultado; `node research/ferramentas/validar.js` = `PASSOU: 7884 documentos, 7993 IDs` antes e depois (delta zero); `catraca-normativa.test.js` fail 0 antes e depois; `fontes-externas-raiz.test.js` 6 de 6; `catraca-normativa.js` = 28 ancoras intactas. `npm test` = 386 pass / 2 fail (`T-174 E3.7/E3.8` em `frente-cientifica.test.js`, que chamam `git show <commit>`; a copia nao tem historico, status 128). Nao rodei esses dois no vivo: a causa e leitura do teste, nao medicao de baseline. A lacuna da simulacao do executor (copia reduzida, sem catraca-test nem npm test) fica **fechada**: nenhum buraco nasceu dela. O sha256 de `FONTES-E-ESCRITA.md` e `.log.md` vivos bate a pre-condicao.

Lacuna restante: a norma nao e coberta por codigo onde diz ser so rito (secao 7 e 8.2/8.3); isso e declarado, nao escondido.

## Achados

**A1 - maior - o precedente que a secao 8 cita contradiz a secao 8.** A norma diz que `fontes-t225` "e a primeira" raiz, que a classe e copia verbatim ou so-no-git (8.1, 8.6), criada pelo cientifico da tarefa NNN (8.3), sem que tarefa posterior acrescente arquivo (8.2). Medido (`ls`/`find` em `fontes-t225/`): ha `scripts/excerto.js`, `portao/*.json` (saida do projeto), extratos do projeto (`formalization-extrato.yaml`, `CONTENTS-familias.txt`, que o README da raiz chama de "extrato") e sidecars gravados por `cientifico-T231-s1` (campo `ator` de `brain-README.md.meta.md`), nao pelo de T-225. O portao aceita tudo, a norma nao tem clausula transitoria; o integrador, ao conferir conformidade, nao tem como dizer se `fontes-t225` e conforme. Menor conserto: uma frase na secao 8 declarando `fontes-t225` excecao historica (conteudo misto, sidecars de T-231), com a regra valendo daqui para frente.

**A2 - maior - OP-889 e resolvida por declaracao, nao por superficie.** (a) A tabela da secao 2 ja tem `legado | sem reescrita; apenas overlay/relacao`; a norma nova abre um segundo caminho (nota no corpo do sidecar) sem dizer por que nao usa o overlay/relacao. (b) A nota fica num sidecar de cabecalho `evidencia.fonte_primaria`, dentro de raiz cujo README diz "Nada aqui e conhecimento do projeto": e afirmacao do projeto (ex.: A1 de T-228, Obj 6 superado na faixa) sem tipo, sem id e sem validacao (`validar.js` confere so `alvo_sha256`, nao o corpo do sidecar). (c) 8.4 (bytes imutaveis; correcao = nova raiz) com 8.8 ("mudar objetivo e ato autoral, fora desta norma") deixa o texto dos objetivos **sem forma editavel para o proprio dono**; o que o criterio de morte de OP-889 pedia (superficie viva) continua inexistente, so passou a ser dito que nao ha. Resposta a (1): tratar como copia congelada nao impede anotar, impede **alterar**, e a norma chama isso de "fora do escopo" em vez de apontar onde o dono escreve ou abrir oportunidade. A afirmacao "nao existe superficie viva" confere onde medi: `busca-literal.js buscar --termo "Falso Zero"` (motor rg-harness, ripgrep 14.1.1) sobre `research/{linhagens,labs,migracao,evidencias}`, `artigos`, `fontes-legadas`, 2200 arquivos varridos, PDFs ilegiveis declarados, so devolve `artigos/05_riemann_geometric_constraint/pt/main.tex:77` (titulo de secao), nunca o paragrafo do objetivo; o controle positivo de `--controle` nao foi retornado como lido (`controle_positivo: null`, pois o arquivo de controle esta fora das raizes), entao e indicio, nao atestado. A entrega nao nomeia comando algum para isso (AGENTS.md 2.10). Menor conserto: na 8.8, nomear a medicao; dizer em uma linha onde um texto novo de objetivo nasce (ou registrar como oportunidade aberta); e justificar por que a nota vai no sidecar e nao em overlay.

**A3 - maior - secao 7 (`artigos/`) e ambigua sobre o que e a nota.** O item 2 diz que em `.tex` "o bloco abre e fecha com comentarios"; o item 5 manda declarar o PDF "defasado em relacao ao `.tex`". Se a nota e comentario, o PDF nao muda e o item 5 nao tem objeto; se e texto compilado, o integrador (nao o dono) escreve dentro do artigo, que sob DEC-011 pode ir a publico. "O texto que a nota anota nao e alterado" nao decide isso. Menor conserto: dizer se a nota compila; se compila, exigir texto e aprovacao do dono (o integrador so aplica); se nao, remover o item 5.

**A4 - menor - o criterio "os bytes sao a evidencia?" quase sempre da sim.** Todo bundle congela o sha256 do que inclui, entao "algum bundle depende do sha256" vale para qualquer fonte usada, e o ramo `fontes-externas/` quase nao e alcancado. Precedente sem transicao: `T-080/fontes-externas/` guarda `.pdf` verbatim ao lado de `-extrato.md`, que a norma classificaria na raiz. Menor conserto: citar T-080 como excecao historica ou restringir o criterio a "citacao por linha ou digest fora do bundle".

**A5 - menor - nivel 2 esta certo, mas por exclusao, nao por mapa.** Confirmado em codigo: `ARQUIVOS_N3` (6 arquivos) nao inclui `FONTES-E-ESCRITA.md`, nenhuma `ANCORAS[].arquivo` o cita (`ARQUIVOS_ANCORADOS` = `ARQUIVOS_N3` mais `tarefas.js`), e a catraca passa depois da alteracao. Mas `NIVEIS[2]` e generico e `DEC-010` §7 item 2 (que arquivo entra em cada nivel) segue **aberto**; a secao 9 escreve "e nivel 2 (DEC-010 e NIVEIS)" como se houvesse mapa. Efeito pratico nulo: niveis 2 e 1 exigem o mesmo quorum (3 rotulos distintos). Menor conserto: "nao e nivel 3 (`ARQUIVOS_N3`); o quorum de 2 e 1 e o mesmo".

**A6 - menor - atribuicao antecipada no historico.** `FONTES-E-ESCRITA.log.md` entrada 4 sai com papel `revisor-integrador` e data 2026-10-11, escrita pelo cientifico antes da integracao. O digest `0eaf8a4dd5a7` bate com o arquivo. E o padrao de outbox desta casa; o integrador confere data e papel ao aplicar.

Sobre (2), OP-898: a norma define quem cria (cientifico, etapa 0), quando, nome exato (regex do portao) e imutabilidade, o que responde ao limite levantado em RC-T-231; **nao define** (i) quem garante que NNN e a tarefa criadora (so rito), (ii) que o conteudo e verbatim (o portao nao distingue, ver A1), (iii) licenca/redistribuicao das copias. Isso e A1 mais OP-907.

Sobre (5): `T-176/outbox/resultado.md` fora do bundle nao afeta o merito. Li-o: nao traz mapa arquivo-nivel (busca por "nivel 2" devolve zero linhas); o nivel sai de `catraca-normativa.js` e `DEC-010`, ambos no bundle. A declaracao em resultado §0 esta correta.

## Explicação rival

A alternativa mais barata: nao criar secoes novas, so tres linhas na tabela e um paragrafo de "excecoes historicas" cobrindo `fontes-t225`, `artigos/` e o README do brain. Perderia a regra de historico e de criador, que e o ganho real. Nao a exclui de todo, mas as secoes 7 e 8 resolvem OP-891 e OP-898 e sobrevivem; o que cai e o encaixe de OP-889 (A2).

## O que não caiu

Nivel 2: certo em codigo. A catraca nao exige ancora, contagem de atores nem lista alem de tres rotulos distintos. A alteracao nao toca `validar.js`, `tarefas.js` nem `catraca-normativa.js`, e a regex citada coincide com a de `validar.js` (L514). A aplicacao reproduz os sha256 declarados e reaplicar recusa. Validacao antes e depois com delta zero em copia completa. OP-884 (so-no-git na mesma classe, fora de `propriedade.md`) e OP-891 (acrescimo datado, historico proprio, limite de rito declarado: `busca-literal` devolve zero `artigos` em `validar.js`, controle `RAIZ_FONTE_EXTERNA` reencontrado) sobrevivem. O resultado declara a lacuna do bundle; o criterio de morte da tarefa (catraca/validador recusando) foi testado e nao ocorreu.

## Oportunidades

OP-907 (guarda de codigo para criador/verbatim e licenca; `artigos/`). A entrega nao traz `propostas.md`.
