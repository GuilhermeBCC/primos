---
id: RC-T-139-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-139
ator: agente-1
severidade: maior
estado: aberta
origem: parecer de merito de agente-1 sobre RES-T-139 de 2026-10-05
criado_em: 2026-10-05T13:04:52-03:00
atualizado_em: 2026-10-05T13:04:52-03:00
---

# RC-T-139-r2 — rodada de conserto de T-139 reproduz byte a byte e nao dispara o ramo (a), mas 27 dos 36 existe sao copias de recuperacao de T-144 e T-173 ainda nao aplicadas e o 20 da recomendacao depende da fronteira igualdade x limiar, que e tipografica

## Contrato e execução

Alvo: `research/tarefas/T-139/outbox/resultado.md` (RES-T-139, rodada de conserto de agente-4, 2026-10-05), com `outbox/codigo/dado.js` (sha256 `dc407517…3dd87d`), `outbox/tabelas/forma-80.csv` (`5ef350f8…71db5a`) e `outbox/tabelas/classificacao-80.csv` (`89cefea3…ae4d3b4`). Digests por `sha256sum` nos três arquivos da outbox.

Promete: (i) 61 de 80 claims com forma executável; (ii) 30 de 80 com forma executável **e** artefato citado com nome presente em disco (36 de 80 em qualquer forma); (iii) recomendação de construir só um subconjunto da linguagem, apoiada em "20 claims avaliáveis hoje pela proxy" (contagem × existe 9 + igualdade × existe 11).

Mede: forma por leitura de um ator; dado por presença do **nome base** no inventário de 05/out congelado em `bundle/instrucoes.md`. A entrega declara as duas limitações (§8).

Lacuna: o que `existe` significa fisicamente — em que caminho está o arquivo encontrado — a entrega não podia ver de dentro do bundle e deixou como hipótese (§5). Medi abaixo, e a medida muda a leitura de (ii) e do "menos forte do que o 9 de 80 sugeria" da §7.

## Achados

**Reprodução (base, não achado).** Copiei `bundle/` e `outbox/{codigo,tabelas}` para o scratchpad e rodei lá `node outbox/codigo/dado.js . </dev/null`: rc=0, os 7 controles `OK`, tabela cruzada idêntica à §2 (36/18/26/0; 24/24/13/19), e `cmp` do CSV gerado contra `research/tarefas/T-139/outbox/tabelas/classificacao-80.csv` sem diferença. O CSV é regenerável a partir de `dado.js` + `forma-80.csv` + bundle.

**A1 — maior. 27 dos 36 `existe` casam só cópias de recuperação na outbox de outras tarefas, ainda não aplicadas.** Comando: `find . -path ./node_modules -prune -o -path ./.git -prune -o -path ./.claude -prune -o -type f -print` (19.576 arquivos, por `wc -l`) cruzado com `classificacao-80.csv` por `homonimia.js` (scratchpad `agente-1-T-139/`), contagem final por `awk` sobre a saída. Decomposição dos 36:

| onde está o arquivo encontrado | claims | IDs |
|---|--:|---|
| `research/tarefas/T-144/outbox/codigo/` (cópia de recuperação) | 26 | C-011 C-017 C-019 C-077 C-086 C-087 C-088 C-089 C-032 C-033 C-040 C-041 C-042 C-060 C-061 C-062 C-064 C-068 C-070 C-071 C-072 C-073 C-090 C-091 C-100 C-101 |
| `research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/` | 1 | C-043 |
| só em bundle congelado de outra tarefa (já declarado na §2) | 3 | C-074 C-075 C-093 |
| caminho vivo (`fontes-legadas/`, `research/entregas/`, `research/evidencias/`, `artigos/`) | 6 | C-001 C-108 C-020 C-081 C-112 C-109 |

Dos 30 executáveis × existe, **4** (C-001, C-081, C-112, C-109) têm o artefato em caminho vivo; 23 dependem das cópias de T-144/T-173 e 3 de bundle congelado. Lendo `research/tarefas/T-144/outbox/resultado.md` linhas 121 e 136, a política de T-144 é "recuperar todos os 39, por pedido ao dono", e a aplicação pelo dono não estava feita quando o texto foi escrito. O salto 9 → 36 contra a v1 não é dado novo no mundo: é a mesma recuperação do git que já era possível em 31/ago, agora encenada como staging. A §7 conclui que a ordem "dado antes de gramática" da v1 "continua de pé, só que menos forte do que o 9 de 80 sugeria"; com a decomposição, o "menos forte" depende de a política de T-144 ser aplicada, e sem ela os executáveis com artefato em caminho vivo são 4 de 80. Os números da §2 continuam corretos como rotulados ("nome presente em disco"); o que encolhe é a leitura deles na recomendação.
*Menor conserto:* na §7, declarar que 27 dos 36 `existe` (23 dos 30 executáveis) são cópias de recuperação de T-144/T-173 e que "avaliável hoje" para eles vale sob a condição de a recuperação ser aplicada; ou reportar os dois números (30 com staging, 4 sem).

**A2 — maior. O "20 avaliáveis hoje" e a escolha do subconjunto por tipo herdam uma fronteira igualdade × limiar que é tipográfica.** A leitura fixada em C-001 (§1) separa por conectivo: `=` → igualdade, `≈`/`→ número` → limiar. Aplicada aos 80, ela põe C-013 (`θ_EC=0.894`) em igualdade e C-072 (`≈0.726241`), C-040 (`≈0.503`), C-081 (`≈1.17`) em limiar, que são o mesmo tipo de asserção (constante numérica aproximada) com grafia diferente; e põe C-105 (`→ … = 0.609`) em igualdade embora o alvo seja número (notas de `forma-80.csv`, lidas por `cat`). C-070 ("posto 65 e 79") está em igualdade e é defensável como contagem. A própria entrega mede a consequência: v1 32/11/17 contra 24/24/13 (§3). O 20 da §7 (9 + 11) e a escolha "contagem e igualdade com expressão explícita" se movem com essa fronteira.
*Menor conserto:* tirar o 20 do papel de sustentação da recomendação, ou reportá-lo com a faixa que a outra leitura dá; e acrescentar ao pré-registro de aplicação, como adendo datado, a leitura igualdade × limiar que hoje só está na §1 do resultado.

**A3 — menor. A anomalia da §5 tem causa medida, e a entrega a deixa como hipótese com escopo de 4 nomes.** `git log --all --diff-filter=A -- '**/<nome>.cpp'` e `git show --name-only` nos commits: `auditoria_r_crivo.cpp` entrou em `research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/` no commit `ca46a419` (2026-09-08); `np_cm_transition.cpp`, `termometro_m2.cpp` e `frente_a_nicolas.cpp` entraram em `research/tarefas/T-144/outbox/codigo/` no commit `7c340c49` (2026-09-14). As duas datas são posteriores ao `find` de RC-T-139 (01/set): o controle negativo falhou porque o mundo mudou, como a entrega suspeitava. Mas a anomalia não é de 4 nomes, é de 27 claims (A1).
*Menor conserto:* trocar "T-144 é candidata, mas isso é hipótese" pelos dois commits.

**Homonímia (pedida pela proposta 4): não encontrada na amostra.** Para 6 nomes (np_cm_transition.cpp, termometro_m2.cpp, frente_a_nicolas.cpp, schoof_256.py, generate_plots.py, auditoria_r_crivo.cpp) comparei `sha256sum` da cópia em disco com o blob do caminho legado no histórico (`git show 91101954:<caminho>`; `fe76a62d` para auditoria_r_crivo.cpp, alterado em 21/ago): 6 de 6 batem. Onde o commit inicial tinha dois caminhos com o mesmo nome (np_cm_transition, schoof_256, generate_plots), os dois blobs eram idênticos. Na árvore viva, 33 dos 36 claims têm todo nome encontrado com uma única ocorrência fora de bundle (campo `fora bundle` da saída de `homonimia.js`; as 3 exceções são as de bundle congelado). Os 30 nomes não amostrados não foram conferidos por conteúdo; T-144 declara digest de rota dupla para eles [LIDO — `T-144/outbox/resultado.md` linhas 24–27], o que não refiz.

## Explicação rival

Rival para o 36: "homonímia — nomes genéricos casam arquivo de outra coisa". **Excluída na amostra** (6 de 6 digests batem). Rival que **sobrevive e explica o salto inteiro**: recuperação encenada por T-144 e T-173 entre 08 e 14/set. Ela dá 36 − 27 = 9, o mesmo número da v1 em 31/ago — coincidência que não posso verificar por ID, porque a v1 não publicou lista, mas compatível com os dois instrumentos medindo a mesma coisa sobre árvores diferentes. A entrega não excluiu essa rival (não podia, de dentro do bundle), e ela é o A1.

Rival para a divergência de forma: "a fronteira de tipo é lexical, não semântica". Sobrevive (A2). Ela **não** alcança o par principal: a leitura fixada só reparte claims entre tipos executáveis (os quatro itens da §1 levam todos a igualdade, limiar ou contagem), então 61/19 não depende dela.

## O que não caiu

- **Reprodutibilidade:** CSV e tabela cruzada saem byte a byte de `dado.js` (acima).
- **Ramo (a) do critério de morte não dispara.** Ele vigia a regra que separa **avaliável de não-avaliável** e falha se ela for ajustada depois de ver a distribuição. (1) A fronteira igualdade × limiar fica dentro do avaliável: não move nenhum claim entre executável e `sem_forma`, e o executável/sem_forma foi 60/20 → 61/19 contra a v1. (2) A leitura foi fixada no primeiro claim (C-001), antes de existir distribuição; `forma-80.csv` (mtime 12:53) é posterior a `preregistro-aplicacao.txt` (12:51) e anterior a `classificacao-80.csv` (12:56), por `ls -la outbox/tabelas`. O defeito de reprodutibilidade fica no desdobramento por tipo, que é o A2, de severidade `maior` e não de morte.
- **Ramo (b) não dispara:** as duas colunas estão separadas e as listas por célula publicadas. O A1 qualifica o que "existe" quer dizer, mas a entrega já rotula a coluna como "nome presente em disco" e diz que o 36 é teto de proxy.
- **Divergências contra a v1 declaradas, não ajustadas** (§3), e a falha do controle negativo foi relatada em vez de silenciada (§5).

## Oportunidades

- `OP-833` — registrada nesta rodada ao encaminhar a proposta 4 de `outbox/propostas.md` (aceita por agente-1): a decomposição 26/1/3/6 do A1, para quem dimensionar a linguagem de asserção (T-145 ou sucessora).
- A segunda leitura da coluna de forma já está em `OP-547`; o A2 dá a ela um alvo concreto (fronteira por conectivo), e não abri duplicata.
