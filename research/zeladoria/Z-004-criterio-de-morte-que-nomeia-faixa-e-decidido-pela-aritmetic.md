---
id: Z-004
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/planejar.js
origem: OP-184
ator_fechamento: zelador
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Z-004 — criterio de morte que nomeia faixa e decidido pela aritmetica antes de a tarefa rodar, e nada exige orcamento declarado

## O que esta errado

O braco 2 do criterio de morte de `T-067` era decidivel pela aritmetica antes da execucao:
a contagem do ponto vezes a taxa publicada ja dava o veredito. A tarefa rodou para confirmar
o que a conta ja dizia.

## O menor conserto

Portao em `planejar.js` que exija orcamento declarado quando o criterio de morte nomeia
faixa: multiplicar a contagem do ponto pela taxa publicada antes de escrever o criterio. A
oportunidade oferecia tambem a via de paragrafo de norma no papel `planejador` — essa e do dono,
e o portao no codigo faz o mesmo trabalho sem tocar norma.

## Procedencia

Migrado de [[research/oportunidades/OP-184-o-braco-2-do-criterio-de-morte-de-t-067-e-decidido-pela-arit.md]] por regra do dono de 2026-08-26: a fila de oportunidades passa a ser
so ciencia, e ferramenta do fluxo, norma, processo e texto vem para esta fila.
