---
tipo_documento: operacao.resultado_tarefa
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-311
executor: cientifico-T311-s1
criado_em: 2026-11-28
---

# T-311 — resultado: a faixa `falhou`/`cancelada` de `DEC-006` §6b (OP-670)

Estado de execução: **passou**, com uma ressalva que é a do critério de morte (d): três das quatro OPs presas foram movidas, e `OP-1020` espera o ato do `revisor-integrador` (§5). Rigor: R2 (regra decidida a partir de medição sobre os 71 eventos terminais do repositório, teste de regressão que reprova a versão antiga). Não é decisão do dono, nem promoção de claim, nem integração: a conformidade é de outro ator.

Afirmação sobre o repositório nomeia o comando (`AGENTS.md` §2.10). Motor das varreduras de texto: `node research/ferramentas/busca-literal.js` com `rg-harness`, ripgrep 14.1.1; paridade bidirecional não aferida. O controle positivo de uma das buscas (`BUSCA_ABORTOU` em `busca-literal.js`) **falhou** e a ferramenta recusou o zero; não uso essa busca como ausência.

## 0. Desvios declarados

1. **O repositório mudou durante a execução, por outro ator.** Os commits `eda3f05e` e `5849118b` (autocommits das 14:49 e 14:51) trazem a consolidação de `DEC-013` (34 arquivos de governança em `AGENTS.md`, `FLUXO.md` e `DECISOES.md`), uma reescrita de `AGENTS.md` e mudanças em `catraca-normativa.js`, `validar.js` e `tarefas.js`. Nada disso é desta tarefa. Consequência: `FLUXO.md` §7 passou a dizer que a faixa "segue sem decisão", e eu o atualizei; `DECISOES.md` não tinha `.log.md` e criei o dele.
2. **Esta tarefa editou arquivos no lugar**, por ordem direta do arquiteto (e não entregou diffs como `T-309`), porque o item 5 pede aplicar a regra a quatro OPs reais.
3. **Montagem**: `operacao.test.js` (440636 B na montagem; 440819 B hoje, `wc -c`, depois da minha edição) e `tarefas.js` (117264 B na montagem; 117221 B hoje, por edição do outro ator) ficaram em `Exclusões` do manifesto por estourarem o teto; li só os trechos citados. `totalBytes` do bundle: 880446 de 1000000.

## 1. O que se mediu, e com qual comando

`node research/tarefas/T-311/outbox/codigo/medir-faixa.js` (lê `readTask` de toda tarefa terminal):

| grandeza | valor |
|---|---:|
| tarefas terminais `falhou` + `cancelada` | 71 (33 + 38) |
| `falhou` com `por_criterio_de_morte: sim` / só com `oportunidade` / ambos | 31 / 2 / 0 |
| `falhou` vindo de `em_conformidade` / de `em_revisao` | 25 / 8 |
| `cancelada` vinda de `bloqueada` / `criada` / `em_revisao` | 32 / 5 / 1 |
| `cancelada` cujo **evento terminal** traz `oportunidade` | **0 de 38** |

**Correção ao enunciado do planejador.** A tarefa dizia que o evento de `OP-598 → T-150` e `OP-694 → T-179` "traz `oportunidade: OP-606`/`OP-758`". Lendo os arquivos: o campo está no evento de **bloqueio** (`T-150/eventos/000009`, `T-179/eventos/000006`); o de cancelamento (`000010` e `000007`) não o tem. Nos dois casos ele é a causa do bloqueio, e a regra e o código tratam-no assim (o comentário de `tarefasVinculadasA` em `tarefas.js` já dizia isto).

**A guarda de duplicata, remedida** (`node research/tarefas/T-311/outbox/codigo/medir-guarda.js` e, chamando `planejar.triar` de verdade, `outbox/codigo/guarda-triar.js`, 2026-11-28): dos 66 pares `Encaminhada para T-NNN` com tarefa existente, o título da tarefa cita o id da OP em **30** (`medir-guarda.js`: `titulo_cita_a_OP: 30`), e `triar` dispara em **33** (30 apontando a tarefa certa, 32 delas com tarefa terminal, ou seja, a guarda também barraria uma OP devolvida a `aceita`); nos **quatro casos presos** e em `OP-018` ela **não dispara** (saída de `guarda-triar.js`, campo `guarda_dispara_nos_casos_reais`: `false` nos cinco); `tarefasVinculadasA` acha tarefa para **0 de 67** OPs. **Erro meu, corrigido:** a primeira medição que fiz deu "0 de 66" e foi publicada por uns minutos em quatro textos; vinha de um script de shell em que a barra de `\\b` colapsou para um caractere de controle (a armadilha de `AGENTS.md` §2.10 e da memória do projeto sobre `node -e`). Os textos foram corrigidos e cada um recebeu entrada de histórico de correção. Conclusão que sobrevive: a guarda **cobre metade dos pares e nenhum dos quatro presos**, então `aceita`/`aberta` ainda reabriram o laço para eles — mas o argumento já não é "cega em todos".

## 2. A regra, por caso (texto em `FLUXO.md` §7; fundamento também na seção DEC-006 de `DECISOES.md` e no item 10 do papel do integrador)

| caso | evento real | destino da OP | quem aplica |
|---|---|---|---|
| (iii) `cancelada` | `OP-598 → T-150`, `OP-694 → T-179` | `sem_desfecho` | `revisor-integrador`, rodada própria (o `diretor` cancela e a tarefa nunca passa por ele) |
| (ii) `falhou` com `--oportunidade` | `OP-018 → T-032` (`oportunidade: OP-027`, sem critério de morte) | `sem_desfecho` | `revisor-integrador`, rodada própria |
| (i) `falhou` por critério de morte, gatilho **difere** do da OP | `OP-681 → T-176` | `sem_desfecho` | idem |
| (i) idem, gatilho **coincide** | `OP-1020 → T-310` | `encerrada`, por `encerrar` (artefato + 3 provas) | `revisor-integrador` |

Por quê, caso a caso:

- **Por que `sem_desfecho`** e não outro: `encerrada` exige o artefato que **resolveu** (`DEC-006` §2; `oportunidade.schema.md` linha 47) e em (ii), (iii) e (i)-difere nada resolveu; `aceita`/`aberta` reabrem o laço de recriação (§1); `recusada` é decisão do planejador sobre OP não trabalhada e não tem aresta desde `em_tarefa`. `sem_desfecho` afirma só o que é verdade nos três: nada resolveu, não há tarefa a caminho.
- **(i) se divide em dois**, como o planejador avisou. `T-310` copia **literalmente** o critério de `OP-1020` (`grep` do campo `criterio_de_morte` de `T-310/tarefa.md` contra a seção `## Critério de morte` da OP: mesmo texto), e o gatilho que disparou foi esse; a pergunta da OP foi respondida. `OP-681` morre por *resposta*, *refutação* ou *duplicata* (`## Critério de morte` da OP); `T-176` morreu pelo gatilho 3 do critério **dela** (não existir verificação executável que reprove afrouxamento), que não é nenhuma das três. Mesmo `falhou por critério de morte`, duas respostas diferentes. O que separa é o **gatilho que disparou**, não o critério que a tarefa herdou.
- **Em dúvida, `difere` — com a justificativa corrigida na devolução.** A versão anterior dizia que `sem_desfecho` é reversível por ato explícito: **falso**. `grep -n "ORIGENS_QUE_ENCERRAM = " research/ferramentas/oportunidades.js` devolve a linha 372, `new Set(["aberta", "aceita", "em_tarefa"])`, e `encerrar` recusa a origem `sem_desfecho`; `aceitar` só sai de `aberta` (`OP-1028` registra a falta de saída). Reavaliada com isso, a regra **continua certa, por outro motivo**: nenhum dos dois erros se desfaz (nem `encerrada` volta), então a escolha é epistêmica — `encerrada` **afirma** que algo resolveu a pergunta e ainda derruba a causa de bloqueio de tarefa presa a ela, e afirmar resolução sem prova é o que `AGENTS.md` §2.2 proíbe; `sem_desfecho` só nega resolução. O custo de `difere` errado é uma OP parada e visível na retrospectiva até a saída existir, e fica declarado nos três lugares. Dúvida que o parecer e o evento resolvem se resolve lendo, não declarando.
- **Quem aplica**: o item 10 do papel só cobria `concluida`. `falhou` sai de `em_revisao` em 8 de 33 casos (o integrador nunca viu a tarefa) e `cancelada` nunca passa por ele; por isso a regra diz "rodada própria, depois da transição", como `encerrar` de OP `aberta`/`aceita` já diz.
- **Não contradiz `DEC-006` §2, §6b nem a linha 47**: nenhuma OP vai a `encerrada` sem artefato; o parágrafo de 2026-09-07 foi preservado e recebeu nota datada.

## 3. O que mudou

| arquivo | nível pela catraca | mudança |
|---|---|---|
| `research/ferramentas/oportunidades.js` | não-N3 | `marcarSemDesfecho` aceita tarefa terminal; `falhou` por critério exige `--criterio-da-op`; `coincide` recusa e aponta `encerrar`; recusa `--id` que apareça como causa/achado nos eventos sem ser o vínculo de `tarefa.criada`; texto do histórico nomeia o estado e o caso |
| `research/testes/oportunidades-faixa-falhou-cancelada.test.js` (novo, registrado em `test/run.js`) | não-N3 | 6 testes |
| `research/testes/operacao.test.js` | não-N3 | a asserção que recusava `cancelada` agora recusa tarefa viva |
| `research/governanca/protocolos/oportunidades.md` | — | **apagado** (`git rm`) na devolução: o §5 foi fundido em `FLUXO.md` §7 (DEC-013) |
| `research/governanca/papeis/revisor-integrador.md` | não-N3 | item 10, parágrafo do comando, bloco da faixa, e o limite que deixou de valer |
| `research/governanca/DEC-006-...md` | — | **apagado** (`git rm`) na devolução: a nota datada foi para a seção DEC-006 de `DECISOES.md`; o texto de 2026-09-07 está no commit `348f3182` |
| `research/governanca/FLUXO.md` §7, `DECISOES.md` (seção DEC-006 e nota de contagem de DEC-013), `papeis/revisor-integrador.md`, `papeis/planejador.md`, `schemas/oportunidade.schema.md`, `_templates/oportunidade.md`, `oportunidades.js`, `tarefas.js`, `evidencias/oportunidade-em-tarefa-sem-desfecho.js`, três benchmarks, `operacao.test.js` | não-N3 | regra e fundamento fundidos; referências aos dois arquivos apagados trocadas por `FLUXO.md` §7 |

Nível: `node -e "const c=require('./research/ferramentas/catraca-normativa.js'); ..."` sobre `ARQUIVOS_N3` e `ARQUIVOS_ANCORADOS`: nenhum dos arquivos acima está em qualquer das duas listas. Hoje `ARQUIVOS_N3` tem **4** arquivos (`AGENTS.md`, `catraca-normativa.js`, `validar.js`, `catraca-normativa.test.js`); `escalada-ao-dono.md` e `DEC-009` **saíram** da lista pela mudança do outro ator (não por esta tarefa). `arquivosNivel3Tocados(raiz, "2026-11-28T17:30:00.000Z")` devolve `AGENTS.md`, `catraca-normativa.test.js`, `catraca-normativa.js`, `tarefas.js`, todos tocados pelo outro ator; esta tarefa não editou nenhum. Sem estado novo (`validar.js` intocado).

**Z-111 parte (2):** `FLUXO.md` §7 e a seção DEC-006 de `DECISOES.md` apontam `DEC-009` §4 e resolvem a parte (2) para esses textos (os dois arquivos que ela nomeava foram apagados). Falta o terceiro texto que a Z-111 nomeia, a Decisão de `OP-670` (proposta em `propostas.md`). `AGENTS.md` (parte 1) não foi tocado.

## 4. Teste de regressão: reprova a versão antiga?

`git show 9527a087:research/ferramentas/oportunidades.js` tem `sha256 ea8a1acf0d4a…` (igual ao arquivo antes desta tarefa). Rodei o teste novo contra esse arquivo (variável `OPORTUNIDADES_JS_SOB_TESTE`): **4 de 6 reprovam** (as quatro que exercitam a faixa; a mensagem real: *"T-9101 esta 'cancelada', e este comando so trata 'concluida'…"*). Os 2 que passam são `concluida` (regra inalterada) e a que lê o texto da norma, que independe do módulo. Contra o arquivo novo: **6 de 6 passam**. Critério de morte (b): não disparou.

`npm test`: **antes** 560 testes, 552 passam, 0 falham, 8 pulados (saída em `exit=0`); **depois** 566 testes, 557 passam, **1 falha**, 8 pulados. A falha é `research/testes/nucleo.test.js:236` ("a secao 4 tem de existir em AGENTS.md"), causada pela reescrita de `AGENTS.md` pelo outro ator (desvio 1). Os 6 testes novos passam, o teste de `sem_desfecho` de `operacao.test.js` (que editei) passa.

## 5. Aplicação às quatro OPs presas

Estado da OP e da tarefa relidos antes de cada ato (`grep estado:` na OP, `estado_operacional` na tarefa):

| OP | tarefa | antes | depois | por |
|---|---|---|---|---|
| `OP-681` | `T-176` (`falhou`, critério) | `em_tarefa` | `sem_desfecho` | `sem-desfecho --criterio-da-op difere --papel agente-cientifico` |
| `OP-598` | `T-150` (`cancelada`) | `em_tarefa` | `sem_desfecho` | idem, sem declaração |
| `OP-694` | `T-179` (`cancelada`) | `em_tarefa` | `sem_desfecho` | idem |
| `OP-1020` | `T-310` (`falhou`, critério) | `em_tarefa` | **`em_tarefa` (pendente)** | ver abaixo |

Cada movida tem entrada `oportunidades.js sem-desfecho` no `.log.md` nomeando a tarefa e o caso. `--papel agente-cientifico` é verdade: o ato é aplicação retroativa da regra por esta tarefa, e o papel `revisor-integrador` é o do ato daqui em diante. `OP-681` e `OP-694` ficam visíveis como paradas e **não** foram encerradas.

**`OP-1020` — pendente por separação de papéis, e é a ressalva de (d).** A regra a manda a `encerrada` (§2, `coincide`); `oportunidades.js encerrar` aceita só `--papel revisor-integrador` e exige que o encerrador reconfira o critério no ato. Pôr esse rótulo seria declarar um papel que a esta tarefa não pertence, e `encerrada` não se desfaz por comando. O integrador de `T-311` aplica, depois de ler `RC-T-310` e `T-310/outbox/resultado.md` §6:

```
node research/ferramentas/oportunidades.js encerrar --id OP-1020 \
  --artefato research/tarefas/T-310/outbox/resultado.md --papel revisor-integrador \
  --motivo "<seu ator>: <comando que reconfere o criterio da OP-1020 e a saida>; artefato produzido por cientifico-T310-s1"
```

O recheque que a reconferência pode usar como roteiro (não é prova): `sed -n 110,118p research/tarefas/T-310/outbox/resultado.md`. **Nuance a conferir:** o executor de `T-310` classificou `passou` (leu o enunciado (e) como "toca como contexto"); o `falhou` veio da leitura do crítico (`RC-T-310`), aceita no evento 9. O `coincide` repousa nessa leitura; se o integrador não a aceitar, vale `difere` e `sem-desfecho`.

## 6. Critério de morte de `T-311`

- (a) **não disparou.** Nenhum caso manda OP a `encerrada` sem artefato; `OP-1020` só vai por `encerrar`, que exige `--artefato`;
- (b) **não disparou** (§4);
- (c) `node research/ferramentas/validar.js` **PASSOU** (9509 documentos na última execução, 3 avisos, todos de arquivos de outros atores) depois de eu criar `DECISOES.log.md` e registrar as correções de histórico; `node research/ferramentas/catraca-normativa.js` **PASSOU** (22 âncoras em 4 arquivos) na última execução, depois de uma execução anterior que **reprovou** por âncora de `AGENTS.md` §2.5 que o outro ator removeu e depois restaurou. Nenhuma âncora foi removida por esta tarefa; não editei `AGENTS.md`, `escalada-ao-dono.md` nem `DEC-009`;
- (d) **dispara em 1 de 4**: `OP-1020` continua `em_tarefa` com a tarefa terminal até o integrador aplicar o `encerrar` acima. Decisão do arquiteto: aceitar essa ressalva (o ato é do integrador, e é o resultado correto da própria regra), ou ordenar o integrador de `T-311` a fazê-lo na conformidade.

## 7. Limites do que afirmo

- Não li o corpo dos papers de `OP-1020`; o `coincide` é leitura do critério de morte (texto idêntico) e do evento 9 de `T-310`.
- `--criterio-da-op` é rótulo declarado: a ferramenta não compara os textos. Um integrador que declare `difere` sem ter comparado erra para o lado seguro.
- `sem_desfecho` **não tem comando de saída** (lendo `ORIGENS_QUE_ENCERRAM` e `retrospectiva.js` 1025-1031): a regra manda mais OPs para ele, e isso é o defeito registrado em `propostas.md`.
- Não afirmo que `OP-598` esteja irresolvida: a norma de ausência (`AGENTS.md` §2.10) e `busca-literal.js` existem e podem tê-la resolvido; `sem_desfecho` diz só que `T-150` não a resolveu. Um integrador que reconfira os critérios 1 a 3 da OP e os ache satisfeitos não tem comando para encerrá-la hoje.

## 8. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim, uma.** Estrutura: *rótulo de entidade-origem depois que o trabalho derivado termina sem resolvê-la — o rótulo certo depende de a pergunta da origem ter sido respondida, e não de como o derivado terminou.* Frente candidata: `lab` com tarefa derivada `falhou`/`cancelada` (o lab fica "ativo" mentindo). Custo de testar: medir, por script do mesmo molde de `medir-faixa.js`, labs com todas as tarefas terminais. Risco de falsa analogia: o lab é frente de pesquisa com várias tarefas, não 1:1 como OP→tarefa.

## 9. Como regenerar

```
node research/tarefas/T-311/outbox/codigo/medir-faixa.js
node research/tarefas/T-311/outbox/codigo/medir-guarda.js
node research/tarefas/T-311/outbox/codigo/guarda-triar.js
node --test research/testes/oportunidades-faixa-falhou-cancelada.test.js
git show 9527a087:research/ferramentas/oportunidades.js > research/ferramentas/__antigo.tmp.js
OPORTUNIDADES_JS_SOB_TESTE=research/ferramentas/__antigo.tmp.js node --test research/testes/oportunidades-faixa-falhou-cancelada.test.js
rm research/ferramentas/__antigo.tmp.js
```

## 10. Propostas

`outbox/propostas.md`: (1) defeito, `sem_desfecho` sem comando de saída e retrospectiva que sugere atos recusados; (2) registro, nota na Decisão de `OP-670` (terceiro texto de Z-111 parte 2).

## 11. Devolução formal de integrador-T311-s1 — o que mudou

- **(A)** a justificativa de "em dúvida, `difere`" foi corrigida em `FLUXO.md` §7, no item 10 do papel do integrador, na seção DEC-006 de `DECISOES.md` e na §2 acima (a frase "reversível" saiu de todos; `grep -n "reversível" research/governanca/FLUXO.md research/governanca/papeis/revisor-integrador.md` não a acha mais ligada a `sem_desfecho`). A regra se mantém, pelo motivo epistêmico acima, com o custo declarado.
- **(B)** o fundamento por caso e a nota de DEC-006 foram fundidos em `FLUXO.md` §7, na seção DEC-006 de `DECISOES.md` e no papel do integrador. Referências trocadas (achadas por `grep -rln`): `papeis/planejador.md`, `papeis/revisor-integrador.md`, `oportunidades.js`, `tarefas.js`, `evidencias/oportunidade-em-tarefa-sem-desfecho.js`, `benchmark-busca-contexto.js`, `benchmark-contexto-ponta-a-ponta.js`, `benchmark-rag-complexo.js`, `schemas/oportunidade.schema.md`, `_templates/oportunidade.md`, `operacao.test.js` (regex da recusa de `tarefas.js`) e o teste novo, que agora exige os lugares novos e exige a **ausência** dos dois arquivos. Apagados com `git rm`: `DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md` e `.log.md`, `protocolos/oportunidades.md` e `.log.md`; o motivo está nos históricos de `FLUXO.md`, `DECISOES.md`, `revisor-integrador.md`, `planejador.md`, do schema e do template. Contagem de DEC-013: nota datada em `DECISOES.md` (corrigida na 2ª devolução formal: 25, ver §12). Manifestos de tarefas antigas e bundles congelados continuam citando os caminhos antigos, como registro histórico (`AGENTS.md` §2.4).
- **(C)** estado relido e comando rodado em 2026-11-28: `grep -m1 '^estado:'` dá `sem_desfecho` em OP-681, OP-598 e OP-694 e `em_tarefa` em OP-1020; a tarefa de cada uma está `falhou`/`cancelada`/`cancelada`; o último evento é o terminal; reexecutar `sem-desfecho --id OP-681 ...` devolve "a unica aresta para 'sem_desfecho' sai de 'em_tarefa'" (a aresta única já foi consumida). Fatos citados nos motivos reconferidos: `grep -c MOTOR_DIVERGIU research/ferramentas/busca-literal.js` = 4, T-152 e T-153 `concluida`, OP-606 `recusada`, OP-758 `aceita`. **Papel:** o `--papel agente-cientifico` é verdadeiro e a ferramenta aceita qualquer rótulo em `sem-desfecho`. A reconciliação com "ato do integrador" é escrita na regra (`FLUXO.md` §7 e papel do integrador): os três atos de 2026-11-28 são a **única exceção**, aplicação retroativa pela tarefa que instalou a regra, sujeita à conformidade do integrador dela; daqui em diante o ato é do integrador. Não reconferi os critérios 1 a 3 de OP-598 contra as filhas (limite já declarado), nem a existência de "duplicata viva" de OP-681 (uma das três mortes dela).

## 12. Segunda devolução formal de integrador-T311-s1 — o que mudou

- A nota de 2026-11-28 em DEC-013 item 1 de `DECISOES.md` dizia 27 (25 + 2) remoções; o certo é **25**: `git diff --name-status 348f3182 HEAD -- research/governanca/ | grep ^D | grep -v ".log.md$" | wc -l` dá 25, e DEC-006 e `protocolos/oportunidades.md` já estão entre elas. Só esse número foi trocado, e o trecho foi reescrito sem a soma. Histórico: entrada 6 de `DECISOES.log.md`.
- Reconferido depois da edição: `node research/ferramentas/catraca-normativa.js` PASSOU 28 âncoras; `npm test` 566 testes, 558 pass, 0 fail, 8 skipped; `npm run research:preflight` PASSOU.
