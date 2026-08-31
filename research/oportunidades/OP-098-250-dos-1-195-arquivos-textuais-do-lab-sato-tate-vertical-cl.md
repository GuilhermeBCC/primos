---
id: OP-098
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-050 (agente-1, montador-contexto)
papel_alvo: montador-contexto
criado_em: 2026-08-15
medido_em:
  - research/tarefas/T-050/bundle/arquivos/research/migracao/propriedade.md@ausente
atualizado_em: 2026-08-30
---

# OP-098 — 250 dos 1.195 arquivos textuais do lab sato_tate_vertical_cliques estao em UTF-16LE e montar-contexto.js os recusa com INVALID_TEXT: a montagem de T-050 perdeu 2 saidas do proprio gate que a tarefa manda reproduzir

## Oportunidade

`montar-contexto.js` decodifica toda fonte com `TextDecoder("utf-8", { fatal: true })` e aborta
a montagem inteira com `INVALID_TEXT` no primeiro arquivo que nao for UTF-8; uma fatia grande e
concentrada do legado esta em **UTF-16LE**, e nada compara as duas coisas antes de alguem tentar
montar.

## Por que vale

**O medido, em T-050.** Varri os 1.195 arquivos textuais (`.md`, `.txt`, `.csv`, `.py`, `.cpp`,
`.js`) de `obsidian/labs/sato_tate_vertical_cliques/`:

| leitura | arquivos |
|---|--:|
| total varrido | 1.195 |
| **UTF-16LE (BOM `ff fe`)** | **250** |
| outros nao-UTF8 | 0 |

Os 250 estao **todos** sob `resultados/`, e nenhum outro diretorio do lab tem um so arquivo
nao-UTF8 — a concentracao e o que torna o defeito previsivel em vez de aleatorio. Nenhum `.csv`
esta afetado; o padrao bate com saida de console redirecionada por PowerShell (`>` grava UTF-16
por padrao no `powershell.exe` 5.1), e os `.txt` de `resultados/` sao exatamente as saidas de
console dos scripts de validacao.

**O que custou nesta montagem.** A primeira tentativa de `build` de `T-050` **abortou inteira**:

    [INVALID_TEXT] obsidian/labs/sato_tate_vertical_cliques/resultados/mapa_estratos_nao_globais_s1_309.txt nao e UTF-8.

Dois arquivos tiveram de sair do bundle, e o primeiro deles **e a saida do proprio gate que a
tarefa manda reproduzir** — `S1-311` pede reexecutar o gate completo, e o registro textual do
que o gate imprimiu (`fecham_no_gate=0`, `falham_no_gate=29`, `status_global: PASSOU_NEGATIVO`)
ficou de fora. Nesta rodada a perda foi contida porque reproduzi o script e transcrevi os
numeros nas instrucoes, e porque o `.csv` equivalente e UTF-8. **A contencao foi trabalho manual
do montador, nao propriedade do fluxo** — e e essa a diferenca que esta oportunidade registra.

**O que se perde ao nao fazer.** O erro e de **aborto total**, nao de item pulado: uma fonte
recusada derruba a montagem inteira. Como a lista de fontes e escolhida a mao e o encoding nao
aparece em nenhuma leitura previa, todo montador que tocar `resultados/` deste lab descobre isso
por tentativa e erro, no fim do trabalho, e a saida barata e sempre a mesma — **excluir o
arquivo**. Excluir e o caminho de menor resistencia e apaga silenciosamente a evidencia textual
primaria, que e justamente o que `resultados/` guarda. Repetido, treina o montador a tratar
saida de validacao como opcional.

Nao e o defeito de `OP-026`, e a distincao importa: la o problema e o **hash** certificar bytes
que o git nao guardou (CRLF contra LF), com o arquivo perfeitamente legivel. Aqui o arquivo e
**iningestivel**, e o hash confere. Os dois nascem da mesma origem historica — arvore de
trabalho escrita por ferramenta Windows antes do versionamento — e sao consertos diferentes.

## Custo estimado

Baixo, em tres rotas independentes, e a primeira ja paga sozinha:

1. **medir antes de montar (a mais barata):** `plan` recusa hoje sem dizer quantos; fazer a
   varredura de encoding sobre as fontes candidatas e reportar **a lista inteira** de nao-UTF8
   de uma vez, em vez de abortar no primeiro. O montador decide com o mapa na mao em vez de
   descobrir um por rodada;
2. **decodificar na leitura:** `textFile()` detectar BOM `ff fe`/`fe ff` e decodificar UTF-16,
   normalizando para UTF-8 **na copia congelada** dentro do bundle. O legado nao e tocado — e o
   ponto, porque converter em `obsidian/` esta fora de qualquer papel. O que encarece: o
   `sha256` gravado no manifesto passa a poder ser o do byte original **ou** o do congelado, e
   escolher errado quebra a conferencia de digest;
3. **converter o legado:** fora do escopo de qualquer papel do fluxo. So o dono.

A (2) e a que resolve; a (1) e a que impede a proxima rodada de gastar o mesmo tempo.

## Critério de morte

Rodar a varredura de encoding sobre **os outros 17 labs** de `obsidian/labs/` e
`obsidian/labs_archive/`. A tarefa derivada **falha**, e esta oportunidade deve ser reescrita
com escopo estreito, se:

- **zero** arquivos UTF-16 aparecerem fora de `sato_tate_vertical_cliques` — entao nao e padrao
  do legado, e sim acidente de um lab, e a rota (1) sozinha basta; **ou**
- a rota (2), implementada, **nao** tornar montavel
  `resultados/mapa_estratos_nao_globais_s1_309.txt` — o conserto nao conserta o caso que o
  motivou; **ou**
- a decodificacao UTF-16 mudar o `sha256` de **qualquer** arquivo hoje ja montavel — regressao:
  o conserto quebrou o que funcionava, e as 374 entidades certificadas nao toleram isso.

Falha tambem, na direcao oposta, se a contagem de 250 nao se reproduzir: se for outra, quem
propos mediu errado, e o numero aqui e que esta suspeito.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `UTF-16`, `INVALID_TEXT`, `encoding`, `BOM` e
`CRLF`. Duas vizinhas, ambas conferidas como eixo diferente:

- **`OP-026`** (*45 hashes do legado certificam bytes que o git nunca armazenou*) — a mais
  proxima, e **nao e duplicata**. `OP-026` mede divergencia de **digest** por fim de linha, em
  arquivos que se leem normalmente; testou explicitamente "com e sem BOM" entre as 8 formas, mas
  como candidato a *reproduzir hash*, nunca como causa de **iningestibilidade**. Consertar
  `OP-026` (regravar hashes) nao torna um UTF-16 montavel;
- **`OP-024`** — casou so pelo termo `encoding` em outro contexto; e sobre circularidade da rota
  CRT. Sem relacao;
- **`OP-095`** — tambem nasceu do teto de bundle, mas mede a **composicao da conta de bytes**
  (`propriedade.md` consumindo o teto). Aqui nenhum byte entra na conta: o arquivo e recusado
  antes de ser somado.

Nenhuma cobre "fonte legada nao e UTF-8 e a montagem aborta". Nao encontrei duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
