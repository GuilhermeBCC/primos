---
id: OP-977
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md
papel_alvo: agente-cientifico
criado_em: 2026-11-22
atualizado_em: 2026-11-22
---

# OP-977 — Levar pela barra o corolario de Granville-Ramare: expoente D-1 para multinomiais squarefree, com efeito em C-073, C-094 e no lab

## Oportunidade

**Hipótese falseável:** para D fixo, o número de multinomiais squarefree no simplexo até N é Theta(N), logo a densidade é Theta(N^-(D-1)).

Dedução, testes exatos e revisão exploratória em [[research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md]].

Se passar: corrigir a leitura assintótica de `C-073` e `C-094` e avaliar o critério (a) de encerramento do lab para K = 2.

## Por que vale

`C-073` está confirmado e serve de precedente, e `P-008` lê seu 1,44 como expoente assintótico. Os teoremas publicados implicam 2. O lab pergunta exatamente por essa forma fechada.

## Custo estimado

Baixo a médio: conferir os teoremas 2, 6 e 7 no corpo do artigo, buscar precedência do caso multinomial e passar por crítico e integrador.

## Critério de morte

Morre se um dos teoremas 2, 6 ou 7 não valer com a uniformidade usada, se a redução tiver contraexemplo, ou se a contagem exata dividida por N crescer sem limite em escala maior. Se já estiver publicado, vira citação, sem reivindicação.

## Busca de duplicata

`git grep -l -I -E "C-073|C-094|K-free|squarefree binom|Granville.{0,4}Ramar" -- research/oportunidades` em 2026-11-22. A vizinha direta, `OP-051` (encerrada), decidiu qual número o script dá, não se ele é o expoente assintótico.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Andamento (2026-11-22, arquiteto): T-286 concluída

- `T-286` levou o corolário pela barra: cientista `cientifico-T286-s1`, crítico `critico-T286-s1`, integrador `integrador-T286-s1`, decisão `accept_delivery`.
- Resultado: [[research/tarefas/T-286/outbox/resultado.md]]. Parecer: `research/revisoes/RC-T-286-*.md`, sem achado bloqueante.
- O Θ(N) sobreviveu à refutação, condicional aos Teoremas 2, 6 e 7 de Granville–Ramaré 1996 (enunciados lidos, provas não lidas). Rigor R2.
- A nota de escopo de `C-073` e `C-094` (§6 do resultado) **não pode ser aplicada como está**. Primeiro entram os dois achados maiores do parecer: em `C-073`, "pode ser" em vez de "é", porque o 1,44 não foi reproduzido; em `C-094`, a ressalva sobre a definição de densidade fica dentro da nota, e D=2 é citado como Corolário 1 de 1996. Aplicar exige tarefa própria.

## Andamento (2026-11-22, arquiteto): origem do 1,44

O 1,44 de `C-073` foi reproduzido (1.4359). É a inclinação de dois pontos, N = 40 e 120, de
`25_densidade_nula_3d.py`; o mesmo estimador dá 2.0568 em (600, 1800). Detalhe em
[[research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md]], seção "De onde vem o 1,44". O "não reproduzido" de `T-286`
vinha de outro estimador, não de erro na conta antiga.

## Andamento (2026-11-22, arquiteto): T-287 concluída, notas aplicadas

- `T-287` (cientista `cientifico-T287-s1`, crítico `critico-T287-s1`, integrador `integrador-T287-s1`, `accept_delivery`) aplicou notas datadas em `research/evidencias/brain/C-073/evidencia.md` e `research/evidencias/brain/C-094/evidencia.md`. Enunciado, `estado_epistemico`, `rigor` e `legado_*` ficaram intocados.
- `C-073`: o 1,44 é a inclinação de dois pontos d(40), d(120); o mesmo estimador sobe até perto de 2.
- `C-094`: o 0,415 é log2(4/3), expoente de uma cota analítica da Rota 23 (script `19_squarefree_binomial_density.py`, só no git). Não é medição.
- `RC-T-287` segue aberta com cinco achados menores; OP-979 (congelar blobs) e OP-980 (descrição de `P-012`) os carregam em parte.
