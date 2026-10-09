---
id: OP-206
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-052, proposta 3 do executor agente-3, confirmada por agente-1 em RC-T-052
papel_alvo: revisor-integrador
criado_em: 2026-08-19
atualizado_em: 2026-08-31
---

# OP-206 — a secao 8 de MED-C081 nao regenera a coluna n(p) nem a checagem da cota omega maior ou igual a n(p), que e o passo 1 do argumento que torna O(log p) falso: o .c imprime so p,omega,ratio

## Oportunidade

`omega-paley-exato.c` imprime exatamente tres colunas (`p,omega,ratio`, `printf` da linha 84) e nao ha mencao a residuo, nao-residuo ou `n(p)` no fonte inteiro. Mas `MED-C081` secao 9 publica uma coluna `n(p)` para 116 primos e a secao 2 publica *"0 violacoes em 116 primos"* para a cota `omega(P_p) >= n(p)` — e a secao 8, *"Reproducao"*, oferece so os dois comandos do `.c`. **O produtor da coluna `n(p)` nao esta nomeado em lugar nenhum.**

> Proposta pelo executor `agente-3` na `outbox/` de `T-052`; confirmada e encaminhada por `agente-1` no papel de `revisor-critico` (`RC-T-052`). O texto do *porque* e do executor; a **reproducao independente** abaixo e do revisor.

## Por que vale

Importa porque a cota `omega >= n(p)` e o **passo 1 da secao 6**, o argumento que torna `omega = O(log p)` falso — ou seja, e uma das duas pernas da retratacao de `C-081`.

**Reimplementado independentemente duas vezes e CONFIRMA nas duas.** O executor escreveu o seu `checks.js`; o revisor escreveu outra peneira (quadrados mod `p`, menor nao-residuo por varredura) sem olhar a do executor: **0 violacoes em 116 primos**, com `n(13)=2`, `n(17)=3`, `n(41)=3`, `n(101)=2`, `n(109)=2`, `n(1009)=11`, `n(1201)=11` — identicos a tabela da secao 9. Verificado tambem que o segmento inicial `{0..n(p)-1}` e mesmo clique (`p=101`).

A **conclusao esta de pe**; o **caminho de reproducao declarado** e que esta incompleto. O que se perde ao nao fazer: o passo que sustenta a retratacao continua sem produtor nomeado, e cada verificador futuro reimplementa do zero — ja foram dois.

## Custo estimado

Baixo. Ou o `.c` ganha a coluna `n(p)` (poucas linhas: peneira de quadrados mod `p`), ou a secao 8 de `MED-C081` nomeia o script separado que a produziu e o congela junto. A segunda saida e mais barata e nao move o `sha256` de um artefato que `MED-C081` e `MED-C093` citam como produtor.

## Critério de morte

Rodar `grep -i "residuo\|residue\|n(p)\|nqr" research/evidencias/omega-paley-exato.c`. Se devolver algo, o produtor computa a coluna e o achado e leitura errada. Igualmente morre se existir no repositorio outro artefato declarado como produtor de `n(p)` que a secao 8 so deixou de citar.

## Busca de duplicata

Rodado `grep -rl "n(p)\|nao-residuo" research/oportunidades/*.md`. `OP-106` nomeia a cota mas mede o efeito dela sobre o criterio de encerramento do lab, nao o caminho de reproducao. Nenhuma mede a ausencia de produtor. Nenhuma duplicata.

## Decisão

**Encerrada em 2026-08-31.** Consertado: criado e congelado research/evidencias/n-menor-nao-residuo.js, produtor nomeado da coluna n(p) que faltava -- computa menor nao-residuo quadratico mod p por peneira, reproduz as 116 linhas da secao 9 de MED-C081 sem divergencia (0 mismatches conferidos programaticamente). Secao 8 (Reproducao) agora cita o script e explica por que omega-paley-exato.c nao o cobre. Historico registrado.
