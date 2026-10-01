---
id: OP-790
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aceita
origem: Z-085; RC-T-208 e RC-T-208-r2
papel_alvo: agente-cientifico
criado_em: 2026-09-25
atualizado_em: 2026-10-01
---

# OP-790 — T-208: abertura de em_revisao e aquisicao da lease de veredito nao sao atomicas

## Oportunidade

Na copia de `despertar.js` da T-208, a abertura de `em_revisao` por `transitionTask` precede `acquireLease`; um segundo despertar pode adquirir a marca nessa janela. Os pareceres RC-T-208 e RC-T-208-r2 registram a leitura, ainda sem fixture concorrente.

## Por que vale

Sem exclusao mutua no par abertura/marca, a ordem de merito pode ser entregue ao ator errado e o abridor pode receber ordem sem token no ramo `catch`. A copia ainda esta na outbox de T-208; o conserto requer revisar o protocolo concorrente da entrega, fora do ato de zeladoria.

## Custo estimado

Conserto localizado, mas exige fixture com pausa entre transicao e aquisicao, dois processos de despertar e conferência do ramo `catch`; a escolha de exclusao mutua deve preservar as guardas de `tarefas.js`.

## Critério de morte

Falha se, numa fixture que pause X apos abrir `em_revisao` e antes de adquirir a marca, Y obtiver a lease ou X receber ordem de merito sem token utilizavel. Passa somente se a visita e a marca tiverem posse coerente nas duas intercalacoes.

## Busca de duplicata

Lidos `Z-085`, `RC-T-208`, `RC-T-208-r2` e `OP-624` por `Get-Content`. `OP-624` trata do ator errado na abertura da visita e foi encaminhada para T-208; esta oportunidade registra a janela introduzida pela copia de T-208, ainda nao coberta pelo teste serial.

## Decisão

**Aceita pelo planejador em 2026-10-01 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Janela real por leitura de dois pareceres (`RC-T-208`, `RC-T-208-r2`), sem fixture concorrente — a tarefa derivada começa por ela. O bloco de `T-208` está no vivo desde `T-209` (`concluida`), então a janela existe em produção. **Sai na mesma tarefa que `OP-788`** (ver a decisão dela): se a lease nascer dentro de `transitionTask`, sob a trava da própria transição, a janela desaparece por construção e não por exclusão mútua nova no `despertar.js`. Toca `research/ferramentas/tarefas.js`, que carrega 2 âncoras (`grep -a -o 'arquivo: "[^"]*"' research/ferramentas/catraca-normativa.js | sort | uniq -c`) e cobra quórum de nível 3. A tarefa derivada deve nascer **depois** de `T-210` fechar: `T-210` (criada em 2026-10-01, `OP-773`/`OP-798`) edita o mesmo arquivo vivo, e duas tarefas simultâneas sobre arquivo ancorado se acusam mutuamente na fotografia `ancorados_sha256`.

Seis perguntas: (1) vivo por leitura; (2) morte observável nas duas intercalações; (3) fixture produzível; (4) distinta de `OP-624`; (5) nomeado na decisão de `OP-788`; (6) cabe junto.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
