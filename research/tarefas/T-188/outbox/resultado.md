---
id: research.tarefas.T-188.outbox.resultado
tipo_documento: evidencia.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-24
---

# Resultado — T-188

Executor: `agente-3` (etapa 0 e etapa 1). Bundle `bundle:05b51677-3b8e-4a86-a559-d2e40242c7f3`.
Estado de execucao: **passou** — o criterio de morte foi medido no proposto e nao disparou. Isso
nao aplica nada: a versao proposta do dossie esta em `outbox/dossie/evidencia.md`, e quem julga o
merito e o `revisor-critico`; quem aplica e o `revisor-integrador`.

## Hipotese

**Hipotese:** se o paragrafo `Como regenerar a corrida do harness` for reescrito so com fatos do
bundle, entao ele deixa de afirmar regeneracao e continua registrando data, versao e comando da
corrida, **porque** os tres dados estao no proprio paragrafo antigo e na tabela de `Controles`, e o
que caiu (motor, `PROVENIENCIA.md`, transcricao executavel) esta medido em `T-181` e `RC-T-126`.

**Predicao:** o proposto difere do congelado so no paragrafo; o paragrafo novo contem
`2026-08-31`, `v001-9d1da09bef44` e o comando. **Criterio de morte:** o da tarefa (faltar data,
versao ou comando). **Rigor pretendido:** R2 — conserto textual verificado por script
deterministico com mutacoes; nao ha medicao cientifica nova.

## 1. O paragrafo no dossie congelado, afirmacao por afirmacao

Dossie congelado: `bundle/arquivos/research/evidencias/brain/C-074/evidencia.md`, `sha256` bruto
= LF = `78fbf07cc346f35ad98f4767844d0908324bc31d65f5444c8bf4d821fe55baaa`, 0 bytes CR (saida de
`node outbox/codigo/conserto-t188.js verificar`, campo `congelado`). O paragrafo ocupa **L204-L209**
(o script o localiza pela abertura `**Como regenerar a corrida do harness.**`, campo
`checagem_real.antigo`); os numeros L189-L194 do objetivo sao do dossie anterior e nao valem aqui.

Texto (L204-L209):

> **Como regenerar a corrida do harness.** O `caso.json` e o `controle.json` estão transcritos na
> entrega de `T-126` (`outbox/resultado.md`), e o comando é
> `python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>`. Motor versionado em
> `research/ferramentas/harness/`, versão `v001-9d1da09bef44`, com proveniência declarada em
> `research/ferramentas/harness/PROVENIENCIA.md`. A saída do motor é gitignorada por ser
> regenerável.

| # | afirmacao | medida contra | hoje | em 2026-08-31 |
|---|---|---|---|---|
| a1 | `caso.json` transcrito em `T-126` | `T-126/outbox/resultado.md` §2.1 (L76 em diante); `RC-T-126` achado 3 item 1; log do parecer entrada 3 | **falsa como transcricao executavel**: o bloco existe, mas os `pre` estao elididos (`"P1: ..."`) e falta `rotulo`; `RC-T-126` mediu `KeyError: 'rotulo'`, e em 2026-09-04 ainda "nao roda como esta" | mesma coisa: o bloco nunca mudou (`T-126` cancelada, `sha256` `2f9740d6...` congelado) — nunca valeu como transcricao executavel |
| a2 | `controle.json` transcrito em `T-126` | `T-126/outbox/resultado.md` apos o bloco §2.1; `RC-T-126` achado 3 item 2 | **falsa**: descrito em uma frase de prosa | nunca valeu |
| a3 | comando `python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>` | `T-126/outbox/resultado.md` L109 (`busca-literal`/leitura) | **registro verdadeiro, comando inexecutavel**: `motor.py` removido (`T-181` §3) | valia |
| a4 | motor versionado em `research/ferramentas/harness/`, versao `v001-9d1da09bef44` | `T-181` §3 (remove `versoes/v001-9d1da09bef44/...`) | **falsa no presente**: diretorio removido em 2026-09-10 | valia |
| a5 | proveniencia declarada em `PROVENIENCIA.md` | `T-181` §3 (remove `PROVENIENCIA.md` e `.log.md`) | **falsa no presente** | valia |
| a6 | saida gitignorada por ser regeneravel | `T-181` §3 (`.gitignore` linhas 57-60, regra `research/execucoes/**/relatorio.json`, removidas) | **falsa**: nada mais a regenerar e a regra saiu | a parte "gitignorada" nao foi conferida contra o `.gitignore` da epoca, que nao esta no bundle; "regeneravel" ja era falso por a1/a2 |

A leitura de `T-137` (tabela da L81 do resultado dela) disse que o paragrafo "afirma uma regeneracao
que o disco nao sustenta mais (`T-181`)". A medicao acima confirma e acrescenta: a1 e a2 nunca
sustentaram regeneracao, mesmo antes de `T-181`.

## 2. Outras frases no dossie que apontam para caminho removido ou afirmam regeneracao

Receita: `node research/ferramentas/busca-literal.js buscar` (copia do bundle, rodada com cwd em
`bundle/arquivos`), termos `ferramentas/harness`, `motor.py`, `PROVENIENCIA`, `execucao.schema`,
`regener`, `gitignor`, `caso.json`, `controle.json`, `v001-9d1da09bef44`, arquivo declarado o dossie
congelado, controle positivo `Como regenerar a corrida do harness::<dossie>` declarado. Saida
integral em `outbox/tabelas/busca-literal.json`: `total_hits` 20, `controle_positivo: null` — a
ferramenta so calcula o controle quando o total e zero; com 20 hits, os proprios hits provam que o
instrumento leu o arquivo. Motor `rg-harness`, `ripgrep 14.1.1 (rev f08e57bec0)`, 1 arquivo
varrido, 0 ilegiveis, modo literal com caixa sensivel (`PROVENIENCIA` so casaria a grafia em
maiusculas; a unica ocorrencia, L208, ja aparece por `ferramentas/harness`). Hits, por linha:

| linha | secao | termo(s) | leitura | destino |
|---|---|---|---|---|
| L95, L97 | Evidencias | `regener` | artefatos de `T-095` (perna 2) | fora do escopo; nao e o harness |
| L117 | Controles e ground truth | `ferramentas/harness`, `motor.py`, `v001-...` | registro datado ("rodado em 2026-08-31") do motor usado | **nao editado**, sem proposta: e registro historico verdadeiro; o paragrafo novo diz que o caminho saiu |
| L126 | Controles e ground truth | `execucao.schema` | "os dois limites que `execucao.schema.md` obriga a declarar" | **nao editado**, sem proposta: o schema existe arquivado (`research/schemas/execucao.schema.md`, `estado_documental: arquivado`, no bundle); a frase descreve a obrigacao sob a qual a corrida foi lida, e o tempo verbal nao muda nenhuma leitura de merito |
| L188 | Limitacoes | `v001-...` | invariancia medida nesse motor (conserto de `T-137`) | fora do escopo; verdadeira |
| L199, L200 | Proveniencia (perna 2) | `regener` | regeneracao de `T-095`, cujos artefatos o bundle nao congelou | fora do escopo, excluido na montagem |
| L204-L209 | Proveniencia | todos | o objeto | conserto (secao 3) |

Tentativa de refutar o zero fora do instrumento: li integralmente `Proveniência e reprodução`
(L195-L214). Alem dos hits acima, o paragrafo `O que o shadow read confere` (L211-L214) cita
`migrar.js compare-claim`, que nao e do harness e nao foi removido por `T-181` (nao aparece na lista
da §3 dela). Nenhuma outra frase da secao afirma regeneracao do harness.

## 3. Conserto

Unica mudanca: L204-L209 do congelado viram L204-L218 do proposto. Texto novo, isolado:

> **A corrida do harness: o que foi feito, e por que não se regenera mais.** A corrida aconteceu
> em 2026-08-31, para este dossiê (`T-126`), no motor `research/ferramentas/harness/motor.py`,
> versão `v001-9d1da09bef44`, com o comando
> `python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>`, uma vez para o caso e
> uma para o controle (`T-126`, `outbox/resultado.md` §2.1 e §4); os vereditos estão na tabela de
> `Controles e ground truth`. Ela **não é mais regenerável**, por duas razões independentes. (1) O
> motor, a versão `v001-9d1da09bef44` e `PROVENIENCIA.md` saíram do repositório em 2026-09-10 com
> todo `research/ferramentas/harness/` (`T-181`, `outbox/resultado.md` §3, que registra a remoção
> arquivo a arquivo; commit `535525b4`), junto com a regra do `.gitignore` sobre
> `research/execucoes/**/relatorio.json`. (2) Antes disso a entrada já não estava completa no
> repositório: o `caso.json` transcrito em `T-126` (`outbox/resultado.md` §2.1) tem os `pre`
> elididos e não tem o campo `rotulo` que o motor exigia, e não rodou como está (`RC-T-126`,
> achado 3; histórico do parecer, entrada 3, em 2026-09-04); o `controle.json` só é descrito em
> prosa, e a `outbox/` de `T-126` não guarda nenhum dos dois como arquivo. O que resta da corrida é
> este registro — data, versão, comando e os vereditos transcritos —, não uma reprodução.

Fonte de cada afirmacao nova: data 2026-08-31 — L116 do congelado e `evidencia.log.md` entrada 6;
"uma vez para o caso e uma para o controle" — `T-126` §4 ("2 corridas"); remocao, data e lista —
`T-181` §3 e o log de `OP-539` entrada 3 (2026-09-10); commit `535525b4` — fato (ii) da montagem
(`git show --stat`, em `bundle/instrucoes.md`), **nao** conferido na etapa 1, que nao le git;
`.gitignore` — `T-181` §3; `pre` elididos e `rotulo` — `RC-T-126` achado 3 item 1; "nao roda como
esta" em 2026-09-04 — log de `RC-T-126` entrada 3; outbox de `T-126` so com `resultado.md` e
`propostas.md` — `RC-T-126` achado 3 item 2.

O titulo em negrito do paragrafo mudou, porque o antigo ("Como regenerar") e ele mesmo a afirmacao
que caiu. `atualizado_em` do front matter **nao** foi movido (continua `2026-08-31`, como `T-137`
deixou); se o integrador quiser move-lo, e ato dele e deve ser declarado no log.

## 4. Criterio de morte e verificacao mecanica

`node outbox/codigo/conserto-t188.js verificar` (saida integral em `outbox/tabelas/verificacao.json`,
exit 0):

| checagem | resultado |
|---|---|
| texto antes do paragrafo (L1-L203) identico linha a linha | OK |
| texto depois do paragrafo (L210-L215 congelado = L219-L224 proposto) identico | OK |
| front matter identico byte a byte | OK |
| paragrafo antigo e novo dentro de `## Proveniência e reprodução` | OK |
| **criterio de morte**: `2026-08-31` / `v001-9d1da09bef44` / comando no paragrafo novo | **true / true / true** — nao disparou |
| paragrafo novo nao contem mais "estão transcritos na" | OK |

Mutacoes (o script tem de reprovar): `sem_versao` (retira a versao das duas ocorrencias do
paragrafo) REPROVA; `sem_data` REPROVA; `sem_comando` REPROVA; `toca_front_matter` REPROVA;
`toca_limitacoes` REPROVA; `toca_controles` REPROVA. Uma mutacao **aprova**, e isso e correto:
`sem_versao_uma_ocorrencia` tira so a primeira das duas mencoes a versao, e a segunda continua
satisfazendo o criterio — publicada para mostrar que o criterio mede presenca, nao posicao.

Digests (LF; os dois arquivos tem 0 CR, entao bruto = LF):

| arquivo | sha256 |
|---|---|
| congelado `bundle/arquivos/.../C-074/evidencia.md` | `78fbf07cc346f35ad98f4767844d0908324bc31d65f5444c8bf4d821fe55baaa` |
| proposto `outbox/dossie/evidencia.md` | `24d9e8692cf8e0a60319a0b15917ef2f6b321bab5c3d989b8cbb8eb5ef0e6e9f` |
| `outbox/codigo/conserto-t188.js` | `800f16c1169f1a9a1b4dfb9adb7f5cce33ecac0645e04f648946a81aff1b68c4` |

(`sha256sum`; o do script com `tr -d '\r' <` antes.) O congelado tem 214 linhas de texto (`wc -l`);
o script conta 215 porque inclui o vazio depois do `\n` final.

Diff linha a linha: as 6 linhas `-L204..-L209` e as 15 `+L204..+L218` que o campo `diff` do JSON
lista; nenhuma outra linha.

## 5. Para o integrador

- **Pre-condicao por copia:** `sha256` bruto do dossie vivo = `78fbf07cc346f35ad98f4767844d0908324bc31d65f5444c8bf4d821fe55baaa`.
  Se bater, aplicar e copiar `outbox/dossie/evidencia.md` byte a byte.
- **Se nao bater** — o caso esperado se `T-187` (irma, edita `Resultado esperado e obtido` do mesmo
  dossie e entrega versao integral) for integrada antes: nao copie. Confira que as L204-L209
  citadas na secao 1 continuam **identicas** no vivo e troque so esse bloco pelo texto da secao 3.
  Se o paragrafo antigo tambem mudou, o conserto nao se aplica e volta para a fila.
- **Linha proposta para `evidencia.log.md`:** papel `revisor-integrador`; origem `T-188, integracao`;
  `tipo_mudanca` `correcao`; motivo: "o paragrafo Como regenerar a corrida do harness afirmava
  caso.json e controle.json transcritos, motor e PROVENIENCIA.md versionados e saida regeneravel;
  T-181 removeu o harness em 2026-09-10 e RC-T-126 achado 3 mediu que a transcricao nunca rodou
  como estava; o paragrafo passa a registrar que a corrida aconteceu em 2026-08-31 no motor
  v001-9d1da09bef44, com o comando usado, e onde a remocao esta registrada". `digest_depois` so
  depois de aplicar.
- Nada aqui toca `rigor`, `estado_epistemico`, `originalidade`, fase ou os tres `legado_*_sha256`
  (front matter identico, secao 4).

## 6. Separacao, declarada

`agente-3` montou e executou esta tarefa. Antes dela, `agente-3` aplicou `T-137` como
`revisor-integrador` (log do dossie entrada 8) — o executor de `T-137` propos `T-188` — e julgou o
merito de `T-181` (abriu e fechou `em_revisao`), cuja remocao este conserto registra. Nao julgou
`T-188`. O parecer de merito tem de vir de terceiro, e a pergunta 10 do critico deve olhar em
especial as exclusoes `T-187` (viva) e `research/ferramentas/harness/` (ausente).

## Limites

- A etapa 1 nao le git nem o disco fora do bundle: o commit `535525b4` e a ausencia atual do
  diretorio vem da montagem (fatos i-iii em `bundle/instrucoes.md`), nao de medicao desta etapa.
- a6 na parte "gitignorada em 2026-08-31" nao foi conferida: o `.gitignore` da epoca nao esta no
  bundle. O texto novo nao repete essa afirmacao; so registra a regra que `T-181` removeu.
- O conserto e textual. Nenhuma corrida do harness foi refeita, e nenhum numero do dossie mudou.

## Anomalias

- `busca-literal.js` do bundle resolve caminhos relativos a raiz da propria copia
  (`bundle/arquivos/`), nao ao cwd: com `--em`/`--arquivo` apontando para o caminho a partir da raiz
  do repositorio ela sai com `CORPUS_VAZIO` (exit 2), sem sugerir a raiz certa. Recusou em vez de
  devolver zero falso, entao nao contaminou medicao; registrada em `propostas.md` como
  oportunidade.

## Transferencia

**A estrutura abstrata deste resultado se aplica a outra frente?** Sim, de forma limitada. A
estrutura: *paragrafo de reproducao que afirma regeneravel um artefato cuja ferramenta saiu vira
registro datado (quando, com que versao, com que comando) mais o motivo de nao regenerar*. Frentes
candidatas: os demais documentos que `T-181` §5 lista como excecao historica e que estao fora de
`research/tarefas/**` (por exemplo `research/entregas/PROP-LINGUAGEM-ASERCAO.md` e pareceres
`RC-T-13x`), se algum deles afirmar regeneracao no presente. Custo: uma busca literal por arquivo.
Risco de falsa analogia: pareceres e entregas sao registro datado por natureza e podem nao afirmar
regeneracao no presente; a transferencia gera a pergunta, nao a resposta.
