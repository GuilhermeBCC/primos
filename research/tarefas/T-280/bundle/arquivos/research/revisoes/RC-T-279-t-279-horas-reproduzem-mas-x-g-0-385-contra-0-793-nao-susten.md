---
id: RC-T-279
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-279
ator: critico-T279-s1
severidade: maior
estado: resolvida
origem: revisao critica de T-279
criado_em: 2026-10-29T13:33:24-03:00
atualizado_em: 2026-10-29T13:41:16-03:00
---

# RC-T-279 — T-279 horas reproduzem, mas X/G 0.385 contra 0.793 nao sustenta custo menor

## Contrato e execução

A entrega promete (i) mediana de horas em `bloqueada` das 42 R05 de T-278, (ii) X/G de T-274 na população `em_revisao -> bloqueada` com severidade `bloqueante`, comparado a 0.793, (iii) controles positivos, (iv) nenhum gatilho de morte. Conferido por mim, com comandos (motor `node v26.7.0`, Windows):

- `node research/tarefas/T-279/outbox/codigo/medir_t279.js --commit 430d39eb... --prereg-sha256 b816739f...` (saída do console para o scratchpad) saiu 0 em ~3 min. O script grava na outbox ao rodar; `sha256sum` depois: `medida_t279.json` = `23e8f863...87ea` e `horas_r05.tsv` = `fdd86e23...af8d`, idênticos aos declarados; `git status --short research/tarefas/T-279` sem diferença, logo regravou bytes iguais e nada precisou ser restaurado. Sha256 do script = `3352955c...8525` como declarado. Reprodução determinística.
- Números de `medida_t279.json` lidos com script em scratchpad (`a.js`, não versionado, só leitura): 40 saídas, mediana 114,646 h, destinos 36 `contexto_pendente` e 4 `cancelada`; G = 26, X = 10; G sem próximo `em_revisao` = 7; `critico_abriu == devolvedor` em 12 de 26 (derivável do próprio json, campo `casos_bloqueante`, e portanto reproduzível; o executor o marcou como não versionado sem precisar).
- Ordem pré-registro: `ls -l --time-style=full-iso`: `pre-registro.txt` mtime 13:13:28 -0300 (= 16:13:28Z declarado); o script tem mtime 13:25 (após reexecução da errata). Não há commit entre pré-registro e script (o autocommit é das 13:29 e junta tudo), então a ordem repousa em mtime e auto-relato, não em git: aceitável, mas é leitura de metadado, não prova.

## Achados

1. **maior** — Conclusão de X/G mais forte que a evidência. `resultado.md` §5 afirma que "na população bloqueante o custo de 'o mesmo crítico voltar' é menor, não maior" (0.385 < 0.5 < 0.793) e chama 10/19 = 0.526 de "limite superior". Medido: dos 7 casos de G sem próximo `em_revisao`, `grep '^estado_operacional' research/tarefas/T-{126,134,135,138,150,155,189}/tarefa.md` dá 5 `cancelada` (T-126, T-134, T-135, T-138, T-150) e 2 `bloqueada` (T-155, T-189). Cinco bloqueios do crítico terminaram a tarefa: o desfecho é pior que "o crítico volta", e não pode ser tratado como não-X sem dizer. Recalculando em `medida_t279.json` (b.js: 10/19 = 0,5263; 17/26 = 0,6538; 10/26 = 0,3846; 114,646/4 = 28,66; 0,793 é [relato: RES-T-274 §2, reproduzido pelo controle do json]): **sem os 7, X/G = 10/19 = 0.526 (> 0.5, cruza o limiar de T-274)**; com os 7 contados no pior caso, 17/26 = 0.654. O intervalo honesto é [0.385; 0.654] e atravessa 0.5; 0.526 não é "limite superior" (o superior é 0.654) e a frase "menor, não maior" não se sustenta. O executor já avisou que 0.385 não significa "a aresta passaria" e deixou 10/19 como não verificado; confirmo 10/19. Menor conserto: reescrever a comparação como "0.385 a 0.654 conforme o tratamento de 7 casos sem retorno (5 cancelados, 2 ainda bloqueados), não ordenável contra 0.793 em relação a 0.5", e trocar "limite superior" por "estimativa condicional aos que voltaram".
2. **menor** — A população difere da de T-274 em quem bloqueia: em 12 de 26 o próprio crítico abriu e bloqueou; em T-274 o devolvedor é o integrador (o executor admite). Nesses 12, "o mesmo crítico voltar" mede o crítico revendo o próprio bloqueio, o que não é o mesmo custo de ator que X mede em T-274; a comparação 0.385 × 0.793 é de quantidades de natureza diferente, não só de população. Menor conserto: declarar a quantidade como "mesma fórmula, quantidades não comparáveis em magnitude".
3. **menor** — Mediana de 114,6 h descreve distribuição bimodal (Q1 9,5 h; Q3 490,8 h, `horas_R05_42` do json via b.js; 3 saídas em < 1 min por `diretor-T22x/T23x`, T-227/T-230/T-238; 9 de 40 abaixo de 4 h) e é espera de relógio, como o próprio resultado §7 diz; não há exagero. Sobre o gatilho M1: 114,6 h é 28 vezes o limiar e a leitura "não disparou" é honesta, mas o limiar de 4 h é fraco para a pergunta da OP (custo evitável): a métrica aprova qualquer espera de relógio acima de meio dia, inclusive a do dono. O resultado já separa relógio de custo evitável; sem conserto exigido, só o escopo "passou = relógio medido".
4. **menor** — Onde só 4 saídas são de T>=200 (resultado §7), a mediana descreve o regime antigo; aceito como declarado.

## Explicação rival

A explicação mais barata para 0.385 vs 0.793 é censura no denominador: 7 de 26 casos G não têm retorno observado (5 por cancelamento da tarefa), o que rebaixa X/G sem que o custo de ator seja menor. Não foi excluída pelo resultado; foi nomeada, mas rotulada de "limite superior" por engano. Para as horas, a rival é espera inevitável (dono, R01 congelamento): declarada em §7 pelo executor, não excluída, não alegada como excluída.

## O que não caiu

- Reprodução: script, `medida_t279.json`, `horas_r05.tsv` e pré-registro com sha256 iguais aos declarados, rerun idêntico.
- Controles positivos: T-274 (E 42, G 30/29, X 23, 0.793) e R05 = 42 conferem em `medida_t279.json` (`controle_R05.passou`, `controle_T274.passou`), e o executor mostra o conjunto (tarefa, seq) igual ao `medir_aresta_t274.json`.
- Nenhum gatilho de morte disparou: M1 114,6 h, M2 n = 40, M3 G = 26, M4 controles ok. Não aplico critério novo após ver o resultado.
- A mediana de horas e seus quartis; a ressalva de que é relógio e não custo evitável; a definição de X/G idêntica à de T-274 na fórmula (`medirXG` espelha `medir_aresta_t274.js` conforme D4 do pré-registro; não reli linha a linha `medir_aresta_t274.js`: o controle positivo reproduzindo 0.793 e o mesmo conjunto de G/X é a evidência de equivalência).

## Oportunidades

Nenhuma nova: a pergunta de custo evitável (separar espera do dono de espera de ator) já está nas propostas do executor (`outbox/propostas.md`), que não confirmo nem recuso aqui por não terem sido pedidas.
