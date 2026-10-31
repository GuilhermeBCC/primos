---
id: OP-963
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: sem_desfecho
origem: T-279 outbox/propostas.md #1, confirmada por critico-T279-s1
criado_em: 2026-10-29
atualizado_em: 2026-10-31
---

# OP-963 — Horas em bloqueada das R05 de T-278 mostram distribuicao assimetrica: separar espera por ator de espera por decisao do dono (T-279)

## Oportunidade

Separando as 40 saidas de R05 por quem a espera aguarda (ator disponivel x decisao do dono x congelamento), a mediana de 114,6 h se decompoe em parte evitavel e parte inevitavel.

## Por que vale

T-279 (`research/tarefas/T-279/outbox/tabelas/horas_r05.tsv`, gerado por `medir_t279.js`): das 40 R05 com saida, mediana 114,646 h, Q1 9,504 h, Q3 490,845 h; 9 de 40 saem em <= 4 h e 17 em >= 168 h (`awk` sobre a coluna 9). A mediana mistura espera que uma aresta lateral atacaria com espera inevitavel; sem separar, ela nao e custo evitavel (RES-T-279 §7). Ao nao fazer, fica sem resposta se R05 e custo real.

## Custo estimado

Um script de leitura sobre os mesmos eventos e `horas_r05.tsv`, mais classificacao do motivo de cada saida; um ciclo. Nao mede conserto.

## Critério de morte

Falha se menos de 20 das 40 saidas puderem ser classificadas sem ambiguidade entre espera por ator e espera por decisao; limiar proposto, o planejador pode ajustar.

REFORMULADO pelo planejador em 2026-10-31 (texto original acima, verbatim; o limiar 20 foi mantido). PRE-REGISTRO: as regras de classificacao e os limiares abaixo sao congelados com sha256 antes da primeira execucao do classificador sobre as 40 saidas, e nao sao ajustados depois. A tarefa so MEDE; nao implementa nem recomenda aresta, e nao altera `tarefas.js`, FLUXO.md nem papeis. Horas = tempo de relogio (parede, UTC) de `horas_r05.tsv` de T-279 (coluna 9). Classes: A = espera por ator (a saida de `bloqueada` e ato de ator do fluxo cujo `motivo` nao cita ordem/decisao do dono nem congelamento), D = espera por decisao do dono (o `motivo` da saida cita ordem, decisao ou destrava do dono), C = congelamento/pausa de pesquisa (o `motivo` cita pausa ou congelamento), N = ambigua (duas classes casam, ou nenhuma). As regras sao literais, sobre o campo `motivo` do evento de saida, no arquivo de regras versionado. A tarefa FALHA (resultado valido, e a resposta e "nao ha custo atacavel que justifique olhar a aresta") se qualquer uma ocorrer: (1) menos de 20 das 40 saidas ficarem em A, D ou C (isto e, 21 ou mais em N); (2) a soma das horas das saidas em A for menor que 25% da soma das horas das saidas em A, D e C (25% e escolha do planejador, pre-registrada: abaixo disso a parcela que uma aresta lateral poderia atacar e minoritaria); (3) o controle positivo falhar: o script, sobre o mesmo snapshot (commit `430d39ebf2efe25b53116d08d2652536352f1f04`), nao reproduzir as 40 saidas e a mediana 114,646 h de `horas_r05.tsv` (tolerancia 0,001 h). Pergunta que a tarefa responde: se a aresta `em_revisao -> devolvida` vale a pena, no sentido restrito de quanto da espera medida por T-279 e espera por ator; a rejeicao de T-274 (X/G = 0.793, relato de RES-T-274 §2) continua de pe e nao e reaberta pela tarefa, que so informa o denominador de custo. Mostrar, no resultado, as horas de A, D e C e a contagem de N, com a lista saida a saida.

## Busca de duplicata

Origem: propostas.md #1 de T-279. Busca de duplicata nao feita pelo integrador alem de listar a fila na criacao; fica para a triagem.

Planejador-OP962-964-s1, 2026-10-31. Motor: `node research/ferramentas/busca-literal.js buscar --termo "espera por ator" --termo "espera por decisao" --termo "OP-963" --termo "evitavel" --em research/oportunidades --ignorar-caso --controle "OP-960::research/oportunidades/OP-960-medir-horas-em-bloqueada-das-42-entradas-r05-de-t-278-e-a-re.md"` (motor `rg-harness`, ripgrep 14.1.1; paridade bidirecional nao aferida). Denominador: 1939 arquivos varridos em `research/oportunidades`, 0 ilegiveis. Controle positivo: OP-960 reencontrada pelo mesmo caminho (e a propria OP-963 reencontrada por "OP-963", 5 hits). Achados fora da propria OP-963 e do log de OP-960 (que cita OP-963 como seguinte): OP-388 (guardas de separacao de `tarefas.js`, "espera por ator elegivel" como estado de espera) e OP-630 (`contexto_pronto` espera singleton), ambas de outro objeto. Segunda varredura sobre `research/tarefas/T-*/tarefa.md` (279 arquivos, 0 ilegiveis, via `--arquivo`; `--em research/tarefas` estourou 120 s e foi abortada): "espera por ator" e "OP-963" com 0 hits, controle "OP-960" reencontrado em `T-279/tarefa.md` (2 hits). Nenhuma duplicata.

Checagem de consistencia do contrato (pergunta 1 do papel), por proxy e nao por classificacao: `node -e` sobre as 40 saidas de `horas_r05.tsv`, contando por regex no `motivo` do evento de saida palavras de dono (`dono|guilherme`) e de ator (`despertar|agente|revisor|critico|executor`), deu `{ n: 40, dono: 10, ordem: 10, ambos: 8, nenhum: 12 }`, isto e, 20 com exatamente uma familia de palavras e 20 ambiguas por esse proxy. O limiar 20 de nao-ambiguas fica portanto na fronteira do proxy: o criterio nao esta satisfeito nem impossivel por construcao. O proxy e grosseiro e nao e a regra da tarefa; o numero nao foi gravado em arquivo e so vale como verificacao de que o criterio pode falhar.

## Decisão

**Aceita pelo planejador em 2026-10-31 por `planejador-OP962-964-s1`.** Encaminhada para `T-280`.

**aceita** — planejador-OP962-964-s1, 2026-10-31, por ordem do dono no chat ("pode seguir com OP-963, OP-964 e OP-962"). Criterio: pesquisa com artefato pronto (classe 3: `horas_r05.tsv`, eventos em `research/tarefas/T-*/eventos` e o snapshot `430d39eb` declarado em RES-T-279 §1), criterio de morte mensuravel, nao duplicata (busca com denominador e controle positivo acima), cabe num ciclo (script de leitura mais regras literais). Motivo: RES-T-279 §7 diz que a mediana de 114,6 h mistura espera atacavel e inevitavel e nao e custo evitavel; sem separar, a pergunta de OP-960 ("R05 e custo real?") fica sem resposta e a rejeicao de T-274 nao tem o denominador que lhe falta. O criterio de morte original tinha so o braco de ambiguidade e foi reformulado nesta triagem (texto original preservado), com a razao A/(A+D+C) e o controle positivo, todos pre-registrados antes de qualquer classificacao. Exigencias: base RES-T-279, RC-T-279, RC-T-279-r2, RES-T-278, RES-T-274, RC-T-274; snapshot declarado; script versionado em `outbox/codigo` que grava so na outbox da propria tarefa; OP-961 vale (nao rodar `classificar_bloqueios_t278.js` na outbox de T-278).
