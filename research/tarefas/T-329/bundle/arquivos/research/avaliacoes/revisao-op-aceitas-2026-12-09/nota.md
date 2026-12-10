---
id: research.avaliacoes.revisao-op-aceitas-2026-12-09.nota
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-09
atualizado_em: 2026-12-09
---

# Revisão das 224 OPs em estado `aceita` — 2026-12-09

**Autor intelectual:** Guilherme Farias Lima. O agente orquestrou a revisão e consolidou o resultado.

> [!aviso] Isto é **nota de triagem**, não claim, parecer nem decisão. Os vereditos por OP são
> **relato** dos oito subagentes `planejador-rev-aceitas-L1..L8` (somente leitura, cada um com 28 OPs),
> **não reconferidos um a um** pelo orquestrador. Nenhuma OP mudou de estado por causa desta nota.

Pergunta: cada OP `aceita` (aceita entre ago e nov de 2026, nenhuma virou tarefa) ainda faz sentido hoje?

Regenerar a contagem e a conferência de cobertura (cada OP `aceita` tem exatamente um veredito):

```bash
node research/avaliacoes/revisao-op-aceitas-2026-12-09/consolida.js > research/avaliacoes/revisao-op-aceitas-2026-12-09/consolida.saida.txt
```

## 1. Contagem (`consolida.saida.txt`)

| veredito | OPs |
|---|--:|
| MANTER | 89 |
| RESOLVIDA (propor encerrar) | 45 |
| OBSOLETA | 33 |
| REFORMULAR | 57 |

Soma igual ao total de OPs `aceita` na data (224 por `oportunidades.js listar`). Os números vêm da saída do script, não de soma manual.

## 2. Listas por veredito [relato: subagentes L1..L8]

**RESOLVIDA** — algum artefato ou tarefa concluída já responde o que a OP pede; só falta o ato `oportunidades.js encerrar` pelo `revisor-integrador`, com artefato e encerrador distinto do produtor. Ressalvas por OP estão nos relatórios dos lotes (por exemplo OP-200: só dois dos quatro pontos conferidos; OP-313: esperar a T-066 sair de `devolvida`; OP-576: resolvida por outro caminho que o critério literal; OP-993: `RC-T-298` aberto, severidade `maior`).
OP-198 OP-199 OP-200 OP-238 OP-264 OP-276 OP-277 OP-278 OP-281 OP-292 OP-301 OP-304 OP-305 OP-313 OP-314 OP-333 OP-349 OP-371 OP-375 OP-396 OP-408 OP-419 OP-515 OP-521 OP-527 OP-566 OP-576 OP-600 OP-649 OP-662 OP-719 OP-724 OP-726 OP-727 OP-728 OP-729 OP-752 OP-758 OP-764 OP-789 OP-791 OP-795 OP-810 OP-820 OP-993

**OBSOLETA** — o alvo ou a premissa não existe mais (linhagem de `vazão` encerrada em 2026-09-23, Rotas 16-23 e scripts excluídos com `legacy/`, desenho antigo trocado pela DEC-013). **Não há aresta `aceita → recusada`** (FLUXO §7); a única saída pela norma é `encerrar` com artefato, e o artefato dessas OPs seria o próprio fato de o alvo ter saído.
OP-145 OP-160 OP-161 OP-162 OP-163 OP-171 OP-182 OP-246 OP-260 OP-293 OP-296 OP-297 OP-299 OP-300 OP-329 OP-340 OP-438 OP-450 OP-488 OP-491 OP-493 OP-499 OP-500 OP-503 OP-504 OP-505 OP-512 OP-516 OP-517 OP-520 OP-565 OP-617 OP-776

**REFORMULAR** — o defeito de fundo vive, mas o alvo, o critério ou a premissa cita norma ou arquivo removido (`protocolos/`, `PAPEIS.md`, `DESPERTAR.md`, `ciclo-tarefa.md`, "norma é do dono"), ou falta delta sobre o estado da arte (AGENTS §2.13).
OP-020 OP-127 OP-129 OP-131 OP-191 OP-203 OP-230 OP-235 OP-236 OP-250 OP-254 OP-255 OP-256 OP-258 OP-259 OP-266 OP-271 OP-284 OP-286 OP-288 OP-289 OP-290 OP-298 OP-303 OP-307 OP-332 OP-376 OP-389 OP-461 OP-501 OP-531 OP-533 OP-547 OP-575 OP-589 OP-597 OP-613 OP-632 OP-633 OP-643 OP-657 OP-658 OP-668 OP-671 OP-676 OP-677 OP-688 OP-705 OP-709 OP-732 OP-753 OP-762 OP-782 OP-785 OP-794 OP-806 OP-992

**MANTER** — o defeito ou a pergunta continua vivo, conferido contra o código ou arquivo atual.
OP-146 OP-209 OP-263 OP-274 OP-275 OP-306 OP-308 OP-311 OP-319 OP-331 OP-350 OP-359 OP-365 OP-382 OP-407 OP-428 OP-449 OP-473 OP-478 OP-532 OP-536 OP-541 OP-544 OP-545 OP-557 OP-563 OP-567 OP-568 OP-569 OP-570 OP-572 OP-573 OP-574 OP-582 OP-592 OP-601 OP-605 OP-611 OP-619 OP-629 OP-630 OP-637 OP-638 OP-640 OP-647 OP-652 OP-653 OP-656 OP-664 OP-666 OP-667 OP-690 OP-695 OP-698 OP-699 OP-702 OP-708 OP-715 OP-718 OP-723 OP-731 OP-733 OP-738 OP-746 OP-750 OP-757 OP-759 OP-760 OP-775 OP-778 OP-779 OP-780 OP-781 OP-783 OP-787 OP-788 OP-790 OP-793 OP-799 OP-800 OP-802 OP-809 OP-812 OP-814 OP-817 OP-822 OP-823 OP-825 OP-985

## 3. Padrões que atravessam os lotes [relato]

1. **A premissa de bloqueio caducou.** Muitas OPs foram aceitas "bloqueadas" por `PAPEIS.md §7`, `protocolos/*`, `escalada-ao-dono` ou "escrita em legado é do dono". Esses arquivos não existem mais; a norma é editável por tarefa (FLUXO §14, DEC-009). O obstáculo real que sobra é AGENTS §4: não se escreve em `fontes-legadas/`, então o conserto vira nota datada, overlay ou dossiê.
2. **Resolvidas por dentro de tarefa e nunca encerradas.** A aresta `aceita → encerrada` só passou a existir com a T-217; as tarefas que consumiram as OPs não as encerraram. Em OP-371 e OP-408 o planejador já escrevera "encerramento formal pendente" em outubro. T-104 segue `bloqueada` por OP-576, cuja resolução já existe.
3. **Lacunas de norma repetidas em várias OPs**, candidatas a poucas tarefas de edição de nível 2: critério de morte insatisfazível por construção (OP-235, 250, 254, 255, 258); taxa e gate de tautologia (OP-284, 286, 292, 301, 298, 259); `PREC-C093` (OP-271, 274, 275); `despertar.js`/`tarefas.js` (OP-781, 782, 788, 790).
4. **Obsoletas sem saída pela norma** (ver §2): é decisão de processo, e não desta nota, se se abre a aresta `aceita → recusada` ou se o integrador encerra com o artefato "alvo removido".
5. **Passivo sem rastro.** Um subagente mediu 218 OPs `encerrada` sem rastro do ato (OP-671); o mesmo valor de 2026-09-07 [relato, script no scratchpad do subagente, não regenerado].

## 4. O que esta nota não faz

- Não encerra, recusa nem reformula nenhuma OP.
- Não reconfere os vereditos por OP: cada subagente cita os comandos que rodou no relatório dele, que não está versionado aqui.
- Afirmações de ausência feitas por `grep` nos relatórios dos lotes valem como leitura forte, não como prova (AGENTS §2.10).
