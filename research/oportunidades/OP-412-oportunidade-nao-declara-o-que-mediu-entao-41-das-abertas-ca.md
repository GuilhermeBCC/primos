---
id: OP-412
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: fila de oportunidades, medicao de envelhecimento em 2026-08-25
papel_alvo: diretor
criado_em: 2026-08-25
medido_em:
  - research/ferramentas/evidencia.js@4c3472e88cbd
  - research/ferramentas/oportunidades.js@61ae12994ff2
  - research/ferramentas/planejar.js@0055f4be50a4
atualizado_em: 2026-08-25
---

# OP-412 — oportunidade nao declara o que mediu, entao 41% das abertas carregam afirmacao que a evidencia ja contradiz e nada as tira da fila

## Oportunidade

Uma oportunidade e uma MEDICAO, e nenhum campo dela dizia **o que foi medido**. O documento
citava arquivos na prosa, o arquivo mudava, e o documento continuava `aberta` com a
afirmacao intacta — porque nada comparava os dois. A fila carregava premissa vencida sem
saber, e o custo so aparecia quando alguem executava contra ela.

## Por que vale

**Medido em 2026-08-25**, com o historico do `git` (451 commits, 2026-07-14 a 2026-08-25),
sobre as 243 abertas. Extraidos os caminhos citados em crase, resolvidos contra os arquivos
reais do repositorio, e perguntado ao `git` se cada um mudou DEPOIS da data de `criado_em`:

| idade da OP aberta | total | com evidencia mexida |
|---|--:|--:|
| 0-2 dias | 30 | 7 (23%) |
| 3-7 dias | 132 | 56 (42%) |
| 8-14 dias | 57 | 27 (47%) |
| **total** | **219** | **90 (41%)** |

(24 abertas nao citam arquivo nenhum e ficaram fora da conta.)

A tendencia e o achado: **quanto mais velha, pior**, e o crescimento e monotono. As dez
piores acumulam de 7 a 32 mudancas na propria evidencia desde que nasceram —
`OP-157` e `OP-179` citam `research/ferramentas/tarefas.js`, que mudou 12 vezes desde
2026-08-18.

**O caso que estourou na mao, e o que motivou a medicao.** A `OP-404` afirmava que a aresta
`em_conformidade -> bloqueada` nao existia e precisava ser criada. Ela existia: `OP-354` a
criara no dia anterior, e `bloqueada` fica fora de `EXIGEM_ATOR`, entao `exigirSeparacao`
nem a ve. Uma rodada inteira foi gasta consertando o que ja estava consertado — inclusive
uma linha de codigo morto escrita e depois removida.

O erro nao foi de quem escreveu a `OP-404`: no dia em que ele mediu, a medicao estava certa.
O erro e nao haver nada que avise que ela deixou de estar.

## Custo estimado

Feito na mesma rodada em que foi medido.

1. **`research/ferramentas/evidencia.js`** (novo). Campo `medido_em` no front matter, uma
   linha por arquivo, formato `caminho@sha256-12`. `aferir(metadata)` recalcula contra o
   disco e devolve `intactos | movidos | sumidos | semBase`.
2. **`oportunidades.js aferir`** — relatorio; `--movidas` filtra. Sai `0` de proposito:
   envelhecer nao e erro de build, e portao vermelho por 87 OPs velhas vira portao ignorado.
3. **`oportunidades.js gravar-medicao --id OP-NNN`** — a recertificacao, com o verbo de
   `recertificar.js`: gravar e afirmar "reli o arquivo hoje e e este".
4. **`planejar.js triar`** — recusa candidata com evidencia movida, nomeando o comando que
   destrava. E aqui que a fila para de carregar premissa vencida para dentro do trabalho.
5. **`oportunidades.js fila`** — coluna `evidência` (`ok` / `**movida**` / `—`), para a
   projecao se denunciar sozinha em vez de exigir conferencia a mao de 267 linhas.
6. **Retro-preenchimento de 193 documentos** (`aberta`, `aceita`, `em_tarefa`), 428 arquivos
   declarados, com o digest **da data em que a OP nasceu**, lido do `git`. Gravar o digest de
   hoje seria zerar o relogio e esconder as 83 que ja estavam movidas no momento do backfill.
   Excluidos os gerados — `research/projecoes/`, `.log.md`, `eventos/`, `lease/`,
   `tentativas.jsonl`, `tarefa.md`, `RESERVAS.jsonl` —, que mudam por construcao a cada
   rodada e fariam toda OP nascer desatualizada no dia seguinte: ruido, nao sinal.
7. Os 191 historicos `.log.md` correspondentes, pelo protocolo, com `appendHistory`.

**Tres coisas que este conserto NAO faz, por decisao:**

- **nao decide se a OP continua certa.** Digest movido nao quer dizer afirmacao falsa; quer
  dizer afirmacao NAO CONFERIDA. Quem conferiu foi quem escreveu, e o que ele leu mudou;
- **nao inventa um sexto `estado`.** Os cinco ja bastam, e estado guardado envelheceria
  exatamente como o conteudo que ele deveria vigiar. O veredito e calculado na hora, sempre;
- **nao exige `medido_em` de quem ja existe.** As 74 abertas sem caminho resolvivel seguem
  triaveis. Retroativo obrigatorio ja mordeu este repositorio duas vezes: `OP-019` (16 de 18
  labs receberam texto vazio, a metrica passou a contar o vazio, e virou a `T-034`, que segue
  sem executor) e `OP-028`, que descartou o campo novo justamente pelo custo da migracao.

## Critério de morte

Esta oportunidade morre se, apos o conserto, uma OP com `medido_em` cujo arquivo declarado
mudou continuar sendo aceita por `triar` — ou se `aferir` acusar movimento em arquivo que
nao mudou. Ambos os casos estao cobertos por
`OP-412: evidencia movida barra a triagem, e recertificar destrava`
(`research/testes/operacao.test.js`), que afere tambem os quatro vereditos, a recusa de
caminho fora do projeto, e as duas nao-recusas deliberadas (sem digest, sem campo).

## Busca de duplicata

Buscado em `research/oportunidades/` por `envelhec|obsolet|desatualiz|digest|hash|stale`
e lidas as candidatas reais:

- **`OP-019`** e **`OP-028`** (encerradas): as duas mordidas de campo retroativo obrigatorio.
  Nao medem envelhecimento; sao a razao de este conserto ser opcional para o acervo antigo;
- **`recertificar.js`** e `propriedade.md` (nao sao OP, sao o idioma ja existente): certificam
  arquivo legado por `hash_legado` e regravam quando ele se move. Este conserto e o **mesmo
  contrato aplicado a oportunidade**, e nao um mecanismo novo — inclusive o verbo;
- **`OP-134`** (aberta): cita `research/projecoes/fila-oportunidades.md`, que mudou 32 vezes.
  E o caso que ensinou a excluir gerados da declaracao; nao mede o problema, e sintoma dele;
- **`OP-411`** (aberta, mesmo dia): mede que existe caminho de escrita de OP fora de
  `oportunidades.js`. Superficie vizinha — como a OP nasce —, nao como ela envelhece.
  Complementar, nao duplicata. (Esta OP-412 foi criada por `oportunidades.js criar`.)

Nenhuma mede a ligacao ausente entre a afirmacao e a fonte. Nao e duplicata.

## Decisão

**Encerrada em 2026-08-25**, consertada na mesma rodada em que foi medida.

O numero que fica para a proxima leitura da fila: **87 das 267 vivas entram com evidencia
movida, e 74 sem `medido_em`**. As 87 nao sao erro a corrigir em lote — sao a divida que ja
existia e agora esta visivel e nomeada, uma a uma. Cada `gravar-medicao` custa uma releitura;
recertificar sem reler seria o carimbo que este conserto existe para nao dar.
