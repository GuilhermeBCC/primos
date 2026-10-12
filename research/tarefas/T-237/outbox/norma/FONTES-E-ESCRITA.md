---
id: research.governanca.fontes-escrita.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-10-11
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
| artigos/ | texto autoral nascido no repositorio | revisor-integrador, por acrescimo datado e com historico proprio (secao 7) |
| fontes-tNNN/ (raiz) | copia verbatim de fonte externa ou so existente no git | criacao: agente-cientifico, etapa 0, com sidecar no mesmo ato; depois imutavel; nota datada: revisor-integrador, no sidecar (secao 8) |
| research/tarefas/T-NNN/fontes-externas/ | extrato de fonte externa, com cabecalho proprio | agente-cientifico (workspace de tarefa; secao 8) |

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
`AGENTS.md`, `package.json` e `test/run.js`). Antes desta secao nenhuma linha da tabela da
secao 2 o cobria.

1. **Quem escreve.** O `revisor-integrador`, e so depois de entrega com parecer de merito
   (`AGENTS.md` 2.5). O `agente-cientifico` propoe na `outbox`; nao escreve em `artigos/`.
2. **O que se pode escrever.** Acrescimo datado e delimitado: nota, errata ou remissao, com
   data, tarefa e oportunidade de origem, e o trecho-alvo por arquivo e linha. Em `.tex`, o
   bloco abre e fecha com comentarios (`% --- nota datada T-NNN / OP-NNN (data) ...` e
   `% --- fim da nota datada T-NNN ---`). O texto que a nota anota **nao e alterado**.
3. **O que esta secao nao cobre.** Mudar enunciado, prova, estrutura ou conclusao; criar
   artigo; submeter, publicar ou declarar originalidade. Isso e ato autoral (`AGENTS.md`
   2.1) ou do dono (`research/governanca/protocolos/escalada-ao-dono.md` secao 1). Vira
   oportunidade, nao edicao.
4. **Historico.** Companheiro `<nome-completo-do-arquivo>.log.md` na mesma pasta
   (`README.md` tem `README.log.md`; `main.tex` tem `main.tex.log.md`), no formato de
   `research/governanca/protocolos/historico-de-arquivo.md`, criado **no mesmo ato** da
   primeira alteracao sob esta secao. A entrada 1 e `criacao` e registra o estado anterior
   (`digest_depois` = sha256 de 12 hexadecimais do arquivo **antes** da nota, e o motivo diz
   que o arquivo e anterior a esta regra); a entrada 2 e `extensao`, com o motivo da nota e o
   `digest_depois` do arquivo depois dela. Nao se cria historico retroativo para arquivo que
   ninguem alterou.
5. **Derivado.** Se a nota entra em `.tex` e existe `.pdf` ao lado, o PDF nao e regenerado por
   esta secao; a entrada de historico diz que ele ficou defasado em relacao ao `.tex`.
6. **Como se confere, e o limite.** O integrador confere, por arquivo tocado, que o sha256
   atual bate com o `digest_depois` da ultima entrada. **Nao ha guarda de codigo:**
   `research/ferramentas/validar.js` nao varre `artigos/` (medido em T-237: nenhuma ocorrencia
   da palavra no arquivo), e nenhum teste cobre esta secao. A cobranca e de rito, e uma
   alteracao sem historico so e visivel a quem a procura.

## 8. Copias congeladas de fonte externa ou so existentes no git

**Criterio que decide a classe: os bytes sao a evidencia?** Sao, quando algum bundle, indice
ou citacao por numero de linha depende do sha256 ou do conteudo exato do arquivo, ou quando o
texto nao tem outra copia viva. Nao sao, quando o projeto escreveu um extrato proprio de uma
fonte externa.

| os bytes sao a evidencia? | lugar | cabecalho | historico |
|---|---|---|---|
| sim: copia verbatim | raiz do repositorio, `fontes-tNNN/` (`NNN` = a tarefa que cria; ver 8.1) | sidecar `<arquivo>.meta.md` | `<arquivo>.log.md` em cada `.md` copiado; `<arquivo>.meta.log.md` em cada sidecar |
| nao: extrato ou transcricao do projeto | `research/tarefas/T-NNN/fontes-externas/` | front matter proprio (`evidencia.fonte_primaria`) | `<arquivo>.log.md`, como todo `.md` de `research/` |

Nao confundir com `research/evidencias/externas/`, que e registro canonico de fonte ja aceita e
tem o integrador como escritor (secao 2). A linha de baixo da tabela acima e workspace de
tarefa.

1. **Por que a copia verbatim nao vai para `research/`.** O portao exige front matter em todo
   `.md` e bloco `research-meta` em todo `.js` sob `research/` (fora de `bundle`, `lease`,
   `outbox` e `projecoes`); acrescenta-los muda os bytes que o sha256 fixa. O
   sidecar guarda o cabecalho **ao lado** dos bytes, e `validar.js` confere `alvo_sha256`
   contra o disco: a copia que mudar de byte reprova.
2. **Nome.** Somente o padrao `fontes-tNNN`, que e o que `RAIZ_FONTE_EXTERNA` de
   `research/ferramentas/validar.js` reconhece. Raiz de copia com outro nome nao e classe
   desta norma e o portao nao a enxerga. Cada tarefa cria a sua raiz; tarefa posterior nao
   acrescenta arquivo a raiz alheia (cria `fontes-tMMM`). `fontes-t225` e a primeira.
3. **Quem escreve.** A copia, o sidecar e os historicos nascem **no mesmo ato**, pelo
   `agente-cientifico` da tarefa `NNN`, na etapa 0 (porta "nascido no repositorio" de
   `montar-contexto.js`). Quem nao consegue gravar o sidecar nao cria a raiz: usa a linha de
   baixo da tabela ou devolve a tarefa. Raiz sem sidecar reprova o preflight.
4. **Depois de criada, os bytes sao imutaveis.** Correcao e nova copia em nova raiz, com
   entrada de historico na antiga dizendo qual a substitui. Nunca se edita a copia.
5. **Procedencia no sidecar.** `alvo`, `alvo_sha256`, `alvo_bytes`, a tarefa de origem e
   `fonte_referencia`: a URL e o sha256 do PDF, ou o comando exato de recuperacao.
6. **Texto que so existe no git.** E a mesma classe. `fonte_referencia` traz o comando
   (`git show <commit-por-extenso>:<caminho>`), o commit, o tamanho e o sha256 do que o
   comando devolveu; a recuperacao usa `execFileSync`/`spawnSync` com argumentos separados
   (`research/governanca/papeis/agente-cientifico.md` 6.5). Precedente vivo:
   `fontes-t225/git/brain-README.md`. A copia recuperada **nao** e declarada em
   `propriedade.md`: esse arquivo e o ledger de migracao de entidades legadas, e uma copia
   fora das duas pontas do ledger nao tem dual-write a impedir.
7. **Nota sobre texto congelado.** A nota entra no **corpo do sidecar**, na secao
   `## Notas datadas`, so por acrescimo. Cada nota traz data, tarefa e oportunidade de
   origem, trecho-alvo por linha **da copia**, e o texto da nota. Quem escreve e o
   `revisor-integrador`, depois de parecer de merito, e a entrada correspondente (`extensao`,
   com o motivo e o `digest_depois` do sidecar) vai em `<arquivo>.meta.log.md`. A copia nao e
   tocada. Limite declarado: quem abre so a copia nao ve a nota; por isso o sidecar e o lugar
   que `fonte_referencia` e o `README` da raiz apontam, e remissao em outro documento continua
   sendo complemento, nao substituto.
8. **O texto dos seis objetivos** e fonte historica nesta classe
   (`fontes-t225/git/brain-README.md`); nao existe superficie "viva" para reescreve-lo. Anotar
   e a regra 7; mudar o conteudo de um objetivo e ato autoral do Guilherme, fora desta norma.

## 9. Nivel desta norma

`FONTES-E-ESCRITA.md` e nivel 2 (`research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md`
e `NIVEIS` em `research/ferramentas/catraca-normativa.js`): tres rotulos distintos por entrega,
cobrados por `tarefas.js`. Nao esta em `ARQUIVOS_N3`, e nenhuma ancora da catraca o cita. Esta
secao so **acrescenta** superficie; ela nao altera as quatro condicoes de `AGENTS.md` 2.5 nem a
lista de `escalada-ao-dono.md`.
