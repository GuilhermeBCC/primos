---
id: AUD-OP-121-240-CAUSAS-RAIZ
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
alvo_entidade: OP-121..OP-240
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# OP-121..OP-240 — agrupamento por causa-raiz

## Escopo e papel

Auditoria de fila feita no papel `planejador`. Ela não julga mérito científico: mede identidade
de defeito, existência de artefato resolvente e estado da fila. O corte lido foi `OP-121` a
`OP-240`, somente documentos principais, excluindo `*.log.md`.

Antes das decisões abaixo, o corte tinha **117 OPs abertas**. A auditoria encontrou **24 itens
já resolvidos ou absorvidos**, **3 duplicatas semânticas** e **90 itens restantes**. Depois da
aplicação: **90 abertas, 26 encerradas, 3 recusadas e 1 em tarefa** no corte. Das 26
encerradas, 24 foram decisões desta triagem e 2 já estavam encerradas antes dela.

## Quatorze grupos de causa-raiz restantes

| # | causa-raiz | OPs | decisão de fila |
|--:|---|---|---|
| 1 | pesquisa nova | `OP-144`, `OP-166`, `OP-172` | fora da prioridade atual; não recusadas |
| 2 | bundle, resolução de fontes e proveniência | `OP-133`, `OP-143`, `OP-151`, `OP-153`, `OP-157`, `OP-174`, `OP-175`, `OP-176`, `OP-179`, `OP-196`, `OP-213`, `OP-217`, `OP-228`, `OP-233` | conserto sistêmico antes de tratar sintomas |
| 3 | fila, propostas, projeções e retrospectiva | `OP-134`, `OP-138`, `OP-188`, `OP-189`, `OP-191`, `OP-192`, `OP-212`, `OP-215`, `OP-218`, `OP-226`, `OP-227`, `OP-230`, `OP-231` | consolidar por ferramenta |
| 4 | atores, estados, leases e telemetria | `OP-139`, `OP-207`, `OP-220`, `OP-221`, `OP-222`, `OP-232` | uma frente de máquina de estados |
| 5 | contrato ou critério de tarefa inviável, ambíguo ou com premissa falsa | `OP-130`, `OP-132`, `OP-154`, `OP-156`, `OP-167`, `OP-184`, `OP-185`, `OP-193`, `OP-194`, `OP-235` | corrigir formulação antes de executar |
| 6 | CRT/RH e persistência de resultado | `OP-122`, `OP-123`, `OP-124`, `OP-131` | correção documental rastreável |
| 7 | `C-108` e proveniência de `E(X)` | `OP-126`, `OP-127`, `OP-128`, `OP-129` | uma tarefa de proveniência/gerador |
| 8 | `C-013`, retrações e ledgers | `OP-136`, `OP-137`, `OP-198`, `OP-199`, `OP-200`, `OP-201`, `OP-202`, `OP-203`, `OP-238` | reconciliar ledger e produtores em conjunto |
| 9 | Rotas Kummer: validação declarada versus medida | `OP-145`, `OP-146`, `OP-147`, `OP-148`, `OP-149`, `OP-160`, `OP-161`, `OP-162`, `OP-163`, `OP-171`, `OP-180`, `OP-182` | uma correção coordenada das Rotas |
| 10 | instrumento de `C-012` | `OP-152` | consertar sentinela e contadores de falha |
| 11 | migração e linhagem Sato | `OP-158`, `OP-159` | reconciliar transcrição e aplicação dos consertos |
| 12 | claims ativos contraditórios ou condicionais | `OP-177`, `OP-178` | qualificar enunciados sem pesquisa adjacente |
| 13 | `MED-C081`: regeneração, citação e proveniência | `OP-204`, `OP-205`, `OP-206`, `OP-209`, `OP-210` | uma revisão documental do MED |
| 14 | método e controles científicos já medidos, ainda sem decisão documental | `OP-168`, `OP-181`, `OP-234`, `OP-236`, `OP-237` | preservar como evidência; não promover |

Cada OP restante aparece uma vez na tabela. Proximidade temática não foi tratada como
duplicata quando o artefato, o campo corrigido ou o menor conserto eram distintos.

## Duplicatas recusadas

| duplicata | canônica | evidência da identidade |
|---|---|---|
| `OP-140` | `OP-218` | as duas medem as listas locais `VIVAS` de `planejar.js`/`labs.js`; a canônica absorve as omissões de `em_conformidade` e `devolvida` |
| `OP-150` | `OP-215` | mesmo balde `recusadas` e mesma renderização de decisão em `propor.js`; `OP-215` contém a formulação sistêmica e as duas instâncias |
| `OP-190` | `OP-226` | mesmo critério copiado verbatim para tarefa com verbo diferente e polaridade invertida |

## Itens encerrados por artefato resolvente

| OPs | artefato ou evento resolvente |
|---|---|
| `OP-125` | `research/governanca/papeis/revisor-critico.md`, linhas 165–175; commit `7940b1d` |
| `OP-135` | `research/ferramentas/planejar.js`, leitura de `papel_alvo`; commit `b1ca3a3`; `T-057` concluída |
| `OP-141`, `OP-187` | parser `research-meta` em `metadata.js`; commit `8787c09`; congelamento medido em `T-046` |
| `OP-155`, `OP-169`, `OP-211` | `T-069` e `T-070`, eventos terminais `000010` |
| `OP-164` | `T-064/outbox/resultado.md`, controle não degenerado nos cinco primos; tarefa concluída |
| `OP-165`, `OP-170`, `OP-186` | preflight atual verde e raízes `legacy/`/`obsidian/` reconhecidas; o resíduo distinto permanece em `OP-233` |
| `OP-183` | `T-095/outbox/resultado.md`, falsificador e controle positivo executados; tarefa concluída |
| `OP-195`, `OP-214`, `OP-216` | estado `devolvida`, `ator_devolucao` e roteamento integrados por `T-070`; evento terminal `000010` |
| `OP-197` | limite correto do bloco `research-meta` em `metadata.js`; commit `2ca5eda` |
| `OP-208` | `T-052/bundle/prova-contexto.md` inclui `taxonomia/estados.md`, que define R0–R4 |
| `OP-219` | projeção `ator_merito`, `juizesDeMerito` e filtros; commit `5af2996`; `T-069` concluída |
| `OP-223`, `OP-224`, `OP-225`, `OP-229` | `retrospectiva.js` separa fila parada e gargalo e rotula a média; `T-073`, evento terminal `000010` |
| `OP-239`, `OP-240` | `T-075/outbox/resultado.md`: famílias `24+5` e cross-check `11/11` contra `0/11`; evento terminal `000010` |

## Comandos que produziram as afirmações

Inventário de estado no corte, antes e depois das decisões:

```powershell
$ops = Get-ChildItem research/oportunidades/OP-*.md |
  Where-Object { $_.Name -notlike '*.log.md' -and $_.Name -match '^OP-(\d+)-' -and
    [int]$Matches[1] -ge 121 -and [int]$Matches[1] -le 240 }
$ops | ForEach-Object {
  $raw = Get-Content -Raw $_.FullName
  [regex]::Match($raw, '(?m)^estado:\s*(\S+)').Groups[1].Value
} | Group-Object | Sort-Object Name
```

Confirmação das três duplicatas:

```powershell
rg -n "VIVAS|em_conformidade|devolvida" research/ferramentas/planejar.js research/ferramentas/labs.js
rg -n "recusadas|nao selecionada|encaminhar por|\*\*recusada\*\*" research/ferramentas/propor.js
rg -n "criterio.*(herdado|copiado).*verbatim|sinal invertido" research/oportunidades
```

Confirmação dos consertos de plataforma e dos eventos terminais:

```powershell
rg -n "RX_RESEARCH_META|papel_alvo|DEVOLUCAO_SEM_CONSERTO|ator_devolucao|ator_merito|gargalo-por-estado" research/ferramentas
git log -S"meta.papel_alvo" --oneline -- research/ferramentas/planejar.js
git log -S"RX_RESEARCH_META" --oneline -- research/ferramentas/metadata.js
git log -S"ator_merito" --oneline -- research/ferramentas/tarefas.js
Get-Content research/tarefas/T-069/eventos/000010-tarefa-transicao.md
Get-Content research/tarefas/T-070/eventos/000010-tarefa-transicao.md
Get-Content research/tarefas/T-073/eventos/000010-tarefa-transicao.md
Get-Content research/tarefas/T-075/eventos/000010-tarefa-transicao.md
```

Portão da camada após a materialização:

```powershell
npm run research:preflight
```

## Limites

`encerrada` aqui significa que existe artefato que resolve o enunciado da OP; não promove
claim nem reclassifica mérito. `recusada` significa apenas duplicata de fila, com a evidência
preservada no documento recusado e apontada para a canônica. O documento não altera nenhum ID
fora do corte nem decide as três oportunidades de pesquisa nova.
