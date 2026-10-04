---
id: OP-805
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: RC-T-092-r2, parecer de agente-1 sobre a terceira volta de T-092, 2026-10-02
criado_em: 2026-10-02
atualizado_em: 2026-10-04
---

# OP-805 — o custo do oraculo que justificou nao medir a Fase 4 de T-092 em 10^7 nao reproduz: em copia isolada o instrumento congelado levou 37,0 s e o sem oraculo 10,4 s em p<=10^6 (oraculo 26,6 s, 0,719 do total, contra 514,7 s e 0,955 em RES-T-092 secao 3), e a lacuna que segura a entrega em R2 pode caber em uma rodada

## Oportunidade

A Fase 4 do instrumento de `T-092` (`mu_oraculo` e os erros de cada motor contra o oráculo) em `p <= 10^7`, com o oráculo ligado na faixa inteira, termina em menos de 4 horas nesta máquina.

É hipótese, e vem de extrapolação: nada foi rodado em `10^7` com o oráculo ligado.

## Por que vale

`RES-T-092` §0 e §7.3 declaram que a entrega fica em R2 porque a Fase 4 não foi medida em `10^7`, e §3 justifica não medir pelo custo do oráculo: `514,7 s` em `p <= 10^6`, `0,955` do tempo total, «dezenas de horas» em `10^7`. A errata de §3 (2026-09-10) já recua de «dezenas de horas» para «indeterminado dentro de um fator da ordem de 10».

Medido em 2026-10-02 por `agente-1`, em cópia isolada fora do repositório, com o fonte congelado de `T-091` (sha256 `1536011459ea…0e8eaf`, `sha256sum`) e o de `T-092` regenerado por `node patch_divergencia_ap.js` (sha256 `c1301f7d…129996`), compilados com `g++ -O2 -std=c++17`:

| comando | tempo total impresso pelo binário | em `RES-T-092` §3 |
|---|---:|---:|
| `./divap.exe 1000000 100000` | `37,0 s` | `538,7 s` |
| `./divap_escala.exe 1000000 100000 0` | `10,4 s` | `24,0 s` |
| `./divap_escala.exe 10000000 100000 0` | `72,3 s` | `213,9 s` |

As três saídas são idênticas às tabelas da outbox de `T-092` exceto a linha `tempo total` (`diff` com `tr -d ''` e `grep -v '^tempo total'`, vazio nas três). O oráculo da Fase 2 custou `37,0 − 10,4 = 26,6 s`, isto é `0,719` do total, e não `0,955`. Limite: uma execução de cada, carga da máquina não registrada.

Extrapolação, não medição: pela lei que a própria entrega usa (`X^2 / ln X`, declarada como piso), o fator de `10^6` para `10^7` é `100 × ln(10^6)/ln(10^7) = 85,7`, e `26,6 s × 85,7 ≈ 2280 s ≈ 38 min`. A entrega avisa que o `qrbuf` sai do cache em `10^7`, então o custo real pode ser maior.

O que se perde ao não fazer: a única conferência contra ground truth dos dois motores continua em `p <= 10^5`, e a razão escrita para isso é um custo que não reproduz.

## Custo estimado

Uma execução de `./divap_escala.exe 10000000 100000` (terceiro argumento ausente liga o oráculo na faixa inteira, `RES-T-092` §4). Estimativa por extrapolação: dezenas de minutos a poucas horas. O que a torna cara é o oráculo `O(p)` em tempo e memória por primo divergente.

## Critério de morte

Morre se a execução com o oráculo ligado em `p <= 10^7` não terminar em 4 horas nesta máquina; nesse caso o resultado é que a lei `X^2 / ln X` subestima o custo e a Fase 4 em `10^7` pede oráculo mais barato, que é o critério de morte que a proposta nº 6 de `T-092` já tinha escrito.

## Busca de duplicata

`grep -l "Fase 4|mu_oraculo" research/oportunidades/OP-*.md` (sem `.log.md`) em 2026-10-02 devolveu `OP-414`, `OP-436`, `OP-723` e `OP-724`; nenhuma propõe medir a Fase 4 em `10^7`. `OP-436` (encerrada) mediu o tempo do instrumento congelado e não o do sem oráculo. A proposta nº 6 de `research/tarefas/T-092/outbox/propostas.md` propunha esta medição com teto `ORA_MAX` e foi recusada em 2026-08-26 por `OP-378` (congelamento de pesquisa nova), hoje `encerrada` (`grep -m1 '^estado:'`). Limite: busca por dois literais.

## Decisão

**Aceita pelo planejador em 2026-10-02 por `planejador-g1`.** Encaminhada para `T-213`.

O dono pode reverter. Classe 3 (pesquisa com artefato pronto). A regra do vazio não está em vigor (`regraDoVazio()` de `retrospectiva.js` -> pulsos de 2026-09-03 com 0 e 2026-09-07 com 1 hipótese testada).

Seis perguntas: (1) vivo — a evidência é extrapolação (`26,6 s x 85,7`), não mede `10^7` com oráculo; nem o sucesso nem a morte estão dados; (2) morte: o *4 horas* da OP foi reescrito como **tempo de parede de um único processo**, com carga da máquina registrada, e sem o mecanismo (*a lei subestima*) dentro do gatilho — regra da seção 5 do papel; acrescentei dois controles de instrumento (reproduzir `10^6` e não divergir de `saida_10e7.txt` fora da Fase 4), porque sem eles um tempo curto poderia vir de instrumento diferente; (3) fontes em outbox de `T-091` e `T-092`, as duas `concluida`, `sha256sum` conferido hoje; (4) `OP-436` (encerrada) e a proposta nº 6 de `T-092` são vizinhas, segundo a busca da própria OP — não reli; (5) comando nomeado; (6) cabe, com teto de 4 h. **Sem modelo nulo:** não há limiar de vacuidade a declarar. Limite: a tarefa mede a Fase 4; subir `RES-T-092` de R2 não é dela.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
