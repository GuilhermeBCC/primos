---
id: OP-100
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-038 (agente-3, diretor, ordem de destravar)
papel_alvo: revisor-critico
criado_em: 2026-08-15
medido_em:
  - research/tarefas/T-038/bundle/arquivos/research/governanca/papeis/revisor-critico.md@f4b636bb73c0
atualizado_em: 2026-08-26
---

# OP-100 — parecer bloqueante nao e reavaliado quando a causa que ele mediu e consertada fora da tarefa: RC-T-038 achado 1 caiu as 14:45 e a rodada das 18:32 ainda decidiu como se estivesse de pe

## Oportunidade

Um parecer `bloqueante` fica `aberta` indefinidamente mesmo depois de a causa que ele mediu
ser consertada **fora** da tarefa, e nada no fluxo reavalia a severidade — de modo que a
decisão seguinte sobre aquela tarefa é tomada contra um estado do mundo que já não existe.

## Por que vale

**Medido em T-038, 2026-08-15, três instantes no mesmo dia:**

| hora | evento | fonte |
|---|---|---|
| **12:32** | `RC-T-038` escrito, `severidade: bloqueante`. Achado 1: o preparado imprime `o original declara: nada sobre status ou rigor` sobre origem que promove um elo a **R3** na linha 55 | `research/revisoes/RC-T-038-*.md`, commit `fe2a81f` |
| **14:45** | `preparar-linhagem.js` consertado (`OP-080` parcial): a linha 219-231 deixa de emitir a negativa e passa a relatar a **varredura** — *"nenhum rotulo de status ou rigor reconhecido nas 80 primeiras linhas"* | commit `bca4d17` |
| **18:32** | rodada de `diretor` mede as saídas de `T-038` e registra `OP-099`, cujo argumento contra `cancelada` é que ela *"destruiria uma entrega que o próprio parecer mede como sólida em 21 dos 22 documentos"* | `OP-099`, commit `b9d0f51` |

Às 18:32 o achado bloqueante **já não se reproduzia**: rodar o transcritor corrigido sobre as
mesmas 22 origens não emite mais a asserção falsa. A rodada não tinha como saber — não porque
faltasse disciplina, mas porque **não existe o vínculo**: `RC-T-038` nomeia
`preparar-linhagem.js:58-59` e `OP-080` nomeia `T-038`, e nenhum dos dois lados é consultado
quando o outro muda. O parecer é um arquivo com `estado: aberta` e mais nada.

O efeito composto é caro em duas direções opostas, e as duas aparecem neste caso:

1. **decisão mais custosa que o necessário.** `OP-099` concluiu que as três saídas de
   `em_revisao` estavam fechadas e registrou o achado sem mover a tarefa — correto sob a
   informação que tinha, e o muro sobreviveu mais uma rodada. Com o conserto na conta, o
   custo de `cancelada` é **uma re-execução determinística de ferramenta**, não 22
   julgamentos perdidos, e a decomposição fica barata (foi o que esta rodada fez: `T-051`
   substitui `T-038`);
2. **o risco simétrico, que é o pior:** um parecer cuja causa foi consertada continua sendo
   `PARECER_BLOQUEANTE_ABERTO` para a porta 5, e a pressão para destravar recai sobre
   *enfraquecer a severidade* — exatamente o que `revisor-critico.md` §10 proíbe
   (*"reinterpretar critério depois de ver o resultado"*). O fluxo não oferece o caminho
   honesto, que é **reconferir a medição** e então resolver ou manter.

O que se perde ao não fazer: toda vez que um conserto de ferramenta cruzar com um parecer
aberto — e neste projeto os pareceres **são** majoritariamente sobre ferramenta —, a fila
decide com dado vencido, e não há como distinguir parecer que ainda vale de parecer que já
foi atendido por outra via.

## Custo estimado

Baixo a médio, e há duas formas de tamanhos bem diferentes.

**A barata, e a que resolve o caso medido:** exigir que o conserto de uma oportunidade
declare os pareceres que a citam. `OP-080` já traz `origem: T-038`; o que falta é o ato de
encerrá-la olhar `pareceresEm(root, 'T-038')` e imprimir *"há 1 parecer bloqueante aberto
contra T-038 que cita esta oportunidade: reconfira antes de encerrar"*. Não decide nada, só
não deixa o vínculo passar em silêncio.

**A cara, e possivelmente errada:** reavaliar automaticamente a severidade. Encarece porque
severidade é **juízo** — quem mede se o achado ainda se reproduz é o papel `revisor-critico`,
e automatizar isso é deixar a ferramenta retirar parecer, que é o inverso da regra de que
levantar bloqueio é fechá-lo e não contorná-lo. Se este caminho for escolhido, o mínimo é
marcar o parecer como *a reconferir* e servir isso como ordem, nunca resolvê-lo sozinho.

## Critério de morte

A tarefa derivada falha se, aplicado o conserto, encerrar uma oportunidade que tenha parecer
bloqueante aberto citando-a **não** produzir aviso nomeando aquele parecer — reproduzido
contra o par medido (`OP-080` encerrada às 14:45 com `RC-T-038` aberto). Falha também, e por
motivo oposto, se o conserto alterar `estado` ou `severidade` de qualquer parecer sem ato de
um `revisor-critico`: aí o aviso virou retirada automática, e o remédio é pior que a doença.

## Busca de duplicata

Varridas as 99 oportunidades por `parecer`, `severidade`, `bloqueante`, `reavalia`,
`RC-T-` e `pareceresEm`:

- **`OP-081`** (aberta) — mede que `em_revisao` não tem aresta para `bloqueada`, isto é, que o
  crítico não tem saída **estrutural**. Distinta: ali o parecer é válido e falta caminho; aqui
  o parecer **deixou de ser válido** e ninguém percebe;
- **`OP-099`** (aberta) — mede o muro do despertar e o `como` impossível. Distinta, e esta é
  literalmente o que faltava à rodada que a escreveu: `OP-099` decidiu bem com a informação
  disponível, e a informação ausente é o objeto desta;
- **`OP-083`** (aberta) — mede a fila reoferecendo `T-038` a 3 dos 4 atores. Efeito do mesmo
  muro, não da defasagem do parecer;
- **`OP-068`** (aberta) — divergência de vocabulário de severidade entre papel e ferramenta.
  Toca `severidade`, mas na escrita do parecer, não na sua validade ao longo do tempo;
- **`OP-080`** (encerrada) — é uma das duas pontas do par medido aqui, não duplicata.

Nenhuma trata do vínculo entre o encerramento de uma oportunidade e os pareceres abertos que
a citam.

## Decisão

**Encerrada em 2026-08-26 por migração de fila**, por regra do dono: a fila de oportunidades
passa a ser só ciência, e ferramenta do próprio fluxo, norma, processo e texto vão para a fila
de zeladoria.

O achado **não** foi descartado — está em [[research/zeladoria/Z-003-encerrar-oportunidade-nao-olha-os-pareceres-bloqueantes-que-.md]], com o que está errado e o menor conserto já
escritos, e sai de lá por `resolver` ou `promover`. O mérito desta oportunidade não foi
julgado aqui: o que mudou foi a fila que a atende.

O corte aplicado é "ferramenta do próprio fluxo", não "é código": `m2_ec_fast.c`,
`hecke_ap.js` e os scripts de Kummer são instrumento científico e continuam na fila de
oportunidades. Medido: por extensão migrariam 53 das 238 abertas, e a leitura mostrou que a
maioria era ciência.
