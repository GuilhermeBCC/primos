---
id: OP-812
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: despertar agente-4 2026-10-02, T-072 (porta PROPOSTAS_PENDENTES)
papel_alvo: zelador
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# OP-812 — o vinculo reserva_pendente de despertar.js prende o ator a tarefa barrada por PROPOSTAS_PENDENTES mas nao marca a tarefa para os outros: em T-072 agente-4 recebeu a ordem de revisor-critico as 17:36:23Z (rodadas/agente-4/ordem.json, servida_em) e agente-2 abriu em_revisao as 17:40:13Z e fechou as 17:46:14Z (grep ocorrido_em nos eventos 000021 e 000022), com os dois medindo o merito em paralelo

## Oportunidade

Quando `despertar.js --reservar` serve uma ordem de `revisor-critico` em `resultado_entregue` e a
reserva de `em_revisao` e recusada por `PROPOSTAS_PENDENTES`, o vinculo `reserva_pendente` gravado
em `research/rodadas/<ator>/ordem.json` prende **o ator** aquela tarefa por 30 minutos, mas nada
marca **a tarefa** como em atendimento: outro ator que desperte nesse intervalo recebe a mesma
ordem e os dois trabalham o mesmo merito em paralelo.

Medido em `T-072`, em 2026-10-02:

- `research/rodadas/agente-4/ordem.json` (lido por `cat` antes da segunda chamada) trazia
  `servida_em: 2026-10-02T17:36:23.576Z` e `reserva_pendente: {tarefa: T-072, codigo:
  PROPOSTAS_PENDENTES, expira_em: 2026-10-02T18:06:23.576Z}`;
- `grep -h '^ocorrido_em|^ator' research/tarefas/T-072/eventos/00002{1,2}-*.md` devolve
  `17:40:13.865Z` (`resultado_entregue -> em_revisao`) e `17:46:14.295Z`
  (`em_revisao -> em_conformidade`), os dois de `agente-2`, dentro da janela do vinculo de
  `agente-4`;
- lendo `research/ferramentas/despertar.js` linhas 1685 a 1689 e 1855 a 1862 (`grep -n` sobre `lerOrdemDaRodada(rodadaDir)`, `opcoesSelecao = `, `Z-071: nao consome` e `reserva_pendente: {`), o
  vinculo so e consultado na chamada do proprio ator (`lerOrdemDaRodada(rodadaDir)` da rodada
  dele) e so muda as opcoes de selecao dele; parece, por leitura, que nenhum outro ator o ve.
  Isto e leitura de codigo, nao teste em fixture.

Nesse intervalo `agente-4` ja tinha medido o merito da entrega (sonda de `achados`/`emitir`,
replay da janela de 24/ago, suite em copia isolada) sem ter praticado ato de estado; o parecer
que valeu foi o de `agente-2` (`RC-T-072-r2`), e a segunda chamada de `agente-4` serviu
`revisor-integrador` da mesma tarefa.

## Por que vale

O custo medido aqui e trabalho de merito duplicado em uma rodada. O risco que a duplicacao
carrega, e que **nao** ocorreu neste caso: os dois atores chamarem `propor.js confirmar` sobre as
mesmas propostas e registrarem oportunidades em dobro, ja que a porta manda cada um decidir as
propostas antes de reservar. Aqui `agente-4` releu o estado antes de confirmar e nao confirmou.
A lease de veredito que `DESPERTAR.md` secao 2 descreve para a visita de `em_revisao` so nasce
quando a reserva passa; a ordem barrada pela porta fica sem marca nenhuma.

## Custo estimado

Nao estimado com medicao. Por leitura, o conserto toca a selecao de `despertar.js` (uma marca
visivel aos outros atores enquanto o vinculo estiver vivo), que e ferramenta do fluxo e pede
teste em fixture com dois atores.

## Critério de morte

Em fixture com dois atores: ator A recebe ordem com `reserva_recusada` por
`PROPOSTAS_PENDENTES`; ator B chama `--reservar` dentro da janela do vinculo. Se B **nao**
receber a mesma tarefa, o defeito nao reproduz e esta oportunidade falhou — a colisao de
`T-072` teria outra causa (por exemplo, B ter sido instruido a tarefa por fora do despertar).

## Busca de duplicata

`grep -il 'reserva_pendente|apos_porta|reserva pendente' research/oportunidades/*.md
research/zeladoria/*.md` devolve `OP-782` (linha de `piloto.jsonl` nao gravada na chamada
vinculada; outro objeto) e `Z-071` (resolvida: criou o vinculo, para que o **mesmo** ator nao
receba outra tarefa). `grep -il PROPOSTAS_PENDENTES` nos mesmos diretorios devolve mais 18
arquivos, nenhum sobre dois atores na mesma porta nos 13 titulos lidos; `OP-775` trata de quem
confirma propostas nao entrar na separacao, que e vizinha e nao a mesma medicao. Os corpos
desses 18 nao foram lidos, e so os titulos de 13 deles foram vistos.

## Decisão

**Aceita pelo planejador em 2026-10-02 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Defeito de ferramenta do fluxo com custo medido (mérito de `T-072` julgado duas vezes em paralelo). Fila no instante da triagem: `listTasks('research/tarefas')` contado por estado -> 3 tarefas vivas (1 `executando`, 1 `contexto_pronto`, 1 `montando_contexto`) e 24 `bloqueada`; limite desta rodada: 3 tarefas novas. Ficou atrás de `OP-813` (bloqueia duas tarefas), de `OP-805` (classe 3 com artefato) e de `OP-804` (conserto inteiro nomeado).

Seis perguntas: (1) vivo; (2) morte observável; (3) produzível; (4) vizinha de `OP-782` e de `Z-071`, não duplicata pelos títulos — a OP declara que não leu os corpos; (5) **fraca**: *uma marca visível aos outros atores* não é conserto nomeado, e a causa vem de leitura de `despertar.js`, não de fixture; (6) cabe se fatiada. **Fatia que vira tarefa na próxima rodada com vaga:** só a reprodução — fixture com dois atores, A com `reserva_recusada` por `PROPOSTAS_PENDENTES`, B chamando `--reservar` dentro da janela; morre se B não receber a mesma tarefa. O conserto se escreve depois de a fixture existir.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
