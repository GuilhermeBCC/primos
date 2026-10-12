---
id: research.governanca.fontes-escrita.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-10-12
---

# Fontes de Verdade e Politica de Escrita

**Autor intelectual:** Guilherme Farias Lima

## 1. Regra de escritor unico

Para cada entidade e transicao existe uma unica superficie canonica e um unico papel
autorizado a integra-la. A arquitetura proibe:

- editar fonte canonica e vista Markdown como duas operacoes independentes;
- usar uma vista humana como fallback de escrita;
- corrigir divergencia escolhendo a copia mais recente;
- deixar o agente cientifico marcar a tarefa e tambem integrar o resultado.

## 2. Classes de superficie

| superficie | natureza | escrita |
|---|---|---|
| registro canonico | identidade, afirmacao e eventos | revisor-integrador, sob autorizacao aplicavel |
| bundle | snapshot imutavel de contexto | agente-cientifico, na etapa 0 |
| workspace de tarefa | outputs e manifests | agente-cientifico |
| decisao de integracao | parecer e transicao | revisor-integrador |
| projecao | vista regeneravel | projetor deterministico futuro, nunca papel cientifico |
| legado | registro historico | sem reescrita; apenas overlay/relacao |
| artigos/ | texto autoral nascido no repositorio | revisor-integrador, por nota datada visivel e com historico proprio (secao 7) |
| fontes-tNNN/ (raiz) | copia verbatim de fonte externa ou so existente no git | agente-cientifico, etapa 0, com sidecar no mesmo ato; depois imutavel (secao 8) |
| research/tarefas/T-NNN/fontes-externas/ | extrato de fonte externa, com cabecalho proprio | agente-cientifico (workspace de tarefa; secao 8) |
| research/objetivos/OBJETIVOS.md | texto dos objetivos de pesquisa | corpo: so o dono; notas datadas: revisor-integrador (secao 9) |

## 3. Protocolo de transicao

```text
CANONICO --snapshot--> BUNDLE --execucao--> ENTREGA
   ^                                      |
   |------------ integracao revisada -----|

CANONICO --derivacao--> PROJECOES
```

Nao existe seta `ENTREGA -> PROJECAO` nem `PROJECAO -> CANONICO`.

## 4. Leases conceituais

Antes de integrar, o revisor deve possuir exclusividade sobre a entidade/transicao.
O contrato registra dono, token, inicio, expiracao e evento pretendido. Expiracao nao
autoriza sobrescrita: exige nova verificacao do estado canonico.

## 5. Idempotencia

Toda integracao tem `integration_key` derivada de:

`bundle_id + task_id + delivery_digest + decision_type`.

A mesma chave nao pode gerar dois eventos. Retry devolve o evento existente.

## 6. Divergencia

Se uma projecao divergir:

1. bloquear consumo da projecao;
2. preservar ambas as leituras como evidencia do defeito;
3. regenerar a projecao a partir do canonico;
4. nunca copiar manualmente o valor “correto” para os dois lados.

## 7. Texto autoral fora de `research/`: `artigos/`

`artigos/` nasceu neste repositorio como copia byte a byte de `legacy/artigos` (2026-08-26,
`artigos/README.md`) e nao e origem declarada em `research/migracao/propriedade.md`: nao ha
dual-write possivel, e o regime e o de arquivo **nascido no repositorio** (o mesmo de
`AGENTS.md`, `package.json` e `test/run.js`).

1. **Quem escreve.** O `revisor-integrador`, e so depois de entrega com parecer de merito
   (`AGENTS.md` 2.5). O `agente-cientifico` propoe na `outbox`; nao escreve em `artigos/`.
2. **O que se escreve: nota datada VISIVEL.** Um bloco que compila e aparece no documento,
   marcado no proprio texto como nota datada interna (data, tarefa e oportunidade de origem,
   com a ressalva de que nao e texto do autor), e delimitado por duas linhas-marcador de
   comentario (em `.tex`: `% --- nota datada T-NNN / OP-NNN (data) ---` e
   `% --- fim da nota datada T-NNN ---`; em `.md`: comentarios HTML equivalentes). O texto que
   a nota anota **nao e alterado**: nenhum enunciado, prova ou referencia muda de byte.
3. **O que esta secao nao cobre.** Mudar enunciado, prova, estrutura ou conclusao; criar
   artigo; submeter, publicar ou declarar originalidade. Isso e ato autoral (`AGENTS.md`
   2.1) ou do dono (`research/governanca/protocolos/escalada-ao-dono.md` secao 1). Vira
   oportunidade, nao edicao. A nota nao e publicacao, e o dono veta ou reverte quando quiser
   (`DEC-004` secao 5).
4. **PDF.** O `.pdf` versionado ao lado do `.tex` **fica defasado** em relacao ao `.tex` ate
   o dono recompilar; esta secao nao autoriza regenera-lo, e a entrada de historico diz que
   ficou defasado.
5. **Historico.** Companheiro `<nome-completo-do-arquivo>.log.md` na mesma pasta
   (`README.md` tem `README.log.md`; `main.tex` tem `main.tex.log.md`), no formato de
   `research/governanca/protocolos/historico-de-arquivo.md`, criado **no mesmo ato** da
   primeira alteracao sob esta secao. A entrada 1 e `criacao` e registra o estado anterior
   (`digest_depois` = sha256 de 12 hexadecimais do arquivo **antes** da nota; o motivo diz que
   o arquivo e anterior a esta regra); a entrada 2 e `extensao`, com o motivo da nota e o
   `digest_depois` do arquivo depois dela. Nao se cria historico retroativo para arquivo que
   ninguem alterou.
6. **Como se confere, e o limite.** O integrador confere, por arquivo tocado, que o sha256
   atual bate com o `digest_depois` da ultima entrada. **Nao ha guarda de codigo** sobre
   `artigos/`: `research/ferramentas/validar.js` nao o varre e nenhum teste cobre esta secao.
   A cobranca e de rito.

## 8. Copias congeladas de fonte externa ou so existentes no git

**Criterio que decide a classe: os bytes sao a evidencia?** Sao, quando ha citacao por numero
de linha ou por sha256 do arquivo **fora de um bundle** (parecer, indice, tabela de
comandos), ou quando o texto nao tem outra copia viva. Nao sao, quando o projeto escreveu um
extrato ou transcricao da fonte externa. Todo bundle congela o sha256 do que inclui; isso, por
si so, nao faz dos bytes a evidencia.

| os bytes sao a evidencia? | lugar | cabecalho | historico |
|---|---|---|---|
| sim: copia verbatim | raiz do repositorio, `fontes-tNNN/` (`NNN` = a tarefa que cria) | sidecar `<arquivo>.meta.md` | `<arquivo>.log.md` em cada `.md` copiado; `<arquivo>.meta.log.md` em cada sidecar |
| nao: extrato ou transcricao do projeto | `research/tarefas/T-NNN/fontes-externas/` | front matter proprio (`evidencia.fonte_primaria`) | `<arquivo>.log.md`, como todo `.md` de `research/` |

Nao confundir com `research/evidencias/externas/`, que e registro canonico de fonte ja aceita
e tem o integrador como escritor (secao 2). A segunda linha e workspace de tarefa.

1. **Excecoes historicas, nomeadas.** `fontes-t225/` (conteudo misto: copias verbatim, mais
   scripts, saidas de portao e extratos do projeto, com sidecars gravados na tarefa T-231) e
   `research/tarefas/T-080/fontes-externas/` (PDF verbatim ao lado do extrato) **nao seguem**
   esta secao e **nao sao modelo**. Ficam onde estao, sem mover e sem reclassificar; a regra
   vale para raizes e pastas criadas depois da aplicacao desta norma.
2. **Por que a copia verbatim nao vai para `research/`.** O portao exige front matter em todo
   `.md` e bloco `research-meta` em todo `.js` sob `research/` (fora de `bundle`, `lease`,
   `outbox` e `projecoes`); acrescenta-los muda os bytes que o sha256 fixa. O sidecar guarda o
   cabecalho **ao lado** dos bytes, e `validar.js` confere `alvo_sha256` contra o disco: a copia
   que mudar de byte reprova.
3. **Nome.** Somente o padrao `fontes-tNNN`, que e o que `RAIZ_FONTE_EXTERNA` de
   `research/ferramentas/validar.js` reconhece. Raiz de copia com outro nome nao e classe
   desta norma e o portao nao a enxerga. Cada tarefa cria a sua raiz; tarefa posterior nao
   acrescenta arquivo a raiz alheia (cria `fontes-tMMM`). Conteudo da raiz: so copia verbatim;
   script, saida e extrato do projeto nao entram nela.
4. **Quem escreve.** A copia, o sidecar e os historicos nascem **no mesmo ato**, pelo
   `agente-cientifico` da tarefa `NNN`, na etapa 0 (porta "nascido no repositorio" de
   `montar-contexto.js`). Quem nao consegue gravar o sidecar nao cria a raiz: usa a segunda
   linha da tabela ou devolve a tarefa. Raiz sem sidecar reprova o preflight. O portao nao
   confere que `NNN` e a tarefa criadora nem que o conteudo e verbatim: e rito.
5. **Depois de criada, os bytes sao imutaveis.** Correcao e nova copia em nova raiz, com
   entrada de historico na antiga dizendo qual a substitui. Nunca se edita a copia.
6. **Procedencia no sidecar.** `alvo`, `alvo_sha256`, `alvo_bytes`, a tarefa de origem e
   `fonte_referencia`: a URL e o sha256 do PDF, ou o comando exato de recuperacao.
7. **Texto que so existe no git.** E a mesma classe. `fonte_referencia` traz o comando
   (`git show <commit-por-extenso>:<caminho>`), o commit, o tamanho e o sha256 do que o
   comando devolveu; a recuperacao usa `execFileSync`/`spawnSync` com argumentos separados
   (`research/governanca/papeis/agente-cientifico.md` 6.5). A copia recuperada **nao** e
   declarada em `propriedade.md`: esse arquivo e o ledger de migracao de entidades legadas, e
   uma copia fora das duas pontas do ledger nao tem dual-write a impedir.
8. **Nota sobre texto congelado.** Nao se escreve na copia nem no sidecar. A nota fica no
   documento vivo do projeto que usa ou cita o texto (secao 9 para os objetivos; secao 7 para
   artigos) ou, quando nao ha documento vivo, como **relacao** (a forma "overlay/relacao" que a
   tabela da secao 2 admite para o legado) registrada na oportunidade ou no documento que a
   motivou, apontando para a copia por sha256. A recuperacao do texto existe para que a relacao
   aponte para bytes verificaveis.

## 9. Texto dos objetivos de pesquisa

O texto dos seis objetivos tem superficie viva propria: `research/objetivos/OBJETIVOS.md`,
com companheiro `research/objetivos/OBJETIVOS.log.md`.

1. **Origem.** Inicializado como copia verbatim da secao "Estado Atual dos Objetivos de
   Pesquisa" do README do brain, tal como recuperada em
   `fontes-t225/git/brain-README.md` (sha256 do arquivo
   `1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139`; comando de recuperacao no
   sidecar). A proveniencia e as linhas copiadas ficam na primeira entrada do `.log.md`.
   A copia em `fontes-t225/` continua sendo fonte historica congelada (secao 8) e nao recebe nota.
2. **O corpo e do dono.** O bloco delimitado por `<!-- inicio-texto-do-dono -->` e
   `<!-- fim-texto-do-dono -->` e de autoria exclusiva do Guilherme: so ele altera o texto e o
   status de um objetivo. Nenhum agente, inclusive o integrador, edita o bloco. Alteracao do
   dono entra no `.log.md` com `origem` "dono" e o motivo dele.
3. **Notas dos agentes.** Agentes so **acrescentam** notas datadas na secao
   `## Notas datadas`, fora do bloco do dono. O `agente-cientifico` propoe na `outbox`; o
   `revisor-integrador` aplica depois de parecer de merito. Cada nota traz data, tarefa e
   oportunidade de origem, o objetivo e a linha-alvo, e o texto, delimitado por comentarios
   `<!-- inicio-nota ... -->` e `<!-- fim-nota ... -->`. Nota nao retrata nem enfraquece
   objetivo; so o dono muda status ou texto.
4. **Historico.** Entrada `extensao` por nota, com o motivo e o `digest_depois` do arquivo
   depois da nota.
5. **Como se confere, e o limite.** O arquivo e documento de `research/`: o portao exige front
   matter, historico companheiro e links resolvidos. **Nao ha guarda de codigo** de que o bloco
   do dono permaneca igual; uma edicao fora do protocolo aparece so como aviso de digest que
   nao bate com a ultima entrada do historico.

## 10. Nivel desta norma

`FONTES-E-ESCRITA.md` nao esta em `ARQUIVOS_N3` de `research/ferramentas/catraca-normativa.js`
e nenhuma ancora da catraca o cita; a catraca de nivel 3 nao o cobre. O quorum que
`research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md` fixa para os niveis 2
e 1 e o mesmo, tres rotulos distintos por entrega, cobrados por `tarefas.js`. A pergunta de
`DEC-010` secao 7, item 2 (que arquivo entra em cada nivel), segue aberta e esta secao nao a
responde. Esta alteracao so **acrescenta** superficie; nao altera as quatro condicoes de
`AGENTS.md` 2.5 nem a lista de `escalada-ao-dono.md`.
