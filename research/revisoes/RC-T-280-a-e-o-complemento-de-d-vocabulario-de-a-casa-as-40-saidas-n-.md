---
id: RC-T-280
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-280
ator: critico-T280-s1
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-31T19:48:09-03:00
atualizado_em: 2026-10-31T19:48:09-03:00
---

# RC-T-280 — A e o complemento de D: vocabulario de A casa as 40 saidas, N=0 e automatico e L1 nao testa nada

## Contrato e execução

Prometido: separar as 40 saídas de `bloqueada` das R05 em A (espera por ator), D (dono), C (congelamento), N (ambígua), com regras congeladas, e dizer se A ≥ 25 % das horas. Medido: 23 A / 9170,767 h, 17 D / 1417,647 h, C = 0, N = 0, parcela 0,8661.

Reprodução (este parecer). Comando: `node research/tarefas/T-280/outbox/codigo/classificar_saidas_t280.js --commit 430d39eb… --prereg-sha256 3c934162… --horas-tsv …/horas_r05.tsv` SEM `--gravar` (saída em scratchpad, `run.txt`, 44 s, motor node v26.7.0, exit 0): contagem A 23 / D 17 / C 0 / N 0, horas A 9170,76724 e D 1417,64652, parcela 0,86611, controle positivo `passou: true` (40 saídas, mediana 114,64592), `disparou: []`, 3792 eventos lidos. `sha256sum` dos quatro artefatos da outbox bate com RES-T-280 §7 (script 6bae219f…, pré-registro 3c934162…, medida 04853266…, tsv 8fc7fe0e…); `git status` não mostra o script alterando nada fora do que já estava. A medição é reprodutível. O defeito está no que ela mede.

## Achados

**1. (maior) A é o complemento de D por construção; N = 0 é automático e L1 é vácuo.** Comando: `node crit.js` (scratchpad) aplicando a regex de A do pré-registro ao `motivo` normalizado das 40 linhas de `classificacao_t280.tsv`: **as 17 saídas D também casam o vocabulário de A, e as 23 A casam** (40 de 40). Logo o vocabulário de A não discrimina nada e a regra R-N0 (nenhuma classe casa) nunca dispara nestas 40: toda saída de `bloqueada` é um reescopo/reabertura/cancelamento, e o vocabulário positivo foi escolhido lendo 36 de 93 saídas do mesmo estado. Com C = 0, a regra efetiva é "cita a palavra `dono|guilherme|owner` => D; senão => A". O que L2 testa é, portanto, a parcela de horas cujo motivo não contém a palavra "dono" — um fato sobre o texto do motivo, não sobre quem era esperado. O braço L1 ("≥ 21 em N") não podia disparar: RES-T-280 §3 o apresenta como "40 não é menor que 20, não disparou", com a mesma força de um teste que podia falhar. O RES §4-3 admite que A "mede quem encerrou a espera sem citar o dono", mas não diz que a ausência de N é efeito do vocabulário, nem que L1 ficou vácuo. **Menor conserto:** reescopo textual do RES §3/§4: declarar que L1 não discriminou (17/17 D casam A) e que a classe A é residual; nomear a classe "A (saída sem menção ao dono)" na tabela e no título, não "espera por ator".

**2. (maior) Mesmo como residual, "ator disponível" não está medido, e a saída A é quase sempre ato do próprio diretor.** `crit.js`: 14 das 23 A (soma das horas dessas 14: 8.383,3 h de 9.170,8 h, conta manual das horas de `classificacao_t280.tsv`) trazem "diretor" no motivo; os atores de saída em A são agente-1/2/3/5, codex-root, diretor-h, e o motivo diz "diretor reabre/reescopa". A espera em `bloqueada` termina quando o diretor decide reabrir; isso é espera pela vez do diretor (roteamento), que nenhuma aresta lateral `em_revisao -> devolvida` encurtaria por si. O RES reconhece (T-105#17 "carregador que não existe", T-080#18 "circular"), mas deixa a cifra 86,6 % (até 96,6 %) no cabeçalho do §3. **Menor conserto:** mover a ressalva para junto da cifra e dizer que A+D+C descreve quem assinou a saída, não o custo evitável.

**3. (menor) Dois D duvidosos confirmados por mim, direção já declarada pelo executor.** T-080#26 ("parede sem dono") e T-133#28 (menção à decisão do dono sobre outra OP) são A pelo sentido. O executor já os apontou (RES §4-2) e calculou 0,966. Não muda a conclusão; o piso do intervalo é o 0,866 pré-registrado, o teto é 0,966.

**4. (menor) Pré-registro: ordem verificável só por metadado.** `ls -l --time-style=full-iso` (mtime local -03:00): `pre-registro.txt` 19:40:12, script 19:40:55, `medida_t280.json`/`classificacao_t280.tsv` 19:41:51; o único commit da outbox é um autocommit de 19:46:15 que junta tudo. É leitura de metadado: a ordem pré-registro < saídas é coerente com as declarações do RES (22:40:12Z), mas o autocommit não prova que nenhuma execução prévia houve, e o script foi editado 43 s depois do pré-registro (mtime) sem que isso seja explicado. O sha256 do pré-registro vigente é o rodado; a "leitura prévia de 36 das 93" é autodeclaração e não verificável.

## Reclassificação cega (parcial) da amostra

Li o `motivo` completo das 40 (`classificacao_t280.tsv`, coluna 9) com a pergunta "a saída ocorreu porque o dono ordenou, decidiu ou autorizou?". Não fiquei cego às classes do executor (as vi no tsv); a comparação mede discordância de juízo, não independência. Resultado: **A = 25 / D = 15 / C = 0 / N = 0**. Discordo de duas, T-080#26 e T-133#28 (as duas duvidosas já declaradas); concordo com as outras 38, entre elas: "Destravada por ordem do dono" (T-049, T-052#13, T-066, T-076, T-080#10, T-085), "a pedido do dono" (T-055, T-067#10), "autorizado pelo dono" (T-040, T-067#18), "ordem direta do dono" (T-134, T-159, T-227, T-230, T-238). Para ver o que a classificação ainda separa: nenhuma das 23 A cita autorização do dono; os D curtos (12 de 17 em ≤ 24 h) são o rito "dono ordena, arquiteto executa". Os motivos A são todos atos de diretor/agente sob decisão de planejador ou do próprio diretor. Então a separação A/D por citação do dono é real, mas é exatamente isso e nada mais.

## Explicação rival

"86,6 % das horas de `bloqueada` terminam em reabertura pelo diretor sem ordem do dono declarada no motivo" é a descrição mais barata do mesmo resultado, e produz os mesmos números sem exigir "ator ocioso". Foi excluída apenas parcialmente: RES §4-3 a levanta e não a refuta; ela sobrevive.

## O que não caiu

Reprodução exata (contagens, horas, sha256, controle positivo). Pré-registro por sha256 lido e conferido pelo próprio script. Nenhum braço da morte dispara, e a leitura do critério pelo texto da tarefa ("FALHA se (1) ≥ 21 em N, (2) A < 25 %, (3) controle falha") não inclui "braço vazio por construção": o critério de morte NÃO disparou, e eu não o reinterpreto depois do resultado. O RES não afirma custo evitável pela aresta (§6 declara não medido) nem reabre T-274; o texto não excede o medido nesses dois pontos. A afirmação de ausência "C = 0, a regex não perdeu nenhuma" tem motor, escopo e leitura própria (RES §4-1; eu conferi: nenhum motivo cita pausa/congelamento de pesquisa, e os "congel*" são de bundle/outbox).

## Oportunidades

Campo estruturado `encerrado_por`/`causa_da_espera` no evento de saída de `bloqueada` (já proposto pelo executor, PROP oportunidade). Registro por `propor.js confirmar`.

Propostas do executor (`propor.js confirmar`): a oportunidade do campo estruturado foi aceita (OP-965). A tarefa "separar ator disponivel de espera estrutural" foi recusada: sua morte (horas de A com ator diretor/arquiteto ativo em qualquer tarefa >= 25 %) repete o vicio do achado 1 — em janelas de centenas de horas o diretor quase sempre tem algum evento, entao o braco e vacuo por construcao e nao mede ociosidade.
