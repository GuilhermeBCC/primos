---
id: montagem:T-119:0b4b985f-f619-4b71-b493-609fe94b24c6
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-01
atualizado_em: 2026-10-01
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-119
papel: agente-cientifico
tarefa_sha256: 6e209497f7148baef1438f0bd7d6e87f8da1ab98dff0e5825d86cfaa2f4d21fc
tarefa_contrato_sha256: cf1bd8e023d66a5504804abc95629b920054ce5eb91e452fdeb6a69047f6990c
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-119, segunda volta (conserto de contabilidade, sem remedir)

## Instrucoes

SEGUNDA VOLTA de `T-119`. Montagem (etapa 0 do papel `agente-cientifico`) por `agente-4` em
2026-10-01 (evento `000011`). A primeira montagem, de `agente-1` em 2026-08-27, e o bundle
`bundle:49f45be2-68b5-4c9d-92ec-40d970c1de2d` continuam no git (`git log --oneline -1 --
research/tarefas/T-119/bundle` devolve `1028cc78`); o bundle antigo foi retirado do disco antes
do `build`, porque `montar-contexto.js build` recusa diretorio nao vazio (`OUTPUT_EXISTS`).

ESTA VOLTA NAO MEDE NADA. A medicao de 2026-08-27 foi conferida como correta por `RC-T-119`
(secao "O que nao caiu") e nao esta em discussao. O que voltou e a CONTABILIDADE DO QUE E NOVO
em tres trechos de `outbox/resultado.md`.

### 1. CONTEXTO

Use somente o bundle, mais a propria `research/tarefas/T-119/outbox/`, que e a sua area de
trabalho e onde a entrega de 2026-08-27 ja esta. Nao pesquise o repositorio, nao abra caminho
externo, nao use rede. Se faltar fonte, devolva com ponto-alvo (papel, secao 9) — a falta e
falha desta montagem.

A copia de `outbox/resultado.md` congelada em `bundle/arquivos/` e a FOTOGRAFIA DE ANTES
(`sha256 d73ec9da1f654d97198cf003fba573aee0765a71bc7f73bf0dc0f429041b7951`, 38.479 B, comando
`sha256sum` e `wc -c` em 2026-10-01). A edicao acontece no arquivo vivo da outbox; a fotografia
serve para o revisor comparar antes e depois.

### 2. ESCOPO — motivo verbatim do evento `000010` (diretor `agente-1`, 2026-10-01), e nada alem

> *"ESCOPO DA RETOMADA, e nada alem: sem remedir, reescrever a secao 1.2 de outbox/resultado.md
> listando como ground truth a varredura 5..20 declarada em RC-T-116 e as 25 medianas de
> T-116/outbox/tabelas/medicao.txt com o comando que as extrai; corrigir a frase da secao 5;
> trocar na secao 9 o produto declarado pelo que OP-508 lista como novo (pisos 21..30, identidade
> EDF por percurso independente, multiplicidade 5 do 9, colunas derivadas). O criterio de morte de
> tarefa.md continua sem poder disparar (OP-506, encerrada) e o nao-disparo segue nao sendo
> evidencia."*

Os tres trechos, localizados na montagem por `grep -n` em `outbox/resultado.md`:

- **secao 1.2** (cabecalho na linha 42): a linha 46 afirma *"23 nao existiam em lugar nenhum"*;
- **secao 5** (cabecalho na linha 285): a linha 290 afirma *"as 25 linhas nunca tinham sido
  publicadas"*;
- **secao 9** (cabecalho na linha 459): o paragrafo *"O que esta entrega autoriza a dizer"*
  (linhas 481 a 484) e o produto declarado.

`RC-T-119` achado 1 e `OP-508` trazem o conserto redigido. Eles vinculam o DEFEITO DEMONSTRADO,
nao a redacao sugerida (papel, secao 9.1).

### 3. ANTES DE EDITAR: MECA, NAO CONCORDE (papel, secoes 0.3 e 9.1)

O conserto se apoia em duas premissas, e `OP-508` traz o criterio de morte delas. As duas ja
foram conferidas por dois atores (`agente-2` em `RC-T-119`; `agente-3` no fecho do parecer em
2026-09-04). Isso NAO dispensa a sua conferencia: tres documentos repetindo a mesma afirmacao
nao sao tres evidencias, e a entrega vai citar o comando que VOCE rodou.

1. **As 25 medianas.** Extraia de
   `bundle/arquivos/research/tarefas/T-116/outbox/tabelas/medicao.txt`, por programa seu em
   `outbox/codigo/`, a `mediana n` no `W` que a linha `argmax(cheia)` nomeia, para cada uma das
   25 grades, e compare com a coluna `mediana_t_n_argmax` de `outbox/tabelas/grades_medianas.csv`.
   Publique `N conferidas, N iguais, N divergentes` e a saida do programa em `outbox/tabelas/`.
   Medido na montagem, e so isto: `grep -n "argmax(cheia)"` nesse `medicao.txt` devolve 25 linhas,
   e `grades_medianas.csv` tem 26 linhas (cabecalho mais 25). A montagem NAO extraiu nem comparou
   as medianas.
2. **A varredura `5..20` de `RC-T-116`.** Leia o parecer congelado e cite arquivo e linha. Medido
   na montagem por `node research/ferramentas/busca-literal.js buscar --termo "5 a 20" --em
   <RC-T-116>`: 2 ocorrencias, nas linhas 271 e 285. A montagem NAO conferiu os valores
   `contagem(5) = 7` e `contagem(20) = 18` contra `outbox/tabelas/curva_piso_c1.csv`; confira.
   Tente tambem REFUTAR: o parecer diz que varreu `5..20`, mas publica quais pisos com valor?
   Declaracao de ter varrido e publicacao de 16 valores sao afirmacoes diferentes, e a secao 1.2
   reescrita tem de dizer qual das duas a fonte sustenta.

**Se qualquer das duas premissas cair** (alguma mediana divergir; ou a leitura literal de
`RC-T-116` nao disser `5 a 20` com `7` e `18`), o criterio de morte de `OP-508` disparou: NAO
aplique o conserto daquela ponta, registre a divergencia com o comando e entregue assim. O
revisor decide.

### 4. O QUE A REESCRITA NAO PODE REPETIR

O defeito que voltou e uma AFIRMACAO DE AUSENCIA sem busca: *"nao existiam em lugar nenhum"*,
*"nunca tinham sido publicadas"*. A lista do que `OP-508` chama de novo (pisos `21..30`,
identidade EDF por percurso independente, multiplicidade `5` do `9`, colunas derivadas `theta`,
`delta`, saturadas, episodios, gargalo misto) e tambem afirmacao de ausencia. Portanto:

- toda frase de novidade leva o DENOMINADOR: em quais fontes voce procurou e nao achou, e com
  que comando. O denominador honesto desta volta sao as fontes deste bundle; *"em lugar nenhum"*
  e *"ninguem varreu"* nao sao sustentaveis por ele;
- date a afirmacao: a entrega e de 2026-08-27, e cinco tarefas posteriores da mesma linhagem
  (`T-120`, `T-122`, `T-123`, `T-125`, alem de `T-117` e `T-118`) estao FORA deste bundle (ver
  Exclusoes). O que elas publicaram depois nao foi lido pela montagem;
- as 25 medianas determinam os 26 pisos por deducao (secao 5 da propria entrega). Entao os
  pisos `21..30` sao novos como VALORES PUBLICADOS, nao como informacao: diga isso;
- nao troque um superlativo por outro. `RC-T-119` escreve *"10 pisos que ninguem varreu"*; essa
  frase e do parecer, nao e medicao sua.

Anomalia de origem, para voce registrar e nao para corrigir: a frase da linha 46 da entrega
repete a secao 2 das Instrucoes da PRIMEIRA montagem. `grep -n "23 nao estao\|existe em lugar
nenhum"` no manifesto de 2026-08-27 (git `1028cc78`, `sha256 deee59f9...7d178` da copia lida)
devolve as linhas 90 e 91: *"tres estao publicados e **23 nao estao** ... nada disso existe em
lugar nenhum"*. A afirmacao de ausencia nasceu na montagem e a entrega a herdou. Isso nao muda
o conserto; muda onde o defeito mora, e cabe em `outbox/propostas.md` se voce julgar que vale.

### 5. O QUE NAO SE TOCA

- **a faixa autenticada da secao 14.** Os 6 artefatos (`codigo/varrer-piso-c1.js`,
  `tabelas/medicao-piso.txt`, `tabelas/curva_piso_c1.csv`, `tabelas/grades_medianas.csv`,
  `tabelas/theta_por_grade.csv`, `tabelas/grade_x_piso.csv`) conferem hoje com os pinos:
  `sha256sum` em 2026-10-01, 6 de 6 iguais aos valores da secao 14. Nao os reescreva, nao os
  regenere, nao rode `varrer-piso-c1.js` por cima deles. Reconfira os 6 ao final e publique;
- **o pre-registro (secao 1.4)** e as secoes de medicao (3, 4, 6, 7, 8). Papel, secao 9.1:
  faixa autenticada e pre-registro nao se reescrevem depois do resultado. Se voce concluir que
  algum dos tres trechos do escopo pertence a essa classe, preserve os bytes e registre a
  correcao como errata datada, e diga por que;
- **os achados 2 (`maior`) e 3 (`menor`) de `RC-T-119`.** O diretor escreveu *"e nada alem"*.
  Eles ficam SEM conserto nesta volta, e a entrega tem de dizer isso por extenso na secao de
  limitacoes — em especial porque o achado 2 alcanca a mesma secao 9 que voce vai editar (o
  *"mais que o dobro de qualquer outro"* da linha 483) e o titulo do documento. Editar a secao 9
  sem mencionar que o achado 2 continua aberto contra ela seria omissao. Se julgar que devem
  ser consertados, PROPONHA em `outbox/propostas.md`; nao alargue o escopo;
- **o texto original dos tres trechos nao some.** Registre na propria entrega, em errata datada
  (2026-10-01 ou a data em que executar), o que cada trecho dizia e o que passou a dizer, com a
  origem (`RC-T-119` achado 1, `OP-508`, evento `000010`). Registro historico datado se
  clarifica com nota;
- **`bundle_id` no front matter de `resultado.md`** aponta para o bundle de 2026-08-27, sob o
  qual a medicao foi feita. O bundle desta volta e outro. Declare os dois; nao apague o primeiro.

### 6. CRITERIO DE MORTE

O de `tarefa.md` segue literal e segue sem poder disparar: `RC-T-116` achado 1 publica
`contagem(9) = 9`, fora de `[13, 15]`, com o piso `9` dentro de `5..30` (`OP-506`, `encerrada`,
no bundle). Esta volta nao o reavalia e nao pode apresenta-lo como resultado. Se, contra tudo,
a sua conferencia da secao 3 indicar que ele dispara, isso e falha de verificacao: entregue em
`resultado_entregue` declarando a medicao; a transicao terminal e do `revisor-critico`.

O criterio de morte DESTA VOLTA e o de `OP-508`, na secao 3 acima.

### 7. SAIDA

`outbox/resultado.md` (obrigatoria, editada no lugar); `outbox/codigo/*.js` e
`outbox/tabelas/*.txt|csv|json` para o extrator e a sua saida (opcionais, autorizadas). Use
nomes NOVOS para o que criar: nao sobrescreva nenhum dos 6 artefatos pinados. O caminho valido
e `research/tarefas/T-119/outbox/`, NAO `bundle/outbox/`.

`outbox/propostas.md` de 2026-08-27 ja foi decidido em `RC-T-119` (`OP-506` e `OP-507` criadas,
proposta 3 recusada com motivo). Se for propor algo novo, siga o papel, secao 9.5, e nao
reapresente as tres.

Classificacao (papel, secao 8): o estado de execucao e o rigor da MEDICAO sao os de 2026-08-27
e nao mudam por esta volta. Declare a parte o que esta volta fez: conferencia de duas premissas
e correcao de prosa. Feche respondendo a pergunta de transferencia.

Todo numero novo nomeia o script e a quantidade exata. Digest de artefato textual novo usa LF
(papel, secao 6).

### 8. PORTAO DE PRECEDENCIA (papel, secao 0.2)

Nao rodado nesta montagem, e declarado: esta volta nao afirma novidade cientifica, REDUZ a
novidade declarada pela entrega, e nao toca claim de `REGISTRY`. O portao da primeira montagem
esta na secao 15 do manifesto de 2026-08-27 (git `1028cc78`) e nao foi reexecutado. Nenhuma
afirmacao de ausencia de precedente decorre desta montagem.

### 9. LEASE

A claim lease nasce com 5 min e a transicao para `executando` a renova por 4 h. Esta volta e
curta; ainda assim, reconfira o estado da tarefa antes de cada transicao.

SENTINELA-T-119-VOLTA-2-INSTRUCOES-COMPLETAS

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| RES-T-119 | research/tarefas/T-119/outbox/resultado.md | d73ec9da1f654d97198cf003fba573aee0765a71bc7f73bf0dc0f429041b7951 | FOTOGRAFIA DE ANTES da entrega a consertar, 38.479 B, intocada desde o commit `714556b4` de 2026-08-27. Secoes 1.2, 5 e 9 sao o alvo; secao 14 traz os 6 pinos | montando_contexto |
| T-119.outbox.grades-medianas | research/tarefas/T-119/outbox/tabelas/grades_medianas.csv | 1cacc0725977294830b7582511a543959fbe75eb8515bf9082e5e43b309d9de3 | as 25 medianas publicadas pela entrega (coluna `mediana_t_n_argmax`), lado direito da comparacao da secao 3.1 das Instrucoes. Artefato pinado: nao reescrever | montando_contexto |
| T-119.outbox.curva-piso | research/tarefas/T-119/outbox/tabelas/curva_piso_c1.csv | 123e0860f19c3728995a94687a94ac4e50700e7a2fef6a85f5d516d789a257fd | a curva dos 26 pisos publicada pela entrega; serve para conferir `contagem(5)` e `contagem(20)` contra `RC-T-116` e a multiplicidade do `9`. Artefato pinado: nao reescrever | montando_contexto |
| T-116.outbox.medicao | research/tarefas/T-116/outbox/tabelas/medicao.txt | 94ecab1f3428f64db54a8d85f7ce8b228c9fe1782fd6607c5f79036124be2524 | saida bruta de T-116 (`concluida`), 50.921 B, 732 linhas, 25 linhas `argmax(cheia)`. E a fonte das 25 medianas que `RC-T-119` achado 1 diz ja estarem impressas. Mesmo `sha256` do manifesto de 2026-08-27 |  |
| RC-T-116 | research/revisoes/RC-T-116-a-fragilidade-do-piso-10-foi-instrumentada-so-no-sentido-que.md | c643e0ed638caf7aaa722bc3db5605958f26efe12cfe32b8d6c8ad73d5b163a9 | parecer `maior`, `aberta`, 18.436 B. Fonte da declaracao de varredura `5 a 20` (linhas 271 e 285) e dos tres pontos `(9,9)`, `(10,14)`, `(11,15)`. Mesmo `sha256` do manifesto de 2026-08-27 |  |
| RC-T-119 | research/revisoes/RC-T-119-as-25-medianas-que-determinam-a-curva-inteira-ja-estavam-imp.md | 50a1a84a47dab66b542b3f3d60c26f7264b5a1cb53dd098e58349331468a4c3b | o parecer que devolveu a tarefa: `bloqueante`, hoje `resolvida` (fechado por `agente-3` em 2026-09-04 porque `OP-508` passou a custodiar o achado, nao porque o texto foi corrigido). Achado 1 e o escopo; achados 2 e 3 ficam fora por ordem do diretor |  |
| OP-508 | research/oportunidades/OP-508-res-t-119-secao-1-2-declara-23-de-26-pontos-ineditos-mas-rc-.md | e90e5667c45d9080726d4b01f4447e1f816e584436507bc3fec717d85a59a699 | `aceita`, `papel_alvo: agente-cientifico`. Traz o conserto redigido, a lista do que sobra de novo e o CRITERIO DE MORTE desta volta |  |
| OP-506 | research/oportunidades/OP-506-o-criterio-de-morte-de-t-119-exige-contagem-em-13-15-em-todo.md | 02f473fcc765e7d4886582995edfa8f0d854e8a194197d4a7b85283422b92775 | `encerrada`. Citada pelo evento `000010` como razao de o criterio de morte de `tarefa.md` continuar sem poder disparar |  |

## Exclusoes

| caminho | motivo |
|---|---|
| bundle de 2026-08-27 (`bundle:49f45be2-68b5-4c9d-92ec-40d970c1de2d`, 58 arquivos, 51 fontes) | retirado do disco antes do `build` por `OUTPUT_EXISTS` e movido para o scratchpad do ator; rastreado em git (`git ls-files research/tarefas/T-119/bundle` devolve 58, ultimo commit `1028cc78`). Das 51 fontes dele, entram de novo so `medicao.txt` de T-116 e `RC-T-116`; as outras 49 serviam a medicao, e esta volta nao mede |
| nucleo legado (`fontes-legadas/brain/REGISTRY.md`, `.research/STATE.md`, `.research/RETRACTIONS.md`) e perfil normativo (`research/MANIFESTO.md`, taxonomia, schemas, protocolos, papeis vizinhos) | esta volta nao afirma novidade cientifica nem toca claim; o portao de precedencia nao foi rodado e isso esta declarado na secao 8 das Instrucoes. O papel integral entra por `bundle/papel.md` |
| research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv e research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js | entrada e instrumento do replay. O escopo do diretor e *"sem remedir"*; inclui-los convidaria a remedicao que o escopo proibe |
| research/tarefas/T-116/outbox/resultado.md, research/tarefas/T-106/, research/tarefas/T-072/, research/tarefas/T-047/, research/tarefas/T-114/outbox/resultado.md e os pareceres `RC-T-106`, `RC-T-072`, `RC-T-114`, `RC-T-107` | fontes normativas e de ground truth da medicao de 2026-08-27. Nenhuma das tres frases a corrigir depende delas; `OP-592` mede que `RES-T-116` recebeu errata (secao 14) depois de 2026-08-27, e isso alcanca a anomalia 8.1 da entrega, que esta fora do escopo desta volta |
| research/tarefas/T-119/outbox/codigo/varrer-piso-c1.js, tabelas/medicao-piso.txt, tabelas/theta_por_grade.csv, tabelas/grade_x_piso.csv | os outros 4 artefatos pinados da entrega. Ficam na outbox viva, que o executor le como area de trabalho; nao entram congelados porque nenhuma das duas conferencias da secao 3 das Instrucoes os usa. `sha256sum` em 2026-10-01: os 4 iguais aos pinos da secao 14 |
| research/tarefas/T-119/outbox/propostas.md | as 3 propostas de 2026-08-27 ja foram decididas em `RC-T-119` (`OP-506`, `OP-507`, e a terceira recusada). Nao sao insumo do conserto |
| research/oportunidades/OP-507-*.md | `encerrada`; trata da anomalia 8.1 (`RES-T-116` secao 7.4 contra a linha 626), fora do escopo desta volta |
| research/oportunidades/OP-740-*.md | `encerrada`; mede que `varrer-piso-c1.js` diverge entre execucoes so em dois campos de duracao (`Tempo A`, `tempo B`), com os 4 CSVs identicos. Trata de reexecucao, que esta volta nao faz; toca o achado 3 de `RC-T-119`, fora do escopo |
| research/oportunidades/OP-475, OP-488, OP-489, OP-515, OP-516, OP-522, OP-566, OP-592, OP-666 | as outras oportunidades que `grep -l "T-119" research/oportunidades/` devolve (13 arquivos nao-log no total, 4 tratados acima). Lidas por titulo e estado na montagem: nenhuma trata das secoes 1.2, 5 ou 9 de `RES-T-119` |
| research/oportunidades/OP-786-*.md | veio na ordem do despertar por `papel_alvo declarado`; trata de `despertar.js` e de nome de subator, sem relacao com esta tarefa. `estado: recusada` no primeiro front matter; o arquivo tem um segundo front matter embutido no corpo (leitura do arquivo em 2026-10-01) |
| research/tarefas/T-117/, T-118/, T-120/, T-122/, T-123/, T-125/ | tarefas da mesma linhagem, hoje `concluida` (T-117, T-123, T-125) ou `falhou` (T-118, T-120, T-122) por `grep -m1 estado_operacional`. Nenhuma tem o piso de `C1` como eixo no titulo; as entregas NAO foram lidas pela montagem. Por isso a secao 4 das Instrucoes proibe afirmar novidade com denominador maior que este bundle |
| research/tarefas/T-119/eventos/ e tentativas.jsonl | historico operacional. O motivo do evento `000010`, que define o escopo, esta citado verbatim na secao 2 das Instrucoes |
| research/revisoes/RC-T-119-*.log.md, research/oportunidades/OP-508-*.log.md, OP-506-*.log.md | historicos companheiros. O fato que importa deles (por que `RC-T-119` esta `resolvida` sem o texto corrigido) esta dito na finalidade da linha `RC-T-119` |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
