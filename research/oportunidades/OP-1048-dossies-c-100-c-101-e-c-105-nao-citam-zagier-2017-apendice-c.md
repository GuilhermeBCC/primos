---
id: OP-1048
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: research/avaliacoes/precedencia-candidatos-2026-12-02/nota.md
criado_em: 2026-12-02
atualizado_em: 2026-12-02
---

# OP-1048 — Dossiês C-100, C-101 e C-105 não citam Zagier 2017 (Apêndice C, Teorema 1, arXiv:1701.02317), que já prova limite, espectro inteiro e autovetores multiplicativos; atualizar precedência por tarefa

## Oportunidade

Os dossiês C-100, C-101 e C-105 afirmam, com originalidade `nao_avaliada`, resultados que o Teorema 1 de Zagier (Apêndice C de Mussardo–Giudici–Viti, J. Stat. Mech. 2017, arXiv:1701.02317) já prova: o limite do autovalor de Perron (C1), o espectro inteiro {0} ∪ {λ_D} (C2) e os autovetores multiplicativos (C3). A lacuna de C-105 é λ₁ − λ₆ com os valores tabelados por Zagier. Detalhe e conferência numérica em [[research/avaliacoes/precedencia-candidatos-2026-12-02/nota.md]].

## Por que vale

Sem a citação, os três dossiês aparecem como candidatos próprios na varredura de originalidade, e quem os promover reivindica um teorema publicado. Ganho: tirar três falsos candidatos da fila e registrar a precedência certa. A nota legada de C-100 citava só Banerjee (arXiv:2506.10583). Relaciona-se com OP-407 (identidades de C-101 são Viète).

## Custo estimado

Uma tarefa curta: editar a seção de precedência de três dossiês, com parecer do crítico e do integrador.

## Critério de morte

Morre se a leitura do Apêndice C por outro ator mostrar que o Teorema 1 não cobre o enunciado de algum dos três (por exemplo, normalização diferente de A_N que mude o limite). Nesse caso o dossiê afetado fica fora da tarefa.

## Busca de duplicata

`git grep -l -E "Zagier|1701\.02317" -- research/oportunidades research/tarefas` (git 2.47.1): só acertos em T-041, T-224 e T-288, nenhum sobre a matriz de coprimalidade (o de T-041 é uma referência [30] de outro artigo). Controle positivo: `C-113` aparece em 117 arquivos das mesmas raízes.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
