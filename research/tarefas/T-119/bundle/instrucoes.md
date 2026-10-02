---
id: bundle:20351c51-8f8b-4a57-8b12-c10518f9e1fb:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:20351c51-8f8b-4a57-8b12-c10518f9e1fb
---

# Instrucoes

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



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
