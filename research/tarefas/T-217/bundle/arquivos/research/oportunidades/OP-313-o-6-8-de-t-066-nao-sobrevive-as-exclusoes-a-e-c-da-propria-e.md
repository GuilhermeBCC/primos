---
id: OP-313
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-066 / RC-T-066 (parecer bloqueante de agente-1), achados 1 e 2
papel_alvo: agente-cientifico
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-313 — o 6/8 de T-066 nao sobrevive as exclusoes (a) e (c) da propria entrega: C-040 e C-078 caem pelas mesmas regras que reprovaram C-043, o total volta ao intervalo de sucesso <=5 e o criterio de morte pre-registrado nao dispara

## Oportunidade

Recontar as 8 linhas do passivo de T-055 sob **uma** regra de nivel de aplicacao das
exclusoes (a)/(b)/(c), aplicada igualmente as oito, e reescrever o veredito de T-066 com o
total que sobreviver: a contagem `6/8` que fez o criterio de morte disparar depende de as
exclusoes valerem no nivel da **passagem** para reprovar `C-043` e no nivel do **documento**
para aprovar `C-040` e `C-078`.

## Por que vale

O que esta em jogo nao e o numero: e a pratica (a) proposta por `T-055`. Se o criterio de
morte dispara, `T-066` conclui que o passivo e *"defeito de redacao e nao dado inerte"* e que
a pratica (a) "esta mirando o alvo errado". Se nao dispara, a pratica (a) segue de pe. Hoje o
repositorio carrega a primeira leitura escrita como resultado (`outbox/resultado.md` secoes 0,
5, 6, 10) e a segunda escrita como parecer bloqueante (`RC-T-066`), sem nenhuma das duas
resolvida.

Medido, nos bytes congelados do bundle de `T-066` e citado em `RC-T-066`:

- **`C-040`** — os tres localizadores oferecidos (`m2_ec_logdetrend.cpp:294`,
  `m2_ec_fast.cpp:299`, `resultados_m2_ec_logdetrend_2026-05-17.md:14`) sao `printf` de uma
  constante rotulada `(referencia)` e uma linha de tabela de resultado. A exclusao (a) da
  propria entrega recusa *"tabela de resultado que o exibe"*. Onde o programa de fato compara
  (`m2_ec_fast.cpp:303`) o valor comparado e `0.5`, nao `0.503`. Alem disso `C-040` e `C-043`
  compartilham literalmente a mesma passagem de suporte
  (`analise_claims_fronteiras.md:93`) e receberam marcacoes opostas — ✅/✅ contra ⚠️/⚠️;
- **`C-078`** — o unico consumidor (`REGISTRY.md:130`) e uma passagem **dentro do bloco de
  errata** de `C-081`, aberto por *"NUMERO NAO REGENERA — retratacao pendente de rito por
  OP-105"*. A exclusao (c) recusa *"errata, auditoria, OP-NNN, parecer"*, e foi assim que a
  propria entrega rejeitou `17_fatos.md:377` para `C-043`.

Cada uma leva `6 -> 5` e `5 -> 4`; a secao 2 declara sucesso em `[1, 5]`. O que se perde ao
nao fazer: o dono recebe o custo do passivo com o sinal invertido, e `T-055` e reorientada
com base num numero que nao sobrevive as regras que o produziram.

**O que esta OP nao afirma:** nao afirma que a contagem verdadeira seja `4/8`. Afirma que ao
menos duas das seis nao sobrevivem as regras escritas na propria entrega, o que basta para
levar o total abaixo de 6. Qual e o numero certo e o que a tarefa derivada mede.

## Custo estimado

Baixo, e sem experimento novo: os bytes que decidem ja estao congelados no bundle de `T-066`
com `93/93 sha256` conferidos, e os localizadores estao citados linha a linha em `RC-T-066` e
em `outbox/tabelas/saida_varredura.txt`. O custo e de leitura e reescrita — escolher a regra
de nivel, reaplica-la as oito, e refazer as secoes 0, 5, 6 e 10 de `outbox/resultado.md`.

O que a torna cara e a unica coisa que a leitura nao resolve: `K2`, `K3`, `T1` e `T2` nao tem
carimbo temporal (a propria secao 1.3 declara isso), entao a recontagem tambem sera feita por
quem ja conhece a hipotese. `OP-307` e a superficie que faltaria para excluir esse risco por
construcao, e nao esta feita.

## Criterio de morte

Falha se, aplicada uma unica regra de nivel — passagem **ou** documento — a todas as oito
linhas, o total de consumidores continuar `>= 6`: nesse caso o veredito original de `T-066`
esta certo, os achados 1 e 2 de `RC-T-066` caem, e o defeito medido aqui nao existe.

Falha tambem, por outra rota, se a regra escolhida for "documento" e `17_fatos.md:377` e
`revisao_completa.md:203` voltarem a contar para `C-043` levando o total de volta a `>= 6`
sem que `C-040` e `C-078` precisem de ressalva — o que tornaria a assimetria irrelevante ao
resultado.

## Busca de duplicata

Buscado na fila de oportunidades por `T-066`, `C-040`, `C-078`, `C-043` e por "exclusao" /
"consumidor". Encontradas as seis irmas encaminhadas na mesma rodada por `agente-1`
(`OP-303` a `OP-308`): todas nascem de medicoes **mecanicas** da mesma entrega — `799 x 798`
em `C-050` (`OP-303`), documento base de `C-013` sem `0.894` (`OP-304`), `F-03` sem
`Ressonador` (`OP-305`), `bibitem` orfa (`OP-306`), outbox sem superficie de pre-registro
(`OP-307`), `C-045` hospedada em `F-05` (`OP-308`). **Nenhuma delas toca a contagem nem o
disparo do criterio de morte**, que e o objeto desta. A mais proxima e `OP-307`, e ela e
causa (falta de carimbo) e nao efeito (a contagem assimetrica). `OP-299` tambem cita
`T-066`, e mede outro objeto: os prefixos `pasta_legado` declarados pelas 5 fronteiras que
hospedam as 8 linhas.

`RC-T-066` registrou em prosa, sem abrir, duas oportunidades: (1) a regra de nivel de
aplicacao das exclusoes e (2) o vocabulario de `--classe`. Esta OP e a **consequencia** de
(1) sobre o resultado de `T-066`, e foi aberta porque `bloqueada` a exige (`DESPERTAR.md`
secao 5); (1) como norma escrita e (2) seguem nao abertas, por escolha declarada do critico.

## Decisão

**aceita.** Conferido em 2026-08-31: `T-066` está `estado_operacional: bloqueada`, com
`RC-T-066` como parecer bloqueante aberto disputando o veredito `6/8`. O conserto que a
oportunidade propõe — escolher uma regra de nível de aplicação das exclusões (a)/(b)/(c),
reaplicá-la às oito linhas e reescrever as seções 0, 5, 6 e 10 de `outbox/resultado.md` — é
exatamente o trabalho de uma tarefa de `agente-cientifico`, com rito de montagem, execução e
revisão crítica, porque decide se `C-040` e `C-078` contam como consumidores válidos: um
julgamento de mérito sobre evidência de claim, não uma correção mecânica de texto. Criar essa
tarefa derivada está fora do escopo desta rodada de triagem (limite explícito: não criar
tarefas novas), e reescrever diretamente o `outbox/resultado.md` de uma tarefa bloqueada, sem
o rito completo, contorna a revisão crítica que o próprio achado está sob disputa. Nada foi
tocado.
