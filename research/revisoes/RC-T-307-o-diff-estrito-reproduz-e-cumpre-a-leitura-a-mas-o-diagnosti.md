---
id: RC-T-307
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-307
ator: critico-t307
severidade: maior
estado: aberta
origem: T-307
criado_em: 2026-11-27T18:00:42-03:00
atualizado_em: 2026-11-27T18:30:00-03:00
---

# RC-T-307 — O diff estrito reproduz e cumpre a leitura A, mas o diagnostico da OP-1018 esta incompleto: nenhum comando escreve aceita e create nao liga OP, entao A deixa as OPs abertas sem saida por ferramenta

## Contrato e execução

**Prometido** (`tarefa.md`): (1) medir de quais estados `encerrarOportunidade` encerra; (2) achar norma que admita `aberta → encerrada`, com arquivo:linha; (3) diff que recuse fora das arestas da norma, com teste dos cinco estados; (4) propor por OP (1000, 982, 1010, 1012) sem executar. Critério de morte: norma vigente já admitir `aberta → encerrada`; falha se o diff quebrar teste que não dependa da aresta removida.

**Medido por mim** (clone novo em `scratchpad\t307-critico\repo`, `core.longpaths true`, `git status --short | wc -l` = 0):

- `sha256sum` dos três diffs de `outbox/tabelas/` depois de `sed 's/\r$//'` = os de `diffs-sha256.txt` (`f9791f20…`, `18239d2d…`, `52a54a33…`). `sha256sum` de `oportunidades.js` e `operacao.test.js` no clone = os do bundle (`a5e79c0a…`, `52d68932…`).
- `node research/tarefas/T-307/outbox/codigo/medir-origem-encerrar.js <clone>` antes do diff (rodado sobre o repositório real; no clone ainda sem diff vi só as duas últimas linhas, também ACEITA): 5 de 5 origens `aberta, aceita, em_tarefa, sem_desfecho, recusada` com veredito ACEITA, estado final `encerrada`. Depois de `git apply` dos diffs 1 e 2: `sem_desfecho` e `recusada` RECUSADAS com a mensagem nomeando a aresta e a §5. A medição do executor reproduz.
- Suíte no clone com os diffs aplicados: `node test/run.js < /dev/null` (saída em `scratchpad\t307-critico\npmtest2.txt`, linhas `grep -E "^(exit|ℹ (tests|pass|fail|skipped))"`): tests 558, pass 550, fail 0, skipped 8, exit=0; o teste `T-307: encerrar so aceita as arestas…` aparece como `✔`. Bate com o `resultado.md` §4. Uma primeira rodada minha (shell em segundo plano) foi cortada ao fim da chamada e foi descartada; a segunda é a que vale.
- `grep -rn -E "encerrarOportunidade|oportunidades(\.js)? encerrar" research/ferramentas research/testes test` (GNU grep 3.0; sem `-i` nem `-F`): chamadores de código são a CLI (`oportunidades.js:633`) e os testes `Z-003`, `Z-065` de `operacao.test.js`; `validar.js:340-363` só lê o histórico; `grep -rn -E "\"encerrar\"|'encerrar'" research/ferramentas research/testes test painel` devolve só `oportunidades.js:632` e `validar.js:230` (outro `encerrar`, de gatilho). Não há chamador de código que encerre de `aberta`.

Lacuna: o diff é correto para a leitura A e o teste dos cinco estados passa, mas o diagnóstico em que a entrega se apoia (a ferramenta "não confere o estado de origem") deixa de fora duas causas que mudam o que A faz no mundo (achados 1 e 2).

## Achados

**1. maior — sob A, nenhum comando leva `aberta` a `aceita`; a mensagem de recusa do diff manda para um ato sem ferramenta, e o resto do fluxo continua usando `aberta → encerrada`.**

- `grep -rn -E "estado: aceita|estado: \"aceita\"" research/ferramentas/*.js` e `grep -n "aceita" research/ferramentas/oportunidades.js research/ferramentas/planejar.js`: nenhuma linha escreve `estado: aceita`. O único escritor de estado do planejador é `planejar.js:415-420` (`marcarEmTarefa`, escreve `em_tarefa`). `oportunidades.js` tem os subcomandos `criar|fila|listar|encerrar|sem-desfecho|aferir|gravar-medicao`; não há `aceitar`. `aceita` hoje só nasce por edição manual do front matter (216 OPs `aceita` e 121 `aberta`: `grep -l -E "^estado: aceita$"` e `^estado: aberta$` sobre `research/oportunidades/*.md` sem `.log.md`).
- Com o diff A instalado, para encerrar uma OP `aberta` já resolvida o integrador teria de pedir ao planejador uma edição manual de `estado`, sem rastro por ferramenta — a mesma classe de defeito ("estado sem rastro") que `DEC-006` fechou para `em_tarefa`.
- Prática medida: `node scratchpad\t307-critico\hist.js` (script próprio, regex sobre o corpo): das 535 OPs `encerrada`, 317 têm entrada de histórico `oportunidades.js encerrar` e, dessas, **114** não têm no corpo nenhum rastro de aceitação (`Aceita pelo planejador`, `Encaminhada para`, `aceita`). É estimativa por regex, não contagem exata, mas a ordem de grandeza (≈1/3) mostra que `aberta → encerrada` não é desvio dos quatro casos de hoje: é a prática do fluxo.
- Efeito: o diff A é fiel à §5 escrita, mas sem o par "aresta que falta ou decisão B", ele transforma norma incompleta em bloqueio operacional. O executor marcou a decisão A/B como do planejador/dono, o que está certo; não percebeu que A não tem caminho de ferramenta para o que A exige.

**Menor conserto:** em `resultado.md` §2 e na mensagem de recusa, declarar que `aberta → aceita` não tem comando e que instalar A sozinho deixa 121 OPs `aberta` sem saída por ferramenta (ou oferecer a decisão B como a que preserva a prática). Não precisa de experimento novo.

**2. maior — o diagnóstico da OP-1018 está incompleto: `create` não liga tarefa a OP, e T-305/T-306 declaram as OPs só em prosa.**

- A hipótese do despacho (tarefas criadas com `--oportunidade`, então a OP devia estar `em_tarefa`) não se confirma. `research/tarefas/T-305/eventos/000001-tarefa-criada.md` e `T-306/eventos/000001-tarefa-criada.md` não têm campo `oportunidade`; as OPs aparecem só em `titulo` e nas Instruções (`grep -n -E "oportunidade|OP-" research/tarefas/T-305/tarefa.md research/tarefas/T-306/tarefa.md`). `grep -n "oportunidade" research/ferramentas/tarefas.js` mostra `--oportunidade` apenas em `transition` para `bloqueada`/`falhou` (linhas 1435 e 1446); `createTask` (linha 1105) não lê `options.oportunidade`.
- O único caminho que move `aberta → em_tarefa` é `planejar.js:411` (`marcarEmTarefa`), que roda só quando o planejador cria a tarefa. T-305 e T-306 foram abertas por ordem do dono em chat, fora desse caminho; por isso as quatro OPs ficaram `aberta`.
- As OPs vêm de proposta aceita pelo crítico (origem `T-301`, `T-302`, `T-299`, `T-288`), não de triagem do planejador; ou seja, o caminho `proposta → OP aberta → tarefa feita à mão → encerrar` é o comum, e o defeito de fluxo é "tarefa feita à mão não move a OP", que o diff não toca.
- Diagnóstico da OP-1018: **correto no que mede** (a ferramenta aceitava 5 de 5 origens, reproduzido) e **incompleto** como causa dos quatro casos. O diff impede o sintoma e deixa a causa.
- O executor declarou essa lacuna (§5, "fora do bundle"); ela é de seleção de fontes (pergunta 10): `T-305` e `T-306` ficaram fora do bundle porque o plano automático os cortou. Conferido por mim, a conclusão do diff A sobrevive, o diagnóstico não.

**Menor conserto:** acrescentar ao `resultado.md` §2/§5 as duas leituras acima com os comandos; abrir oportunidade para o elo `createTask` ↔ OP (ver Oportunidades).

**3. menor — a leitura B é precedente, não norma vigente; o critério de morte não dispara.**

- `research/governanca/DEC-007-….md:86` (lido): o caso "a oportunidade **foi** resolvida" é descrito dentro do dever de mover a OP **de uma tarefa que nasceu dela**, isto é, OP já `em_tarefa`; a aresta `em_tarefa → encerrada` está na §5 (`oportunidades.md:95`). Não admite `aberta → encerrada`.
- `research/oportunidades/DEC-003-….md:92-107` (§4.1, lido): decisão de caso (`OP-013`, `OP-014`) tomada em 2026-08-12, antes de `DEC-006` e da §5 atual; é registro de um ato, não regra de papel. Fica como precedente.
- `grep -rn -E "aberta *(→|->) *encerrada" research/governanca research/schemas research/oportunidades/DEC-*.md` não devolve norma que escreva a aresta (motor GNU grep 3.0; o controle positivo `aceita *(→|->) *encerrada` reencontra `oportunidades.md:95`). O executor chegou à mesma ausência e a conferi por outro caminho. Critério de morte da T-307: **não disparou**.
- Ressalva honesta: como a prática dominante (achado 1) contradiz a §5 escrita, "norma vigente" tem dois lados — o texto e o uso. Quem decide A ou B é o planejador ou o dono; não o integrador nem eu.

**4. menor — as fixtures de `Z-003` e `Z-065` mudaram de `aberta` para `aceita`; isso não esconde chamador real, mas apaga o único teste de que a CLI encerrava de `aberta`.**

- Conferido: não há chamador de código que parta de `aberta` (achado do §Contrato). O teste novo cobre os cinco estados e a recusa; os dois testes antigos só ganharam origem válida, e o que cada um confere não mudou (leitura do diff 2). Se a decisão for B, a fixture `aberta` volta e o teste novo muda a linha de `aberta`; o executor deixou o diff B de uma linha, mas **não** a mudança correspondente no teste novo. Menor conserto: o diff B declarar também o ajuste do teste.

**5. menor — o pedido do despacho sobre `validate-outbox` pendurado não reproduz.**

- `timeout 60 node research/ferramentas/montar-contexto.js validate-outbox --bundle research/tarefas/T-307/bundle --path resultado.md` (com e sem `< /dev/null`): `exit=0` em segundos, devolve o caminho. O que o executor relata (§6) é outro comando: `node --test research/testes/operacao.test.js --test-name-pattern=…` parado. No clone, `timeout 90 node --test research/testes/operacao.test.js --test-name-pattern="T-307"` terminou por `timeout` (exit 124) sem imprimir resultado de teste. O arquivo carrega o suíte inteira e o filtro não o encurta, então "parado" pode ser só lentidão; não distingui. Não há defeito de `validate-outbox` a registrar; resta a anotação: `--test-name-pattern` neste arquivo não é atalho útil (>90 s).

**6. menor — baseline não medido.** O `resultado.md` §4 diz "558/550/0/8" e admite que o +1 é aritmética. Eu também não rodei a suíte sem o diff; reproduzo só a com o diff (acima). Nenhum teste existente que não dependa da aresta falhou, que é o critério de falha da tarefa.

**7. propostas das quatro OPs (item 4 da tarefa) — julgamento.**

- A proposta uniforme "manter `encerrada` com nota datada no `.log.md`" está certa **como proposta**: não existe aresta `encerrada → aceita`, e reverter à mão repete o defeito. Concordo, com duas correções: (a) a nota deve citar `RC-T-307` achados 1 e 2, porque a causa é a ausência de elo/ferramenta, não só "aresta não escrita"; (b) a decisão não pode ser "se vier A, planejador registra `aceita` retroativa": isso é edição manual sem ferramenta e deve vir só depois de a ferramenta existir.
- **OP-1000**: concordo em manter com nota, e em destacar que o critério de morte disparou (`revisor-integrador.md` diz que esse rótulo é decisão aberta). **OP-982**: concordo com "manter + OP nova `registro` para a correção do enunciado"; a OP-982 não morreu. **OP-1010**: concordo que a prova 2 (a suíte) não é o critério da OP; reconferir o critério por comando próprio é pedido ao integrador, não bloqueio. **OP-1012**: concordo, a mais bem sustentada.
- Não executei nada nas OPs.

## Explicação rival

Para "o defeito do OP-1018 é que `encerrar` não confere o estado de origem": a explicação mais barata é que **o fluxo de quatro casos é o mesmo de ~114 outras OPs** — OP nasce `aberta` de proposta, tarefa feita à mão a resolve, integrador encerra — e a ferramenta apenas permitiu o que a prática exige porque nada no fluxo move `aberta → aceita/em_tarefa` fora da triagem do planejador. Sob essa leitura o defeito é a **lacuna entre a §5 e as ferramentas** (sem `aceitar`, sem elo `create`↔OP), e o diff A só fecha a porta sem abrir a que falta. Não foi excluída pela entrega; está nos achados 1 e 2.

## O que não caiu

- A medição antes/depois (5 estados) reproduz; o diff A faz o que diz: recusa `aberta`, `sem_desfecho` e `recusada` e aceita `aceita` e `em_tarefa`, com mensagem que nomeia aresta e §5 (`oportunidades.md:95`, `:104-111`).
- Os hashes dos diffs conferem; a aplicação no clone é limpa; a mensagem de recusa não altera arquivo nem histórico da OP recusada (coberto pelo teste novo).
- O critério de morte da T-307 não dispara; a leitura B é precedente (`DEC-003` §4.1) e dependência de contexto (`DEC-007:86`), não norma que escreva `aberta → encerrada`.
- A afirmação de ausência da entrega (§2) tem motor, denominador (49 arquivos) e controle positivo; reproduzida por mim sobre o repositório.
- Não há chamador legítimo de código que parta de `aberta`; as fixtures alteradas não escondem um.

## Oportunidades

1. **defeito (plataforma)**: `tarefas.js create` não aceita nem grava vínculo OP → tarefa, e `oportunidades.js` não tem subcomando `aceitar`; tarefa criada fora da triagem do planejador nunca move a OP. Candidato a tarefa: `create --oportunidade OP-NNN` que grava o campo no evento e move `aberta/aceita → em_tarefa` com rastro, e `oportunidades.js aceitar` com `--motivo` e histórico (papel `planejador`). Quem detecta não decide; registro pelo protocolo `oportunidades.md`.
2. **registro**: a decisão A/B da §5 (`aberta → encerrada` por artefato) é do planejador ou do dono; o parecer deixa a leitura da prática (114/317, estimativa) como insumo.

## Fecho do mérito (2026-11-27, apos a decisao do planejador)

Fato novo, lido na secao `## Decisão` de `research/oportunidades/OP-1018-….md` (linha 39 em diante): `planejador-op1018` aceitou a OP-1018 com a **leitura C** (`aberta → encerrada` escrita só para o `revisor-integrador`, com as três provas; `sem_desfecho` e `recusada` sem aresta; `encerrar` exige `--papel revisor-integrador`; texto da §5 e de `revisor-integrador.md` §1 muda por diff na T-307). Isso resolve a decisão A/B que o achado 3 deixava ao planejador, e confirma os achados 1 e 2 (a decisão cita os dois como fatos).

Julgamento de mérito: o núcleo da entrega se sustenta — a medição antes/depois (5 estados) reproduz, a guarda de estado de origem recusa `sem_desfecho` e `recusada` e a suíte passa (558/550/0/8, reproduzida por mim). A passagem de A para C é ajuste: acrescentar `aberta` ao conjunto `ORIGENS_QUE_ENCERRAM`, passar a conferir `--papel`, ajustar o teste novo e as fixtures `Z-003`/`Z-065`, e reescrever o texto normativo. Nada disso refuta a medição nem o desenho; a entrega atual (leitura A) não deve ser instalada como está. Destino: `em_conformidade`, onde o integrador a devolve para conserto na leitura C. O parecer segue `maior` (escopo menor que o declarado), não bloqueante.

## Reentrega na leitura C — revisão de mérito (2026-11-27, critico-t307)

**Veredito: sustenta-se; segue a `em_conformidade`. Severidade do que resta: menor.** Os achados 1 e 2 da primeira rodada ficam respondidos: o 1 pela própria leitura C (a aresta `aberta → encerrada` passa a existir, sem depender de `aceitar`; `Z-109` registra o comando que falta) e o 2 declarado em `resultado.md` §2 (o diff não toca `createTask`, e isso é dito).

**Reproduzido** (clone novo `scratchpad\t307-critico\repo2`, `core.longpaths true`, `git status --short | wc -l` = 0 antes de aplicar):

- `sha256sum` dos quatro diffs após `sed 's/\r$//'` = `diffs-sha256.txt` (`93138a9b…`, `b9517c07…`, `15869dc9…`, `ec188c96…`); os três arquivos-alvo no clone = os do bundle (`a5e79c0a…`, `7ec6767b…`, `10e3a28e…`). `git apply` limpo dos quatro; `git diff --stat`: 4 arquivos, 104 inserções, 22 remoções.
- `node research/tarefas/T-307/outbox/codigo/medir-origem-encerrar.js <clone>`: antes, 5 de 5 ACEITAS; depois, `aberta`, `aceita`, `em_tarefa` ACEITAS e `sem_desfecho`, `recusada` RECUSADAS (mesmo com o papel certo).
- `medir-chamadores-sem-papel.js <clone>`: 74 arquivos varridos; 11 chamadas antes (10 de teste e 1 da CLI no código) e 16 depois.
- `node test/run.js < /dev/null` em segundo plano até o fim: tests 558, pass 550, fail 0, skipped 8, exit=0; `✔ T-307: encerrar so aceita aberta, aceita e em_tarefa, e so do revisor-integrador`.

**Ataque 1 — a lease readquirida por `acquireLease` direto: não contorna guarda, é caminho sem registro.** Eventos 11 e 12 (`sed` nos `.md`): `reivindicada → executando` às 21:20:01 com `ator: executor-t307`, 10 min depois da devolução (21:09:53); o TTL de claim é `CLAIM_TTL_MS = 5 min` (`tarefas.js:30`). `acquireLease` (`lease.js:120-145`) recusa com `LOCK_BUSY` enquanto há lease viva e só apaga a expirada (`reapExpired`), então a exclusão mútua se mantém. A entrada em `executando` passa por `requireClaimLease` (`tarefas.js:486-490`), que confere só token e expiração, e por `exigirSeparacao`, que é por `--ator` e não depende da lease: o executor é o mesmo da entrega, sem violação. `FLUXO.md` §2 (linhas 48-49 da tabela, faixas 5 e 6) manda "readquira e retome" sem dizer como; a CLI não tem comando para isso (`reivindicada → reivindicada` é `INVALID_TRANSITION`, relato do executor). Portanto não é achado bloqueante. **Menor:** o `owner` e o `ttlMs` da lease readquirida são livres (não vi o valor usado: a lease foi liberada na entrega, `tarefas.js:1519`) e nenhum evento registra a readquirição; é lacuna de ferramenta (`OP-935/937` já a cobrem em parte), não violação.

**Ataque 2 — quórum: não exigido para estes diffs.** `ARQUIVOS_N3` (`catraca-normativa.js:64-71`) tem 6 arquivos e nenhum é `oportunidades.md`, `revisor-integrador.md` ou `oportunidades.js`; logo, nível 2 (`NIVEIS[2]`, quórum 3 rótulos, "rito já cobrado por tarefas.js", linhas 55-58). `exigirQuorumNivel3` (`tarefas.js:909-922`) só dispara em `status === "concluida"` e só se `arquivosNivel3Tocados` achar arquivo de N3. `node research/ferramentas/catraca-normativa.js quorum --id T-307 --root .` dá `rotulos=3 [critico-t307 | executor-t307 | integrador-t307]`, `linhagens com papel=2 [critico | executor]`, `NAO ATINGIDO`: é a régua de N3, que ainda não cobra T-307, e a linha do integrador só nasce quando ele assinar. Com `--root research/tarefas` o subcomando devolve 0 rótulos (raiz errada), o que explica a leitura divergente de quem o rodar assim. Os diffs não exigem quórum que ainda não exista.

**Ataque 4 — os diffs de texto implementam a Decisão (leitura C) e não enfraquecem nada.** Comparei `git diff` do clone com a `## Decisão` da OP-1018 (itens 1-4 da "leitura C que a T-307 implementa"): origens `{aberta, aceita, em_tarefa}`; `sem_desfecho` e `recusada` sem aresta; `--papel revisor-integrador` exigido; §5 e papel §1 reescritos com as três provas nas duas origens. Conservados no texto: as três provas, "não vale para tarefa derivada em curso", "não vale por leitura", e "Não cria `aceita → recusada`". Não há diff em `AGENTS.md` (`git diff --stat`), então §2.5 não é tocada; encerrar OP não é promoção canônica. **Menor:** `revisor-integrador.md` mantém a expressão "Fora da origem" para o caso `aberta`/`aceita`, correta, mas o título do bloco ficou longo; não altera sentido.

**Ataque 5 — a guarda de papel compara texto cru e é falsificável.** `oportunidades.js` (diff): `if (papel !== PAPEL_QUE_ENCERRA) throw`, igualdade estrita de string, sensível a caixa, sem autenticação; qualquer ator que digite `--papel revisor-integrador` passa, e o histórico grava o rótulo declarado. É o mesmo limite da guarda de papel já existente em `sem-desfecho`/(d): impede o erro por omissão (o `sistema` silencioso de antes) e deixa registrada a afirmação, não a prova de identidade. Aceitável, **desde que o texto não a venda como controle de acesso**. **Menor:** a frase "a ferramenta recusa outro `--papel`" em `revisor-integrador.md` e `oportunidades.md` §5 é verdadeira mas pode ser lida como garantia; conserto de uma linha: "o `--papel` é rótulo declarado e a ferramenta não autentica quem o escreve; a separação de atores continua do rito (`tarefas.js`)".

**Ataque 6 — os 10 erros de sidecar são do clone, não dos diffs.** `node research/ferramentas/validar.js` no clone com os diffs: `FALHOU (10 erro(s))`, todos `fontes-t225/openai-math/integral/*.layout.txt: copia de fonte externa mudou de bytes`; `core.autocrlf` é `true` no repositório real e no clone, e o clone regrava `.layout.txt` com fins de linha diferentes. No repositório real, o mesmo comando: `[RESEARCH] PASSOU: 9483 documentos…, 4 aviso(s)`, exit 0. Nenhum erro cita os quatro arquivos dos diffs; os avisos de digest de `oportunidades.md` e `revisor-integrador.md` são os esperados antes do histórico do integrador.

**Outras conferências.** `grep -rn -E "oportunidades\.js encerrar" research/governanca research/schemas --include=*.md` (fora de `.log.md`, `DEC-007` e do papel do integrador): só `DEC-009:349`, que cita o `--motivo` e não manda outro papel usar o comando. Colisão com `DEC-007` em `em_tarefa`: declarada pelo executor, e eu a julgo inexistente — o item 10 do papel já põe o ato nas mãos do integrador.

**Propostas das quatro OPs.** Nota datada citando `RC-T-307`, `OP-1000` à parte (critério de morte disparado, rótulo é decisão de norma), `OP-1010` com reconferência do critério por comando próprio, sem `aceita` retroativa: concordo com a tabela de `resultado.md` §5. Não executei nada nas OPs.

**Desvios da etapa 0 para o integrador** (declarados em `resultado.md` §0; conferíveis em `manifesto-montagem.md`): `build` antes de `montando_contexto`, `tarefa_sha256` atualizado à mão, exclusão de `propriedade.md`, 23 dependências em bloco, readquirição de lease fora da CLI, arquivo avulso criado e removido na raiz. Nenhum altera o mérito.
