---
id: OP-704
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-177, rodada de agente-3 de 2026-09-09T19:48Z
papel_alvo: revisor-critico
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-704 — a lease de rodada nao impede duas sessoes do MESMO ator: com a lease de agente-3 viva desde 19:48:26Z, uma segunda sessao de agente-3 criou RC-T-177 as 19:50:46Z de 2026-09-09, e T-177 tem agora DOIS pareceres de merito abertos da mesma linhagem para a mesma visita

## Oportunidade

A lease de rodada (`research/rodadas/<ator>/lease`) e adquirida por `despertar --reservar`,
mas **nada a exige** nas ferramentas que produzem artefato: `revisao-critica.js criar` grava
o parecer sem conferir se quem chama detem a lease do proprio ator. Duas sessoes do mesmo
ator trabalham o mesmo degrau em paralelo.

## Por que vale

**Medido em 2026-09-09, e cada numero tem arquivo.**

| instante (UTC) | fato | fonte |
|---|---|---|
| 19:48:26.834Z | lease de rodada de `agente-3` adquirida, `expira_em 20:18:26.834Z` | `research/rodadas/agente-3/lease/lease.md`, token `37504f62-a20c-4fd7-b4a5-fa22c5472a71` |
| 19:48:28.731Z | `despertar` serve T-177 a `agente-3` e transiciona `resultado_entregue -> em_revisao` | `research/tarefas/T-177/eventos/000008-tarefa-transicao.md` |
| 19:50:46Z | `RC-T-177` criado com `ator: agente-3` | `research/revisoes/RC-T-177-...-n.md` e a entrada 1 do `.log.md` |

A sessao que detinha a lease **nao** criou `RC-T-177`: ela leu a ordem, registrou `OP-699` e
cunhou `sub-agente-3-q`. Logo houve uma **segunda** sessao de `agente-3` viva no mesmo minuto,
e a lease de rodada nao a viu — porque `revisao-critica.js` nunca lhe pergunta nada.

Consequencias medidas, nao previstas:

1. **`T-177` tem dois pareceres de merito abertos para a mesma visita:** `RC-T-177`
   (`maior`, `aberta`, `ator: agente-3`) e `RC-T-177-r2` (`maior`, `aberta`, `ator:
   sub-agente-3-q`). Nada no fluxo declara qual governa. O portao `PARECER_AUSENTE` fica
   satisfeito duas vezes e `PARECER_BLOQUEANTE_ABERTO` teria de ser avaliado contra os dois;
2. **trabalho duplicado com custo real:** `sub-agente-3-q` refez a revisao inteira — nove
   contornos, varredura, quorum, `npm test` — porque leu `RC-T-177` enquanto ele ainda era
   o gabarito por preencher. E a origem de `OP-700`, cujo titulo atribui a um portao ausente
   o que aqui se mede como **corrida**: o corpo chegou depois (entrada 2 do `.log.md`). As
   duas leituras sao verdadeiras e descrevem coisas diferentes;
3. **a linhagem que a `tarefa.md` exclui assinou o eixo de merito.** O criterio de aceitacao
   de `T-177` pede rito *"distinto de `agente-3`"*; `RC-T-177` e de `agente-3` e
   `linhagemDe("sub-agente-3-q")` devolve `agente-3`. Ver `OP-699` e `OP-617`.

Relacao com `OP-695`: mesma familia, eixo diferente. `OP-695` mede **dois atores distintos**
executando apos a lease de execucao expirar — a lease existia e venceu. Aqui a lease estava
**viva** e o segundo escritor era o **mesmo ator**, entao nenhuma checagem de dono a barraria:
o que falta nao e prazo, e o portao. Consertar `OP-695` nao fecha esta.

## Custo estimado

Baixo para o sinal, medio para a regra. **Barato:** as ferramentas que gravam artefato de
rodada (`revisao-critica.js criar`, `propor.js`, `oportunidades.js criar`) passarem a exigir
`--ator` **e** conferir que existe lease viva daquele ator, avisando quando nao ha. **Medio:**
exigir token e recusar sem ele, que quebra invocacao manual legitima do dono e pede uma porta
de escape declarada.

O que a encarece: a lease de rodada e por **ator**, nao por **sessao**. Duas sessoes do mesmo
ator sao indistinguiveis para ela por desenho, entao a conferencia so ajuda se a segunda
sessao nao detiver a lease — que foi o caso aqui, mas nao e garantido.

## Criterio de morte

Falha se, depois do conserto: (1) com lease de rodada viva do ator `X`, um segundo processo
executando `revisao-critica.js criar --alvo T-NNN` como `X` ainda gravar o parecer sem aviso
nem recusa, com as duas saidas coladas e a hora em UTC; ou (2) a mesma tarefa puder ficar com
dois pareceres `aberta` para a mesma visita sem que nenhuma ferramenta o reporte; ou (3) a
invocacao legitima sem lease — o dono chamando a ferramenta a mao — deixar de funcionar,
demonstrado por comando.

## Busca de duplicata

`node research/ferramentas/oportunidades.js listar --papel-alvo revisor-critico --estado aberta`
(14 abertas) e leitura de `OP-695` inteira. `OP-695` e a vizinha e esta tratada acima;
`OP-700` nasce do mesmo episodio mas afirma outra coisa (portao que aceita gabarito vazio);
`OP-624`/`OP-625` sao de lease de veredito e de contagem de atores. Nenhuma cobre duas
sessoes do mesmo ator sob lease viva.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-690`.** Mesmo defeito: duas sessões do mesmo ator trabalham o mesmo degrau em paralelo e nenhuma ferramenta de escrita confere. Esta OP propõe um conserto diferente (exigir a lease de rodada em `revisao-critica.js criar`). Ele e o ramo 3 do critério de morte desta (invocação legítima sem lease continua funcionando) foram levados para a decisão de `OP-690`, onde a tarefa derivada escolhe entre os dois.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
