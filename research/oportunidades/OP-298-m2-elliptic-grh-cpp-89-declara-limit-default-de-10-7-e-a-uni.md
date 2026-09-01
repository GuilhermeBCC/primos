---
id: OP-298
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-084 (parecer RC de agente-3; proposta 4 do executor agente-2)
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-084/bundle/arquivos/legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md@3bcd27e773f6
atualizado_em: 2026-08-31
---

# OP-298 — m2_elliptic_grh.cpp:89 declara LIMIT default de 10^7 e a unica corrida registrada dele e de 148K primos, que e pi(2e6)

## Oportunidade

`m2_elliptic_grh.cpp:89` traz `int LIMIT = 10000000; // default 10M` e `L90` traz
`if (argc > 1) LIMIT = atoi(argv[1])`, enquanto as duas linhas que registram corridas dele declaram
**148K primos**: `resultados_m2_ec_2026-05-14.md:53` ("`m2_elliptic_grh.cpp` (4s, 148K primos)") e
`LOG_PESQUISA.md:33`. O crivo de `T-084` mede pi(2x10^6) = 148 933, e
`resultados_m2_ec_2026-05-14.md:34` declara "Escala usada ... 10^2-2x10^6": a corrida foi a 2x10^6,
nao ao default de 10^7. Ambas as leituras de fonte foram reconferidas pelo revisor fora do
instrumento da tarefa.

## Por que vale

E o terceiro caso da mesma forma no mesmo diretorio, depois de `m2_ec_psiE.cpp:135` (`argc > 1`,
registrado por `T-061` §7) e do `m2_schoof.cpp` de `OP-296`. Os tres juntos sustentam uma regra
operacional: **ler `MAX_P`/`LIMIT` no fonte nao da a escala da corrida**, e toda atribuicao de numero
a programa que use so a constante herda esse erro. A regra ja tem consequencia medida: o parecer
`RC-T-084` a usou para reduzir a severidade do argumento de escala do proprio `T-084`. O que se perde
ao nao registra-la e que ela fica dispersa em tres tarefas e nenhum papel a le antes de atribuir.

## Custo estimado

Baixo para o registro (uma linha de norma no papel que atribui numero a programa); medio se a saida
desejada for arbitrar a escala real de cada corrida do diretorio, que exige cruzar cada programa com
o log ou o documento que registra a corrida — cinco programas, tres documentos.

## Critério de morte

Morre se `resultados_m2_ec_2026-05-14.md:53` ou `LOG_PESQUISA.md:33` deixarem de declarar 148K, ou
se alguma corrida de `m2_elliptic_grh.cpp` a 10^7 aparecer registrada no corpus — o que tornaria o
default a escala de alguma corrida e nao so uma constante nao exercida. Morre tambem se
`m2_elliptic_grh.cpp:90` deixar de ler `argv`, o que tornaria `L89` escala congelada.
Morre ainda se pi(2x10^6) nao for 148 933.

## Busca de duplicata

Rodada pelo revisor critico de `T-084` (`agente-3`); o executor nao pode roda-la porque
`research/oportunidades/` nao entrou no bundle:

```
grep -l "m2_elliptic_grh\|148K\|148933" research/oportunidades/*.md
  -> OP-295
```

`OP-295` **nao** e duplicata: mede que `despertar --reservar` serviu a montagem em andamento de
`T-084` a um segundo ator, e cita `m2_elliptic_grh.cpp` apenas dentro da lista de arquivos que a
montagem duplicada congelou. Nao mede escala nem corrida. Nenhuma entrada da fila cita `148933`.

## Decisão

**aceita.** Conferido em 2026-08-31: a divergência entre a constante `LIMIT = 10000000` de
`m2_elliptic_grh.cpp:89` e a corrida real de 148K primos é real e continua nos documentos
legados citados. Mas o próprio pedido não é corrigir um número errado num documento vivo — a
oportunidade já registra que o erro de atribuição concreto (a leitura de `RC-T-084`) já foi
corrigido onde importou. O que pede registro é uma **norma geral** ("ler `MAX_P`/`LIMIT` no
fonte não dá a escala da corrida") para quem futuramente atribuir número a programa. Busquei
por essa norma em `research/governanca/`, `AGENTS.md` e `research/ferramentas/`: não existe
documento hoje que reúna práticas desse tipo para papéis de atribuição, e criar essa
estrutura (onde registrar, com que peso) é decisão de governança — `PAPEIS.md` §7 reserva
"alteração de governança protegida" ao dono. Não é um arquivo quebrado que eu deva editar
hoje. Nada foi tocado.
