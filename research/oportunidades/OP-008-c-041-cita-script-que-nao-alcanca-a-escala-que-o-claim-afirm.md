---
id: OP-008
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: sem_desfecho
origem: revisao adversarial do lote 2 de claims, 11/ago
criado_em: 2026-08-11
medido_em:
  - research/evidencias/brain/C-041/evidencia.md@59fc02dc3da4
atualizado_em: 2026-09-07
---

# OP-008 — C-041 cita script que nao alcanca a escala que o claim afirma

## Oportunidade

O `C-041` afirma **0 violações em 50,8 milhões de primos** e cita como evidência
`frente_a_nicolas.cpp` — script que varre apenas até 10⁷, cerca de 620 mil primos. O número
de 50,8 milhões vem de outro script, **não mencionado na linha do claim**.

## Por que vale

Achado por auditoria de código durante a revisão adversarial da migração, não por leitura do
registro. O revisor foi ao fonte e encontrou:

- `frente_a_nicolas.cpp` — `LIMIT=10⁷`, ~620K primos. É o citado;
- `validacao_v2.cpp` — 10⁹, crivo segmentado independente. É o que produz 50.847.533 primos.
  **Não aparece na linha do claim.**

**O rigor sobrevive.** Existem de fato duas escalas independentes, o que sustenta R3 — mas
isso só ficou visível auditando o código, não a partir do que o registro declara. Quem
confiar no registro conclui que a evidência é 620K, e aí o número do enunciado fica sem
lastro.

É violação direta da regra de rastreabilidade: todo número nomeia o script que o gera e a
quantidade exata. Aqui o script nomeado **não gera** o número afirmado.

O caso é da mesma família do `OP-006` (veredito citando caminho morto), mas com uma
diferença que o agrava: lá a evidência existia e o caminho estava velho; aqui o caminho
está vivo e aponta para o **artefato errado**. Um leitor cuidadoso que abra
`frente_a_nicolas.cpp` encontra um programa que roda, produz resultado coerente, e mesmo
assim não sustenta o claim.

## Custo estimado

Baixo: acrescentar `validacao_v2.cpp` à evidência do `C-041`, deixando claro qual script
produz qual escala. Não altera rigor, estado nem enunciado — é correção de citação.

Vale o passo adjacente: varrer os demais claims em busca de citação de evidência que não
alcança a escala afirmada. Esta foi achada por acaso, ao investigar outra coisa.

## Busca de duplicata

Buscado por `C-041`, `Nicolas` e `frente_a_nicolas` em `research/`: aparece no dossiê
preparado `research/evidencias/brain/C-041/evidencia.md` e na auditoria do lote 2. Nenhuma
oportunidade anterior. `OP-006` é o vizinho mais próximo — também rastreabilidade — mas por
caminho extinto, não por artefato errado.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

Verificado nos dois fontes: `frente_a_nicolas.cpp` varre 10⁷; `validacao_v2.cpp` declara
`NIC_LIMIT = 10⁹`, e `π(10⁹) = 50.847.534` — **o número do claim está certo**, e vem do
script não citado.

Encaminhada para **`T-010`**. O conserto de `C-041` é uma linha; o que vale é a segunda
entrega: varredura dos 79 claims procurando o mesmo padrão. Corrigir um caso é barato;
fechar a classe é o que muda a confiabilidade. Parecer `RC-C-041`, severidade `maior` — não
bloqueia promoção, porque o enunciado se sustenta.
