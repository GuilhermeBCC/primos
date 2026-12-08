---
id: OP-1070
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: recusada
origem: chat-sintese-cruzamentos-2026-12-07
criado_em: 2026-12-07
atualizado_em: 2026-12-08
---

# OP-1070 — C-074 liga a constante e/tau a coprimalidade: mesma razao ou coincidencia de termo?

## Oportunidade

A grandeza registrada em C-074 é a mesma que as conversas "e ou e-1", "raiz quadrada de e" e
"TAU e E" perseguem; sua aparição tanto na busca por e/τ quanto na busca por coprimalidade é
vínculo matemático real, não colisão do caractere "e"/"tau".

## Por que vale

C-074 seria a dobradiça já existente entre o cluster analítico (e, τ) e o cluster combinatório
(coprimalidade) — um elo que hoje é apenas coincidência de grep. Confirmá-lo liga de imediato
quatro conversas a um claim que já passou pela barra; desfazê-lo fecha uma rota antes de ela
custar trabalho.

## Custo estimado

Muito baixo. Ler C-074, extrair a grandeza exata (§2.4 — absoluto × relativo, razão ×
diferença) e comparar com o que as conversas de e/τ definem.

## Critério de morte

Se a grandeza de C-074 nada tiver a ver com e/τ (a aparição dupla for só o termo em contextos
não relacionados), o elo morre.

## Busca de duplicata

Varredura desta sessão: C-074 apareceu nas DUAS buscas — `grep -lriE "...coprimalidade..."` e
`grep -lriE "...\btau\b..."` sobre `research/evidencias/brain/` — o único C- a aparecer nos dois
conjuntos. É esse duplo acerto que esta OP põe à prova; não há claim que já o explique.

## Decisão

**Recusada pelo planejador em 2026-12-08 por `planejador-rev-1208-L6`.** O criterio de morte da propria OP ("a grandeza de C-074 nada tem a ver com e/tau: a aparicao dupla e so o termo em contextos nao relacionados") esta satisfeito. C-074 e a formula fechada de c_4(P_p) por somas de Jacobi, polinomial em (p, a) com p = a^2 + b^2, e o dossie diz que a ponte para p qualquer e o teorema de Evans-Pulham-Sheehan 1981: `research/evidencias/brain/C-074/evidencia.md` linhas 31-44 (`tipo_enunciado: reproducao_resultado_conhecido`, `originalidade: conhecida`). A afirmacao da OP de que C-074 aparece nas duas buscas (coprimalidade e tau) nao reproduz: `grep -c -i -E "tau|τ|coprim" research/evidencias/brain/C-074/evidencia.md` (GNU grep 3.0) devolve 0 (controle positivo: `grep -c -i Jacobi` no mesmo arquivo devolve 1); o unico casamento da busca por primo+grafo e "primos p ≡ 1 mod 4 ... grafo de Paley" (linha 44), que e Paley, nao coprimalidade. Nao ha grandeza e/tau em C-074 para comparar. A coprimalidade de verdade vive em C-100, C-101, C-105 e C-072 (OP-1048 e OP-1049). Reabra so com uma grandeza nomeada de C-074 e a de e/tau que ela suposta igualar.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
