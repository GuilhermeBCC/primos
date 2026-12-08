---
id: OP-1069
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: chat-sintese-cruzamentos-2026-12-07
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# OP-1069 — Inclusao-exclusao no grafo de coprimalidade coincide com o crivo tensorial (crivo-tensorial-bridge)?

## Oportunidade

A contagem por inclusão-exclusão sobre o grafo de coprimalidade (conversas "Grafos e
Coprimalidade" e "Crivo e Inclusão-Exclusão em Números e Grafos") é idêntica, termo a termo, à
contagem produzida pelo crivo de `crivo-tensorial-bridge`/`informacao-crivo-gaps`.

## Por que vale

Se forem a mesma contagem, a densidade do grafo (conversa "densidade em grafos") vira leitura
direta da taxa do crivo e os dois labs passam a dividir o mesmo benchmark. Se divergirem, há
estrutura no grafo de coprimalidade que o crivo tensorial não captura — e isso aponta um alvo.
Sem cruzar, crivo e grafo seguem medindo o mesmo combinatório com réguas diferentes.

## Custo estimado

Baixo. Comparar as duas contagens num intervalo pequeno já computável pelos dois labs.

## Critério de morte

Se as contagens divergirem em algum n testável, a identidade morre (resta, no máximo,
correspondência parcial a investigar como linha própria).

## Busca de duplicata

A memória do projeto já registra "primos em grafos = conjuntos" (N-008) [relato: origem:
memória deficit-cliques-tcg.md]. Varredura desta sessão: `grep -lriE
"coprimalidade|coprime|primo.*grafo|grafo.*primo"` em `research/evidencias/brain/` devolveu
C-074, C-100, C-101 — nenhum deles do crivo tensorial. Não há claim unindo
`crivo-tensorial-bridge` ao grafo de coprimalidade.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
